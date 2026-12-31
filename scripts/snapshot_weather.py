#!/usr/bin/env python3
"""
MIHQ WEATHER snapshot — ₩0 data collector for site_memeiphq.

What it does
  1. Reads GeckoTerminal public API: /networks/solana/new_pools (pages 1..N, 20 pools per page).
  2. Computes one snapshot: pools/min, volume buckets ($100+ / $1K+ / $10K+), median 24h volume,
     median FDV, plus the sample's token addresses.
  3. Optionally checks 1h / 24h survival of older snapshots via DexScreener public API.
  4. Grades any OPEN forecast whose graded_at has passed, then appends the snapshot to
     data/weather_history.json (local file, zero servers, zero keys, zero cost).

Usage
  python3 site_memeiphq_v4_public/scripts/snapshot_weather.py --dry-run     # fetch + print, write nothing
  python3 site_memeiphq_v4_public/scripts/snapshot_weather.py               # append to data/weather_history.json
  python3 site_memeiphq_v4_public/scripts/snapshot_weather.py --force       # ignore the 10-minute guard

Stdlib only (urllib) — no pip installs.
"""
from __future__ import annotations

import argparse
import json
import os
import statistics
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone

KST = timezone(timedelta(hours=9))
GT_URL = "https://api.geckoterminal.com/api/v2/networks/solana/new_pools?page={page}"
DS_TOKENS_URL = "https://api.dexscreener.com/latest/dex/tokens/{addresses}"
USER_AGENT = "memeiphq-hq-weather/1.0 (static snapshot script; public data only)"

HERE = os.path.dirname(os.path.abspath(__file__))
DEFAULT_OUT = os.path.normpath(os.path.join(HERE, "..", "data", "weather_history.json"))


def http_json(url: str, tries: int = 3, pause: float = 2.0):
    """GET a JSON document with polite retry/backoff (429 / 5xx)."""
    last_err = None
    for attempt in range(1, tries + 1):
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=25) as res:
                return json.loads(res.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            last_err = f"HTTP {e.code}"
            if e.code == 429 or 500 <= e.code < 600:
                wait = (15 * attempt if e.code == 429 else pause * (2 ** (attempt - 1)))
                print(f"  .. {last_err} on {url.split('?')[0]} — retry {attempt}/{tries} in {wait:.0f}s", file=sys.stderr)
                time.sleep(wait)
                continue
            raise
        except Exception as e:  # network hiccup — retry
            last_err = repr(e)
            if attempt < tries:
                print(f"  .. {last_err} — retry {attempt}/{tries} in {pause * attempt:.0f}s", file=sys.stderr)
                time.sleep(pause * attempt)
                continue
            raise
    raise RuntimeError(f"failed to fetch {url}: {last_err}")


def parse_iso(value: str) -> datetime:
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


def fetch_new_pools(pages: int, delay: float):
    """Read pages 1..pages. A rate-limited page stops the walk (we keep the pools we already have)."""
    pools = []
    pages_ok = 0
    pages_failed = 0
    for page in range(1, pages + 1):
        try:
            doc = http_json(GT_URL.format(page=page))
        except Exception as e:
            pages_failed += 1
            print(f"  .. page {page} unavailable ({e}) — keeping {len(pools)} pools", file=sys.stderr)
            break
        pages_ok += 1
        data = doc.get("data") or []
        for item in data:
            attr = item.get("attributes") or {}
            base = ((item.get("relationships") or {}).get("base_token") or {}).get("data") or {}
            token = (base.get("id") or "").split("_", 1)[-1] or None
            vol = (attr.get("volume_usd") or {}).get("h24")
            fdv = attr.get("fdv_usd")
            try:
                vol_f = float(vol) if vol is not None else 0.0
            except (TypeError, ValueError):
                vol_f = 0.0
            try:
                fdv_f = float(fdv) if fdv is not None else None
            except (TypeError, ValueError):
                fdv_f = None
            created = attr.get("pool_created_at")
            pools.append(
                {
                    "pool": (item.get("id") or "").split("_", 1)[-1],
                    "token": token,
                    "name": attr.get("name"),
                    "created_at": created,
                    "volume_h24": vol_f,
                    "fdv_usd": fdv_f,
                }
            )
        if page < pages:
            time.sleep(delay)  # GeckoTerminal free tier: 30 calls / minute
    pools = [p for p in pools if p["created_at"]]
    return pools, pages_ok, pages_failed


def median_or_none(values):
    values = [v for v in values if v is not None]
    return statistics.median(values) if values else None


def build_snapshot(pools, captured_at: datetime, source: str = "script"):
    created = [parse_iso(p["created_at"]) for p in pools]
    window_seconds = int(round((max(created) - min(created)).total_seconds())) if len(created) > 1 else 0
    n = len(pools)
    gte_100 = sum(1 for p in pools if p["volume_h24"] >= 100)
    gte_1k = sum(1 for p in pools if p["volume_h24"] >= 1000)
    gte_10k = sum(1 for p in pools if p["volume_h24"] >= 10000)
    vol_median = median_or_none([p["volume_h24"] for p in pools])
    fdv_median = median_or_none([p["fdv_usd"] for p in pools])

    def pct(count):
        return round(count / n * 100, 1) if n else None

    return {
        "id": captured_at.isoformat(timespec="seconds"),
        "captured_at": captured_at.isoformat(timespec="seconds"),
        "source": source,
        "pools_sampled": n,
        "window_seconds": window_seconds,
        "window_start": min(created).astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "window_end": max(created).astimezone(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z"),
        "pools_per_minute": round(n / (window_seconds / 60), 1) if window_seconds else None,
        "buckets": {"volume_usd_24h": {"gte_100": gte_100, "gte_1000": gte_1k, "gte_10000": gte_10k}},
        "shares_pct": {"gte_100": pct(gte_100), "gte_1000": pct(gte_1k), "gte_10000": pct(gte_10k)},
        "medians": {
            "volume_usd_24h": round(vol_median, 2) if vol_median is not None else None,
            "fdv_usd": round(fdv_median, 2) if fdv_median is not None else None,
        },
        "survival": {"h1_pct": None, "h24_pct": None},
        "token_addresses": [p["token"] for p in pools if p.get("token")],
    }


def _survival_for(history, now, min_age_h, max_age_h):
    """Find the snapshot whose age fits [min_age_h, max_age_h) and measure how many tokens still trade."""
    best = None
    for snap in history.get("snapshots", []):
        try:
            age = now - parse_iso(snap["captured_at"])
        except Exception:
            continue
        if timedelta(hours=min_age_h) <= age < timedelta(hours=max_age_h):
            best = snap
            break
    if not best:
        return None
    addrs = [a for a in best.get("token_addresses", []) if a][:30]
    if not addrs:
        return {"checked": 0, "alive": 0, "pct": None, "from_snapshot": best["id"]}
    alive_tokens = set()
    for i in range(0, len(addrs), 30):
        chunk = addrs[i : i + 30]
        try:
            doc = http_json(DS_TOKENS_URL.format(addresses=",".join(chunk)))
        except Exception as e:
            print(f"  .. DexScreener survival check failed: {e!r}", file=sys.stderr)
            return {"checked": len(addrs), "alive": None, "pct": None, "from_snapshot": best["id"]}
        for pair in doc.get("pairs") or []:
            base_addr = ((pair.get("baseToken") or {}).get("address")) or ""
            liq = ((pair.get("liquidity") or {}).get("usd")) or 0
            if base_addr in chunk and float(liq or 0) > 0:
                alive_tokens.add(base_addr)
        time.sleep(0.4)
    checked = len(addrs)
    alive = len(alive_tokens)
    return {
        "checked": checked,
        "alive": alive,
        "pct": round(alive / checked * 100, 1) if checked else None,
        "from_snapshot": best["id"],
    }


def attach_survival(history, snap, now):
    h1 = _survival_for(history, now, 1, 3)
    h24 = _survival_for(history, now, 24, 30)
    if h1 and h1.get("pct") is not None:
        snap["survival"]["h1_pct"] = h1["pct"]
        snap["survival"]["h1_from"] = h1["from_snapshot"]
    if h24 and h24.get("pct") is not None:
        snap["survival"]["h24_pct"] = h24["pct"]
        snap["survival"]["h24_from"] = h24["from_snapshot"]
    return snap


def grade_open_forecasts(history, snap, now):
    graded = []
    shares = (snap.get("shares_pct") or {}).get("gte_10000")
    if shares is None:
        return graded
    for fc in history.get("forecasts", []):
        if fc.get("grade") != "OPEN":
            continue
        try:
            due = parse_iso(fc["graded_at"])
        except Exception:
            continue
        if now < due:
            continue
        predicted = fc.get("predicted_pct")
        if predicted is None:
            continue
        fc["graded_snapshot_id"] = snap["id"]
        fc["measured_pct"] = shares
        fc["miss_pp"] = round(shares - predicted, 1)
        fc["ratio"] = round(shares / predicted, 2) if predicted else None
        hit = shares <= predicted if fc.get("is_ceiling") else shares >= predicted
        fc["grade"] = "HIT" if hit else "MISS"
        fc["grade_note"] = (
            f"Measured {shares}% vs forecast {'ceiling' if fc.get('is_ceiling') else 'floor'} "
            f"{predicted}% -> {fc['miss_pp']:+.1f}pp."
        )
        graded.append(fc["id"])
    return graded


def summarize(snap, now):
    b = snap["buckets"]["volume_usd_24h"]
    s = snap["shares_pct"]
    return (
        f"[MIHQ WEATHER] {now.astimezone(KST).strftime('%Y-%m-%d %H:%M KST')} · "
        f"{snap['pools_sampled']} pools in {snap['window_seconds']}s = {snap['pools_per_minute']}/min · "
        f"$100+ {b['gte_100']}/{snap['pools_sampled']} ({s['gte_100']}%) · "
        f"$1K+ {b['gte_1000']} ({s['gte_1000']}%) · $10K+ {b['gte_10000']} ({s['gte_10000']}%) · "
        f"median vol ${snap['medians']['volume_usd_24h']} · median FDV ${snap['medians']['fdv_usd']}"
    )


def main():
    ap = argparse.ArgumentParser(description="MIHQ WEATHER snapshot collector (₩0, stdlib only)")
    ap.add_argument("--dry-run", action="store_true", help="fetch and print only; do not write the JSON file")
    ap.add_argument("--pages", type=int, default=3, help="GeckoTerminal new_pools pages (20 pools each; default 3 = 60 pools)")
    ap.add_argument("--delay", type=float, default=2.2, help="seconds between GeckoTerminal pages (free tier: 30 req/min)")
    ap.add_argument("--out", default=DEFAULT_OUT, help="path to weather_history.json")
    ap.add_argument("--force", action="store_true", help="write even if the last snapshot is under 10 minutes old")
    ap.add_argument("--no-survival", action="store_true", help="skip the DexScreener survival check")
    args = ap.parse_args()

    now = datetime.now(KST).replace(microsecond=0)
    pools, pages_ok, pages_failed = fetch_new_pools(max(1, args.pages), args.delay)
    if len(pools) < 10:
        print(f"Only {len(pools)} pools returned — aborting without writing.", file=sys.stderr)
        return 1
    snap = build_snapshot(pools, now, source="script")
    snap["pages_ok"] = pages_ok
    snap["pages_failed"] = pages_failed

    history = {"meta": {}, "snapshots": [], "forecasts": []}
    if os.path.exists(args.out):
        with open(args.out, "r", encoding="utf-8") as f:
            history = json.load(f)
        history.setdefault("snapshots", [])
        history.setdefault("forecasts", [])

    if not args.no_survival:
        snap = attach_survival(history, snap, now)

    print(summarize(snap, now))

    if args.dry_run:
        print("DRY RUN — nothing written.")
        print(json.dumps(snap, ensure_ascii=False, indent=2)[:1200])
        return 0

    last = history["snapshots"][-1] if history["snapshots"] else None
    if last and not args.force:
        try:
            gap = now - parse_iso(last["captured_at"])
            if gap < timedelta(minutes=10):
                print(f"Skipped: last snapshot is {int(gap.total_seconds() // 60)} min old (use --force to append anyway).")
                return 0
        except Exception:
            pass

    graded = grade_open_forecasts(history, snap, now)
    if graded:
        print("Graded forecasts:", ", ".join(graded))
    history["snapshots"].append(snap)
    history["snapshots"].sort(key=lambda s: s.get("captured_at", ""))

    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    tmp = args.out + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(history, f, ensure_ascii=False, indent=2)
        f.write("\n")
    os.replace(tmp, args.out)
    print(f"Appended snapshot -> {args.out} ({len(history['snapshots'])} snapshots total)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
