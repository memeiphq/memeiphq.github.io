# MEMEIPHQ — MIHQ HUB · 공개 배포본 (v5.0)

`@memeiphq` 단일 허브 정적 사이트의 **외부 배포용 클린 빌드**입니다.
서버 0 · 빌드 0 · 추적 0 · 로그인 0 · 댓글 0 · 운영비 **$0.00/day**.

## 이번 버전(v5.0)에 담긴 것 — 공유·초시계·OG·확대

- **Top 1 · `𝕏 이 결과 올리기` 공유 버튼 + `링크 복사`**
  - 배치: ① `#scoreboard` 큰 결과 타일 바로 아래(리본 위) ② `#feed`(및 홈 오늘의 영수증) 카드 앞면 — 공유 줄(`𝕏 이 영수증 올리기` + `링크 복사`)을 기존 `[원글 보기 ↗]`·`[자세히 보기 ▾]` 줄 위에 분리 배치(390/360/320px 한 줄, 겹침 0).
  - 동작: 터치 기기(`pointer: coarse`)에서 `navigator.share` 가능하면 Web Share 우선 호출, 그 외에는 `https://x.com/intent/post?text=…&url=…` 새 탭(`rel="noopener noreferrer"`). `링크 복사` = 클립보드 복사 + `복사됨 ✓` 토스트 1.5초.
  - 문구 자동 조립(4개국어 KR·EN·ZH·JA, 데이터 기반): 성적표는 `scoreboard.json`의 회차·`sb_caption`·행(`ticker from_high_pct`)·측정 시각, 영수증은 `receipts.json`+훅 데이터. 전부 `투자 조언 아님`(Not financial advice / 投資助言ではありません / 非投资建议) 포함, 단정어·전망·수익 표현 0, 6대장 0. X 가중치 최대 179(280 이내).
  - 예(KR 성적표): `MIHQ 성적표 #002 · 어제 09:00에 소개한 3개, 24시간 뒤 → $RAT -73% · $MM -94~95% · $PNN -94% · 측정 01-01 09:13 KST · 투자 조언 아님` + `https://memeiphq.github.io/#scoreboard`
  - 예(KR 영수증): `MIHQ 영수증 #002 · $SPUNK → “$10M 목표” 대비 $64K (목표의 0.64%) · 공개 숫자 기록 · 투자 조언 아님` + `https://memeiphq.github.io/#feed`
- **Top 2 · `다음 성적표까지 HH:MM:SS` 실시간 초시계 + 마퀴 헤더 직하 이동**
  - 히어로 `LIVE` 칩 옆에 `다음 성적표까지 17:xx:xx` — `scoreboard.json`의 `meta.reference_time_kst`(09:00 KST) 기준 매일 다음 09:00까지 1초마다 감소. 0이 되면(오늘 데이터가 아직 안 올라왔을 때) `측정 중 · 보통 09:13 KST 공개` — 음수 표시 없음. 오늘 성적표가 이미 들어오면 다음 날 09:00으로 넘어감.
  - `prefers-reduced-motion`에서는 정적 텍스트(`다음 성적표까지 17시간 10분` / `Next scoreboard in 17h 10m`)만 표시.
  - 노란 슬로건 마퀴(`v48marq`)를 홈 최상단(헤더·내비 바로 아래, 첫 뷰포트 안)으로 이동 — 문구·다크/라이트 대비·모션 그대로.
- **Top 3 · 오늘자 성적표 OG 미리보기 `assets/og_scoreboard.png` (1200×630) + `?d=2027-01-01`**
  - 오늘(2027-01-01) 실제 성적표 `#002 · $RAT -73% · $MM -94~95% · $PNN -94% · 측정 2027-01-01 09:13 KST` + 02번 MIHQ 배지 + `투자 조언 아님 · Not financial advice` + `memeiphq.github.io`.
  - `index.html` `og:image` / `twitter:image` → `https://memeiphq.github.io/assets/og_scoreboard.png?d=2027-01-01` (X 카드 캐시 우회). `og:title`·`og:description`·`twitter:title`·`twitter:description`·`alt`도 오늘 성적표 기준으로 정합화.
- **보너스 · 히어로 `0.64%` 확대** — 홈 서브 줄의 `0.64%`를 30~40px(모바일 30.4~32.8px · 데스크톱 39.2px) 노란 강조 숫자 칩으로 키우고 `목표의 0.64%`(`{pct} of target` / `目標の 0.64%` / `目标的 0.64%`) 모수 병기를 유지.
- **버전 표기**: `@memeiphq · MIHQ HUB v5.0`.
- **QA (Playwright)**: 로컬 1280×900 + 390/360/320 × 4개국어 × 다크/라이트 × 6뷰 = 193페이지 issue 0, 콘솔·페이지 에러 0, 가로 넘침 0, 겹침 0. 추가 검증 — 초시계 1초 감소(4개국어) · reduced-motion 정적 표시 · 09:00 직후 `측정 중` 전환(모의 시계) · `intent/post` 팝업 URL · Web Share(터치) 호출 · 링크 복사 클립보드 값·`복사됨 ✓` 토스트 1.5초 · OG 메타·이미지 200.

## v4.9에서 담긴 것 — 전 페이지 「1초 후킹」

**공식: `큰 숫자 하나` + `그 숫자가 뭔지 8~12단어` + `누를 버튼 하나`. 나머지는 전부 `[자세히 보기 ▾]` 안으로.**

- **공통 · 모바일 헤더 슬림화**
  - 상단 띠 1줄(`오늘 · #002 $SPUNK 목표의 0.64%`) + `?` 버튼 축소. 모바일에서 검색 입력창은 돋보기 아이콘 탭 시 펼침(토글), 바깥 이동·`Esc` 시 접힘.
  - 데스크톱 상단 = 모바일 하단 **5칸 내비** 유지 (`홈 · 피드 · 성적표 · MIHQ 코인 · 더보기`, 4개국어 한 줄·겹침 0).
  - 다크 A안 기본 + 라이트 B안 토글 + 살아있는 모션(배지 부유·글로우·마퀴·LIVE·카운트업) 모두 유지. 장식 글로우(`v48-halo`)는 `pointer-events:none`으로 헤더 클릭을 막지 않음.
- **홈 (`#home`)**
  - H1 유지 (`헛소리는 팩폭하고, 남는 건 숫자뿐.` / EN·ZH·JA 기존 v4.8).
  - H1 바로 밑 한 줄: **`“$10M 목표”라던 $SPUNK, 지금 $64,319 — 목표의 0.64%`** (`data/receipts.json` 최신 영수증에서 생성, 4개국어).
  - 개발자 메모(`숫자 0 → 실측값 카운트업`) 문구·키 완전 삭제. 중복 라벨 칩(`v48-kicker`) 제거.
  - 순서: 히어로 → 24H SCOREBOARD 미리보기(카운트업 타일 3개 · `성적표 전체 보기 →`) → 슬로건 마퀴 → 오늘의 영수증 카드(앞면 3단 + `전체 경위·증거 보기 →`) → 한눈에 보는 숫자 띠.
- **피드 (`#feed`) — 새 3단 영수증 카드 + 기본 접힘**
  - 리드 1줄 `약속은 그들이 했고, 숫자는 체인에 남았다.` (옛 5줄 설명·번역 안내는 `읽는 법 ▾` 안으로).
  - 카드 앞면: ① 배지(`검증됨 · #002 · 12/31` / `수법 제보 · #003 · 12/30`) + 큰 제목(`$SPUNK` / `지갑 3개` / `$NUKE`) + 우측 큰 결과 숫자(`0.64%` / `80초` / `0.016%`) ② 실제 `assets/receipt_*.webp` 썸네일(탭 = 크게 보기) + `누가` 1줄 ③ `약속 → 실제` 2칸 비교(`#003`은 `제보 주장 → 온체인 실측`).
  - 버튼 2개: `[원글 보기 ↗]` · `[자세히 보기 — 전체 경위·증거 ▾]` → 기존 긴 줄글·업데이트·claims·실측 표·타임라인·지갑 주소·링크·면책은 `<div class="rc-full">`(기본 `hidden`) 안에 전부 보존. `접기`로 다시 닫힘.
  - 라이트(B안)에서도 카드·배지·비교 박스 대비 확보(크림·네이비·노랑).
  - 카드 아래 `오늘 성적표: 어제 코인 3개, 지금 몇 %? →`(`#scoreboard`). 하우스 룰·비공개 제보(`#feed-tip`) 유지.
- **성적표 (`#scoreboard`)**
  - 맨 위 스탬프 **`성적표 #002 · 09:13 KST`**(`meta.round` 또는 `as_of_kst` 기준 계산) + 캡션 `어제 09:00에 소개한 3개, 24시간 뒤.` → **큰 결과 타일 `$RAT -73% · $MM -94~95% · $PNN -94%`** 먼저.
  - 노란 pledge 문구는 **문구 그대로 숫자 타일 아래 얇은 1줄 리본** + `MIHQ 코인 보기 →`.
  - 내일 예고는 **티커 + 홍보 원글 캡처만 앞면**; 출발선 숫자(`-30/-77/-53%`)·정의·면책·`@memeiphq DM` 정정 창구·원문 링크는 `자세히 보기 — 출발선 숫자·정의·원글` 안으로.
  - 연결 CTA `MIHQ 코인도 같은 자로 잰다 →`(`#coins`).
- **MIHQ 코인 (`#coins`)**
  - H1 **`여섯 개, 아직 잠김.`** + `이름도 티커도 0개. 첫 번째 자물쇠가 열리는 날, 여기와 @memeiphq에 같이 올라갑니다.`
  - 3×2 컴팩트 타일(`#01`~`#06` + 자물쇠) + `공개 일정: 미정` → **`첫 공개일 먼저 받기 → @memeiphq 팔로우 ↗`** 승격.
  - 타일 탭 시 "잠겨 있습니다" 반복 대신 **공통 규칙 카드**(`1% 12개월 락 · 1% 공개 지갑 · 98% 시장 · 에어드랍 0` + `짤방 금고 (발행 시 공개)`) 펼침. 6대장 이름·티커·힌트·공개일 **0건**.
  - 소개 문단은 `MIHQ 코인 시리즈 소개 ▾` 안으로, 보조 링크 `우리 코인 규칙은? → 투명 원장`.
- **날씨 (`#weather`)**
  - 거대 **`8.3%`** + `새로 나온 코인 60개 중 $10K를 넘은 건 5개.` + 노란 칩 **`어제 예보 “20개 중 1개 미만” → 오늘 12개 중 1개. 빗나갔다 (MISS +3.3pp)`** 바로 노출.
  - 새로고침은 작은 회색 아이콘 버튼으로 강등, 출처 한 줄(`GeckoTerminal · DexScreener 공개 API · 서버비 $0`) 작게 표시.
  - 빈 1점 차트(스냅샷 2개 미만)·내부 API 설명·지표·정의·기록·기저율은 `자세히 보기 — 차트·지표·정의·기록 ▾` 안으로(1점이면 추세 차트 자체를 숨김).
  - CTA `어제 성적표 보기 →`(`#scoreboard`).
- **원장 (`#ledger`)**
  - 거대 **`하루 $0.00.`** + `브랜드 통합 이후 N일째 — 호스팅 0 · 데이터 0 · 추적 0` → **`1% 락 · 1% 공개 · 98% 시장` 분할 막대** + **`에어드랍은 없습니다. 지갑 주소도 받지 않습니다.`**
  - 월별 비용 표·청구서·1%+1% 헌법 7줄·지갑 3개·에어드랍 없음 전문은 `자세히 보기 — 운영비 원장·헌법·지갑 ▾` 안으로.
  - CTA `이 규칙으로 나올 코인 6개 →`(`#coins`).
- **번역·법적 안전선**
  - i18n **368키 × 4개국어(EN · KR · 中文 · 日本語)** 키 완전 일치, 누락·빈값·플레이스홀더 불일치 0. `0.64%`는 항상 `목표의` 병기.
  - 단정어(금지 표현) 신규 증가 **0건**(기존 면책문 밖 0건), 6대장 이름·티커·캐릭터·힌트 0건, 공개일(1/5) 표기 0건.
- **QA (Playwright)**
  - 로컬: 데스크톱 1280×900 + 모바일 390×844·360×740·320×700 × 4개국어 × 다크/라이트 × 6개 뷰 = **192페이지 issue 0** + 더보기 메뉴 24회·테마 기본/토글/영속·모션 5종·상호작용(카드 펼침/접힘·코인 규칙 카드·성적표 접힘·모바일 검색 토글/제안) 전부 통과.
  - 라이브(`https://memeiphq.github.io/`) 동일 매트릭스 재실행 → issue 0.

## 기존 기능 (v4.8에서 유지)

- **홈 히어로 A/B 테마**: 기본 = A안(다크 네온), 상단 토글로 라이트(B안, 크림·네이비). 두 테마 모두 큰 `02번 MIHQ` 공식 배지 + 노란 글로우 + 슬로건 마퀴 + `● LIVE` + `24H SCOREBOARD` 카운트업.
- **5칸 내비게이션 통일**: KR `홈 · 피드 · 성적표 · MIHQ 코인 · 더보기` / EN `Home · Feed · Scoreboard · MIHQ Coins · More` / ZH `首页 · 动态 · 成绩单 · MIHQ 迷因币 · 更多` / JA `ホーム · フィード · 成績表 · MIHQ コイン · もっと`.
- **더보기**: `MIHQ WEATHER` · `투명 원장` · `비공개 제보`.
- **동적 상단바**: `TODAY` = 최신 영수증(`data/receipts.json`), `NEXT` = 다음 09:00 성적표(`data/scoreboard.json`의 `meta.reference_time_kst` 기준).
- **옛 해시 리다이렉트**: `#receipts` → `#feed` · `#lab` → `#coins` · `#coin1`~`#coin6` → `#coins` · `#drop`/`#feed-tip` → `#feed` + `#feed-tip`.

## 로컬에서 보기

```bash
cd site_memeiphq_v4_public
python3 -m http.server 8000
# http://localhost:8000             → 기본(EN, 다크 A)
# http://localhost:8000/?lang=ko    → 한국어
# http://localhost:8000/#feed       → 피드 (영수증 3단 카드 + 비공개 제보)
# http://localhost:8000/#scoreboard → 성적표 (결과 타일 + pledge 리본 + 내일 예고)
# http://localhost:8000/#coins      → MIHQ 코인 (6 컴팩트 타일)
# http://localhost:8000/#weather    → MIHQ WEATHER
# http://localhost:8000/#ledger     → TRANSPARENT LEDGER
```

> `index.html`을 파일로 직접 열면(`file://`) JSON `fetch`와 CSP가 막힙니다. 반드시 HTTP로 여세요.

## 폴더 구조

```
site_memeiphq_v4_public/
├─ index.html                    # 셸 + CSP + OG/Twitter + manifest + 모바일 검색 토글 + 라이트박스/비공개 제보/단축키 dialog (뷰 6)
├─ theme-init.js                 # 페인트 전 테마 결정 (hq_v4_theme → 미저장 시 dark)
├─ styles.css                    # 토큰/컴포넌트 + v4.8 A/B 히어로·마퀴·카운트업 + v4.9 헤더 슬림·영수증 카드·각 뷰 훅
├─ app.js                        # 렌더러 (CASE_HOOKS·receiptHookHtml·caseFullHtml·renderHome/Feed/Scoreboard/Coins/Weather/Ledger·접힘 토글·검색 토글)
├─ manifest.webmanifest · robots.txt · sitemap.xml
├─ data/
│  ├─ feed.json                  # 피드 한 줄 3줄 (원문 링크 · FACT/JOKE · 4개국어)
│  ├─ receipts.json              # 영수증 3건 + measured·timeline·links·disclaimer·i18n
│  ├─ scoreboard.json            # 24H SCOREBOARD (rows · today_picks + promo_capture·promo_note·promo_url)
│  └─ weather_history.json       # 실측 날씨 스냅샷 · 자체 채점 예보
├─ assets/
│  ├─ 02_memeiphq_stacked_badge.png · fonts/ · hq_logo.webp · hq_stamp.webp · favicon/앱 아이콘 · og_image.png · og_scoreboard.png (v5.0 · 매일 09:00 성적표 카드)
│  ├─ receipt_001.webp ~ receipt_003.webp
│  └─ scoreboard/2027-01-01-*.png # today_picks 홍보 원글 캡처 3장
├─ scripts/snapshot_weather.py   # 날씨 스냅샷 로컬 스크립트 (stdlib, $0)
└─ .github/workflows/snapshot.yml.example # 하루 2회 스냅샷 템플릿 (미등록 — .example 확장자라 실행 안 됨)
```

## 클린 빌드 원칙

- 6종 코인의 이름·티커·캐릭터·동물·힌트와 짤 관련 파일·경로·메타데이터는 **이 폴더에 0건**입니다.
- 공개 화면의 6개 컴팩트 타일과 탭 패널은 `#01~#06` + 자물쇠 + 공통 규칙만 표시합니다.

## 배포 메모

- **라이브**: `https://memeiphq.github.io/` (GitHub Pages · `memeiphq/memeiphq.github.io` `main`).
- **정적 호스팅**: GitHub Pages / Cloudflare Pages 무료 티어.

## 동작 메모

- **모드**: 공개 화면 하나만 존재합니다. (`?mode=`, 모드 토글 없음)
- **뷰 (6)**: `home` · `feed` · `scoreboard` · `coins` · `weather` · `ledger` — 내비 5칸은 `home · feed · scoreboard · coins` + `more`(weather/ledger/tip).
- **테마**: 최초 방문 **다크(A안)** 기본 → `라이트 | 다크` 버튼 또는 `t` 즉시 전환·저장(`hq_v4_theme`). 라이트 = 크림·네이비(B안).
- **언어**: EN · KR · 中文(zh-Hans) · 日本語 전면 전환(`l` 순환, 4버튼 또는 모바일 `<select>`, `?lang=`). `hq_v4_lang` 저장.
- **저장값**: `localStorage`에 저장하는 것은 `hq_v4_lang` · `hq_v4_theme` 2개뿐입니다(추적·계정·쿠키·카운터 없음).
- **단축키**: `/`·`Ctrl/⌘K` 검색(모바일은 검색창 펼침), `t` 테마, `l` 언어 순환, `?` 도움말, `Esc` 닫기.
- **CSP**: `default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; font-src 'self'; connect-src 'self' https://api.geckoterminal.com https://api.dexscreener.com; object-src 'none'; base-uri 'self'; form-action 'self'; frame-src 'none'; worker-src 'none'` — 인라인 스타일 0, 외부 요청은 무료 공개 API(GeckoTerminal · DexScreener)뿐.
- **동적 상단바**: `TODAY` = 최신 영수증(`receipts.json`)의 id·토큰/핸들·목표 대비 비율, `NEXT` = `scoreboard.json`의 `meta.reference_time_kst` 기준 다음 회차 날짜·시각. 새 데이터가 들어오면 코드 수정 없이 자동으로 바뀝니다.
- **접힘**: `<details class="v49-det">`(뷰별 자세히 보기)와 피드 카드의 `.rc-full`(hidden) + `[data-action="case-toggle"]` 버튼. 검색으로 영수증을 열면 해당 카드가 자동으로 펼쳐집니다.
