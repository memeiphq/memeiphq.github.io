# MEMEIPHQ — MIHQ HUB · 클린 배포본 (v4.6 public)

`@memeiphq` 단일 허브 정적 사이트의 **외부 배포용 클린 빌드**입니다.
서버 0 · 빌드 0 · 추적 0 · 로그인 0 · 댓글 0 · 운영비 **$0.00/day**.

## 이 폴더에 담긴 것

- **내비게이션 4칸 통일 (v4.6)**: 데스크톱 상단 = 모바일 하단 = 같은 이름·같은 순서. `홈 · 피드 · MIHQ 코인 · 더보기` / `Home · Feed · MIHQ Coins · More` / `首页 · 动态 · MIHQ 迷因币 · 更多` / `ホーム · フィード · MIHQ コイン · もっと`. 옛 `Doors ▾`는 `더보기/More`로 통일, 독립 `영수증` 탭은 피드로 흡수해 제거(데스크톱 상단·모바일 더보기·검색·푸터 모두). 탭 라벨 4개국어 `MIHQ Coins` / `MIHQ 코인` / `MIHQ 迷因币` / `MIHQ コイン`.
- **홈 (v4.6 · 오늘의 1면만)**: ① 오늘의 영수증 **1장**(최신 `#002`, 버튼은 피드의 해당 카드로 이동) ② **오늘 09:00 `24H SCOREBOARD` 1장**(어제 급등 3종 · 선택 `홍보 원글` 캡처 슬롯) ③ **요약 숫자 띠 1줄** — `MIHQ WEATHER`(`$10K+ 8.3% · F-001 MISS +3.3pp`) / `TRANSPARENT LEDGER`(`$0.00/day`) / `MIHQ COINS`(`6개 잠김 · 공개일 미정`) 각각 더보기·원장·코인으로 이동 ④ `Follow @memeiphq` 버튼. 삭제: `THE FEED 3줄` 블록 · 코인 6장 그리드 · 날씨/원장 미니 카드 2장. 상단 티커 문구는 오늘 바뀐 핵심 2개(최신 영수증 · 성적표 1위)만.
- **`피드`(`#feed`) (v4.6 · 박제 전체 = 영수증 + 지난 성적표 통합)**: 기존 `영수증` 뷰의 영수증 카드 전체(`#001`~`#003`, 사진·약속·측정값·타임라인·지갑·원문 링크)를 흡수하고 **`24H SCOREBOARD` 아카이브**를 날짜순으로 함께 박제. `feed.json` 한 줄 카드 3장은 각 영수증 카드의 **한 줄**(스탬프 + 한 줄 + 원문 링크)로 흡수해 중복 카드 제거. 필터 칩은 **`전체 · 영수증 · 성적표`** 3개뿐(기존 상태 필터 칩 제거, 상태는 카드 위 색 칩으로만). 검색창 1개 · `MIHQ 하우스 룰` · 맨 아래 `#feed-tip` 비공개 제보 유지.
- **`MIHQ 코인` 탭 (v4.5 → v4.6)**: 뷰 대표 제목(H1)은 `MIHQ Original Meme Coin Series` / `MIHQ 전용 밈코인 시리즈` / `MIHQ 原创迷因币系列` / `MIHQ 専用ミームコインシリーズ`, 부제는 “MIHQ가 직접 만들고 운영하는 전용 밈코인 시리즈. 각 코인의 짤방은 출시와 함께 이 안에서 공개됩니다.”(4개국어). 대각선 크림 빗금 `LOCKED` 카드 6장(`COIN #01~#06` · `Release date: TBD` · 실루엣 0 · 힌트 0 · 티커 0)을 유지하고, **카드를 누르면 그 자리에서 인라인 상세 패널이 열린다** — 잠금 안내(`LOCKED` · `Release date: TBD`) + 해당 코인 전용 **짤방 금고(발행 시 공개)** 봉인 섹션. 코인 상세 6페이지(`#coin1`~`#coin6`)는 제거했고 옛 주소는 `#coins`로 리다이렉트(해당 코인 카드가 펼쳐진 채 열림). 하단에 **짤방 금고(발행 시 공개)** 봉인 안내 패널 · 팔로우 CTA.
- **`더보기`(`More` 시트/드롭다운)**: `MIHQ WEATHER` · `투명 원장` · `비공개 제보` 3개만. 잠긴 코인 바로가기·`영수증` 항목 제거.
- **비공개 제보 (v4.2 · `THE FEED` 맨 아래 `#feed-tip`)**: `+ 비공개 제보하기` 섹션 → 제보 폼 → 비공개 메모 복사 + X `@memeiphq` DM 링크. 공개 제보 대기 목록·공개 트윗 인텐트 없음(정적 페이지라 서버 전송 없음). 옛 `DROP` 뷰·기기 로컬 대기열은 제거.
- **`24H SCOREBOARD` (v4.3)**: `data/scoreboard.json`의 `rows`(티커 · 고점 대비 % · 현재 시총)를 홈 카드(오늘)와 피드 아카이브(날짜순)로 렌더. 기준은 매일 09:00 KST 고정 스냅샷(`meta.reference_time_kst`)이고, 첫 회차처럼 09:00이 아닌 실측 시각은 `meta.as_of_kst`·`meta.first_round`로 정직하게 표기한다. 각 행의 선택 필드 `promo_capture`(같은 사이트 상대경로 `assets/scoreboard/…`만 허용 · 외부 URL은 CSP로 차단)와 `promo_note`(홍보 원글 1줄 요약)가 있으면 그 행 아래에 홍보 원글 캡처가 붙고, 비어 있으면 그 칸이 자동으로 숨는다. 사실·공익 목적 면책 1줄(4개국어) 포함.
- **`MIHQ WEATHER`** 일일 마켓 날씨 보드(무료 공개 API) · **`TRANSPARENT LEDGER`**
- **맨 윗줄 · 공유 카드 · 정합성 (v4.4)**: topbar 첫 줄은 `TODAY · #002 $SPUNK 0.64% OF TARGET` + `NEXT · 09:00 KST SCOREBOARD`(4개국어, 모바일에서는 시계를 숨겨 2줄로 깔끔하게). `assets/og_image.png`(1200×630)는 `02` MIHQ 2단 원형 배지 + `434,260 followers · 57 likes · 0.013%` + `memeiphq.github.io` 고대비 공유 카드이고 `og:title`·`og:description`·`og:image:alt`·`twitter:image:alt`도 같은 문구. `#002` 머리 숫자는 `77 likes · 18,588 views (as of 12/31 08:39 KST; 57 likes at posting)`로 최신 실측 반영, `THE FEED` F1은 `4 other accounts`로 통일.
- **옛 해시 리다이렉트 (v4.6)**: `#receipts` → `#feed` · `#lab` → `#coins` · `#coin1`~`#coin6` → `#coins`(코인 상세 인라인 펼침) · `#drop`/`#feed-tip` → `#feed` + `#feed-tip`.
- **4개국어** `EN | KR | 中文 | 日本語` · **라이트 / 다크** 모드

## 로컬에서 보기

```bash
cd site_memeiphq_v4_public
python3 -m http.server 8000
# http://localhost:8000             → 기본(EN, 공개 화면)
# http://localhost:8000/?lang=ko    → 한국어
# http://localhost:8000/?lang=zh    → 中文(简体)
# http://localhost:8000/?lang=ja    → 日本語
# http://localhost:8000/#feed       → THE FEED (영수증 + 24H 성적표 아카이브 · 필터 전체/영수증/성적표 · 맨 아래 #feed-tip 비공개 제보)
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
├─ styles.css                    # 토큰/컴포넌트 + 타블로이드 스탬프·티커·봉인 코인 카드·비공개 제보 + v4.6 홈 숫자 띠 · 인라인 코인 상세
├─ app.js                        # 렌더러 (홈·Feed+비공개 제보·MIHQ Coins 인라인 상세+짤방 금고·Weather·Ledger)
├─ manifest.webmanifest · robots.txt · sitemap.xml
├─ data/
│  ├─ config.json                # LAB_PUBLIC_OPEN (false 고정 · 발행 전 잠금 스위치)
│  ├─ feed.json                  # 피드 한 줄 3줄 (원문 링크 · FACT/JOKE · 4개국어) → 각 영수증 카드의 한 줄로 흡수
│  ├─ receipts.json              # 영수증 3건 + tabloid/stamp/update + i18n
│  ├─ scoreboard.json            # 24H SCOREBOARD (rows: ticker·name·mcap_usd·from_high_pct + 선택 promo_capture·promo_note)
│  └─ weather_history.json       # 실측 날씨 스냅샷
├─ assets/
│  ├─ fonts/ · hq_logo · hq_stamp · favicon/앱 아이콘 · og_image
│  └─ receipt_001.webp ~ receipt_003.webp
├─ scripts/snapshot_weather.py   # 날씨 스냅샷 로컬 스크립트 (stdlib, $0)
├─ .github/workflows/snapshot.yml.example # 하루 2회 스냅샷 템플릿 (미등록 — .example 확장자라 GitHub Actions가 실행하지 않음)
└─ README.md
```

## 클린 빌드 원칙

- 6종 코인의 이름·티커·캐릭터·동물·힌트와 짤 52장 관련 파일·경로·메타데이터는 **이 폴더에 0건**입니다(파일 자체가 없음).
- `data/config.json`의 `LAB_PUBLIC_OPEN`은 **`false`**로 유지합니다. 발행일에 공개할 자료는 내부 마스터에서 준비해 이 폴더에 별도로 추가합니다.
- 공개 화면의 6장 카드와 인라인 상세 패널의 짤방 금고는 대각선 크림 빗금 + 자물쇠 + `LOCKED` + `COIN #01~#06 · Release date: TBD`만 표시합니다.

## 배포 전에 바꿀 것 (아직 배포·푸시·등록 안 함)

1. ~~**도메인 자리표시자**~~ → **배포 완료: `https://memeiphq.github.io/`** (2026-12-31, 자리표시자 치환 완료)
   - `index.html`: `canonical`, `og:url`, `og:image`, `twitter:image`
   - `robots.txt`: `Sitemap:` · `sitemap.xml`: `<loc>`
2. **정적 호스팅**: GitHub Pages / Cloudflare Pages 무료 티어. `manifest.webmanifest`가 `application/manifest+json`으로 서빙되는지 확인.
3. **OG 실측**: 배포 후 X Card Validator에서 `og_image.png`·제목·설명 확인.
4. **스냅샷 워크플로**: `.github/workflows/snapshot.yml.example`은 미등록 템플릿입니다. 실제로 돌리려면 `.yml`로 이름을 바꿔 저장소 `.github/workflows/`에 올리면 하루 2회(00:00·14:00 UTC) 날씨 스냅샷을 커밋합니다. (미등록)

## 동작 메모

- **모드**: 공개 화면 하나만 존재합니다. (`?mode=`, 모드 토글 없음)
- **뷰 (5)**: `home` · `feed` · `coins` · `weather` · `ledger` — 내비 4칸은 `home · feed · coins` + `more`(weather/ledger/tip).
- **테마**: 첫 방문 OS `prefers-color-scheme`, `Light | Dark` 또는 `t` 즉시 저장(`hq_v4_theme`).
- **언어**: EN · KR · 中文(zh-Hans) · 日本語 전면 전환(`l` 순환, 4버튼 또는 모바일 `<select>`, `?lang=`). `hq_v4_lang` 저장.
- **단축키**: `/`·`Ctrl/⌘K` 검색, `t` 테마, `l` 언어 순환, `?` 도움말, `Esc` 닫기.
- **CSP**: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.geckoterminal.com https://api.dexscreener.com https://api.rugcheck.xyz; object-src 'none'; base-uri 'self'; form-action 'self'; frame-src 'none'; worker-src 'none'` — 인라인 스타일 0, 외부 요청은 무료 공개 API뿐.
