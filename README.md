# MEMEIPHQ — MIHQ HUB · 클린 배포본 (v4.5 public)

`@memeiphq` 단일 허브 정적 사이트의 **외부 배포용 클린 빌드**입니다.
서버 0 · 빌드 0 · 추적 0 · 로그인 0 · 댓글 0 · 운영비 **$0.00/day**.

## 이 폴더에 담긴 것

- **홈**: `TODAY'S RECEIPT` 히어로(실측 영수증 `#001`~`#003`, `#002 $SPUNK VERIFIED` 포함) → `THE FEED` 3줄 → **`24H SCOREBOARD`**(v4.3 · 매일 09:00 KST 고정 스냅샷, 어제 급등 코인 3종의 고점 대비 % · 현재 시총 · 선택 `홍보 원글` 캡처 슬롯) → **`MIHQ 전용 밈코인 시리즈`** 자물쇠 카드 6장(클릭 시 `MIHQ 코인` 탭으로 이동, 아래 짤방 금고 안내 1줄) → `MIHQ WEATHER`·`TRANSPARENT LEDGER` 미니 카드. (v4.5에서 홈의 `52 MEMES IN THE VAULT` 중복 티저 제거)
- **`MIHQ 코인` 탭 (v4.5 · 구 `Coins`/`짤방` 통합)**: 데스크톱 상단 내비 `Home · Feed · MIHQ Coins · Receipts · Doors ▾`, 모바일 하단 4칸 `Home · Feed · MIHQ Coins · More`. 탭 라벨은 4개국어로 `MIHQ Coins` / `MIHQ 코인` / `MIHQ 迷因币` / `MIHQ コイン`. 뷰 대표 제목(H1)은 `MIHQ Original Meme Coin Series` / `MIHQ 전용 밈코인 시리즈` / `MIHQ 原创迷因币系列` / `MIHQ 専用ミームコインシリーズ`, 부제는 “MIHQ가 직접 만들고 운영하는 전용 밈코인 시리즈. 각 코인의 짤방은 출시와 함께 이 안에서 공개됩니다.”(4개국어). 아래 대각선 크림 빗금 `LOCKED` 카드 6장(`COIN #01~#06` · `Release date: TBD` · 실루엣 0 · 힌트 0 · 티커 0), 하단에 **짤방 금고(발행 시 공개)** 봉인 안내 패널.
- **독립 `짤방`(`lab`) 탭 제거 (v4.5)**: 내비·푸터·검색에서 제거, 옛 `#lab` 해시는 `#coins`로 자동 리다이렉트. 짤 이미지·메타데이터 파일은 이 빌드에 포함되지 않음.
- **코인 상세 페이지**: `#coin1`~`#coin6` — `COIN #01`~`#06` `LOCKED` · `Release date: TBD` 카드 아래에 해당 코인 전용 **짤방 금고(발행 시 공개)** 봉인 섹션 배치. `MIHQ 코인` 탭의 카드 6장에서 각 상세 페이지로 이동.
- **비공개 제보 (v4.2 · `THE FEED` 맨 아래 `#feed-tip`)**: `+ 비공개 제보하기` 섹션 → 제보 폼 → 비공개 메모 복사 + X `@memeiphq` DM 링크. 공개 제보 대기 목록·공개 트윗 인텐트 없음(정적 페이지라 서버 전송 없음). 옛 `DROP` 뷰·기기 로컬 대기열은 제거.
- **`24H SCOREBOARD` (v4.3)**: `data/scoreboard.json`의 `rows`(티커 · 고점 대비 % · 현재 시총)를 홈 카드로 렌더. 기준은 매일 09:00 KST 고정 스냅샷(`meta.reference_time_kst`)이고, 첫 회차처럼 09:00이 아닌 실측 시각은 `meta.as_of_kst`·`meta.first_round`로 정직하게 표기한다. 각 행의 선택 필드 `promo_capture`(같은 사이트 상대경로 `assets/scoreboard/…`만 허용 · 외부 URL은 CSP로 차단)와 `promo_note`(홍보 원글 1줄 요약)가 있으면 그 행 아래에 홍보 원글 캡처가 붙고, 비어 있으면 그 칸이 자동으로 숨는다. 사실·공익 목적 면책 1줄(4개국어) 포함.
- **`MIHQ WEATHER`** 일일 마켓 날씨 보드(무료 공개 API) · **`TRANSPARENT LEDGER`** · **`THE FEED`**
- **맨 윗줄 · 공유 카드 · 정합성 (v4.4)**: topbar 첫 줄은 `TODAY · #002 $SPUNK 0.64% OF TARGET` + `NEXT · 09:00 KST SCOREBOARD`(4개국어, 모바일에서는 시계를 숨겨 2줄로 깔끔하게), 홈 `MIHQ WEATHER` 카드에 다음 채점 시각 1줄(`Tonight 23:00 — F-002 graded`, `data/weather_history.json`의 OPEN 예보 `graded_at`에서 자동 계산). `assets/og_image.png`(1200×630)는 `02` MIHQ 2단 원형 배지 + `434,260 followers · 57 likes · 0.013%` + `memeiphq.github.io` 고대비 공유 카드이고 `og:title`·`og:description`·`og:image:alt`·`twitter:image:alt`도 같은 문구. `#002` 머리 숫자는 `77 likes · 18,588 views (as of 12/31 08:39 KST; 57 likes at posting)`로 최신 실측 반영, `THE FEED` F1은 `4 other accounts`로 통일.
- **4개국어** `EN | KR | 中文 | 日本語` · **라이트 / 다크** 모드

## 로컬에서 보기

```bash
cd site_memeiphq_v4_public
python3 -m http.server 8000
# http://localhost:8000             → 기본(EN, 공개 화면)
# http://localhost:8000/?lang=ko    → 한국어
# http://localhost:8000/?lang=zh    → 中文(简体)
# http://localhost:8000/?lang=ja    → 日本語
# http://localhost:8000/#coins      → MIHQ Coins (6 upcoming originals + meme vault panel)
# http://localhost:8000/#coin1      → COIN #01 locked page + per-coin meme vault (sealed)
# http://localhost:8000/#feed       → THE FEED (맨 아래 #feed-tip 비공개 제보)
# http://localhost:8000/#drop       → 옛 DROP 링크 → THE FEED #feed-tip 으로 리다이렉트
# http://localhost:8000/#lab        → 옛 LAB 링크 → #coins 로 리다이렉트
# http://localhost:8000/#weather    → MIHQ WEATHER
```

> `index.html`을 파일로 직접 열면(`file://`) JSON `fetch`와 CSP가 막힙니다. 반드시 HTTP로 여세요.

## 폴더 구조

```
site_memeiphq_v4_public/
├─ index.html                    # 셸 + CSP + OG/Twitter + manifest + 티커 + 라이트박스/비공개 제보/단축키 dialog
├─ theme-init.js                 # 페인트 전 테마 결정 (hq_v4_theme → OS → light)
├─ styles.css                    # 토큰/컴포넌트 + 타블로이드 스탬프·티커·봉인 코인 카드·비공개 제보
├─ app.js                        # 렌더러 (홈·Feed+비공개 제보·MIHQ Coins+짤방 금고·Receipts·Weather·Ledger·COIN #01~#06)
├─ manifest.webmanifest · robots.txt · sitemap.xml
├─ data/
│  ├─ config.json                # LAB_PUBLIC_OPEN (false 고정 · 발행 전 잠금 스위치)
│  ├─ feed.json                  # THE FEED 3줄 (원문 링크 · FACT/JOKE · 4개국어)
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
- 공개 화면의 6장 카드와 코인 상세의 짤방 금고는 대각선 크림 빗금 + 자물쇠 + `LOCKED` + `COIN #01~#06 · Release date: TBD`만 표시합니다.

## 배포 전에 바꿀 것 (아직 배포·푸시·등록 안 함)

1. ~~**도메인 자리표시자**~~ → **배포 완료: `https://memeiphq.github.io/`** (2026-12-31, 자리표시자 치환 완료)
   - `index.html`: `canonical`, `og:url`, `og:image`, `twitter:image`
   - `robots.txt`: `Sitemap:` · `sitemap.xml`: `<loc>`
2. **정적 호스팅**: GitHub Pages / Cloudflare Pages 무료 티어. `manifest.webmanifest`가 `application/manifest+json`으로 서빙되는지 확인.
3. **OG 실측**: 배포 후 X Card Validator에서 `og_image.png`·제목·설명 확인.
4. **스냅샷 워크플로**: `.github/workflows/snapshot.yml.example`은 미등록 템플릿입니다. 실제로 돌리려면 `.yml`로 이름을 바꿔 저장소 `.github/workflows/`에 올리면 하루 2회(00:00·14:00 UTC) 날씨 스냅샷을 커밋합니다. (미등록)

## 동작 메모

- **모드**: 공개 화면 하나만 존재합니다. (`?mode=`, 모드 토글 없음)
- **테마**: 첫 방문 OS `prefers-color-scheme`, `Light | Dark` 또는 `t` 즉시 저장(`hq_v4_theme`).
- **언어**: EN · KR · 中文(zh-Hans) · 日本語 전면 전환(`l` 순환, 4버튼 또는 모바일 `<select>`, `?lang=`). `hq_v4_lang` 저장.
- **단축키**: `/`·`Ctrl/⌘K` 검색, `t` 테마, `l` 언어 순환, `?` 도움말, `Esc` 닫기.
- **CSP**: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.geckoterminal.com https://api.dexscreener.com https://api.rugcheck.xyz; object-src 'none'; base-uri 'self'; form-action 'self'; frame-src 'none'; worker-src 'none'` — 인라인 스타일 0, 외부 요청은 무료 공개 API뿐.
