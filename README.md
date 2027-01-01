# MEMEIPHQ — MIHQ HUB · 클린 배포본 (v4.7 public)

`@memeiphq` 단일 허브 정적 사이트의 **외부 배포용 클린 빌드**입니다.
서버 0 · 빌드 0 · 추적 0 · 로그인 0 · 댓글 0 · 운영비 **$0.00/day**.

## 이 폴더에 담긴 것

- **내비게이션 4칸 통일 (v4.6)**: 데스크톱 상단 = 모바일 하단 = 같은 이름·같은 순서. `홈 · 피드 · MIHQ 코인 · 더보기` / `Home · Feed · MIHQ Coins · More` / `首页 · 动态 · MIHQ 迷因币 · 更多` / `ホーム · フィード · MIHQ コイン · もっと`. 독립 `영수증` 탭은 피드로 흡수해 제거(데스크톱 상단·모바일 더보기·검색·푸터 모두).
- **홈 (v4.6 · 오늘의 1면만)**: ① 오늘의 영수증 **1장**(최신 영수증, `영수증 열기` → 피드의 해당 카드 / `영수증 전체` 1개) ② **오늘 09:00 `24H SCOREBOARD` 1장** ③ **요약 숫자 띠 1줄** — `MIHQ WEATHER` / `TRANSPARENT LEDGER` / `MIHQ COINS` 각각 더보기·원장·코인으로 이동 ④ `Follow @memeiphq` 버튼.
- **`피드`(`#feed`) (v4.6 → v4.7 · 박제 전체 = 영수증 + 지난 성적표 통합)**: 영수증 카드 전체(`#001`~`#003`, 사진·약속·측정값·타임라인·지갑·원문 링크)와 **`24H SCOREBOARD` 아카이브**를 날짜순으로 박제. `feed.json` 한 줄 3줄은 각 영수증 카드의 **한 줄**(스탬프 + 한 줄 + 원문 링크)로 흡수. 필터 칩은 **`전체 · 영수증 · 성적표`** 3개, 검색창 1개, `MIHQ 하우스 룰`, 맨 아래 `#feed-tip` 비공개 제보.
- **`24H SCOREBOARD` (v4.3 → v4.7)**: `data/scoreboard.json`의 `rows`(티커 · 고점 대비 % · 현재 시총)를 홈 카드(오늘)와 피드 아카이브(날짜순)로 렌더. 기준은 매일 09:00 KST 고정 스냅샷(`meta.reference_time_kst`)이고, 첫 회차처럼 09:00이 아닌 실측 시각은 `meta.as_of_kst`·`meta.first_round`로 정직하게 표기. 각 행의 선택 필드 `promo_capture`(같은 사이트 상대경로 `assets/scoreboard/…`만 허용) · `promo_note`(홍보 원글 1줄 요약) · **`promo_url`(원문 링크 → `홍보 원글 보기 ↗`, `target=_blank rel="noopener noreferrer"`)** 가 있으면 그 행 아래에 홍보 원글 블록이 붙고, 비어 있으면 자동으로 숨는다. **`today_picks`**(다음 09:00 KST 재측정 예약분)는 피드 성적표 아래 **`다음 09:00 KST 성적표 예약 N종`** 블록으로 렌더 — 코인별 홍보 캡처 3장 + 원문 링크까지 전부 화면에 보인다. 사실·공익 목적 면책 1줄(4개국어) 포함.
- **상단바 · 하단 (v4.7 · 데이터에서 자동 계산)**: `TODAY` 줄은 **`data/receipts.json` 최신 영수증**(id · 토큰/핸들 · 측정값의 `…% of the $… target` 비율)에서, `NEXT` 줄은 **`data/scoreboard.json`의 `meta.reference_time_kst`** 로 계산한 다음 09:00 회차 날짜(`NEXT · 01-02 09:00 KST SCOREBOARD`)에서 매번 만들어집니다 — 새 영수증(`#004`)이나 새 성적표가 들어오면 코드 수정 없이 자동 갱신(4개국어). 상단 표기 버전 `v4.7`.
- **`MIHQ 코인` 탭 (v4.5 → v4.7)**: 대표 제목(H1) `MIHQ Original Meme Coin Series` / `MIHQ 전용 밈코인 시리즈` / `MIHQ 原创迷因币系列` / `MIHQ 専用ミームコインシリーズ`, 부제 4개국어. 대각선 크림 빗금 `LOCKED` 카드 6장(`COIN #01~#06` · `Release date: TBD` · 실루엣 0 · 힌트 0 · 티커 0), 카드를 누르면 그 자리에서 인라인 상세 패널(잠금 안내 + 해당 코인 짤방 금고)이 열리고 **열려 있는 동안에는 아래 공용 짤방 금고 패널이 자동으로 숨겨져 같은 안내가 두 번 나오지 않는다**. 코인 상세 6페이지(`#coin1`~`#coin6`)는 제거, 옛 주소는 `#coins`로 리다이렉트. 카드에서 중복 `LOCKED` 배지 제거(자물쇠 + 도장 1개).
- **`더보기`(`More` 시트/드롭다운)**: `MIHQ WEATHER` · `투명 원장` · `비공개 제보` 3개만(메뉴와 모바일 시트가 같은 `MORE_ITEMS` 목록 하나를 공유).
- **비공개 제보 (v4.2 · `THE FEED` 맨 아래 `#feed-tip`)**: `+ 비공개 제보하기` 섹션 → 제보 폼 → 비공개 메모 복사 + X `@memeiphq` DM 링크. 공개 제보 대기 목록·공개 트윗 인텐트 없음(정적 페이지라 서버 전송 없음).
- **`MIHQ WEATHER` 일일 마켓 날씨 보드(무료 공개 API)**: 추세선 + 거래량 분포 차트 + 통계 카드 + 자체 채점표(`grade-miss`/`grade-open` 색상 정상 적용 — v4.6까지 대문자 클래스 불일치로 색이 빠져 있던 버그 수정) + 정의 + 스냅샷 기록(넓은 열에 배치해 가로 잘림 해결) + 기저율. 같은 분포를 두 번 그리던 `오늘의 분포` 막대 패널 제거.
- **`TRANSPARENT LEDGER`** 투명 원장(운영비 표·오늘의 청구서·1% + 1% 헌법·지갑 3개). 제목/브레드크럼 한국어 번역 누락 수정.
- **푸터 (v4.7)**: 실제 동작과 맞춘 설명 — `이 브라우저에는 언어·테마·티커 멈춤 설정만 저장됩니다(localStorage)` (없던 '카운터' 문구 삭제), 데이터 출처에서 쓰지 않는 `RugCheck · congress.gov` 삭제. 잠긴 코인 6개 칩을 반복하던 `MIHQ NETWORK` 줄은 코인 탭과 중복이라 제거.
- **옛 해시 리다이렉트**: `#receipts` → `#feed` · `#lab` → `#coins` · `#coin1`~`#coin6` → `#coins`(코인 상세 인라인 펼침) · `#drop`/`#feed-tip` → `#feed` + `#feed-tip`.
- **4개국어** `EN | KR | 中文 | 日本語` · **라이트 / 다크** 모드 · **i18n 303키 × 4언어**(누락 0 · 빈값 0 · 플레이스홀더 불일치 0 · 미사용 0).

## 로컬에서 보기

```bash
cd site_memeiphq_v4_public
python3 -m http.server 8000
# http://localhost:8000             → 기본(EN, 공개 화면)
# http://localhost:8000/?lang=ko    → 한국어
# http://localhost:8000/?lang=zh    → 中文(简体)
# http://localhost:8000/?lang=ja    → 日本語
# http://localhost:8000/#feed       → THE FEED (영수증 + 24H 성적표 아카이브 · 예약 3종 · 필터 전체/영수증/성적표 · 맨 아래 #feed-tip)
# http://localhost:8000/#coins      → MIHQ 코인 (6 LOCKED 카드 · 카드 클릭 시 인라인 상세 + 짤방 금고)
# http://localhost:8000/#weather    → MIHQ WEATHER
# http://localhost:8000/#ledger     → TRANSPARENT LEDGER
# http://localhost:8000/#receipts   → 옛 Receipts 링크 → #feed 로 리다이렉트
# http://localhost:8000/#coin1      → 옛 COIN #01 링크 → #coins 로 리다이렉트 (코인 #01 카드 펼침)
# http://localhost:8000/#lab        → 옛 LAB 링크 → #coins 로 리다이렉트
# http://localhost:8000/#drop       → 옛 DROP 링크 → #feed #feed-tip 으로 리다이렉트
```

> `index.html`을 파일로 직접 열면(`file://`) JSON `fetch`와 CSP가 막힙니다. 반드시 HTTP로 여세요.

## 폴더 구조

```
site_memeiphq_v4_public/
├─ index.html                    # 셸 + CSP + OG/Twitter + manifest + 티커 + 라이트박스/비공개 제보/단축키 dialog (뷰 5: home·feed·coins·weather·ledger)
├─ theme-init.js                 # 페인트 전 테마 결정 (hq_v4_theme → OS → light)
├─ styles.css                    # 토큰/컴포넌트 + 타블로이드 스탬프·티커·봉인 코인 카드·비공개 제보·홈 숫자 띠·인라인 코인 상세·예약 3종 (v4.7에서 미사용 레거시 규칙 정리)
├─ app.js                        # 렌더러 (홈·Feed+비공개 제보·MIHQ Coins 인라인 상세+짤방 금고·Weather·Ledger·동적 상단바)
├─ manifest.webmanifest · robots.txt · sitemap.xml
├─ data/
│  ├─ feed.json                  # 피드 한 줄 3줄 (원문 링크 · FACT/JOKE · 4개국어) → 각 영수증 카드의 한 줄로 흡수
│  ├─ receipts.json              # 영수증 3건 + tabloid/stamp/update + i18n
│  ├─ scoreboard.json            # 24H SCOREBOARD (rows · today_picks: ticker·name·mcap_usd·from_high_pct + 선택 promo_capture·promo_note·promo_url)
│  └─ weather_history.json       # 실측 날씨 스냅샷 · 자체 채점 예보
├─ assets/
│  ├─ fonts/ · hq_logo.webp · hq_stamp.webp · favicon/앱 아이콘 · og_image.png
│  ├─ receipt_001.webp ~ receipt_003.webp
│  └─ scoreboard/2027-01-01-*.png # today_picks 홍보 원글 캡처 3장
├─ scripts/snapshot_weather.py   # 날씨 스냅샷 로컬 스크립트 (stdlib, $0)
├─ .github/workflows/snapshot.yml.example # 하루 2회 스냅샷 템플릿 (미등록 — .example 확장자라 GitHub Actions가 실행하지 않음)
└─ README.md
```

## 클린 빌드 원칙

- 6종 코인의 이름·티커·캐릭터·동물·힌트와 짤 52장 관련 파일·경로·메타데이터는 **이 폴더에 0건**입니다(파일 자체가 없음). 짤방은 `MIHQ 코인` 탭의 `짤방 금고 (발행 시 공개)` 안내로만 존재합니다.
- 데이터 잠금 플래그 파일(`data/config.json`)과 참조되지 않던 PNG 원본(`hq_logo.png`·`hq_stamp.png`)은 v4.7에서 제거했습니다(웹폰트·webp만 사용).
- 공개 화면의 6장 카드와 인라인 상세 패널의 짤방 금고는 대각선 크림 빗금 + 자물쇠 + `LOCKED` + `COIN #01~#06 · Release date: TBD`만 표시합니다.

## 배포 메모

- **라이브**: `https://memeiphq.github.io/` (GitHub Pages · `memeiphq/memeiphq.github.io` `main`).
- **정적 호스팅**: GitHub Pages / Cloudflare Pages 무료 티어. `manifest.webmanifest`가 `application/manifest+json`으로 서빙되는지 확인.
- **스냅샷 워크플로**: `.github/workflows/snapshot.yml.example`은 미등록 템플릿입니다. 실제로 돌리려면 `.yml`로 이름을 바꿔 저장소 `.github/workflows/`에 올리면 하루 2회(00:00·14:00 UTC) 날씨 스냅샷을 커밋합니다. (미등록)

## 동작 메모

- **모드**: 공개 화면 하나만 존재합니다. (`?mode=`, 모드 토글 없음)
- **뷰 (5)**: `home` · `feed` · `coins` · `weather` · `ledger` — 내비 4칸은 `home · feed · coins` + `more`(weather/ledger/tip).
- **테마**: 첫 방문 OS `prefers-color-scheme`, `Light | Dark` 또는 `t` 즉시 저장(`hq_v4_theme`).
- **언어**: EN · KR · 中文(zh-Hans) · 日本語 전면 전환(`l` 순환, 4버튼 또는 모바일 `<select>`, `?lang=`). `hq_v4_lang` 저장.
- **저장값**: `localStorage`에 저장하는 것은 `hq_v4_lang` · `hq_v4_theme` · `hq_v4_ticker_paused` 3개뿐입니다(추적·계정·쿠키·카운터 없음).
- **단축키**: `/`·`Ctrl/⌘K` 검색, `t` 테마, `l` 언어 순환, `?` 도움말, `Esc` 닫기.
- **CSP**: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.geckoterminal.com https://api.dexscreener.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-src 'none'; worker-src 'none'` — 인라인 스타일 0, 외부 요청은 무료 공개 API(GeckoTerminal · DexScreener)뿐.
- **동적 상단바**: `TODAY` = 최신 영수증(`receipts.json`)의 id·토큰/핸들·목표 대비 비율, `NEXT` = `scoreboard.json`의 `meta.reference_time_kst` 기준 다음 회차 날짜·시각. 새 데이터가 들어오면 코드 수정 없이 자동으로 바뀝니다.
