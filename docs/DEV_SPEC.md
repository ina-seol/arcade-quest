# ARCADE QUEST — 수업자료 HTML 개발명세서

## 1. 개요

| 항목 | 내용 |
|---|---|
| 제품 | 교사·학생 공통 PPT형 인터랙티브 HTML 수업자료 1종 (`index.html`) |
| 대상 | 초5 30명, 5일 × (40분 + 휴식 10분 + 40분) = 10차시 400분 |
| 사용 환경 | 전자칠판 1920×1080 (교사, 전체 화면), Chromebook 1366×768 (학생), Chrome 최신 |
| 배포 | GitHub Pages 정적 호스팅 (서버·DB·유료 API·AI API 없음) + 단일 HTML 오프라인판 |
| 외부 연동 | MakeCode Arcade(새 탭 링크), Google Classroom(교사가 링크·과제 게시) |
| 독립성 | THE CODE PLAN과 코드·데이터·기능 공유 없음 |

## 2. 화면 구조

```
┌ HUD ──────────────────────────────────────────────────────────────┐
│ ARCADE QUEST │ DAY·LEVEL·슬라이드명 │ QUEST % │ EXP │ ⏱ │ 📜 ★ 📦 ☰ ⛶ │
├ STAGE (1600×900 논리 캔버스를 화면에 맞게 scale) ───────────────────┤
│                         슬라이드                                    │
├ NAV ──────────────────────────────────────────────────────────────┤
│ ◀ PREV │ ▮▮▮▮▮▮▯▯▯▯ (슬라이드 점프 막대, LEVEL 경계 간격) │ n/125 │ NEXT ▶ │
└───────────────────────────────────────────────────────────────────┘
오버레이: 목차(T) · PIXEL CODE BOOK(C) · CODE CHALLENGE(Q) · 자료실 · 타이머 · 게임 플레이어
```

- 1600×900 논리 크기로 레이아웃 후 `transform: scale()`로 맞춤 → 1920×1080·1366×768·전체 화면 어디서나 비율 유지, 잘림 없음.
- 폭 760px 미만(휴대폰 등)에서는 `body.flow` 반응형 세로 흐름 레이아웃으로 전환.
- 글자: 제목 50~96px, 본문 21~29px (1600 기준) → 1920 화면에서 본문 25~35px.

## 3. 디자인 시스템

- 컬러: 배경 `#17182E`, 보조 `#252740`, 패널 `#343655`, 텍스트 `#F5F0DF`, 골드 `#F6CD75`, 스카이 `#7EC8E3`, 민트 `#82D4AC`, 라벤더 `#B695E8`, 코랄 `#E98B83`, 테두리 `#595B82`.
- 일차별 강조색 `[data-day]`: D1 하늘·초록 / D2 보라·회색 / D3 남·하늘 / D4 민트·주황 / D5 골드·아이보리.
- 폰트: 제목 `DnfBitbeatV2` → `Galmuri11-Bold`(로컬) → monospace / 본문·UI `Cafe24Surround`(카페24 써라운드) → `Galmuri11`(로컬) → 맑은 고딕. 지정 CSS(@font-face 2종, `--font-title`, `--font-body`, 선택자 규칙) 그대로 적용.
- 코드: 기본 `GalmuriMono11`(고정폭 픽셀, 0/O·1/l·괄호 구분 명확, 들여쓰기 정렬) — 목차의 [코드 글꼴 바꾸기]로 `PixelFull13` 우선으로 전환 가능.
- 픽셀 프레임: 4px 잉크 테두리 + 안쪽 명암 + 바깥 라인(`.pframe`), 픽셀 버튼(`.pbtn`), 칩, 인벤토리 슬롯, 대화창, 퀘스트 로그, HP바, 업적 배너.
- 그래픽: `js/pixelart.js`의 오리지널 16×16 아트 30종(개발자, 모험가, 슬라임, 유령, 로봇, 우주선, 외계인, 보스, 열쇠, 보물상자, 하트, 코인, 크리스탈, 벽·바닥·탈출 타일, 포털, 레이저, 게임패드, 트로피 등)을 캔버스로 그려 `image-rendering: pixelated`로 확대. 이모지 아이콘 대체 없음(일부 버튼 기호 제외).
- 움직임: 깜빡임·흔들림은 타이틀·NPC에만, `prefers-reduced-motion` 및 [애니메이션 줄이기] 지원.

## 4. 슬라이드 데이터 모델 (`content/lessons.js`)

```js
{ type, day: 0~5, lv: 1~10, id, title, sec?, timer?(분), exp? , …type별 필드 }
```

| type | 용도 | 주요 필드 |
|---|---|---|
| title / worldmap | 타이틀(PRESS START) / 스테이지 선택 월드맵 | – |
| stage | 일차 표지 | (AQ_DAYS) |
| level | LEVEL INTRO — 오늘의 미션 (NPC 대화창) | npc, speaker, quest, shot/art |
| goals | LEARNING GOAL + 40분 QUEST LOG (지도안에서 자동) | (AQ_PLANS) |
| preview | GAME PREVIEW — 실제 런타임 플레이 | game, shot, body |
| concept / widget | CONCEPT 설명 / 체험 위젯 | body, side, widget(coords·velocity·tilepaint·loops·balance) |
| mission | 기초 미션 QUEST 화면 | m (M01~M12) |
| step | 게임 단계별 CODE GUIDE | game(dungeon·galaxy), n |
| fullcode | 전체 블록 구조 + 전체 코드 | file, treeKey |
| blueprint | 타일맵 설계도 | map, reach |
| build | BUILD TIME 체크리스트 + 큰 타이머 | min, tasks, hint |
| challenge | CHALLENGE 심화 과제 카드 | game / items, file, play |
| debug | DEBUG LAB (해결 방법 가림) | game / items |
| clear | LEVEL CLEAR 체크 + 퀴즈 | quiz[], checks[] |
| submit | SAVE & SUBMIT + 클래스룸 안내문 복사 | dayNo |
| break | 10분 쉬는 시간 (HP 회복 바) | – |
| templates / template | 장르 갤러리 / 템플릿 상세(탭 6개) | cur |
| form | 기획서·테스트 보고서 (복사·인쇄) | form(gdd·report) |
| awards / ending | 시상 / 엔딩 | – |

### QUEST 화면 (mission · step) 레이아웃
```
LEVEL xx · QUEST xx
┌ NPC │ MISSION xx — EN │ 학생용 문제(큰 글씨) │ 카테고리 경로 ┐ [⟨/⟩ 정답 코드] [🐞 자주 하는 실수]
├ BLOCK GUIDE ──────────────────────────────┬ RESULT ────────────┤
│ 블록 그림(카테고리 색, C자 중첩,           │ 실제 시뮬레이터 캡처  │
│  NEW=금색 테두리, 기존=흐리게)  │ ①카테고리 칩 열기 → │ 실행 결과 설명        │
│                                  │  블록 이름 → 끼울 위치│                      │
│                                  │  ✎ 값 바꾸기          │                      │
├ ★ BONUS QUEST ─────────────────────────────── [정답 블록] ┤
LEVEL xx / 10                                       EXP +100
```
- 정답 코드 서랍: JavaScript 전체 + 이번 단계에서 추가된 줄 노란 강조(이전 단계와 자동 비교), `img\`…\``·타일맵 데이터는 접어서 표시하고 복사 시 전체 복사.

## 5. 블록 렌더러 (`js/blocks.js`)

노드 `[cat, text, children?, elseLabel?, elseChildren?]`, 접두사 `^` 이벤트(모자형) · `!` 새 블록 · `~` 기존 블록.
텍스트 토큰: `{변수}` 빨간 변수 칩, `(숫자)` 흰 타원, `"문자열"`, `<드롭다운>`, `[img:아트]`, `[gal:갤러리이미지]`, `«카테고리|리포터»` 둥근 블록, `⟪카테고리|조건⟫` 육각 블록, `⊕` 펼치기.
카테고리 색은 pxt-arcade 4.x 소스(`//% color=`, `pxtarget.json blockColors`)에서 추출: 스프라이트 #4B7BEC, 컨트롤러 #D54322, 게임 #8854D0, 음악 #E30FC0, 장면 #4B6584, 정보 #CF6A87, 반복 #20BF6B, 논리 #45AAF2, 변수 #EC3B59, 계산 #A55EEA 등.
블록 한국어 문구는 라이브 한국어 편집기의 툴박스에서 추출한 표기(예: "스프라이트 종류 Player 스프라이트 가 스프라이트 종류 Food otherSprite 와 닿았을 때", "keyCount 값 1 증가", "카운트다운 시작 30 (s)")를 사용.

## 6. 게임 미리보기 (`games/player.html`)

- `resources`의 MakeCode 소스를 pxt-arcade 4.2.1로 미리 컴파일한 `bin/*.js`를 **공식 Arcade 시뮬레이터 런타임**(pxtsim/common-sim/sim, MIT)으로 실행 → 실제 MakeCode와 같은 동작.
- 슬라이드 안 iframe 또는 새 창. 화면 클릭 후 키보드, 또는 터치 가상 패드(▲▼◀▶ A B → 합성 키 이벤트). 기본 음소거, ↻ 다시 시작, 게임 오버 후 A로 재시작.
- "MakeCode 런타임 미리보기 · 편집은 MakeCode에서" 표시로 실제 프로젝트와 구분. BALANCE LAB 등 위젯은 "HTML 체험판" 배지.
- 지연 로딩: 플레이 버튼을 누를 때만 게임(약 300KB gzip)을 받음.

## 7. 저장소·개인정보

`localStorage['arcadeQuest.v1']` = `{ i: 현재 슬라이드, max, checks: {체크리스트 키: true}, exp, rm, pxcode }` 외 저장 없음. 폼(기획서·테스트 보고서) 입력은 저장하지 않으며 클래스룸 문서/설문으로 제출하도록 안내. [진행 기록 초기화] 제공.
정답 가리기는 수업 진행 편의 기능이며 보안 기능이 아님(정답은 `content/*.js`에 존재) — 교사용 전체 정답은 `resources/teacher`로 분리.

## 8. 접근성·호환

키보드 전 기능, 포커스 표시(점선), `aria-label`/`role=dialog`, 라이브 영역(현재 위치), 색만으로 정보 전달하지 않기(블록에 카테고리 이름 병기), 감소된 움직임, 자동 재생 소리 없음, 외부 링크 새 탭(`rel=noopener`), 상대 경로(GitHub Pages 하위 경로 호환), `file://` 직접 열기 지원(fetch 미사용, 스크립트 태그로 데이터 로드).

## 9. 빌드 파이프라인

```
tools/gen_makecode.py   → resources/**/*.ts (미션·게임 단계·템플릿, 타일맵 생성 + BFS 검증)
tools/verify.py         → pxt-arcade 컴파일 + 블록 변환 (verification/verify.json, blocks/*.xml)
tools/runtime_tests.py  → 공식 시뮬레이터 자동 플레이 (verification/runtime_results.json)
tools/capture.py        → assets/images/sim/*.png 실행 화면
tools/build_bins.py     → games/bin/*.js 미리보기 게임
node tools/build_content.js → content/generated.js + resources 문서(.md/.txt/.html)
python3 tools/build_single.py → dist/ArcadeQuest_offline.html
tools/check_slides.py   → 전 슬라이드 렌더·넘침·콘솔 오류 검사
```
※ Python 도구는 작업 환경의 pxt-arcade 설치 경로(`/home/claude/mc`)를 가정합니다. 다른 PC에서는 `npm i pxt-arcade` 후 스크립트 상단 경로를 바꾸세요. 수업 운영에는 필요하지 않습니다.
