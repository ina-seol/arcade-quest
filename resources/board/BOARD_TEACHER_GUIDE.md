# ARCADE QUEST · BOARD EDITION — 레트로 아케이드 보드 수업 교사 가이드

교재 주소: https://ina-seol.github.io/arcade-quest/board/
(기본 교재 https://ina-seol.github.io/arcade-quest/ 와 내용은 같고, 보드 활동 슬라이드 10장이 추가된 버전입니다.)

## 1. 준비물

| 준비물 | 수량 (2인 1대 기준) | 비고 |
|---|---|---|
| micro:bit 레트로 아케이드 PRO (ELECFREAKS) | 학생 수 ÷ 2 + 예비 1~2대 | 보드마다 번호 스티커 |
| micro:bit **V2** | 보드 수와 같게 | **V1은 Arcade를 실행할 수 없음.** 뒷면에 마이크가 있으면 V2 |
| USB 데이터 케이블 (micro:bit 쪽 마이크로 USB) | 보드 수와 같게 | 충전 전용 케이블은 드라이브가 안 잡힘 |
| 보드용 건전지 + 예비 | 제품 설명서 기준 | 교사만 교체 |
| 반납 바구니 · 번호표 | 1세트 | |

1인 1대라면 드라이버·테스터 역할을 한 학생이 모두 맡으면 됩니다. 시연용 몇 대뿐이라면 BOARD TIME을 "교사 시연 + 모둠 대표 체험"으로 진행하세요.

## 2. 수업 전 점검 (캠프 2~3일 전)

1. **크롬북 USB 저장장치 허용 확인** — 학교 관리 크롬북은 외부 저장장치(USB 드라이브)가 정책으로 막혀 있을 수 있습니다. 크롬북 1대에 micro:bit를 연결해 파일 앱에 `MICROBIT` 드라이브가 보이는지 먼저 확인하세요. 안 보이면 학교 크롬북 관리자에게 외부 저장장치 허용을 요청합니다.
2. **실험 기능 켜기** — MakeCode Arcade 오른쪽 위 ⚙ → 정보(About) → 실험(Experiments) → `Experimental Hardware` = Enabled. 크롬북(브라우저)마다 한 번 필요합니다. DAY 1에 학생이 직접 하거나, 미리 켜 두세요.
3. **게임 11종 보드 테스트** — 보드 1대로 교재의 완성 게임(MONSTER SNACK HUNT, DUNGEON ESCAPE, GALAXY DEFENDER, 템플릿 6종)을 한 번씩 FLASH해 보세요. 다운로드 창에서 하드웨어 목록 맨 아래의 `N3`(micro:bit V2 / Retro Shield) 선택 → `.hex` → `MICROBIT` 드라이브에 끌어다 놓기.
   - micro:bit V2는 메모리(RAM 128KB)가 작아서, 큰 이미지·많은 스프라이트를 쓰는 게임은 느려지거나 에러 코드가 나올 수 있습니다. 이 교재의 게임은 보드에서 직접 실행 검증을 하지 못했으므로(개발 환경에서 하드웨어 사용 불가) **반드시 수업 전 1회 실행**을 권장합니다.
4. **보드 번호 붙이기 · 모둠 배정** — 매일 같은 번호 보드를 쓰게 하면 분실·고장 추적이 쉬워집니다.

## 3. 차시별 BOARD TIME (총 10장 추가)

| 위치 | 슬라이드 | 시간 | 내용 |
|---|---|---|---|
| 오리엔테이션 | 보드 소개 · 사용 약속 · FLASH 5단계 · 문제 해결 | 8분 | 부품 6가지, 안전 규칙, 게임 넣는 법 |
| LEVEL 01 끝 | BOARD TIME 1 — 첫 FLASH | 7분 | 실험 기능 켜기, 이동 게임 넣기 |
| LEVEL 02 끝 | BOARD TIME 2 — SNACK HUNT 출시 | 6분 | 역할 교대, 짝 게임 플레이 |
| LEVEL 04 끝 | BOARD TIME 3 — 던전 탈출 | 7분 | 실제 버튼 플레이 테스트 |
| LEVEL 06 밸런스 | BOARD TIME 4 — 보드 밸런스 | 8분 | 느려짐 확인, 숫자 재조절 |
| LEVEL 08 | 보드 개발 팁 | 3분 | 화면 밖 삭제, 메모리 |
| LEVEL 10 갤러리 | 모둠 보드에 게임 넣어 전시 | (갤러리 시간 안) | |
| 마지막 | BOARD RETURN | 3분 | 반납 |

BOARD TIME은 각 차시 BUILD TIME 안에서 시간을 떼어 씁니다. 진도가 밀리면 BOARD TIME 2·3 중 하나를 생략해도 됩니다.

## 4. 자주 생기는 문제

| 증상 | 해결 |
|---|---|
| `MICROBIT` 드라이브가 안 보임 | 케이블 재연결 → 다른 포트 → 데이터 케이블로 교체 → 크롬북 USB 정책 확인 |
| 하드웨어 목록에 N3가 없음 | 실험 기능(Experimental Hardware) 켜고 새로고침 |
| 화면이 비어 있음 | 처음 꽂은 보드는 정상(아직 게임 없음). 전원 스위치·리셋·micro:bit 체결 확인 |
| 게임이 느림 / 에러 코드 | 020 = 메모리 부족. 스프라이트 수·큰 이미지 줄이기, 화면 밖 자동 삭제 켜기 |
| .hex를 클래스룸에 제출 | 제출은 💾 PNG로. .hex는 보드에 넣는 파일 |

## 5. 출처
- ELECFREAKS Wiki, micro:bit Retro Arcade (다운로드 절차, 실험 기능 설정)
- MakeCode for micro:bit, Experiments 안내
- 제품 판매 페이지: robotscience.kr (micro:bit 레트로 아케이드 PRO, micro:bit 별매)
