# MEMEIPHQ — MIHQ HUB · 공개 배포본 (v4.8)

`@memeiphq` 단일 허브 정적 사이트의 **외부 배포용 클린 빌드**입니다.
서버 0 · 빌드 0 · 추적 0 · 로그인 0 · 댓글 0 · 운영비 **$0.00/day**.

## 이번 버전(v4.8)에 담긴 것

- **홈 히어로 A/B 테마 (v4.8)**
  - **기본 테마 = A안(다크 네온)**: 최초 방문(`localStorage` 미저장) 시 다크가 기본. 상단 토글로 `라이트(B안)` ↔ `다크(A안)` 즉시 전환·저장.
  - 두 테마 모두 큰 **`02번 MIHQ` 공식 배지**(`assets/02_memeiphq_stacked_badge.png`) + 노란 글로우 + 헤드라인 + CTA 2개(`오늘의 영수증 보기 →`, ` Follow @memeiphq`) + 슬로건 마퀴 + `● LIVE` 상태 점 + `24H SCOREBOARD` 카운트업 미리보기.
  - 헤드라인: KR `헛소리는 팩폭하고, 남는 건 숫자뿐.` · EN `WE ROAST CRYPTO HYPE.` · ZH `戳破吹牛，只留数据。` · JA `誇張はツッコミ、残るのは数字だけ。`
  - 서브: KR `2%만 보유 · 에어드랍 0 · 98%는 시장 몫` · EN `2% kept · 0 airdrops · 98% yours.`
  - 살아있는 모션: 배지 둥둥 부유(`v48floaty`), 노란 글로우 호흡(`v48breathe`), 마퀴 무한 흐름(`v48marq`), `● LIVE` 깜빡임, `24H SCOREBOARD` 숫자 0 → 실측값 카운트업(`initCountUps`, `prefers-reduced-motion` 존중).
  - 문구 교정: `"과장은 굽고"` 같은 어색한 직역은 사이트 어디에도 쓰지 않습니다.
  - 옛 상단 뉴스 티커(가로 띠)는 새 슬로건 마퀴로 대체해 제거.
- **5칸 내비게이션 완전 통일 (데스크톱 상단 = 모바일 하단)**
  - KR `홈 · 피드 · 성적표 · MIHQ 코인 · 더보기` · EN `Home · Feed · Scoreboard · MIHQ Coins · More` · ZH `首页 · 动态 · 成绩单 · MIHQ 迷因币 · 更多` · JA `ホーム · フィード · 成績表 · MIHQ コイン · もっと`
  - 390 / 360 / 320px × 4개국어 전부 한 줄 유지 · 말줄임/겹침 0.
- **5번째 탭 「성적표」(`#scoreboard`)**
  - 탭 맨 위 고정 1줄: `MIHQ 코인은 2%만 보유합니다 — 1% 12개월 락 + 1% 공개 지갑 · 에어드랍 0 · 98%는 시장 몫` + `MIHQ 코인 보기 →` CTA.
  - 실측 회차(`data/scoreboard.json`의 `rows`) + 내일 09:00 예고(`today_picks`) + 홍보 원글 캡처 3장(`loading="lazy"`) + `홍보 원글 보기 ↗` 링크(`rel="noopener noreferrer"`).
  - 실시간 가격·차트·전체 토큰 순위·정렬/필터/검색/계산기 **0건** — 하루 3줄 핵심만.
  - 기존 면책문 + `@memeiphq DM` 삭제·정정 창구 유지.
  - **피드와 중복 0**: `#feed`에 흡수돼 있던 `24H SCOREBOARD` 아카이브와 `성적표` 필터 칩을 `#scoreboard` 전용 탭으로 완전 이관. `#feed`는 영수증 박제 + 비공개 제보(`#feed-tip`) 전용.
  - 홈에는 오늘의 1장 요약(`24H SCOREBOARD` 미리보기) + `성적표 전체 보기 →` 링크만 연결.
- **4개국어 전수 자연 번역 검수 (v4.8)**
  - i18n **311키 × 4개국어(EN · KR · 中文 · 日本語)** — 키 완전 일치, 누락·빈값·플레이스홀더 불일치 0.
  - 직역투·어색한 어투를 현지 표현으로 교정(예: `1000배 최소` → `최소 1000배`, `제로 덤핑` → `덤핑 없음`, `타블로이드 데스크` → 자연스러운 설명, `오늘의 청구서` → `오늘의 운영비 청구서`, `흥정 없음` → `억지 홍보 없음`).
  - `data/receipts.json` · `data/feed.json`의 번역문도 함께 교정(원문 인용·티커·수치·출처 링크는 그대로).
- **법적·보안·품질**
  - 6대장 이름·티커·캐릭터·실루엣 유출 **0건**, 금지/단정어 신규 증가 **0건**, `ainn` 0건(`mainnav` 제외).
  - 로컬 Playwright QA(데스크톱 1280 + 모바일 390/360/320 × 4개국어 × 다크(A)/라이트(B) × 5탭) 에러 0 · 가로 넘침 0 · 겹침 0 · `"과장은 굽고"` 0건.

## 기존 기능 (v4.7에서 유지)

- **홈**: A/B 히어로 → `24H SCOREBOARD` 미리보기(카운트업 + 성적표 전체 보기) → 오늘의 영수증 1장 → 한눈에 보는 숫자 띠(날씨 · 원장 · MIHQ 코인).
- **피드(`#feed`)**: PROMISE vs CHAIN 영수증 전체(`#001`~`#003`, 사진·약속·측정값·타임라인·지갑·원문 링크), 검색 1개, `MIHQ 하우스 룰`, 맨 아래 `#feed-tip` 비공개 제보.
- **MIHQ 코인(`#coins`)**: 대각선 크림 빗금 `LOCKED` 카드 6장(`COIN #01~#06` · `Release date: TBD` · 실루엣 0 · 힌트 0 · 티커 0), 카드 클릭 시 인라인 상세 패널 + 짤방 금고.
- **더보기**: `MIHQ WEATHER` · `투명 원장` · `비공개 제보` 3개.
- **동적 상단바**: `TODAY` = `data/receipts.json` 최신 영수증, `NEXT` = `data/scoreboard.json`의 `meta.reference_time_kst` 기준 다음 09:00 회차.
- **옛 해시 리다이렉트**: `#receipts` → `#feed` · `#lab` → `#coins` · `#coin1`~`#coin6` → `#coins` · `#drop`/`#feed-tip` → `#feed` + `#feed-tip`.

## 로컬에서 보기

```bash
cd site_memeiphq_v4_public
python3 -m http.server 8000
# http://localhost:8000             → 기본(EN, 다크 A)
# http://localhost:8000/?lang=ko    → 한국어
# http://localhost:8000/?lang=zh    → 中文(简体)
# http://localhost:8000/?lang=ja    → 日本語
# http://localhost:8000/#feed       → 피드 (영수증 + 비공개 제보)
# http://localhost:8000/#scoreboard → 성적표 (실측 회차 + 내일 09:00 예고 + 홍보 원글 3장)
# http://localhost:8000/#coins      → MIHQ 코인 (6 LOCKED 카드)
# http://localhost:8000/#weather    → MIHQ WEATHER
# http://localhost:8000/#ledger     → TRANSPARENT LEDGER
```

> `index.html`을 파일로 직접 열면(`file://`) JSON `fetch`와 CSP가 막힙니다. 반드시 HTTP로 여세요.

## 폴더 구조

```
site_memeiphq_v4_public/
├─ index.html                    # 셸 + CSP + OG/Twitter + manifest + 라이트박스/비공개 제보/단축키 dialog (뷰 6: home·feed·scoreboard·coins·weather·ledger)
├─ theme-init.js                 # 페인트 전 테마 결정 (hq_v4_theme → 미저장 시 dark)
├─ styles.css                    # 토큰/컴포넌트 + v4.8 A/B 히어로·마퀴·성적표 미리보기·pledge bar
├─ app.js                        # 렌더러 (홈 히어로·피드·성적표·MIHQ Coins·Weather·Ledger·카운트업·동적 상단바)
├─ manifest.webmanifest · robots.txt · sitemap.xml
├─ data/
│  ├─ feed.json                  # 피드 한 줄 3줄 (원문 링크 · FACT/JOKE · 4개국어)
│  ├─ receipts.json              # 영수증 3건 + tabloid/stamp/update + i18n
│  ├─ scoreboard.json            # 24H SCOREBOARD (rows · today_picks + promo_capture·promo_note·promo_url)
│  └─ weather_history.json       # 실측 날씨 스냅샷 · 자체 채점 예보
├─ assets/
│  ├─ 02_memeiphq_stacked_badge.png · fonts/ · hq_logo.webp · hq_stamp.webp · favicon/앱 아이콘 · og_image.png
│  ├─ receipt_001.webp ~ receipt_003.webp
│  └─ scoreboard/2027-01-01-*.png # today_picks 홍보 원글 캡처 3장
├─ scripts/snapshot_weather.py   # 날씨 스냅샷 로컬 스크립트 (stdlib, $0)
└─ .github/workflows/snapshot.yml.example # 하루 2회 스냅샷 템플릿 (미등록 — .example 확장자라 실행 안 됨)
```

## 클린 빌드 원칙

- 6종 코인의 이름·티커·캐릭터·동물·힌트와 짤 관련 파일·경로·메타데이터는 **이 폴더에 0건**입니다.
- 공개 화면의 6장 카드와 인라인 상세 패널의 짤방 금고는 대각선 크림 빗금 + 자물쇠 + `LOCKED` + `COIN #01~#06 · Release date: TBD`만 표시합니다.

## 배포 메모

- **라이브**: `https://memeiphq.github.io/` (GitHub Pages · `memeiphq/memeiphq.github.io` `main`).
- **정적 호스팅**: GitHub Pages / Cloudflare Pages 무료 티어.

## 동작 메모

- **모드**: 공개 화면 하나만 존재합니다. (`?mode=`, 모드 토글 없음)
- **뷰 (6)**: `home` · `feed` · `scoreboard` · `coins` · `weather` · `ledger` — 내비 5칸은 `home · feed · scoreboard · coins` + `more`(weather/ledger/tip).
- **테마**: 최초 방문 **다크(A안)** 기본 → `Light | Dark` 버튼 또는 `t` 즉시 전환·저장(`hq_v4_theme`). 라이트 = 크림·네이비(B안).
- **언어**: EN · KR · 中文(zh-Hans) · 日本語 전면 전환(`l` 순환, 4버튼 또는 모바일 `<select>`, `?lang=`). `hq_v4_lang` 저장.
- **저장값**: `localStorage`에 저장하는 것은 `hq_v4_lang` · `hq_v4_theme` 2개뿐입니다(추적·계정·쿠키·카운터 없음).
- **단축키**: `/`·`Ctrl/⌘K` 검색, `t` 테마, `l` 언어 순환, `?` 도움말, `Esc` 닫기.
- **CSP**: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.geckoterminal.com https://api.dexscreener.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-src 'none'; worker-src 'none'` — 인라인 스타일 0, 외부 요청은 무료 공개 API(GeckoTerminal · DexScreener)뿐.
- **동적 상단바**: `TODAY` = 최신 영수증(`receipts.json`)의 id·토큰/핸들·목표 대비 비율, `NEXT` = `scoreboard.json`의 `meta.reference_time_kst` 기준 다음 회차 날짜·시각. 새 데이터가 들어오면 코드 수정 없이 자동으로 바뀝니다.
