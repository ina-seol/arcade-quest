# 기초 코딩 미션 12종 (문제 · 블록 · 정답 · 해설)

모든 정답 코드는 pxt-arcade 4.2.1 컴파일러로 컴파일·블록 변환을 검증했고, 실행 화면은 공식 Arcade 시뮬레이터 런타임으로 캡처했습니다.

| 번호 | 미션 | 핵심 학습 요소 | 구분 | 차시 |
|---|---|---|---|---|
| 01 | 첫 번째 몬스터 소환 | 스프라이트 생성 | 필수(DAY 1) | LEVEL 01 |
| 02 | 몬스터 움직이기 | 방향키와 입력 | 필수(DAY 1) | LEVEL 01 |
| 03 | 달리기 속도 변경 | 매개변수와 속도 | 필수(DAY 1) | LEVEL 01 |
| 04 | 원하는 위치에 배치 | x, y 좌표 | 필수(DAY 1) | LEVEL 01 |
| 05 | 화면 밖으로 나가지 않기 | 스프라이트 속성 | 필수(DAY 1) | LEVEL 01 |
| 06 | 보물 획득하기 | 충돌(겹침) 이벤트 | 필수(DAY 1) | LEVEL 02 |
| 07 | 점수 올리기 | 점수 변수 | 필수(DAY 1) | LEVEL 02 |
| 08 | 무작위 위치에 아이템 배치 | 난수(랜덤) | 필수(DAY 1) | LEVEL 02 |
| 09 | 30초 타임어택 | 카운트다운 | 필수(DAY 1) | LEVEL 02 |
| 10 | 하트 3개 설정 | 체력과 게임 상태 | 심화(DAY 3 / 빠른 학습자) | LEVEL 06 |
| 11 | A 버튼으로 발사하기 | 버튼 이벤트와 발사체 | 심화(DAY 3 / 빠른 학습자) | LEVEL 05 |
| 12 | 목표 점수에 도달하면 승리 | 조건문과 종료 | 심화(DAY 3 / 빠른 학습자) | LEVEL 06 |

---

## MISSION 01. 첫 번째 몬스터 소환 — SUMMON YOUR FIRST MONSTER

- **학습 목표**: 스프라이트가 무엇인지 알고, 직접 그린 몬스터를 게임 화면에 나타낼 수 있다.
- **학생용 문제**: 하늘색 배경 위에 내가 직접 그린 슬라임 몬스터를 등장시켜라!
- **필요한 블록 위치**: 스프라이트 → 생성
- **실행 화면**: ../../assets/images/sim/M01.png

### 블록 배치 순서
1. [장면] 열기 → 배경색 설정 블록 → 시작하면 블록 안으로 끌어다 넣기  (색 칸을 눌러 하늘색(9번) 고르기)
2. [스프라이트] 열기 → mySprite 에 스프라이트 ▢ 종류 Player 저장 블록 → 배경색 설정 블록 아래에 딱 붙이기
3. 회색 네모(이미지 칸) 블록 → 클릭 → 이미지 편집기  (16×16 칸에 슬라임을 그리거나 [갤러리] 탭에서 고르고 Done(완료) 누르기)

### 블록 구조
```text
■ 시작하면   〔반복〕
    ▪ 배경색 설정 [하늘색▾]   〔장면〕  ← NEW
    ▪ mySprite 에 스프라이트 [그림:slime] 종류 [Player▾] 저장   〔변수〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M01.ts`)
```typescript
scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
```

### 실행 결과
하늘색 화면 한가운데(x 80, y 60)에 슬라임이 나타난다. 아직 움직이지는 않는다.

### 흔히 발생하는 오류
- **블록이 시작하면 밖에 떨어져 있어 회색(흐리게)으로 보인다.** → 블록을 시작하면 안쪽 홈에 "딸깍" 소리가 날 때까지 끼운다. 회색 블록은 실행되지 않는다.
- **그림을 그렸는데 화면에 아무것도 안 보인다.** → 이미지 편집기에서 투명(체크무늬) 색으로만 칠했는지 확인. 다른 색으로 칠해야 보인다.

### 심화 미션 (BONUS QUEST)
슬라임 말고 나만의 몬스터를 하나 더 그려서 Enemy 종류로 소환해 보자.

```text
■ 시작하면   〔반복〕
    ▪ mySprite 에 스프라이트 [그림:slime] 종류 [Player▾] 저장   〔변수〕
    ▪ monster 에 스프라이트 [그림:ghost] 종류 [Enemy▾] 저장   〔변수〕  ← NEW
```

---

## MISSION 02. 몬스터 움직이기 — MOVE THE MONSTER

- **학습 목표**: 방향키 입력으로 스프라이트를 움직이는 블록을 사용할 수 있다.
- **학생용 문제**: 방향키(또는 W A S D)를 누르면 슬라임이 그쪽으로 움직이게 만들어라!
- **필요한 블록 위치**: 컨트롤러 → 버튼으로 이동
- **실행 화면**: ../../assets/images/sim/M02.png

### 블록 배치 순서
1. [컨트롤러] 열기 → mySprite 를 버튼으로 이동 블록 → mySprite 생성 블록 바로 아래
2. 시뮬레이터 화면을 한 번 클릭한 뒤 방향키를 눌러 확인하기

### 블록 구조
```text
■ 시작하면   〔반복〕
    ▪ 배경색 설정 [하늘색▾]   〔장면〕
    ▪ mySprite 에 스프라이트 [그림:slime] 종류 [Player▾] 저장   〔변수〕
    ▪ mySprite 를 버튼으로 이동,   〔컨트롤러〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M02.ts`)
```typescript
scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite)
```

### 실행 결과
방향키를 누르는 동안 슬라임이 위·아래·왼쪽·오른쪽으로 움직인다.

### 흔히 발생하는 오류
- **방향키를 눌러도 움직이지 않는다.** → 시뮬레이터 화면을 먼저 클릭해야 키보드 입력이 들어간다. 블록의 변수 이름이 mySprite인지도 확인.
- **다른 스프라이트가 움직인다.** → 버튼으로 이동 블록의 변수 칸(빨간 칸)을 움직이고 싶은 스프라이트로 바꾼다.

### 심화 미션 (BONUS QUEST)
좌우로만 움직이고 위아래로는 못 움직이게 하려면? (힌트: ⊕를 눌러 vy를 바꾸기)

```text
▪ mySprite 를 버튼으로 이동, vx (100) vy (0)   〔컨트롤러〕
```

---

## MISSION 03. 달리기 속도 변경 — SPEED UP!

- **학습 목표**: 블록의 매개변수(vx, vy) 값을 바꾸어 이동 속도를 조절할 수 있다.
- **학생용 문제**: 슬라임이 기본보다 1.5배 빠르게(초당 150픽셀) 달리게 만들어라!
- **필요한 블록 위치**: 컨트롤러 → 버튼으로 이동 ⊕
- **실행 화면**: ../../assets/images/sim/M03.png

### 블록 배치 순서
1. 버튼으로 이동 블록 끝의 ⊕ 블록 → 클릭해서 vx, vy 칸 펼치기
2. vx 칸, vy 칸 블록  (두 칸 모두 100 → 150으로 바꾸기)
3. 숫자를 50, 300 등으로 바꿔 보며 느낌을 비교하기

### 블록 구조
```text
■ 시작하면   〔반복〕
    ▪ mySprite 에 스프라이트 [그림:slime] 종류 [Player▾] 저장   〔변수〕
    ▪ mySprite 를 버튼으로 이동, vx (150) vy (150)   〔컨트롤러〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M03.ts`)
```typescript
scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 150)
```

### 실행 결과
같은 시간 동안 이전보다 더 멀리 이동한다. vx는 좌우 속도, vy는 상하 속도(픽셀/초)이다.

### 흔히 발생하는 오류
- **숫자를 바꿨는데 변화가 없다.** → ⊕를 누르지 않고 다른 블록의 숫자를 바꾼 경우. 버튼으로 이동 블록의 vx, vy를 바꿔야 한다.
- **너무 빨라서 조종이 어렵다.** → 게임이 어려워질 수 있다. 80~200 사이가 조종하기 좋다(게임 밸런스).

### 심화 미션 (BONUS QUEST)
좌우는 빠르게(200), 위아래는 느리게(50) 움직이도록 바꿔 보자.

```text
▪ mySprite 를 버튼으로 이동, vx (200) vy (50)   〔컨트롤러〕
```

---

## MISSION 04. 원하는 위치에 배치 — SET THE POSITION

- **학습 목표**: 게임 화면의 x, y 좌표를 이해하고 스프라이트를 원하는 위치에 놓을 수 있다.
- **학생용 문제**: 게임이 시작되면 슬라임이 화면 왼쪽 아래(x 20, y 100)에서 출발하게 하라!
- **필요한 블록 위치**: 스프라이트 → 물리 → 위치 설정
- **실행 화면**: ../../assets/images/sim/M04.png

### 블록 배치 순서
1. [스프라이트] 열기 → mySprite 위치 설정 x 0 y 0 블록 → 버튼으로 이동 블록 아래
2. x, y 칸 블록  (x = 20, y = 100 입력 (화면 크기: 가로 160, 세로 120))

### 블록 구조
```text
■ 시작하면   〔반복〕
    ▪ mySprite 에 스프라이트 [그림:slime] 종류 [Player▾] 저장   〔변수〕
    ▪ mySprite 를 버튼으로 이동, vx (150) vy (150)   〔컨트롤러〕
    ▪ mySprite 위치 설정 x (20) y (100)   〔스프라이트〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M04.ts`)
```typescript
scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 150)
mySprite.setPosition(20, 100)
```

### 실행 결과
슬라임이 왼쪽 아래에서 시작한다. x가 커지면 오른쪽, y가 커지면 아래쪽이다.

### 흔히 발생하는 오류
- **y를 100으로 했는데 위쪽에 나타났다고 생각했다.** → 게임 화면은 위쪽이 y=0이다. 수학 그래프와 반대로, 아래로 갈수록 y가 커진다.
- **스프라이트가 화면 밖으로 사라졌다.** → x는 0~160, y는 0~120 사이 값을 쓴다. 위치는 스프라이트의 가운데 점 기준이다.

### 심화 미션 (BONUS QUEST)
슬라임을 화면 오른쪽 위 구석에 배치하려면 x, y는 몇일까?

```text
▪ mySprite 위치 설정 x (150) y (10)   〔스프라이트〕
```

---

## MISSION 05. 화면 밖으로 나가지 않기 — STAY IN SCREEN

- **학습 목표**: 스프라이트 속성(화면에 머무르기)을 켜고 끌 수 있다.
- **학생용 문제**: 아무리 방향키를 눌러도 슬라임이 화면 밖으로 나가지 못하게 막아라!
- **필요한 블록 위치**: 스프라이트 → 효과 → 화면에 머무르기
- **실행 화면**: ../../assets/images/sim/M05.png

### 블록 배치 순서
1. [스프라이트] 열기 → mySprite 화면에 머무르기 기능 켜기 블록 → 위치 설정 블록 아래
2. 한쪽 방향키를 계속 눌러 벽에서 멈추는지 확인하기

### 블록 구조
```text
■ 시작하면   〔반복〕
    ▪ mySprite 를 버튼으로 이동, vx (150) vy (150)   〔컨트롤러〕
    ▪ mySprite 위치 설정 x (20) y (100)   〔스프라이트〕
    ▪ mySprite 화면에 머무르기 기능 [켜기▾]   〔스프라이트〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M05.ts`)
```typescript
scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 150)
mySprite.setPosition(20, 100)
mySprite.setStayInScreen(true)
```

### 실행 결과
화면 가장자리에 닿으면 더 이상 나가지 않고 멈춘다.

### 흔히 발생하는 오류
- **그래도 화면 밖으로 나간다.** → 드롭다운이 "끄기"로 되어 있지 않은지, 변수 칸이 mySprite인지 확인.

### 심화 미션 (BONUS QUEST)
화면에 머무르기 대신 "벽에 닿으면 튕기기"를 켜고, 속도 설정으로 슬라임이 스스로 튕겨 다니게 해 보자.

```text
▪ mySprite 속도 설정 vx (50) vy (40)   〔스프라이트〕
▪ mySprite 벽에 닿으면 튕기기 기능 [켜기▾]   〔스프라이트〕
```

---

## MISSION 06. 보물 획득하기 — GET THE TREASURE

- **학습 목표**: 두 스프라이트가 겹쳤을 때 실행되는 충돌 이벤트를 만들 수 있다.
- **학생용 문제**: 슬라임이 간식(Food)에 닿으면 간식이 사라지게 만들어라!
- **필요한 블록 위치**: 스프라이트 → 오버랩 → 닿았을 때
- **실행 화면**: ../../assets/images/sim/M06.png

### 블록 배치 순서
1. [스프라이트] 열기 → mySprite 에 스프라이트 ▢ 종류 Player 저장 블록 → 시작하면 맨 아래  (변수 이름을 snack으로 바꾸고(드롭다운 → 새 변수), 종류를 Food로, 갤러리에서 햄버거 선택)
2. [스프라이트] 열기 → 위치 설정 블록 → 그 아래  (snack, x 120, y 30)
3. [스프라이트] 열기 → 스프라이트 종류 Player … 와 닿았을 때 블록 → 작업 공간의 빈 곳에 따로 놓기  (두 번째 종류를 Food로 바꾸기)
4. [스프라이트] 열기 → mySprite 삭제 블록 → 닿았을 때 블록 안  (mySprite 칸에 이벤트의 otherSprite를 끌어다 넣기)

### 블록 구조
```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Food▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ otherSprite 삭제   〔스프라이트〕  ← NEW
■ 시작하면   〔반복〕
    ▪ mySprite 화면에 머무르기 기능 [켜기▾]   〔스프라이트〕
    ▪ snack 에 스프라이트 [갤러리:food.smallBurger] 종류 [Food▾] 저장   〔변수〕  ← NEW
    ▪ snack 위치 설정 x (120) y (30)   〔스프라이트〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M06.ts`)
```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
})

scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 150)
mySprite.setPosition(20, 100)
mySprite.setStayInScreen(true)
let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)
snack.setPosition(120, 30)
```

### 실행 결과
슬라임을 움직여 햄버거에 닿게 하면 햄버거가 사라진다.

### 흔히 발생하는 오류
- **닿아도 아무 일도 없다.** → 닿았을 때 블록의 종류가 Player / Food인지 확인. 간식의 종류를 Player로 만들면 이벤트가 실행되지 않는다.
- **슬라임이 사라진다!** → 삭제 블록에 스프라이트(나 자신)를 넣었다. otherSprite(상대방)를 넣어야 한다.

### 심화 미션 (BONUS QUEST)
간식이 사라질 때 효과가 보이도록 삭제 블록의 ⊕를 눌러 효과를 골라 보자.

```text
▪ otherSprite 삭제 [불▾] 효과 (500) ms   〔스프라이트〕
```

---

## MISSION 07. 점수 올리기 — SCORE UP

- **학습 목표**: 점수 블록으로 게임 점수를 바꾸고 화면에 표시할 수 있다.
- **학생용 문제**: 간식을 먹을 때마다 점수가 1점씩 올라가게 만들어라!
- **필요한 블록 위치**: 정보 → 점수 변화 값
- **실행 화면**: ../../assets/images/sim/M07.png

### 블록 배치 순서
1. [정보] 열기 → 점수 변화 값 1 블록 → 닿았을 때 블록 안, 삭제 블록 아래
2. 점수 블록을 처음 쓰면 화면 오른쪽 위에 점수판이 자동으로 나타난다

### 블록 구조
```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Food▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ otherSprite 삭제   〔스프라이트〕
    ▪ 점수 변화 값 (1)   〔정보〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M07.ts`)
```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeScoreBy(1)
})

scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 150)
mySprite.setPosition(20, 100)
mySprite.setStayInScreen(true)
let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)
snack.setPosition(120, 30)
```

### 실행 결과
간식을 먹으면 오른쪽 위 점수가 1이 된다.

### 흔히 발생하는 오류
- **점수가 1이 아니라 여러 점 오른다.** → 간식을 삭제하지 않으면 겹쳐 있는 동안 계속 점수가 오를 수 있다. 삭제하거나 위치를 옮겨야 한다.
- **점수판이 안 보인다.** → 점수 블록이 시작하면 안에 있으면 처음 한 번만 실행된다. 닿았을 때 블록 안에 있어야 한다.

### 심화 미션 (BONUS QUEST)
간식 하나에 5점씩 얻도록 바꿔 보자.

```text
▪ 점수 변화 값 (5)   〔정보〕
```

---

## MISSION 08. 무작위 위치에 아이템 배치 — RANDOM SPAWN

- **학습 목표**: 난수 블록으로 아이템을 매번 다른 위치에 나타나게 할 수 있다.
- **학생용 문제**: 간식을 먹으면 사라지는 대신, 화면의 아무 곳으로 순간이동하게 만들어라!
- **필요한 블록 위치**: 계산 → 정수 랜덤값
- **실행 화면**: ../../assets/images/sim/M08.png

### 블록 배치 순서
1. 닿았을 때 안의 삭제 블록 블록 → 왼쪽 블록 목록으로 끌어다 버리기(삭제)
2. [스프라이트] 열기 → mySprite 위치 설정 블록 → 닿았을 때 안, 점수 블록 아래  (변수 칸에 otherSprite 넣기)
3. [계산] 열기 → 0 부터 10 까지의 정수 랜덤값 블록 → x 칸과 y 칸에 하나씩 끼우기  (x: 10 ~ 150, y: 10 ~ 110)

### 블록 구조
```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Food▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 점수 변화 값 (1)   〔정보〕
    ▪ otherSprite 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (10) 부터 (110) 까지의 정수 랜덤값   〔스프라이트〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M08.ts`)
```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})

scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 150)
mySprite.setPosition(20, 100)
mySprite.setStayInScreen(true)
let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)
snack.setPosition(randint(10, 150), randint(10, 110))
```

### 실행 결과
간식을 먹을 때마다 간식이 예측할 수 없는 새 위치로 이동하고 점수가 오른다.

### 흔히 발생하는 오류
- **간식이 화면 가장자리에 반쯤 잘려 나온다.** → 범위를 0~160이 아니라 10~150처럼 가장자리를 조금 남긴다.
- **가끔 1번에 2점이 오른다.** → 새 위치가 우연히 슬라임 바로 위일 수 있다. 정상 동작이지만, 범위를 바꾸거나 슬라임과 거리를 두는 규칙을 생각해 볼 수 있다.

### 심화 미션 (BONUS QUEST)
시작할 때 간식의 첫 위치도 랜덤으로 바꿔 보자.

```text
▪ snack 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (10) 부터 (110) 까지의 정수 랜덤값   〔스프라이트〕
```

---

## MISSION 09. 30초 타임어택 — 30 SEC TIME ATTACK

- **학습 목표**: 카운트다운과 종료 이벤트로 제한 시간이 있는 게임을 만들 수 있다.
- **학생용 문제**: 30초 안에 간식을 최대한 많이 먹는 MONSTER SNACK HUNT를 완성하라!
- **필요한 블록 위치**: 정보 → 카운트다운
- **실행 화면**: ../../assets/images/sim/M09.png

### 블록 배치 순서
1. [정보] 열기 → 카운트다운 시작 10 (s) 블록 → 시작하면 맨 아래  (10 → 30)
2. [정보] 열기 → 카운트다운 종료 시 블록 → 작업 공간 빈 곳
3. [게임] 열기 → 게임 오버 승리 블록 → 카운트다운 종료 시 안  (시간이 끝나면 점수가 기록되는 "승리" 화면)

### 블록 구조
```text
■ 카운트다운 종료 시   〔정보〕
    ▪ 게임 오버 [승리▾]   〔게임〕  ← NEW
■ 시작하면   〔반복〕
    ▪ snack 에 스프라이트 [갤러리:food.smallBurger] 종류 [Food▾] 저장   〔변수〕
    ▪ 카운트다운 시작 (30) (s)   〔정보〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M09.ts`)
```typescript
info.onCountdownEnd(function () {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})

scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 150)
mySprite.setPosition(20, 100)
mySprite.setStayInScreen(true)
let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)
snack.setPosition(randint(10, 150), randint(10, 110))
info.startCountdown(30)
```

### 실행 결과
오른쪽 위에 30.00부터 줄어드는 타이머가 보이고, 0이 되면 YOU WIN과 점수·최고 점수가 표시된다.

### 흔히 발생하는 오류
- **카운트다운 종료 시 블록이 없으면?** → 자동으로 "게임 오버(패배)" 화면이 나온다. 승리 화면을 원하면 이벤트를 직접 만든다.
- **타이머가 시작하자마자 끝난다.** → 숫자 단위가 초(s)이다. 30을 0.3 등으로 쓰지 않았는지 확인.

### 심화 미션 (BONUS QUEST)
간식을 먹을 때마다 시간이 2초 늘어나게 해 보자. (정보 → 카운트다운 변경 기준)

```text
▪ 카운트다운 변경 기준 (2) (초)   〔정보〕
```

---

## MISSION 10. 하트 3개 설정 — THREE HEARTS

- **학습 목표**: 생명(체력) 블록과 적 충돌 이벤트로 게임 상태를 관리할 수 있다.
- **학생용 문제**: 하트 3개로 시작하고, 슬라임을 쫓아오는 유령에 닿을 때마다 하트가 1개씩 줄게 만들어라!
- **필요한 블록 위치**: 정보 → 생명 / 스프라이트 → 추적
- **실행 화면**: ../../assets/images/sim/M10.png

### 블록 배치 순서
1. [정보] 열기 → 생명치 정하기 3 블록 → 시작하면 안
2. [스프라이트] 열기 → mySprite 에 스프라이트 ▢ 종류 Player 저장 블록 → 시작하면 안  (변수 ghost, 종류 Enemy)
3. [스프라이트] 열기 → myEnemy 가 mySprite 를 추적 블록 → 그 아래  (ghost 가 mySprite 를 추적, 속도 30)
4. [스프라이트] 열기 → …와 닿았을 때 블록 → 빈 곳  (Player 와 Enemy)
5. [정보] 열기 → 생명치 변화 값 -1 블록 → 닿았을 때 안
6. [장면] 열기 → 카메라 흔들기 블록 → 그 아래
7. [스프라이트] 열기 → 위치 설정 블록 → 그 아래  (otherSprite 를 x 랜덤, y 10 으로 (유령을 멀리 보내 연속 충돌 막기))

### 블록 구조
```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 생명치 변화 값 (-1)   〔정보〕  ← NEW
    ▪ 카메라 흔들기 픽셀 (4) 시간 [300▾] ms   〔장면〕  ← NEW
    ▪ otherSprite 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (10)   〔스프라이트〕  ← NEW
■ 시작하면   〔반복〕
    ▪ 생명치 정하기 (3)   〔정보〕  ← NEW
    ▪ ghost 에 스프라이트 [그림:ghost] 종류 [Enemy▾] 저장   〔변수〕  ← NEW
    ▪ ghost 위치 설정 x (150) y (10)   〔스프라이트〕  ← NEW
    ▪ ghost 가 mySprite 를 추적 속도 (30)   〔스프라이트〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M10.ts`)
```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    otherSprite.setPosition(randint(10, 150), 10)
})
info.onCountdownEnd(function () {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})

scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 150)
mySprite.setPosition(20, 100)
mySprite.setStayInScreen(true)
let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)
snack.setPosition(randint(10, 150), randint(10, 110))
info.startCountdown(30)
info.setLife(3)
let ghost = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . c c c c c c . . . . .
    . . . . c b b b b b b c . . . .
    . . . c b b b b b b b b c . . .
    . . c b b 2 f b b 2 f b b c . .
    . . c b b f f b b f f b b c . .
    . . c b b b b b b b b b b c . .
    . . c b b b f f f f b b b c . .
    . . c b b b f 2 2 f b b b c . .
    . . c b b b b b b b b b b c . .
    . . c b b b b b b b b b b c . .
    . . c b b b b b b b b b b c . .
    . . c b c b b c b b c b b c . .
    . . c c . c c . c c . c c . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Enemy)
ghost.setPosition(150, 10)
ghost.follow(mySprite, 30)
```

### 실행 결과
왼쪽 위에 하트 3개가 보이고, 유령이 슬라임을 천천히 쫓아온다. 닿으면 하트가 줄고 0개가 되면 게임 오버.

### 흔히 발생하는 오류
- **한 번 닿았는데 하트가 한꺼번에 다 사라진다.** → 유령이 계속 겹쳐 있으면 이벤트가 다시 실행된다. 유령 위치를 옮기거나, 일시 중지(1000ms)로 무적 시간을 준다.
- **하트가 안 보인다.** → 생명치 정하기 블록을 시작하면 안에 넣어야 하트가 표시된다.

### 심화 미션 (BONUS QUEST)
생명이 0이 되면 "게임 오버(패배)" 대신 메시지를 띄우고 끝내 보자. (정보 → 생명치가 0일 때)

```text
■ 생명치가 0일 때   〔정보〕
    ▪ 게임 오버 [패배▾]   〔게임〕
```

---

## MISSION 11. A 버튼으로 발사하기 — FIRE WITH A

- **학습 목표**: 버튼 이벤트가 언제 실행되는지 알고, 발사체를 만들 수 있다.
- **학생용 문제**: A 버튼(스페이스)을 누르면 우주선에서 레이저가 위로 발사되고, 외계인을 맞히면 점수를 얻게 하라!
- **필요한 블록 위치**: 컨트롤러 → A 버튼 누를 때 / 스프라이트 → 발사체
- **실행 화면**: ../../assets/images/sim/M11.png

### 블록 배치 순서
1. [컨트롤러] 열기 → A 버튼 누를 때 블록 → 작업 공간 빈 곳
2. [스프라이트] 열기 → projectile 에 발사체 ▢ 를 mySprite 에서 속도 vx vy 저장 블록 → A 버튼 누를 때 안  (변수 laser, 위치 ship, vx 0, vy -150 (위쪽은 음수!))
3. [스프라이트] 열기 → …와 닿았을 때 블록 → 빈 곳  (Projectile 과 Enemy)
4. [스프라이트] 열기 → 삭제 블록 → 닿았을 때 안  (스프라이트(레이저) 삭제)
5. [정보] 열기 → 점수 변화 값 1 블록 → 그 아래
6. [스프라이트] 열기 → 위치 설정 블록 → 그 아래  (otherSprite를 x 랜덤, y 20 (외계인 재등장))

### 블록 구조
```text
■ [A▾] 버튼 [누를 때▾]   〔컨트롤러〕
    ▪ laser 에 발사체 [그림:laser] 를 ship 에서 속도 vx (0) vy (-150) 저장   〔스프라이트〕  ← NEW
■ 스프라이트 종류 [Projectile▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 스프라이트 삭제   〔스프라이트〕  ← NEW
    ▪ 점수 변화 값 (1)   〔정보〕  ← NEW
    ▪ otherSprite 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (20)   〔스프라이트〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M11.ts`)
```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    laser = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . 5 5 . . . . . . .
        . . . . . . 5 1 1 5 . . . . . .
        . . . . . . 5 1 1 5 . . . . . .
        . . . . . . 5 1 1 5 . . . . . .
        . . . . . . . 4 4 . . . . . . .
        . . . . . . . 4 4 . . . . . . .
        . . . . . . . 2 2 . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, ship, 0, -150)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), 20)
})
let laser: Sprite = null
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 0)
ship.setStayInScreen(true)
let alien = sprites.create(img`
    . . . a . . . . . . . . a . . .
    . . . . a . . . . . . a . . . .
    . . . . . a a a a a a . . . . .
    . . . a a a a a a a a a a . . .
    . . a a a 1 f a a 1 f a a a . .
    . . a a a f f a a f f a a a . .
    . a a a a a a a a a a a a a a .
    . a a a 3 a a a a a a 3 a a a .
    . a a a a a f f f a a a a a a .
    . . a a a a a a a a a a a a . .
    . . . a a . a a a a . a a . . .
    . . a a . . a . . a . . a a . .
    . a a . . a a . . a a . . a a .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Enemy)
alien.setPosition(80, 20)
```

### 실행 결과
스페이스를 누를 때마다 레이저가 한 발씩 위로 날아간다. 화면 밖으로 나간 레이저는 자동으로 사라진다.

### 흔히 발생하는 오류
- **레이저가 아래로 날아간다.** → 게임 화면은 아래가 +y이다. 위로 쏘려면 vy를 음수(-150)로.
- **버튼을 누르고 있어도 한 발만 나간다.** → "누를 때" 이벤트는 누르는 순간 한 번 실행된다. 연사는 게임 업데이트 + "A 버튼 누름" 조건으로 만든다(심화).

### 심화 미션 (BONUS QUEST)
B 버튼을 누르면 레이저 2발이 대각선(vx -50, 50)으로 나가게 해 보자.

```text
■ [B▾] 버튼 [누를 때▾]   〔컨트롤러〕
    ▪ laser 에 발사체 [그림:laser] 를 ship 에서 속도 vx (-50) vy (-150) 저장   〔스프라이트〕
    ▪ laser 에 발사체 [그림:laser] 를 ship 에서 속도 vx (50) vy (-150) 저장   〔스프라이트〕
```

---

## MISSION 12. 목표 점수에 도달하면 승리 — REACH THE GOAL

- **학습 목표**: 조건문으로 목표 점수에 도달했는지 검사하고 게임을 끝낼 수 있다.
- **학생용 문제**: 외계인을 맞혀 점수가 10점 이상이 되면 YOU WIN! 화면이 나오게 하라!
- **필요한 블록 위치**: 논리 → 만약 ~ 이면 / 게임 → 게임 오버
- **실행 화면**: ../../assets/images/sim/M12.png

### 블록 배치 순서
1. [논리] 열기 → 만약 참 이면 블록 → 닿았을 때 블록 안 맨 아래
2. [논리] 열기 → 0 = 0 비교 블록 → "참" 자리에 끼우기  (= 를 ≥ 로 바꾸기)
3. [정보] 열기 → 현재 점수 블록 → 비교 블록 왼쪽 칸  (오른쪽 칸은 10)
4. [게임] 열기 → 게임 오버 승리 블록 → 만약 블록 안

### 블록 구조
```text
■ 스프라이트 종류 [Projectile▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 스프라이트 삭제   〔스프라이트〕
    ▪ 점수 변화 값 (1)   〔정보〕
    ▪ otherSprite 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (20)   〔스프라이트〕
    ▪ 만약 현재 점수 [≥▾] (10) 이면   〔논리〕  ← NEW
        ▪ 게임 오버 [승리▾]   〔게임〕  ← NEW
```

### 정답 JavaScript (`basic-missions/M12.ts`)
```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    laser = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . 5 5 . . . . . . .
        . . . . . . 5 1 1 5 . . . . . .
        . . . . . . 5 1 1 5 . . . . . .
        . . . . . . 5 1 1 5 . . . . . .
        . . . . . . . 4 4 . . . . . . .
        . . . . . . . 4 4 . . . . . . .
        . . . . . . . 2 2 . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, ship, 0, -150)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), 20)
    if (info.score() >= 10) {
        game.gameOver(true)
    }
})
let laser: Sprite = null
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 0)
ship.setStayInScreen(true)
let alien = sprites.create(img`
    . . . a . . . . . . . . a . . .
    . . . . a . . . . . . a . . . .
    . . . . . a a a a a a . . . . .
    . . . a a a a a a a a a a . . .
    . . a a a 1 f a a 1 f a a a . .
    . . a a a f f a a f f a a a . .
    . a a a a a a a a a a a a a a .
    . a a a 3 a a a a a a 3 a a a .
    . a a a a a f f f a a a a a a .
    . . a a a a a a a a a a a a . .
    . . . a a . a a a a . a a . . .
    . . a a . . a . . a . . a a . .
    . a a . . a a . . a a . . a a .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Enemy)
alien.setPosition(80, 20)
```

### 실행 결과
10번째 명중과 동시에 YOU WIN! 화면과 점수가 나온다.

### 흔히 발생하는 오류
- **점수가 10점을 넘었는데도 끝나지 않는다.** → 만약 블록이 시작하면 안에 있으면 처음 한 번만 검사한다. 점수가 바뀌는 닿았을 때 블록 안에 있어야 한다.
- **= 10 으로 했더니 가끔 안 끝난다.** → 점수가 한 번에 2점 이상 오르면 10을 건너뛸 수 있다. ≥ (크거나 같다)를 쓰는 것이 안전하다.

### 심화 미션 (BONUS QUEST)
정보 → "점수 100 일 때" 이벤트 블록으로 같은 기능을 더 짧게 만들 수 있을까?

```text
■ 점수 (10) 일 때   〔정보〕
    ▪ 게임 오버 [승리▾]   〔게임〕
```

---

## MONSTER SNACK HUNT 완성본 (`basic-missions/MonsterSnackHunt_final.ts`)

```text
■ 카운트다운 종료 시   〔정보〕
    ▪ 게임 오버 [승리▾]   〔게임〕
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Food▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 점수 변화 값 (1)   〔정보〕
    ▪ otherSprite 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (10) 부터 (110) 까지의 정수 랜덤값   〔스프라이트〕
■ 시작하면   〔반복〕
    ▪ 타이틀 표시 "MONSTER SNACK HUNT" "Eat snacks for 30 sec!"   〔게임〕
    ▪ 배경색 설정 [하늘색▾]   〔장면〕
    ▪ mySprite 에 스프라이트 [그림:slime] 종류 [Player▾] 저장   〔변수〕
    ▪ mySprite 를 버튼으로 이동, vx (150) vy (150)   〔컨트롤러〕
    ▪ mySprite 위치 설정 x (20) y (100)   〔스프라이트〕
    ▪ mySprite 화면에 머무르기 기능 [켜기▾]   〔스프라이트〕
    ▪ snack 에 스프라이트 [갤러리:food.smallBurger] 종류 [Food▾] 저장   〔변수〕
    ▪ snack 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (10) 부터 (110) 까지의 정수 랜덤값   〔스프라이트〕
    ▪ 카운트다운 시작 (30) (s)   〔정보〕
```

```typescript
info.onCountdownEnd(function () {
    game.gameOver(true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})
game.splash("MONSTER SNACK HUNT", "Eat snacks for 30 sec!")

scene.setBackgroundColor(9)
let mySprite = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . .
    . . . . . . . 7 7 . . . . . . .
    . . . . . 7 7 7 7 7 7 . . . . .
    . . . . 7 7 7 7 7 7 7 7 . . . .
    . . . 7 7 1 7 7 7 7 7 7 7 . . .
    . . 7 7 1 7 7 7 7 7 7 7 7 7 . .
    . . 7 7 7 f 1 7 7 7 7 f 1 7 . .
    . . 7 7 7 f f 7 7 7 7 f f 7 . .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 3 3 7 7 7 7 7 7 .
    . 7 7 7 7 7 7 7 7 7 7 7 7 7 7 .
    . 6 7 7 7 7 7 7 7 7 7 7 7 7 6 .
    . 6 6 7 7 7 7 7 7 7 7 7 7 6 6 .
    . . 6 6 6 6 6 6 6 6 6 6 6 6 . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 150)
mySprite.setPosition(20, 100)
mySprite.setStayInScreen(true)
let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)
snack.setPosition(randint(10, 150), randint(10, 110))
info.startCountdown(30)
```
