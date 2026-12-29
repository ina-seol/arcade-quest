# ARCADE QUEST : GAME DEVELOPER CAMP

초등학교 5학년 대상 **MakeCode Arcade 게임 개발 정보캠프**(5일 · 10차시 · 400분)의 통합형 PPT 스타일 인터랙티브 HTML 수업자료입니다.
교사는 전자칠판에 `index.html`을 전체 화면으로 띄워 수업하고, 학생은 Google Classroom에 게시된 **같은 링크**로 접속해 블록 가이드와 예제 코드를 참고합니다.

> **독립 프로젝트 안내** — 이 프로젝트는 기존 *THE CODE PLAN*(엔트리·스파이크 프라임·AI 융합캠프)과 **완전히 별개**로 새 폴더에서 처음부터 만들었습니다. THE CODE PLAN의 코드·콘텐츠·기능(엔트리, 스파이크 프라임, 몬스터 분류, 코드 미션 교환 등)은 사용하지 않았고, 기존 프로젝트 파일은 열거나 수정하지 않았습니다.

---

## 1. 빠르게 시작하기

| 상황 | 방법 |
|---|---|
| 교사 PC / 전자칠판 | `index.html`을 Chrome으로 열기 → `F` 전체 화면 → `→` `←`로 진행 |
| 학생 크롬북 | GitHub Pages 주소(예: `https://<계정>.github.io/arcade-quest/`)를 클래스룸 **자료**로 게시 |
| 인터넷이 불안정할 때 | `dist/ArcadeQuest_offline.html` 한 파일만 열기 (게임 미리보기 플레이어 제외, 실행 화면 이미지·코드·퀴즈·코드북 포함) |

### 게임패드 수업 (기본판)
USB 게임패드를 크롬북에 꽂아 내가 만든 게임을 플레이하는 슬라이드 8장이 들어 있습니다 (소개 · 꽂기 3단계 · PAD TIME 1~4 · 개발 팁 · 반납). 패드가 없으면 그 슬라이드만 넘기고 키보드로 진행하면 됩니다. 보드 에디션에는 나오지 않습니다.

### 키보드 단축키
`→` / `←` 다음·이전 · `F` 전체 화면 · `T` 목차 · `M` 월드맵 · `C` PIXEL CODE BOOK · `Q` CODE CHALLENGE · `Esc` 창 닫기 · `Home`/`End` 처음·끝
특정 슬라이드로 바로 가는 주소: `index.html#s=l3` (LEVEL 03 시작), `#s=d2sub` (DAY 2 제출) 등 — 목차(T)에서 모든 슬라이드로 이동할 수 있습니다.

---


## BOARD EDITION (레트로 아케이드 보드 버전, v2)

- 주소: https://ina-seol.github.io/arcade-quest/board/
- 같은 교재에 **micro:bit 레트로 아케이드 PRO (ELECFREAKS) + micro:bit V2** 활동 슬라이드 10장이 추가된 버전 (보드 소개·안전 약속·FLASH 5단계·문제 해결·BOARD TIME 1~4·보드 개발 팁·반납)
- `board/index.html` 은 `tools/build_board.py` 가 만든다 (`<base href="../">` + `window.AQ_EDITION='board'`; js/css/content는 기본판과 공유)
- 오프라인 1파일: `python3 tools/build_single.py --board` → `dist/ArcadeQuest_board_offline.html`
- 교사 자료: `resources/board/` (교사 가이드, 보드 점검표, 보드반 클래스룸 과제 안내문 5개)
- 진행 기록은 기본판과 따로 저장된다 (localStorage 키 `arcadeQuest.board.v1`)

## 2. 무엇이 들어 있나

| 자료 | 수량 | 위치 |
|---|---:|---|
| 통합 HTML 수업자료 (슬라이드 125장, 5일 10차시) | 1 | `index.html` |
| 상세 교수학습 지도안 | 10차시 | `resources/lesson-plans/` |
| 기초 코딩 미션 + 정답 (문제·블록 순서·정답 JS·실행 화면·오류·심화) | 12 | 교재 QUEST 슬라이드, `resources/basic-missions/` |
| 미로 탈출 DUNGEON ESCAPE (10단계 블록 가이드, 설계도, START/MID/FINAL/ADVANCED, 심화 7, 디버깅) | 1 | `resources/dungeon-escape/` |
| 우주 슈팅 GALAXY DEFENDER (12단계, 밸런스 실험실, START/MID/FINAL/ADVANCED, 심화 7, 디버깅) | 1 | `resources/galaxy-defender/` |
| 자율 제작 템플릿 (플랫폼·RPG·슈팅·레이싱·퍼즐·2인 대전) | 6 | `resources/game-templates/` |
| PIXEL CODE BOOK 개념·함수 사전 (검색·카테고리 필터, 블록 그림, 실행 가능한 예제, 공식 문서 링크) | 30 | 교재 `C`, `resources/codebook/` |
| CODE CHALLENGE 이해도 문제 + 정답·해설 (7가지 유형) | 20 | 교재 `Q`, `resources/worksheets`, `resources/teacher` |
| Google Classroom 과제 안내문 (설명 + 제출 양식 + 체크리스트) | 5일분 | `resources/classroom/` |
| 게임 기획서 GAME DESIGN DOCUMENT | 1 | 교재 + `resources/worksheets/` (txt·인쇄용 html) |
| 게임 테스트 및 상호 평가표 GAME TEST REPORT | 1 | 교재 + `resources/worksheets/` (+ Google Forms 문항) |
| 교사용 수업 준비 체크리스트 / 오류 해결 가이드 / 전체 정답 | 1 / 1 / 1 | `resources/teacher/` |
| 수업자료 HTML 개발명세서 | 1 | `docs/DEV_SPEC.md` |
| 실행 및 배포 안내서 | 1 | `docs/DEPLOY_GUIDE.md` |
| 검증 보고서 | 1 | `docs/VERIFICATION.md` |
| 오리지널 16비트 픽셀 그래픽 | 30종 + 스테이지 배경 5 | `js/pixelart.js`, `assets/sprites`, `assets/icons`, `assets/backgrounds` |

### 교재 기능
5일 10차시 목차 · 슬라이드 진행(버튼·키보드·하단 진행 막대) · 전체 화면 · 차시/슬라이드 바로가기 · 현재 단계와 진행률(QUEST %) · 교사 설명/학생 실습 안내 · 정답·해설 접기/펼치기 · 코드 복사 · MakeCode 열기 · 학생용 파일 다운로드(자료실) · 활동 타이머(상단 시계) · 10분 쉬는 시간 타이머 · **게임 플레이 미리보기**(공식 MakeCode Arcade 런타임 + 터치 가상 패드) · 차시별 미션 완료 체크리스트 · EXP · 좌표/속도/경로검사/반복비교/밸런스 체험 위젯.

로그인·서버·DB·실시간 순위·과제 제출 기능은 **만들지 않았습니다.** 과제 배부·제출은 Google Classroom이 담당합니다. 브라우저 `localStorage`에는 *현재 슬라이드 위치, 체크리스트 체크 여부, EXP, 화면 설정*만 저장되며 이름 등 개인정보는 저장하지 않습니다.

---

## 3. 폴더 구조

```text
arcade-quest/
├── index.html                 ← 교사·학생 공통 진입 페이지 (하나뿐)
├── css/ theme.css · presentation.css
├── js/
│   ├── presentation.js        ← 슬라이드 엔진·렌더러·목차·코드북·자료실
│   ├── blocks.js              ← MakeCode 블록 렌더러(카테고리 색·C자 중첩) + 코드 하이라이트
│   ├── pixelart.js            ← 오리지널 픽셀 아트 30종 (Arcade 16색 팔레트)
│   ├── timer.js · quiz.js · games.js (체험 위젯·BALANCE LAB)
├── content/                   ← 수업 콘텐츠 단일 원본
│   ├── lessons.js (슬라이드) · missions.js · games.js (게임 2종·템플릿) · glossary.js · quiz.js · classroom.js
│   └── generated.js           ← 자동 생성(코드·검증 결과·안내문). 직접 수정 금지
├── games/                     ← 게임 미리보기 플레이어 (MakeCode 런타임, MIT)
│   ├── player.html · runtime/ (pxtsim·sim, 라이선스) · bin/ (미리 컴파일된 게임 11개)
├── assets/ images/sim (실제 시뮬레이터 캡처) · images/gallery · sprites · icons · backgrounds · fonts (Galmuri, OFL) · sounds
├── resources/                 ← 학생·교사 배부 자료 (.ts = 교사 확인용 실제 소스. 학생은 블록으로만 수업)
│   ├── basic-missions/ · dungeon-escape/ · galaxy-defender/ · game-templates/ · codebook/
│   ├── classroom/ · worksheets/ · lesson-plans/ · teacher/
├── dist/ArcadeQuest_offline.html   ← 단일 HTML 오프라인판
├── docs/ DEV_SPEC.md · DEPLOY_GUIDE.md · VERIFICATION.md
└── tools/                     ← 콘텐츠 빌드·MakeCode 컴파일/런타임 검증 스크립트와 결과
```

콘텐츠를 고치면 `node tools/build_content.js`(코드·안내문·문서 재생성) → `python3 tools/build_single.py`(오프라인판 재생성)를 실행하세요.

---

## 4. MakeCode 프로젝트 파일(PNG) 만드는 법

> **수업 원칙: 5학년 학생은 블록 코딩만 합니다.** 교재의 정답·코드북·완성본은 모두 블록 그림으로 보여 주고, 학생이 JavaScript 탭을 쓰는 곳은 DAY 4 템플릿 시작 코드 붙여 넣기 한 번뿐입니다. 아래는 교사가 시작 PNG를 미리 만들어 줄 때의 방법입니다.

이 패키지는 MakeCode가 불러올 수 있는 **프로젝트 PNG를 직접 생성하지 않았습니다** (일반 이미지를 프로젝트 PNG로 잘못 배포하지 않기 위해서). 대신 실행 가능한 소스(.ts)를 제공합니다. 학생 배부용 시작/중간/완성 PNG는 교사가 1분이면 만들 수 있습니다.

1. https://arcade.makecode.com → **새 프로젝트** → 이름 입력(예: `DungeonEscape_START`)
2. 위쪽 **JavaScript** 탭 → 기존 내용 지우기 → `resources/.../*.ts` 내용 붙여 넣기 (교재의 **⧉ 코드 복사** 버튼 사용)
3. **블록** 탭으로 돌아가 블록 변환·시뮬레이터 실행 확인
4. 아래 이름 칸 옆 **💾 저장** → 게임이 담긴 PNG 다운로드 → 클래스룸에 첨부
5. 학생은 홈 → **가져오기 → 파일 가져오기**로 열기

> 소스에 들어 있는 타일맵(`tiles.createTilemap(...)`)은 블록 화면에서 **회색 블록 1개**로 보입니다. 실행에는 문제가 없으며(라이브 편집기에서 확인), 블록 수업에서는 학생이 장면 → **타일 맵 설정** 블록으로 지도를 직접 그리도록 안내합니다(설계도 슬라이드 제공).

---

## 5. 검증 요약 (자세한 내용: `docs/VERIFICATION.md`)

| 항목 | 결과 |
|---|---|
| MakeCode 소스 컴파일 (pxt-arcade 4.2.1 공식 컴파일러) | **78 / 78 통과** (게임·미션·템플릿 48 + 코드북 예제 30) |
| JavaScript → 블록 변환(decompile) | **78 / 78 통과** — 회색 블록은 타일맵 데이터 17곳뿐 |
| 공식 Arcade 시뮬레이터 런타임 자동 플레이 테스트 | **10 / 10 통과** (+ RPG 대화·2인 대전 수동 시나리오 확인) |
| 라이브 편집기(arcade.makecode.com v4.1.32, 한국어)에 붙여넣기 → 블록 변환·실행 | DUNGEON ESCAPE FINAL 확인 |
| 던전 맵 경로(BFS) | 스테이지 1: 138/138칸, 스테이지 2: 55/55칸, 퍼즐: 문을 열기 전 탈출 불가·연 뒤 39/39칸 |
| 슬라이드 레이아웃 (1920×1080, 1366×768) | 125장 넘침 0건, 스크립트 오류 0건 |
| 지정 폰트 로딩 (Chrome) | 제목 DnfBitbeatV2, 본문 Cafe24Surround (2026-12-07 본문 폰트 교체: PixelFull13이 화면에 표시되지 않아 교사 지정 폰트로 변경) |

테스트 중 발견한 실제 버그(플랫폼 템플릿에서 용암 2칸에 동시에 닿으면 생명이 2 줄어드는 문제)는 수정 후 재검증했고, DEBUG LAB 사례로 교재에 넣었습니다.

---

## 6. 교사가 직접 확인해야 할 부분 (검증 완료로 표시하지 않은 항목)

| 항목 | 이유 | 확인 방법 |
|---|---|---|
| ① 학생이 **블록을 손으로 조립**했을 때의 결과 | 블록 변환은 컴파일러로, 실행은 시뮬레이터로 검증했지만 사람이 블록을 하나씩 끌어 조립하는 과정 자체는 자동 검증할 수 없음 | 캠프 전 M01~M09와 던전 STEP 1~9를 교재 BLOCK GUIDE대로 직접 조립해 보기 (약 40분) |
| ② 한국어 블록 문구 일부 | 주요 블록은 라이브 한국어 편집기에서 확인했으나, `삭제 ⊕`를 펼친 효과 옵션 문구, 화면 효과 이름(star field), 2인용 블록 일부는 번역 표기가 다를 수 있음 | 해당 블록을 편집기에서 열어 표기 확인. 다르면 `content/*.js`의 문구 수정 후 `node tools/build_content.js` |
| ③ 본문 폰트 라이선스 | 본문 폰트를 Cafe24Surround(카페24 써라운드, 눈누 jsDelivr 링크)로 교체함 (2026-12-07) | 카페24 무료 폰트 안내에서 학교 수업 사용 조건 확인 |
| ④ 공식 링크 실시간 접속 | 링크 경로는 MakeCode 공식 문서 저장소에서 존재를 확인했으나, 작업 환경에서 외부 사이트 직접 접속은 차단됨 | 교재의 링크를 학교 크롬북에서 한 번씩 클릭 |
| ⑤ 학교 웹 필터 | `arcade.makecode.com`, `*.makecode.com`, `makecode.net`, `cdn.jsdelivr.net`, `cdn.df.nexon.com` 허용 여부 | 학생 계정 크롬북으로 교재와 MakeCode 접속 |
| ⑥ 전자칠판 터치 | 가상 패드는 포인터 이벤트로 구현·자동 테스트했으나 실제 터치 패널은 확인 못 함 | 미리보기 플레이어의 ▲▼◀▶ A B를 손으로 눌러 보기 |
| ⑦ PNG 프로젝트 파일 | 4번 절차로 교사가 생성 | 생성한 PNG를 다른 크롬북에서 **파일 가져오기**로 열어 보기 |

---

## 7. 라이선스·출처

- 교재 코드, 콘텐츠, 픽셀 아트(`js/pixelart.js`, `assets/sprites`, `assets/icons`, `assets/backgrounds`): 이 프로젝트에서 새로 제작. 상업 게임 캐릭터·그래픽을 복제하지 않았습니다.
- `games/runtime/*`, MakeCode 갤러리 이미지(`assets/images/gallery`), 시뮬레이터 캡처: Microsoft MakeCode (pxt-arcade / pxt-core), **MIT License** — `games/runtime/LICENSE-*.txt`
- 대체 폰트 Galmuri11 / GalmuriMono11: © quiple, **SIL OFL 1.1** — `assets/fonts/Galmuri-OFL.md`
- DnfBitbeatV2(던파 비트비트체 v2): © 넥슨코리아. 넥슨 서체 라이선스상 무료·상업적 이용·임베딩 가능, 파일 수정 재배포 금지 (CDN 원본 링크로만 사용)
- 본문 Cafe24Surround(카페24 써라운드): 눈누(projectnoonnu) jsDelivr 링크로 사용. 카페24 무료 폰트 — 상업·비상업 무료 사용 가능 여부는 카페24 폰트 안내 확인
- MakeCode는 Microsoft의 상표입니다. 이 교재는 Microsoft와 무관한 교육용 자료입니다.
