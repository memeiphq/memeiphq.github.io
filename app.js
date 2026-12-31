/* ══════════════════════════════════════════════════════════════════
   MEMEIPHQ — MIHQ HUB · app.js (clean public build · vanilla JS, no build, no tracking)
   - TODAY'S RECEIPT hero (PROMISE vs CHAIN) + THE FEED + DROP box
   - 52 MEMES IN THE VAULT teaser · MIHQ LAB · SEALED (no meme files shipped)
   - 6 LOCKED coin cards (COIN #01–#06 · Release date: TBD)
   - MIHQ WEATHER board · TRANSPARENT LEDGER · PARTICIPATE
   - 4 languages EN · KR · 中文 · 日本語 · Light | Dark · strict CSP · XSS guards
   ══════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const X_URL = 'https://x.com/memeiphq';
  const X_INTENT = 'https://x.com/intent/post?text=';
  const VIEWS = ['home', 'feed', 'receipts', 'lab', 'drop', 'weather', 'ledger', 'coin1', 'coin2', 'coin3', 'coin4', 'coin5', 'coin6'];
  const PRIMARY = ['home', 'feed', 'receipts', 'lab', 'drop'];
  const STORE = {
    lang: 'hq_v4_lang', theme: 'hq_v4_theme', lightboxIdx: 'hq_v4_lightbox',
    queue: 'hq_v4_drop_queue', ticker: 'hq_v4_ticker_paused',
  };
  const LANGS = ['en', 'ko', 'zh', 'ja'];
  const LANG_HTML = { en: 'en', ko: 'ko', zh: 'zh-Hans', ja: 'ja' };
  const LANG_NAME = { en: 'English', ko: '한국어', zh: '简体中文', ja: '日本語' };
  const COINS = [
    { n: '01', view: 'coin1' }, { n: '02', view: 'coin2' }, { n: '03', view: 'coin3' },
    { n: '04', view: 'coin4' }, { n: '05', view: 'coin5' }, { n: '06', view: 'coin6' },
  ];
  const COIN_NUMS = COINS.map((c) => c.n);

  const LOCK_BIG = '<svg viewBox="0 0 24 24" width="56" height="56" aria-hidden="true" focusable="false"><rect x="4" y="10" width="16" height="11" rx="2" fill="currentColor"/><path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="15.5" r="1.8" fill="var(--surface)"/></svg>';
  const LOCK_SM = '<svg viewBox="0 0 24 24" width="42" height="42" aria-hidden="true" focusable="false"><rect x="4" y="10" width="16" height="11" rx="2" fill="currentColor"/><path d="M7.5 10V7.5a4.5 4.5 0 0 1 9 0V10" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="12" cy="15.5" r="1.8" fill="var(--surface)"/></svg>';
  const X_SVG = '<svg class="x-ico" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path fill="currentColor" d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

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
  "bars_sub": "24h volume buckets · of {n} new pools",
  "bars_title": "Today's distribution",
  "basis_sub": "pump.fun · why it matters",
  "basis_tag": "WHY IT MATTERS",
  "basis_title": "Basis rates",
  "bill_vs_ai": "AI newsroom",
  "bill_vs_note": "vs AI newsroom pricing (ainn.tv, 12/30). Our bill: hosting $0 · API $0 · sync $0 · AI $0.",
  "brand_aria": "MEMEIPHQ — MIHQ HUB home",
  "brand_sub": "MIHQ HUB · TABLOID DESK · MEMES & RECEIPTS",
  "breadcrumb": "Breadcrumb",
  "cat_absurd": "Absurd Claim",
  "cat_clean": "Clean Builder",
  "cat_funny": "Funny Meme",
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
  "coin_body": "This coin is locked. Names, tickers and characters stay hidden until the release date is set. <b>6 coins locked and ready</b> — Release date: TBD.",
  "coin_locked": "LOCKED",
  "coin_no": "COIN #{n}",
  "coin_release": "Release date: TBD",
  "coins_badge": "6 COINS LOCKED · DATE TBD",
  "coins_kicker": "6 COINS LOCKED",
  "coins_status": "6 coins locked and ready · Release date: TBD",
  "cost_ai": "AI credits",
  "cost_ai_d": "Zero on this page — static HTML/CSS/JS",
  "cost_api": "Market data",
  "cost_api_d": "GeckoTerminal · DexScreener · RugCheck public APIs (free, CORS enabled)",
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
  "doc_desc": "MEMEIPHQ · MIHQ HUB — a tabloid desk for memes, a PROMISE vs CHAIN receipt DB, a $0/day weather station that grades its own forecasts, 52 stamped memes, and a tip drop box that verifies before it publishes. No price predictions — stats only.",
  "doc_title": "MEMEIPHQ — MIHQ HUB · today’s receipt, the feed & the drop box",
  "doors_sheet_title": "Doors & more",
  "drop_aria": "Drop box",
  "drop_badge_local": "LOCAL DRAFT · PENDING REVIEW",
  "drop_badge_review": "UNDER REVIEW",
  "drop_badge_rule": "REJECTED · RULE",
  "drop_badge_stamped": "STAMPED BY MIHQ",
  "drop_board_note": "Seed rows are MIHQ’s own public cases and house examples — no invented users. Real tips arrive via X @memeiphq.",
  "drop_board_tag": "SEED · EXAMPLES",
  "drop_board_title": "Tip board",
  "drop_btn_note": "4 fields · login 0 · 30 sec",
  "drop_btn_open": "＋ Drop a tip",
  "drop_cat_all": "All",
  "drop_cat_label": "Category",
  "drop_credit": "Credit",
  "drop_credit_lab": "MIHQ LAB",
  "drop_credit_rule": "Rule example · MIHQ",
  "drop_credit_seed": "MIHQ Seed · public post",
  "drop_crumb": "DROP",
  "drop_empty_cat": "No rows in this filter yet — be the first to drop a tip.",
  "drop_f_cat": "Category",
  "drop_f_copy": "2 · Copy template",
  "drop_f_credit": "Credit name or @handle (optional)",
  "drop_f_note": "One-line description (what happened?)",
  "drop_f_save": "3 · Save to My Queue (local)",
  "drop_f_url": "Original link (X, news, public page)",
  "drop_f_x": "1 · Open X with this tip",
  "drop_form_fine": "This is a static page: nothing is sent anywhere. Your tip reaches MIHQ when you post it on X or copy the template. Saving adds a card to My Queue on this device only — it is not public.",
  "drop_form_lead": "Found something absurd? Paste the public link. MIHQ checks it, then stamps it with your credit. No login, no account.",
  "drop_form_title": "Drop a tip",
  "drop_legal": "Public links only · No personal info · No defamation · Reviewed before posting",
  "drop_legal_2": "MIHQ never publishes anonymous accusations against private people. Claims are quoted, numbers are measured, and a correction gets a date.",
  "drop_link": "Source",
  "drop_local_only": "LOCAL ONLY",
  "drop_my_copy": "Copy template",
  "drop_my_empty": "Nothing saved yet. Drop a tip and press “Save to My Queue”.",
  "drop_my_nocredit": "anonymous",
  "drop_my_note": "Tips you saved on this device. They are drafts — nothing here is public until MIHQ reviews it and posts it.",
  "drop_my_remove": "Remove",
  "drop_my_removed": "Removed from My Queue.",
  "drop_my_saved": "Saved to My Queue on this device only (not public).",
  "drop_my_share": "Post on X",
  "drop_my_share_text": "MIHQ tip · {cat}\n{note}\n{url}\n— credit: {credit}",
  "drop_my_tag": "SAVED LOCALLY · NOT PUBLIC",
  "drop_my_title": "My Queue",
  "drop_open_case": "Receipt #{id}",
  "drop_row_001_d": "Public promise vs on-chain numbers at 7.7 hours. Stamped as receipt #001.",
  "drop_row_001_t": "1000x minimum, $10M target → $1,649 in 7.7h",
  "drop_row_002_d": "Tracked until the launch window closes. Same template on at least five accounts.",
  "drop_row_002_t": "434,260 followers, 57 likes, 1000x “INSIDER LAUNCH”",
  "drop_row_003_d": "A public thread’s allegation — collected and labelled, not a court finding.",
  "drop_row_003_t": "Three wallets, near-identical buy sizes, 80 seconds",
  "drop_row_004_d": "Not published. No personal info, no anonymous instant posting — ever. This row shows the rule working.",
  "drop_row_004_t": "An anonymous tip naming a private person",
  "drop_row_005_d": "House example: a stamped meme made by MIHQ LAB from a public market moment.",
  "drop_row_005_t": "MIHQ LAB #19 — “Sigh. Still the intern.”",
  "drop_st_all": "All",
  "drop_st_review": "Under Review",
  "drop_st_rule": "Rejected · Rule",
  "drop_st_stamped": "Stamped by MIHQ",
  "drop_status_label": "Status",
  "drop_step1_d": "Paste a public link and one line. No login. This page cannot send anything by itself — your tip goes to X or into your local queue.",
  "drop_step1_t": "01 DROP",
  "drop_step2_d": "MIHQ reads the link, checks the numbers in public data, and marks the card FACT, JOKE or OPINION.",
  "drop_step2_t": "02 VERIFY",
  "drop_step3_d": "If it holds up: a receipt card, a meme or a Feed line — with credit to the @handle you gave.",
  "drop_step3_t": "03 STAMP",
  "drop_sub": "The MIHQ tip market: bring a public link, MIHQ verifies it, and the stamped card carries your credit. Drop → Verify → Stamp.",
  "drop_tag": "TIP MARKET",
  "drop_tape": "TIPS WANTED · CREDIT GIVEN",
  "drop_title": "DROP",
  "feed_empty": "No feed lines yet.",
  "feed_open_case": "Receipt #{id}",
  "feed_rule_1": "No shilling. No bots. Numbers only.",
  "feed_rule_2": "Link the original post. Nobody has to take our word for it.",
  "feed_rule_3": "If we got a number wrong, tell us on X — corrections get a date.",
  "feed_rules_note": "No real politicians. No personal data. No verdict words.",
  "feed_rules_title": "MIHQ house rules",
  "feed_src": "Source",
  "feed_sub": "Posts and threads from the wild, with one line from MIHQ. Links only — no images copied. FACT = numbers measured from public sources. JOKE = our own joke, not news.",
  "feed_tag": "3 LINES · LINKS ONLY",
  "feed_title": "THE FEED",
  "follow": "Follow @memeiphq",
  "footer_note": "Static pages · no tracking, no accounts, no cookies — counters live in this browser only (localStorage). Nothing here is financial advice. Data: GeckoTerminal · DexScreener · RugCheck (free public APIs) · api.fxtwitter.com · public Solana RPC · congress.gov.",
  "footer_tag": "today’s receipt · the feed · drop box · six coins locked",
  "grade_row": "Yesterday → today",
  "grade_sub": "self-grading log",
  "grade_tag": "MISSES PUBLISHED",
  "grade_title": "Yesterday's forecast vs today's measured",
  "hero_receipt_h1": "TODAY’S RECEIPT",
  "home_bold_body": "Voting runs as an X poll. Results land here with week · share · source. No accounts, no comment box.",
  "home_bold_cta": "Vote on X",
  "home_bold_empty": "No poll recorded yet — results land here after the first poll closes.",
  "home_bold_sub": "This week’s blatant-promise vote",
  "home_bold_title": "THE BOLDEST",
  "home_desk_follow": "Follow @memeiphq",
  "home_desk_ledger": "TRANSPARENT LEDGER",
  "home_desk_ledger_cta": "Open the ledger",
  "home_desk_ledger_sub": "$0.00/day · 0 ads · 0 tracking",
  "home_desk_weather_sealed": "MIHQ WEATHER",
  "home_feed_kicker": "THE FEED · 3 LINES",
  "home_feed_more": "Open the Feed",
  "home_part_kicker_sealed": "PARTICIPATE · NO LOGIN · NO COMMENT BOX",
  "home_receipt_all": "All receipts",
  "home_receipt_counter": "{n} tracked · verified public data only · $0.00/day bill",
  "home_receipt_kicker": "PROMISE vs CHAIN · TODAY’S RECEIPT",
  "home_receipt_open": "Open the receipt",
  "home_receipt_updated": "Update",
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
  "l_sub": "Every line item we pay, and the constitution every coin ships with.",
  "l_title": "TRANSPARENT LEDGER",
  "lab_aria": "MIHQ LAB gallery",
  "lab_crumb": "MIHQ LAB",
  "lab_sealed_go": "＋ Open DROP",
  "lab_sealed_sub": "Our 52 stamped memes stay locked until launch.",
  "lab_sealed_tag": "LOCKED · 52 IN VAULT",
  "lab_sealed_title": "MIHQ LAB · SEALED",
  "lang_group": "Language",
  "meter_live": "LIVE · {t}",
  "nav_doors": "Doors",
  "nav_drop": "Drop",
  "nav_feed": "Feed",
  "nav_home": "Home",
  "nav_lab": "Lab",
  "nav_ledger": "Ledger",
  "nav_more": "More",
  "nav_receipts": "Receipts",
  "nav_weather": "Weather",
  "net_label": "MIHQ NETWORK",
  "open_weather": "Open the weather board",
  "primary_nav": "Primary",
  "r_claim_default": "The claim",
  "r_count": "{shown} / {total} cases",
  "r_crumb": "PROMISE vs CHAIN",
  "r_empty": "No results. Try <code>#001</code> · <code>NUKE</code> · <code>RealAlphaWhale</code> · <code>wallet</code>",
  "r_f_all": "ALL",
  "r_f_playbook": "PLAYBOOK",
  "r_f_tracking": "TRACKING",
  "r_f_verified": "VERIFIED",
  "r_filter_label": "Filter by status",
  "r_lesson": "One-line takeaway",
  "r_measured": "Measured — checked {t}",
  "r_orig_show": "Show original headline & summary (EN)",
  "r_recheck": "Re-check:",
  "r_search_label": "Search receipts",
  "r_search_ph": "Search this receipt DB — handle, ticker, number, wallet…",
  "r_src_note": "EN · KR · 中文 · 日本語 — KR, 中文 and 日本語 modes translate the headline, summary, lesson and update line. Original quotes, tickers, numbers and source links stay unchanged.",
  "r_stamp_fact": "FACT",
  "r_stamp_fact_note": "FACT — numbers measured from public sources",
  "r_stamp_joke": "JOKE",
  "r_stamp_opinion": "OPINION",
  "r_sub": "Public promises vs on-chain numbers. Facts, dates and links only — no verdict words, no price predictions, no financial advice.",
  "r_tag": "RECEIPT DB",
  "r_timeline": "Timeline",
  "r_title": "PROMISE vs CHAIN",
  "r_update": "Update",
  "r_wallets": "Wallets named in the post (public addresses)",
  "r_zoom": "Open full card",
  "r_zoom_alt": "PROMISE vs CHAIN receipt card",
  "sc_close": "Close menu, suggestions or dialog",
  "sc_help": "Open this help",
  "sc_lang": "Cycle language EN → KR → 中文 → 日本語",
  "sc_or": "or",
  "sc_search": "Focus search",
  "sc_theme": "Toggle Light / Dark",
  "search_btn": "Search",
  "search_ca_sealed": "The token scanner is sealed until release — it does not scan yet.",
  "search_ca_sealed_sub": "6 COINS LOCKED · DATE TBD",
  "search_empty": "“{q}” — no results. Try $NUKE · #001 · chadscabal · weather, or paste a Solana CA.",
  "search_label": "Search receipts, memes, tips and doors",
  "search_list_label": "Search suggestions",
  "search_ph": "Search receipts, memes, tips, CA…",
  "search_results": "{n} results",
  "shortcuts_btn": "Keyboard shortcuts",
  "shortcuts_note": "Shortcuts pause while you are typing in a field. All controls are also reachable by Tab.",
  "shortcuts_title": "Keyboard shortcuts",
  "side_weather_cap": "new pools clearing $10,000",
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
  "status_doors_sealed": "6 COINS LOCKED · DATE TBD",
  "sum_median": "median FDV",
  "sum_nocalls": "no price calls",
  "sum_pools": "{n} new Solana pools",
  "sum_yday": "yesterday {id}: {grade} ({miss})",
  "tag_case": "CASE",
  "tag_coin": "COIN",
  "tag_feed": "FEED",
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
  "ticker_tpl_coins": "6 COINS LOCKED — Release date: TBD",
  "ticker_tpl_lab_sealed": "MIHQ LAB — 52 memes locked until launch",
  "ticker_tpl_receipt": "PROMISE vs CHAIN #{id} — {tab}",
  "ticker_tpl_weather": "MIHQ WEATHER — $10K+ share {share}% · {grade} {miss}",
  "vault_kicker": "SEALED UNTIL LAUNCH",
  "vault_note": "Our 52 stamped memes stay locked until launch. Drop funny public memes & absurd coin claims in DROP meanwhile!",
  "vault_title": "52 MEMES IN THE VAULT",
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
  "wc3_tag": "Personal cold wallet",
  "why1_d": "Name the credit. MIHQ prints it next to the stamp.",
  "why1_t": "YOUR @HANDLE ON THE CARD",
  "why2_d": "MIHQ checks the numbers for you — you just drop the link.",
  "why2_t": "NO ARGUMENTS",
  "why3_d": "Link + one line. No login. Two taps on mobile.",
  "why3_t": "30 SECONDS"
 },
 "ko": {
  "aa_seal": "에어드랍 없음",
  "aa_text": "에어드랍 없습니다. \"지갑 주소 남겨요\"도 없습니다. 우리 규칙은 총 2% — 1%는 12개월 잠금, 1%는 공개 지갑. 나머지 98%는 시장에 그대로 풀립니다. 나눠 줄 여유 물량 자체가 없습니다.",
  "announce_case": "영수증 #{id} 열었음",
  "announce_lang": "언어: {lang}",
  "announce_theme": "테마: {theme}",
  "b1_line": "하루 <b>{l}</b>개 출시 → <b>{g}</b>개 졸업",
  "b1_title": "pump.fun · 2026-12-21",
  "b2_line": "누적 <b>{l}M</b>개 → <b>{g}</b>개 졸업 · 현재 $100K 이상 <b>{a}</b>개 · $1M 이상 <b>{b}</b>개",
  "b2_title": "누적",
  "b3_line": "$100K 돌파 최고가 도달 · 중앙 최고 <b>${m}</b>",
  "b3_title": "2026년 8월 졸업생",
  "bars_sub": "24h 거래량 구간 · 신규 풀 {n}개",
  "bars_title": "오늘의 분포",
  "basis_sub": "pump.fun · 왜 중요한가",
  "basis_tag": "왜 중요한가",
  "basis_title": "기저율",
  "bill_vs_ai": "AI newsroom",
  "bill_vs_note": "비교: AI newsroom 요금(ainn.tv, 12/30). 우리 청구서: 호스팅 $0 · API $0 · 동기화 $0 · AI $0.",
  "brand_aria": "MEMEIPHQ — MIHQ 허브 홈",
  "brand_sub": "MIHQ 허브 · 타블로이드 데스크 · 짤 & 영수증",
  "breadcrumb": "현재 위치",
  "cat_absurd": "어이없는 주장",
  "cat_clean": "정직한 프로젝트",
  "cat_funny": "웃긴 짤",
  "ci1": "<b>1% Jupiter Lock — 12개월.</b> 발행 즉시 1%를 Jupiter Lock으로 12개월 락업합니다.",
  "ci2": "<b>1% 공개 지갑.</b> 1%는 공개 지갑으로 분리 — 주소를 이 페이지에 공개합니다.",
  "ci3": "<b>98% 시장.</b> 나머지 98%는 시장 유통·바이백 소각에 쓰일 수 있습니다. 락된 1%만 움직일 수 없습니다.",
  "ci4": "<b>계정 하나, 목소리 하나, 코인 여섯.</b> 계정은 @memeiphq 하나. 코인은 공개 일정이 정해지면 하나씩 열립니다.",
  "ci5_sealed": "<b>코인 6종 잠김 · 공개일 미정.</b> 코인 6종은 확정·준비 완료. 이름·티커·캐릭터는 공개 일정이 정해질 때까지 숨겨 둡니다.",
  "ci6": "<b>숫자만, 과장 없음.</b> 가격 예측·수익 보장·“1000x” 0건. 통계와 온체인 숫자만.",
  "ci7": "<b>빗나간 예보를 공개합니다.</b> 어제 예보가 빗나가면 오늘 채점표에 그대로 올립니다.",
  "close": "닫기",
  "coin_announce": "코인 #{n} 잠김 · 공개 일정: 미정.",
  "coin_aria": "코인 #{n} — 잠김. 공개 일정: 미정.",
  "coin_body": "이 코인은 잠겨 있습니다. 이름·티커·캐릭터는 공개 일정이 정해질 때까지 숨겨 둡니다. <b>코인 6종 확정 준비 완료</b> — 공개 일정: 미정.",
  "coin_locked": "잠김",
  "coin_no": "코인 #{n}",
  "coin_release": "공개 일정: 미정",
  "coins_badge": "코인 6종 잠김 · 공개일 미정",
  "coins_kicker": "코인 6종 잠김",
  "coins_status": "코인 6종 확정 준비 완료 · 공개 일정: 미정",
  "cost_ai": "AI 크레딧",
  "cost_ai_d": "이 페이지에는 0 — 정적 HTML/CSS/JS",
  "cost_api": "시장 데이터",
  "cost_api_d": "GeckoTerminal · DexScreener · RugCheck 공개 API (무료, CORS 허용)",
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
  "def_window": "창",
  "doc_desc": "MEMEIPHQ MIHQ 허브 — 짤 타블로이드 데스크, PROMISE vs CHAIN 영수증 DB, 자기 예보를 스스로 채점하는 $0/day 기상청, 도장 찍은 짤 52장, 검수 후 게시하는 소재 제보함. 가격 예측은 없습니다 — 숫자만.",
  "doc_title": "MEMEIPHQ — MIHQ 허브 · 오늘의 영수증, 피드 & 제보함",
  "doors_sheet_title": "도어 & 더보기",
  "drop_aria": "제보함",
  "drop_badge_local": "로컬 초안 · 검수 대기",
  "drop_badge_review": "검수 중",
  "drop_badge_rule": "규칙 위반 반려",
  "drop_badge_stamped": "MIHQ 도장 완료",
  "drop_board_note": "시드 행은 MIHQ 자신의 공개 사건과 하우스 예시입니다 — 지어낸 유저 없음. 실제 제보는 X @memeiphq로 들어옵니다.",
  "drop_board_tag": "시드 · 예시",
  "drop_board_title": "제보 게시판",
  "drop_btn_note": "4칸 · 로그인 0 · 30초",
  "drop_btn_open": "＋ 제보 넣기",
  "drop_cat_all": "전체",
  "drop_cat_label": "카테고리",
  "drop_credit": "크레딧",
  "drop_credit_lab": "MIHQ LAB",
  "drop_credit_rule": "규칙 예시 · MIHQ",
  "drop_credit_seed": "MIHQ 시드 · 공개 게시물",
  "drop_crumb": "DROP",
  "drop_empty_cat": "이 필터에는 아직 행이 없습니다 — 첫 제보를 넣어 보세요.",
  "drop_f_cat": "카테고리",
  "drop_f_copy": "2 · 문구 복사",
  "drop_f_credit": "크레딧 이름 또는 @핸들 (선택)",
  "drop_f_note": "한 줄 설명 (무슨 일이 있었나요?)",
  "drop_f_save": "3 · 내 대기열에 저장 (로컬)",
  "drop_f_url": "원문 링크 (X, 뉴스, 공개 페이지)",
  "drop_f_x": "1 · X에 이 제보 문구로 열기",
  "drop_form_fine": "이 페이지는 정적 페이지라 아무것도 자동 전송하지 않습니다. 제보는 X에 게시하거나 문구를 복사해 보내면 MIHQ에 닿습니다. 저장은 이 기기의 내 대기열에만 카드를 추가하며 공개되지 않습니다.",
  "drop_form_lead": "어이없는 걸 찾았나요? 공개 링크를 붙여넣으세요. MIHQ가 확인한 뒤 제보자 크레딧과 함께 도장을 찍습니다. 로그인·계정 없음.",
  "drop_form_title": "제보 넣기",
  "drop_legal": "공개 링크만 · 개인정보 금지 · 명예훼손 금지 · 게시 전 검수",
  "drop_legal_2": "MIHQ는 사적 개인에 대한 익명 고발을 게시하지 않습니다. 주장은 인용하고, 숫자는 실측하며, 정정에는 날짜를 남깁니다.",
  "drop_link": "원문",
  "drop_local_only": "로컬 전용",
  "drop_my_copy": "문구 복사",
  "drop_my_empty": "아직 저장한 제보가 없습니다. 제보를 넣고 “내 대기열에 저장”을 눌러 보세요.",
  "drop_my_nocredit": "익명",
  "drop_my_note": "이 기기에 저장한 제보입니다. 초안이며, MIHQ가 검수해 게시하기 전에는 공개되지 않습니다.",
  "drop_my_remove": "삭제",
  "drop_my_removed": "내 대기열에서 삭제했습니다.",
  "drop_my_saved": "이 기기의 내 대기열에만 저장했습니다(비공개).",
  "drop_my_share": "X에 게시",
  "drop_my_share_text": "MIHQ 제보 · {cat}\n{note}\n{url}\n— 크레딧: {credit}",
  "drop_my_tag": "이 기기에만 저장 · 비공개",
  "drop_my_title": "내 대기열",
  "drop_open_case": "영수증 #{id}",
  "drop_row_001_d": "공개 약속 vs 7.7시간 시점 온체인 숫자. 영수증 #001로 도장.",
  "drop_row_001_t": "1000배 최소, $10M 목표 → 7.7시간 만에 $1,649",
  "drop_row_002_d": "출시 시간대가 닫힐 때까지 추적. 같은 문구가 최소 5개 계정에 등장.",
  "drop_row_002_t": "팔로워 434,260 · 좋아요 57 · 1000배 “INSIDER LAUNCH”",
  "drop_row_003_d": "공개 스레드의 주장 — 수집·라벨만 한 것이며 법원 판단이 아니다.",
  "drop_row_003_t": "지갑 셋 · 거의 같은 매수 크기 · 80초",
  "drop_row_004_d": "게시하지 않음. 개인정보 0, 익명 즉시 게시 0 — 규칙이 작동함을 보여 주는 행.",
  "drop_row_004_t": "개인 실명을 적은 익명 제보",
  "drop_row_005_d": "하우스 예시: 공개된 시장 장면을 MIHQ LAB이 짤로 만든 도장 카드.",
  "drop_row_005_t": "MIHQ LAB #19 — “한숨. 아직도 인턴이다.”",
  "drop_st_all": "전체",
  "drop_st_review": "검수 중",
  "drop_st_rule": "규칙 위반 반려",
  "drop_st_stamped": "MIHQ 도장 완료",
  "drop_status_label": "상태",
  "drop_step1_d": "공개 링크와 한 줄만 붙여넣으세요. 로그인 0. 이 페이지는 스스로 아무것도 보내지 않습니다 — X 또는 내 로컬 대기열로 갑니다.",
  "drop_step1_t": "01 DROP",
  "drop_step2_d": "MIHQ가 링크를 읽고 공개 데이터로 숫자를 확인한 뒤 FACT · JOKE · OPINION 스탬프를 붙입니다.",
  "drop_step2_t": "02 VERIFY",
  "drop_step3_d": "근거가 서면 영수증 카드·짤·피드 한 줄로 — 알려 준 @핸들 크레딧과 함께 게시합니다.",
  "drop_step3_t": "03 STAMP",
  "drop_sub": "MIHQ 소재 제보 시장: 공개 링크를 가져오면 MIHQ가 검증하고, 도장 찍힌 카드에 제보자 크레딧을 답니다. Drop → Verify → Stamp.",
  "drop_tag": "소재 제보 시장",
  "drop_tape": "제보 구함 · 크레딧 드림",
  "drop_title": "DROP",
  "feed_empty": "아직 피드가 없습니다.",
  "feed_open_case": "영수증 #{id}",
  "feed_rule_1": "흥정 없음. 봇 없음. 숫자만.",
  "feed_rule_2": "원문 게시물을 링크한다. 우리 말만 믿으라고 하지 않는다.",
  "feed_rule_3": "숫자가 틀렸으면 X에서 알려 주세요 — 정정에는 날짜를 남깁니다.",
  "feed_rules_note": "실존 정치인 0명. 개인정보 0건. 단정어 0건.",
  "feed_rules_title": "MIHQ 하우스 룰",
  "feed_src": "출처",
  "feed_sub": "바깥에서 돌아다니는 게시물·스레드에 MIHQ가 한 줄을 붙입니다. 링크만 걸고 이미지는 옮기지 않습니다. FACT = 공개 출처에서 잰 숫자. JOKE = 뉴스가 아닌 우리 농담.",
  "feed_tag": "3줄 · 링크만",
  "feed_title": "THE FEED",
  "follow": "Follow @memeiphq",
  "footer_note": "정적 페이지 · 추적 없음, 계정 없음, 쿠키 없음 — 카운터는 이 브라우저에만 저장됩니다(localStorage). 이 사이트의 어떤 내용도 투자 조언이 아닙니다. 데이터: GeckoTerminal · DexScreener · RugCheck(무료 공개 API) · api.fxtwitter.com · 공개 Solana RPC · congress.gov.",
  "footer_tag": "오늘의 영수증 · 피드 · 제보함 · 코인 6종 잠김",
  "grade_row": "어제 예보 → 오늘 채점",
  "grade_sub": "자체 채점 기록",
  "grade_tag": "빗나간 것도 공개",
  "grade_title": "어제 예보 vs 오늘 실측",
  "hero_receipt_h1": "오늘의 영수증",
  "home_bold_body": "투표는 X 폴링으로 진행합니다. 결과는 주차 · 비율 · 출처와 함께 여기 기록됩니다. 계정도 댓글창도 필요 없습니다.",
  "home_bold_cta": "X에서 투표하기",
  "home_bold_empty": "아직 기록된 투표 없음 — 첫 투표가 끝나면 결과가 여기 올라옵니다.",
  "home_bold_sub": "이번 주 가장 뻔뻔한 공약 투표",
  "home_bold_title": "THE BOLDEST",
  "home_desk_follow": "Follow @memeiphq",
  "home_desk_ledger": "투명 원장",
  "home_desk_ledger_cta": "원장 열기",
  "home_desk_ledger_sub": "하루 $0.00 · 광고 0 · 추적 0",
  "home_desk_weather_sealed": "MIHQ WEATHER",
  "home_feed_kicker": "THE FEED · 3줄",
  "home_feed_more": "피드 전체 보기",
  "home_part_kicker_sealed": "참여 · 로그인 0 · 댓글창 0",
  "home_receipt_all": "영수증 전체",
  "home_receipt_counter": "추적 {n}건 · 확인된 공개 데이터만 · 하루 청구서 $0.00",
  "home_receipt_kicker": "PROMISE vs CHAIN · 오늘의 영수증",
  "home_receipt_open": "영수증 열기",
  "home_receipt_updated": "업데이트",
  "l_bill_cap": "오늘의 운영비",
  "l_bill_meta": "브랜드 통합(2026-12-22) 이후 <b>{d}</b>일 · 누적 지출 <b>$0.00</b>",
  "l_bill_sub": "실시간 청구서",
  "l_bill_tag": "$0.00 / day",
  "l_bill_title": "오늘의 청구서",
  "l_const_sub": "모든 코인, 매번",
  "l_const_tag": "고정 규칙",
  "l_const_title": "1% + 1% 헌법",
  "l_cost_sub": "월 기준",
  "l_cost_tag": "합계 $0.00 / 월",
  "l_cost_title": "운영비 원장",
  "l_crumb": "TRANSPARENT LEDGER",
  "l_fineprint": "광고 0개, 제휴 링크 0개, 추적 스크립트 0개. 모든 숫자는 공개 API와 공개 게시물에서만 옵니다.",
  "l_sub": "우리가 내는 모든 비용 항목과, 모든 코인이 따르는 헌법.",
  "l_title": "TRANSPARENT LEDGER",
  "lab_aria": "MIHQ LAB 갤러리",
  "lab_crumb": "MIHQ LAB",
  "lab_sealed_go": "＋ DROP 열기",
  "lab_sealed_sub": "도장 찍은 짤 52장은 발행 전까지 잠겨 있습니다.",
  "lab_sealed_tag": "봉인 · 금고에 52장",
  "lab_sealed_title": "MIHQ LAB · 봉인",
  "lang_group": "언어",
  "meter_live": "라이브 · {t}",
  "nav_doors": "도어",
  "nav_drop": "제보",
  "nav_feed": "피드",
  "nav_home": "홈",
  "nav_lab": "짤방",
  "nav_ledger": "원장",
  "nav_more": "더보기",
  "nav_receipts": "영수증",
  "nav_weather": "날씨",
  "net_label": "MIHQ 네트워크",
  "open_weather": "날씨 보드 열기",
  "primary_nav": "주요 메뉴",
  "r_claim_default": "주장",
  "r_count": "{shown} / {total}건",
  "r_crumb": "PROMISE vs CHAIN",
  "r_empty": "검색 결과가 없습니다. 예: <code>#001</code> · <code>NUKE</code> · <code>RealAlphaWhale</code> · <code>wallet</code>",
  "r_f_all": "전체",
  "r_f_playbook": "플레이북",
  "r_f_tracking": "추적 중",
  "r_f_verified": "검증됨",
  "r_filter_label": "상태 필터",
  "r_lesson": "한 줄 교훈",
  "r_measured": "실측 — 확인 {t}",
  "r_orig_show": "영문 원문 제목·요약 보기",
  "r_recheck": "재확인:",
  "r_search_label": "영수증 검색",
  "r_search_ph": "이 영수증 DB 안에서 검색 — 핸들, 티커, 숫자, 지갑…",
  "r_src_note": "KR · 中文 · 日本語 모드에서는 제목·요약·교훈·업데이트만 번역하며, 원문 인용·티커·수치·출처 링크는 변형 없이 그대로 둡니다.",
  "r_stamp_fact": "사실",
  "r_stamp_fact_note": "FACT — 공개 출처에서 실측한 숫자",
  "r_stamp_joke": "농담",
  "r_stamp_opinion": "의견",
  "r_sub": "공개 약속 vs 온체인 숫자. 사실·날짜·링크만 — 판단 문구, 가격 예측, 투자 조언 없음.",
  "r_tag": "RECEIPT DB",
  "r_timeline": "타임라인",
  "r_title": "PROMISE vs CHAIN",
  "r_update": "업데이트",
  "r_wallets": "게시물에 나온 지갑 (공개 주소)",
  "r_zoom": "카드 크게 보기",
  "r_zoom_alt": "PROMISE vs CHAIN 영수증 카드",
  "sc_close": "메뉴 · 검색 제안 · 대화상자 닫기",
  "sc_help": "이 도움말 열기",
  "sc_lang": "언어 순환 EN → KR → 中文 → 日本語",
  "sc_or": "또는",
  "sc_search": "검색창으로 이동",
  "sc_theme": "라이트 / 다크 전환",
  "search_btn": "검색",
  "search_ca_sealed": "토큰 스캐너는 공개 전까지 봉인 — 아직 스캔하지 않습니다.",
  "search_ca_sealed_sub": "코인 6종 잠김 · 공개일 미정",
  "search_empty": "“{q}” — 결과 없음. 예: $NUKE · #001 · chadscabal · weather, 또는 Solana CA 붙여넣기.",
  "search_label": "영수증, 짤, 제보, 도어 검색",
  "search_list_label": "검색 제안",
  "search_ph": "영수증 · 짤 · 제보 · CA 검색",
  "search_results": "결과 {n}개",
  "shortcuts_btn": "키보드 단축키",
  "shortcuts_note": "입력칸에 글자를 치는 동안에는 단축키가 멈춥니다. 모든 조작은 Tab으로도 가능합니다.",
  "shortcuts_title": "키보드 단축키",
  "side_weather_cap": "신규 풀 중 $10,000 이상 거래",
  "skip": "본문으로 건너뛰기",
  "snap_live": "live",
  "snap_script": "script",
  "snap_seed": "seed",
  "snap_sub": "weather_history.json",
  "snap_title": "스냅샷 기록",
  "st_100": "$100+ 비율",
  "st_10k": "$10K+ 비율",
  "st_1k": "$1K+ 비율",
  "st_fdv": "FDV 중앙값",
  "st_fdv_sub": "fdv_usd · 중앙값",
  "st_playbook": "플레이북",
  "st_rate": "생성 속도",
  "st_rate_sub": "분당 풀 · ≈ {k}K/일",
  "st_sample": "신규 풀 샘플",
  "st_sample_sub": "{n}개 풀 · {s}초 창",
  "st_share_sub": "{n}개 중 {b}개",
  "st_surv": "1h 생존율",
  "st_surv_sub": "1시간 뒤에도 거래 중인 비율",
  "st_surv_wait": "스냅샷 2회부터 계산",
  "st_tracking": "추적 중",
  "st_verified": "검증됨",
  "st_vol": "거래량 중앙값",
  "st_vol_sub": "24h 거래량 · 중앙값",
  "status_doors_sealed": "코인 6종 잠김 · 공개일 미정",
  "sum_median": "FDV 중앙값",
  "sum_nocalls": "가격 예측 없음",
  "sum_pools": "솔라나 신규 풀 {n}개",
  "sum_yday": "어제 {id}: {grade} ({miss})",
  "tag_case": "영수증",
  "tag_coin": "코인",
  "tag_feed": "피드",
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
  "th_pools": "Pools",
  "th_src": "출처",
  "th_time": "시각 (KST)",
  "th_vol": "Vol",
  "th_window": "창",
  "theme_dark": "다크",
  "theme_group": "테마",
  "theme_light": "라이트",
  "ticker_label": "MIHQ 속보 띠",
  "ticker_pause": "속보 띠 정지",
  "ticker_tpl_coins": "코인 6종 잠김 — 공개 일정: 미정",
  "ticker_tpl_lab_sealed": "MIHQ LAB — 짤 52장 발행 전까지 봉인",
  "ticker_tpl_receipt": "PROMISE vs CHAIN #{id} — {tab}",
  "ticker_tpl_weather": "MIHQ WEATHER — $10K+ 비율 {share}% · {grade} {miss}",
  "vault_kicker": "발행 전까지 봉인",
  "vault_note": "도장 찍은 짤 52장은 발행 전까지 잠겨 있습니다. 그동안 DROP에 웃긴 공개 밈과 어이없는 코인 주장을 제보해 주세요!",
  "vault_title": "금고에 52장",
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
  "wc3_tag": "개인 콜드월렛",
  "why1_d": "크레딧을 적으면 MIHQ가 도장 옆에 이름을 박아 줍니다.",
  "why1_t": "카드에 내 @핸들",
  "why2_d": "숫자 확인은 MIHQ가 합니다 — 링크만 던지세요.",
  "why2_t": "말다툼 없음",
  "why3_d": "링크 + 한 줄. 로그인 0. 모바일 두 번 탭.",
  "why3_t": "30초"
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
  "bars_sub": "24h 成交额区间 · {n} 个新池",
  "bars_title": "今日分布",
  "basis_sub": "pump.fun · 为什么重要",
  "basis_tag": "为什么重要",
  "basis_title": "基准率",
  "bill_vs_ai": "AI newsroom",
  "bill_vs_note": "对比 AI newsroom 定价（ainn.tv, 12/30）。我们的账单：托管 $0 · API $0 · 同步 $0 · AI $0。",
  "brand_aria": "MEMEIPHQ — MIHQ HUB 首页",
  "brand_sub": "MIHQ HUB · 小报编辑部 · 梗图与收据",
  "breadcrumb": "当前位置",
  "cat_absurd": "离谱说法",
  "cat_clean": "干净项目",
  "cat_funny": "搞笑梗图",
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
  "coin_body": "这枚币已锁定。名称、代码和角色在发布日期确定前保持隐藏。 <b>6枚币种已就绪并锁定</b> — 发布日期：待定。",
  "coin_locked": "已锁定",
  "coin_no": "币种 #{n}",
  "coin_release": "发布日期：待定",
  "coins_badge": "6枚币种已锁定 · 发布日期待定",
  "coins_kicker": "6枚币种已锁定",
  "coins_status": "6枚币种已就绪并锁定 · 发布日期：待定",
  "cost_ai": "AI 额度",
  "cost_ai_d": "本页为 0 — 纯静态 HTML/CSS/JS",
  "cost_api": "行情数据",
  "cost_api_d": "GeckoTerminal · DexScreener · RugCheck 公开 API（免费，支持 CORS）",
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
  "def_window": "窗口",
  "doc_desc": "MEMEIPHQ · MIHQ HUB — 梗图小报编辑部、PROMISE vs CHAIN 收据数据库、给自己预测打分的 $0/天 气象站、52 张盖章梗图，以及先核实再发布的素材投递箱。不做价格预测——只给数字。",
  "doc_title": "MEMEIPHQ — MIHQ HUB · 今日收据、动态与投递箱",
  "doors_sheet_title": "门与更多",
  "drop_aria": "投递箱",
  "drop_badge_local": "本地草稿 · 待审核",
  "drop_badge_review": "审核中",
  "drop_badge_rule": "违规退回",
  "drop_badge_stamped": "MIHQ 已盖章",
  "drop_board_note": "种子行都是 MIHQ 自己的公开案例和站内示例 — 没有编造的用户。真实投递通过 X @memeiphq 进来。",
  "drop_board_tag": "种子 · 示例",
  "drop_board_title": "投递看板",
  "drop_btn_note": "4 栏 · 登录 0 · 30 秒",
  "drop_btn_open": "＋ 投递素材",
  "drop_cat_all": "全部",
  "drop_cat_label": "分类",
  "drop_credit": "署名",
  "drop_credit_lab": "MIHQ LAB",
  "drop_credit_rule": "规则示例 · MIHQ",
  "drop_credit_seed": "MIHQ 种子 · 公开帖子",
  "drop_crumb": "DROP",
  "drop_empty_cat": "这个筛选下还没有内容 — 来投第一条素材。",
  "drop_f_cat": "分类",
  "drop_f_copy": "2 · 复制文案",
  "drop_f_credit": "署名或 @账号（可选）",
  "drop_f_note": "一句话说明（发生了什么？）",
  "drop_f_save": "3 · 保存到我的队列（本地）",
  "drop_f_url": "原文链接（X、新闻、公开页面）",
  "drop_f_x": "1 · 带上这条素材打开 X",
  "drop_form_fine": "这是静态页面，不会自动发送任何东西。把素材发到 X 或复制文案发出去，MIHQ 才能收到。保存只会在本设备的我的队列里加一张卡，不会公开。",
  "drop_form_lead": "看到离谱的东西？粘贴公开链接。MIHQ 核实后，会带上你的署名盖章。不用登录，不用账号。",
  "drop_form_title": "投递素材",
  "drop_legal": "只收公开链接 · 禁止个人资料 · 禁止诽谤 · 发布前审核",
  "drop_legal_2": "MIHQ 绝不发布针对私人个人的匿名指控。说法会引用，数字会实测，更正一定带日期。",
  "drop_link": "原文",
  "drop_local_only": "仅本地",
  "drop_my_copy": "复制文案",
  "drop_my_empty": "还没有保存。投递一条，然后按“保存到我的队列”。",
  "drop_my_nocredit": "匿名",
  "drop_my_note": "保存在本设备上的投递。它们只是草稿 — 在 MIHQ 审核并发布之前都不公开。",
  "drop_my_remove": "删除",
  "drop_my_removed": "已从我的队列删除。",
  "drop_my_saved": "只保存到本设备的我的队列（不公开）。",
  "drop_my_share": "发到 X",
  "drop_my_share_text": "MIHQ 投递 · {cat}\n{note}\n{url}\n— 署名：{credit}",
  "drop_my_tag": "只存本机 · 不公开",
  "drop_my_title": "我的队列",
  "drop_open_case": "收据 #{id}",
  "drop_row_001_d": "公开承诺 vs 7.7 小时后的链上数字。已盖章为收据 #001。",
  "drop_row_001_t": "最低 1000 倍，$10M 目标 → 7.7 小时只剩 $1,649",
  "drop_row_002_d": "追踪到发行窗口关闭。同样的模板至少出现在五个账号上。",
  "drop_row_002_t": "粉丝 434,260 · 点赞 57 · 1000 倍“INSIDER LAUNCH”",
  "drop_row_003_d": "公开长帖里的说法 — 只做收集和标注，不是法院认定。",
  "drop_row_003_t": "三个钱包 · 几乎相同的买入规模 · 80 秒",
  "drop_row_004_d": "不发布。零个人资料，零匿名即时发布 — 永远如此。这一行展示了规则如何生效。",
  "drop_row_004_t": "点名私人实名的匿名投递",
  "drop_row_005_d": "站内示例：MIHQ LAB 用一个公开市场瞬间做的盖章梗图。",
  "drop_row_005_t": "MIHQ LAB #19 — “叹气。还是实习生。”",
  "drop_st_all": "全部",
  "drop_st_review": "审核中",
  "drop_st_rule": "违规退回",
  "drop_st_stamped": "MIHQ 已盖章",
  "drop_status_label": "状态",
  "drop_step1_d": "粘贴公开链接和一句话。不用登录。本页自己不会发送任何东西 — 你的素材会发到 X 或存进本地队列。",
  "drop_step1_t": "01 DROP",
  "drop_step2_d": "MIHQ 打开链接，用公开数据核对数字，然后给卡片打上 FACT、JOKE 或 OPINION 戳。",
  "drop_step2_t": "02 VERIFY",
  "drop_step3_d": "站得住脚的话：一张收据卡、一张梗图或一条动态 — 并署上你给的 @账号。",
  "drop_step3_t": "03 STAMP",
  "drop_sub": "MIHQ 素材投递市场：带来一条公开链接，MIHQ 核实后，盖章卡片上会写上你的署名。Drop → Verify → Stamp。",
  "drop_tag": "素材投递市场",
  "drop_tape": "征素材 · 给署名",
  "drop_title": "DROP",
  "feed_empty": "还没有动态。",
  "feed_open_case": "收据 #{id}",
  "feed_rule_1": "不喊单。没有机器人。只看数字。",
  "feed_rule_2": "给原帖链接。不用只听我们说的。",
  "feed_rule_3": "数字有错就在 X 上告诉我们 — 更正一定带上日期。",
  "feed_rules_note": "没有现实政治人物。没有个人资料。没有定性词。",
  "feed_rules_title": "MIHQ 版规",
  "feed_src": "来源",
  "feed_sub": "外面流传的帖子和长帖，MIHQ 给一句点评。只放链接 — 不搬运图片。FACT = 从公开来源测得的数字。JOKE = 不是新闻，是我们自己的玩笑。",
  "feed_tag": "3 条 · 只有链接",
  "feed_title": "THE FEED",
  "follow": "关注 @memeiphq",
  "footer_note": "静态页面 · 无追踪、无账号、无 Cookie — 计数器只保存在本浏览器（localStorage）。本页任何内容都不是投资建议。数据：GeckoTerminal · DexScreener · RugCheck（免费公开 API）· api.fxtwitter.com · 公开 Solana RPC · congress.gov。",
  "footer_tag": "今日收据 · 动态 · 投递箱 · 六枚币种已锁定",
  "grade_row": "昨日预测 → 今日打分",
  "grade_sub": "自评分记录",
  "grade_tag": "偏差照登",
  "grade_title": "昨日预测 vs 今日实测",
  "hero_receipt_h1": "今日收据",
  "home_bold_body": "投票在 X 投票帖进行。结果会带上周次 · 占比 · 来源登在这里。不用账号，没有评论区。",
  "home_bold_cta": "在 X 投票",
  "home_bold_empty": "还没有投票记录 — 第一轮投票结束后结果会登在这里。",
  "home_bold_sub": "本周最不要脸的承诺投票",
  "home_bold_title": "THE BOLDEST",
  "home_desk_follow": "关注 @memeiphq",
  "home_desk_ledger": "透明账本",
  "home_desk_ledger_cta": "打开账本",
  "home_desk_ledger_sub": "$0.00/天 · 0 广告 · 0 追踪",
  "home_desk_weather_sealed": "MIHQ WEATHER",
  "home_feed_kicker": "THE FEED · 3 条",
  "home_feed_more": "打开动态",
  "home_part_kicker_sealed": "参与 · 不用登录 · 没有评论区",
  "home_receipt_all": "全部收据",
  "home_receipt_counter": "追踪 {n} 条 · 只用已核实的公开数据 · 每天账单 $0.00",
  "home_receipt_kicker": "PROMISE vs CHAIN · 今日收据",
  "home_receipt_open": "打开收据",
  "home_receipt_updated": "更新",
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
  "l_crumb": "TRANSPARENT LEDGER",
  "l_fineprint": "0 个广告、0 个推广链接、0 个追踪脚本。所有数字都来自公开 API 与公开帖子。",
  "l_sub": "我们支付的每一笔费用，以及每枚币都遵守的宪法。",
  "l_title": "透明账本",
  "lab_aria": "MIHQ LAB 画廊",
  "lab_crumb": "MIHQ LAB",
  "lab_sealed_go": "＋ 打开 DROP",
  "lab_sealed_sub": "我们盖了章的 52 张梗图将在发行前保持锁定。",
  "lab_sealed_tag": "已锁定 · 金库中 52 张",
  "lab_sealed_title": "MIHQ LAB · 封存",
  "lang_group": "语言",
  "meter_live": "实时 · {t}",
  "nav_doors": "门",
  "nav_drop": "投递",
  "nav_feed": "动态",
  "nav_home": "首页",
  "nav_lab": "梗图库",
  "nav_ledger": "账本",
  "nav_more": "更多",
  "nav_receipts": "收据",
  "nav_weather": "天气",
  "net_label": "MIHQ 网络",
  "open_weather": "打开天气看板",
  "primary_nav": "主导航",
  "r_claim_default": "主张",
  "r_count": "{shown} / {total} 条",
  "r_crumb": "PROMISE vs CHAIN",
  "r_empty": "没有结果。试试 <code>#001</code> · <code>NUKE</code> · <code>RealAlphaWhale</code> · <code>wallet</code>",
  "r_f_all": "全部",
  "r_f_playbook": "玩法记录",
  "r_f_tracking": "追踪中",
  "r_f_verified": "已核实",
  "r_filter_label": "按状态筛选",
  "r_lesson": "一句教训",
  "r_measured": "实测 — 核对 {t}",
  "r_orig_show": "查看英文原标题与摘要",
  "r_recheck": "复查：",
  "r_search_label": "搜索收据",
  "r_search_ph": "在这份收据 DB 中搜索 — 账号、代币、数字、钱包…",
  "r_src_note": "KR · 中文 · 日本語 模式会翻译标题、摘要、教训与更新行；原文引用、代币代码、数字与来源链接保持不变。",
  "r_stamp_fact": "事实",
  "r_stamp_fact_note": "事实 — 从公开来源实测的数字",
  "r_stamp_joke": "玩笑",
  "r_stamp_opinion": "观点",
  "r_sub": "公开承诺 vs 链上数字。只有事实、日期和链接 — 不用定性词、不做价格预测、不是投资建议。",
  "r_tag": "RECEIPT DB",
  "r_timeline": "时间线",
  "r_title": "PROMISE vs CHAIN",
  "r_update": "更新",
  "r_wallets": "帖子里点名的钱包（公开地址）",
  "r_zoom": "查看大图卡",
  "r_zoom_alt": "PROMISE vs CHAIN 收据卡",
  "sc_close": "关闭菜单、搜索建议或对话框",
  "sc_help": "打开本帮助",
  "sc_lang": "切换语言 EN → KR → 中文 → 日本語",
  "sc_or": "或",
  "sc_search": "聚焦搜索框",
  "sc_theme": "切换 浅色 / 深色",
  "search_btn": "搜索",
  "search_ca_sealed": "代币扫描器在发行前封存 — 暂不扫描。",
  "search_ca_sealed_sub": "6枚币种已锁定 · 发布日期待定",
  "search_empty": "“{q}” — 没有结果。试试 $NUKE · #001 · chadscabal · weather，或粘贴 Solana CA。",
  "search_label": "搜索收据、梗图、投递素材与门",
  "search_list_label": "搜索建议",
  "search_ph": "搜索收据 · 梗图 · CA…",
  "search_results": "{n} 条结果",
  "shortcuts_btn": "键盘快捷键",
  "shortcuts_note": "在输入框中打字时快捷键会暂停。所有控件也都可以用 Tab 到达。",
  "shortcuts_title": "键盘快捷键",
  "side_weather_cap": "24h 成交额超过 $10,000 的新池",
  "skip": "跳到正文",
  "snap_live": "live",
  "snap_script": "script",
  "snap_seed": "seed",
  "snap_sub": "weather_history.json",
  "snap_title": "快照记录",
  "st_100": "$100+ 占比",
  "st_10k": "$10K+ 占比",
  "st_1k": "$1K+ 占比",
  "st_fdv": "FDV 中位数",
  "st_fdv_sub": "fdv_usd · 中位数",
  "st_playbook": "玩法记录",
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
  "status_doors_sealed": "6枚币种已锁定 · 发布日期待定",
  "sum_median": "FDV 中位数",
  "sum_nocalls": "不做价格预测",
  "sum_pools": "Solana 新池 {n} 个",
  "sum_yday": "昨日 {id}: {grade} ({miss})",
  "tag_case": "案例",
  "tag_coin": "币种",
  "tag_feed": "动态",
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
  "th_pools": "Pools",
  "th_src": "来源",
  "th_time": "时间 (KST)",
  "th_vol": "Vol",
  "th_window": "窗口",
  "theme_dark": "深色",
  "theme_group": "主题",
  "theme_light": "浅色",
  "ticker_label": "MIHQ 快讯条",
  "ticker_pause": "暂停快讯条",
  "ticker_tpl_coins": "6枚币种已锁定 — 发布日期：待定",
  "ticker_tpl_lab_sealed": "MIHQ LAB — 52 张梗图发行前封存",
  "ticker_tpl_receipt": "PROMISE vs CHAIN #{id} — {tab}",
  "ticker_tpl_weather": "MIHQ WEATHER — $10K+ 占比 {share}% · {grade} {miss}",
  "vault_kicker": "发行前封存",
  "vault_note": "我们盖了章的 52 张梗图将在发行前保持锁定。这段时间欢迎到 DROP 投递好笑的公开梗图和离谱的币圈说法！",
  "vault_title": "金库中封存 52 张",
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
  "wc3_tag": "个人冷钱包",
  "why1_d": "写上署名，MIHQ 会把它印在印章旁边。",
  "why1_t": "卡片上写你的 @账号",
  "why2_d": "数字由 MIHQ 帮你核对 — 你只管丢链接。",
  "why2_t": "不用争论",
  "why3_d": "链接 + 一句话。不用登录。手机上点两下。",
  "why3_t": "30 秒"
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
  "bars_sub": "24h出来高バケット · 新規プール{n}件",
  "bars_title": "今日の分布",
  "basis_sub": "pump.fun · なぜ重要か",
  "basis_tag": "なぜ重要か",
  "basis_title": "基準率",
  "bill_vs_ai": "AI newsroom",
  "bill_vs_note": "比較：AI newsroom 料金（ainn.tv, 12/30）。私たちの請求書：ホスティング $0 · API $0 · 同期 $0 · AI $0。",
  "brand_aria": "MEMEIPHQ — MIHQ HUB ホーム",
  "brand_sub": "MIHQ HUB · タブロイド編集部 · ミーム＆領収書",
  "breadcrumb": "現在地",
  "cat_absurd": "とんでも主張",
  "cat_clean": "誠実なプロジェクト",
  "cat_funny": "面白ミーム",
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
  "coin_body": "このコインはロックされています。名前・ティッカー・キャラクターは公開日が決まるまで非公開です。 <b>6コイン確定・準備完了</b> — 公開日：未定。",
  "coin_locked": "ロック中",
  "coin_no": "コイン #{n}",
  "coin_release": "公開日：未定",
  "coins_badge": "6コイン ロック中 · 公開日未定",
  "coins_kicker": "6コイン ロック中",
  "coins_status": "6コイン確定・準備完了 · 公開日：未定",
  "cost_ai": "AI クレジット",
  "cost_ai_d": "このページは 0 — 静的 HTML/CSS/JS",
  "cost_api": "市場データ",
  "cost_api_d": "GeckoTerminal · DexScreener · RugCheck 公開API（無料、CORS対応）",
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
  "def_buckets": "バケット",
  "def_forecast": "予報",
  "def_median": "FDV中央値",
  "def_miss": "ズレ",
  "def_permin": "プール/分",
  "def_sample": "サンプル",
  "def_seed": "シード",
  "def_sources": "出典（無料）",
  "def_sub": "数字の作り方",
  "def_title": "定義",
  "def_window": "窓",
  "doc_desc": "MEMEIPHQ · MIHQ HUB — ミームのタブロイド編集部、PROMISE vs CHAIN 領収書DB、自分の予報を自分で採点する $0/日の気象観測所、スタンプ入りミーム52枚、そして公開前に検証するネタ投入BOX。価格予測はありません — 数字だけ。",
  "doc_title": "MEMEIPHQ — MIHQ HUB · 今日の領収書、フィード、ドロップボックス",
  "doors_sheet_title": "ドアとその他",
  "drop_aria": "ドロップボックス",
  "drop_badge_local": "ローカル下書き · 審査待ち",
  "drop_badge_review": "審査中",
  "drop_badge_rule": "ルール違反で却下",
  "drop_badge_stamped": "MIHQ スタンプ済み",
  "drop_board_note": "シード行は MIHQ 自身の公開事例とハウス例です — でっち上げのユーザーはいません。実際の投稿は X @memeiphq に届きます。",
  "drop_board_tag": "シード · 例",
  "drop_board_title": "ネタ掲示板",
  "drop_btn_note": "4項目 · ログイン0 · 30秒",
  "drop_btn_open": "＋ ネタを送る",
  "drop_cat_all": "すべて",
  "drop_cat_label": "カテゴリ",
  "drop_credit": "クレジット",
  "drop_credit_lab": "MIHQ LAB",
  "drop_credit_rule": "ルール例 · MIHQ",
  "drop_credit_seed": "MIHQ シード · 公開投稿",
  "drop_crumb": "DROP",
  "drop_empty_cat": "このフィルターにはまだ何もありません — 最初のネタを送ってみてください。",
  "drop_f_cat": "カテゴリ",
  "drop_f_copy": "2 · 文面をコピー",
  "drop_f_credit": "クレジット名または @ハンドル（任意）",
  "drop_f_note": "一行の説明（何が起きましたか？）",
  "drop_f_save": "3 · マイキューに保存（ローカル）",
  "drop_f_url": "原文リンク（X、ニュース、公開ページ）",
  "drop_f_x": "1 · このネタで X を開く",
  "drop_form_fine": "このページは静的ページなので、何も自動では送信されません。X に投稿するか文面をコピーして送ると MIHQ に届きます。保存はこの端末のマイキューにカードを追加するだけで、公開されません。",
  "drop_form_lead": "とんでもないものを見つけましたか？公開リンクを貼ってください。MIHQ が確認し、投稿者のクレジット付きでスタンプを押します。ログイン・アカウント不要。",
  "drop_form_title": "ネタを送る",
  "drop_legal": "公開リンクのみ · 個人情報禁止 · 名誉毀損禁止 · 公開前に審査",
  "drop_legal_2": "MIHQ は私人に対する匿名の告発を公開しません。主張は引用し、数字は実測し、訂正には日付を残します。",
  "drop_link": "原文",
  "drop_local_only": "ローカルのみ",
  "drop_my_copy": "文面をコピー",
  "drop_my_empty": "まだ保存なし。ネタを送って「マイキューに保存」を押してください。",
  "drop_my_nocredit": "匿名",
  "drop_my_note": "この端末に保存したネタです。下書きであり、MIHQ が審査して公開するまでは公開されません。",
  "drop_my_remove": "削除",
  "drop_my_removed": "マイキューから削除しました。",
  "drop_my_saved": "この端末のマイキューにだけ保存しました（非公開）。",
  "drop_my_share": "Xに投稿",
  "drop_my_share_text": "MIHQネタ · {cat}\n{note}\n{url}\n— クレジット：{credit}",
  "drop_my_tag": "この端末にのみ保存 · 非公開",
  "drop_my_title": "マイキュー",
  "drop_open_case": "領収書 #{id}",
  "drop_row_001_d": "公開された約束 vs 7.7時間時点のオンチェーン数字。領収書 #001 としてスタンプ済み。",
  "drop_row_001_t": "最低1000倍、$10M目標 → 7.7時間で $1,649",
  "drop_row_002_d": "ローンチ時間帯が閉じるまで追跡。同じテンプレートが少なくとも5アカウントに出現。",
  "drop_row_002_t": "フォロワー434,260 · いいね57 · 1000倍「INSIDER LAUNCH」",
  "drop_row_003_d": "公開スレッドの主張 — 収集とラベル付けのみで、裁判所の判断ではありません。",
  "drop_row_003_t": "ウォレット3つ · ほぼ同じ購入サイズ · 80秒",
  "drop_row_004_d": "公開しません。個人情報0、匿名の即時公開0 — いかなる時も。ルールが機能していることを示す行です。",
  "drop_row_004_t": "個人の実名を書いた匿名ネタ",
  "drop_row_005_d": "ハウス例：公開された市場の一场面を MIHQ LAB がミームにしたスタンプカード。",
  "drop_row_005_t": "MIHQ LAB #19 — 「ため息。相変わらずインターン。」",
  "drop_st_all": "すべて",
  "drop_st_review": "審査中",
  "drop_st_rule": "ルール違反で却下",
  "drop_st_stamped": "MIHQ スタンプ済み",
  "drop_status_label": "状態",
  "drop_step1_d": "公開リンクと一行を貼り付けるだけ。ログイン0。このページは自分では何も送信しません — X またはローカルキューに送られます。",
  "drop_step1_t": "01 DROP",
  "drop_step2_d": "MIHQ がリンクを読み、公開データで数字を確認し、FACT・JOKE・OPINION のスタンプを付けます。",
  "drop_step2_t": "02 VERIFY",
  "drop_step3_d": "根拠が立てば：領収書カード、ミーム、フィードの一行として — 教えてもらった @ハンドルのクレジット付きで。",
  "drop_step3_t": "03 STAMP",
  "drop_sub": "MIHQ ネタ投稿マーケット：公開リンクを持ってくると MIHQ が検証し、スタンプ入りカードに投稿者のクレジットを載せます。Drop → Verify → Stamp。",
  "drop_tag": "ネタ投稿マーケット",
  "drop_tape": "ネタ募集中 · クレジット進呈",
  "drop_title": "DROP",
  "feed_empty": "まだフィードがありません。",
  "feed_open_case": "領収書 #{id}",
  "feed_rule_1": "煽りなし。ボットなし。数字だけ。",
  "feed_rule_2": "元の投稿にリンクする。私たちの言葉だけを信じる必要はありません。",
  "feed_rule_3": "数字が違っていたら X で教えてください — 訂正には日付を残します。",
  "feed_rules_note": "実在の政治家0人。個人情報0件。断定的な言葉0件。",
  "feed_rules_title": "MIHQ ハウスルール",
  "feed_src": "出典",
  "feed_sub": "世の中の投稿・スレッドに MIHQ が一行を添えます。リンクだけ — 画像は転載しません。FACT = 公開出典から測った数字。JOKE = ニュースではなく私たちの冗談。",
  "feed_tag": "3行 · リンクのみ",
  "feed_title": "THE FEED",
  "follow": "@memeiphq をフォロー",
  "footer_note": "静的ページ · 追跡なし、アカウントなし、Cookieなし — カウンターはこのブラウザにだけ保存されます（localStorage）。このサイトの内容はどれも投資助言ではありません。データ：GeckoTerminal · DexScreener · RugCheck（無料公開API）· api.fxtwitter.com · 公開 Solana RPC · congress.gov。",
  "footer_tag": "今日の領収書 · フィード · ドロップボックス · 6コイン ロック中",
  "grade_row": "昨日の予報 → 今日の採点",
  "grade_sub": "自己採点ログ",
  "grade_tag": "外れも公開",
  "grade_title": "昨日の予報 vs 今日の実測",
  "hero_receipt_h1": "今日の領収書",
  "home_bold_body": "投票は X のポールで行います。結果は週 · 比率 · 出典つきでここに載ります。アカウントもコメント欄も不要です。",
  "home_bold_cta": "Xで投票する",
  "home_bold_empty": "まだ記録された投票なし — 最初の投票が終わると結果がここに載ります。",
  "home_bold_sub": "今週いちばん図々しい約束の投票",
  "home_bold_title": "THE BOLDEST",
  "home_desk_follow": "@memeiphq をフォロー",
  "home_desk_ledger": "透明台帳",
  "home_desk_ledger_cta": "台帳を開く",
  "home_desk_ledger_sub": "$0.00/日 · 広告0 · 追跡0",
  "home_desk_weather_sealed": "MIHQ WEATHER",
  "home_feed_kicker": "THE FEED · 3行",
  "home_feed_more": "フィードを開く",
  "home_part_kicker_sealed": "参加 · ログイン0 · コメント欄0",
  "home_receipt_all": "すべての領収書",
  "home_receipt_counter": "追跡 {n}件 · 確認済み公開データのみ · 1日の請求書 $0.00",
  "home_receipt_kicker": "PROMISE vs CHAIN · 今日の領収書",
  "home_receipt_open": "領収書を開く",
  "home_receipt_updated": "更新",
  "l_bill_cap": "今日の運営費",
  "l_bill_meta": "ブランド統合（2026-12-22）から <b>{d}</b>日 · 累計支出 <b>$0.00</b>",
  "l_bill_sub": "リアルタイム請求書",
  "l_bill_tag": "$0.00 / 日",
  "l_bill_title": "今日の請求書",
  "l_const_sub": "すべてのコイン、毎回",
  "l_const_tag": "固定ルール",
  "l_const_title": "1% + 1% 憲法",
  "l_cost_sub": "月あたり",
  "l_cost_tag": "合計 $0.00 / 月",
  "l_cost_title": "運営費台帳",
  "l_crumb": "TRANSPARENT LEDGER",
  "l_fineprint": "広告0、アフィリエイト0、追跡スクリプト0。すべての数字は公開APIと公開投稿だけから来ています。",
  "l_sub": "私たちが払うすべての費用項目と、すべてのコインが守る憲法。",
  "l_title": "透明台帳",
  "lab_aria": "MIHQ LAB ギャラリー",
  "lab_crumb": "MIHQ LAB",
  "lab_sealed_go": "＋ DROP を開く",
  "lab_sealed_sub": "スタンプ入りのミーム52枚は発行までロック中です。",
  "lab_sealed_tag": "ロック中 · 金庫に52枚",
  "lab_sealed_title": "MIHQ LAB · 封印",
  "lang_group": "言語",
  "meter_live": "ライブ · {t}",
  "nav_doors": "ドア",
  "nav_drop": "ドロップ",
  "nav_feed": "フィード",
  "nav_home": "ホーム",
  "nav_lab": "ミーム",
  "nav_ledger": "台帳",
  "nav_more": "その他",
  "nav_receipts": "領収書",
  "nav_weather": "天気",
  "net_label": "MIHQ ネットワーク",
  "open_weather": "天気ボードを開く",
  "primary_nav": "メインメニュー",
  "r_claim_default": "主張",
  "r_count": "{shown} / {total} 件",
  "r_crumb": "PROMISE vs CHAIN",
  "r_empty": "結果なし。例：<code>#001</code> · <code>NUKE</code> · <code>RealAlphaWhale</code> · <code>wallet</code>",
  "r_f_all": "すべて",
  "r_f_playbook": "手口記録",
  "r_f_tracking": "追跡中",
  "r_f_verified": "検証済み",
  "r_filter_label": "状態で絞り込み",
  "r_lesson": "一言の教訓",
  "r_measured": "実測 — 確認 {t}",
  "r_orig_show": "英語の元の見出し・要約を見る",
  "r_recheck": "再確認：",
  "r_search_label": "領収書を検索",
  "r_search_ph": "この領収書DBを検索 — ハンドル、ティッカー、数字、ウォレット…",
  "r_src_note": "KR · 中文 · 日本語 モードでは見出し・要約・教訓・更新行のみを翻訳し、原文の引用・ティッカー・数値・出典リンクはそのまま残します。",
  "r_stamp_fact": "事実",
  "r_stamp_fact_note": "事実 — 公開出典から実測した数字",
  "r_stamp_joke": "ジョーク",
  "r_stamp_opinion": "意見",
  "r_sub": "公開された約束 vs オンチェーンの数字。事実・日付・リンクのみ — 評決めいた言葉なし、価格予測なし、投資助言なし。",
  "r_tag": "RECEIPT DB",
  "r_timeline": "タイムライン",
  "r_title": "PROMISE vs CHAIN",
  "r_update": "更新",
  "r_wallets": "投稿で名指しされたウォレット（公開アドレス）",
  "r_zoom": "大きく見る",
  "r_zoom_alt": "PROMISE vs CHAIN 領収書カード",
  "sc_close": "メニュー・検索候補・ダイアログを閉じる",
  "sc_help": "このヘルプを開く",
  "sc_lang": "言語切替 EN → KR → 中文 → 日本語",
  "sc_or": "または",
  "sc_search": "検索欄へ移動",
  "sc_theme": "ライト / ダーク切替",
  "search_btn": "検索",
  "search_ca_sealed": "トークンスキャナーは公開まで封鎖中 — まだスキャンしません。",
  "search_ca_sealed_sub": "6コイン ロック中 · 公開日未定",
  "search_empty": "「{q}」— 結果なし。例：$NUKE · #001 · chadscabal · weather、または Solana CA を貼り付け。",
  "search_label": "領収書・ミーム・ネタ・ドアを検索",
  "search_list_label": "検索候補",
  "search_ph": "領収書 · ミーム · CA…",
  "search_results": "{n} 件の結果",
  "shortcuts_btn": "キーボードショートカット",
  "shortcuts_note": "入力欄に文字を打っている間はショートカットが止まります。すべての操作は Tab でも可能です。",
  "shortcuts_title": "キーボードショートカット",
  "side_weather_cap": "24h出来高 $10,000 以上の新規プール",
  "skip": "本文へスキップ",
  "snap_live": "live",
  "snap_script": "script",
  "snap_seed": "seed",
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
  "status_doors_sealed": "6コイン ロック中 · 公開日未定",
  "sum_median": "FDV中央値",
  "sum_nocalls": "価格予測なし",
  "sum_pools": "Solana 新規プール {n}件",
  "sum_yday": "昨日 {id}: {grade} ({miss})",
  "tag_case": "事例",
  "tag_coin": "コイン",
  "tag_feed": "フィード",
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
  "th_pools": "Pools",
  "th_src": "出典",
  "th_time": "時刻 (KST)",
  "th_vol": "Vol",
  "th_window": "窓",
  "theme_dark": "ダーク",
  "theme_group": "テーマ",
  "theme_light": "ライト",
  "ticker_label": "MIHQ ニュースティッカー",
  "ticker_pause": "ティッカーを一時停止",
  "ticker_tpl_coins": "6コイン ロック中 — 公開日：未定",
  "ticker_tpl_lab_sealed": "MIHQ LAB — ミーム52枚は発行まで封印",
  "ticker_tpl_receipt": "PROMISE vs CHAIN #{id} — {tab}",
  "ticker_tpl_weather": "MIHQ WEATHER — $10K+ 比率 {share}% · {grade} {miss}",
  "vault_kicker": "発行まで封印",
  "vault_note": "スタンプ入りのミーム52枚は発行までロック中。それまではDROPで面白い公開ミームやトンチンカンなコイン主張を送ってください！",
  "vault_title": "金庫に52枚",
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
  "wc3_tag": "個人コールドウォレット",
  "why1_d": "クレジットを書けば、MIHQ がスタンプの横に刻みます。",
  "why1_t": "カードにあなたの @ハンドル",
  "why2_d": "数字の確認は MIHQ がやります — リンクを投げるだけ。",
  "why2_t": "言い争いなし",
  "why3_d": "リンク + 一行。ログイン0。スマホで2タップ。",
  "why3_t": "30秒"
 }
};

  const state = {
    view: 'home', lang: 'en', theme: 'light', themeUserSet: false,
    weather: null, receipts: null, feed: null, live: null, loaded: false,
    receiptFilter: 'ALL', receiptQuery: '',
    searchIndex: [], searchResults: [], searchActive: -1, searchFor: '',
    lightboxIdx: null, dropCat: 'all', dropStatus: 'all', tickerPaused: false,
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
  function updateStatusBar() {
    const el = document.querySelector('.topbar-left [data-i18n="status_doors_sealed"]');
    if (el) el.textContent = t('status_doors_sealed');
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
  function fmtMoney(v) {
    if (v == null || isNaN(Number(v))) return '—';
    const n = Number(v);
    const abs = Math.abs(n);
    if (abs >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
    if (abs >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
    if (abs >= 1e3) return '$' + (n / 1e3).toFixed(1) + 'K';
    if (abs >= 1) return '$' + n.toFixed(2);
    return '$' + n.toPrecision(2);
  }
  function fmtAge(ms) {
    if (!ms || ms < 0) return '—';
    const m = Math.floor(ms / 60000);
    if (m < 60) return m + 'm';
    const h = Math.floor(m / 60);
    if (h < 24) return h + 'h ' + String(m % 60).padStart(2, '0') + 'm';
    const d = Math.floor(h / 24);
    return d + 'd ' + (h % 24) + 'h';
  }
  const shortAddr = (a) => (!a ? '—' : a.length > 14 ? a.slice(0, 6) + '…' + a.slice(-4) : a);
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
    return ((state.weather && state.weather.forecasts) || []).find((f) => f.grade !== 'OPEN') || null;
  }

  /* ───────────── coin menu / sheet / footer ───────────── */
  function renderDoorsMenu() {
    const menu = $('#doors-menu'); if (!menu) return;
    menu.innerHTML = COINS.map((c) => `<li><button class="door-link door-link-locked" type="button" data-action="coin-locked" data-coin="${c.n}"><span class="status status-sealed">${esc(t('coin_locked'))}</span><span>${esc(t('coin_no', { n: c.n }))}<span class="door-link-sub">${esc(t('coin_release'))}</span></span></button></li>`).join('');
  }

  function renderSheet() {
    const list = $('#doors-sheet-list'); if (!list) return;
    list.innerHTML = COINS.map((c) => `<button class="sheet-item sheet-coin" type="button" data-action="coin-locked" data-coin="${c.n}"><span class="status status-sealed">${esc(t('coin_locked'))}</span><span>${esc(t('coin_no', { n: c.n }))}<span class="door-link-sub">${esc(t('coin_release'))}</span></span></button>`).join('');
  }

  function renderFooterNet() {
    const el = $('#footer-net'); if (!el) return;
    let html = `<span class="net-label">${esc(t('net_label'))}</span>`;
    COINS.forEach((c) => { html += `<span class="net-chip is-sealed">${esc(t('coin_no', { n: c.n }))} · ${esc(t('coin_locked'))}</span>`; });
    el.innerHTML = html;
  }

  function updateNavCurrent() {
    const v = state.view;
    $$('.nav-link[data-nav], .bn-item[data-nav]').forEach((el) => {
      if (el.dataset.nav === v) el.setAttribute('aria-current', 'page'); else el.removeAttribute('aria-current');
    });
    const isDoor = !PRIMARY.includes(v);
    const db = $('#doors-btn');
    if (db) { db.classList.toggle('is-active', isDoor); if (isDoor) db.setAttribute('aria-current', 'page'); else db.removeAttribute('aria-current'); }
    const mb = $('#more-btn');
    if (mb) { mb.classList.toggle('is-active', isDoor); if (isDoor) mb.setAttribute('aria-current', 'page'); else mb.removeAttribute('aria-current'); }
    $$('#doors-menu .door-link').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === v));
    $$('#doors-sheet-list .sheet-item').forEach((a) => a.classList.toggle('is-active', a.dataset.nav === v));
  }

  function renderChrome() {
    updateStatusBar();
    renderDoorsMenu();
    renderSheet();
    renderFooterNet();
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
  function sparklineHtml(series) {
    if (!series.length) return '';
    const w = 320, h = 46, pad = 5;
    const x = (i) => series.length === 1 ? w / 2 : pad + (i * (w - 2 * pad) / (series.length - 1));
    const y = (v) => h - pad - (Math.max(0, Math.min(100, v)) / 100) * (h - 2 * pad);
    const line = series.length > 1
      ? `<polyline class="spark-line" points="${series.map((p, i) => x(i).toFixed(1) + ',' + y(p.v).toFixed(1)).join(' ')}"/>`
      : '';
    const dots = series.map((p, i) => `<circle class="spark-dot" cx="${x(i).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="4"/>`).join('');
    const label = t('viz_trend_aria', { vals: series.map((p) => p.v + '%').join(', ') });
    return `<svg class="side-spark" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}"><line class="spark-base" x1="${pad}" y1="${h - pad}" x2="${w - pad}" y2="${h - pad}"/>${line}${dots}</svg>`;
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
    out.exported_from = 'MEMEIPHQ · MIHQ HUB v3';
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
  function xIntent(text) { return X_INTENT + encodeURIComponent(text); }

  /* ── ticker ── */
  function tickerTexts() {
    const arr = [];
    const cases = (state.receipts && state.receipts.cases) || [];
    cases.forEach((c) => {
      arr.push(t('ticker_tpl_receipt', { id: c.id, tab: caseTabloid(c) }));
    });
    const snap = currentSnapshot(); const g = gradedForecast();
    if (snap) {
      const share = snap.shares_pct && snap.shares_pct.gte_10000 != null ? snap.shares_pct.gte_10000 : '—';
      arr.push(t('ticker_tpl_weather', { share, grade: g ? g.grade : 'OPEN', miss: g && g.miss_pp != null ? (g.miss_pp > 0 ? '+' : '') + g.miss_pp + 'pp' : '' }));
    }
    arr.push(t('ticker_tpl_lab_sealed'));
    arr.push(t('ticker_tpl_coins'));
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
  function receiptArticleHtml(c) {
    if (!c) return '';
    const tab = caseTabloid(c);
    const shownHead = caseBrief(c, 'headline');
    const shownSum = caseBrief(c, 'summary');
    const briefLang = LANG_HTML[state.lang];
    return `
      <article class="tabloid-card" aria-labelledby="receipt-feature-title">
        <div class="stamprow">
          <span class="stamp stamp-fact" title="${esc(t('r_stamp_fact_note'))}">${esc(t('r_stamp_fact'))}</span>
          ${receiptStatusChip(c)}
          <span class="case-no">#${esc(c.id)}</span>
          <span class="case-date">${esc(c.date)}</span>
        </div>
        <h2 class="tabloid-head" id="receipt-feature-title" lang="${briefLang}">${esc(tab)}</h2>
        <p class="tabloid-record" lang="${briefLang}"><b>${esc(shownHead)}</b> — ${esc(shownSum)}</p>
        <div class="tabloid-update"><b>${esc(t('home_receipt_updated'))}</b> ${esc(updateLineFor(c))}</div>
        <div class="tabloid-actions">
          <button class="btn btn-primary" type="button" data-action="open-case" data-case="${esc(c.id)}">${esc(t('home_receipt_open'))} <span aria-hidden="true">→</span></button>
          <button class="btn" type="button" data-nav="receipts">${esc(t('home_receipt_all'))}</button>
        </div>
      </article>`;
  }
  function coinCardHtml(n) {
    return `<div class="coin-card" role="listitem" aria-label="${esc(t('coin_aria', { n }))}">
        <span class="coin-badge">${esc(t('coin_locked'))}</span>
        <span class="coin-face"><span class="coin-lock" aria-hidden="true">${LOCK_SM}</span><span class="coin-stamp">${esc(t('coin_locked'))}</span></span>
        <span class="coin-meta"><b class="coin-no">${esc(t('coin_no', { n }))}</b><span class="coin-release">${esc(t('coin_release'))}</span></span>
      </div>`;
  }
  function coinsSectionHtml() {
    return `
    <section class="coins-locked" aria-labelledby="coins-title">
      <div class="sec-head">
        <h2 class="sec-title" id="coins-title">${esc(t('coins_kicker'))}</h2>
        <span class="panel-tag">${esc(t('coins_badge'))}</span>
      </div>
      <div class="coin-grid" role="list">${COIN_NUMS.map(coinCardHtml).join('')}</div>
      <p class="coins-status">${esc(t('coins_status'))}</p>
    </section>`;
  }
  function vaultTeaserHtml(labMode) {
    return `
    <section class="${labMode ? 'panel vault-sealed' : 'vault-teaser'}" aria-labelledby="vault-title">
      <div class="vault-lock" aria-hidden="true">${LOCK_BIG}</div>
      <div class="vault-copy">
        <span class="vault-kicker">${esc(t('vault_kicker'))}</span>
        <h2 class="vault-title" id="vault-title">${esc(t('vault_title'))}</h2>
        <p class="vault-note">${esc(t('vault_note'))}</p>
        <button class="btn btn-primary" type="button" data-nav="drop">${esc(labMode ? t('lab_sealed_go') : t('drop_btn_open'))} <span aria-hidden="true">→</span></button>
      </div>
    </section>`;
  }

  function renderHome() {
    const snap = currentSnapshot();
    if (!snap) return '<p class="empty-state">' + esc(t('data_none')) + '</p>';
    const sh = snap.shares_pct || {};
    const cases = (state.receipts && state.receipts.cases) || [];
    const c = todaysReceipt();
    const feedItems = ((state.feed && state.feed.items) || []).slice(0, 3);
    const briefLang = LANG_HTML[state.lang];

    const sealedHeroHtml = `
    <section class="receipt-feature receipt-hero" aria-labelledby="h-home">
      <div class="meme-hero-head">
        <div>
          <div class="hero-kicker"><span class="tape">${esc(t('home_receipt_kicker'))}</span><span class="kicker-note">${esc(t('home_receipt_counter', { n: cases.length }))}</span></div>
          <h1 class="meme-h1" id="h-home">${esc(t('hero_receipt_h1'))}</h1>
        </div>
        <button class="btn btn-plain" type="button" data-nav="receipts">${esc(t('home_receipt_all'))} <span aria-hidden="true">→</span></button>
      </div>
      ${receiptArticleHtml(c)}
    </section>
    ${vaultTeaserHtml(false)}`;

    const feedHtml = feedItems.map((f) => `
      <li class="feed-line">
        <span class="stamp ${f.tag === 'JOKE' ? 'stamp-joke' : 'stamp-fact'}">${esc(tagLabel(f.tag))}</span>
        <div class="feed-line-main">
          <p class="feed-line-text" lang="${briefLang}">${esc(feedText(f))}</p>
          <p class="feed-line-src"><span class="muted">${esc(f.date)} · ${esc(f.source)}</span> <a class="ext-link ext-link-sm" href="${esc(safeUrl(f.url))}" target="_blank" rel="noopener noreferrer">${esc(feedLinkLabel(f))}</a></p>
        </div>
      </li>`).join('');

    const gradeHtml = gradedForecast()
      ? `<span>${esc(t('grade_row'))}</span><span><span class="status grade-${esc(gradedForecast().grade)}">${esc(gradedForecast().grade)}</span> <b>${gradedForecast().miss_pp > 0 ? '+' : ''}${esc(gradedForecast().miss_pp)}pp</b></span>`
      : `<span>${esc(t('grade_row'))}</span><span>—</span>`;

    const participateHtml = `<section class="participate" aria-labelledby="part-title">
      <div class="sec-head"><h2 class="sec-title" id="part-title">${esc(t('home_part_kicker_sealed'))}</h2></div>
      <div class="part-grid part-grid-single">
        <article class="part-card">
          <span class="stamp stamp-bold">${esc(t('home_bold_title'))}</span>
          <h3 class="part-h">${esc(t('home_bold_sub'))}</h3>
          <p class="part-p">${esc(t('home_bold_body'))}</p>
          <a class="btn" href="${X_URL}" target="_blank" rel="noopener noreferrer">${esc(t('home_bold_cta'))} ↗</a>
          <p class="muted small part-note">${esc(t('home_bold_empty'))}</p>
        </article>
      </div>
    </section>`;

    const doorsHtml = coinsSectionHtml();

    return `
    ${sealedHeroHtml}

    <section class="feed-strip" aria-labelledby="home-feed-title">
      <div class="sec-head">
        <h2 class="sec-title" id="home-feed-title">${esc(t('home_feed_kicker'))}</h2>
        <button class="link-btn" type="button" data-nav="feed">${esc(t('home_feed_more'))} <span aria-hidden="true">→</span></button>
      </div>
      <ul class="feed-lines">${feedHtml}</ul>
    </section>

    ${participateHtml}

    ${doorsHtml}

    <div class="desk-row">
      <section class="desk-card" aria-labelledby="desk-w-title">
        <div class="sec-head"><h2 class="sec-title" id="desk-w-title">${esc(t('home_desk_weather_sealed'))}</h2><span class="chip">${esc(state.live ? t('meter_live', { t: fmtKstTime(snap.captured_at) }) : t('w_status_seed', { t: fmtKstTime(snap.captured_at) }))}</span></div>
        <div class="desk-w-grid">
          <div class="desk-big"><b>${sh.gte_10000 != null ? esc(sh.gte_10000) + '%' : '—'}</b><small>${esc(t('side_weather_cap'))}</small></div>
          ${sparklineHtml(weatherSeries())}
        </div>
        <div class="side-grade">${gradeHtml}</div>
        <button class="btn" type="button" data-nav="weather">${esc(t('open_weather'))} <span aria-hidden="true">→</span></button>
      </section>
      <section class="desk-card desk-ledger" aria-labelledby="desk-l-title">
        <div class="sec-head"><h2 class="sec-title" id="desk-l-title">${esc(t('home_desk_ledger'))}</h2></div>
        <div class="desk-bill"><b>$0.00</b><span>/day</span></div>
        <p class="muted small">${esc(t('home_desk_ledger_sub'))}</p>
        <div class="desk-actions">
          <button class="btn btn-primary" type="button" data-nav="ledger">${esc(t('home_desk_ledger_cta'))} <span aria-hidden="true">→</span></button>
          <a class="btn btn-dark" href="${X_URL}" target="_blank" rel="noopener noreferrer">${esc(t('home_desk_follow'))}</a>
        </div>
      </section>
    </div>`;
  }

  /* ═════════════════════════ v4 FEED VIEW ═════════════════════════ */
  function renderFeed() {
    const items = ((state.feed && state.feed.items) || []);
    const briefLang = LANG_HTML[state.lang];
    const cards = items.length ? items.map((f) => `
      <article class="feed-card panel">
        <div class="stamprow">
          <span class="stamp ${f.tag === 'JOKE' ? 'stamp-joke' : 'stamp-fact'}">${esc(tagLabel(f.tag))}</span>
          <span class="case-date">${esc(f.date)}</span>
          <span class="muted small">${esc(t('feed_src'))}: ${esc(f.source)}</span>
        </div>
        <p class="feed-card-text" lang="${briefLang}">${esc(feedText(f))}</p>
        <div class="feed-card-foot">
          <a class="ext-link" href="${esc(safeUrl(f.url))}" target="_blank" rel="noopener noreferrer">${esc(feedLinkLabel(f))}</a>
          ${f.case ? `<button class="ext-link" type="button" data-action="open-case" data-case="${esc(f.case)}">${esc(t('feed_open_case', { id: f.case }))}</button>` : ''}
        </div>
      </article>`).join('') : `<p class="empty-state">${esc(t('feed_empty'))}</p>`;
    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('feed_title'))}</span></nav>
    <div class="view-head">
      <div>
        <h1 class="view-title" id="h-feed">${esc(t('feed_title'))} <span class="tag tag-navy">${esc(t('feed_tag'))}</span></h1>
        <p class="view-sub">${esc(t('feed_sub'))}</p>
      </div>
    </div>
    <div class="feed-full">${cards}</div>
    <section class="panel rules-panel" aria-labelledby="feed-rules-title">
      <div class="panel-head"><h2 class="panel-title" id="feed-rules-title">${esc(t('feed_rules_title'))} <small>${esc(t('feed_rules_note'))}</small></h2></div>
      <ol class="const-list">
        <li>${esc(t('feed_rule_1'))}</li>
        <li>${esc(t('feed_rule_2'))}</li>
        <li>${esc(t('feed_rule_3'))}</li>
      </ol>
    </section>`;
  }

  /* ═════════════════════════ v4 LAB VIEW (sealed) ═════════════════════════ */
  function renderLab() {
    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('lab_crumb'))}</span></nav>
    <div class="view-head">
      <div>
        <h1 class="view-title" id="h-lab">${esc(t('lab_sealed_title'))} <span class="tag tag-navy">${esc(t('lab_sealed_tag'))}</span></h1>
        <p class="view-sub">${esc(t('lab_sealed_sub'))}</p>
      </div>
    </div>
    ${vaultTeaserHtml(true)}`;
  }

  /* ═════════════════════════ v4 DROP VIEW ═════════════════════════ */
  const DROP_SEEDS = [
    { id: 'seed-001', status: 'stamped', cat: 'absurd', titleKey: 'drop_row_001_t', descKey: 'drop_row_001_d', creditKey: 'drop_credit_seed', caseId: '001', link: 'https://x.com/memeiphq/status/2137721517995925577', date: '2026-12-29' },
    { id: 'seed-002', status: 'review', cat: 'absurd', titleKey: 'drop_row_002_t', descKey: 'drop_row_002_d', creditKey: 'drop_credit_seed', caseId: '002', link: 'https://x.com/RealAlphaWhale/status/2137926969631339004', date: '2026-12-30' },
    { id: 'seed-003', status: 'stamped', cat: 'absurd', titleKey: 'drop_row_003_t', descKey: 'drop_row_003_d', creditKey: 'drop_credit_seed', caseId: '003', link: 'https://x.com/Dionysus_crypto/status/2137895770908975167', date: '2026-12-30' },
    { id: 'seed-004', status: 'rule', cat: 'absurd', titleKey: 'drop_row_004_t', descKey: 'drop_row_004_d', creditKey: 'drop_credit_rule', date: '—' },
    { id: 'seed-005', status: 'stamped', cat: 'funny', titleKey: 'drop_row_005_sealed_t', descKey: 'drop_row_005_sealed_d', creditKey: 'drop_credit_lab', labChip: true, date: '2026-12-23' },
  ];
  function catLabel(cat) {
    if (cat === 'absurd') return t('cat_absurd');
    if (cat === 'clean') return t('cat_clean');
    return t('cat_funny');
  }
  function dropQueue() {
    const q = storeGet(STORE.queue, []);
    return Array.isArray(q) ? q.filter((x) => x && x.url && x.note) : [];
  }
  function saveDropQueue(q) { storeSet(STORE.queue, q.slice(0, 20)); }
  function tipTemplate(cat, url, note, credit) {
    return t('drop_my_share_text', { cat: catLabel(cat), note, url, credit: credit || t('drop_my_nocredit') });
  }
  function tipShareHref(tip) { return xIntent('@memeiphq ' + tipTemplate(tip.cat, tip.url, tip.note, tip.credit)); }
  function dropRowHtml(row) {
    const badgeKey = row.local ? 'drop_badge_local' : row.status === 'stamped' ? 'drop_badge_stamped' : row.status === 'rule' ? 'drop_badge_rule' : 'drop_badge_review';
    const badgeCls = row.local ? 'stamp-local' : row.status === 'stamped' ? 'stamp-fact' : row.status === 'rule' ? 'stamp-rule' : 'stamp-review';
    const links = [];
    if (row.local) {
      links.push(`<span class="drop-url mono">${esc(row.url)}</span>`);
      links.push(`<a class="ext-link" href="${esc(tipShareHref(row))}" target="_blank" rel="noopener noreferrer">${esc(t('drop_my_share'))}</a>`);
      links.push(`<button class="btn btn-sm" type="button" data-action="drop-queue-copy" data-id="${esc(row.id)}">${esc(t('drop_my_copy'))}</button>`);
      links.push(`<button class="btn btn-sm" type="button" data-action="drop-queue-remove" data-id="${esc(row.id)}">${esc(t('drop_my_remove'))}</button>`);
    } else {
      if (row.link) links.push(`<a class="ext-link" href="${esc(safeUrl(row.link))}" target="_blank" rel="noopener noreferrer">${esc(t('drop_link'))}</a>`);
      if (row.caseId) links.push(`<button class="ext-link" type="button" data-action="open-case" data-case="${esc(row.caseId)}">${esc(t('drop_open_case', { id: row.caseId }))}</button>`);
      if (row.labChip) links.push(`<span class="chip">${esc(t('lab_sealed_title'))}</span>`);
    }
    return `<li class="drop-row${row.local ? ' is-local' : ''}${row.status === 'rule' ? ' is-rule' : ''}">
      <div class="drop-row-badges"><span class="stamp ${badgeCls}">${esc(t(badgeKey))}</span><span class="chip">${esc(catLabel(row.cat))}</span><span class="case-date">${esc(row.date || '')}</span></div>
      <h3 class="drop-row-title">${esc(row.title)}</h3>
      ${row.desc ? `<p class="drop-row-desc">${esc(row.desc)}</p>` : ''}
      <div class="drop-row-meta"><span class="muted small"><b>${esc(t('drop_credit'))}</b> ${esc(row.credit)}</span></div>
      <div class="drop-row-links">${links.join('')}</div>
    </li>`;
  }
  function renderDrop() {
    const q = dropQueue();
    const cats = [['all', t('drop_cat_all')], ['funny', t('cat_funny')], ['absurd', t('cat_absurd')], ['clean', t('cat_clean')]];
    const sts = [['all', t('drop_st_all')], ['review', t('drop_st_review')], ['stamped', t('drop_st_stamped')], ['rule', t('drop_st_rule')]];
    const catChips = cats.map(([k, label]) => `<button class="fchip drop-chip" type="button" id="dcat-${k}" data-dcat="${k}" aria-pressed="${state.dropCat === k}">${esc(label)}</button>`).join('');
    const stChips = sts.map(([k, label]) => `<button class="fchip drop-chip" type="button" id="dst-${k}" data-dstatus="${k}" aria-pressed="${state.dropStatus === k}">${esc(label)}</button>`).join('');
    const drafts = q.filter((d) => (state.dropCat === 'all' || d.cat === state.dropCat) && (state.dropStatus === 'all' || state.dropStatus === 'review'))
      .map((d) => dropRowHtml({ id: d.id, local: true, cat: d.cat, title: d.note, desc: '', credit: d.credit || t('drop_my_nocredit'), date: d.at ? String(d.at).slice(0, 10) : '', url: d.url, _raw: d }));
    const seeds = DROP_SEEDS.map((s) => {
      return { id: s.id, status: s.status, cat: s.cat, title: t(s.titleKey), desc: t(s.descKey), credit: t(s.creditKey), caseId: s.caseId, link: s.link, labChip: s.labChip, date: s.date, local: false };
    })
      .filter((s) => (state.dropCat === 'all' || s.cat === state.dropCat) && (state.dropStatus === 'all' || s.status === state.dropStatus))
      .map(dropRowHtml);
    const rows = drafts.concat(seeds).join('');
    const board = rows ? `<ul class="drop-board">${rows}</ul>` : `<p class="empty-state">${esc(t('drop_empty_cat'))}</p>`;
    const queueHint = q.length ? '' : `<p class="drop-my-empty muted small">${esc(t('drop_my_empty'))}</p>`;
    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('drop_crumb'))}</span></nav>
    <div class="view-head drop-view-head">
      <div>
        <div class="hero-kicker"><span class="tape">${esc(t('drop_tape'))}</span><span class="kicker-note">${esc(t('drop_btn_note'))}</span></div>
        <h1 class="view-title" id="h-drop">${esc(t('drop_title'))} <span class="tag tag-navy">${esc(t('drop_tag'))}</span></h1>
        <p class="view-sub">${esc(t('drop_sub'))}</p>
      </div>
      <div class="view-actions">
        <button class="btn btn-primary btn-big drop-open-btn" type="button" data-action="drop-open">${esc(t('drop_btn_open'))}</button>
      </div>
    </div>
    <div class="drop-why">
      <div class="drop-why-card"><b>${esc(t('why1_t'))}</b><span>${esc(t('why1_d'))}</span></div>
      <div class="drop-why-card"><b>${esc(t('why2_t'))}</b><span>${esc(t('why2_d'))}</span></div>
      <div class="drop-why-card"><b>${esc(t('why3_t'))}</b><span>${esc(t('why3_d'))}</span></div>
    </div>
    <ol class="drop-steps" aria-label="Drop → Verify → Stamp">
      <li class="drop-step"><span class="drop-step-no">${esc(t('drop_step1_t'))}</span><p>${esc(t('drop_step1_d'))}</p></li>
      <li class="drop-step"><span class="drop-step-no">${esc(t('drop_step2_t'))}</span><p>${esc(t('drop_step2_d'))}</p></li>
      <li class="drop-step"><span class="drop-step-no">${esc(t('drop_step3_t'))}</span><p>${esc(t('drop_step3_d'))}</p></li>
    </ol>
    <p class="drop-legal" role="note"><b>${esc(t('drop_legal'))}</b> ${esc(t('drop_legal_2'))}</p>
    <section class="panel drop-my" aria-labelledby="drop-my-title">
      <div class="panel-head"><h2 class="panel-title" id="drop-my-title">${esc(t('drop_my_title'))} <small>${esc(t('drop_my_tag'))}</small></h2><span class="panel-tag">${esc(t('drop_local_only'))}</span></div>
      <p class="muted small drop-my-note">${esc(t('drop_my_note'))}</p>
      ${queueHint}
      <p class="meme-feedback" id="drop-feedback" role="status" aria-live="polite"></p>
    </section>
    <section class="panel drop-board-panel" aria-labelledby="drop-board-title">
      <div class="panel-head"><h2 class="panel-title" id="drop-board-title">${esc(t('drop_board_title'))} <small>${esc(t('drop_board_note'))}</small></h2><span class="panel-tag">${esc(t('drop_board_tag'))}</span></div>
      <div class="drop-filters">
        <div class="drop-filter-row"><span class="filter-label">${esc(t('drop_cat_label'))}</span><div class="fchips" role="group" aria-label="${esc(t('drop_cat_label'))}">${catChips}</div></div>
        <div class="drop-filter-row"><span class="filter-label">${esc(t('drop_status_label'))}</span><div class="fchips" role="group" aria-label="${esc(t('drop_status_label'))}">${stChips}</div></div>
      </div>
      ${board}
    </section>`;
  }

  /* ── drop form ── */
  function dropFormVal(id) { const el = document.getElementById(id); return el ? String(el.value || '').trim() : ''; }
  function dropFormCat() { const el = document.querySelector('#drop-form input[name="drop-cat"]:checked'); return el ? el.value : 'funny'; }
  function hasPrivateDetails(text) {
    const s = String(text || '');
    if (/[\w.+-]+@[\w-]+\.[A-Za-z]{2,}/.test(s)) return true;
    if (/\b01[016789][-. ]?\d{3,4}[-. ]?\d{4}\b/.test(s)) return true;
    if (/\b\d{2,3}-\d{3,4}-\d{4}\b/.test(s)) return true;
    if (/\b\d{6}-\d{7}\b/.test(s)) return true;
    return false;
  }
  function validateDrop() {
    const url = dropFormVal('drop-url'); const note = dropFormVal('drop-note');
    if (!/^https:\/\/\S{4,}$/i.test(url) || url.length > 400) return { ok: false, key: 'drop_err_url' };
    if (note.length < 4) return { ok: false, key: 'drop_err_note' };
    if (hasPrivateDetails(note) || hasPrivateDetails(url)) return { ok: false, key: 'drop_err_private' };
    return { ok: true, url, note, cat: dropFormCat(), credit: dropFormVal('drop-credit').slice(0, 32) };
  }
  function setDropMessage(key, isErr) {
    const err = $('#drop-err'); const fb = $('#drop-feedback');
    const msg = key ? t(key) : '';
    if (err) { err.textContent = isErr ? msg : ''; }
    if (fb) { fb.textContent = msg; fb.classList.toggle('is-err', !!isErr); }
    if (msg) announce(msg);
  }
  function updateDropIntent() {
    const link = $('#drop-x-link'); if (!link) return;
    const url = dropFormVal('drop-url'); const note = dropFormVal('drop-note'); const credit = dropFormVal('drop-credit'); const cat = dropFormCat();
    link.href = xIntent('@memeiphq ' + tipTemplate(cat, url || 'https://', note || '—', credit));
  }
  function resetDropForm() {
    const form = $('#drop-form'); if (!form) return;
    form.reset();
    const radio = form.querySelector('input[name="drop-cat"][value="funny"]'); if (radio) radio.checked = true;
    setDropMessage('', false);
    const err = $('#drop-err'); if (err) err.textContent = '';
    const fb = $('#drop-feedback'); if (fb) { fb.textContent = ''; fb.classList.remove('is-err'); }
    updateDropIntent();
  }
  function openDropDialog() {
    const dlg = $('#drop-dialog'); if (!dlg) return;
    resetDropForm();
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    const url = $('#drop-url'); if (url) url.focus();
  }

  /* ═════════════════════════ WEATHER ═════════════════════════ */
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

    /* grade table */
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
        <td><span class="status grade-${esc(fc.grade)}">${esc(fc.grade)}</span></td>
      </tr>`;
    }).join('');

    /* definition */
    const def = (state.weather && state.weather.meta && state.weather.meta.definition) || {};
    const defRows = [
      [t('def_sample'), def.sample], [t('def_window'), def.window_seconds], [t('def_permin'), def.pools_per_minute],
      [t('def_buckets'), def.bucket_volume], [t('def_median'), def.median_fdv], [t('def_forecast'), def.forecast], [t('def_miss'), def.miss],
    ].filter((r) => r[1]);
    const defHtml = defRows.map((r) => `<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('')
      + `<dt>${esc(t('def_seed'))}</dt><dd>${esc((state.weather.meta && state.weather.meta.seed_note) || '')}</dd>`
      + `<dt>${esc(t('def_sources'))}</dt><dd>
          <a class="ext-link" href="https://api.geckoterminal.com/api/v2/networks/solana/new_pools?page=1" target="_blank" rel="noopener">GeckoTerminal new_pools</a>
          <a class="ext-link" href="https://api.dexscreener.com/latest/dex/tokens/So11111111111111111111111111111111111111112" target="_blank" rel="noopener">DexScreener tokens</a>
        </dd>`;

    /* bars */
    const barRows = [
      { label: '$100+', cls: 'b1', count: b.gte_100, share: sh.gte_100 },
      { label: '$1K+', cls: 'b2', count: b.gte_1000, share: sh.gte_1000 },
      { label: '$10K+', cls: 'b3', count: b.gte_10000, share: sh.gte_10000 },
    ].map((r) => {
      const w = r.share != null ? Math.max(0, Math.min(100, Number(r.share))) : 0;
      const pctTxt = r.share != null ? r.share + '%' : '—';
      return `<div class="bar-row"><span class="bar-label">${r.label}</span><progress class="bar-progress ${r.cls}" max="100" value="${w}" aria-label="${esc(r.label + ' share: ' + pctTxt)}"></progress><span class="bar-val">${r.count != null ? r.count : '—'} / ${n} · ${pctTxt}</span></div>`;
    }).join('');

    /* snapshot log */
    const snaps = ((state.weather && state.weather.snapshots) || []).slice().reverse();
    const allSnaps = (state.live ? [state.live] : []).concat(snaps);
    const snapRows = allSnaps.map((s) => {
      const sSh = s.shares_pct || {};
      const srcLabel = s.source === 'browser-live' ? t('snap_live') : s.source === 'seed-manual' ? t('snap_seed') : t('snap_script');
      return `<tr><td>${esc(fmtKstShort(s.captured_at))}</td><td>${esc(s.pools_sampled)}</td><td>${esc(s.window_seconds)}s</td><td>${esc(s.pools_per_minute != null ? s.pools_per_minute : '—')}</td><td>${sSh.gte_10000 != null ? esc(sSh.gte_10000) + '%' : '—'}</td><td>${esc(fmtUsd(s.medians && s.medians.fdv_usd))}</td><td>${esc(fmtUsd(s.medians && s.medians.volume_usd_24h))}</td><td>${esc(srcLabel)}</td></tr>`;
    }).join('');

    /* basis */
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

    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('w_crumb'))}</span></nav>
    <div class="view-head">
      <div>
        <h1 class="view-title" id="h-weather">${esc(t('w_title'))}</h1>
        <p class="view-sub">${esc(t('w_sub'))}</p>
      </div>
      <div class="view-actions">
        <button id="weather-live-btn" class="btn btn-primary" type="button">⟳ ${esc(t('w_live_btn'))}</button>
        <span id="weather-live-status" class="status-chip${live ? ' is-live' : ''}" role="status">${esc(statusText)}</span>
      </div>
    </div>
    <div class="viz-grid">
      <section class="panel" aria-labelledby="viz-trend-title">
        <div class="panel-head"><h2 class="panel-title" id="viz-trend-title">${esc(t('viz_trend_title'))} <small>${esc(t('viz_trend_sub'))}</small></h2><span class="panel-tag">${esc(series.length === 1 ? t('viz_trend_one', { v: sh.gte_10000 != null ? sh.gte_10000 : '—' }) : t('viz_trend_points', { n: series.length, v: sh.gte_10000 != null ? sh.gte_10000 : '—' }))}</span></div>
        ${trendChartHtml(series)}
        <p class="viz-note">${esc(series.length < 2 ? t('viz_trend_empty') : t('viz_trend_sub'))}</p>
        <div class="viz-actions">
          <button class="btn btn-primary" type="button" data-action="copy-x">${esc(t('viz_copy_x'))}</button>
          <button class="btn" type="button" data-action="download-json">${esc(t('viz_export_json'))}</button>
          <button class="btn" type="button" data-action="download-csv">${esc(t('viz_export_csv'))}</button>
        </div>
        <p id="copy-feedback" class="copy-feedback" role="status" aria-live="polite"></p>
        <p class="viz-note"><b>${esc(t('viz_copy_line'))}:</b> <span id="copy-line">${esc(weatherSummaryLine())}</span></p>
      </section>
      <section class="panel" aria-labelledby="viz-hist-title">
        <div class="panel-head"><h2 class="panel-title" id="viz-hist-title">${esc(t('viz_hist_title'))} <small>${esc(t('viz_hist_sub', { n }))}</small></h2></div>
        ${histChartHtml(snap)}
        <p class="viz-note">${esc(t('bars_sub', { n }))}</p>
      </section>
    </div>
    <div class="stat-grid">${statHtml}</div>
    <div class="two-col">
      <section class="panel" aria-labelledby="grade-title">
        <div class="panel-head"><h2 class="panel-title" id="grade-title">${esc(t('grade_title'))} <small>${esc(t('grade_sub'))}</small></h2><span class="panel-tag">${esc(t('grade_tag'))}</span></div>
        <div class="table-wrap"><table class="grade-table">
          <thead><tr><th scope="col">${esc(t('th_num'))}</th><th scope="col">${esc(t('th_issued'))}</th><th scope="col">${esc(t('th_forecast'))}</th><th scope="col">${esc(t('th_measured'))}</th><th scope="col">${esc(t('th_miss'))}</th><th scope="col">${esc(t('th_grade'))}</th></tr></thead>
          <tbody>${gradeRows}</tbody>
        </table></div>
      </section>
      <section class="panel" aria-labelledby="def-title">
        <div class="panel-head"><h2 class="panel-title" id="def-title">${esc(t('def_title'))} <small>${esc(t('def_sub'))}</small></h2></div>
        <dl class="def-list">${defHtml}</dl>
      </section>
    </div>
    <div class="two-col">
      <section class="panel" aria-labelledby="bars-title">
        <div class="panel-head"><h2 class="panel-title" id="bars-title">${esc(t('bars_title'))} <small>${esc(t('bars_sub', { n }))}</small></h2></div>
        <div class="bars">${barRows}</div>
      </section>
      <section class="panel" aria-labelledby="snap-title">
        <div class="panel-head"><h2 class="panel-title" id="snap-title">${esc(t('snap_title'))} <small>${esc(t('snap_sub'))}</small></h2></div>
        <div class="table-wrap"><table class="snap-table">
          <thead><tr><th scope="col">${esc(t('th_time'))}</th><th scope="col">${esc(t('th_pools'))}</th><th scope="col">${esc(t('th_window'))}</th><th scope="col">${esc(t('th_permin'))}</th><th scope="col">${esc(t('th_10k'))}</th><th scope="col">${esc(t('th_fdv'))}</th><th scope="col">${esc(t('th_vol'))}</th><th scope="col">${esc(t('th_src'))}</th></tr></thead>
          <tbody>${snapRows}</tbody>
        </table></div>
      </section>
    </div>
    <section class="panel" aria-labelledby="basis-title">
      <div class="panel-head"><h2 class="panel-title" id="basis-title">${esc(t('basis_title'))} <small>${esc(t('basis_sub'))}</small></h2><span class="panel-tag">${esc(t('basis_tag'))}</span></div>
      <div class="basis-grid">${basisHtml}</div>
    </section>`;
  }

  /* ═════════════════════════ RECEIPTS ═════════════════════════ */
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
    return parts.join(' ').toLowerCase();
  }

  function caseCardHtml(c) {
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
    const alt = t('r_zoom_alt') + ` #${c.id}: ${shownHeadline}`;
    let scanBtn = '';
    const orig = state.lang !== 'en'
      ? `<details class="case-orig"><summary>${esc(t('r_orig_show'))}</summary><p lang="en">${esc(c.headline)}</p><p lang="en">${esc(c.summary)}</p></details>`
      : '';
    const lesson = shownLesson
      ? `<div class="case-lesson"><div class="lesson-label">${esc(t('r_lesson'))}</div><p lang="${briefLang}">${esc(shownLesson)}</p></div>`
      : '';
    const tabloid = c.tabloid ? caseTabloid(c) : '';
    const updLine = updateLineFor(c);
    return `
    <article class="case-card" id="case-${esc(c.id)}" tabindex="-1" aria-labelledby="case-h-${esc(c.id)}">
      <header class="case-head">
        <div class="case-no-wrap">
          <span class="case-no">#${esc(c.id)}</span>
          <span class="stamp stamp-fact" title="${esc(t('r_stamp_fact_note'))}">${esc(t('r_stamp_fact'))}</span>
          ${receiptStatusChip(c)}
          <span class="case-date">${esc(c.date)}</span>
        </div>
        <div class="case-subject"><b>${esc(c.subject)}</b>${c.token ? `<span class="case-token">${esc(c.token)}${c.token_name ? ' · ' + esc(c.token_name) : ''}</span>` : ''}</div>
      </header>
      <div class="case-body">
        <figure class="case-fig">
          <button class="fig-btn" type="button" data-action="lightbox" data-img="${esc(safeAsset(c.image))}" data-cap="PROMISE vs CHAIN #${esc(c.id)} — ${esc(shownHeadline)}" data-alt="${esc(alt)}">
            <img src="${esc(safeAsset(c.image))}" alt="${esc(alt)}" loading="lazy">
            <span class="fig-hint" aria-hidden="true">${esc(t('r_zoom'))}</span>
          </button>
        </figure>
        <div class="case-main">
          ${tabloid ? `<h3 class="case-tabloid" id="case-h-${esc(c.id)}" lang="${briefLang}">${esc(tabloid)}</h3><p class="case-headline case-plain" lang="${briefLang}">${esc(shownHeadline)}</p>` : `<h3 class="case-headline" id="case-h-${esc(c.id)}" lang="${briefLang}">${esc(shownHeadline)}</h3>`}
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
        </div>
      </div>
      <div class="case-extra">
        <div><div class="claim-label">${esc(t('r_timeline'))}</div><ol class="timeline" lang="en">${timeline}</ol></div>
        ${wallets ? `<div><div class="claim-label">${esc(t('r_wallets'))}</div><ul class="wallet-list" lang="en">${wallets}</ul></div>` : ''}
        ${recheck}
      </div>
      <footer class="case-foot">
        <div class="case-links">${links}${scanBtn}</div>
        <p class="case-disclaimer" lang="en">${esc(c.disclaimer || '')}</p>
      </footer>
    </article>`;
  }

  function renderReceipts() {
    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('r_crumb'))}</span></nav>
    <div class="view-head">
      <div>
        <h1 class="view-title" id="h-receipts">${esc(t('r_title'))} <span class="tag tag-navy">${esc(t('r_tag'))}</span></h1>
        <p class="view-sub">${esc(t('r_sub'))} <span class="src-note">${esc(t('r_src_note'))}</span></p>
      </div>
    </div>
    <div class="tools">
      <form class="rcpt-search" id="receipt-search-form" role="search" autocomplete="off">
        <label class="sr-only" for="receipt-search">${esc(t('r_search_label'))}</label>
        <input id="receipt-search" type="search" placeholder="${esc(t('r_search_ph'))}" enterkeyhint="search">
      </form>
      <div class="fchips" id="receipt-filters" role="group" aria-label="${esc(t('r_filter_label'))}">
        <button class="fchip" type="button" data-filter="ALL">${esc(t('r_f_all'))} <span>0</span></button>
        <button class="fchip" type="button" data-filter="VERIFIED">${esc(t('r_f_verified'))} <span>0</span></button>
        <button class="fchip" type="button" data-filter="TRACKING">${esc(t('r_f_tracking'))} <span>0</span></button>
        <button class="fchip" type="button" data-filter="PLAYBOOK">${esc(t('r_f_playbook'))} <span>0</span></button>
      </div>
      <span class="rcpt-count" id="receipt-count" role="status" aria-live="polite"></span>
    </div>
    <div id="receipt-list" class="case-list"></div>
    <p id="receipt-empty" class="empty-state" hidden>${t('r_empty')}</p>`;
  }

  function renderReceiptList() {
    const list = $('#receipt-list'); if (!list) return;
    const cases = (state.receipts && state.receipts.cases) || [];
    const q = state.receiptQuery.trim().toLowerCase();
    const filtered = cases.filter((c) => {
      if (state.receiptFilter !== 'ALL' && c.status !== state.receiptFilter) return false;
      if (!q) return true;
      return caseHaystack(c).indexOf(q) !== -1;
    });
    const counts = { ALL: cases.length };
    cases.forEach((c) => { counts[c.status] = (counts[c.status] || 0) + 1; });
    $$('#receipt-filters .fchip').forEach((ch) => {
      const f = ch.dataset.filter;
      const on = f === state.receiptFilter;
      ch.classList.toggle('is-active', on);
      ch.setAttribute('aria-pressed', String(on));
      const s = ch.querySelector('span');
      if (s) s.textContent = String(counts[f] != null ? counts[f] : 0);
    });
    const countEl = $('#receipt-count');
    if (countEl) countEl.textContent = t('r_count', { shown: filtered.length, total: cases.length });
    const empty = $('#receipt-empty');
    if (empty) empty.hidden = filtered.length > 0;
    list.innerHTML = filtered.map(caseCardHtml).join('');
  }

  /* ═════════════════════════ LEDGER ═════════════════════════ */
  function renderLedger() {
    const start = Date.UTC(2026, 11, 22, 0, 0, 0);
    const days = Math.max(0, Math.floor((Date.now() - start) / 86400000));
    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('l_crumb'))}</span></nav>
    <div class="view-head">
      <div>
        <h1 class="view-title" id="h-ledger">${esc(t('l_title'))}</h1>
        <p class="view-sub">${esc(t('l_sub'))}</p>
      </div>
    </div>
    <aside class="aa-callout" role="note" aria-labelledby="aa-seal">
      <span class="aa-seal" id="aa-seal">${esc(t('aa_seal'))}</span>
      <p class="aa-text">${esc(t('aa_text'))}</p>
    </aside>
    <div class="two-col ledger-top">
      <section class="panel" aria-labelledby="cost-title">
        <div class="panel-head"><h2 class="panel-title" id="cost-title">${esc(t('l_cost_title'))} <small>${esc(t('l_cost_sub'))}</small></h2><span class="panel-tag">${esc(t('l_cost_tag'))}</span></div>
        <div class="table-wrap"><table class="cost-table">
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
      </section>
      <section class="panel" aria-labelledby="bill-l-title">
        <div class="panel-head"><h2 class="panel-title" id="bill-l-title">${esc(t('l_bill_title'))} <small>${esc(t('l_bill_sub'))}</small></h2><span class="panel-tag">${esc(t('l_bill_tag'))}</span></div>
        <div class="bill-big">$0.00</div>
        <div class="bill-cap">${esc(t('l_bill_cap'))}</div>
        <div class="bill-meta">${t('l_bill_meta', { d: days })}</div>
        <div class="vs-row"><span class="vs-label">MEMEIPHQ</span><span class="vs-bar"><i class="vs-fill-low"></i></span><b>$0.00/day</b></div>
        <div class="vs-row"><span class="vs-label">${esc(t('bill_vs_ai'))}</span><span class="vs-bar vs-bar-dark"><i class="vs-fill-full"></i></span><b>$235/day</b></div>
        <p class="vs-note">${esc(t('bill_vs_note'))}</p>
      </section>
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
    </section>`;
  }

  /* ═════════════════════════ LOCKED COIN pages ═════════════════════════ */
  function lockedCoinCardHtml(c) {
    return `
    <nav class="crumb" aria-label="${esc(t('breadcrumb'))}"><a href="#home" data-nav="home">${esc(t('nav_home'))}</a><span class="sep" aria-hidden="true">/</span><span aria-current="page">${esc(t('coin_no', { n: c.n }))}</span></nav>
    <div class="sealed-card coin-locked-page">
      <div class="lock" aria-hidden="true">${LOCK_BIG}</div>
      <div>
        <span class="sealed-no">${esc(t('coin_no', { n: c.n }))}</span>
        <h1 class="sealed-title" id="h-${c.view}">${esc(t('coin_locked'))}</h1>
        <p>${t('coin_body')}</p>
        <p class="coin-release-line">${esc(t('coin_release'))}</p>
      </div>
    </div>`;
  }

  function renderCoin(view) {
    const c = COINS.find((x) => x.view === view);
    return c ? lockedCoinCardHtml(c) : '';
  }

  /* ───────────── view rendering / navigation ───────────── */
  const VIEW_RENDERERS = {
    home: renderHome, feed: renderFeed, receipts: renderReceipts, lab: renderLab, drop: renderDrop,
    weather: renderWeather, ledger: renderLedger,
    coin1: renderCoin, coin2: renderCoin, coin3: renderCoin, coin4: renderCoin, coin5: renderCoin, coin6: renderCoin,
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
    if (view === 'receipts') renderReceiptList();
  }

  function invalidateAll() { Object.keys(renderedKey).forEach((k) => { delete renderedKey[k]; }); }
  function rerenderPreviouslyRendered() {
    const had = Object.keys(renderedKey);
    invalidateAll();
    if (!state.loaded) return;
    VIEWS.forEach((v) => { if (v === state.view || had.includes(v)) renderView(v, true); });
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
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_weather')} — MIHQ WEATHER`, view: 'weather', keys: 'weather 날씨 hq mihq memeiphq weather forecast 예보 채점 board 天气 予報 天気' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_receipts')} — PROMISE vs CHAIN`, view: 'receipts', keys: 'receipt receipts 영수증 promise chain db 收据 領収書 领収書' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_ledger')} — ${t('l_title')}`, view: 'ledger', keys: 'ledger 원장 cost 비용 헌법 constitution jupiter lock public wallet 투명 账本 台帳' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_feed')} — THE FEED`, view: 'feed', keys: 'feed 피드 the feed lines links 소식 动态 フィード' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_lab')} — ${t('lab_sealed_title')}`, view: 'lab', keys: 'lab 짤 짤방 meme memes gallery 갤러리 hq mihq memeiphq lab 52 梗图 ミーム 画廊' },
      { type: 'page', typeLabel: t('tag_page'), label: `${t('nav_drop')} — DROP`, view: 'drop', keys: 'drop 제보 tip tips drop box 제보함 tip market 소재 投递 投遞 ネタ ドロップ' },
    ];
    COINS.forEach((c) => {
      items.push({
        type: 'coin', typeLabel: t('tag_coin'), n: c.n,
        label: t('coin_no', { n: c.n }), sub: t('coin_release'),
        keys: [`coin ${c.n} 0${c.n} ${t('coin_no', { n: c.n })} ${t('coin_locked')} ${t('coin_release')} locked`].join(' '),
      });
    });
    ((state.receipts && state.receipts.cases) || []).forEach((c) => {
      items.push({
        type: 'case', typeLabel: t('tag_case'),
        label: `#${c.id} ${c.subject}${c.token ? ' ' + c.token : ''} — ${caseTabloid(c)}`,
        view: 'receipts', caseId: c.id, keys: `#${c.id} ${caseHaystack(c)}`,
      });
    });
    ((state.feed && state.feed.items) || []).forEach((f) => {
      items.push({
        type: 'feed', typeLabel: t('tag_feed'),
        label: `[${tagLabel(f.tag)}] ${feedText(f)}`.slice(0, 96), sub: f.source, view: 'feed',
        keys: `${f.tag} ${f.en} ${f.ko || ''} ${f.zh || ''} ${f.ja || ''} ${f.source} ${f.date}`,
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
    if (r.type === 'coin') { announce(t('coin_announce', { n: r.n })); closeSuggest(); return; }
    closeSuggest();
    const input = $('#portal-search'); if (input) input.blur();
    if (r.type === 'case') { openCase(r.caseId); return; }
    if (r.view) setView(r.view, { focus: false });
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
    state.receiptFilter = 'ALL';
    state.receiptQuery = '';
    setView('receipts', { focus: false, noScroll: true });
    const rs = $('#receipt-search'); if (rs) rs.value = '';
    renderReceiptList();
    const el = document.getElementById('case-' + id);
    if (el) {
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

  function wireEvents() {
    /* global click delegation */
    document.addEventListener('click', (e) => {
      /* nav (any element with data-nav) */
      const navEl = e.target.closest('[data-nav]');
      if (navEl) {
        e.preventDefault();
        closeDoorsMenu(false); closeDialogs(); closeSuggest();
        setView(navEl.dataset.nav, { focus: true });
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
      /* receipt filter chips */
      const fchip = e.target.closest('.fchip[data-filter]');
      if (fchip) { state.receiptFilter = fchip.dataset.filter; renderReceiptList(); return; }
      /* v4: drop filters · ticker */
      const dcat = e.target.closest('.drop-chip[data-dcat]');
      if (dcat) { state.dropCat = dcat.dataset.dcat; renderView('drop', true); const el = $('#dcat-' + state.dropCat); if (el) el.focus(); return; }
      const dst = e.target.closest('.drop-chip[data-dstatus]');
      if (dst) { state.dropStatus = dst.dataset.dstatus; renderView('drop', true); const el = $('#dst-' + state.dropStatus); if (el) el.focus(); return; }
      if (e.target.closest('#ticker-pause')) { toggleTicker(); return; }
      /* weather live */
      if (e.target.closest('#weather-live-btn')) { fetchLiveWeather(); return; }
      /* data-action buttons */
      const act = e.target.closest('[data-action]');
      if (act) {
        const a = act.dataset.action;
        if (a === 'open-case') { openCase(act.dataset.case); return; }
        if (a === 'lightbox') {
          const dlg = $('#lightbox'); const img = $('#lightbox-img'); const cap = $('#lightbox-cap');
          if (dlg && img && cap) {
            state.lightboxIdx = null;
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
        /* ── v4 actions ── */
        if (a === 'coin-locked') { announce(t('coin_announce', { n: act.dataset.coin || '01' })); closeDoorsMenu(false); return; }
        if (a === 'drop-open') { openDropDialog(); return; }
        if (a === 'drop-copy') {
          const v = validateDrop();
          if (!v.ok) { setDropMessage(v.key, true); return; }
          copyText(tipTemplate(v.cat, v.url, v.note, v.credit)).then((ok) => setDropMessage(ok ? 'drop_my_copied' : 'drop_my_copy_fail', !ok));
          return;
        }
        if (a === 'drop-save') {
          const v = validateDrop();
          if (!v.ok) { setDropMessage(v.key, true); return; }
          const q = dropQueue();
          q.unshift({ id: 'q-' + Date.now().toString(36) + Math.floor(Math.random() * 1000), cat: v.cat, url: v.url, note: v.note, credit: v.credit, at: new Date().toISOString() });
          saveDropQueue(q);
          const dlg = $('#drop-dialog'); if (dlg && dlg.open) dlg.close();
          if (state.view === 'drop') renderView('drop', true);
          announce(t('drop_my_saved'));
          return;
        }
        if (a === 'drop-queue-copy') {
          const d = dropQueue().find((x) => x.id === act.dataset.id); if (!d) return;
          copyText(tipTemplate(d.cat, d.url, d.note, d.credit)).then((ok) => {
            const msg = t(ok ? 'drop_my_copied' : 'drop_my_copy_fail');
            const fb = $('#drop-feedback'); if (fb) { fb.textContent = msg; fb.classList.toggle('is-err', !ok); }
            announce(msg);
          });
          return;
        }
        if (a === 'drop-queue-remove') {
          const q = dropQueue().filter((x) => x.id !== act.dataset.id);
          saveDropQueue(q);
          if (state.view === 'drop') renderView('drop', true);
          announce(t('drop_my_removed'));
          return;
        }
      }
      /* click outside doors menu */
      if (!e.target.closest('.doors-wrap')) closeDoorsMenu(false);
    });

    /* dialog backdrop closer */
    ['lightbox', 'doors-sheet', 'shortcuts-dialog', 'drop-dialog'].forEach((id) => {
      const dlg = document.getElementById(id);
      if (!dlg) return;
      dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    });
    const lbDlg = document.getElementById('lightbox');
    if (lbDlg) lbDlg.addEventListener('close', () => { state.lightboxIdx = null; });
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
        e.preventDefault(); const pi = $('#portal-search'); if (pi) { pi.focus(); pi.select(); }
        return;
      }
      if (e.key === 'Escape') {
        const box = $('#search-suggest'); if (box && !box.hidden) closeSuggest();
        const menu = $('#doors-menu'); if (menu && !menu.hidden) closeDoorsMenu(true);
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
      if (e.target && e.target.id === 'receipt-search') { state.receiptQuery = e.target.value; renderReceiptList(); }
      if (e.target && e.target.closest && e.target.closest('#drop-form')) { updateDropIntent(); const err = $('#drop-err'); if (err) err.textContent = ''; }
    });
    document.addEventListener('change', (e) => {
      if (e.target && e.target.id === 'lang-select') { setLang(e.target.value); return; }
      if (e.target && e.target.closest && e.target.closest('#drop-form')) { updateDropIntent(); const err = $('#drop-err'); if (err) err.textContent = ''; }
    });
    document.addEventListener('submit', (e) => {
      if (e.target && e.target.id === 'receipt-search-form') e.preventDefault();
      if (e.target && e.target.id === 'drop-form') { e.preventDefault(); updateDropIntent(); }
    });

    /* hash change */
    window.addEventListener('hashchange', () => {
      const v = (window.location.hash || '').replace('#', '');
      if (VIEWS.includes(v) && v !== state.view) setView(v, { keepHash: true, focus: false });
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

    /* theme: saved choice → prefers-color-scheme (already applied by theme-init.js) → light */
    const savedTheme = storeGet(STORE.theme, null);
    state.themeUserSet = savedTheme === 'dark' || savedTheme === 'light';
    const dockedTheme = document.documentElement.dataset.theme;
    const sysDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    state.theme = state.themeUserSet ? savedTheme : (dockedTheme === 'dark' || sysDark ? 'dark' : 'light');
    applyTheme(state.theme);
    if (window.matchMedia) {
      try {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        if (mq.addEventListener) mq.addEventListener('change', (ev) => { if (!state.themeUserSet) applyTheme(ev.matches ? 'dark' : 'light', { persist: false, announce: false }); });
      } catch (e) { /* older browser */ }
    }

    applyStaticI18n();
    wireEvents();
    updateTopbarClock();
    window.setInterval(updateTopbarClock, 30000);

    try {
      const [wRes, rRes, fRes] = await Promise.all([
        window.fetch('data/weather_history.json', { cache: 'no-store' }),
        window.fetch('data/receipts.json', { cache: 'no-store' }),
        window.fetch('data/feed.json', { cache: 'no-store' }),
      ]);
      if (!wRes.ok || !rRes.ok) throw new Error('data load failed');
      state.weather = await wRes.json();
      state.receipts = await rRes.json();
      state.feed = fRes.ok ? await fRes.json() : { items: [] };
    } catch (err) {
      const main = $('#main');
      if (main) main.insertAdjacentHTML('afterbegin', '<p class="empty-state" role="alert">Could not load data — serve this folder over HTTP (python3 -m http.server). / 데이터를 불러오지 못했습니다 — 로컬 HTTP 서버로 열어 주세요.</p>');
      return;
    }
    state.loaded = true;
    state.tickerPaused = !!storeGet(STORE.ticker, false);
    buildSearchIndex();
    renderChrome();

    const initial = (window.location.hash || '').replace('#', '');
    const startView = VIEWS.includes(initial) ? initial : 'home';
    setView(startView, { keepHash: true, noScroll: true, focus: false });
    // make sure the home view is rendered (it may be off-screen) so switching back is instant
    renderView('home', false);
    updateNavCurrent();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
