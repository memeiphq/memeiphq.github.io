/* ══════════════════════════════════════════════════════════════════
   MEMEIPHQ — MIHQ HUB · app.js (clean public build · vanilla JS, no build, no tracking)
   - HOME = today only: TODAY'S RECEIPT + 24H SCOREBOARD + one-line numbers strip
   - FEED = archive: PROMISE vs CHAIN receipts + 24H SCOREBOARD history + PRIVATE TIP (#feed-tip)
   - MIHQ COINS: 6 LOCKED cards (COIN #01–#06) → inline detail panel + meme vault (opens at launch)
   - MIHQ WEATHER board · TRANSPARENT LEDGER · 4 tabs (Home · Feed · MIHQ Coins · More) · v4.7
   - v4.7: full audit — dynamic topbar, promo_url links, today's picks, grade badge fix, dead CSS/JS/i18n pruned
   - v5.0: X share buttons (scoreboard + receipts, intent/post · Web Share · copy link) · live 1s countdown to the next 09:00 KST scoreboard · slogan marquee moved right under the header · hero target % enlarged · daily scoreboard OG card
   - 4 languages EN · KR · 中文 · 日本語 · Light | Dark · strict CSP · XSS guards
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const X_URL = 'https://x.com/memeiphq';
  const SITE_BASE = 'https://memeiphq.github.io/';
  const X_INTENT = 'https://x.com/intent/post?text=';
  const VIEWS = ['home', 'feed', 'scoreboard', 'coins', 'weather', 'ledger'];
  const PRIMARY = ['home', 'feed', 'scoreboard', 'coins'];
  const STORE = {
    lang: 'hq_v4_lang', theme: 'hq_v4_theme',
    ticker: 'hq_v4_ticker_paused',
  };
  const LANGS = ['en', 'ko', 'zh', 'ja'];
  const LANG_HTML = { en: 'en', ko: 'ko', zh: 'zh-Hans', ja: 'ja' };
  const LANG_NAME = { en: 'English', ko: '한국어', zh: '简体中文', ja: '日本語' };
  const COINS = [{ n: '01' }, { n: '02' }, { n: '03' }, { n: '04' }, { n: '05' }, { n: '06' }];
  const COIN_NUMS = COINS.map((c) => c.n);

  const LOCK_BIG = '<svg viewBox="0 0 24 24" width="56" height="56" aria-hidden="true" focusable="false"><rect x="4" y="10" width="16" height="11" rx="2" fill="currentColor"/><path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="15.5" r="1.8" fill="var(--surface)"/></svg>';
  const LOCK_SM = '<svg viewBox="0 0 24 24" width="42" height="42" aria-hidden="true" focusable="false"><rect x="4" y="10" width="16" height="11" rx="2" fill="currentColor"/><path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="15.5" r="1.8" fill="var(--surface)"/></svg>';
  const X_SVG = '<svg class="x-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';
  /* ── v4.9 receipt hook specs (front card: 1-second numbers) ── */
  const CASE_HOOKS = {
    '001': { tone: 'ok', badgeKey: 'hk_verified', ticker: '$NUKE', big: '0.016%', bigSubKey: 'hk_of_target', whoMainKey: 'hk001_who_main', handle: '@chadscabal', whoSubKey: 'hk001_who_sub', promiseTagKey: 'hk_promise', promiseVal: '$TARGET', promiseNoteKey: 'hk_1000x', actualTagKey: 'hk_actual', actualVal: '$1,649', actualNoteKey: 'hk001_actual_note', actualMd: false },
    '002': { tone: 'ok', badgeKey: 'hk_verified', ticker: '$SPUNK', big: '0.64%', bigSubKey: 'hk_of_target', heroMcap: '$64,319', heroPct: '0.64%', whoMainKey: 'hk002_who_main', handle: '@RealAlphaWhale', whoSubKey: 'hk002_who_sub', promiseTagKey: 'hk_promise', promiseVal: '$TARGET', promiseNoteKey: 'hk_1000x', actualTagKey: 'hk_actual', actualVal: '$64K', actualNoteKey: 'hk002_actual_note', actualMd: false },
    '003': { tone: 'play', badgeKey: 'hk_playbook', titleKey: 'hk003_title', bigKey: 'hk003_big', bigSubKey: 'hk003_bigsub', whoMainKey: 'hk003_who_main', whoSubKey: 'hk003_who_sub', promiseTagKey: 'hk_claim', promiseValKey: 'hk003_promise_val', promiseNoteKey: 'hk003_promise_note', actualTagKey: 'hk_onchain', actualVal: '0.0031 SOL', actualNoteKey: 'hk003_actual_note', actualMd: true },
  };
  function hookFor(c) {
    if (!c) return null;
    const spec = CASE_HOOKS[String(c.id)];
    if (spec) return spec;
    const pct = latestCaseTargetPct(c);
    const tab = caseTabloid(c);
    const play = String(c.status || '').toLowerCase() === 'playbook';
    return {
      tone: play ? 'play' : 'ok',
      badgeKey: play ? 'hk_playbook' : 'hk_verified',
      titleKey: null, titleText: c.token || tab, big: pct || '—', bigSubKey: 'hk_of_target',
      whoMainKey: null, whoText: c.subject || '', handle: null, whoSubText: c.date || '',
      promiseTagKey: 'hk_promise', promiseVal: '$TARGET', promiseNoteKey: '', actualTagKey: 'hk_actual',
      actualVal: '—', actualNoteKey: '', actualMd: false,
    };
  }
  function hookOrigUrl(c) {
    const links = (c && c.links) || [];
    const pick = links.find((l) => /original post|original thread/i.test(String(l.label || ''))) || links[0];
    return pick ? pick.url : '';
  }
  function scoreboardRound(meta) {
    if (meta && Number.isFinite(Number(meta.round)) && Number(meta.round) > 0) return Number(meta.round);
    const asof = String((meta && meta.as_of_kst) || '').slice(0, 10);
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(asof);
    if (!m) return 1;
    const days = Math.floor((Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) - Date.UTC(2026, 11, 31)) / 86400000);
    return Math.max(1, days + 1);
  }
  /* v5.0 · hero today line — lead sentence + enlarged target % chip (keeps “목표의 0.64%” wording) */
  function heroTodayHtml() {
    const c = todaysReceipt();
    const h = hookFor(c);
    if (!h || !h.ticker || !h.heroMcap) return esc(t('hero_sub'));
    const lead = esc(t('hero_today_lead', { target: t('hk_target'), ticker: h.ticker, mcap: h.heroMcap }));
    const tpl = t('hero_today_pct', { num: '\u0001NUM\u0001' });
    const parts = tpl.split('\u0001NUM\u0001').map((s) => esc(s));
    const numHtml = '<b class="v50-big-num">' + esc(h.heroPct) + '</b>';
    const chip = parts.length === 2 ? parts[0] + numHtml + parts[1] : numHtml;
    return '<span class="v50-sub-lead">' + lead + '</span> <span class="v50-bigpct">' + chip + '</span>';
  }

  /* ═════════════ v5.0 · share (X intent / Web Share / copy link) · countdown · toast ═════════════ */
  function shareLinkFor(kind) {
    return SITE_BASE + (kind === 'score' ? '#scoreboard' : '#feed');
  }
  function xIntentUrl(text, url) {
    return X_INTENT + encodeURIComponent(text) + '&url=' + encodeURIComponent(url);
  }
  /* share text = data only (published scoreboard rows / receipt hook) + measured time + disclaimer. No predictions. */
  function shareTextFor(kind, c) {
    if (kind === 'score') {
      const sb = state.scoreboard;
      const meta = (sb && sb.meta) || {};
      const rows = (sb && Array.isArray(sb.rows)) ? sb.rows.filter((r) => r && r.ticker).slice(0, 3) : [];
      if (!rows.length) return '';
      const n = String(scoreboardRound(meta)).padStart(3, '0');
      const caption = t('sb_caption', { n: rows.length }).replace(/[.。]\s*$/, '');
      const list = rows.map((r) => String(r.ticker) + ' ' + String(r.from_high_pct || '—')).join(' · ');
      const raw = String(meta.as_of_kst || '').trim();
      const asof = raw ? (raw.length >= 16 ? raw.slice(5, 16) : raw) + ' KST' : '—';
      return t('sh_score_tpl', { n, caption, rows: list, asof });
    }
    const h = hookFor(c);
    if (!h) return '';
    const id = String((c && c.id) || '');
    if (h.tone === 'play') {
      const title = h.titleKey ? t(h.titleKey).replace(/<[^>]*>/g, '') : (h.titleText || '');
      const big = h.bigKey ? t(h.bigKey) : (h.big || '');
      const sub = h.bigSubKey ? t(h.bigSubKey) : '';
      return t('sh_receipt_play_tpl', { id, title, big, sub });
    }
    return t('sh_receipt_tpl', {
      id,
      ticker: h.ticker || '',
      target: t('hk_target'),
      actual: h.actualValKey ? t(h.actualValKey) : (h.actualVal || ''),
      pct: h.big || '',
    });
  }
  function shareBarHtml(kind, c, cls) {
    const text = shareTextFor(kind, c);
    if (!text) return '';
    const url = shareLinkFor(kind);
    const href = xIntentUrl(text, url);
    const label = t(kind === 'score' ? 'sh_score_btn' : 'sh_receipt_btn');
    const caseAttr = (kind !== 'score' && c) ? ' data-case="' + esc(c.id) + '"' : '';
    return `<div class="v50-share${cls ? ' ' + cls : ''}">` +
      `<a class="v50-share-btn x" href="${esc(href)}" target="_blank" rel="noopener noreferrer" data-share-x="${esc(kind)}"${caseAttr}>${esc(label)}</a>` +
      `<button class="v50-share-btn copy" type="button" data-action="share-copy" data-share-url="${esc(url)}">${esc(t('sh_copy_btn'))}</button>` +
      `</div>`;
  }
  let toastTimer = null;
  function showToast(msg, isErr) {
    const el = $('#v50-toast');
    if (!el) { announce(msg); return; }
    el.textContent = msg;
    el.classList.toggle('is-err', !!isErr);
    el.hidden = false;
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => { el.hidden = true; }, 1500);
    announce(msg);
  }
  /* next scoreboard = every day at meta.reference_time_kst (09:00 KST). After that time, until today’s scoreboard data lands → “measuring”. Never negative. */
  function scoreboardCountdownState(nowMs) {
    const meta = (state.scoreboard && state.scoreboard.meta) || {};
    const ref = String(meta.reference_time_kst || '09:00').match(/^(\d{1,2}):(\d{2})$/);
    const hh = ref ? Number(ref[1]) : 9, mm = ref ? Number(ref[2]) : 0;
    const p = kstParts(new Date(nowMs));
    const today = p.year + '-' + p.month + '-' + p.day;
    const asofRaw = String(meta.as_of_kst || '').trim();
    const asofDate = /^\d{4}-\d{2}-\d{2}/.test(asofRaw) ? asofRaw.slice(0, 10) : '';
    const tm = /^\d{4}-\d{2}-\d{2}\s+(\d{2}:\d{2})/.exec(asofRaw);
    const usual = tm ? tm[1] : '09:13';
    let cand = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), hh - 9, mm);
    if (nowMs >= cand) {
      if (asofDate && asofDate < today) return { measuring: true, usual };
      cand += 86400000;
    }
    return { measuring: false, target: cand, usual };
  }
  function fmtCountdown(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    const pad = (x) => String(x).padStart(2, '0');
    return pad(h) + ':' + pad(m) + ':' + pad(sec);
  }
  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }
  function countdownInner(cd, reduce) {
    if (cd.measuring) return '<span class="v50-cd-k">' + esc(t('cd_measuring', { time: cd.usual })) + '</span>';
    if (reduce) {
      const diff = Math.max(0, cd.target - Date.now());
      const h = Math.floor(diff / 3600000), m = Math.floor((diff % 3600000) / 60000);
      return '<span class="v50-cd-k">' + esc(t('cd_prefix')) + '</span> <b class="v50-cd-t">' + esc(t('cd_static', { h, m })) + '</b>';
    }
    return '<span class="v50-cd-k">' + esc(t('cd_prefix')) + '</span> <b class="v50-cd-t">' + esc(fmtCountdown(cd.target - Date.now())) + '</b>';
  }
  function heroCountdownHtml() {
    const cd = scoreboardCountdownState(Date.now());
    return '<span class="v50-cd" id="hero-countdown">' + countdownInner(cd, prefersReducedMotion()) + '</span>';
  }
  let cdTimer = null;
  function startCountdown() {
    if (cdTimer) { window.clearInterval(cdTimer); cdTimer = null; }
    if (prefersReducedMotion()) return; /* static text stays as rendered */
    const tick = () => {
      const el = $('#hero-countdown');
      if (!el) return;
      const cd = scoreboardCountdownState(Date.now());
      if (cd.measuring) {
        if (!el.classList.contains('is-measuring')) { el.classList.add('is-measuring'); el.innerHTML = countdownInner(cd, true); }
        return;
      }
      if (el.classList.contains('is-measuring')) { el.classList.remove('is-measuring'); el.innerHTML = countdownInner(cd, false); return; }
      const tm = el.querySelector('.v50-cd-t');
      const txt = fmtCountdown(cd.target - Date.now());
      if (tm) { if (tm.textContent !== txt) tm.textContent = txt; }
      else el.innerHTML = countdownInner(cd, false);
    };
    tick();
    cdTimer = window.setInterval(tick, 1000);
  }
  function hookBadgeText(c, h) {
    const d = String(c.date || '');
    const short = /^\d{4}-\d{2}-\d{2}$/.test(d) ? d.slice(5).replace('-', '/') : d;
    return t(h.badgeKey) + ' · #' + c.id + ' · ' + short;
  }
  /* v4.9 · FEED — front receipt card (badge/title/result → thumb/who → promise/actual → 2 buttons) + collapsed full evidence */
  function receiptHookHtml(c, ctx) {
    if (!c) return '';
    const h = hookFor(c);
    if (!h) return '';
    const origHref = safeUrl(hookOrigUrl(c));
    const target = t('hk_target');
    const titleHtml = h.titleKey ? t(h.titleKey) : (h.ticker ? '<span class="d">$</span>' + esc(String(h.ticker).replace(/^\$/, '')) : esc(h.titleText || ''));
    const bigHtml = h.bigKey ? esc(t(h.bigKey)) : esc(h.big);
    const bigSub = h.bigSubKey ? t(h.bigSubKey, { target }) : '';
    const whoMain = h.whoMainKey ? t(h.whoMainKey) : esc(h.whoText || '');
    const appendHandle = !!(h.whoMainKey && h.handle && String(h.whoMainKey).indexOf('hk003') === -1);
    const midMain = appendHandle ? whoMain + ' · <span class="rc-handle">' + esc(h.handle) + '</span>' : whoMain;
    const whoSub = h.whoSubKey ? t(h.whoSubKey) : esc(h.whoSubText || '');
    const pVal = h.promiseVal === '$TARGET' ? target : (h.promiseValKey ? t(h.promiseValKey) : esc(h.promiseVal || ''));
    const aVal = h.actualValKey ? t(h.actualValKey) : esc(h.actualVal || '');
    const pNote = h.promiseNoteKey ? t(h.promiseNoteKey) : '';
    const aNote = h.actualNoteKey ? t(h.actualNoteKey) : '';
    const img = safeAsset(c.image);
    const cap = 'PROMISE vs CHAIN #' + c.id + ' — ' + caseTabloid(c);
    const alt = t('r_zoom_alt') + ' #' + c.id;
    const moreBtn = ctx === 'home'
      ? '<button class="rc-btn more" type="button" data-action="open-case" data-case="' + esc(c.id) + '">' + esc(t('hk_more_home')) + '</button>'
      : '<button class="rc-btn more" type="button" data-action="case-toggle" data-case="' + esc(c.id) + '" aria-expanded="false" aria-controls="case-full-' + esc(c.id) + '"><span class="rc-more-label">' + esc(t('v49_more')) + '</span> <span class="chev" aria-hidden="true">▾</span></button>';
    const full = ctx === 'feed' ? '<div class="rc-full" id="case-full-' + esc(c.id) + '" hidden>' + caseFullHtml(c) + '</div>' : '';
    return `
      <article class="rcard${ctx === 'home' ? ' rcard-home' : ''}" id="${ctx === 'feed' ? 'case-' + esc(c.id) : 'home-case-' + esc(c.id)}"${ctx === 'feed' ? ' tabindex="-1"' : ''} aria-labelledby="case-h-${esc(c.id)}">
        <div class="rc-top">
          <div class="rc-id">
            <span class="rc-badge ${h.tone === 'play' ? 'play' : 'ok'}"><i></i>${esc(hookBadgeText(c, h))}</span>
            <div class="rc-ticker" id="case-h-${esc(c.id)}">${titleHtml}</div>
          </div>
          <div class="rc-big">
            <div class="num">${bigHtml}</div>${bigSub ? `\n            <div class="sub">${esc(bigSub)}</div>` : ''}
          </div>
        </div>
        <div class="rc-mid">
          <button class="rc-thumb" type="button" data-action="lightbox" data-img="${esc(img)}" data-cap="${esc(cap)}" data-alt="${esc(alt)}" aria-label="${esc(t('r_zoom'))}"><img src="${esc(img)}" alt="${esc(alt)}" loading="lazy" decoding="async"><span class="rc-thumb-zoom" aria-hidden="true">⤢</span></button>
          <div class="rc-who">
            <div class="lab">${esc(t('hk_who'))}</div>
            <div class="main">${midMain}</div>${whoSub ? `\n            <div class="sub">${whoSub}</div>` : ''}
          </div>
        </div>
        <div class="rc-vs">
          <div class="rc-box promise">
            <span class="rc-tag">${esc(t(h.promiseTagKey))}</span>
            <div class="rc-val">${esc(pVal)}</div>${pNote ? `\n            <div class="rc-note">${esc(pNote)}</div>` : ''}
          </div>
          <div class="rc-arrow" aria-hidden="true">→</div>
          <div class="rc-box actual">
            <span class="rc-tag">${esc(t(h.actualTagKey))}</span>
            <div class="rc-val${h.actualMd ? ' md' : ''}">${esc(aVal)}</div>${aNote ? `\n            <div class="rc-note">${esc(aNote)}</div>` : ''}
          </div>
        </div>
        ${shareBarHtml('receipt', c, 'rc-share')}
        <div class="rc-actions">
          <a class="rc-btn orig" href="${esc(origHref)}" target="_blank" rel="noopener noreferrer">${esc(t('hk_orig'))}</a>
          ${moreBtn}
        </div>
        ${full}
      </article>`;
  }

  /* ───────────── i18n ───────────── */
  const STR = {
 "en": {
  "aa_seal": "NO AIRDROP",
  "aa_text": "No airdrops. No \"drop your wallet.\" Our rule is 2% total: 1% locked 12m, 1% public wallet. The other 98% goes straight to the market. We literally won't have extra bags to hand out.",
  "announce_case": "Receipt #{id} opened",
  "announce_lang": "Language: {lang}",
  "announce_theme": "Theme: {theme}",
  "b1_line": "<b>{l}</b> launches → <b>{g}</b> graduations in one day",
  "b1_title": "pump.fun · 2026-12-21",
  "b2_line": "<b>{l}M</b> launches → <b>{g}</b> graduations · now <b>{a}</b> above $100K · <b>{b}</b> above $1M",
  "b2_title": "cumulative",
  "b3_line": "peaked above $100K · median peak <b>${m}</b>",
  "b3_title": "Aug 2026 graduates",
  "basis_sub": "pump.fun · why it matters",
  "basis_tag": "WHY IT MATTERS",
  "basis_title": "Basis rates",
  "brand_aria": "MEMEIPHQ — MIHQ HUB home",
  "brand_sub": "MIHQ HUB · TABLOID DESK · MEMES & RECEIPTS",
  "breadcrumb": "Breadcrumb",
  "cat_absurd": "Absurd Claim",
  "cat_clean": "Clean Builder",
  "cat_funny": "Funny Meme",
  "cd_measuring": "Measuring · usually out by {time} KST",
  "cd_prefix": "Next scoreboard in",
  "cd_static": "{h}h {m}m",
  "ci1": "<b>1% Jupiter Lock — 12 months.</b> One percent of every launch is locked in Jupiter Lock for 12 months.",
  "ci2": "<b>1% Public Wallet.</b> One percent goes to a public wallet — the address is published on this page.",
  "ci3": "<b>98% market.</b> The remaining 98% can be used for market liquidity or buyback-and-burn. Only the locked 1% cannot move.",
  "ci4": "<b>One account, one voice, six coins.</b> One account, @memeiphq. Coins unlock one at a time when the release date is set.",
  "ci5_sealed": "<b>6 COINS LOCKED · DATE TBD.</b> Six coins are locked and ready. Names, tickers and characters stay hidden until the release date is set.",
  "ci6": "<b>Numbers, not hype.</b> No price predictions, no return promises, no “1000x”. Statistics and on-chain numbers only.",
  "ci7": "<b>We publish our misses.</b> If yesterday’s forecast misses, it goes on today’s grading table as it is.",
  "close": "Close",
  "coin_announce": "COIN #{n} locked · Release date: TBD.",
  "coin_aria": "COIN #{n} — locked. Release date: TBD.",
  "coin_body": "This coin is locked. Names, tickers and characters stay hidden until the release date is set. <b>{n} coins locked and ready</b>.",
  "coin_details_hide": "Close ▴",
  "coin_details_show": "Details ▾",
  "coin_locked": "LOCKED",
  "coin_no": "COIN #{n}",
  "coin_release": "Release date: TBD",
  "coin_vault_aria": "COIN #{n} meme vault — opens at launch",
  "coin_vault_sub": "COIN #{n}’s memes open inside this card at launch. Until then, the vault stays sealed.",
  "coins_about": "A dedicated meme coin series created and run by MIHQ itself. Each coin’s memes open right here in its card at launch.",
  "coins_about_summary": "About the MIHQ coin series",
  "coins_aria": "MIHQ Coins — 6 upcoming MIHQ memecoins",
  "coins_detail_locked": "Still locked",
  "coins_follow_btn": "Get the reveal date first → Follow @memeiphq ↗",
  "coins_follow_note": "Names, tickers and the release date are announced on @memeiphq first.",
  "coins_ledger_link": "What rules do the coins follow? → Transparent ledger",
  "coins_rule_airdrop": "0 airdrops",
  "coins_rule_lock": "1% locked 12 months",
  "coins_rule_market": "98% market",
  "coins_rule_public": "1% public wallet",
  "coins_rules_title": "Same rules for every coin",
  "coins_sub": "No names. No tickers. The day the first lock opens, it goes up here and on @memeiphq at once.",
  "coins_tape": "MIHQ COINS · {n} LOCKED",
  "coins_title": "Six coins. All locked.",
  "coins_vault_kicker": "MIHQ MEME VAULT",
  "coins_vault_note": "MIHQ memes open inside each coin card, together with that coin’s launch.",
  "coins_vault_tag": "SEALED · OPENS AT LAUNCH",
  "coins_vault_title": "Meme Vault (opens at launch)",
  "cost_ai": "AI credits",
  "cost_ai_d": "Zero on this page — static HTML/CSS/JS",
  "cost_api": "Market data",
  "cost_api_d": "GeckoTerminal · DexScreener public APIs (free, CORS enabled)",
  "cost_domain": "Domain (optional)",
  "cost_domain_d": "Free subdomain for now · a domain is optional",
  "cost_domain_sub": "~$1/mo optional",
  "cost_hosting": "Hosting",
  "cost_hosting_d": "Static page · GitHub Pages / Cloudflare Pages free tier",
  "cost_sync": "Data sync",
  "cost_sync_d": "Local script snapshot_weather.py → JSON file",
  "cost_total": "TOTAL",
  "d1_graded_open": "graded {t} KST",
  "data_none": "Data not loaded.",
  "def_buckets": "Buckets",
  "def_forecast": "Forecast",
  "def_median": "Median FDV",
  "def_miss": "Miss",
  "def_permin": "Pools / min",
  "def_sample": "Sample",
  "def_seed": "Seed",
  "def_sources": "Sources (free)",
  "def_sub": "how the numbers are made",
  "def_title": "Definition",
  "def_window": "Window",
  "doc_desc": "MEMEIPHQ · MIHQ HUB — a tabloid desk for memes, a PROMISE vs CHAIN receipt DB, a $0/day weather station that grades its own forecasts, a sealed meme vault, 6 upcoming locked coins, and a private tip line that verifies before it publishes. No price predictions — stats only.",
  "doc_title": "MEMEIPHQ — MIHQ HUB · today’s receipt, the feed, coins & private tips",
  "doors_sub_ledger": "$0.00/day transparent ledger",
  "doors_sub_tip": "Private — no public queue",
  "doors_sub_weather": "Daily Solana new-pool weather",
  "drop_f_cat": "Category",
  "drop_legal": "Public links only · No personal info · No defamation · Reviewed before posting",
  "drop_my_nocredit": "anonymous",
  "feed_lead": "They made the promise. The chain kept the number.",
  "feed_next_cta": "Today’s scoreboard: the 3 coins from yesterday — now what %? →",
  "feed_rule_1": "No shilling. No bots. Numbers only.",
  "feed_rule_2": "Link the original post. Nobody has to take our word for it.",
  "feed_rule_3": "If we got a number wrong, tell us on X — corrections get a date.",
  "feed_rules_note": "No real politicians. No personal data. No verdict words.",
  "feed_rules_title": "MIHQ house rules",
  "feed_sub": "Every PROMISE vs CHAIN receipt in one archive — public promises next to on-chain numbers. Facts, dates and links only — no verdict words, no price predictions, no financial advice.",
  "feed_tag": "RECEIPTS · ARCHIVE",
  "feed_title": "THE FEED",
  "follow": "Follow @memeiphq",
  "footer_note": "Static pages · no tracking, no accounts, no cookies — this browser stores only your language and theme (localStorage). Nothing here is financial advice. Data: GeckoTerminal · DexScreener (free public APIs) · api.fxtwitter.com · public Solana RPC.",
  "footer_tag": "today’s receipt · the feed · coins · private tips",
  "grade_sub": "self-grading log",
  "grade_tag": "MISSES PUBLISHED",
  "grade_title": "Yesterday's forecast vs today's measured",
  "hero_badge_alt": "Official 02 MIHQ badge",
  "hero_cta_receipt": "See today's receipt →",
  "hero_headline": "WE ROAST<br>CRYPTO <em>HYPE.</em>",
  "hero_live": "LIVE · Last measured {asof} KST",
  "hero_receipt_h1": "TODAY’S RECEIPT",
  "hero_sub": "2% kept · 0 airdrops · 98% yours.",
  "hero_today_lead": "They promised “{target}.” {ticker} sits at {mcap} —",
  "hero_today_pct": "{num} of target",
  "hk001_actual_note": "0.016% of target",
  "hk001_who_main": "An account with <b>43K</b> followers",
  "hk001_who_sub": "“1000x MINIMUM” post",
  "hk002_actual_note": "0.64% of target",
  "hk002_who_main": "An account with <b>434K</b> followers",
  "hk002_who_sub": "“INSIDER LAUNCH” post",
  "hk003_actual_note": "3 wallets: 0.0014–0.0031",
  "hk003_big": "80s",
  "hk003_bigsub": "20–50% swing · tip",
  "hk003_promise_note": "same wallets, same size",
  "hk003_promise_val": "$30K / month",
  "hk003_title": "<span class=\"d\">3</span> wallets",
  "hk003_who_main": "<span class=\"rc-handle\">@Dionysus_crypto</span> · <b>7,431</b> views",
  "hk003_who_sub": "“SAME 3 WALLETS. SAME 5 NUMBERS.”",
  "hk_1000x": "1000x minimum",
  "hk_actual": "ACTUAL",
  "hk_claim": "TIP CLAIM",
  "hk_more_home": "Full story & evidence →",
  "hk_of_target": "vs {target}",
  "hk_onchain": "ON-CHAIN",
  "hk_orig": "Original post ↗",
  "hk_playbook": "TIP · PLAYBOOK",
  "hk_promise": "PROMISED",
  "hk_target": "$10M",
  "hk_verified": "VERIFIED",
  "hk_who": "WHO",
  "home_receipt_all": "All receipts",
  "home_receipt_counter": "{n} tracked · verified public data only",
  "home_receipt_deck": "A memecoin receipt desk that prints public promises next to on-chain numbers — updated daily.",
  "home_receipt_kicker": "PROMISE vs CHAIN · TODAY’S RECEIPT",
  "home_receipt_open": "Open the receipt",
  "home_receipt_updated": "Update",
  "home_strip_coins": "MIHQ COINS",
  "home_strip_coins_val": "{n} locked · Release date: TBD",
  "home_strip_label": "At a glance",
  "home_strip_ledger": "TRANSPARENT LEDGER",
  "home_strip_ledger_val": "$0.00/day",
  "home_strip_weather": "MIHQ WEATHER",
  "l49_cta": "See the six coins that ship under this rule →",
  "l49_details": "Details — cost ledger, constitution, wallets",
  "l49_noair": "No airdrops. We don’t take wallet addresses either.",
  "l49_split_aria": "1% locked 12 months · 1% public wallet · 98% market",
  "l_bill_cap": "today's operating bill",
  "l_bill_meta": "Since brand merge (2026-12-22): <b>{d}</b> days · total spend <b>$0.00</b>",
  "l_bill_sub": "live bill",
  "l_bill_tag": "$0.00 / day",
  "l_bill_title": "Today's bill",
  "l_const_sub": "every coin, every time",
  "l_const_tag": "LOCKED RULE",
  "l_const_title": "1% + 1% Constitution",
  "l_cost_sub": "per month",
  "l_cost_tag": "TOTAL $0.00 / mo",
  "l_cost_title": "Operating cost ledger",
  "l_crumb": "TRANSPARENT LEDGER",
  "l_fineprint": "0 ads, 0 affiliate links, 0 tracking scripts. Every number comes from public APIs and public posts.",
  "l_sub": "Day {d} since the brand merge — hosting 0, data 0, trackers 0.",
  "l_title": "$0.00 a day.",
  "lang_group": "Language",
  "marquee_slogan": "2% TOTAL · 1% LOCKED 12M · 1% PUBLIC · 0 AIRDROPS · 98% YOURS",
  "nav_coins": "MIHQ Coins",
  "nav_feed": "Feed",
  "nav_home": "Home",
  "nav_ledger": "Ledger",
  "nav_live_aria": "MIHQ LIVE — 24H satire newsroom",
  "nav_live_sub": "MIHQ LIVE — 24H satire newsroom · $0.00/day",
  "nav_more": "More",
  "nav_scoreboard": "Scoreboard",
  "nav_tip": "Private tip",
  "nav_weather": "Weather",
  "picks_link": "Original promo post",
  "picks_note": "Selected {date} · promo captures from the original posts · re-measured at the next 09:00 KST snapshot",
  "picks_title": "{n} re-measured tomorrow 09:00",
  "pledge_cta": "See MIHQ Coins →",
  "pledge_line": "MIHQ holds only 2% — 1% locked for 12 months + 1% public wallet · 0 airdrops · 98% belongs to the market",
  "primary_nav": "Primary",
  "r_claim_default": "The claim",
  "r_count": "{shown} of {total}",
  "r_empty": "No results. Try <code>#001</code> · <code>NUKE</code> · <code>RealAlphaWhale</code> · <code>wallet</code>",
  "r_lesson": "One-line takeaway",
  "r_measured": "Measured — checked {t}",
  "r_orig_show": "Show original headline & summary (EN)",
  "r_recheck": "Re-check:",
  "r_search_label": "Search the feed",
  "r_search_ph": "Search the feed — handle, ticker, number, wallet…",
  "r_src_note": "EN · KR · 中文 · 日本語 — KR, 中文 and 日本語 modes translate the headline, summary, lesson and update line. Original quotes, tickers, numbers and source links stay unchanged.",
  "r_stamp_fact": "FACT",
  "r_stamp_fact_note": "FACT — numbers measured from public sources",
  "r_stamp_joke": "JOKE",
  "r_timeline": "Timeline",
  "r_update": "Update",
  "r_wallets": "Wallets named in the post (public addresses)",
  "r_zoom": "Open full card",
  "r_zoom_alt": "PROMISE vs CHAIN receipt card",
  "sb_caption": "{n} coins from yesterday 09:00 — 24 hours later.",
  "sb_defs_label": "Definitions & disclaimer",
  "sb_next_cta": "MIHQ coins get graded by the same ruler →",
  "sb_picks_details": "Details — starting numbers, definitions, source posts",
  "sb_stamp": "Scorecard #{n} · {time} KST",
  "sb_start_label": "Starting line",
  "sc_close": "Close menu, suggestions or dialog",
  "sc_help": "Open this help",
  "sc_lang": "Cycle language EN → KR → 中文 → 日本語",
  "sc_or": "or",
  "sc_search": "Focus search",
  "sc_theme": "Toggle Light / Dark",
  "score_all_link": "See the full scoreboard →",
  "score_first_chip": "First round · measured {t} KST",
  "score_from_high": "from high",
  "score_lead": "Yesterday 09:00 KST → Today 09:00 KST",
  "score_legal": "Public posts and public price snapshots only. Nothing here says any account broke the law or committed fraud. Not financial advice. Takedown/correction: DM @memeiphq",
  "score_mcap": "mcap now",
  "score_measured_chip": "Measured {asof} KST",
  "score_note": "Measured {asof} KST · Public price snapshot (DexScreener) · Not financial advice",
  "score_note_first": "First round measured {asof} KST (not 09:00) · Fixed at 09:00 KST daily from {from} · Public price snapshot (DexScreener) · Not financial advice",
  "score_promo": "Promo post",
  "score_sub": "Daily 09:00 KST snapshot",
  "score_title": "24H SCOREBOARD",
  "scoreboard_sub": "Every day at 09:00 KST we re-measure the coins picked yesterday. Numbers only — no price predictions, not financial advice.",
  "search_btn": "Search",
  "search_ca_sealed": "The token scanner is sealed until release — it does not scan yet.",
  "search_ca_sealed_sub": "6 COINS LOCKED · DATE TBD",
  "search_empty": "“{q}” — no results. Try $NUKE · #001 · chadscabal · weather, or paste a Solana CA.",
  "search_label": "Search receipts, memes, coins and tips",
  "search_list_label": "Search suggestions",
  "search_ph": "Search receipts, coins…",
  "search_results": "{n} results",
  "shortcuts_btn": "Keyboard shortcuts",
  "shortcuts_note": "Shortcuts pause while you are typing in a field. All controls are also reachable by Tab.",
  "shortcuts_title": "Keyboard shortcuts",
  "sh_copy_btn": "Copy link",
  "sh_copied": "Copied ✓",
  "sh_copy_fail": "Copy failed",
  "sh_receipt_btn": "𝕏 Post this receipt",
  "sh_receipt_play_tpl": "MIHQ Receipt #{id} · {title} — {big} · {sub} · public numbers on record · Not financial advice",
  "sh_receipt_tpl": "MIHQ Receipt #{id} · {ticker} → {actual} against the “{target}” ({pct} of target) · public numbers on record · Not financial advice",
  "sh_score_btn": "𝕏 Post this result",
  "sh_score_tpl": "MIHQ Scorecard #{n} · {caption} → {rows} · measured {asof} · Not financial advice",
  "skip": "Skip to content",
  "snap_live": "live",
  "snap_script": "script",
  "snap_seed": "seed",
  "snap_sub": "weather_history.json",
  "snap_title": "Snapshot log",
  "st_100": "$100+ share",
  "st_10k": "$10K+ share",
  "st_1k": "$1K+ share",
  "st_fdv": "Median FDV",
  "st_fdv_sub": "fdv_usd · median",
  "st_playbook": "PLAYBOOK",
  "st_rate": "Creation speed",
  "st_rate_sub": "pools / min · ≈ {k}K / day",
  "st_sample": "Sample pools",
  "st_sample_sub": "{n} pools · {s}s window",
  "st_share_sub": "{b} of {n} pools",
  "st_surv": "1h survival",
  "st_surv_sub": "still trading after 1h",
  "st_surv_wait": "first value after 2 snapshots",
  "st_tracking": "TRACKING",
  "st_verified": "VERIFIED",
  "st_vol": "Median 24h volume",
  "st_vol_sub": "24h volume · median",
  "status_next": "NEXT · {date} {time} KST SCOREBOARD",
  "status_today": "TODAY · #{id} {name} {pct} OF TARGET",
  "status_today_plain": "TODAY · #{id} {name}",
  "sum_median": "median FDV",
  "sum_nocalls": "no price calls",
  "sum_pools": "{n} new Solana pools",
  "sum_yday": "yesterday {id}: {grade} ({miss})",
  "tag_case": "CASE",
  "tag_coin": "COIN",
  "tag_info": "INFO",
  "tag_page": "PAGE",
  "tag_scan": "SCAN",
  "th_10k": "$10K+ share",
  "th_cost": "Cost",
  "th_desc": "Detail",
  "th_fdv": "FDV",
  "th_forecast": "Forecast",
  "th_grade": "Grade",
  "th_issued": "Issued (KST)",
  "th_item": "Item",
  "th_measured": "Measured",
  "th_miss": "Miss",
  "th_num": "#",
  "th_permin": "/min",
  "th_pools": "Pools",
  "th_src": "src",
  "th_time": "Time (KST)",
  "th_vol": "Vol",
  "th_window": "Window",
  "theme_dark": "Dark",
  "theme_group": "Theme",
  "theme_light": "Light",
  "ticker_label": "MIHQ news ticker",
  "ticker_pause": "Pause ticker",
  "ticker_tpl_receipt": "PROMISE vs CHAIN #{id} — {tab}",
  "ticker_tpl_score_top": "24H SCOREBOARD · {ticker} {pct} from high · mcap {mcap}",
  "tip_btn": "＋ Submit a private tip",
  "tip_channel_b": "Private tip channel — X DM only.",
  "tip_channel_s": "Urgent tips go to @memeiphq by private X DM. This page is static and sends nothing.",
  "tip_copied": "Private memo copied. Paste it into a private X DM to @memeiphq — not a public post.",
  "tip_copy_fail": "Copy failed — select the memo text above and copy it manually.",
  "tip_err_note": "Add a few words on what to check.",
  "tip_err_private": "Please remove emails or phone numbers — no personal data.",
  "tip_err_url": "Enter a link that starts with https://",
  "tip_f_contact": "Your @handle for a reply (optional)",
  "tip_f_copy": "Copy private memo",
  "tip_f_dm": "Open X DM to @memeiphq ↗",
  "tip_f_note": "What should we look at? (facts, links, timeline)",
  "tip_f_url": "Target link (project, post, wallet…)",
  "tip_form_fine": "Nothing is sent from this page and no public post is opened. Copy the memo and paste it into a private X DM to @memeiphq — keep the tip out of public threads.",
  "tip_form_lead": "Write the details below. This static page sends nothing — copy the memo and send it to @memeiphq by private X DM.",
  "tip_form_title": "Private tip",
  "tip_kicker": "PRIVATE TIPS · NO PUBLIC QUEUE",
  "tip_memo_label": "Private memo — copied to your clipboard, nothing is sent",
  "tip_memo_tpl": "MIHQ private tip · {cat}\n{note}\n{url}\n— contact: {credit}",
  "tip_notice": "Tips are reviewed privately. We never publish pending targets so evidence stays intact.",
  "tip_status_b": "Private tip channel — X DM only.",
  "tip_status_s": "For urgent tips, DM @memeiphq on X privately. There is no public tip list, and no public post is opened from this page.",
  "tip_step_1": "Write a private memo — target link and one line on what to check.",
  "tip_step_2": "Copy it and send it to @memeiphq by private X DM. Never post it publicly.",
  "tip_step_3": "Reviewed privately. Nothing is published until it is verified.",
  "tip_title": "Submit a private tip",
  "v49_close": "Close",
  "v49_details": "Details",
  "v49_more": "Details — full story & evidence",
  "v49_read_guide": "How to read",
  "viz_copy_done": "Copied — paste it into an X post.",
  "viz_copy_fail": "Copy failed — select the text below and copy manually.",
  "viz_copy_line": "X-ready one-liner",
  "viz_copy_x": "Copy summary for X",
  "viz_download_done": "Downloaded {f}",
  "viz_export_csv": "Download CSV",
  "viz_export_json": "Download JSON",
  "viz_hist_desc": "Bar chart: $100+ {a}%, $1K+ {b}%, $10K+ {c}% of {n} new pools.",
  "viz_hist_sub": "24h volume buckets · {n} new pools",
  "viz_hist_title": "Volume distribution",
  "viz_trend_aria": "Line chart of $10K+ share: {vals}.",
  "viz_trend_empty": "1 snapshot recorded. The trend line fills in after the next 23:00 KST snapshot.",
  "viz_trend_one": "1 snapshot · latest {v}%",
  "viz_trend_points": "{n} snapshots · latest {v}%",
  "viz_trend_sub": "$10K+ share across snapshots",
  "viz_trend_title": "Weather trend",
  "w49_details": "Details — charts, metrics, definitions, log",
  "w49_grade": "Yesterday’s forecast: “under 1 in {pred}.” Today: 1 in {meas}. ({grade})",
  "w49_head": "{b} of {n} new coins cleared $10K.",
  "w49_miss": "Yesterday’s forecast: “under 1 in {pred}.” Today: 1 in {meas}. We missed. ({grade} +{miss}pp)",
  "w49_score_cta": "See yesterday’s scoreboard →",
  "w49_src": "GeckoTerminal · DexScreener public APIs · $0 server",
  "w_ceiling": "ceiling ≤",
  "w_crumb": "MIHQ WEATHER",
  "w_floor": "floor ≥",
  "w_live_btn": "Refresh live",
  "w_status_error": "Live fetch failed — showing saved seed",
  "w_status_live": "LIVE · {t} · {n} pools",
  "w_status_loading": "Fetching live…",
  "w_status_seed": "SEED · {t}",
  "w_sub": "Solana new-pool weather — measured, not guessed, and graded the next day. Free public APIs, $0 server.",
  "w_title": "MIHQ WEATHER",
  "wc1_addr": "TBA at launch — Jupiter Lock 12m",
  "wc1_tag": "MIHQ Deploy · 1% locked",
  "wc2_addr": "TBA at launch — address published here",
  "wc2_tag": "MIHQ Public 1% · public wallet",
  "wc3_addr": "Not connected on-chain (0%)",
  "wc3_tag": "Personal cold wallet"
 },
 "ja": {
  "aa_seal": "エアドロップなし",
  "aa_text": "エアドロップはありません。「ウォレットアドレスを貼って」もありません。ルールは合計2%（1%は12か月ロック、1%は公開ウォレット）。残りの98%はそのまま市場へ。配るための余剰枠自体がありません。",
  "announce_case": "領収書 #{id} を開きました",
  "announce_lang": "言語：{lang}",
  "announce_theme": "テーマ：{theme}",
  "b1_line": "1日 <b>{l}</b>件の新規発行 → <b>{g}</b>件が卒業",
  "b1_title": "pump.fun · 2026-12-21",
  "b2_line": "累計 <b>{l}M</b>件 → <b>{g}</b>件が卒業 · 現在 $100K 以上 <b>{a}</b>件 · $1M 以上 <b>{b}</b>件",
  "b2_title": "累計",
  "b3_line": "最高で $100K 超え · ピーク中央値 <b>${m}</b>",
  "b3_title": "2026年8月の卒業生",
  "basis_sub": "pump.fun · なぜ重要か",
  "basis_tag": "なぜ重要か",
  "basis_title": "基準率",
  "brand_aria": "MEMEIPHQ — MIHQ HUB ホーム",
  "brand_sub": "MIHQ HUB · タブロイド編集部 · ミーム＆領収書",
  "breadcrumb": "現在地",
  "cat_absurd": "とんでも主張",
  "cat_clean": "誠実なプロジェクト",
  "cat_funny": "面白ミーム",
  "cd_measuring": "測定中 · 通常 {time} KST 公開",
  "cd_prefix": "次の成績表まで",
  "cd_static": "{h}時間{m}分",
  "ci1": "<b>1% Jupiter Lock — 12ヶ月。</b> 発行ごとに1%を Jupiter Lock へ12ヶ月ロックします。",
  "ci2": "<b>1% 公開ウォレット。</b> 1%は公開ウォレットへ — アドレスはこのページに公開します。",
  "ci3": "<b>98% 市場。</b> 残り98%は市場流動性や買い戻し・焼却に使えます。ロックされた1%だけが動かせません。",
  "ci4": "<b>アカウントひとつ、声ひとつ、六つのコイン。</b> アカウントは @memeiphq のみ。コインは公開日が決まり次第、一つずつ解除されます。",
  "ci5_sealed": "<b>6コイン ロック中 · 公開日未定。</b> 6コインは確定・準備完了。名前・ティッカー・キャラクターは公開日が決まるまで非公開です。",
  "ci6": "<b>数字だけ、誇張なし。</b> 価格予測・リターン保証・「1000x」は0件。統計とオンチェーンの数字のみ。",
  "ci7": "<b>外れた予報も公開。</b> 昨日の予報が外れたら、今日の採点表にそのまま載せます。",
  "close": "閉じる",
  "coin_announce": "コイン #{n} ロック中 · 公開日：未定",
  "coin_aria": "コイン #{n} — ロック中。公開日：未定。",
  "coin_body": "このコインはロックされています。名前・ティッカー・キャラクターは公開日が決まるまで非公開です。<b>コイン{n}種確定・準備完了</b>。",
  "coin_details_hide": "閉じる ▴",
  "coin_details_show": "詳細 ▾",
  "coin_locked": "ロック中",
  "coin_no": "コイン #{n}",
  "coin_release": "公開日：未定",
  "coin_vault_aria": "コイン #{n} ミーム金庫 — 発売時公開",
  "coin_vault_sub": "コイン #{n} のミームは発売とともに、このカード内で公開されます。発売までは封印されたままです。",
  "coins_about": "MIHQが自ら制作・運営するオリジナルミームコインシリーズ。各コインのミームは発売とともに、このカード内で公開されます。",
  "coins_about_summary": "MIHQ コインシリーズについて",
  "coins_aria": "MIHQ コイン — 発売予定の MIHQ ミームコイン6種",
  "coins_detail_locked": "まだ施錠中",
  "coins_follow_btn": "公開日をいち早く受け取る → @memeiphq をフォロー ↗",
  "coins_follow_note": "名前・ティッカー・公開日は @memeiphq で真っ先に発表します。",
  "coins_ledger_link": "このコインのルールは？→ 透明台帳",
  "coins_rule_airdrop": "エアドロップ 0",
  "coins_rule_lock": "1% 12か月ロック",
  "coins_rule_market": "98% 市場",
  "coins_rule_public": "1% 公開ウォレット",
  "coins_rules_title": "全コイン共通ルール",
  "coins_sub": "名前もティッカーも0個。最初の鍵が開く日、ここと @memeiphq に同時に出ます。",
  "coins_tape": "MIHQ コイン · {n}種ロック中",
  "coins_title": "六つ、まだ施錠中。",
  "coins_vault_kicker": "MIHQ ミーム金庫",
  "coins_vault_note": "MIHQのミームは各コインの発売とともに、そのコインのカード内で公開されます。",
  "coins_vault_tag": "封印 · 発売時公開",
  "coins_vault_title": "ミーム金庫（発売時公開）",
  "cost_ai": "AI クレジット",
  "cost_ai_d": "このページは 0 — 静的 HTML/CSS/JS",
  "cost_api": "市場データ",
  "cost_api_d": "GeckoTerminal · DexScreener 公開API（無料、CORS対応）",
  "cost_domain": "ドメイン（任意）",
  "cost_domain_d": "今は無料サブドメイン · ドメインは任意",
  "cost_domain_sub": "約 $1/月 任意",
  "cost_hosting": "ホスティング",
  "cost_hosting_d": "静的ページ · GitHub Pages / Cloudflare Pages 無料枠",
  "cost_sync": "データ同期",
  "cost_sync_d": "ローカルスクリプト snapshot_weather.py → JSON ファイル",
  "cost_total": "合計",
  "d1_graded_open": "{t} KST 採点",
  "data_none": "データが読み込まれていません。",
  "def_buckets": "金額帯",
  "def_forecast": "予報",
  "def_median": "FDV中央値",
  "def_miss": "ズレ",
  "def_permin": "プール/分",
  "def_sample": "サンプル",
  "def_seed": "シード",
  "def_sources": "出典（無料）",
  "def_sub": "数字の作り方",
  "def_title": "定義",
  "def_window": "計測時間",
  "doc_desc": "MEMEIPHQ · MIHQ HUB — ミームと領収書を扱うタブロイド、PROMISE vs CHAIN 領収書DB、自分の予報を自分で採点する $0/日の天気ボード、発売とともに開く封印ミーム金庫、発売予定のロック済みコイン6種、そして非公開で検証してから公開するタレコミ窓口。価格予測はありません — 数字だけ。",
  "doc_title": "MEMEIPHQ — MIHQ HUB · 今日の領収書、フィード、コイン、非公開タレコミ",
  "doors_sub_ledger": "$0.00/日の透明台帳",
  "doors_sub_tip": "非公開 — 公開待ち一覧なし",
  "doors_sub_weather": "毎日の Solana 新規プール天気",
  "drop_f_cat": "カテゴリ",
  "drop_legal": "公開リンクのみ · 個人情報禁止 · 名誉毀損禁止 · 公開前に審査",
  "drop_my_nocredit": "匿名",
  "feed_lead": "約束は彼らがした。数字はチェーンに残った。",
  "feed_next_cta": "今日の成績表：昨日の3つ、いま何％？→",
  "feed_rule_1": "煽りなし。ボットなし。数字だけ。",
  "feed_rule_2": "元の投稿にリンクする。私たちの言葉だけを信じる必要はありません。",
  "feed_rule_3": "数字が違っていたら X で教えてください — 訂正には日付を残します。",
  "feed_rules_note": "実在の政治家0人。個人情報0件。断定的な言葉0件。",
  "feed_rules_title": "MIHQ ハウスルール",
  "feed_sub": "PROMISE vs CHAIN の領収書を一か所にまとめたアーカイブ。公開された約束とオンチェーンの数字を並べます。事実・日付・リンクのみ — 断定的な表現なし、価格予測なし、投資助言なし。",
  "feed_tag": "領収書 · アーカイブ",
  "feed_title": "THE FEED",
  "follow": "@memeiphq をフォロー",
  "footer_note": "静的ページ · 追跡なし、アカウントなし、Cookieなし — このブラウザに保存するのは言語とテーマの設定だけです（localStorage）。このサイトの内容はどれも投資助言ではありません。データ：GeckoTerminal · DexScreener（無料公開API）· api.fxtwitter.com · 公開 Solana RPC。",
  "footer_tag": "今日の領収書 · フィード · コイン · 非公開タレコミ",
  "grade_sub": "自己採点ログ",
  "grade_tag": "外れも公開",
  "grade_title": "昨日の予報 vs 今日の実測",
  "hero_badge_alt": "02 番 MIHQ 公式バッジ",
  "hero_cta_receipt": "今日の領収書を見る →",
  "hero_headline": "誇張はツッコミ、<br>残るのは<em>数字だけ</em>。",
  "hero_live": "LIVE · 最終測定 {asof} KST",
  "hero_receipt_h1": "今日の領収書",
  "hero_sub": "2%だけ保有 · エアドロップ 0 · 98% は市場へ",
  "hero_today_lead": "「{target}」と謳った {ticker}、いまは {mcap}——",
  "hero_today_pct": "目標の {num}",
  "hk001_actual_note": "目標の0.016%",
  "hk001_who_main": "フォロワー<b>4.3万</b>のアカウント",
  "hk001_who_sub": "「1000x MINIMUM」の投稿",
  "hk002_actual_note": "目標の0.64%",
  "hk002_who_main": "フォロワー<b>43.4万</b>のアカウント",
  "hk002_who_sub": "「INSIDER LAUNCH」の投稿",
  "hk003_actual_note": "3つのウォレット残高 0.0014〜0.0031",
  "hk003_big": "80秒",
  "hk003_bigsub": "20〜50%変動・タレコミ",
  "hk003_promise_note": "同じウォレット・同じサイズ",
  "hk003_promise_val": "月 $30K",
  "hk003_title": "ウォレット<span class=\"d\">3</span>つ",
  "hk003_who_main": "<span class=\"rc-handle\">@Dionysus_crypto</span> · 閲覧 <b>7,431</b>",
  "hk003_who_sub": "“SAME 3 WALLETS. SAME 5 NUMBERS.”",
  "hk_1000x": "最低1000倍",
  "hk_actual": "実際",
  "hk_claim": "タレコミの主張",
  "hk_more_home": "経緯・証拠をすべて見る →",
  "hk_of_target": "{target}比",
  "hk_onchain": "オンチェーン実測",
  "hk_orig": "元の投稿 ↗",
  "hk_playbook": "手口のタレコミ",
  "hk_promise": "約束",
  "hk_target": "$10M 目標",
  "hk_verified": "検証済み",
  "hk_who": "誰が",
  "home_receipt_all": "すべての領収書",
  "home_receipt_counter": "追跡 {n}件 · 確認済み公開データのみ",
  "home_receipt_deck": "ミームコインの公開約束とオンチェーンの数字を並べて見せる領収書ボード — 毎日更新。",
  "home_receipt_kicker": "PROMISE vs CHAIN · 今日の領収書",
  "home_receipt_open": "領収書を開く",
  "home_receipt_updated": "更新",
  "home_strip_coins": "MIHQ コイン",
  "home_strip_coins_val": "{n}種ロック中 · 公開日未定",
  "home_strip_label": "ひと目でわかる数字",
  "home_strip_ledger": "透明台帳",
  "home_strip_ledger_val": "$0.00/日",
  "home_strip_weather": "MIHQ WEATHER",
  "l49_cta": "このルールで出る6つのコイン →",
  "l49_details": "詳しく見る — 運営費台帳・憲法・ウォレット",
  "l49_noair": "エアドロップはありません。ウォレットアドレスも受け取りません。",
  "l49_split_aria": "1% 12か月ロック · 1% 公開ウォレット · 98% 市場",
  "l_bill_cap": "今日の運営費",
  "l_bill_meta": "ブランド統合（2026-12-22）から <b>{d}</b>日 · 累計支出 <b>$0.00</b>",
  "l_bill_sub": "リアルタイムの運営費",
  "l_bill_tag": "$0.00 / 日",
  "l_bill_title": "今日の請求書",
  "l_const_sub": "すべてのコインに毎回同じ",
  "l_const_tag": "固定ルール",
  "l_const_title": "1% + 1% 憲法",
  "l_cost_sub": "月あたり",
  "l_cost_tag": "合計 $0.00 / 月",
  "l_cost_title": "運営費台帳",
  "l_crumb": "透明台帳",
  "l_fineprint": "広告0、アフィリエイト0、追跡スクリプト0。すべての数字は公開APIと公開投稿だけから来ています。",
  "l_sub": "ブランド統合から{d}日目——ホスティング0・データ0・追跡0",
  "l_title": "1日 $0.00。",
  "lang_group": "言語",
  "marquee_slogan": "2% 保有 · 1% 12か月ロック · 1% 公開ウォレット · エアドロップ 0 · 98% は市場へ",
  "nav_coins": "MIHQ コイン",
  "nav_feed": "フィード",
  "nav_home": "ホーム",
  "nav_ledger": "台帳",
  "nav_live_aria": "MIHQ LIVE — 24時間風刺ニュースルーム",
  "nav_live_sub": "MIHQ LIVE — 24時間風刺ニュースルーム · $0.00/日",
  "nav_more": "もっと",
  "nav_scoreboard": "成績表",
  "nav_tip": "非公開タレコミ",
  "nav_weather": "天気",
  "picks_link": "宣伝元ポストを見る",
  "picks_note": "選定日 {date} · 宣伝元ポストのスクリーンショット付き · 次回 09:00 KST スナップショットで再計測",
  "picks_title": "明日09:00に再測定する{n}つ",
  "pledge_cta": "MIHQ コインを見る →",
  "pledge_line": "MIHQ の保有は 2% のみ — 1% は 12 か月ロック + 1% 公開ウォレット · エアドロップ 0 · 98% は市場へ",
  "primary_nav": "メインメニュー",
  "r_claim_default": "主張",
  "r_count": "{shown} / {total} 件",
  "r_empty": "結果なし。例：<code>#001</code> · <code>NUKE</code> · <code>RealAlphaWhale</code> · <code>wallet</code>",
  "r_lesson": "一言の教訓",
  "r_measured": "実測 — 確認 {t}",
  "r_orig_show": "英語の元の見出し・要約を見る",
  "r_recheck": "再確認：",
  "r_search_label": "フィードを検索",
  "r_search_ph": "フィード内を検索 — ハンドル、ティッカー、数字、ウォレット…",
  "r_src_note": "KR · 中文 · 日本語 モードでは見出し・要約・教訓・更新行のみを翻訳し、原文の引用・ティッカー・数値・出典リンクはそのまま残します。",
  "r_stamp_fact": "事実",
  "r_stamp_fact_note": "事実 — 公開出典から実測した数字",
  "r_stamp_joke": "ジョーク",
  "r_timeline": "タイムライン",
  "r_update": "更新",
  "r_wallets": "投稿で名指しされたウォレット（公開アドレス）",
  "r_zoom": "大きく見る",
  "r_zoom_alt": "PROMISE vs CHAIN 領収書カード",
  "sb_caption": "昨日09:00に紹介した{n}つ、24時間後。",
  "sb_defs_label": "定義・免責",
  "sb_next_cta": "MIHQ コインも同じ物差しで測る →",
  "sb_picks_details": "詳しく見る — 出発点の数字・定義・元投稿",
  "sb_stamp": "成績表 #{n} · {time} KST",
  "sb_start_label": "出発点の数字",
  "sc_close": "メニュー・検索候補・ダイアログを閉じる",
  "sc_help": "このヘルプを開く",
  "sc_lang": "言語切替 EN → KR → 中文 → 日本語",
  "sc_or": "または",
  "sc_search": "検索欄へ移動",
  "sc_theme": "ライト / ダーク切替",
  "score_all_link": "成績表をすべて見る →",
  "score_first_chip": "初回 · {t} KST 測定",
  "score_from_high": "高値比",
  "score_lead": "昨日 09:00 KST → 今日 09:00 KST",
  "score_legal": "公開された投稿と公開相場のスナップショットのみを記録します。特定アカウントの違法性や詐欺を断定するものではありません。投資助言ではありません。削除・訂正のご連絡：@memeiphq DM",
  "score_mcap": "現在の時価総額",
  "score_measured_chip": "{asof} KST 測定",
  "score_note": "測定 {asof} KST · 公開相場スナップショット（DexScreener）· 投資助言ではありません",
  "score_note_first": "初回の測定時刻：{asof} KST（09:00 ではありません）· {from} から毎日 09:00 KST 固定 · 公開相場スナップショット（DexScreener）· 投資助言ではありません",
  "score_promo": "宣伝元ポスト",
  "score_sub": "毎日 09:00 KST 固定スナップショット",
  "score_title": "24H SCOREBOARD",
  "scoreboard_sub": "毎日 09:00 KST、昨日選んだコインを測り直します。数字のみ — 価格予測なし、投資助言ではありません。",
  "search_btn": "検索",
  "search_ca_sealed": "トークンスキャナーは公開まで封鎖中 — まだスキャンしません。",
  "search_ca_sealed_sub": "6コイン ロック中 · 公開日未定",
  "search_empty": "「{q}」— 結果なし。例：$NUKE · #001 · chadscabal · weather、または Solana CA を貼り付け。",
  "search_label": "領収書・ミーム・コイン・タレコミを検索",
  "search_list_label": "検索候補",
  "search_ph": "領収書 · コイン · ミーム…",
  "search_results": "{n} 件の結果",
  "shortcuts_btn": "キーボードショートカット",
  "shortcuts_note": "入力欄に文字を打っている間はショートカットが止まります。すべての操作は Tab でも可能です。",
  "shortcuts_title": "キーボードショートカット",
  "sh_copy_btn": "リンクをコピー",
  "sh_copied": "コピーしました ✓",
  "sh_copy_fail": "コピー失敗",
  "sh_receipt_btn": "𝕏 この領収書を投稿",
  "sh_receipt_play_tpl": "MIHQ 領収書 #{id} · {title} — {big} · {sub} · 公開数字の記録 · 投資助言ではありません",
  "sh_receipt_tpl": "MIHQ 領収書 #{id} · {ticker} → 「{target}」に対し {actual}（目標の {pct}）· 公開数字の記録 · 投資助言ではありません",
  "sh_score_btn": "𝕏 この結果を投稿",
  "sh_score_tpl": "MIHQ 成績表 #{n} · {caption} → {rows} · 測定 {asof} · 投資助言ではありません",
  "skip": "本文へスキップ",
  "snap_live": "ライブ",
  "snap_script": "スクリプト",
  "snap_seed": "シード",
  "snap_sub": "weather_history.json",
  "snap_title": "スナップショット記録",
  "st_100": "$100+ 比率",
  "st_10k": "$10K+ 比率",
  "st_1k": "$1K+ 比率",
  "st_fdv": "FDV 中央値",
  "st_fdv_sub": "fdv_usd · 中央値",
  "st_playbook": "手口記録",
  "st_rate": "生成速度",
  "st_rate_sub": "プール/分 · 約 {k}K/日",
  "st_sample": "サンプルプール",
  "st_sample_sub": "プール{n}件 · {s}秒窓",
  "st_share_sub": "{n}件中 {b}件",
  "st_surv": "1h 生存率",
  "st_surv_sub": "1時間後も取引中の割合",
  "st_surv_wait": "スナップショット2回目から算出",
  "st_tracking": "追跡中",
  "st_verified": "検証済み",
  "st_vol": "24h出来高 中央値",
  "st_vol_sub": "24h出来高 · 中央値",
  "status_next": "次回 · {date} {time} KST 成績表",
  "status_today": "今日 · #{id} {name} 目標の {pct}",
  "status_today_plain": "今日 · #{id} {name}",
  "sum_median": "FDV中央値",
  "sum_nocalls": "価格予測なし",
  "sum_pools": "Solana 新規プール {n}件",
  "sum_yday": "昨日 {id}: {grade} ({miss})",
  "tag_case": "事例",
  "tag_coin": "コイン",
  "tag_info": "案内",
  "tag_page": "ページ",
  "tag_scan": "スキャン",
  "th_10k": "$10K+ 割合",
  "th_cost": "費用",
  "th_desc": "内容",
  "th_fdv": "FDV",
  "th_forecast": "予報",
  "th_grade": "評価",
  "th_issued": "発行 (KST)",
  "th_item": "項目",
  "th_measured": "実測",
  "th_miss": "ズレ",
  "th_num": "#",
  "th_permin": "/min",
  "th_pools": "プール",
  "th_src": "出典",
  "th_time": "時刻 (KST)",
  "th_vol": "Vol",
  "th_window": "計測時間",
  "theme_dark": "ダーク",
  "theme_group": "テーマ",
  "theme_light": "ライト",
  "ticker_label": "MIHQ ニュースティッカー",
  "ticker_pause": "ティッカーを一時停止",
  "ticker_tpl_receipt": "PROMISE vs CHAIN #{id} — {tab}",
  "ticker_tpl_score_top": "24H SCOREBOARD · {ticker} 高値比 {pct} · 時価総額 {mcap}",
  "tip_btn": "＋ 非公開でタレコミ",
  "tip_channel_b": "非公開タレコミ窓口 — X DM専用。",
  "tip_channel_s": "急ぎのタレコミは X の @memeiphq へ非公開 DM で。このページは静的ページで、何も送信しません。",
  "tip_copied": "非公開メモをコピーしました。公開投稿ではなく、X の @memeiphq への非公開 DM に貼り付けてください。",
  "tip_copy_fail": "コピーに失敗しました — 上のメモを選択して手動でコピーしてください。",
  "tip_err_note": "何を確認するのか数文字書いてください。",
  "tip_err_private": "メールアドレスや電話番号は消してください — 個人情報は入れないでください。",
  "tip_err_url": "https:// で始まるリンクを入力してください。",
  "tip_f_contact": "返信を受け取る @ハンドル（任意）",
  "tip_f_copy": "非公開メモをコピー",
  "tip_f_dm": "X @memeiphq の DM を開く ↗",
  "tip_f_note": "何を確認すべきですか？（事実・リンク・時系列）",
  "tip_f_url": "対象リンク（プロジェクト・投稿・ウォレット…）",
  "tip_form_fine": "このページからは何も送信されず、公開投稿も開きません。メモをコピーして X の @memeiphq へ非公開 DM に貼り付けてください — 内容は公開の場に出さないでください。",
  "tip_form_lead": "下に内容を書いてください。この静的ページは何も送信しません — メモをコピーして X の @memeiphq へ非公開 DM で送ってください。",
  "tip_form_title": "非公開タレコミ",
  "tip_kicker": "非公開タレコミ · 公開待ち一覧なし",
  "tip_memo_label": "非公開メモ — クリップボードにコピーするだけで送信されません",
  "tip_memo_tpl": "MIHQ 非公開タレコミ · {cat}\n{note}\n{url}\n— 連絡先：{credit}",
  "tip_notice": "タレコミは非公開で審査します。証拠隠滅を防ぐため、審査待ちの対象一覧は公開しません。",
  "tip_status_b": "非公開タレコミ窓口 — X DM専用。",
  "tip_status_s": "急ぎのタレコミは X の @memeiphq へ非公開 DM で。公開のタレコミ一覧はなく、このページから公開投稿が開くこともありません。",
  "tip_step_1": "非公開メモを書く — 対象リンクと確認してほしい点を一行。",
  "tip_step_2": "コピーして X の @memeiphq へ非公開 DM で送る。公開投稿はしない。",
  "tip_step_3": "非公開で審査。検証されるまで何も公開しません。",
  "tip_title": "非公開でタレコミする",
  "v49_close": "閉じる",
  "v49_details": "詳しく見る",
  "v49_more": "詳しく見る — 経緯・証拠すべて",
  "v49_read_guide": "読み方",
  "viz_copy_done": "コピーしました — Xの投稿に貼り付けてください。",
  "viz_copy_fail": "コピー失敗 — 下の文章を選択して手動でコピーしてください。",
  "viz_copy_line": "X用の一行要約",
  "viz_copy_x": "X用の要約をコピー",
  "viz_download_done": "{f} をダウンロードしました",
  "viz_export_csv": "CSV をダウンロード",
  "viz_export_json": "JSON をダウンロード",
  "viz_hist_desc": "棒グラフ：新規プール{n}件のうち $100+ {a}%、$1K+ {b}%、$10K+ {c}%。",
  "viz_hist_sub": "24h出来高バケット · 新規プール{n}件",
  "viz_hist_title": "出来高分布",
  "viz_trend_aria": "$10K+ 比率の折れ線グラフ：{vals}。",
  "viz_trend_empty": "スナップショット1件を記録。次の 23:00 KST スナップショットから推移線がつながります。",
  "viz_trend_one": "スナップショット1件 · 最新 {v}%",
  "viz_trend_points": "スナップショット{n}件 · 最新 {v}%",
  "viz_trend_sub": "スナップショット別 $10K+ 比率",
  "viz_trend_title": "天気の推移",
  "w49_details": "詳しく見る — チャート・指標・定義・記録",
  "w49_grade": "昨日の予報「{pred}個に1個未満」→ 今日は{meas}個に1個。（{grade}）",
  "w49_head": "新しく出た{n}個のうち$10Kを超えたのは{b}個。",
  "w49_miss": "昨日の予報「{pred}個に1個未満」→ 今日は{meas}個に1個。外れた（{grade} +{miss}pp）",
  "w49_score_cta": "昨日の成績表を見る →",
  "w49_src": "GeckoTerminal · DexScreener 公開API · サーバー費 $0",
  "w_ceiling": "上限 ≤",
  "w_crumb": "MIHQ WEATHER",
  "w_floor": "下限 ≥",
  "w_live_btn": "ライブ更新",
  "w_status_error": "ライブ取得失敗 — 保存済みシードを表示中",
  "w_status_live": "ライブ · {t} · プール{n}件",
  "w_status_loading": "ライブ取得中…",
  "w_status_seed": "シード · {t}",
  "w_sub": "Solana 新規プール天気 — 推測ではなく実測、翌日に自分で採点。無料公開API、サーバー費用 $0。",
  "w_title": "MIHQ WEATHER",
  "wc1_addr": "発行時に公開 — Jupiter Lock 12ヶ月",
  "wc1_tag": "MIHQ Deploy · 1% ロック",
  "wc2_addr": "発行時に公開 — このページにアドレス掲載",
  "wc2_tag": "MIHQ Public 1% · 公開ウォレット",
  "wc3_addr": "オンチェーン未接続 (0%)",
  "wc3_tag": "個人コールドウォレット"
 },
 "ko": {
  "aa_seal": "에어드랍 없음",
  "aa_text": "에어드랍은 없습니다. “지갑 주소 남겨 주세요” 같은 것도 없습니다. 우리 규칙은 총 2% — 1%는 12개월 잠금, 1%는 공개 지갑. 나머지 98%는 시장에 그대로 풀립니다. 나눠 줄 여유 물량 자체가 없습니다.",
  "announce_case": "영수증 #{id} 열었음",
  "announce_lang": "언어: {lang}",
  "announce_theme": "테마: {theme}",
  "b1_line": "하루 <b>{l}</b>개 출시 → <b>{g}</b>개 졸업",
  "b1_title": "pump.fun · 2026-12-21",
  "b2_line": "누적 <b>{l}M</b>개 → <b>{g}</b>개 졸업 · 현재 $100K 이상 <b>{a}</b>개 · $1M 이상 <b>{b}</b>개",
  "b2_title": "누적",
  "b3_line": "$100K 이상 찍은 적 있음 · 최고가 중앙값 <b>${m}</b>",
  "b3_title": "2026년 8월 졸업생",
  "basis_sub": "pump.fun · 왜 중요한가",
  "basis_tag": "왜 중요한가",
  "basis_title": "기저율",
  "brand_aria": "MEMEIPHQ — MIHQ 허브 홈",
  "brand_sub": "MIHQ 허브 · 짤과 영수증으로 만드는 타블로이드",
  "breadcrumb": "현재 위치",
  "cat_absurd": "어이없는 주장",
  "cat_clean": "정직한 프로젝트",
  "cat_funny": "웃긴 짤",
  "cd_measuring": "측정 중 · 보통 {time} KST 공개",
  "cd_prefix": "다음 성적표까지",
  "cd_static": "{h}시간 {m}분",
  "ci1": "<b>1% Jupiter Lock — 12개월.</b> 발행 즉시 1%를 Jupiter Lock으로 12개월 락업합니다.",
  "ci2": "<b>1% 공개 지갑.</b> 1%는 공개 지갑으로 분리 — 주소를 이 페이지에 공개합니다.",
  "ci3": "<b>98% 시장.</b> 나머지 98%는 시장 유통·바이백 소각에 쓰일 수 있습니다. 락된 1%만 움직일 수 없습니다.",
  "ci4": "<b>계정 하나, 목소리 하나, 코인 여섯.</b> 계정은 @memeiphq 하나뿐입니다. 코인은 공개일이 정해지면 하나씩 열립니다.",
  "ci5_sealed": "<b>코인 6종 잠김 · 공개일 미정.</b> 코인 6종은 모두 준비됐지만 잠겨 있습니다. 이름·티커·캐릭터는 공개일이 정해질 때까지 숨겨 둡니다.",
  "ci6": "<b>숫자만, 과장 없음.</b> 가격 예측·수익 보장·“1000x” 0건. 통계와 온체인 숫자만.",
  "ci7": "<b>빗나간 예보를 공개합니다.</b> 어제 예보가 빗나가면 오늘 채점표에 그대로 올립니다.",
  "close": "닫기",
  "coin_announce": "코인 #{n} 잠김 · 공개 일정: 미정.",
  "coin_aria": "코인 #{n} — 잠김. 공개 일정: 미정.",
  "coin_body": "이 코인은 잠겨 있습니다. 이름·티커·캐릭터는 공개 일정이 정해질 때까지 숨겨 둡니다. <b>코인 {n}종 확정 준비 완료</b>.",
  "coin_details_hide": "접기 ▴",
  "coin_details_show": "자세히 ▾",
  "coin_locked": "잠김",
  "coin_no": "코인 #{n}",
  "coin_release": "공개 일정: 미정",
  "coin_vault_aria": "코인 #{n} 짤방 금고 — 발행 시 공개",
  "coin_vault_sub": "코인 #{n}의 짤방은 발행과 함께 이 카드 안에서 공개됩니다. 발행 전까지는 봉인 상태로 둡니다.",
  "coins_about": "MIHQ가 직접 만들고 운영하는 자체 밈코인 시리즈. 각 코인의 짤방은 발행과 함께 이 카드 안에서 공개됩니다.",
  "coins_about_summary": "MIHQ 코인 시리즈 소개",
  "coins_aria": "MIHQ 코인 — 준비 중인 MIHQ 밈코인 6종",
  "coins_detail_locked": "아직 잠김",
  "coins_follow_btn": "첫 공개일 먼저 받기 → @memeiphq 팔로우 ↗",
  "coins_follow_note": "이름·티커·공개일은 @memeiphq에서 가장 먼저 발표합니다.",
  "coins_ledger_link": "우리 코인 규칙은? → 투명 원장",
  "coins_rule_airdrop": "에어드랍 0",
  "coins_rule_lock": "1% 12개월 락",
  "coins_rule_market": "98% 시장",
  "coins_rule_public": "1% 공개 지갑",
  "coins_rules_title": "모든 코인 공통 규칙",
  "coins_sub": "이름도 티커도 0개. 첫 번째 자물쇠가 열리는 날, 여기와 @memeiphq에 같이 올라갑니다.",
  "coins_tape": "MIHQ 코인 · {n}종 잠김",
  "coins_title": "여섯 개, 아직 잠김.",
  "coins_vault_kicker": "MIHQ 짤방 금고",
  "coins_vault_note": "MIHQ 짤방은 각 코인이 발행되면 해당 코인 카드 안에서 공개됩니다.",
  "coins_vault_tag": "봉인 · 발행 시 공개",
  "coins_vault_title": "짤방 금고 (발행 시 공개)",
  "cost_ai": "AI 크레딧",
  "cost_ai_d": "이 페이지에는 0 — 정적 HTML/CSS/JS",
  "cost_api": "시장 데이터",
  "cost_api_d": "GeckoTerminal · DexScreener 공개 API (무료, CORS 허용)",
  "cost_domain": "도메인 (선택)",
  "cost_domain_d": "지금은 무료 서브도메인 · 도메인은 선택",
  "cost_domain_sub": "~$1/월 선택",
  "cost_hosting": "호스팅",
  "cost_hosting_d": "정적 페이지 · GitHub Pages / Cloudflare Pages 무료 티어",
  "cost_sync": "데이터 동기화",
  "cost_sync_d": "로컬 스크립트 snapshot_weather.py → JSON 파일",
  "cost_total": "합계",
  "d1_graded_open": "{t} KST 채점 예정",
  "data_none": "데이터를 불러오지 못했습니다.",
  "def_buckets": "구간",
  "def_forecast": "예보",
  "def_median": "FDV 중앙값",
  "def_miss": "빗나감",
  "def_permin": "분당 풀",
  "def_sample": "샘플",
  "def_seed": "시드",
  "def_sources": "출처 (무료)",
  "def_sub": "숫자가 만들어지는 방식",
  "def_title": "정의",
  "def_window": "측정 구간",
  "doc_desc": "MEMEIPHQ MIHQ 허브 — 짤과 영수증을 다루는 타블로이드, PROMISE vs CHAIN 영수증 DB, 자기 예보를 스스로 채점하는 하루 $0 날씨 보드, 발행과 함께 열리는 봉인된 짤방 금고, 준비 중인 밈코인 6종, 비공개로 검수하는 제보 창구. 가격 예측은 없습니다 — 숫자만.",
  "doc_title": "MEMEIPHQ — MIHQ 허브 · 오늘의 영수증, 피드, 코인, 비공개 제보",
  "doors_sub_ledger": "$0.00/day 투명 원장",
  "doors_sub_tip": "비공개 — 공개 대기열 없음",
  "doors_sub_weather": "매일 보는 솔라나 신규 풀 날씨",
  "drop_f_cat": "카테고리",
  "drop_legal": "공개 링크만 · 개인정보 금지 · 명예훼손 금지 · 게시 전 검수",
  "drop_my_nocredit": "익명",
  "feed_lead": "약속은 그들이 했고, 숫자는 체인에 남았다.",
  "feed_next_cta": "오늘 성적표: 어제 코인 3개, 지금 몇 %? →",
  "feed_rule_1": "억지 홍보 없음. 봇 없음. 숫자만.",
  "feed_rule_2": "원문 게시물을 링크한다. 우리 말만 믿으라고 하지 않는다.",
  "feed_rule_3": "숫자가 틀렸으면 X에서 알려 주세요 — 정정에는 날짜를 남깁니다.",
  "feed_rules_note": "실존 정치인 0명. 개인정보 0건. 단정어 0건.",
  "feed_rules_title": "MIHQ 하우스 룰",
  "feed_sub": "PROMISE vs CHAIN 영수증을 한곳에 모은 박제. 공개 약속과 온체인 숫자를 나란히 둡니다. 사실·날짜·링크만 — 단정하는 말, 가격 예측, 투자 조언 없음.",
  "feed_tag": "영수증 · 박제",
  "feed_title": "THE FEED",
  "follow": "팔로우 @memeiphq",
  "footer_note": "정적 페이지 · 추적 없음, 계정 없음, 쿠키 없음 — 이 브라우저에는 언어·테마 설정만 저장됩니다(localStorage). 이 사이트의 어떤 내용도 투자 조언이 아닙니다. 데이터: GeckoTerminal · DexScreener(무료 공개 API) · api.fxtwitter.com · 공개 Solana RPC.",
  "footer_tag": "오늘의 영수증 · 피드 · 코인 · 비공개 제보",
  "grade_sub": "자체 채점 기록",
  "grade_tag": "빗나간 것도 공개",
  "grade_title": "어제 예보 vs 오늘 실측",
  "hero_badge_alt": "02번 MIHQ 공식 배지",
  "hero_cta_receipt": "오늘의 영수증 보기 →",
  "hero_headline": "헛소리는 <em>팩폭</em>하고,<br>남는 건 <em>숫자뿐.</em>",
  "hero_live": "LIVE · 최종 측정 {asof} KST",
  "hero_receipt_h1": "오늘의 영수증",
  "hero_sub": "2%만 보유 · 에어드랍 0 · 98%는 시장 몫",
  "hero_today_lead": "“{target}”라던 {ticker}, 지금 {mcap} —",
  "hero_today_pct": "목표의 {num}",
  "hk001_actual_note": "목표의 0.016%",
  "hk001_who_main": "팔로워 <b>4.3만</b> 계정",
  "hk001_who_sub": "“1000x MINIMUM” 게시물",
  "hk002_actual_note": "목표의 0.64%",
  "hk002_who_main": "팔로워 <b>43.4만</b> 계정",
  "hk002_who_sub": "“INSIDER LAUNCH” 게시물",
  "hk003_actual_note": "3개 지갑 잔고 0.0014~0.0031",
  "hk003_big": "80초",
  "hk003_bigsub": "20~50% 변동 · 제보",
  "hk003_promise_note": "같은 지갑 · 같은 크기",
  "hk003_promise_val": "월 $30K",
  "hk003_title": "지갑 <span class=\"d\">3</span>개",
  "hk003_who_main": "<span class=\"rc-handle\">@Dionysus_crypto</span> · 조회 <b>7,431</b>",
  "hk003_who_sub": "“SAME 3 WALLETS. SAME 5 NUMBERS.”",
  "hk_1000x": "최소 1000배",
  "hk_actual": "실제",
  "hk_claim": "제보 주장",
  "hk_more_home": "전체 경위·증거 보기 →",
  "hk_of_target": "{target} 대비",
  "hk_onchain": "온체인 실측",
  "hk_orig": "원글 보기 ↗",
  "hk_playbook": "수법 제보",
  "hk_promise": "약속",
  "hk_target": "$10M 목표",
  "hk_verified": "검증됨",
  "hk_who": "누가",
  "home_receipt_all": "영수증 전체",
  "home_receipt_counter": "추적 {n}건 · 확인된 공개 데이터만",
  "home_receipt_deck": "밈코인이 공개로 내건 약속과 온체인 숫자를 나란히 보여 줍니다 — 매일 갱신.",
  "home_receipt_kicker": "PROMISE vs CHAIN · 오늘의 영수증",
  "home_receipt_open": "영수증 열기",
  "home_receipt_updated": "업데이트",
  "home_strip_coins": "MIHQ 코인",
  "home_strip_coins_val": "{n}개 잠김 · 공개일 미정",
  "home_strip_label": "한눈에 보는 숫자",
  "home_strip_ledger": "투명 원장",
  "home_strip_ledger_val": "$0.00/일",
  "home_strip_weather": "MIHQ WEATHER",
  "l49_cta": "이 규칙으로 나올 코인 6개 →",
  "l49_details": "자세히 보기 — 운영비 원장·헌법·지갑",
  "l49_noair": "에어드랍은 없습니다. 지갑 주소도 받지 않습니다.",
  "l49_split_aria": "1% 12개월 락 · 1% 공개 지갑 · 98% 시장",
  "l_bill_cap": "오늘의 운영비",
  "l_bill_meta": "브랜드 통합(2026-12-22) 이후 <b>{d}</b>일 · 누적 지출 <b>$0.00</b>",
  "l_bill_sub": "실시간 운영비",
  "l_bill_tag": "$0.00 / 일",
  "l_bill_title": "오늘의 운영비 청구서",
  "l_const_sub": "모든 코인에 똑같이",
  "l_const_tag": "고정 규칙",
  "l_const_title": "1% + 1% 헌법",
  "l_cost_sub": "월 기준",
  "l_cost_tag": "합계 $0.00 / 월",
  "l_cost_title": "운영비 원장",
  "l_crumb": "투명 원장",
  "l_fineprint": "광고 0개, 제휴 링크 0개, 추적 스크립트 0개. 모든 숫자는 공개 API와 공개 게시물에서만 옵니다.",
  "l_sub": "브랜드 통합 이후 {d}일째 — 호스팅 0 · 데이터 0 · 추적 0",
  "l_title": "하루 $0.00.",
  "lang_group": "언어",
  "marquee_slogan": "2% 보유 · 1% 12개월 락 · 1% 공개 지갑 · 에어드랍 0 · 98% 시장 몫",
  "nav_coins": "MIHQ 코인",
  "nav_feed": "피드",
  "nav_home": "홈",
  "nav_ledger": "원장",
  "nav_live_aria": "MIHQ LIVE — 24시간 풍자 뉴스룸",
  "nav_live_sub": "MIHQ LIVE — 24시간 풍자 뉴스룸 · $0.00/일",
  "nav_more": "더보기",
  "nav_scoreboard": "성적표",
  "nav_tip": "비공개 제보",
  "nav_weather": "날씨",
  "picks_link": "홍보 원글 보기",
  "picks_note": "선정 {date} · 홍보 원글 캡처 첨부 · 다음 09:00 KST 스냅샷에서 다시 측정",
  "picks_title": "내일 09:00에 다시 잴 {n}개",
  "pledge_cta": "MIHQ 코인 보기 →",
  "pledge_line": "MIHQ 코인은 2%만 보유합니다 — 1% 12개월 락 + 1% 공개 지갑 · 에어드랍 0 · 98%는 시장 몫",
  "primary_nav": "주요 메뉴",
  "r_claim_default": "주장",
  "r_count": "{shown} / {total}건",
  "r_empty": "검색 결과가 없습니다. 예: <code>#001</code> · <code>NUKE</code> · <code>RealAlphaWhale</code> · <code>wallet</code>",
  "r_lesson": "한 줄 교훈",
  "r_measured": "실측 — 확인 {t}",
  "r_orig_show": "영문 원문 제목·요약 보기",
  "r_recheck": "재확인:",
  "r_search_label": "피드 검색",
  "r_search_ph": "피드 전체 검색 — 핸들, 티커, 숫자, 지갑…",
  "r_src_note": "KR · 中文 · 日本語 모드에서는 제목·요약·교훈·업데이트만 번역하며, 원문 인용·티커·수치·출처 링크는 변형 없이 그대로 둡니다.",
  "r_stamp_fact": "사실",
  "r_stamp_fact_note": "FACT — 공개 출처에서 실측한 숫자",
  "r_stamp_joke": "농담",
  "r_timeline": "타임라인",
  "r_update": "업데이트",
  "r_wallets": "게시물에 나온 지갑 (공개 주소)",
  "r_zoom": "카드 크게 보기",
  "r_zoom_alt": "PROMISE vs CHAIN 영수증 카드",
  "sb_caption": "어제 09:00에 소개한 {n}개, 24시간 뒤.",
  "sb_defs_label": "정의·면책",
  "sb_next_cta": "MIHQ 코인도 같은 자로 잰다 →",
  "sb_picks_details": "자세히 보기 — 출발선 숫자·정의·원글",
  "sb_stamp": "성적표 #{n} · {time} KST",
  "sb_start_label": "출발선 숫자",
  "sc_close": "메뉴 · 검색 제안 · 대화상자 닫기",
  "sc_help": "이 도움말 열기",
  "sc_lang": "언어 순환 EN → KR → 中文 → 日本語",
  "sc_or": "또는",
  "sc_search": "검색창으로 이동",
  "sc_theme": "라이트 / 다크 전환",
  "score_all_link": "성적표 전체 보기 →",
  "score_first_chip": "첫 회차 · {t} KST 측정",
  "score_from_high": "고점 대비",
  "score_lead": "어제 09:00에 소개한 코인 → 오늘 09:00 성적표",
  "score_legal": "공개된 게시물과 공개 시세 스냅샷만 기록합니다. 특정 계정의 위법성이나 사기 여부를 단정하지 않으며, 투자 조언이 아닙니다. 삭제·정정 요청: @memeiphq DM",
  "score_mcap": "현재 시총",
  "score_measured_chip": "{asof} KST 측정",
  "score_note": "측정 {asof} KST · 공개 시세 스냅샷(DexScreener) · 투자 조언 아님",
  "score_note_first": "첫 회차 측정 시각: {asof} KST(09:00 아님) · {from}부터 매일 09:00 KST 고정 · 공개 시세 스냅샷(DexScreener) · 투자 조언 아님",
  "score_promo": "홍보 원글",
  "score_sub": "매일 09:00 KST 고정 스냅샷",
  "score_title": "24H SCOREBOARD",
  "scoreboard_sub": "매일 09:00 KST, 어제 고른 코인을 다시 잽니다. 숫자만 — 가격 예측 없음, 투자 조언 아님.",
  "search_btn": "검색",
  "search_ca_sealed": "토큰 스캐너는 공개 전까지 봉인 — 아직 스캔하지 않습니다.",
  "search_ca_sealed_sub": "코인 6종 잠김 · 공개일 미정",
  "search_empty": "“{q}” — 결과 없음. 예: $NUKE · #001 · chadscabal · weather, 또는 Solana CA 붙여넣기.",
  "search_label": "영수증, 짤, 코인, 제보 검색",
  "search_list_label": "검색 제안",
  "search_ph": "영수증 · 짤 · 코인 · CA 검색",
  "search_results": "결과 {n}개",
  "shortcuts_btn": "키보드 단축키",
  "shortcuts_note": "입력칸에 글자를 치는 동안에는 단축키가 멈춥니다. 모든 조작은 Tab으로도 가능합니다.",
  "shortcuts_title": "키보드 단축키",
  "sh_copy_btn": "링크 복사",
  "sh_copied": "복사됨 ✓",
  "sh_copy_fail": "복사 실패",
  "sh_receipt_btn": "𝕏 이 영수증 올리기",
  "sh_receipt_play_tpl": "MIHQ 영수증 #{id} · {title} — {big} · {sub} · 공개 숫자 기록 · 투자 조언 아님",
  "sh_receipt_tpl": "MIHQ 영수증 #{id} · {ticker} → “{target}” 대비 {actual} (목표의 {pct}) · 공개 숫자 기록 · 투자 조언 아님",
  "sh_score_btn": "𝕏 이 결과 올리기",
  "sh_score_tpl": "MIHQ 성적표 #{n} · {caption} → {rows} · 측정 {asof} · 투자 조언 아님",
  "skip": "본문으로 건너뛰기",
  "snap_live": "실시간",
  "snap_script": "스크립트",
  "snap_seed": "시드",
  "snap_sub": "weather_history.json",
  "snap_title": "스냅샷 기록",
  "st_100": "$100+ 비율",
  "st_10k": "$10K+ 비율",
  "st_1k": "$1K+ 비율",
  "st_fdv": "FDV 중앙값",
  "st_fdv_sub": "fdv_usd · 중앙값",
  "st_playbook": "제보된 수법",
  "st_rate": "생성 속도",
  "st_rate_sub": "분당 풀 · ≈ {k}K/일",
  "st_sample": "신규 풀 샘플",
  "st_sample_sub": "{n}개 풀 · {s}초 동안",
  "st_share_sub": "{n}개 중 {b}개",
  "st_surv": "1h 생존율",
  "st_surv_sub": "1시간 뒤에도 거래 중인 비율",
  "st_surv_wait": "스냅샷 2회부터 계산",
  "st_tracking": "추적 중",
  "st_verified": "검증됨",
  "st_vol": "거래량 중앙값",
  "st_vol_sub": "24h 거래량 · 중앙값",
  "status_next": "다음 · {date} {time} KST 성적표",
  "status_today": "오늘 · #{id} {name} 목표의 {pct}",
  "status_today_plain": "오늘 · #{id} {name}",
  "sum_median": "FDV 중앙값",
  "sum_nocalls": "가격 예측 없음",
  "sum_pools": "솔라나 신규 풀 {n}개",
  "sum_yday": "어제 {id}: {grade} ({miss})",
  "tag_case": "영수증",
  "tag_coin": "코인",
  "tag_info": "안내",
  "tag_page": "페이지",
  "tag_scan": "스캔",
  "th_10k": "$10K+ 비중",
  "th_cost": "비용",
  "th_desc": "내용",
  "th_fdv": "FDV",
  "th_forecast": "예보",
  "th_grade": "등급",
  "th_issued": "발행 (KST)",
  "th_item": "항목",
  "th_measured": "실측",
  "th_miss": "빗나감",
  "th_num": "#",
  "th_permin": "/min",
  "th_pools": "풀",
  "th_src": "출처",
  "th_time": "시각 (KST)",
  "th_vol": "Vol",
  "th_window": "측정 구간",
  "theme_dark": "다크",
  "theme_group": "테마",
  "theme_light": "라이트",
  "ticker_label": "MIHQ 속보 띠",
  "ticker_pause": "속보 띠 정지",
  "ticker_tpl_receipt": "PROMISE vs CHAIN #{id} — {tab}",
  "ticker_tpl_score_top": "24H SCOREBOARD · {ticker} 고점 대비 {pct} · 시총 {mcap}",
  "tip_btn": "＋ 비공개 제보하기",
  "tip_channel_b": "비공개 제보 창구 — X DM 전용.",
  "tip_channel_s": "급한 제보는 X @memeiphq 비공개 DM으로. 이 페이지는 정적 페이지라 아무것도 전송하지 않습니다.",
  "tip_copied": "비공개 메모를 복사했습니다. 공개 게시가 아닌 X @memeiphq 비공개 DM에 붙여넣으세요.",
  "tip_copy_fail": "복사 실패 — 위 메모를 직접 선택해 복사해 주세요.",
  "tip_err_note": "무엇을 확인할지 몇 글자 적어 주세요.",
  "tip_err_private": "이메일·전화번호는 빼 주세요 — 개인정보는 넣지 마세요.",
  "tip_err_url": "https://로 시작하는 링크를 넣어 주세요.",
  "tip_f_contact": "회신받을 @핸들 (선택)",
  "tip_f_copy": "비공개 메모 복사",
  "tip_f_dm": "X @memeiphq DM 열기 ↗",
  "tip_f_note": "무엇을 봐야 하나요? (사실·링크·시점)",
  "tip_f_url": "대상 링크 (프로젝트·게시물·지갑…)",
  "tip_form_fine": "이 페이지에서는 아무것도 전송되지 않으며 공개 게시글도 열리지 않습니다. 메모를 복사해 X @memeiphq 비공개 DM에 붙여넣으세요 — 제보 내용은 공개 스레드에 올리지 마세요.",
  "tip_form_lead": "아래에 내용을 적어 주세요. 이 정적 페이지는 아무것도 전송하지 않습니다 — 메모를 복사해 X @memeiphq 비공개 DM으로 보내세요.",
  "tip_form_title": "비공개 제보",
  "tip_kicker": "비공개 제보 · 공개 대기열 없음",
  "tip_memo_label": "비공개 메모 — 클립보드에 복사만 되고 전송되지 않음",
  "tip_memo_tpl": "MIHQ 비공개 제보 · {cat}\n{note}\n{url}\n— 회신처: {credit}",
  "tip_notice": "제보 내용은 비공개로 검토합니다. 증거 인멸을 막기 위해 검토 대기 목록은 공개하지 않습니다.",
  "tip_status_b": "비공개 제보 창구 — X DM 전용.",
  "tip_status_s": "급한 제보는 X @memeiphq 비공개 DM으로 보내 주세요. 공개 제보 목록은 없으며, 이 페이지에서 공개 게시글이 열리지 않습니다.",
  "tip_step_1": "비공개 메모 작성 — 대상 링크와 확인할 내용 한 줄.",
  "tip_step_2": "복사해서 X @memeiphq 비공개 DM으로 보내기. 공개 게시 금지.",
  "tip_step_3": "비공개로 검토합니다. 검증되기 전에는 아무것도 게시하지 않습니다.",
  "tip_title": "비공개 제보하기",
  "v49_close": "접기",
  "v49_details": "자세히 보기",
  "v49_more": "자세히 보기 — 전체 경위·증거",
  "v49_read_guide": "읽는 법",
  "viz_copy_done": "복사됨 — X 게시물에 붙여넣으세요.",
  "viz_copy_fail": "복사 실패 — 아래 문장을 직접 선택해 복사하세요.",
  "viz_copy_line": "X용 한 줄 요약",
  "viz_copy_x": "X용 요약 복사",
  "viz_download_done": "{f} 다운로드 완료",
  "viz_export_csv": "CSV 다운로드",
  "viz_export_json": "JSON 다운로드",
  "viz_hist_desc": "막대그래프: 신규 풀 {n}개 중 $100+ {a}%, $1K+ {b}%, $10K+ {c}%.",
  "viz_hist_sub": "24h 거래량 구간 · 신규 풀 {n}개",
  "viz_hist_title": "거래량 분포",
  "viz_trend_aria": "$10K+ 비율 선그래프: {vals}.",
  "viz_trend_empty": "스냅샷 1개 기록됨. 다음 23:00 KST 스냅샷부터 추세선이 이어집니다.",
  "viz_trend_one": "스냅샷 1개 · 최신 {v}%",
  "viz_trend_points": "스냅샷 {n}개 · 최신 {v}%",
  "viz_trend_sub": "스냅샷별 $10K+ 비율",
  "viz_trend_title": "날씨 추세",
  "w49_details": "자세히 보기 — 차트·지표·정의·기록",
  "w49_grade": "어제 예보 “{pred}개 중 1개 미만” → 오늘 {meas}개 중 1개. ({grade})",
  "w49_head": "새로 나온 코인 {n}개 중 $10K를 넘은 건 {b}개.",
  "w49_miss": "어제 예보 “{pred}개 중 1개 미만” → 오늘 {meas}개 중 1개. 빗나갔다 ({grade} +{miss}pp)",
  "w49_score_cta": "어제 성적표 보기 →",
  "w49_src": "GeckoTerminal · DexScreener 공개 API · 서버비 $0",
  "w_ceiling": "상한 ≤",
  "w_crumb": "MIHQ WEATHER",
  "w_floor": "하한 ≥",
  "w_live_btn": "실시간 새로고침",
  "w_status_error": "실시간 실패 — 저장된 시드 표시 중",
  "w_status_live": "라이브 · {t} · {n}개 풀",
  "w_status_loading": "실시간 호출 중…",
  "w_status_seed": "시드 · {t}",
  "w_sub": "솔라나 신규 풀 날씨 — 추측이 아니라 실측, 다음 날 스스로 채점합니다. 무료 공개 API, 서버 비용 $0.",
  "w_title": "MIHQ WEATHER",
  "wc1_addr": "발행 시 공개 — Jupiter Lock 12개월",
  "wc1_tag": "MIHQ Deploy · 1% 락업",
  "wc2_addr": "발행 시 공개 — 이 페이지에 주소 게시",
  "wc2_tag": "MIHQ Public 1% · 공개 지갑",
  "wc3_addr": "온체인 연결 없음 (0%)",
  "wc3_tag": "개인 콜드월렛"
 },
 "zh": {
  "aa_seal": "没有空投",
  "aa_text": "没有空投，没有\"留下你的钱包地址\"。我们的规则是总共 2%：1% 锁定 12 个月，1% 公开钱包。其余 98% 直接进入市场。我们根本没有多余的筹码可以发放。",
  "announce_case": "已打开收据 #{id}",
  "announce_lang": "语言：{lang}",
  "announce_theme": "主题：{theme}",
  "b1_line": "一天 <b>{l}</b> 个新发 → <b>{g}</b> 个毕业",
  "b1_title": "pump.fun · 2026-12-21",
  "b2_line": "累计 <b>{l}M</b> 个新发 → <b>{g}</b> 个毕业 · 目前 $100K 以上 <b>{a}</b> 个 · $1M 以上 <b>{b}</b> 个",
  "b2_title": "累计",
  "b3_line": "最高曾突破 $100K · 峰值中位数 <b>${m}</b>",
  "b3_title": "2026 年 8 月毕业生",
  "basis_sub": "pump.fun · 为什么重要",
  "basis_tag": "为什么重要",
  "basis_title": "基准率",
  "brand_aria": "MEMEIPHQ — MIHQ HUB 首页",
  "brand_sub": "MIHQ HUB · 小报编辑部 · 梗图与收据",
  "breadcrumb": "当前位置",
  "cat_absurd": "离谱说法",
  "cat_clean": "正规项目",
  "cat_funny": "搞笑梗图",
  "cd_measuring": "测量中 · 通常 {time} KST 公布",
  "cd_prefix": "距下次成绩单",
  "cd_static": "{h}小时{m}分",
  "ci1": "<b>1% Jupiter Lock — 12 个月。</b> 每次发行的 1% 锁进 Jupiter Lock 12 个月。",
  "ci2": "<b>1% 公开钱包。</b> 1% 进入公开钱包 — 地址会公布在本页。",
  "ci3": "<b>98% 市场。</b> 剩下 98% 可用于市场流动性或回购销毁。只有锁定的 1% 不能动。",
  "ci4": "<b>一个账号，一个声音，六枚币种。</b> 账号只有 @memeiphq。发行日期确定后，币种逐一解锁。",
  "ci5_sealed": "<b>6枚币种已锁定 · 发布日期待定。</b> 六枚币种已就绪并锁定。名称、代码和角色在发布日期确定前保持隐藏。",
  "ci6": "<b>只看数字，不吹牛。</b> 无价格预测、无收益承诺、无“1000x”。只有统计与链上数字。",
  "ci7": "<b>偏差也公开。</b> 昨天的预测如果有偏差，原样登上今天的打分表。",
  "close": "关闭",
  "coin_announce": "币种 #{n} 已锁定 · 发布日期：待定",
  "coin_aria": "币种 #{n} — 已锁定。发布日期：待定。",
  "coin_body": "这枚币已锁定。名称、代码和角色在发布日期确定前保持隐藏。<b>{n} 款币种已就绪并锁定</b>。",
  "coin_details_hide": "收起 ▴",
  "coin_details_show": "详情 ▾",
  "coin_locked": "已锁定",
  "coin_no": "币种 #{n}",
  "coin_release": "发布日期：待定",
  "coin_vault_aria": "币种 #{n} 梗图金库 — 发行时公开",
  "coin_vault_sub": "币种 #{n} 的梗图将在发行时于本卡片内公开。发行前保持封存状态。",
  "coins_about": "由 MIHQ 亲自打造并运营的专属迷因币系列。每枚币的梗图会在发行时于卡片内公开。",
  "coins_about_summary": "MIHQ 迷因币系列介绍",
  "coins_aria": "MIHQ 迷因币 — 即将推出的 6 款 MIHQ 迷因币",
  "coins_detail_locked": "仍锁着",
  "coins_follow_btn": "抢先收到公开日 → 关注 @memeiphq ↗",
  "coins_follow_note": "名称、代码和发布日期都会在 @memeiphq 最先公布。",
  "coins_ledger_link": "这些币的规则是什么？→ 透明账本",
  "coins_rule_airdrop": "空投 0",
  "coins_rule_lock": "1% 锁定 12 个月",
  "coins_rule_market": "98% 市场",
  "coins_rule_public": "1% 公开钱包",
  "coins_rules_title": "每枚币共同的规则",
  "coins_sub": "名字 0 个、代号 0 个。第一把锁打开那天，这里和 @memeiphq 同时公布。",
  "coins_tape": "MIHQ 迷因币 · {n} 款已锁定",
  "coins_title": "六枚，还锁着。",
  "coins_vault_kicker": "MIHQ 梗图金库",
  "coins_vault_note": "MIHQ 的梗图将随每枚币的发行，在币种卡片内公开。",
  "coins_vault_tag": "封存 · 发行时公开",
  "coins_vault_title": "梗图金库（发行时公开）",
  "cost_ai": "AI 额度",
  "cost_ai_d": "本页成本为 0 — 纯静态 HTML/CSS/JS",
  "cost_api": "行情数据",
  "cost_api_d": "GeckoTerminal · DexScreener 公开 API（免费，支持 CORS）",
  "cost_domain": "域名（可选）",
  "cost_domain_d": "目前用免费子域名 · 域名可选",
  "cost_domain_sub": "约 $1/月，可选",
  "cost_hosting": "托管",
  "cost_hosting_d": "静态页面 · GitHub Pages / Cloudflare Pages 免费套餐",
  "cost_sync": "数据同步",
  "cost_sync_d": "本地脚本 snapshot_weather.py → JSON 文件",
  "cost_total": "合计",
  "d1_graded_open": "{t} KST 打分",
  "data_none": "数据未加载。",
  "def_buckets": "区间",
  "def_forecast": "预测",
  "def_median": "FDV 中位数",
  "def_miss": "偏差",
  "def_permin": "池/分钟",
  "def_sample": "样本",
  "def_seed": "种子",
  "def_sources": "来源（免费）",
  "def_sub": "数字是怎么算出来的",
  "def_title": "定义",
  "def_window": "统计时段",
  "doc_desc": "MEMEIPHQ · MIHQ HUB — 以梗图和收据为主的小报、PROMISE vs CHAIN 收据数据库、给自己的预测打分的 $0/天 天气看板、随发行解锁的封存梗图库、6 款即将推出的锁定币种，以及私下核实后再发布的私密投递通道。不做价格预测——只给数字。",
  "doc_title": "MEMEIPHQ — MIHQ HUB · 今日收据、动态、币种与私密投递",
  "doors_sub_ledger": "$0.00/天 透明账本",
  "doors_sub_tip": "私密 — 无公开待审列表",
  "doors_sub_weather": "每日 Solana 新池气象",
  "drop_f_cat": "分类",
  "drop_legal": "只收公开链接 · 禁止个人资料 · 禁止诽谤 · 发布前审核",
  "drop_my_nocredit": "匿名",
  "feed_lead": "承诺是他们放的，数字是链上留下的。",
  "feed_next_cta": "今日成绩单：昨天的 3 枚币，现在几个 %？→",
  "feed_rule_1": "不喊单。没有机器人。只看数字。",
  "feed_rule_2": "给原帖链接。不用只听我们说的。",
  "feed_rule_3": "数字有错就在 X 上告诉我们 — 更正一定带上日期。",
  "feed_rules_note": "没有现实政治人物。没有个人资料。没有定性词。",
  "feed_rules_title": "MIHQ 版规",
  "feed_sub": "把 PROMISE vs CHAIN 收据汇总在一处的存档。公开承诺与链上数字并排呈现。只有事实、日期和链接——不下定论、不做价格预测、不是投资建议。",
  "feed_tag": "收据 · 存档",
  "feed_title": "THE FEED",
  "follow": "关注 @memeiphq",
  "footer_note": "静态页面 · 无追踪、无账号、无 Cookie — 本浏览器仅保存语言和主题设置（localStorage）。本页任何内容都不是投资建议。数据：GeckoTerminal · DexScreener（免费公开 API）· api.fxtwitter.com · 公开 Solana RPC。",
  "footer_tag": "今日收据 · 动态 · 币种 · 私密投递",
  "grade_sub": "自评分记录",
  "grade_tag": "偏差照登",
  "grade_title": "昨日预测 vs 今日实测",
  "hero_badge_alt": "02 号 MIHQ 官方徽章",
  "hero_cta_receipt": "查看今日收据 →",
  "hero_headline": "戳破吹牛，<br>只留<em>数据</em>。",
  "hero_live": "LIVE · 最近测量 {asof} KST",
  "hero_receipt_h1": "今日收据",
  "hero_sub": "仅留 2% · 空投 0 · 98% 归市场",
  "hero_today_lead": "号称“{target}”的 {ticker}，现在市值 {mcap}——",
  "hero_today_pct": "目标的 {num}",
  "hk001_actual_note": "目标的 0.016%",
  "hk001_who_main": "粉丝 <b>4.3 万</b>的账号",
  "hk001_who_sub": "“1000x MINIMUM”帖子",
  "hk002_actual_note": "目标的 0.64%",
  "hk002_who_main": "粉丝 <b>43.4 万</b>的账号",
  "hk002_who_sub": "“INSIDER LAUNCH”帖子",
  "hk003_actual_note": "3 个钱包余额 0.0014~0.0031",
  "hk003_big": "80 秒",
  "hk003_bigsub": "20~50% 波动 · 爆料",
  "hk003_promise_note": "同样的钱包 · 同样的规模",
  "hk003_promise_val": "每月 $30K",
  "hk003_title": "<span class=\"d\">3</span> 个钱包",
  "hk003_who_main": "<span class=\"rc-handle\">@Dionysus_crypto</span> · 浏览 <b>7,431</b>",
  "hk003_who_sub": "“SAME 3 WALLETS. SAME 5 NUMBERS.”",
  "hk_1000x": "最低 1000 倍",
  "hk_actual": "实际",
  "hk_claim": "爆料说法",
  "hk_more_home": "查看全部经过与证据 →",
  "hk_of_target": "对比 {target}",
  "hk_onchain": "链上实测",
  "hk_orig": "查看原帖 ↗",
  "hk_playbook": "手法爆料",
  "hk_promise": "承诺",
  "hk_target": "$10M 目标",
  "hk_verified": "已验证",
  "hk_who": "是谁",
  "home_receipt_all": "全部收据",
  "home_receipt_counter": "追踪 {n} 条 · 只用已核实的公开数据",
  "home_receipt_deck": "把模因币公开许下的承诺和链上数字并排摆出来 — 每日更新。",
  "home_receipt_kicker": "PROMISE vs CHAIN · 今日收据",
  "home_receipt_open": "打开收据",
  "home_receipt_updated": "更新",
  "home_strip_coins": "MIHQ 迷因币",
  "home_strip_coins_val": "{n} 款锁定 · 发布日期待定",
  "home_strip_label": "数字一览",
  "home_strip_ledger": "透明账本",
  "home_strip_ledger_val": "$0.00/天",
  "home_strip_weather": "MIHQ WEATHER",
  "l49_cta": "按这个规则出的 6 枚币 →",
  "l49_details": "查看详情 — 运营成本账本·宪法·钱包",
  "l49_noair": "没有空投，也不收钱包地址。",
  "l49_split_aria": "1% 锁定 12 个月 · 1% 公开钱包 · 98% 市场",
  "l_bill_cap": "今日运营账单",
  "l_bill_meta": "品牌合并（2026-12-22）以来 <b>{d}</b> 天 · 累计支出 <b>$0.00</b>",
  "l_bill_sub": "实时账单",
  "l_bill_tag": "$0.00 / 天",
  "l_bill_title": "今日账单",
  "l_const_sub": "每枚币，每一次",
  "l_const_tag": "固定规则",
  "l_const_title": "1% + 1% 宪法",
  "l_cost_sub": "每月",
  "l_cost_tag": "合计 $0.00 / 月",
  "l_cost_title": "运营成本账本",
  "l_crumb": "透明账本",
  "l_fineprint": "0 个广告、0 个推广链接、0 个追踪脚本。所有数字都来自公开 API 与公开帖子。",
  "l_sub": "品牌合并后第 {d} 天——托管 0、数据 0、追踪 0",
  "l_title": "一天 $0.00。",
  "lang_group": "语言",
  "marquee_slogan": "2% 自持 · 1% 锁定 12 个月 · 1% 公开钱包 · 空投 0 · 98% 归市场",
  "nav_coins": "MIHQ 迷因币",
  "nav_feed": "动态",
  "nav_home": "首页",
  "nav_ledger": "账本",
  "nav_live_aria": "MIHQ LIVE — 24 小时讽刺新闻编辑室",
  "nav_live_sub": "MIHQ LIVE — 24 小时讽刺新闻编辑室 · $0.00/天",
  "nav_more": "更多",
  "nav_scoreboard": "成绩单",
  "nav_tip": "私密投递",
  "nav_weather": "天气",
  "picks_link": "查看宣传原帖",
  "picks_note": "选出日期 {date} · 附宣传原帖截图 · 将在下次 09:00 KST 快照重新测量",
  "picks_title": "明天 09:00 再量的 {n} 枚",
  "pledge_cta": "查看 MIHQ 迷因币 →",
  "pledge_line": "MIHQ 只持有 2% — 1% 锁定 12 个月 + 1% 公开钱包 · 空投 0 · 98% 归市场",
  "primary_nav": "主导航",
  "r_claim_default": "主张",
  "r_count": "{shown} / {total} 条",
  "r_empty": "没有结果。试试 <code>#001</code> · <code>NUKE</code> · <code>RealAlphaWhale</code> · <code>wallet</code>",
  "r_lesson": "一句教训",
  "r_measured": "实测 — 核对 {t}",
  "r_orig_show": "查看英文原标题与摘要",
  "r_recheck": "复查：",
  "r_search_label": "搜索动态",
  "r_search_ph": "在动态中搜索 — 账号、代币、数字、钱包…",
  "r_src_note": "KR · 中文 · 日本語 模式会翻译标题、摘要、教训与更新行；原文引用、代币代码、数字与来源链接保持不变。",
  "r_stamp_fact": "事实",
  "r_stamp_fact_note": "事实 — 从公开来源实测的数字",
  "r_stamp_joke": "玩笑",
  "r_timeline": "时间线",
  "r_update": "更新",
  "r_wallets": "帖子里点名的钱包（公开地址）",
  "r_zoom": "查看大图卡",
  "r_zoom_alt": "PROMISE vs CHAIN 收据卡",
  "sb_caption": "昨天 09:00 介绍的 {n} 枚，24 小时后。",
  "sb_defs_label": "定义·免责声明",
  "sb_next_cta": "MIHQ 币也用同一把尺子量 →",
  "sb_picks_details": "查看详情 — 起点数字·定义·原帖",
  "sb_stamp": "成绩单 #{n} · {time} KST",
  "sb_start_label": "起点数字",
  "sc_close": "关闭菜单、搜索建议或对话框",
  "sc_help": "打开本帮助",
  "sc_lang": "切换语言 EN → KR → 中文 → 日本語",
  "sc_or": "或",
  "sc_search": "聚焦搜索框",
  "sc_theme": "切换 浅色 / 深色",
  "score_all_link": "查看完整成绩单 →",
  "score_first_chip": "首轮 · {t} KST 测量",
  "score_from_high": "较最高点",
  "score_lead": "昨天 09:00 KST → 今天 09:00 KST",
  "score_legal": "仅记录公开帖子与公开行情快照。不认定任何账号违法或欺诈。非投资建议。删除/更正请求：私信 @memeiphq",
  "score_mcap": "当前市值",
  "score_measured_chip": "{asof} KST 测量",
  "score_note": "测量 {asof} KST · 公开行情快照（DexScreener）· 非投资建议",
  "score_note_first": "首轮测量时间：{asof} KST（非 09:00）· 自 {from} 起每日 09:00 KST 固定 · 公开行情快照（DexScreener）· 非投资建议",
  "score_promo": "宣传原帖",
  "score_sub": "每日 09:00 KST 固定快照",
  "score_title": "24H SCOREBOARD",
  "scoreboard_sub": "每天 09:00 KST 重新测量昨天选出的币种。只记数字 — 不做价格预测，也不是投资建议。",
  "search_btn": "搜索",
  "search_ca_sealed": "代币扫描器在发行前封存 — 暂不扫描。",
  "search_ca_sealed_sub": "6枚币种已锁定 · 发布日期待定",
  "search_empty": "“{q}” — 没有结果。试试 $NUKE · #001 · chadscabal · weather，或粘贴 Solana CA。",
  "search_label": "搜索收据、梗图、币种与投递",
  "search_list_label": "搜索建议",
  "search_ph": "搜索收据 · 币种 · 梗图…",
  "search_results": "{n} 条结果",
  "shortcuts_btn": "键盘快捷键",
  "shortcuts_note": "在输入框中打字时快捷键会暂停。所有控件也都可以用 Tab 到达。",
  "shortcuts_title": "键盘快捷键",
  "sh_copy_btn": "复制链接",
  "sh_copied": "已复制 ✓",
  "sh_copy_fail": "复制失败",
  "sh_receipt_btn": "𝕏 发布这张收据",
  "sh_receipt_play_tpl": "MIHQ 收据 #{id} · {title} — {big} · {sub} · 公开数字记录 · 非投资建议",
  "sh_receipt_tpl": "MIHQ 收据 #{id} · {ticker} → 对比“{target}”为 {actual}（目标的 {pct}）· 公开数字记录 · 非投资建议",
  "sh_score_btn": "𝕏 发布这个成绩",
  "sh_score_tpl": "MIHQ 成绩单 #{n} · {caption} → {rows} · 测量 {asof} · 非投资建议",
  "skip": "跳到正文",
  "snap_live": "实时",
  "snap_script": "脚本",
  "snap_seed": "种子",
  "snap_sub": "weather_history.json",
  "snap_title": "快照记录",
  "st_100": "$100+ 占比",
  "st_10k": "$10K+ 占比",
  "st_1k": "$1K+ 占比",
  "st_fdv": "FDV 中位数",
  "st_fdv_sub": "fdv_usd · 中位数",
  "st_playbook": "套路记录",
  "st_rate": "生成速度",
  "st_rate_sub": "池/分钟 · 约 {k}K/天",
  "st_sample": "样本池",
  "st_sample_sub": "{n} 个池 · {s} 秒窗口",
  "st_share_sub": "{n} 个中 {b} 个",
  "st_surv": "1h 存活率",
  "st_surv_sub": "1 小时后仍在交易的比例",
  "st_surv_wait": "第 2 个快照后给出首个数值",
  "st_tracking": "追踪中",
  "st_verified": "已核实",
  "st_vol": "24h 成交额中位数",
  "st_vol_sub": "24h 成交额 · 中位数",
  "status_next": "下次 · {date} {time} KST 成绩单",
  "status_today": "今日 · #{id} {name} 目标的 {pct}",
  "status_today_plain": "今日 · #{id} {name}",
  "sum_median": "FDV 中位数",
  "sum_nocalls": "不做价格预测",
  "sum_pools": "Solana 新池 {n} 个",
  "sum_yday": "昨日 {id}: {grade} ({miss})",
  "tag_case": "案例",
  "tag_coin": "币种",
  "tag_info": "提示",
  "tag_page": "页面",
  "tag_scan": "扫描",
  "th_10k": "$10K+ 占比",
  "th_cost": "费用",
  "th_desc": "说明",
  "th_fdv": "FDV",
  "th_forecast": "预测",
  "th_grade": "评级",
  "th_issued": "发布 (KST)",
  "th_item": "项目",
  "th_measured": "实测",
  "th_miss": "偏差",
  "th_num": "#",
  "th_permin": "/min",
  "th_pools": "池",
  "th_src": "来源",
  "th_time": "时间 (KST)",
  "th_vol": "Vol",
  "th_window": "统计时段",
  "theme_dark": "深色",
  "theme_group": "主题",
  "theme_light": "浅色",
  "ticker_label": "MIHQ 快讯条",
  "ticker_pause": "暂停快讯条",
  "ticker_tpl_receipt": "PROMISE vs CHAIN #{id} — {tab}",
  "ticker_tpl_score_top": "24H SCOREBOARD · {ticker} 较最高点 {pct} · 市值 {mcap}",
  "tip_btn": "＋ 私密投递",
  "tip_channel_b": "私密投递通道 — 仅限 X 私信。",
  "tip_channel_s": "紧急投递请走私信 X @memeiphq。本页是静态页面，不会发送任何内容。",
  "tip_copied": "私密备忘已复制。请粘贴到 X @memeiphq 的私信中，而不是公开帖子。",
  "tip_copy_fail": "复制失败 — 请手动选择上面的备忘文字复制。",
  "tip_err_note": "请写几句需要核实的内容。",
  "tip_err_private": "请去掉邮箱或电话号码 — 不要包含个人资料。",
  "tip_err_url": "请输入以 https:// 开头的链接。",
  "tip_f_contact": "用于回复的 @账号（可选）",
  "tip_f_copy": "复制私密备忘",
  "tip_f_dm": "打开 X @memeiphq 私信 ↗",
  "tip_f_note": "需要核实什么？（事实、链接、时间线）",
  "tip_f_url": "目标链接（项目、帖子、钱包…）",
  "tip_form_fine": "本页不会发送任何内容，也不会打开公开帖子。请复制备忘并粘贴到 X @memeiphq 的私信中 — 不要把投递内容发到公开讨论里。",
  "tip_form_lead": "在下方写下详情。本静态页面不会发送任何内容 — 请复制备忘并通过 X 私信发给 @memeiphq。",
  "tip_form_title": "私密投递",
  "tip_kicker": "私密投递 · 不公开待审列表",
  "tip_memo_label": "私密备忘 — 仅复制到剪贴板，不会发送",
  "tip_memo_tpl": "MIHQ 私密投递 · {cat}\n{note}\n{url}\n— 联系方式：{credit}",
  "tip_notice": "投递内容私下审核。为防止证据被销毁，我们不公开待审目标列表。",
  "tip_status_b": "私密投递通道 — 仅限 X 私信。",
  "tip_status_s": "紧急投递请私信 X @memeiphq。本站没有公开投递列表，也不会从此页打开公开帖子。",
  "tip_step_1": "写一条私密备忘 — 目标链接和一行说明。",
  "tip_step_2": "复制后通过 X 私信发给 @memeiphq。切勿公开发布。",
  "tip_step_3": "私下审核。未核实前不会发布任何内容。",
  "tip_title": "私密投递",
  "v49_close": "收起",
  "v49_details": "查看详情",
  "v49_more": "查看详情 — 全部经过与证据",
  "v49_read_guide": "阅读说明",
  "viz_copy_done": "已复制 — 粘贴到 X 帖子里。",
  "viz_copy_fail": "复制失败 — 请手动选中下面的文字复制。",
  "viz_copy_line": "X 用一行摘要",
  "viz_copy_x": "复制 X 用摘要",
  "viz_download_done": "已下载 {f}",
  "viz_export_csv": "下载 CSV",
  "viz_export_json": "下载 JSON",
  "viz_hist_desc": "柱状图：{n} 个新池中 $100+ {a}%、$1K+ {b}%、$10K+ {c}%。",
  "viz_hist_sub": "24h 成交额区间 · {n} 个新池",
  "viz_hist_title": "成交额分布",
  "viz_trend_aria": "$10K+ 占比折线图：{vals}。",
  "viz_trend_empty": "已记录 1 个快照。下一个 23:00 KST 快照之后趋势线会接上。",
  "viz_trend_one": "1 个快照 · 最新 {v}%",
  "viz_trend_points": "{n} 个快照 · 最新 {v}%",
  "viz_trend_sub": "各快照的 $10K+ 占比",
  "viz_trend_title": "天气趋势",
  "w49_details": "查看详情 — 图表·指标·定义·记录",
  "w49_grade": "昨天的预报“不到 {pred} 个里的 1 个”→ 今天 {meas} 个里有 1 个。（{grade}）",
  "w49_head": "新出的 {n} 个币里，越过 $10K 的只有 {b} 个。",
  "w49_miss": "昨天的预报“不到 {pred} 个里的 1 个”→ 今天 {meas} 个里有 1 个。猜偏了（{grade} +{miss}pp）",
  "w49_score_cta": "查看昨天的成绩单 →",
  "w49_src": "GeckoTerminal · DexScreener 公开 API · 服务器费 $0",
  "w_ceiling": "上限 ≤",
  "w_crumb": "MIHQ WEATHER",
  "w_floor": "下限 ≥",
  "w_live_btn": "刷新实时数据",
  "w_status_error": "实时获取失败 — 显示已保存的种子",
  "w_status_live": "实时 · {t} · {n} 个池",
  "w_status_loading": "正在获取实时数据…",
  "w_status_seed": "种子 · {t}",
  "w_sub": "Solana 新池天气 — 靠实测不靠猜，第二天给自己打分。免费公开 API，服务器成本 $0。",
  "w_title": "MIHQ WEATHER",
  "wc1_addr": "发行时公布 — Jupiter Lock 12 个月",
  "wc1_tag": "MIHQ Deploy · 1% 锁定",
  "wc2_addr": "发行时公布 — 地址会登在本页",
  "wc2_tag": "MIHQ Public 1% · 公开钱包",
  "wc3_addr": "未连接链上 (0%)",
  "wc3_tag": "个人冷钱包"
 }
};

  const state = {
    view: 'home', lang: 'en', theme: 'dark', themeUserSet: false,
    weather: null, receipts: null, feed: null, scoreboard: null, live: null, loaded: false,
    feedFilter: 'ALL', feedQuery: '', coinOpen: null,
    searchIndex: [], searchResults: [], searchActive: -1, searchFor: '',
    tickerPaused: false,
  };
  const renderedKey = {};

  /* ───────────── tiny helpers ───────────── */
  const esc = (s) => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

  const sleep = (ms) => new Promise((res) => setTimeout(res, ms));

  /* ── helpers: language ── */
  function caseBrief(c, field) {
    const pack = c && c.i18n && c.i18n[state.lang];
    if (pack && pack[field]) return pack[field];
    if (!c) return '';
    if (field === 'lesson') return state.lang === 'en' ? (c.lesson || '') : '';
    return c[field] || '';
  }
  function caseTabloid(c) {
    if (!c) return '';
    if (c.tabloid) { const v = c.tabloid[state.lang]; if (v) return v; if (c.tabloid.en) return c.tabloid.en; }
    return c.headline || '';
  }
  function feedText(f) { return (f && (f[state.lang] || f.en)) || ''; }
  function feedLinkLabel(f) { return (f && (f['link_label_' + state.lang] || f.link_label)) || ''; }
  function tagLabel(tag) { const k = 'r_stamp_' + String(tag || '').toLowerCase(); const v = t(k); return v === k ? tag : v; }
  function statusLabel(s) { const k = 'st_' + String(s || '').toLowerCase(); const v = t(k); return v === k ? s : v; }
  /* topbar status is computed from data — TODAY = latest receipt, NEXT = next 09:00 KST scoreboard */
  function latestCaseTargetPct(c) {
    const list = (c && c.measured) || [];
    for (let i = 0; i < list.length; i++) {
      const m = String((list[i] && list[i].sub) || '').match(/(\d+(?:\.\d+)?)%\s+of\s+the\s+\$?[\d.,]+\s*[KMBT]?\s*target/i);
      if (m) return m[1] + '%';
    }
    return '';
  }
  function nextScoreboardKst() {
    const meta = (state.scoreboard && state.scoreboard.meta) || {};
    const ref = String(meta.reference_time_kst || '09:00').match(/^(\d{1,2}):(\d{2})$/);
    const hh = ref ? Number(ref[1]) : 9, mm = ref ? Number(ref[2]) : 0;
    const now = new Date();
    const p = kstParts(now);
    let cand = Date.UTC(Number(p.year), Number(p.month) - 1, Number(p.day), hh - 9, mm);
    if (cand <= now.getTime()) cand += 86400000;
    const q = kstParts(new Date(cand));
    return { date: q.month + '-' + q.day, time: q.hour + ':' + q.minute };
  }
  function updateStatusBar() {
    const todayEl = $('.topbar-today'), nextEl = $('.topbar-next');
    const c = todaysReceipt();
    if (todayEl) {
      if (c) {
        const name = c.token || c.subject || '';
        const pct = latestCaseTargetPct(c);
        todayEl.textContent = pct ? t('status_today', { id: c.id, name, pct }) : t('status_today_plain', { id: c.id, name });
      } else {
        todayEl.textContent = t('status_today_plain', { id: '—', name: '' }).replace(/\s+/g, ' ').trim();
      }
    }
    if (nextEl) {
      const nx = nextScoreboardKst();
      nextEl.textContent = t('status_next', { date: nx.date, time: nx.time });
    }
  }

  function storeGet(key, fallback) {
    try { const v = window.localStorage.getItem(key); return v == null ? fallback : JSON.parse(v); }
    catch (e) { return fallback; }
  }
  function storeSet(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* private mode */ }
  }

  function t(key, vars) {
    const dict = STR[state.lang] || STR.en;
    let s = dict[key] !== undefined ? dict[key] : (STR.en[key] !== undefined ? STR.en[key] : key);
    if (vars) Object.keys(vars).forEach((k) => { s = s.split('{' + k + '}').join(String(vars[k])); });
    return s;
  }
  function announce(msg) {
    const el = $('#live-region'); if (!el) return;
    el.textContent = '';
    window.setTimeout(() => { el.textContent = msg; }, 30);
  }

  function kstParts(date) {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hour12: false,
    });
    const out = {};
    fmt.formatToParts(date).forEach((p) => { if (p.type !== 'literal') out[p.type] = p.value; });
    if (out.hour === '24') out.hour = '00';
    return out;
  }
  function fmtKst(input) {
    const d = new Date(input);
    if (isNaN(d.getTime())) return String(input || '—');
    const p = kstParts(d);
    return `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute} KST`;
  }
  function fmtKstShort(input) {
    const d = new Date(input);
    if (isNaN(d.getTime())) return String(input || '—');
    const p = kstParts(d);
    return `${p.month}-${p.day} ${p.hour}:${p.minute}`;
  }
  function fmtKstTime(input) {
    const d = new Date(input);
    if (isNaN(d.getTime())) return '—';
    const p = kstParts(d);
    return `${p.hour}:${p.minute} KST`;
  }
  function fmtUsd(v) {
    if (v == null || isNaN(Number(v))) return '—';
    const n = Number(v);
    if (n >= 1000) return '$' + Math.round(n).toLocaleString('en-US');
    if (n >= 100) return '$' + Number(n.toFixed(1));
    return '$' + Number(n.toFixed(2));
  }
  const looksLikeAddress = (q) => /^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(q);

  /* strict URL / asset allow-lists — receipt and weather data are rendered through these */
  const SAFE_URL_RE = /^https:\/\/(?:x\.com|twitter\.com|dexscreener\.com|api\.dexscreener\.com|geckoterminal\.com|api\.geckoterminal\.com|solscan\.io)\//i;
  const safeUrl = (u) => { const v = String(u || ''); return SAFE_URL_RE.test(v) ? v : '#'; };
  const safeAsset = (p) => { const v = String(p || ''); return /^assets\/[A-Za-z0-9_./-]+$/.test(v) && v.indexOf('..') === -1 ? v : 'assets/hq_stamp.webp'; };

  /* theme: Light | Dark — persisted; follows prefers-color-scheme until the user chooses */
  function applyTheme(theme, opts) {
    opts = opts || {};
    const next = theme === 'dark' ? 'dark' : 'light';
    state.theme = next;
    document.documentElement.dataset.theme = next;
    $$('.theme-btn').forEach((b) => {
      const on = b.dataset.themeSet === next;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    if (opts.persist) { storeSet(STORE.theme, next); state.themeUserSet = true; }
    if (opts.announce && state.loaded) announce(t('announce_theme', { theme: t(next === 'dark' ? 'theme_dark' : 'theme_light') }));
  }
  function setTheme(theme, opts) { applyTheme(theme, Object.assign({ persist: true, announce: true }, opts || {})); }
  function toggleTheme() { setTheme(state.theme === 'dark' ? 'light' : 'dark'); }

  /* ───────────── top bar clock ───────────── */
  function updateTopbarClock() {
    const el = $('#clock'); if (!el) return;
    const p = kstParts(new Date());
    el.textContent = `${p.year}-${p.month}-${p.day} ${p.hour}:${p.minute} KST`;
  }

  /* ───────────── static chrome i18n ───────────── */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-aria]').forEach((el) => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-i18n-ph]').forEach((el) => { el.setAttribute('placeholder', t(el.dataset.i18nPh)); });
    document.title = t('doc_title');
    const md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', t('doc_desc'));
    updateStatusBar();
  }

  /* ───────────── data helpers ───────────── */
  function currentSnapshot() {
    if (state.live) return state.live;
    const snaps = (state.weather && state.weather.snapshots) || [];
    return snaps.length ? snaps[snaps.length - 1] : null;
  }
  function gradedForecast() {
    const graded = ((state.weather && state.weather.forecasts) || [])
      .filter((f) => f.grade && f.grade !== 'OPEN')
      .sort((a, b) => String(a.graded_at || '').localeCompare(String(b.graded_at || '')));
    return graded.length ? graded[graded.length - 1] : null;
  }

  /* ───────────── More menu / sheet (one source list: Weather · Ledger · Private tip) ───────────── */
  const MORE_ITEMS = [
    ['weather', 'nav_weather', 'doors_sub_weather', ''],
    ['ledger', 'nav_ledger', 'doors_sub_ledger', ''],
    ['feed', 'nav_tip', 'doors_sub_tip', 'feed-tip'],
  ];
  function moreItemHtml(cls, nav, labelKey, subKey, anchor) {
    return `<button class="${cls}" type="button" data-nav="${nav}"${anchor ? ` data-anchor="${anchor}"` : ''}><span>${esc(t(labelKey))}<span class="door-link-sub">${esc(t(subKey))}</span></span></button>`;
  }
  function renderDoorsMenu() {
    const menu = $('#doors-menu'); if (!menu) return;
    menu.innerHTML = MORE_ITEMS.map((m) => `<li>${moreItemHtml('door-link', m[0], m[1], m[2], m[3])}</li>`).join('');
  }
  function renderSheet() {
    const list = $('#doors-sheet-list'); if (!list) return;
    list.innerHTML = MORE_ITEMS.map((m) => moreItemHtml('sheet-item', m[0], m[1], m[2], m[3])).join('');
  }

  function updateNavCurrent() {
    const v = state.view;
    const navV = /^coin[1-6]$/.test(v) ? 'coins' : v;
    $$('.nav-link[data-nav], .bn-item[data-nav]').forEach((el) => {
      if (el.dataset.nav === navV) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
    const isDoor = !PRIMARY.includes(navV);
    const db = $('#doors-btn');
    if (db) { db.classList.toggle('is-active', isDoor); if (isDoor) db.setAttribute('aria-current', 'page'); else db.removeAttribute('aria-current'); }
    const mb = $('#more-btn');
    if (mb) { mb.classList.toggle('is-active', isDoor); if (isDoor) mb.setAttribute('aria-current', 'page'); else mb.removeAttribute('aria-current'); }
    $$('#doors-menu .door-link').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === navV && !a.dataset.anchor));
    $$('#doors-sheet-list .sheet-item').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === navV));
  }

  function renderChrome() {
    updateStatusBar();
    renderDoorsMenu();
    renderSheet();
    renderTicker();
    updateNavCurrent();
  }

  /* ═════════════════════════ WEATHER DATA VIZ / EXPORT HELPERS ═════════════════════════ */
  function weatherSnapshotsAsc() {
    const snaps = ((state.weather && state.weather.snapshots) || []).slice();
    if (state.live && !snaps.some((s) => s && s.id === state.live.id)) snaps.push(state.live);
    return snaps.sort((a, b) => String(a.captured_at || '').localeCompare(String(b.captured_at || '')));
  }
  function weatherSeries() {
    return weatherSnapshotsAsc().map((s) => ({
      t: s.captured_at,
      v: s.shares_pct && s.shares_pct.gte_10000 != null ? Number(s.shares_pct.gte_10000) : null,
    })).filter((p) => p.v != null && isFinite(p.v));
  }
  function trendChartHtml(series) {
    const W = 520, H = 210, L = 44, R = 18, T = 26, B = 34;
    const plotW = W - L - R, plotH = H - T - B;
    const x = (i) => series.length === 1 ? L + plotW / 2 : L + (i * plotW / (series.length - 1));
    const y = (v) => T + (1 - Math.max(0, Math.min(100, v)) / 100) * plotH;
    const grid = [0, 25, 50, 75, 100].map((g) => {
      const gy = y(g).toFixed(1);
      return `<line class="chart-grid" x1="${L}" y1="${gy}" x2="${W - R}" y2="${gy}"/><text class="chart-label t-muted" x="${L - 8}" y="${Number(gy) + 4}" text-anchor="end">${g}%</text>`;
    }).join('');
    let path = '';
    if (series.length > 1) {
      const pts = series.map((p, i) => x(i).toFixed(1) + ',' + y(p.v).toFixed(1)).join(' ');
      const area = 'M ' + x(0).toFixed(1) + ' ' + (H - B).toFixed(1) + ' L ' + series.map((p, i) => x(i).toFixed(1) + ' ' + y(p.v).toFixed(1)).join(' L ') + ' L ' + x(series.length - 1).toFixed(1) + ' ' + (H - B).toFixed(1) + ' Z';
      path = `<path class="chart-area" d="${area}"/><polyline class="chart-line" points="${pts}"/>`;
    }
    const dots = series.map((p, i) => `<circle class="chart-dot" cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="5"/><text class="chart-label t-strong" x="${x(i).toFixed(1)}" y="${(y(p.v) - 12).toFixed(1)}" text-anchor="middle">${esc(String(p.v))}%</text>`).join('');
    let xl = '';
    if (series.length) {
      xl = `<text class="chart-label t-muted" x="${L}" y="${H - 10}" text-anchor="start">${esc(fmtKstShort(series[0].t))}</text>`;
      if (series.length > 1) xl += `<text class="chart-label t-muted" x="${W - R}" y="${H - 10}" text-anchor="end">${esc(fmtKstShort(series[series.length - 1].t))}</text>`;
    }
    const desc = t('viz_trend_aria', { vals: series.map((p) => p.v + '%').join(', ') });
    return `<svg class="viz-svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="trend-svg-title trend-svg-desc">
      <title id="trend-svg-title">${esc(t('viz_trend_title'))} — ${esc(t('viz_trend_sub'))}</title>
      <desc id="trend-svg-desc">${esc(desc)}</desc>
      ${grid}${path}${dots}${xl}
      <line class="chart-axis" x1="${L}" y1="${H - B}" x2="${W - R}" y2="${H - B}"/>
    </svg>`;
  }
  function histChartHtml(snap) {
    const b = (snap && snap.buckets && snap.buckets.volume_usd_24h) || {};
    const sh = (snap && snap.shares_pct) || {};
    const n = snap ? snap.pools_sampled : 0;
    const rows = [
      { label: '$100+', value: sh.gte_100, count: b.gte_100, cls: 'hist-b1' },
      { label: '$1K+', value: sh.gte_1000, count: b.gte_1000, cls: 'hist-b2' },
      { label: '$10K+', value: sh.gte_10000, count: b.gte_10000, cls: 'hist-b3' },
    ];
    const W = 360, H = 210, base = 158, top = 34, bw = 58, xs = [42, 151, 260];
    const bars = rows.map((r, i) => {
      const val = r.value != null ? Math.max(0, Math.min(100, Number(r.value))) : 0;
      const h = Math.round((val / 100) * (base - top));
      const yy = base - h;
      const cx = xs[i] + bw / 2;
      const valTxt = r.value != null ? String(r.value) + '%' : '—';
      return `<rect class="${r.cls}" x="${xs[i]}" y="${yy}" width="${bw}" height="${h}" rx="2"/><text class="chart-label hist-val t-strong" x="${cx}" y="${Math.max(16, yy - 8)}" text-anchor="middle">${esc(valTxt)}</text><text class="chart-label t-muted" x="${cx}" y="${base + 20}" text-anchor="middle">${r.label}</text><text class="chart-label t-muted" x="${cx}" y="${base + 36}" text-anchor="middle">${r.count != null ? esc(String(r.count)) : '—'}/${esc(String(n))}</text>`;
    }).join('');
    const desc = t('viz_hist_desc', { a: sh.gte_100 != null ? sh.gte_100 : '—', b: sh.gte_1000 != null ? sh.gte_1000 : '—', c: sh.gte_10000 != null ? sh.gte_10000 : '—', n });
    return `<svg class="viz-svg" viewBox="0 0 ${W} ${H}" role="img" aria-labelledby="hist-svg-title hist-svg-desc"><title id="hist-svg-title">${esc(t('viz_hist_title'))} — ${esc(t('viz_hist_sub', { n }))}</title><desc id="hist-svg-desc">${esc(desc)}</desc><line class="chart-axis" x1="24" y1="${base}" x2="${W - 24}" y2="${base}"/>${bars}</svg>`;
  }
  function weatherSummaryLine() {
    const snap = currentSnapshot();
    if (!snap) return '';
    const sh = snap.shares_pct || {};
    const g = gradedForecast();
    const pct = (v) => v != null ? v + '%' : '—';
    const parts = [
      'MIHQ WEATHER ' + fmtKst(snap.captured_at),
      t('sum_pools', { n: snap.pools_sampled }),
      '$100+ ' + pct(sh.gte_100),
      '$1K+ ' + pct(sh.gte_1000),
      '$10K+ ' + pct(sh.gte_10000),
      t('sum_median') + ' ' + fmtUsd(snap.medians && snap.medians.fdv_usd),
      (snap.pools_per_minute != null ? snap.pools_per_minute : '—') + '/min',
    ];
    if (g) parts.push(t('sum_yday', { id: g.id, grade: g.grade, miss: (g.miss_pp > 0 ? '+' : '') + g.miss_pp + 'pp' }));
    return parts.join(' · ') + ' · ' + t('sum_nocalls');
  }
  function csvCell(v) {
    const s = v == null ? '' : String(v);
    return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function exportWeatherCsvText() {
    const head = ['captured_at', 'pools_sampled', 'window_seconds', 'pools_per_minute', 'share_100_pct', 'share_1000_pct', 'share_10000_pct', 'median_volume_usd_24h', 'median_fdv_usd', 'source'];
    const rows = weatherSnapshotsAsc().map((s) => {
      const sh = s.shares_pct || {};
      const md = s.medians || {};
      return [s.captured_at, s.pools_sampled, s.window_seconds, s.pools_per_minute, sh.gte_100, sh.gte_1000, sh.gte_10000, md.volume_usd_24h, md.fdv_usd, s.source].map(csvCell).join(',');
    });
    return head.join(',') + '\n' + rows.join('\n') + '\n';
  }
  function exportWeatherJsonText() {
    const out = JSON.parse(JSON.stringify(state.weather || {}));
    out.snapshots = weatherSnapshotsAsc();
    out.exported_at = new Date().toISOString();
    out.exported_from = 'MEMEIPHQ · MIHQ HUB v4.7';
    return JSON.stringify(out, null, 2) + '\n';
  }
  function downloadText(filename, mime, text) {
    const blob = new Blob([text], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
    window.setTimeout(() => { try { URL.revokeObjectURL(url); } catch (e) { /* noop */ } }, 1500);
  }
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
    } catch (e) { /* fall through to execCommand */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', ''); ta.className = 'copy-proxy';
      document.body.appendChild(ta); ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return !!ok;
    } catch (e) { return false; }
  }
  function showCopyFeedback(text, isErr) {
    const el = $('#copy-feedback');
    if (el) { el.textContent = text; el.classList.toggle('is-err', !!isErr); }
    announce(text);
  }

  /* ═════════════════════════ v4 HELPERS ═════════════════════════ */

  /* ── ticker ── v4.6: only the two things that changed today — latest receipt + scoreboard #1 ── */
  function tickerTexts() {
    const arr = [];
    const c = todaysReceipt();
    if (c) arr.push(t('ticker_tpl_receipt', { id: c.id, tab: caseTabloid(c) }));
    const sb = state.scoreboard;
    const top = (sb && Array.isArray(sb.rows)) ? sb.rows.find((r) => r && r.ticker) : null;
    if (top) arr.push(t('ticker_tpl_score_top', { ticker: top.ticker, pct: top.from_high_pct, mcap: fmtMcapShort(top.mcap_usd) }));
    return arr;
  }
    function renderTicker() {
    const wrap = $('#hq-ticker'); const track = $('#ticker-track'); if (!wrap || !track) return;
    const one = tickerTexts().map((s) => `<span class="ticker-item">${esc(s)}</span>`).join('<span class="ticker-dot" aria-hidden="true">◆</span>');
    track.innerHTML = `<span class="ticker-copy">${one}</span><span class="ticker-copy" aria-hidden="true">${one}</span>`;
    wrap.hidden = false;
    wrap.classList.toggle('is-paused', !!state.tickerPaused);
    const btn = $('#ticker-pause');
    if (btn) {
      btn.setAttribute('aria-pressed', String(!!state.tickerPaused));
      btn.setAttribute('aria-label', t(state.tickerPaused ? 'ticker_play' : 'ticker_pause'));
      btn.textContent = state.tickerPaused ? '▶' : '❚❚';
    }
  }
  function toggleTicker() {
    state.tickerPaused = !state.tickerPaused;
    storeSet(STORE.ticker, state.tickerPaused);
    renderTicker();
  }

  /* ── today's receipt ── */
  function todaysReceipt() {
    const cases = (state.receipts && state.receipts.cases) || [];
    return cases.slice().sort((a, b) => String(b.date).localeCompare(String(a.date)) || String(b.id).localeCompare(String(a.id)))[0] || null;
  }
  function updateLineFor(c) {
    if (c.update) {
      if (c.update[state.lang]) return c.update[state.lang];
      if (c.update.en) return c.update.en;
    }
    return c.recheck || '';
  }

  /* ═════════════════════════ v4 HOME ═════════════════════════ */
  function receiptStatusChip(c) {
    return `<span class="status status-${esc(String(c.status).toLowerCase())}">${esc(statusLabel(c.status))}</span>`;
  }
  function coinCardHtml(n) {
    const open = state.coinOpen === n;
    return `<button class="v49-coin coin-toggle" type="button" id="coin-card-${n}" data-action="coin-toggle" data-coin="${n}" aria-expanded="${open ? 'true' : 'false'}" aria-controls="coin-detail" aria-label="${esc(t('coin_aria', { n }))}">
      <span class="v49-coin-lock" aria-hidden="true">${LOCK_SM}</span>
      <b class="v49-coin-no">#${esc(n)}</b>
    </button>`;
  }
  /* v4.9 · coin tap = common rules card (same for every coin; no names, tickers or hints) */
  function coinDetailHtml(n) {
    return `
    <div class="sealed-card coin-locked-page coin-detail-card v49-coin-detail" aria-labelledby="coin-detail-title">
      <div class="v49-cd-head">
        <span class="v49-cd-lock" aria-hidden="true">${LOCK_SM}</span>
        <div class="v49-cd-titles">
          <span class="sealed-no">${esc(t('coin_no', { n }))}</span>
          <h2 class="sealed-title" id="coin-detail-title">${esc(t('coins_detail_locked'))}</h2>
          <p class="coin-release-line">${esc(t('coin_release'))}</p>
        </div>
      </div>
      <div class="v49-rules">
        <div class="v49-rules-title">${esc(t('coins_rules_title'))}</div>
        <ul class="v49-rule-list">
          <li>${esc(t('coins_rule_lock'))}</li>
          <li>${esc(t('coins_rule_public'))}</li>
          <li>${esc(t('coins_rule_market'))}</li>
          <li>${esc(t('coins_rule_airdrop'))}</li>
        </ul>
      </div>
      <div class="v49-vault">
        <b>${esc(t('coins_vault_title'))}</b>
        <p>${esc(t('coins_vault_note'))}</p>
      </div>
    </div>`;
  }
  function syncCoinDetail() {
    const panel = $('#coin-detail'); if (!panel) return;
    const n = state.coinOpen;
    if (n) { panel.innerHTML = coinDetailHtml(n); panel.hidden = false; }
    else { panel.innerHTML = ''; panel.hidden = true; }
    const vault = $('#coins-vault'); if (vault) vault.hidden = !!n;
    $$('#view-coins .coin-toggle').forEach((b) => {
      const on = b.dataset.coin === n;
      b.setAttribute('aria-expanded', String(on));
      const lbl = b.querySelector('.coin-open-page'); if (lbl) lbl.textContent = t(on ? 'coin_details_hide' : 'coin_details_show');
    });
  }
  function fmtMcapShort(v) {
    const n = Number(v);
    if (v == null || !isFinite(n)) return '—';
    if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
    if (n >= 1e3) return '$' + Math.round(n / 1e3) + 'K';
    return '$' + Math.round(n);
  }
  function safeLocalImage(p) {
    const v = String(p || '').trim();
    if (!v || v.indexOf('..') !== -1 || /^[a-z][a-z0-9+.-]*:/.test(v) || v.indexOf('//') === 0) return '';
    return /^assets\/[A-Za-z0-9._\-\/]+\.(png|jpe?g|webp|gif|avif)$/i.test(v) ? v : '';
  }
  function promoLinkHtml(url, cls) {
    const u = safeUrl(url);
    return u !== '#' ? `<a class="ext-link ${cls}" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(t('picks_link'))}</a>` : '';
  }
  /* v4.9 · Scoreboard — big result tiles first, pledge as a thin ribbon, picks front = ticker + promo capture */
  function scoreResultTilesHtml(rows) {
    const cards = rows.slice(0, 3).map((r) => {
      const pct = String(r.from_high_pct || '—');
      const pctMatch = pct.match(/^-?\d+(?:\.\d+)?/);
      const pctNum = pctMatch ? pctMatch[0] : '';
      const mcap = fmtMcapShort(r.mcap_usd);
      return `
        <li class="v49-res-tile">
          <div class="v49-res-id">
            <b class="v49-res-ticker">${esc(r.ticker)}</b>
            <span class="v49-res-name">${esc(r.name || '')}</span>
          </div>
          <div class="v49-res-pct"${pctNum !== '' ? ` data-countup="${esc(pctNum)}" data-format="pct" data-final="${esc(pct)}"` : ''}>${esc(pct)}</div>
          <div class="v49-res-mcap"><b>${esc(mcap)}</b> <small>${esc(t('score_mcap'))} · ${esc(t('score_from_high'))}</small></div>
        </li>`;
    }).join('');
    return `<ol class="v49-res">${cards}</ol>`;
  }
  function scoreDefsHtml(note) {
    return `
      <div class="v49-defs">
        <p><b>${esc(t('score_lead'))}</b> · ${esc(t('score_sub'))}</p>
        <p>${esc(note)}</p>
        <p class="score-legal">${esc(t('score_legal'))}</p>
      </div>`;
  }
  function picksHtmlV49(meta, note) {
    const sb = state.scoreboard;
    const picks = (sb && Array.isArray(sb.today_picks)) ? sb.today_picks.filter((r) => r && r.ticker) : [];
    if (!picks.length) return '';
    const cards = picks.map((r) => {
      const cap = safeLocalImage(r.promo_capture);
      const alt = (r.promo_note || t('score_promo')) + ' — ' + r.ticker;
      return `
        <li class="v49-pick">
          <b class="v49-pick-ticker">${esc(r.ticker)}</b>
          ${cap
            ? `<button class="v49-pick-fig" type="button" data-action="lightbox" data-img="${esc(cap)}" data-cap="${esc(r.ticker + ' — ' + t('score_promo'))}" data-alt="${esc(alt)}"><img class="pick-img v49-pick-img" src="${esc(cap)}" alt="${esc(alt)}" loading="lazy" decoding="async"><span class="v49-pick-zoom" aria-hidden="true">${esc(t('r_zoom'))}</span></button>`
            : `<div class="v49-pick-nocap">${esc(r.name || '')}</div>`}
        </li>`;
    }).join('');
    const detailRows = picks.map((r) => {
      const pnote = String(r.promo_note || '').trim();
      const plink = promoLinkHtml(r.promo_url, 'pick-link');
      return `
        <li class="v49-pick-detail">
          <div class="v49-pd-head"><b class="score-ticker">${esc(r.ticker)}</b><span class="score-name">${esc(r.name || '')}</span></div>
          <div class="pick-stats">
            <span class="pick-stat"><b>${esc(r.from_high_pct || '—')}</b><small>${esc(t('score_from_high'))}</small></span>
            <span class="pick-stat"><b>${esc(fmtMcapShort(r.mcap_usd))}</b><small>${esc(t('score_mcap'))}</small></span>
          </div>
          ${pnote ? `<p class="pick-note"><b>${esc(t('score_promo'))}</b> ${esc(pnote)}</p>` : ''}
          ${plink}
        </li>`;
    }).join('');
    const date = String((meta && meta.as_of_kst) || '').slice(0, 10);
    return `
      <section class="v49-picks" aria-labelledby="sb-picks-title">
        <h2 class="picks-title" id="sb-picks-title">${esc(t('picks_title', { n: picks.length }))}</h2>
        <p class="picks-note">${esc(t('picks_note', { date }))}</p>
        <ul class="v49-pick-grid">${cards}</ul>
        <details class="v49-det v49-pick-det">
          <summary>${esc(t('sb_picks_details'))}</summary>
          <div class="v49-det-body">
            <h3 class="v49-det-h">${esc(t('sb_start_label'))}</h3>
            <ul class="v49-pick-detail-list">${detailRows}</ul>
            <h3 class="v49-det-h">${esc(t('sb_defs_label'))}</h3>
            ${scoreDefsHtml(note)}
          </div>
        </details>
      </section>`;
  }
  function homeScorePreviewHtml() {
    const sb = state.scoreboard;
    const rows = (sb && Array.isArray(sb.rows)) ? sb.rows.filter((r) => r && r.ticker).slice(0, 3) : [];
    if (!rows.length) return '';
    const meta = sb.meta || {};
    const asof = String(meta.as_of_kst || '');
    const first = !!meta.first_round;
    const chip = first ? t('score_first_chip', { t: asof.split(' ').pop() || '' }) : t('score_measured_chip', { asof });
    const cards = rows.map((r) => {
      const pct = String(r.from_high_pct || '—');
      const pctMatch = pct.match(/^-?\d+(?:\.\d+)?/);
      const pctNum = pctMatch ? pctMatch[0] : '';
      const mcap = fmtMcapShort(r.mcap_usd);
      const mcapNum = (r.mcap_usd != null && isFinite(Number(r.mcap_usd))) ? Math.round(Number(r.mcap_usd) / 1000) : null;
      const mcapAnim = (mcapNum != null && mcapNum > 0 && /^\$\d+K$/.test(mcap)) ? ` data-countup="${mcapNum}" data-format="usdk" data-final="${esc(mcap)}"` : '';
      return `
        <li class="v48-card">
          <div class="v48-card-id"><b class="v48-ticker">${esc(r.ticker)}</b><span>${esc(r.name || '')}</span></div>
          <div class="v48-card-num">
            <div class="v48-pct"${pctNum !== '' ? ` data-countup="${esc(pctNum)}" data-format="pct" data-final="${esc(pct)}"` : ''}>${esc(pct)}</div>
            <div class="v48-mcap"${mcapAnim}>${esc(mcap)}</div>
            <small>${esc(t('score_mcap'))} · ${esc(t('score_from_high'))}</small>
          </div>
        </li>`;
    }).join('');
    return `
    <section class="v48-score" aria-labelledby="v48-score-title">
      <div class="v48-score-head">
        <h2 class="v48-score-title" id="v48-score-title">${esc(t('score_title'))} <span class="live-tag48"><i></i>LIVE</span></h2>
        <span class="v48-chip">${esc(chip)}</span>
      </div>
      <div class="v48-score-sub">
        <span><b>${esc(t('sb_caption', { n: rows.length }))}</b></span>
      </div>
      <ol class="v48-cards">${cards}</ol>
      <div class="v48-score-foot"><span>${esc(t('score_note', { asof }))}</span></div>
      <div class="v48-score-cta"><a class="v48-btn-link" href="#scoreboard" data-nav="scoreboard">${esc(t('score_all_link'))}</a></div>
    </section>`;
  }

  /* v4.8 · count-up 0 → measured value (skipped when prefers-reduced-motion) */
  function initCountUps() {
    const els = $$('[data-countup]');
    if (!els.length) return;
    const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    if (reduce) {
      els.forEach((el) => { if (el.dataset.final) el.textContent = el.dataset.final; });
      return;
    }
    const dur = 1200;
    const ease = (x) => 1 - Math.pow(1 - x, 3);
    els.forEach((el) => {
      const to = Number(el.dataset.countup);
      if (!isFinite(to)) return;
      const finalText = el.dataset.final || el.textContent;
      const fmt = el.dataset.format || 'plain';
      const t0 = window.performance ? window.performance.now() : Date.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const cur = to * ease(p);
        if (p < 1) {
          const rounded = Math.round(cur);
          if (fmt === 'pct') el.textContent = (rounded === 0 ? '0' : (rounded > 0 ? '+' + rounded : String(rounded))) + '%';
          else if (fmt === 'usdk') el.textContent = '$' + rounded + 'K';
          else el.textContent = String(rounded);
          window.requestAnimationFrame(step);
        } else {
          el.textContent = finalText;
        }
      };
      window.requestAnimationFrame(step);
    });
  }

  /* v4.8 · 5th tab: SCOREBOARD — daily 09:00 KST re-measure + next-round picks (no filters, no charts, no calculators) */
  /* v4.9 · 5th tab: SCOREBOARD — stamp + big result tiles → thin pledge ribbon → tomorrow's picks → next CTA */
  function renderScoreboard() {
    const sb = state.scoreboard;
    const meta = (sb && sb.meta) || {};
    const rows = (sb && Array.isArray(sb.rows)) ? sb.rows.filter((r) => r && r.ticker) : [];
    const crumb = `<nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('nav_scoreboard'))}</span></nav>`;
    if (!rows.length) {
      return `${crumb}
    <div class="view-head">
      <div>
        <h1 class="view-title" id="h-scoreboard">${esc(t('nav_scoreboard'))} <span class="tag tag-navy">24H SCOREBOARD</span></h1>
      </div>
    </div>
    <p class="empty-state">${esc(t('data_none'))}</p>`;
    }
    const asof = String(meta.as_of_kst || '');
    const time = asof.split(' ').pop() || '—';
    const round = String(scoreboardRound(meta)).padStart(3, '0');
    const first = !!meta.first_round;
    const note = first ? t('score_note_first', { asof, from: String(meta.fixed_from || '') }) : t('score_note', { asof });
    const picks = picksHtmlV49(meta, note);
    const defsFallback = picks ? '' : `<details class="v49-det v49-defs-det"><summary>${esc(t('sb_defs_label'))}</summary><div class="v49-det-body">${scoreDefsHtml(note)}</div></details>`;
    return `${crumb}
    <header class="v49-sbhead">
      <span class="v49-kicker">24H SCOREBOARD</span>
      <h1 class="v49-stamp-title" id="h-scoreboard">${esc(t('sb_stamp', { n: round, time }))}</h1>
      <p class="v49-cap">${esc(t('sb_caption', { n: rows.length }))}</p>
    </header>
    ${scoreResultTilesHtml(rows)}
    ${shareBarHtml('score', null, 'v50-share-sb')}
    <section class="v49-ribbon" aria-label="${esc(t('pledge_line'))}">
      <p class="v49-ribbon-text">${esc(t('pledge_line'))}</p>
      <a class="v49-ribbon-cta" href="#coins" data-nav="coins">${esc(t('pledge_cta'))}</a>
    </section>
    ${picks}${defsFallback}
    <div class="v49-next"><a class="v49-next-link" href="#coins" data-nav="coins">${esc(t('sb_next_cta'))}</a></div>`;
  }
  /* v4.9 · HOME — kept H1, today's number line, scoreboard preview (count-up), marquee under the tiles, receipt front card, one-line strip */
  function renderHome() {
    const snap = currentSnapshot();
    const sh = (snap && snap.shares_pct) || {};
    const cases = (state.receipts && state.receipts.cases) || [];
    const c = todaysReceipt();
    const g = gradedForecast();
    const sb = state.scoreboard;
    const meta = (sb && sb.meta) || {};
    const asof = String(meta.as_of_kst || '');
    const slogan = t('marquee_slogan');
    const mqItem = `<span>${esc(slogan)}</span><em aria-hidden="true">·</em>`;
    const mqCopy = mqItem.repeat(3);

    const heroHtml = `
    <section class="v48-hero v49-hero" aria-labelledby="h-home">
      <div class="v48-hero-copy">
        <div class="v50-live-row">
          <span class="v48-live"><span class="v48-dot" aria-hidden="true"></span>${esc(t('hero_live', { asof: asof || '—' }))}</span>
          ${heroCountdownHtml()}
        </div>
        <h1 class="v48-h1" id="h-home">${t('hero_headline')}</h1>
        <p class="v48-sub v49-sub">${heroTodayHtml()}</p>
        <div class="v48-cta-row">
          <a class="v48-btn-glow" href="#feed" data-nav="feed">${esc(t('hero_cta_receipt'))}</a>
          <a class="v48-btn-ghost" href="${X_URL}" target="_blank" rel="noopener noreferrer">${X_SVG}<span>${esc(t('follow'))}</span></a>
        </div>
      </div>
      <div class="v48-hero-art">
        <div class="v48-halo" aria-hidden="true"></div>
        <div class="v48-ring" aria-hidden="true"></div>
        <span class="v48-spark s1" aria-hidden="true"></span><span class="v48-spark s2" aria-hidden="true"></span><span class="v48-spark s3" aria-hidden="true"></span><span class="v48-spark s4" aria-hidden="true"></span>
        <img class="v48-badge" src="assets/02_memeiphq_stacked_badge.png" alt="${esc(t('hero_badge_alt'))}" width="372" height="372" decoding="async">
      </div>
    </section>`;

    const marqueeHtml = `<div class="v48-marquee v50-marquee-top" aria-hidden="true"><div class="v48-mq-track"><span class="v48-mq-copy">${mqCopy}</span><span class="v48-mq-copy">${mqCopy}</span></div></div>`;

    const receiptHtml = c ? `
    <section class="receipt-feature receipt-hero v49-home-receipt" aria-labelledby="h-receipt">
      <div class="meme-hero-head">
        <h2 class="meme-h1" id="h-receipt">${esc(t('hero_receipt_h1'))}</h2>
      </div>
      ${receiptHookHtml(c, 'home')}
    </section>` : '';

    const weatherVal = `$10K+ ${sh.gte_10000 != null ? esc(sh.gte_10000) + '%' : '—'}${g ? ` · ${esc(g.id)} ${esc(g.grade)} ${g.miss_pp > 0 ? '+' : ''}${esc(g.miss_pp)}pp` : ''}`;
    const stripHtml = `
    <section class="home-strip" aria-label="${esc(t('home_strip_label'))}">
      <ul class="home-strip-list">
        <li><button class="strip-item" type="button" data-nav="weather"><span class="strip-label">${esc(t('home_strip_weather'))}</span><b class="strip-val">${weatherVal}</b></button></li>
        <li><button class="strip-item" type="button" data-nav="ledger"><span class="strip-label">${esc(t('home_strip_ledger'))}</span><b class="strip-val">${esc(t('home_strip_ledger_val'))}</b></button></li>
        <li><button class="strip-item" type="button" data-nav="coins"><span class="strip-label">${esc(t('home_strip_coins'))}</span><b class="strip-val">${esc(t('home_strip_coins_val', { n: COINS.length }))}</b></button></li>
      </ul>
    </section>`;

    return `${marqueeHtml}${heroHtml}${homeScorePreviewHtml()}${receiptHtml}${stripHtml}`;
  }
  function feedItemForCase(id) {
    return ((state.feed && state.feed.items) || []).find((f) => f && String(f.case) === String(id)) || null;
  }
  function renderFeed() {
    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('nav_feed'))}</span></nav>
    <div class="view-head v49-feed-head">
      <div>
        <h1 class="view-title" id="h-feed">${esc(t('feed_title'))} <span class="tag tag-navy">${esc(t('feed_tag'))}</span></h1>
        <p class="view-lead">${esc(t('feed_lead'))}</p>
      </div>
    </div>
    <details class="v49-det v49-read-det">
      <summary>${esc(t('v49_read_guide'))}</summary>
      <div class="v49-det-body">
        <p class="view-sub">${esc(t('feed_sub'))}</p>
        <p class="src-note">${esc(t('r_src_note'))}</p>
      </div>
    </details>
    <div class="tools">
      <form class="rcpt-search" id="receipt-search-form" role="search" autocomplete="off">
        <label class="sr-only" for="receipt-search">${esc(t('r_search_label'))}</label>
        <input id="receipt-search" type="search" placeholder="${esc(t('r_search_ph'))}" enterkeyhint="search">
      </form>
      <span class="rcpt-count" id="feed-count" role="status" aria-live="polite"></span>
    </div>
    <div id="feed-list" class="case-list feed-list"></div>
    <p id="feed-empty" class="empty-state" hidden>${t('r_empty')}</p>
    <div class="v49-next v49-feed-next"><a class="v49-next-link" href="#scoreboard" data-nav="scoreboard">${esc(t('feed_next_cta'))}</a></div>
    <section class="panel rules-panel" aria-labelledby="feed-rules-title">
      <div class="panel-head"><h2 class="panel-title" id="feed-rules-title">${esc(t('feed_rules_title'))} <small>${esc(t('feed_rules_note'))}</small></h2></div>
      <ol class="const-list">
        <li>${esc(t('feed_rule_1'))}</li>
        <li>${esc(t('feed_rule_2'))}</li>
        <li>${esc(t('feed_rule_3'))}</li>
      </ol>
    </section>
    ${feedTipHtml()}`;
  }
  function renderFeedList() {
    const list = $('#feed-list'); if (!list) return;
    const cases = (state.receipts && state.receipts.cases) || [];
    const q = state.feedQuery.trim().toLowerCase();
    const entries = [];
    cases.forEach((c) => {
      if (q && caseHaystack(c).indexOf(q) === -1) return;
      entries.push({ type: 'RECEIPTS', date: String(c.date || ''), html: receiptHookHtml(c, 'feed') });
    });
    entries.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    const total = cases.length;
    const countEl = $('#feed-count');
    if (countEl) countEl.textContent = t('r_count', { shown: entries.length, total });
    const empty = $('#feed-empty');
    if (empty) empty.hidden = entries.length > 0;
    list.innerHTML = entries.map((e) => `<div class="feed-entry" data-entry="${e.type}">${e.html}</div>`).join('');
  }
  /* v4.9 · MIHQ COINS — 「여섯 개, 아직 잠김.」 + 3×2 compact tiles → follow CTA → tap = common rules card */
  function renderCoins() {
    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('nav_coins'))}</span></nav>
    <div class="view-head coins-head v49-coins-head">
      <div>
        <h1 class="view-title coins-h1 v49-coins-h1" id="h-coins">${esc(t('coins_title'))}</h1>
        <p class="view-sub coins-sub v49-coins-sub">${esc(t('coins_sub'))}</p>
      </div>
    </div>
    <section class="coins-locked coins-page v49-coins" aria-label="${esc(t('coins_aria'))}">
      <div class="coin-grid v49-coin-grid" role="list">${COIN_NUMS.map((n) => `<div class="coin-cell" role="listitem">${coinCardHtml(n)}</div>`).join('')}</div>
      <p class="v49-coin-release">${esc(t('coin_release'))}</p>
      <div class="coin-detail" id="coin-detail" ${state.coinOpen ? '' : 'hidden'}>${state.coinOpen ? coinDetailHtml(state.coinOpen) : ''}</div>
      <div class="coins-follow v49-coins-follow">
        <a class="btn btn-primary v49-follow-btn" href="${X_URL}" target="_blank" rel="noopener noreferrer">${X_SVG}<span>${esc(t('coins_follow_btn'))}</span></a>
        <p class="coins-follow-note">${esc(t('coins_follow_note'))}</p>
      </div>
      <details class="v49-det v49-coins-about">
        <summary>${esc(t('coins_about_summary'))}</summary>
        <div class="v49-det-body">
          <p class="v49-about-text">${esc(t('coins_about'))}</p>
          <p class="v49-about-text">${esc(t('coins_vault_note'))}</p>
        </div>
      </details>
      <p class="v49-side-link"><a href="#ledger" data-nav="ledger">${esc(t('coins_ledger_link'))}</a></p>
    </section>`;
  }
  function feedTipHtml() {
    return `
    <section class="panel feed-tip" id="feed-tip" aria-labelledby="feed-tip-title">
      <div class="feed-tip-top">
        <div class="feed-tip-copy">
          <div class="hero-kicker"><span class="tape">${esc(t('tip_kicker'))}</span></div>
          <h2 class="feed-tip-title" id="feed-tip-title">${esc(t('tip_title'))}</h2>
          <p class="feed-tip-notice">${esc(t('tip_notice'))}</p>
        </div>
        <button class="btn btn-primary btn-big tip-open-btn" type="button" data-action="tip-open">${esc(t('tip_btn'))}</button>
      </div>
      <ol class="tip-steps">
        <li class="tip-step"><span class="tip-step-no">01</span><p>${esc(t('tip_step_1'))}</p></li>
        <li class="tip-step"><span class="tip-step-no">02</span><p>${esc(t('tip_step_2'))}</p></li>
        <li class="tip-step"><span class="tip-step-no">03</span><p>${esc(t('tip_step_3'))}</p></li>
      </ol>
      <p class="tip-status" role="note"><b>${esc(t('tip_status_b'))}</b> ${esc(t('tip_status_s'))}</p>
    </section>`;
  }

  function catLabel(cat) {
    if (cat === 'absurd') return t('cat_absurd');
    if (cat === 'clean') return t('cat_clean');
    return t('cat_funny');
  }
  function hasPrivateDetails(text) {
    const s = String(text || '');
    if (/[\w.+-]+@[\w-]+\.[A-Za-z]{2,}/.test(s)) return true;
    if (/\b01[016789][-. ]?\d{3,4}[-. ]?\d{4}\b/.test(s)) return true;
    if (/\b\d{2,3}-\d{3,4}-\d{4}\b/.test(s)) return true;
    if (/\b\d{6}-\d{7}\b/.test(s)) return true;
    return false;
  }
  function tipFormVal(id) { const el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; }
  function tipFormCat() { const el = document.querySelector('#tip-form input[name="tip-cat"]:checked'); return el ? el.value : 'absurd'; }
  function tipMemoText() {
    const note = tipFormVal('tip-note'); const url = tipFormVal('tip-url'); const credit = tipFormVal('tip-contact');
    return t('tip_memo_tpl', { cat: catLabel(tipFormCat()), note: note || '—', url: url || '—', credit: credit || t('drop_my_nocredit') });
  }
  function updateTipMemo() {
    const el = $('#tip-memo'); if (el) el.value = tipMemoText();
  }
  function validateTip() {
    const url = tipFormVal('tip-url'); const note = tipFormVal('tip-note');
    if (url && (!/^https:\/\/\S{4,}$/i.test(url) || url.length > 400)) return { ok: false, key: 'tip_err_url' };
    if (note.length < 4) return { ok: false, key: 'tip_err_note' };
    if (hasPrivateDetails(note) || hasPrivateDetails(url) || hasPrivateDetails(tipFormVal('tip-contact'))) return { ok: false, key: 'tip_err_private' };
    return { ok: true };
  }
  function setTipMessage(key, isErr) {
    const err = $('#tip-err'); const fb = $('#tip-feedback');
    const msg = key ? t(key) : '';
    if (err) err.textContent = isErr ? msg : '';
    if (fb) { fb.textContent = msg; fb.classList.toggle('is-err', !!isErr); if (msg && !isErr) { try { fb.scrollIntoView({ block: 'nearest' }); } catch (e) { /* noop */ } } }
    if (msg) announce(msg);
  }
  function openTipDialog() {
    const dlg = $('#tip-dialog'); if (!dlg) return;
    const form = $('#tip-form'); if (form) form.reset();
    const radio = form ? form.querySelector('input[name="tip-cat"][value="absurd"]') : null; if (radio) radio.checked = true;
    setTipMessage('', false);
    updateTipMemo();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    const note = $('#tip-note'); if (note) note.focus();
  }

  /* ═════════════════════════ WEATHER ═════════════════════════ */
  /* v4.9 · WEATHER — 8.3% hero + honest MISS chip first; one-point chart and internal API notes folded into 「자세히 보기」 */
  function renderWeather() {
    const snap = currentSnapshot();
    if (!snap) return '<p class="empty-state">' + esc(t('data_none')) + '</p>';
    const n = snap.pools_sampled;
    const b = (snap.buckets && snap.buckets.volume_usd_24h) || {};
    const sh = snap.shares_pct || {};
    const ppm = snap.pools_per_minute;
    const cards = [
      { label: t('st_sample'), value: String(n), sub: t('st_sample_sub', { n, s: snap.window_seconds }) },
      { label: t('st_rate'), value: ppm != null ? String(ppm) : '—', sub: t('st_rate_sub', { k: ppm ? Math.round(ppm * 1440 / 1000) : '—' }) },
      { label: t('st_10k'), value: sh.gte_10000 != null ? sh.gte_10000 + '%' : '—', sub: t('st_share_sub', { b: b.gte_10000 != null ? b.gte_10000 : '—', n }), hot: true },
      { label: t('st_1k'), value: sh.gte_1000 != null ? sh.gte_1000 + '%' : '—', sub: t('st_share_sub', { b: b.gte_1000 != null ? b.gte_1000 : '—', n }) },
      { label: t('st_100'), value: sh.gte_100 != null ? sh.gte_100 + '%' : '—', sub: t('st_share_sub', { b: b.gte_100 != null ? b.gte_100 : '—', n }) },
      { label: t('st_vol'), value: fmtUsd(snap.medians && snap.medians.volume_usd_24h), sub: t('st_vol_sub') },
      { label: t('st_fdv'), value: fmtUsd(snap.medians && snap.medians.fdv_usd), sub: t('st_fdv_sub') },
      { label: t('st_surv'), value: snap.survival && snap.survival.h1_pct != null ? snap.survival.h1_pct + '%' : '—', sub: snap.survival && snap.survival.h1_pct != null ? t('st_surv_sub') : t('st_surv_wait') },
    ];
    const statHtml = cards.map((c) => `<div class="s-card${c.hot ? ' is-hot' : ''}"><div class="s-label">${esc(c.label)}</div><div class="s-value">${esc(c.value)}</div><div class="s-sub">${esc(c.sub)}</div></div>`).join('');

    const fcs = (state.weather && state.weather.forecasts) || [];
    let gradeRows = fcs.map((fc) => {
      const measured = fc.measured_pct != null
        ? `${esc(fc.measured_pct)}%<small>${esc(fc.measured_fraction || '')}${fc.measured_one_in ? ' · 1 in ' + esc(fc.measured_one_in) : ''}</small>`
        : `—<small>${esc(t('d1_graded_open', { t: fmtKstShort(fc.graded_at) }))}</small>`;
      const miss = fc.miss_pp != null ? `${fc.miss_pp > 0 ? '+' : ''}${esc(fc.miss_pp)}pp · ${esc(fc.ratio)}×` : '—';
      return `<tr>
        <td class="g-num">${esc(fc.id)}</td>
        <td class="g-num">${esc(fmtKstShort(fc.issued_at))}</td>
        <td class="g-forecast">${esc(fc.statement)}<small>${esc(fc.metric)} · ${fc.is_ceiling ? esc(t('w_ceiling')) : esc(t('w_floor'))} ${esc(fc.predicted_pct)}%</small></td>
        <td class="g-num">${measured}</td>
        <td class="g-num">${miss}</td>
        <td><span class="status grade-${esc(String(fc.grade).toLowerCase())}">${esc(fc.grade)}</span></td>
      </tr>`;
    }).join('');

    const def = (state.weather && state.weather.meta && state.weather.meta.definition) || {};
    const defRows = [
      [t('def_sample'), def.sample], [t('def_window'), def.window_seconds], [t('def_permin'), def.pools_per_minute],
      [t('def_buckets'), def.bucket_volume], [t('def_median'), def.median_fdv], [t('def_forecast'), def.forecast], [t('def_miss'), def.miss],
    ].filter((r) => r[1]);
    const defHtml = defRows.map((r) => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')
      + `<dt>${esc(t('def_seed'))}</dt><dd>${esc((state.weather.meta && state.weather.meta.seed_note) || '')}</dd>`
      + `<dt>${esc(t('def_sources'))}</dt><dd>
          <a class="ext-link" href="https://api.geckoterminal.com/api/v2/networks/solana/new_pools?page=1" target="_blank" rel="noopener noreferrer">GeckoTerminal new_pools</a>
          <a class="ext-link" href="https://api.dexscreener.com/latest/dex/tokens/So11111111111111111111111111111111111111112" target="_blank" rel="noopener noreferrer">DexScreener tokens</a>
        </dd>`;

    const snaps = ((state.weather && state.weather.snapshots) || []).slice().reverse();
    const allSnaps = (state.live ? [state.live] : []).concat(snaps);
    const snapRows = allSnaps.map((s) => {
      const sSh = s.shares_pct || {};
      const srcLabel = s.source === 'browser-live' ? t('snap_live') : s.source === 'seed-manual' ? t('snap_seed') : t('snap_script');
      return `<tr><td>${esc(fmtKstShort(s.captured_at))}</td><td>${esc(s.pools_sampled)}</td><td>${esc(s.window_seconds)}s</td><td>${esc(s.pools_per_minute != null ? s.pools_per_minute : '—')}</td><td>${sSh.gte_10000 != null ? esc(sSh.gte_10000) + '%' : '—'}</td><td>${esc(fmtUsd(s.medians && s.medians.fdv_usd))}</td><td>${esc(fmtUsd(s.medians && s.medians.volume_usd_24h))}</td><td>${esc(srcLabel)}</td></tr>`;
    }).join('');

    const basis = (state.weather && state.weather.basis) || {};
    const daily = basis.pumpfun_daily_2026_12_21 || {};
    const cum = basis.cumulative || {};
    const aug = basis.august_2026_graduates || {};
    const basisHtml = `
      <div class="b-card"><div class="b-title">${esc(t('b1_title'))}</div><div class="b-big">${daily.graduation_rate_pct != null ? esc(daily.graduation_rate_pct) + '%' : '—'}</div><div class="b-lines">${t('b1_line', { l: (daily.launches || 0).toLocaleString('en-US'), g: (daily.graduations || 0).toLocaleString('en-US') })}</div></div>
      <div class="b-card"><div class="b-title">${esc(t('b2_title'))}</div><div class="b-big">${cum.graduation_rate_pct != null ? esc(cum.graduation_rate_pct) + '%' : '—'}</div><div class="b-lines">${t('b2_line', { l: (cum.launches || 0) / 1e6, g: (cum.graduations || 0).toLocaleString('en-US'), a: cum.above_100k_now, b: cum.above_1m_now })}</div></div>
      <div class="b-card"><div class="b-title">${esc(t('b3_title'))}</div><div class="b-big">${aug.peak_above_100k_pct != null ? esc(aug.peak_above_100k_pct) + '%' : '—'}</div><div class="b-lines">${t('b3_line', { m: (aug.median_peak_usd || 0).toLocaleString('en-US') })}</div></div>`;

    const live = !!state.live;
    const statusText = live ? t('w_status_live', { t: fmtKstTime(snap.captured_at), n: snap.pools_sampled }) : t('w_status_seed', { t: fmtKst(snap.captured_at) });
    const series = weatherSeries();

    const pctBig = sh.gte_10000 != null ? sh.gte_10000 + '%' : '—';
    const cnt10k = b.gte_10000 != null ? b.gte_10000 : '—';
    const wHeadline = t('w49_head', { n, b: cnt10k });
    const g = gradedForecast();
    let missHtml = '';
    if (g) {
      const pred = g.predicted_pct ? Math.round(100 / Number(g.predicted_pct)) : null;
      const meas = g.measured_one_in != null ? g.measured_one_in : (g.measured_pct ? Math.round(100 / Number(g.measured_pct)) : null);
      const grade = String(g.grade || '');
      if (pred && meas) {
        const miss = g.miss_pp != null ? Math.abs(Number(g.miss_pp)) : '';
        const key = grade === 'MISS' ? 'w49_miss' : 'w49_grade';
        missHtml = `\n      <p class="v49-wmiss">${esc(t(key, { pred, meas, grade, miss }))}</p>`;
      }
    }

    const trendPanel = series.length >= 2 ? `
      <section class="panel" aria-labelledby="viz-trend-title">
        <div class="panel-head"><h2 class="panel-title" id="viz-trend-title">${esc(t('viz_trend_title'))} <small>${esc(t('viz_trend_sub'))}</small></h2><span class="panel-tag">${esc(t('viz_trend_points', { n: series.length, v: sh.gte_10000 != null ? sh.gte_10000 : '—' }))}</span></div>
        ${trendChartHtml(series)}
        <p class="viz-note">${esc(t('viz_trend_sub'))}</p>
        <div class="viz-actions">
          <button class="btn btn-primary" type="button" data-action="copy-x">${esc(t('viz_copy_x'))}</button>
          <button class="btn" type="button" data-action="download-json">${esc(t('viz_export_json'))}</button>
          <button class="btn" type="button" data-action="download-csv">${esc(t('viz_export_csv'))}</button>
        </div>
        <p id="copy-feedback" class="copy-feedback" role="status" aria-live="polite"></p>
        <p class="viz-note"><b>${esc(t('viz_copy_line'))}:</b> <span id="copy-line">${esc(weatherSummaryLine())}</span></p>
      </section>` : '';

    const detailsInner = `
      <p class="view-sub">${esc(t('w_sub'))}</p>
      ${trendPanel}
      <div class="viz-grid">
        <section class="panel" aria-labelledby="viz-hist-title">
          <div class="panel-head"><h2 class="panel-title" id="viz-hist-title">${esc(t('viz_hist_title'))} <small>${esc(t('viz_hist_sub', { n }))}</small></h2></div>
          ${histChartHtml(snap)}
        </section>
      </div>
      <div class="stat-grid">${statHtml}</div>
      <div class="two-col">
        <section class="panel" aria-labelledby="grade-title">
          <div class="panel-head"><h2 class="panel-title" id="grade-title">${esc(t('grade_title'))} <small>${esc(t('grade_sub'))}</small></h2><span class="panel-tag">${esc(t('grade_tag'))}</span></div>
          <div class="table-wrap" tabindex="0" role="region" aria-labelledby="grade-title"><table class="grade-table">
            <thead><tr><th scope="col">${esc(t('th_num'))}</th><th scope="col">${esc(t('th_issued'))}</th><th scope="col">${esc(t('th_forecast'))}</th><th scope="col">${esc(t('th_measured'))}</th><th scope="col">${esc(t('th_miss'))}</th><th scope="col">${esc(t('th_grade'))}</th></tr></thead>
            <tbody>${gradeRows}</tbody>
          </table></div>
        </section>
        <section class="panel" aria-labelledby="def-title">
          <div class="panel-head"><h2 class="panel-title" id="def-title">${esc(t('def_title'))} <small>${esc(t('def_sub'))}</small></h2></div>
          <dl class="def-list">${defHtml}</dl>
        </section>
      </div>
      <section class="panel" aria-labelledby="snap-title">
        <div class="panel-head"><h2 class="panel-title" id="snap-title">${esc(t('snap_title'))} <small>${esc(t('snap_sub'))}</small></h2></div>
        <div class="table-wrap" tabindex="0" role="region" aria-labelledby="snap-title"><table class="snap-table">
          <thead><tr><th scope="col">${esc(t('th_time'))}</th><th scope="col">${esc(t('th_pools'))}</th><th scope="col">${esc(t('th_window'))}</th><th scope="col">${esc(t('th_permin'))}</th><th scope="col">${esc(t('th_10k'))}</th><th scope="col">${esc(t('th_fdv'))}</th><th scope="col">${esc(t('th_vol'))}</th><th scope="col">${esc(t('th_src'))}</th></tr></thead>
          <tbody>${snapRows}</tbody>
        </table></div>
      </section>
      <section class="panel" aria-labelledby="basis-title">
        <div class="panel-head"><h2 class="panel-title" id="basis-title">${esc(t('basis_title'))} <small>${esc(t('basis_sub'))}</small></h2><span class="panel-tag">${esc(t('basis_tag'))}</span></div>
        <div class="basis-grid">${basisHtml}</div>
      </section>`;

    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('w_crumb'))}</span></nav>
    <header class="v49-whead">
      <div class="v49-wtop">
        <span class="v49-kicker">MIHQ WEATHER</span>
        <div class="v49-wtools">
          <span id="weather-live-status" class="status-chip${live ? ' is-live' : ''}" role="status">${esc(statusText)}</span>
          <button id="weather-live-btn" class="v49-live-btn" type="button" aria-label="${esc(t('w_live_btn'))}" title="${esc(t('w_live_btn'))}">⟳</button>
        </div>
      </div>
      <h1 class="v49-wnum" id="h-weather"><span class="v49-wnum-big">${esc(pctBig)}</span></h1>
      <p class="v49-wline">${esc(wHeadline)}</p>${missHtml}
      <p class="v49-src">${esc(t('w49_src'))}</p>
    </header>
    <div class="v49-wcta"><a class="btn btn-primary" href="#scoreboard" data-nav="scoreboard">${esc(t('w49_score_cta'))}</a></div>
    <details class="v49-det v49-wdet">
      <summary>${esc(t('w49_details'))}</summary>
      <div class="v49-det-body">${detailsInner}</div>
    </details>`;
  }
  function caseHaystack(c) {
    const parts = [c.id, '#' + c.id, c.status, statusLabel(c.status), c.date, c.subject, c.token || '', c.token_name || '', c.headline, c.summary, c.lesson || '', c.checked_at || ''];
    (c.claims || []).forEach((x) => parts.push(x));
    (c.timeline || []).forEach((x) => parts.push(x.when + ' ' + x.what));
    (c.measured || []).forEach((m) => parts.push(m.label + ' ' + m.value + ' ' + (m.sub || '')));
    (c.wallets || []).forEach((w) => parts.push(w.address + ' ' + w.short));
    if (c.wallet) parts.push(c.wallet);
    if (c.recheck) parts.push(c.recheck);
    if (c.i18n) Object.keys(c.i18n).forEach((l) => { const p = c.i18n[l] || {}; parts.push(p.headline || '', p.summary || '', p.lesson || ''); });
    if (c.tabloid) Object.keys(c.tabloid).forEach((l) => parts.push(c.tabloid[l] || ''));
    if (c.update) Object.keys(c.update).forEach((l) => parts.push(c.update[l] || ''));
    const fi = feedItemForCase(c.id);
    if (fi) parts.push(fi.tag || '', fi.source || '', fi.en || '', fi.ko || '', fi.zh || '', fi.ja || '');
    return parts.join(' ').toLowerCase();
  }

  /* v4.9 · full evidence block shown inside each receipt card's collapsed 「자세히 보기」 */
  function caseFullHtml(c) {
    const pack = (c.i18n && c.i18n[state.lang]) || null;
    const shownHeadline = pack && pack.headline ? pack.headline : c.headline;
    const shownSummary = pack && pack.summary ? pack.summary : c.summary;
    const shownLesson = pack && pack.lesson ? pack.lesson : (state.lang === 'en' ? (c.lesson || '') : '');
    const briefLang = LANG_HTML[state.lang];
    const measured = (c.measured || []).map((m) => `<div class="m-tile"><span>${esc(m.label)}</span><b>${esc(m.value)}</b><small>${esc(m.sub || '')}</small></div>`).join('');
    const claims = (c.claims || []).map((x) => `<li>${esc(x)}</li>`).join('');
    const timeline = (c.timeline || []).map((x) => `<li><span class="tl-when">${esc(x.when)}</span><span class="tl-what">${esc(x.what)}</span></li>`).join('');
    const links = (c.links || []).map((l) => `<a class="ext-link" href="${esc(safeUrl(l.url))}" target="_blank" rel="noopener noreferrer">${esc(l.label)}</a>`).join('');
    const wallets = (c.wallets || []).map((w) => `<li><span class="w-short">${esc(w.short)}</span><span class="w-addr">${esc(w.address)}</span><span class="w-meta">balance ${esc(w.balance_sol)} SOL · last active ${esc(w.last_active)}</span></li>`).join('');
    const tracking = c.tracking ? `<div class="tracking-box">⏳ ${esc(c.tracking.label)}</div>` : '';
    const recheck = c.recheck ? `<p class="case-note"><b>${esc(t('r_recheck'))}</b> ${esc(c.recheck)}</p>` : '';
    const orig = state.lang !== 'en'
      ? `<details class="case-orig"><summary>${esc(t('r_orig_show'))}</summary><p lang="en">${esc(c.headline)}</p><p lang="en">${esc(c.summary)}</p></details>`
      : '';
    const lesson = shownLesson
      ? `<div class="case-lesson"><div class="lesson-label">${esc(t('r_lesson'))}</div><p lang="${briefLang}">${esc(shownLesson)}</p></div>`
      : '';
    const tabloid = c.tabloid ? caseTabloid(c) : '';
    const feedItem = feedItemForCase(c.id);
    const updLine = updateLineFor(c);
    const dLang = state.lang !== 'en' && c['disclaimer_' + state.lang] ? state.lang : 'en';
    const dText = dLang === 'en' ? (c.disclaimer || '') : c['disclaimer_' + dLang];
    return `
      <div class="case-full-in">
        <h3 class="case-tabloid" lang="${briefLang}">${esc(tabloid)}</h3>
        <p class="case-headline" lang="${briefLang}">${esc(shownHeadline)}</p>
        ${feedItem ? `<div class="case-oneline"><span class="stamp ${feedItem.tag === 'JOKE' ? 'stamp-joke' : 'stamp-fact'}">${esc(tagLabel(feedItem.tag))}</span> <span class="case-oneline-text" lang="${briefLang}">${esc(feedText(feedItem))}</span> <a class="ext-link ext-link-sm" href="${esc(safeUrl(feedItem.url))}" target="_blank" rel="noopener noreferrer">${esc(feedLinkLabel(feedItem))}</a></div>` : ''}
        <p class="case-summary" lang="${briefLang}">${esc(shownSummary)}</p>
        ${updLine ? `<div class="tabloid-update"><b>${esc(t('r_update'))}</b> ${esc(updLine)}</div>` : ''}
        ${orig}
        ${lesson}
        <div class="case-claims">
          <div class="claim-label" lang="en">${esc(c.claim_label || t('r_claim_default'))}</div>
          <ul class="claim-list" lang="en">${claims}</ul>
        </div>
        <div class="case-measured">
          <div class="measured-label">${esc(t('r_measured', { t: c.checked_at || '' }))}</div>
          <div class="measured-grid">${measured}</div>
        </div>
        ${tracking}
        <div class="case-extra">
          <div><div class="claim-label">${esc(t('r_timeline'))}</div><ol class="timeline" lang="en">${timeline}</ol></div>
          ${wallets ? `<div><div class="claim-label">${esc(t('r_wallets'))}</div><ul class="wallet-list" lang="en">${wallets}</ul></div>` : ''}
          ${recheck}
        </div>
        <div class="case-foot">
          <div class="case-links">${links}</div>
          <p class="case-disclaimer" lang="${LANG_HTML[dLang]}">${esc(dText)}</p>
        </div>
      </div>`;
  }
  /* v4.9 · LEDGER — 「하루 $0.00.」 + 1% / 1% / 98% split bar + no-airdrop line first; tables, bill, constitution, wallets folded */
  function renderLedger() {
    const start = Date.UTC(2026, 11, 22, 0, 0, 0);
    const days = Math.max(0, Math.floor((Date.now() - start) / 86400000));
    const costSection = `
      <section class="panel" aria-labelledby="cost-title">
        <div class="panel-head"><h2 class="panel-title" id="cost-title">${esc(t('l_cost_title'))} <small>${esc(t('l_cost_sub'))}</small></h2><span class="panel-tag">${esc(t('l_cost_tag'))}</span></div>
        <div class="table-wrap" tabindex="0" role="region" aria-labelledby="cost-title"><table class="cost-table">
          <thead><tr><th scope="col">${esc(t('th_item'))}</th><th scope="col">${esc(t('th_desc'))}</th><th scope="col">${esc(t('th_cost'))}</th></tr></thead>
          <tbody>
            <tr><td>${esc(t('cost_hosting'))}</td><td>${esc(t('cost_hosting_d'))}</td><td>$0.00</td></tr>
            <tr><td>${esc(t('cost_api'))}</td><td>${esc(t('cost_api_d'))}</td><td>$0.00</td></tr>
            <tr><td>${esc(t('cost_sync'))}</td><td>${esc(t('cost_sync_d'))}</td><td>$0.00</td></tr>
            <tr><td>${esc(t('cost_ai'))}</td><td>${esc(t('cost_ai_d'))}</td><td>$0.00</td></tr>
            <tr><td>${esc(t('cost_domain'))}</td><td>${esc(t('cost_domain_d'))}</td><td>$0.00 <small>${esc(t('cost_domain_sub'))}</small></td></tr>
          </tbody>
          <tfoot><tr class="cost-total"><td colspan="2">${esc(t('cost_total'))}</td><td>$0.00 / mo</td></tr></tfoot>
        </table></div>
        <p class="fineprint">${esc(t('l_fineprint'))}</p>
      </section>`;
    const billSection = `
      <section class="panel" aria-labelledby="bill-l-title">
        <div class="panel-head"><h2 class="panel-title" id="bill-l-title">${esc(t('l_bill_title'))} <small>${esc(t('l_bill_sub'))}</small></h2><span class="panel-tag">${esc(t('l_bill_tag'))}</span></div>
        <div class="bill-big">$0.00</div>
        <div class="bill-cap">${esc(t('l_bill_cap'))}</div>
        <div class="bill-meta">${t('l_bill_meta', { d: days })}</div>
        <div class="vs-row"><span class="vs-label">MEMEIPHQ</span><span class="vs-bar"><i class="vs-fill-low"></i></span><b>$0.00/day</b></div>
      </section>`;
    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('l_crumb'))}</span></nav>
    <header class="v49-lhead">
      <span class="v49-kicker">${esc(t('l_crumb'))}</span>
      <h1 class="v49-lbig" id="h-ledger">${esc(t('l_title'))}</h1>
      <p class="v49-lsub">${esc(t('l_sub', { d: days }))}</p>
    </header>
    <div class="v49-split" role="img" aria-label="${esc(t('l49_split_aria'))}"><span class="v49-sp s1"></span><span class="v49-sp s2"></span><span class="v49-sp s3"></span></div>
    <ul class="v49-legend">
      <li class="lg1">${esc(t('coins_rule_lock'))}</li>
      <li class="lg2">${esc(t('coins_rule_public'))}</li>
      <li class="lg3">${esc(t('coins_rule_market'))}</li>
    </ul>
    <p class="v49-noair">${esc(t('l49_noair'))}</p>
    <div class="v49-next"><a class="v49-next-link" href="#coins" data-nav="coins">${esc(t('l49_cta'))}</a></div>
    <details class="v49-det v49-ldet">
      <summary>${esc(t('l49_details'))}</summary>
      <div class="v49-det-body">
        <aside class="aa-callout" role="note" aria-labelledby="aa-seal">
          <span class="aa-seal" id="aa-seal">${esc(t('aa_seal'))}</span>
          <p class="aa-text">${esc(t('aa_text'))}</p>
        </aside>
        <div class="two-col ledger-top">
          ${costSection}
          ${billSection}
        </div>
        <section class="panel" aria-labelledby="const-title">
          <div class="panel-head"><h2 class="panel-title" id="const-title">${esc(t('l_const_title'))} <small>${esc(t('l_const_sub'))}</small></h2><span class="panel-tag">${esc(t('l_const_tag'))}</span></div>
          <ol class="const-list">
            <li>${t('ci1')}</li><li>${t('ci2')}</li><li>${t('ci3')}</li><li>${t('ci4')}</li><li>${t('ci5_sealed')}</li><li>${t('ci6')}</li><li>${t('ci7')}</li>
          </ol>
          <div class="wallet-cards">
            <div class="wallet-card"><span class="wc-tag">${esc(t('wc1_tag'))}</span><code class="wc-addr">${esc(t('wc1_addr'))}</code></div>
            <div class="wallet-card"><span class="wc-tag">${esc(t('wc2_tag'))}</span><code class="wc-addr">${esc(t('wc2_addr'))}</code></div>
            <div class="wallet-card"><span class="wc-tag">${esc(t('wc3_tag'))}</span><code class="wc-addr">${esc(t('wc3_addr'))}</code></div>
          </div>
        </section>
      </div>
    </details>`;
  }
  /* ───────────── view rendering / navigation ───────────── */
  const VIEW_RENDERERS = {
    home: renderHome, feed: renderFeed, scoreboard: renderScoreboard, coins: renderCoins,
    weather: renderWeather, ledger: renderLedger,
  };

    function renderView(view, force) {
    const key = state.lang;
    if (!force && renderedKey[view] === key) return;
    if (!state.loaded) return;
    const container = document.getElementById('view-' + view);
    if (!container) return;
    container.innerHTML = VIEW_RENDERERS[view](view);
    renderedKey[view] = key;
    afterRender(view);
  }

  function afterRender(view) {
    if (view === 'feed') renderFeedList();
    if (view === 'home') { initCountUps(); startCountdown(); }
  }

  function invalidateAll() { Object.keys(renderedKey).forEach((k) => { delete renderedKey[k]; }); }
  function rerenderPreviouslyRendered() {
    const had = Object.keys(renderedKey);
    invalidateAll();
    if (!state.loaded) return;
    VIEWS.forEach((v) => { if (v === state.view || had.includes(v)) renderView(v, true); });
  }

  function scrollToId(id, focus) {
    const el = document.getElementById(id); if (!el) return false;
    try { el.scrollIntoView({ block: 'start', behavior: 'instant' }); } catch (e) { try { el.scrollIntoView({ block: 'start' }); } catch (e2) { /* noop */ } }
    if (focus) {
      const target = el.matches('h1, h2, h3, button, a, div[tabindex]') ? el : el.querySelector('h2, h3, h1, button, a');
      if (target) {
        if (!target.hasAttribute('tabindex') && !/^(BUTTON|A)$/.test(target.tagName)) target.setAttribute('tabindex', '-1');
        try { target.focus({ preventScroll: true }); } catch (e) { try { target.focus(); } catch (e2) { /* noop */ } }
      }
    }
    return true;
  }

  function setView(view, opts) {
    opts = opts || {};
    if (!VIEWS.includes(view)) view = 'home';
    state.view = view;
    $$('.view').forEach((v) => {
      const on = v.dataset.view === view;
      v.classList.toggle('is-active', on);
      v.hidden = !on;
    });
    renderView(view, false);
    updateNavCurrent();
    if (!opts.keepHash) {
      try { window.history.replaceState(null, '', '#' + view); } catch (e) { /* noop */ }
    }
    closeSuggest();
    if (!opts.noScroll) {
      try { window.scrollTo({ top: 0, left: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
    }
    if (opts.focus !== false) focusHeading(view);
  }

  function focusHeading(view) {
    const h = document.querySelector('#view-' + view + ' h1');
    if (h) { h.setAttribute('tabindex', '-1'); try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }
  }

  /* ───────────── language ───────────── */
  function syncLangUi() {
    $$('button[data-lang]').forEach((b) => {
      const on = b.dataset.lang === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', String(on));
    });
    const sel = document.getElementById('lang-select');
    if (sel && sel.value !== state.lang) sel.value = state.lang;
  }
  function setLang(lang) {
    const next = LANGS.indexOf(lang) !== -1 ? lang : 'en';
    if (state.lang === next) return;
    state.lang = next;
    document.documentElement.lang = LANG_HTML[next];
    document.documentElement.dataset.lang = next;
    storeSet(STORE.lang, next);
    syncLangUi();
    applyStaticI18n();
    buildSearchIndex();
    renderChrome();
    rerenderPreviouslyRendered();
    announce(t('announce_lang', { lang: LANG_NAME[next] }));
  }
  function cycleLang() { setLang(LANGS[(LANGS.indexOf(state.lang) + 1) % LANGS.length]); }

  /* ═════════════════════════ UNIFIED SEARCH (combobox) ═════════════════════════ */
  function buildSearchIndex() {
    const items = [
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_home')} — MIHQ HUB`, view: 'home', keys: 'home 홈 hub hq mihq memeiphq portal main 대문 首页 主页' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_feed')} — ${t('feed_title')}`, view: 'feed', keys: 'feed 피드 the feed archive 박제 receipts receipt 영수증 promise chain db 收据 領収書 动态 フィード' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_scoreboard')} — 24H SCOREBOARD`, view: 'scoreboard', keys: 'scoreboard 24h score 성적표 成绩单 成績表 picks today_picks 성적 picks 다음 회차 재측정 홍보 원글 promo' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_coins')} — ${t('coins_title')}`, view: 'coins', keys: 'coins coin mihq coins 코인 밈코인 memecoin coin series upcoming locked 6 공개 미정 짤방 짤 meme memes vault 금고 梗图 迷因币 币种 コイン ミームコイン ミーム 金庫 locked coins' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_weather')} — MIHQ WEATHER`, view: 'weather', keys: 'weather 날씨 hq mihq memeiphq weather forecast 예보 채점 board 天气 予報 天気' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_ledger')} — ${t('l_title')}`, view: 'ledger', keys: 'ledger 원장 cost 비용 헌법 constitution jupiter lock public wallet 투명 账本 台帳' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('tip_title')} — ${t('nav_feed')}`, view: 'feed', anchor: 'feed-tip', keys: 'private tip tips 제보 비공개 제보하기 submit tip feed tip 제보함 私密投递 投递 非公開 タレコミ ネタ' },
    ];
    COINS.forEach((c) => {
      const no = t('coin_no', { n: c.n });
      items.push({
        type: 'coin', typeLabel: t('tag_coin'), n: c.n,
        label: no, sub: t('coin_release'),
        keys: [`coin ${c.n} 0${c.n} ${no} ${no.replace('#', '')} ${t('coin_locked')} ${t('coin_release')} ${t('coins_vault_title')} locked`].join(' '),
      });
    });
    ((state.receipts && state.receipts.cases) || []).forEach((c) => {
      items.push({
        type: 'case', typeLabel: t('tag_case'),
        label: `#${c.id} ${c.subject}${c.token ? ' ' + c.token : ''} — ${caseTabloid(c)}`,
        view: 'feed', caseId: c.id, keys: `#${c.id} ${caseHaystack(c)}`,
      });
    });
    state.searchIndex = items;
  }

    function performSearch(raw) {
    const q = String(raw || '').trim();
    if (!q) return [];
    const results = [];
    if (looksLikeAddress(q)) {
      results.push({ type: 'info', typeLabel: t('tag_info'), label: t('search_ca_sealed'), sub: t('search_ca_sealed_sub') });
    }
    const ql = q.toLowerCase();
    const scored = [];
    state.searchIndex.forEach((item) => {
      const hay = (item.keys + ' ' + item.label).toLowerCase();
      if (hay.indexOf(ql) === -1) return;
      let score = 0;
      const tokens = hay.split(/[\s·,()—:]+/);
      if (tokens.some((x) => x === ql)) score = 3;
      else if (tokens.some((x) => x.indexOf(ql) === 0)) score = 2;
      if (item.type === 'case' && (ql === ('#' + item.caseId) || ql === item.caseId)) score = 5;
      scored.push({ item, score });
    });
    scored.sort((a, b) => b.score - a.score);
    scored.slice(0, 6).forEach((s) => results.push(s.item));
    return results;
  }

  function closeSuggest() {
    const box = $('#search-suggest'); const input = $('#portal-search');
    if (box) box.hidden = true;
    if (input) { input.setAttribute('aria-expanded', 'false'); input.setAttribute('aria-activedescendant', ''); }
    state.searchActive = -1;
    state.searchResults = [];
  }

  function setActiveOption(i) {
    const box = $('#search-suggest'); const input = $('#portal-search');
    const opts = box ? $$('.sug', box) : [];
    if (!opts.length) return;
    state.searchActive = i;
    opts.forEach((o, k) => o.classList.toggle('is-active', k === i));
    if (i >= 0 && opts[i]) {
      input.setAttribute('aria-activedescendant', opts[i].id);
      try { opts[i].scrollIntoView({ block: 'nearest' }); } catch (e) { /* noop */ }
    } else {
      input.setAttribute('aria-activedescendant', '');
    }
  }

  function renderSuggest(results, queryText) {
    const box = $('#search-suggest'); const input = $('#portal-search');
    if (!box || !input) return;
    const q = String(queryText || '').trim();
    state.searchResults = results;
    state.searchFor = q;
    state.searchActive = -1;
    input.setAttribute('aria-activedescendant', '');
    if (!q) {
      box.hidden = true; box.innerHTML = '';
      input.setAttribute('aria-expanded', 'false');
      return;
    }
    if (!results.length) {
      box.innerHTML = `<div class="sug-empty">${esc(t('search_empty', { q }))}</div>`;
    } else {
      box.innerHTML = results.map((r, i) => {
        const cls = r.type === 'addr' ? 'addr' : (r.type === 'door' || r.type === 'coin') ? 'door' : (r.type === 'case' || r.type === 'meme') ? 'case' : r.type === 'info' ? 'info' : 'page';
        const tag = r.type === 'addr' ? t('tag_scan') : r.typeLabel;
        return `<button class="sug" type="button" role="option" id="sug-opt-${i}" tabindex="-1" data-idx="${i}"><span class="sug-type t-${cls}">${esc(tag)}</span><span class="sug-label">${esc(r.label)}${r.sub ? `<span class="sug-sub">${esc(r.sub)}</span>` : ''}</span></button>`;
      }).join('');
    }
    box.hidden = false;
    input.setAttribute('aria-expanded', 'true');
    announce(t('search_results', { n: results.length }));
  }

  function activateResult(r) {
    if (!r) return;
    if (r.type === 'info') { announce(r.label); closeSuggest(); return; }
    if (r.type === 'coin') {
      announce(t('coin_announce', { n: r.n })); closeSuggest();
      const input = $('#portal-search'); if (input) input.blur();
      state.coinOpen = r.n;
      setView('coins', { focus: false });
      syncCoinDetail();
      scrollToId('coin-detail', true);
      return;
    }
    closeSuggest();
    const input = $('#portal-search'); if (input) input.blur();
    if (r.type === 'case') { openCase(r.caseId); return; }
    if (r.view) { setView(r.view, { focus: false }); if (r.anchor) scrollToId(r.anchor, true); }
  }

  function submitSearch() {
    const input = $('#portal-search'); if (!input) return;
    const q = input.value.trim();
    if (!q) return;
    if (looksLikeAddress(q)) { announce(t('search_ca_sealed')); closeSuggest(); return; }
    if (state.searchActive >= 0 && state.searchResults[state.searchActive]) {
      activateResult(state.searchResults[state.searchActive]); return;
    }
    const res = (state.searchFor === q && state.searchResults.length) ? state.searchResults : performSearch(q);
    if (res.length) activateResult(res[0]); else renderSuggest([], q);
  }

  function openCase(id) {
    state.feedQuery = '';
    setView('feed', { focus: false, noScroll: true });
    const rs = $('#receipt-search'); if (rs) rs.value = '';
    renderFeedList();
    const el = document.getElementById('case-' + id);
    if (el) {
      const full = el.querySelector('.rc-full');
      const tgl = el.querySelector('[data-action="case-toggle"]');
      if (full && full.hidden) {
        full.hidden = false;
        if (tgl) {
          tgl.setAttribute('aria-expanded', 'true');
          const lbl = tgl.querySelector('.rc-more-label');
          if (lbl) lbl.textContent = t('v49_close');
        }
      }
      el.classList.add('is-focus');
      try { el.scrollIntoView({ block: 'start', behavior: 'auto' }); } catch (e) { /* noop */ }
      try { el.focus({ preventScroll: true }); } catch (e) { /* noop */ }
      window.setTimeout(() => el.classList.remove('is-focus'), 3000);
    }
    announce(t('announce_case', { id }));
  }

    /* ═════════════════════════ DOORS MENU / SHEET / LIGHTBOX ═════════════════════════ */
  function openDoorsMenu(focusFirst) {
    const menu = $('#doors-menu'); const btn = $('#doors-btn');
    if (!menu || !btn) return;
    menu.hidden = false;
    btn.setAttribute('aria-expanded', 'true');
    if (focusFirst) { const first = $('.door-link', menu); if (first) first.focus(); }
  }
  function closeDoorsMenu(refocus) {
    const menu = $('#doors-menu'); const btn = $('#doors-btn');
    if (!menu || !btn || menu.hidden) return;
    menu.hidden = true;
    btn.setAttribute('aria-expanded', 'false');
    if (refocus) btn.focus();
  }

  function closeDialogs() {
    $$('dialog[open]').forEach((d) => { try { d.close(); } catch (e) { /* noop */ } });
  }

  /* ═════════════════════════ WEATHER LIVE FETCH ═════════════════════════ */
  let weatherBusy = false;
  function computeLiveSnapshot(data) {
    const rows = [];
    for (let i = 0; i < data.length; i++) {
      const item = data[i] || {}; const a = item.attributes || {};
      const created = Date.parse(a.pool_created_at || '');
      if (!created) continue;
      const volRaw = parseFloat(((a.volume_usd || {}).h24));
      const fdvRaw = parseFloat(a.fdv_usd);
      rows.push({ created, vol: isFinite(volRaw) ? volRaw : 0, fdv: isFinite(fdvRaw) ? fdvRaw : null });
    }
    if (!rows.length) return null;
    const n = rows.length;
    let minC = Infinity, maxC = -Infinity;
    rows.forEach((r) => { if (r.created < minC) minC = r.created; if (r.created > maxC) maxC = r.created; });
    const windowSec = Math.max(1, Math.round((maxC - minC) / 1000));
    const cnt = (x) => rows.filter((r) => r.vol >= x).length;
    const c100 = cnt(100), c1k = cnt(1000), c10k = cnt(10000);
    const pct = (c) => Math.round((c / n) * 1000) / 10;
    const median = (arr) => {
      const v = arr.filter((x) => x != null && isFinite(x)).sort((a, b) => a - b);
      if (!v.length) return null;
      const m = Math.floor(v.length / 2);
      return v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2;
    };
    const mv = median(rows.map((r) => r.vol)); const mf = median(rows.map((r) => r.fdv));
    const nowIso = new Date().toISOString();
    return {
      id: nowIso, captured_at: nowIso, source: 'browser-live', pools_sampled: n, window_seconds: windowSec,
      pools_per_minute: Math.round((n / (windowSec / 60)) * 10) / 10,
      buckets: { volume_usd_24h: { gte_100: c100, gte_1000: c1k, gte_10000: c10k } },
      shares_pct: { gte_100: pct(c100), gte_1000: pct(c1k), gte_10000: pct(c10k) },
      medians: { volume_usd_24h: mv != null ? Math.round(mv * 100) / 100 : null, fdv_usd: mf != null ? Math.round(mf * 100) / 100 : null },
      survival: { h1_pct: null, h24_pct: null },
    };
  }

  function setWeatherStatus(kind, text) {
    const el = $('#weather-live-status'); if (!el) return;
    el.textContent = text;
    el.classList.toggle('is-live', kind === 'live');
    el.classList.toggle('is-error', kind === 'error');
  }

  async function fetchLiveWeather() {
    if (weatherBusy) return null;
    weatherBusy = true;
    setWeatherStatus('loading', t('w_status_loading'));
    const btn = $('#weather-live-btn'); if (btn) btn.disabled = true;
    try {
      const pools = [];
      for (let page = 1; page <= 3; page++) {
        const res = await window.fetch('https://api.geckoterminal.com/api/v2/networks/solana/new_pools?page=' + page, { headers: { Accept: 'application/json' } });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const doc = await res.json();
        if (doc && Array.isArray(doc.data)) pools.push.apply(pools, doc.data);
        if (page < 3) await sleep(350);
      }
      const snap = computeLiveSnapshot(pools);
      if (!snap || snap.pools_sampled < 10) throw new Error('empty sample');
      state.live = snap;
      weatherBusy = false;
      if (btn) btn.disabled = false;
      invalidateAll();
      renderView(state.view, true);
      if (state.view === 'weather') setWeatherStatus('live', t('w_status_live', { t: fmtKstTime(snap.captured_at), n: snap.pools_sampled }));
      return snap;
    } catch (err) {
      weatherBusy = false;
      if (btn) btn.disabled = false;
      if (state.view === 'weather') setWeatherStatus('error', t('w_status_error'));
      return null;
    }
  }

  /* ═════════════════════════ EVENTS ═════════════════════════ */
  function openShortcuts() {
    const dlg = $('#shortcuts-dialog'); if (!dlg) return;
    if (dlg.open) return;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    const first = $('.icon-btn', dlg); if (first) first.focus();
  }

  /* v4.9 · mobile header search: collapsed to a magnifier button, expands on tap */
  function setHeaderSearch(open) {
    const m = document.querySelector('.masthead');
    const btn = document.getElementById('search-toggle');
    const inp = document.getElementById('portal-search');
    if (!m) return;
    m.classList.toggle('search-open', !!open);
    if (btn) btn.setAttribute('aria-expanded', String(!!open));
    if (open && inp) {
      window.setTimeout(() => { try { inp.focus(); } catch (err) { /* noop */ } }, 30);
    }
    if (!open) closeSuggest();
  }

  function wireEvents() {
    /* global click delegation */
    document.addEventListener('click', (e) => {
      /* mobile search toggle */
      if (e.target.closest('#search-toggle')) {
        const m = document.querySelector('.masthead');
        setHeaderSearch(!(m && m.classList.contains('search-open')));
        return;
      }
      /* nav (any element with data-nav) */
      const navEl = e.target.closest('[data-nav]');
      if (navEl) {
        e.preventDefault();
        closeDoorsMenu(false); closeDialogs(); closeSuggest();
        setHeaderSearch(false);
        setView(navEl.dataset.nav, { focus: true });
        if (navEl.dataset.anchor) scrollToId(navEl.dataset.anchor, true);
        return;
      }
      /* language */
      const langBtn = e.target.closest('button[data-lang]');
      if (langBtn) { setLang(langBtn.dataset.lang); return; }
      /* theme */
      const themeBtn = e.target.closest('button[data-theme-set]');
      if (themeBtn) { setTheme(themeBtn.dataset.themeSet); return; }
      /* shortcuts help */
      if (e.target.closest('#shortcuts-btn')) { openShortcuts(); return; }
      /* doors menu toggle */
      if (e.target.closest('#doors-btn')) {
        const menu = $('#doors-menu');
        if (menu && menu.hidden) openDoorsMenu(false); else closeDoorsMenu(false);
        return;
      }
      /* mobile more sheet */
      if (e.target.closest('#more-btn')) {
        const dlg = $('#doors-sheet');
        if (dlg && dlg.showModal) dlg.showModal(); else if (dlg) dlg.setAttribute('open', '');
        return;
      }
      /* close dialog buttons */
      const closer = e.target.closest('[data-close-dialog]');
      if (closer) { const dlg = closer.closest('dialog'); if (dlg) dlg.close(); return; }
      /* v4: ticker */
      if (e.target.closest('#ticker-pause')) { toggleTicker(); return; }
      /* weather live */
      if (e.target.closest('#weather-live-btn')) { fetchLiveWeather(); return; }
      /* v5.0 · X share — Web Share on touch devices first; otherwise the intent/post link opens in a new tab */
      const shareX = e.target.closest('a[data-share-x]');
      if (shareX) {
        const kind = shareX.dataset.shareX;
        const cases = (state.receipts && state.receipts.cases) || [];
        const c = kind === 'score' ? null : cases.find((x) => x && String(x.id) === String(shareX.dataset.case));
        const text = shareTextFor(kind, c);
        const coarse = !!(window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
        if (text && typeof navigator.share === 'function' && coarse) {
          e.preventDefault();
          try { navigator.share({ text: text, url: shareLinkFor(kind) }).catch(() => { /* dismissed */ }); } catch (err) { /* fall back to the href */ }
          return;
        }
        return;
      }
      /* data-action buttons */
      const act = e.target.closest('[data-action]');
      if (act) {
        const a = act.dataset.action;
        if (a === 'coin-toggle') {
          const n = act.dataset.coin;
          const willOpen = state.coinOpen !== n;
          state.coinOpen = willOpen ? n : null;
          syncCoinDetail();
          if (willOpen) {
            announce(t('coin_announce', { n }));
            const panel = $('#coin-detail');
            if (panel) { try { panel.scrollIntoView({ block: 'nearest' }); } catch (err) { /* noop */ } }
          }
          return;
        }
        if (a === 'case-toggle') {
          const id = act.dataset.case;
          const full = document.getElementById('case-full-' + id);
          if (!full) return;
          const opening = full.hidden;
          full.hidden = !opening;
          act.setAttribute('aria-expanded', String(opening));
          const lbl = act.querySelector('.rc-more-label');
          if (lbl) lbl.textContent = t(opening ? 'v49_close' : 'v49_more');
          announce(t(opening ? 'v49_more' : 'v49_close'));
          if (opening) { try { act.scrollIntoView({ block: 'nearest' }); } catch (err) { /* noop */ } }
          return;
        }
        if (a === 'open-case') { openCase(act.dataset.case); return; }
        if (a === 'lightbox') {
          const dlg = $('#lightbox'); const img = $('#lightbox-img'); const cap = $('#lightbox-cap');
          if (dlg && img && cap) {
            img.src = safeAsset(act.dataset.img); img.alt = act.dataset.alt || '';
            cap.textContent = act.dataset.cap || '';
            if (dlg.showModal) dlg.showModal();
          }
          return;
        }
        if (a === 'copy-x') {
          copyText(weatherSummaryLine()).then((ok) => showCopyFeedback(ok ? t('viz_copy_done') : t('viz_copy_fail'), !ok));
          return;
        }
        if (a === 'share-copy') {
          const url = act.dataset.shareUrl || '';
          if (!url) return;
          copyText(url).then((ok) => showToast(ok ? t('sh_copied') : t('sh_copy_fail'), !ok));
          return;
        }
        if (a === 'download-json') {
          const sn = currentSnapshot();
          const day = sn ? fmtKst(sn.captured_at).slice(0, 10) : 'latest';
          const fn = 'weather_history_' + day + '.json';
          downloadText(fn, 'application/json', exportWeatherJsonText());
          showCopyFeedback(t('viz_download_done', { f: fn }), false);
          return;
        }
        if (a === 'download-csv') {
          const sn = currentSnapshot();
          const day = sn ? fmtKst(sn.captured_at).slice(0, 10) : 'latest';
          const fn = 'weather_history_' + day + '.csv';
          downloadText(fn, 'text/csv;charset=utf-8', exportWeatherCsvText());
          showCopyFeedback(t('viz_download_done', { f: fn }), false);
          return;
        }
        if (a === 'tip-open') { openTipDialog(); return; }
        if (a === 'tip-copy') {
          const v = validateTip();
          if (!v.ok) { setTipMessage(v.key, true); return; }
          updateTipMemo();
          copyText(tipMemoText()).then((ok) => {
            setTipMessage(ok ? 'tip_copied' : 'tip_copy_fail', !ok);
            if (!ok) { const memo = $('#tip-memo'); if (memo) { memo.focus(); try { memo.select(); } catch (err) { /* noop */ } } }
          });
          return;
        }
      }
      /* click outside doors menu */
      if (!e.target.closest('.doors-wrap')) closeDoorsMenu(false);
    });

    /* dialog backdrop closer */
    ['lightbox', 'doors-sheet', 'shortcuts-dialog', 'tip-dialog'].forEach((id) => {
      const dlg = document.getElementById(id);
      if (!dlg) return;
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    });
    const lbDlg = document.getElementById('lightbox');
    if (lbDlg) { const lbImg = document.getElementById('lightbox-img'); if (lbImg) lbImg.addEventListener('error', () => { /* offline/test fixture: ignore */ }); }

    /* search combobox */
    const pForm = $('#portal-search-form'); const pInput = $('#portal-search'); const pBox = $('#search-suggest');
    if (pForm && pInput && pBox) {
      let debounce = null;
      pInput.addEventListener('input', () => {
        window.clearTimeout(debounce);
        debounce = window.setTimeout(() => { renderSuggest(performSearch(pInput.value), pInput.value); }, 110);
      });
      pInput.addEventListener('focus', () => { if (pInput.value.trim()) renderSuggest(performSearch(pInput.value), pInput.value); });
      pInput.addEventListener('keydown', (e) => {
        const opts = $$('.sug', pBox);
        if (e.key === 'Escape') { closeSuggest(); return; }
        if (e.key === 'ArrowDown') { e.preventDefault(); if (opts.length) setActiveOption((state.searchActive + 1) % opts.length); return; }
        if (e.key === 'ArrowUp') { e.preventDefault(); if (opts.length) setActiveOption((state.searchActive - 1 + opts.length) % opts.length); return; }
        if (e.key === 'Home' && opts.length) { e.preventDefault(); setActiveOption(0); return; }
        if (e.key === 'End' && opts.length) { e.preventDefault(); setActiveOption(opts.length - 1); return; }
        if (e.key === 'Enter') { e.preventDefault(); submitSearch(); return; }
        if (e.key === 'Tab') closeSuggest();
      });
      pBox.addEventListener('click', (e) => {
        const b = e.target.closest('.sug[data-idx]'); if (!b) return;
        activateResult(state.searchResults[Number(b.dataset.idx)]);
      });
      pForm.addEventListener('submit', (e) => { e.preventDefault(); submitSearch(); });
      document.addEventListener('click', (e) => { if (!e.target.closest('.search')) closeSuggest(); });
    }

    /* global keys */
    document.addEventListener('keydown', (e) => {
      const tgt = e.target;
      const typing = tgt && (tgt.tagName === 'INPUT' || tgt.tagName === 'TEXTAREA' || tgt.tagName === 'SELECT' || tgt.isContentEditable);
      if ((e.key === '/' && !typing) || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault(); setHeaderSearch(true); const pi = $('#portal-search'); if (pi) { window.setTimeout(() => { try { pi.focus(); pi.select(); } catch (err) { /* noop */ } }, 40); }
        return;
      }
      if (e.key === 'Escape') {
        const box = $('#search-suggest'); if (box && !box.hidden) closeSuggest();
        const menu = $('#doors-menu'); if (menu && !menu.hidden) closeDoorsMenu(true);
        const mh = document.querySelector('.masthead');
        if (mh && mh.classList.contains('search-open')) setHeaderSearch(false);
        return;
      }
      if (typing || e.metaKey || e.ctrlKey || e.altKey) return;
      if (document.querySelector('dialog[open]')) return;
      if (e.key === '?') { e.preventDefault(); openShortcuts(); return; }
      if (e.key === 't' || e.key === 'T') { e.preventDefault(); toggleTheme(); return; }
      if (e.key === 'l' || e.key === 'L') { e.preventDefault(); cycleLang(); return; }
    });

    /* doors menu keyboard */
    const doorsBtn = $('#doors-btn'); const doorsMenu = $('#doors-menu');
    if (doorsBtn && doorsMenu) {
      doorsBtn.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown') { e.preventDefault(); openDoorsMenu(true); }
      });
      doorsMenu.addEventListener('keydown', (e) => {
        const links = $$('.door-link', doorsMenu);
        const i = links.indexOf(document.activeElement);
        if (e.key === 'ArrowDown') { e.preventDefault(); links[(i + 1) % links.length].focus(); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); links[(i - 1 + links.length) % links.length].focus(); }
        else if (e.key === 'Escape') { e.preventDefault(); closeDoorsMenu(true); }
      });
      document.addEventListener('focusin', (e) => {
        if (!doorsMenu.hidden && !e.target.closest('.doors-wrap')) closeDoorsMenu(false);
      });
    }

    /* receipt local search + form submit */
    document.addEventListener('input', (e) => {
      if (e.target && e.target.id === 'receipt-search') { state.feedQuery = e.target.value; renderFeedList(); }
      if (e.target && e.target.closest && e.target.closest('#tip-form') && e.target.id !== 'tip-memo') { updateTipMemo(); const err = $('#tip-err'); if (err) err.textContent = ''; }
    });
    document.addEventListener('change', (e) => {
      if (e.target && e.target.id === 'lang-select') { setLang(e.target.value); return; }
      if (e.target && e.target.closest && e.target.closest('#tip-form')) { updateTipMemo(); const err = $('#tip-err'); if (err) err.textContent = ''; }
    });
    document.addEventListener('submit', (e) => {
      if (e.target && e.target.id === 'receipt-search-form') e.preventDefault();
      if (e.target && e.target.id === 'tip-form') { e.preventDefault(); updateTipMemo(); }
    });

    /* hash change — legacy #drop/#feed-tip → Feed private tip · #lab → #coins · #receipts → #feed · #coin1–#coin6 → #coins (coin detail opens inline) */
    window.addEventListener('hashchange', () => {
      let v = (window.location.hash || '').replace('#', '');
      if (v === 'drop' || v === 'feed-tip') {
        if (state.view !== 'feed') setView('feed', { keepHash: true, focus: false });
        scrollToId('feed-tip', true);
        try { window.history.replaceState(null, '', '#feed'); } catch (e) { /* noop */ }
        return;
      }
      let legacyCoin = null;
      if (/^coin[1-6]$/.test(v)) legacyCoin = '0' + v.slice(4);
      if (v === 'lab' || v === 'receipts' || legacyCoin) {
        v = v === 'receipts' ? 'feed' : 'coins';
        try { window.history.replaceState(null, '', '#' + v); } catch (e) { /* noop */ }
      }
      if (legacyCoin) state.coinOpen = legacyCoin;
      if (VIEWS.includes(v) && v !== state.view) setView(v, { keepHash: true, focus: false });
      if (legacyCoin && state.view === 'coins') syncCoinDetail();
    });
  }

  /* ───────────── boot ───────────── */
  async function init() {
    const qs = new URLSearchParams(window.location.search);
    const qLang = qs.get('lang');
    const savedLang = storeGet(STORE.lang, null);
    state.lang = LANGS.indexOf(qLang) !== -1 ? qLang : (LANGS.indexOf(savedLang) !== -1 ? savedLang : 'en');

    document.documentElement.lang = LANG_HTML[state.lang];
    document.documentElement.dataset.lang = state.lang;
    document.documentElement.dataset.mode = 'public';
    syncLangUi();

    /* theme: saved choice → dark (A, default) · light = cream-navy (B) */
    const savedTheme = storeGet(STORE.theme, null);
    state.themeUserSet = savedTheme === 'dark' || savedTheme === 'light';
    state.theme = state.themeUserSet ? savedTheme : 'dark';
    applyTheme(state.theme);

    applyStaticI18n();
    wireEvents();
    updateTopbarClock();
    window.setInterval(updateTopbarClock, 30000);

    try {
      const [wRes, rRes, fRes, sRes] = await Promise.all([
        window.fetch('data/weather_history.json', { cache: 'no-store' }),
        window.fetch('data/receipts.json', { cache: 'no-store' }),
        window.fetch('data/feed.json', { cache: 'no-store' }),
        window.fetch('data/scoreboard.json', { cache: 'no-store' }).catch(() => null),
      ]);
      if (!wRes.ok || !rRes.ok) throw new Error('data load failed');
      state.weather = await wRes.json();
      state.receipts = await rRes.json();
      state.feed = fRes.ok ? await fRes.json() : { items: [] };
      state.scoreboard = (sRes && sRes.ok) ? await sRes.json().catch(() => null) : null;
    } catch (err) {
      const main = $('#main');
      if (main) main.insertAdjacentHTML('afterbegin', '<p class="empty-state" role="alert">Could not load data — serve this folder over HTTP (python3 -m http.server). / 데이터를 불러오지 못했습니다 — 로컬 HTTP 서버로 열어 주세요.</p>');
      return;
    }
    state.loaded = true;
    state.tickerPaused = !!storeGet(STORE.ticker, false);
    buildSearchIndex();
    renderChrome();

    let initial = (window.location.hash || '').replace('#', '');
    let redirectTo = null;
    if (/^coin[1-6]$/.test(initial)) { state.coinOpen = '0' + initial.slice(4); initial = 'coins'; redirectTo = '#coins'; }
    else if (initial === 'lab') { initial = 'coins'; redirectTo = '#coins'; }
    else if (initial === 'receipts') { initial = 'feed'; redirectTo = '#feed'; }
    const tipHash = initial === 'drop' || initial === 'feed-tip';
    const startView = tipHash ? 'feed' : (VIEWS.includes(initial) ? initial : 'home');
    setView(startView, { keepHash: true, noScroll: true, focus: false });
    if (redirectTo) { try { window.history.replaceState(null, '', redirectTo); } catch (e) { /* noop */ } }
    if (tipHash) scrollToId('feed-tip', false);
    // make sure the home view is rendered (it may be off-screen) so switching back is instant
    renderView('home', false);
    updateNavCurrent();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
