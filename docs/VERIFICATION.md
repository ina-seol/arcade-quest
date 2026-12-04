# ARCADE QUEST — 검증 보고서

## 1. 검증 환경

- MakeCode Arcade 컴파일러: npm `pxt-arcade@4.2.1` (pxt-core 13.2.1, pxt-common-packages 14.1.4) — 공식 편집기와 같은 TypeScript→Arcade 컴파일러와 블록 디컴파일러(`pxtc.decompile`)
- 실행: 같은 패키지의 공식 시뮬레이터 런타임(pxtsim/common-sim/sim)을 Headless Chromium에서 구동, 키 입력 자동화 + 게임 내부 상태를 `console.log`로 읽어 판정
- 라이브 확인: 2026-12-04 arcade.makecode.com (v4.1.32, 한국어)에서 DUNGEON ESCAPE FINAL을 JavaScript 탭에 붙여넣기 → 블록 변환 → 시뮬레이터 실행 확인, 한국어 툴박스 블록 문구 추출
- 폰트: 같은 브라우저에서 `FontFace.load()`로 DnfBitbeatV2(.otf), PixelFull13(.woff2) 지정 URL 로딩 성공 확인
- 레이아웃: Playwright로 125장 전부 1920×1080, 1366×768 렌더, 슬라이드 경계 밖으로 나간 요소·스크립트 오류 자동 검사

## 2. 컴파일 및 블록 변환 (78개)

| 파일 | 컴파일 | 블록 변환 | 회색(JS) 블록 |
|---|---|---|---:|
| DE_step01_player.ts | OK | OK | 0 |
| DE_step02_move.ts | OK | OK | 0 |
| DE_step03_tilemap.ts | OK | OK | 1 |
| DE_step04_walls.ts | OK | OK | 1 |
| DE_step05_start_camera.ts | OK | OK | 1 |
| DE_step06_keys.ts | OK | OK | 1 |
| DE_step07_collect.ts | OK | OK | 1 |
| DE_step08_exit.ts | OK | OK | 1 |
| DE_step09_win_lose.ts | OK | OK | 1 |
| DungeonEscape_ADVANCED.ts | OK | OK | 2 |
| DungeonEscape_FINAL.ts | OK | OK | 1 |
| DungeonEscape_MID.ts | OK | OK | 1 |
| DungeonEscape_START.ts | OK | OK | 1 |
| G01_Algorithm.ts | OK | OK | 0 |
| G02_Sequence.ts | OK | OK | 0 |
| G03_Loop.ts | OK | OK | 0 |
| G04_IfElse.ts | OK | OK | 0 |
| G05_Variable.ts | OK | OK | 0 |
| G06_Event.ts | OK | OK | 0 |
| G07_Function.ts | OK | OK | 0 |
| G08_Parameter.ts | OK | OK | 0 |
| G09_Coordinatesxy.ts | OK | OK | 0 |
| G10_Randomnumber.ts | OK | OK | 0 |
| G11_Sprite.ts | OK | OK | 0 |
| G12_SpriteKind.ts | OK | OK | 0 |
| G13_PixelArt.ts | OK | OK | 0 |
| G14_Tilemap.ts | OK | OK | 1 |
| G15_Wall.ts | OK | OK | 1 |
| G16_Overlap.ts | OK | OK | 0 |
| G17_Velocity.ts | OK | OK | 0 |
| G18_Acceleration.ts | OK | OK | 0 |
| G19_Gravity.ts | OK | OK | 0 |
| G20_Projectile.ts | OK | OK | 0 |
| G21_CameraFollow.ts | OK | OK | 0 |
| G22_Score.ts | OK | OK | 0 |
| G23_Life.ts | OK | OK | 0 |
| G24_Countdown.ts | OK | OK | 0 |
| G25_Spawning.ts | OK | OK | 0 |
| G26_Destroy.ts | OK | OK | 0 |
| G27_GameState.ts | OK | OK | 0 |
| G28_WinLose.ts | OK | OK | 0 |
| G29_Debugging.ts | OK | OK | 0 |
| G30_GameBalance.ts | OK | OK | 0 |
| GD_step01_space_bg.ts | OK | OK | 0 |
| GD_step02_ship.ts | OK | OK | 0 |
| GD_step03_move.ts | OK | OK | 0 |
| GD_step04_stay_in_screen.ts | OK | OK | 0 |
| GD_step05_fire.ts | OK | OK | 0 |
| GD_step06_spawn.ts | OK | OK | 0 |
| GD_step07_random_move.ts | OK | OK | 0 |
| GD_step08_hit_enemy.ts | OK | OK | 0 |
| GD_step09_crash.ts | OK | OK | 0 |
| GD_step10_life_score.ts | OK | OK | 0 |
| GD_step11_win_lose.ts | OK | OK | 0 |
| GD_step12_balance.ts | OK | OK | 0 |
| GalaxyDefender_ADVANCED.ts | OK | OK | 0 |
| GalaxyDefender_FINAL.ts | OK | OK | 0 |
| GalaxyDefender_MID.ts | OK | OK | 0 |
| GalaxyDefender_START.ts | OK | OK | 0 |
| M01.ts | OK | OK | 0 |
| M02.ts | OK | OK | 0 |
| M03.ts | OK | OK | 0 |
| M04.ts | OK | OK | 0 |
| M05.ts | OK | OK | 0 |
| M06.ts | OK | OK | 0 |
| M07.ts | OK | OK | 0 |
| M08.ts | OK | OK | 0 |
| M09.ts | OK | OK | 0 |
| M10.ts | OK | OK | 0 |
| M11.ts | OK | OK | 0 |
| M12.ts | OK | OK | 0 |
| MonsterSnackHunt_final.ts | OK | OK | 0 |
| T01_PlatformAdventure.ts | OK | OK | 1 |
| T02_MonsterRPG.ts | OK | OK | 1 |
| T03_GalaxyShooter.ts | OK | OK | 0 |
| T04_PixelRacer.ts | OK | OK | 0 |
| T05_PuzzleDungeon.ts | OK | OK | 1 |
| T06_PixelArena.ts | OK | OK | 0 |

회색 블록은 모두 `tiles.createTilemap(...)` 타일맵 데이터 자리입니다(블록 화면에서는 타일맵 편집기로 직접 그리도록 안내).

## 3. 공식 런타임 자동 플레이 테스트

| 테스트 | 결과 | 게임 내부 로그 |
|---|---|---|
| M09 Snack: 간식 먹으면 점수 +1 | **PASS** | T start score=0 / T after1 score=1 / T after2 score=2 |
| DUNGEON FINAL: 열쇠·탈출·몬스터 | **PASS** | T keys_on_map=3 / T monsters=1 life=3 / T at_exit_without_keys keyCount=0 / T collected keyCount=3 score=300 / T after_monster life=2 / T reached_exit |
| DUNGEON ADVANCED: 스테이지2·상자·포털 | **PASS** | T stage=1 keys=3 monsters=1 / T stage=2 keys=3 monsters=1 score=300 / T chest score=800 / T portal onRed=true / T stage2 keys=3 |
| GALAXY FINAL: 자동삭제·격추·충돌 | **PASS** | T enemies_alive_after5s=2 score=0 / T after_fire score=1 / T after_crash lost=1 crashedEnemyGone=yes |
| GALAXY ADVANCED: 보스 | **PASS** | T bossMode=true bossHP=0 / T bossHP=0 |
| T01 PLATFORM: 자동 플레이 완주 | **PASS** | T t=0 col=1 life=3 score=0 / T t=1 col=4 life=3 score=0 / T t=2 col=9 life=3 score=0 / T t=3 col=13 life=3 score=0 / T t=4 col=18 life=3 score=10 / T t=5 col=23 life=3 score=10 / T t=6 col=28 life=3 score=10 / T t=7 col=33 life=3 score=20 |
| T01 PLATFORM: 용암 2칸 동시 = 생명 -1 | **PASS** | T life0=3 / T after life=2 |
| T03 SHOOTER: 보스 격파 | **PASS** | T bossOn=true score=10 / T bossHP=0 |
| T04 RACER: 생존 점수·가속 | **PASS** | T score=6 trafficSpeed=70 sprites=1/2 |
| T05 PUZZLE: 순서 퍼즐 | **PASS** | T door_without_key opened=false / T pressed=true keys=1 / T hasKey=true / T door_with_key opened=true x=169 |

수동 시나리오(같은 런타임, 스크린샷 확인): T02 MONSTER RPG — NPC 대화 후 크리스탈 5개 → YOU WIN / T06 PIXEL ARENA — 플레이어 2 코인 10개 → "PLAYER 2 WINS!" / 모든 미션·단계·템플릿 31+12개 실행 화면 캡처(오류 0).

## 4. 발견·수정한 문제

| 발견 | 원인 | 조치 | 재검증 |
|---|---|---|---|
| 플랫폼 템플릿: 용암 2칸에 동시에 빠지면 생명 -2 | 타일 겹침 이벤트가 겹친 타일마다 순차 실행되어 "무적 변수 + pause" 방식이 통하지 않음 | "내 몸 가운데 타일이 용암일 때만" 조건으로 변경, 먼저 출발점으로 이동 | 생명 3→2 (PASS) |
| 던전: 바닥과 벽 타일이 둘 다 밝은 색이라 구분 어려움 | 갤러리 타일 선택 | 바닥을 floorDark0으로 변경 | 재캡처 |
| 블록 서랍이 처음부터 열림 / 위젯 캔버스 넘침 | CSS `hidden` 우선순위, 캔버스 크기 | `[hidden]{display:none!important}`, 위젯 최대 높이 | 넘침 0건 |

## 5. 경로(BFS) 검증

- DUNGEON 스테이지 1 (20×15): 출발점에서 바닥 138/138칸, 열쇠 3, 몬스터 1, 탈출 1 모두 도달
- DUNGEON 스테이지 2 (12×11): 55/55칸 (보물 상자·포털 포함)
- PUZZLE DUNGEON: 잠긴 문을 벽으로 볼 때 탈출구 도달 불가(퍼즐 성립), 문을 열면 39/39칸
- MONSTER RPG (16×12): 107/107칸
- PLATFORM: 자동 점프 봇이 9초 안에 도착점 도달(점프 높이 36px·거리 68px > 최대 간격 2칸)

## 6. 검증하지 못한 항목

README 6장 "교사가 직접 확인해야 할 부분" 참조 (사람의 블록 조립 과정, 일부 한국어 블록 표기, PixelFull13 라이선스, 외부 링크 실시간 접속, 학교 웹 필터, 전자칠판 터치, PNG 프로젝트 파일 생성).
