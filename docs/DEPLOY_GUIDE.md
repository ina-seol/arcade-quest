# ARCADE QUEST — 실행 및 배포 안내서

## A. GitHub Pages로 배포 (권장)

1. GitHub에 새 저장소 만들기 (예: `arcade-quest`, Public)
2. 이 폴더의 **모든 파일**을 저장소 루트에 업로드 (`index.html`이 루트에 있어야 함)
   - 웹에서: 저장소 → **Add file → Upload files** → 폴더 내용 끌어다 놓기 → Commit
   - `games/bin`(약 25MB, 파일 11개)도 함께 올려야 게임 미리보기가 작동합니다 (파일당 100MB 제한 이내)
3. **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: main / (root)** → Save
4. 1~3분 뒤 `https://<계정>.github.io/arcade-quest/` 접속 확인
5. 교사 PC에서 확인할 것: 타이틀 폰트가 픽셀 제목체로 보이는지, ▶ 플레이로 게임이 실행되는지, 자료실 파일이 내려받아지는지

> 모든 경로는 상대 경로라 저장소 이름이 달라도 작동합니다. 서버 설정·빌드 과정은 필요 없습니다.

## B. Google Classroom 게시

1. 수업 → **수업 탭 → 만들기 → 자료**: 제목 "ARCADE QUEST 교재", 링크에 GitHub Pages 주소
2. **만들기 → 과제** 5개: `resources/classroom/DAY0N_assignment.txt` 내용을 안내에 붙여 넣기 (교재 SAVE & SUBMIT 슬라이드의 **⧉ 과제 안내문 복사**도 같은 내용)
   - 예약 게시: 각 일차 수업 시작 시각, 마감: 그날 수업 종료 후
   - 첨부(선택): 교사가 만든 시작 프로젝트 PNG (README 4장 참고)
3. 기획서·테스트 보고서: `resources/worksheets/*.txt`로 Google 문서 사본을 만들거나, `GOOGLE_FORMS_QUESTIONS.md` 문항으로 설문 생성 (이메일 수집 끔)
4. 특정 차시로 바로 보내기: 링크 뒤에 `#s=l5` 처럼 붙이기 (목차 T에서 슬라이드 id 확인)

## C. 수업 당일 운영

| 시점 | 할 일 |
|---|---|
| 시작 5분 전 | 교재 열기 → `T` 목차에서 해당 LEVEL INTRO로 이동 → `F` 전체 화면 |
| 설명 | `→` 진행. 미션 화면에서 [⟨/⟩ 정답 코드], [🐞 자주 하는 실수], [정답 블록]은 필요할 때만 펼치기 |
| 실습 | BUILD TIME 슬라이드의 ▶ 시작 (오른쪽 위 시계에도 표시, 클릭하면 일시정지) |
| 쉬는 시간 | BREAK 슬라이드의 10분 타이머 |
| 마무리 5분 | SAVE & SUBMIT 슬라이드 → 함께 💾 저장 → 파일 이름 → 클래스룸 제출 |

## D. 학생 크롬북 화면 배치 팁

교재 창과 MakeCode 창을 나란히: 창 제목 표시줄을 끌어 화면 왼쪽/오른쪽 끝에 놓기 (또는 `Alt + [` / `Alt + ]`). 교재는 좁은 창에서도 비율을 유지하며 축소됩니다.

## E. 오프라인 / 인터넷이 불안정할 때

- `dist/ArcadeQuest_offline.html` 하나만 USB·드라이브로 배포하면 슬라이드·블록 가이드·정답 코드·퀴즈·코드북·과제 안내문(다운로드 포함)이 모두 작동합니다.
- 포함되지 않는 것: 게임 미리보기 플레이어(대신 실제 실행 화면 이미지 제공), 외부 링크.
- MakeCode Arcade 자체는 인터넷이 필요합니다. 오프라인용 MakeCode 앱은 학교 정책에 따라 별도 설치(https://arcade.makecode.com/offline-app)를 검토하세요. 이 교재는 MakeCode가 오프라인에서 동작한다고 가정하지 않습니다.

## F. 내용 수정하기 (선택)

1. 슬라이드 문구: `content/lessons.js` / 미션: `content/missions.js` / 게임·템플릿: `content/games.js` / 사전: `content/glossary.js` / 퀴즈: `content/quiz.js` / 과제·지도안: `content/classroom.js`
2. 터미널에서 `node tools/build_content.js` (자료실 문서·안내문 재생성) → `python3 tools/build_single.py` (오프라인판 재생성)
3. 브라우저 새로고침으로 확인 후 GitHub에 다시 업로드

## G. 문제 해결

| 증상 | 해결 |
|---|---|
| 제목이 일반 픽셀체(Galmuri)로 보임 | 외부 폰트 CDN 차단. 웹 필터에서 `cdn.df.nexon.com`, `cdn.jsdelivr.net` 허용. 차단돼도 교재는 정상 작동(대체 폰트) |
| ▶ 플레이를 눌러도 "불러오지 못했습니다" | `games/bin` 폴더 업로드 누락 또는 오프라인판 사용 중 |
| 목차·체크가 이상함 | 목차(T) → [진행 기록 초기화] |
| 화면이 작게 보임 | 브라우저 확대 100% 확인, `F` 전체 화면 |
| 코드 복사가 안 됨 | `http://` 가 아닌 `https://`(GitHub Pages) 또는 파일로 열기. 안 되면 코드 영역을 드래그해 복사 |
