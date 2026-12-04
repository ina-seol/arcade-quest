# GALAXY DEFENDER — 우주 슈팅 게임

은하 방어선에 소행성 떼가 몰려온다! 우주선을 조종해 레이저로 20개를 격추하면 지구를 지킨다.

## 게임 규칙
- 시작 체력 3
- 우주선 이동 속도 100
- 적 등장 주기 1초(1000ms)
- 레이저는 화면 위쪽(vy -150)
- 적은 화면 아래쪽(vy 50)으로 이동
- 적 격추 +1점
- 적과 충돌 시 체력 -1 (적은 사라짐)
- 20점 달성 시 승리 / 체력 0이면 실패

## 오브젝트 및 변수 목록

| 이름 | 종류 | 역할 | 비고 |
|---|---|---|---|
| ship | 스프라이트 (Player) | 우주선. 방향키 이동(100), 화면에 머무르기 | 갤러리 space.spaceRedShip |
| laser | 스프라이트 (Projectile) | A 버튼으로 발사. 화면 밖으로 나가면 자동 삭제 | 직접 그린 레이저 |
| enemy | 스프라이트 (Enemy) | 1초마다 화면 위 랜덤 x에서 생성, 아래로 이동, 자동 삭제 ON | 갤러리 space.spaceSmallAsteroid0 |
| 점수 | 정보 | 격추 수 | 20 이상이면 승리 |
| 생명 | 정보 | 하트 3개 | 0이면 실패 |

## 게임 밸런스 숫자 (STEP 12)

| 코드 | 의미 | 효과 |
|---|---|---|
| `controller.moveSprite(ship, 100, 100)` | 우주선 속도 | 빠를수록 피하기 쉬움 |
| `game.onUpdateInterval(1000, ...)` | 적 등장 주기(ms) | 작을수록 적이 많아져 어려움 |
| `enemy.setVelocity(0, 50)` | 적 속도 | 빠를수록 어려움 |
| `info.setLife(3)` | 시작 체력 | 많을수록 쉬움 |
| `info.score() >= 20` | 목표 점수 | 높을수록 게임이 길어짐 |

**정리·중복 처리 검증**: 적은 `AutoDestroy`로 화면 밖에서 자동 삭제(5초 후 생존 적 0~4개로 일정), 발사체는 화면 밖 자동 삭제, 충돌 시 적을 먼저 삭제해 체력이 1만 감소(시뮬레이터 테스트로 확인).

## 제공 파일

| 파일 | 내용 |
|---|---|
| GalaxyDefender_START.ts | 시작 프로젝트 |
| GalaxyDefender_MID.ts | 중간 단계 프로젝트 |
| GalaxyDefender_FINAL.ts | 최종 완성 프로젝트 |
| GalaxyDefender_ADVANCED.ts | 심화 과제 정답 모음 |
| steps/ | 단계별 누적 소스 (각 단계 블록과 동일) |

## 단계별 블록 조립 (학생용 설명서)

### STEP 1. 우주 배경 설정

1. [장면] 열기 → 화면 이펙트 시작 블록 → 시작하면 안  (효과를 별 배경(star field)으로)
2. [장면] 열기 → 배경색 설정 블록  (검정(15))

```text
■ 시작하면   〔반복〕
    ▪ 화면 이펙트 [star field▾] 시작   〔장면〕  ← NEW
    ▪ 배경색 설정 [검정▾]   〔장면〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step01_space_bg.ts)</summary>

```typescript
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
```

</details>

### STEP 2. 플레이어 우주선 생성

1. [스프라이트] 열기 → 스프라이트 저장 블록  (변수 이름 ship, 갤러리 → 빨간 우주선)
2. [스프라이트] 열기 → 위치 설정 블록  (x 80, y 100)

```text
■ 시작하면   〔반복〕
    ▪ 배경색 설정 [검정▾]   〔장면〕
    ▪ ship 에 스프라이트 [갤러리:space.spaceRedShip] 종류 [Player▾] 저장   〔변수〕  ← NEW
    ▪ ship 위치 설정 x (80) y (100)   〔스프라이트〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step02_ship.ts)</summary>

```typescript
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
```

</details>

### STEP 3. 방향키 조작

1. [컨트롤러] 열기 → 버튼으로 이동 블록  (ship, ⊕ 눌러 vx 100 vy 100)

```text
■ 시작하면   〔반복〕
    ▪ ship 위치 설정 x (80) y (100)   〔스프라이트〕
    ▪ ship 를 버튼으로 이동, vx (100) vy (100)   〔컨트롤러〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step03_move.ts)</summary>

```typescript
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
```

</details>

### STEP 4. 화면 이탈 방지

1. [스프라이트] 열기 → 화면에 머무르기 기능 켜기 블록  (ship)

```text
■ 시작하면   〔반복〕
    ▪ ship 를 버튼으로 이동, vx (100) vy (100)   〔컨트롤러〕
    ▪ ship 화면에 머무르기 기능 [켜기▾]   〔스프라이트〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step04_stay_in_screen.ts)</summary>

```typescript
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
```

</details>

### STEP 5. A 버튼 발사 이벤트

1. [컨트롤러] 열기 → A 버튼 누를 때 블록 → 빈 곳
2. [스프라이트] 열기 → 발사체 를 mySprite 에서 속도 저장 블록 → 안  (laser / ship / vx 0, vy -150)

```text
■ [A▾] 버튼 [누를 때▾]   〔컨트롤러〕
    ▪ laser 에 발사체 [그림:laser] 를 ship 에서 속도 vx (0) vy (-150) 저장   〔스프라이트〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step05_fire.ts)</summary>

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
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
```

</details>

### STEP 6. 일정 시간마다 적 생성

1. [게임] 열기 → 게임 업데이트하기 시간 500 ms 블록 → 빈 곳  (1000 ms (=1초))
2. [스프라이트] 열기 → 스프라이트 저장 블록 → 안  (enemy, 종류 Enemy, 갤러리 → 소행성)

```text
■ 게임 업데이트하기 시간 [1000▾] ms   〔게임〕
    ▪ enemy 에 스프라이트 [갤러리:space.spaceSmallAsteroid0] 종류 [Enemy▾] 저장   〔변수〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step06_spawn.ts)</summary>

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
game.onUpdateInterval(1000, function () {
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
})
let enemy: Sprite = null
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
```

</details>

### STEP 7. 무작위 위치 및 이동 방향

1. [스프라이트] 열기 → 위치 설정 블록  (x: 10~150 랜덤, y: 0)
2. [스프라이트] 열기 → 속도 설정 블록  (vx 0, vy 50 (아래로))
3. [스프라이트] 열기 → 의 자동 삭제 를 끄기 블록  (켜기 (화면 밖 적 정리))

```text
■ 게임 업데이트하기 시간 [1000▾] ms   〔게임〕
    ▪ enemy 에 스프라이트 [갤러리:space.spaceSmallAsteroid0] 종류 [Enemy▾] 저장   〔변수〕
    ▪ enemy 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (0)   〔스프라이트〕  ← NEW
    ▪ enemy 속도 설정 vx (0) vy (50)   〔스프라이트〕  ← NEW
    ▪ enemy 의 [자동 삭제▾] 를 [켜기▾]   〔스프라이트〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step07_random_move.ts)</summary>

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
game.onUpdateInterval(1000, function () {
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
let enemy: Sprite = null
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
```

</details>

### STEP 8. 발사체와 적의 충돌

1. [스프라이트] 열기 → 닿았을 때 블록  (Projectile / Enemy)
2. [스프라이트] 열기 → 삭제 ×2 블록  (스프라이트(레이저), otherSprite(적, ⊕ 불 효과))
3. [정보] 열기 → 점수 변화 값 1 블록

```text
■ 스프라이트 종류 [Projectile▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 스프라이트 삭제   〔스프라이트〕  ← NEW
    ▪ otherSprite 삭제 [불▾] 효과 (200) ms   〔스프라이트〕  ← NEW
    ▪ 점수 변화 값 (1)   〔정보〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step08_hit_enemy.ts)</summary>

```typescript
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
})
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
game.onUpdateInterval(1000, function () {
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
let enemy: Sprite = null
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
```

</details>

### STEP 9. 플레이어와 적의 충돌

1. [스프라이트] 열기 → 닿았을 때 블록  (Player / Enemy)
2. [스프라이트] 열기 → 삭제 블록  (otherSprite (먼저 지워야 체력이 한 번만 준다!))
3. [정보] 열기 → 생명치 변화 값 -1 블록
4. [장면] 열기 → 카메라 흔들기 블록

```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ otherSprite 삭제 [분해▾] 효과 (200) ms   〔스프라이트〕  ← NEW
    ▪ 생명치 변화 값 (-1)   〔정보〕  ← NEW
    ▪ 카메라 흔들기 픽셀 (4) 시간 [300▾] ms   〔장면〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step09_crash.ts)</summary>

```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.disintegrate, 200)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
})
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
game.onUpdateInterval(1000, function () {
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
let enemy: Sprite = null
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
```

</details>

### STEP 10. 체력 및 점수 표시

1. [정보] 열기 → 생명치 정하기 3 블록 → 시작하면 맨 아래
2. [정보] 열기 → 점수 정하기 0 블록

```text
■ 시작하면   〔반복〕
    ▪ ship 화면에 머무르기 기능 [켜기▾]   〔스프라이트〕
    ▪ 생명치 정하기 (3)   〔정보〕  ← NEW
    ▪ 점수 정하기 (0)   〔정보〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step10_life_score.ts)</summary>

```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.disintegrate, 200)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
})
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
game.onUpdateInterval(1000, function () {
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
let enemy: Sprite = null
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
info.setLife(3)
info.setScore(0)
```

</details>

### STEP 11. 승리 및 실패 조건

1. [논리] 열기 → 만약 이면 블록 → 발사체-적 닿았을 때 맨 아래  (현재 점수 ≥ 20)
2. [게임] 열기 → 게임 오버 승리 블록 → 만약 안
3. [정보] 열기 → 생명치가 0일 때 블록 → 빈 곳
4. [게임] 열기 → 게임 오버 블록  (패배)

```text
■ 스프라이트 종류 [Projectile▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 점수 변화 값 (1)   〔정보〕
    ▪ 만약 현재 점수 [≥▾] (20) 이면   〔논리〕  ← NEW
        ▪ 게임 오버 [승리▾]   〔게임〕  ← NEW
■ 생명치가 0일 때   〔정보〕
    ▪ 게임 오버 [패배▾]   〔게임〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step11_win_lose.ts)</summary>

```typescript
info.onLifeZero(function () {
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.disintegrate, 200)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
    if (info.score() >= 20) {
        game.gameOver(true)
    }
})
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
game.onUpdateInterval(1000, function () {
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
let enemy: Sprite = null
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
info.setLife(3)
info.setScore(0)
```

</details>

### STEP 12. 게임 밸런스 조정

1. BALANCE LAB에서 숫자를 바꿔 체험한 뒤, 내 게임의 숫자 5개 중 2개 이상을 바꾸기
2. 친구에게 플레이시키고 "너무 쉬움/적당/너무 어려움" 물어보기

```text
■ 게임 업데이트하기 시간 [⚖ 800▾] ms   〔게임〕
    ▪ enemy 속도 설정 vx (0) vy (⚖ 70)   〔스프라이트〕
■ 시작하면   〔반복〕
    ▪ ship 를 버튼으로 이동, vx (⚖ 120) vy (⚖ 120)   〔컨트롤러〕
    ▪ 생명치 정하기 (⚖ 5)   〔정보〕
```

<details><summary>이 단계까지의 전체 코드 (galaxy-defender/steps/GD_step12_balance.ts)</summary>

```typescript
// ⚖ GAME BALANCE: 아래 표시된 숫자를 바꿔 난이도를 조절해 보세요
info.onLifeZero(function () {
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.disintegrate, 200)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
    if (info.score() >= 20) { // ⚖ 목표 점수
        game.gameOver(true)
    }
})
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
game.onUpdateInterval(1000, function () { // ⚖ 적 등장 주기(ms)
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50) // ⚖ 적 속도
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
let enemy: Sprite = null
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100) // ⚖ 우주선 속도
ship.setStayInScreen(true)
info.setLife(3) // ⚖ 시작 체력
info.setScore(0)
```

</details>

## 블록코딩 전체 구조 (FINAL)

```text
■ 생명치가 0일 때   〔정보〕
    ▪ 게임 오버 [패배▾]   〔게임〕
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ otherSprite 삭제 [분해▾] 효과 (200) ms   〔스프라이트〕
    ▪ 생명치 변화 값 (-1)   〔정보〕
    ▪ 카메라 흔들기 픽셀 (4) 시간 [300▾] ms   〔장면〕
■ 스프라이트 종류 [Projectile▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 스프라이트 삭제   〔스프라이트〕
    ▪ otherSprite 삭제 [불▾] 효과 (200) ms   〔스프라이트〕
    ▪ 점수 변화 값 (1)   〔정보〕
    ▪ 만약 현재 점수 [≥▾] (20) 이면   〔논리〕
        ▪ 게임 오버 [승리▾]   〔게임〕
■ [A▾] 버튼 [누를 때▾]   〔컨트롤러〕
    ▪ laser 에 발사체 [그림:laser] 를 ship 에서 속도 vx (0) vy (-150) 저장   〔스프라이트〕
■ 게임 업데이트하기 시간 [1000▾] ms   〔게임〕
    ▪ enemy 에 스프라이트 [갤러리:space.spaceSmallAsteroid0] 종류 [Enemy▾] 저장   〔변수〕
    ▪ enemy 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (0)   〔스프라이트〕
    ▪ enemy 속도 설정 vx (0) vy (50)   〔스프라이트〕
    ▪ enemy 의 [자동 삭제▾] 를 [켜기▾]   〔스프라이트〕
■ 시작하면   〔반복〕
    ▪ 화면 이펙트 [star field▾] 시작   〔장면〕
    ▪ 배경색 설정 [검정▾]   〔장면〕
    ▪ ship 에 스프라이트 [갤러리:space.spaceRedShip] 종류 [Player▾] 저장   〔변수〕
    ▪ ship 위치 설정 x (80) y (100)   〔스프라이트〕
    ▪ ship 를 버튼으로 이동, vx (100) vy (100)   〔컨트롤러〕
    ▪ ship 화면에 머무르기 기능 [켜기▾]   〔스프라이트〕
    ▪ 생명치 정하기 (3)   〔정보〕
    ▪ 점수 정하기 (0)   〔정보〕
```

## 완성 게임 전체 JavaScript

```typescript
// ⚖ GAME BALANCE: 아래 표시된 숫자를 바꿔 난이도를 조절해 보세요
info.onLifeZero(function () {
    game.gameOver(false)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.disintegrate, 200)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
    if (info.score() >= 20) { // ⚖ 목표 점수
        game.gameOver(true)
    }
})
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
game.onUpdateInterval(1000, function () { // ⚖ 적 등장 주기(ms)
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50) // ⚖ 적 속도
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
let enemy: Sprite = null
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100) // ⚖ 우주선 속도
ship.setStayInScreen(true)
info.setLife(3) // ⚖ 시작 체력
info.setScore(0)
```

## 학생용 심화 과제

| 번호 | 과제 | 설명 | 난이도 |
|---|---|---|---|
| B1 | 새로운 적 추가 | SpriteKind Alien 종류를 만들고 3초마다 지그재그로 내려오는 외계인(3점). | ★★ |
| B2 | 회복 아이템 | 7초마다 하트(Food)가 떨어지고, 먹으면 생명 +1. | ★ |
| B3 | 점수에 따른 속도 변화 | 적 속도 = 50 + 점수 × 2. 점수가 오를수록 빨라진다. | ★★ |
| B4 | 연속 발사 | 0.2초마다 "A 버튼 누름"이 참이면 발사. | ★★ |
| B5 | 특수 발사체 | B 버튼으로 3방향 레이저, 2초 쿨타임(시작 이후의 시간). | ★★★ |
| B6 | 보스 몬스터 | Boss 종류, 체력 변수 bossHP = 10, 맞을 때마다 -1, 0이면 승리. | ★★★ |
| B7 | 스테이지 변경 | 점수 15점 이벤트에서 배경색 변경 + "BOSS STAGE!" 타이틀 + 일반 적 정리. | ★★ |

정답: `GalaxyDefender_ADVANCED.ts`

```typescript
// GALAXY DEFENDER — ADVANCED PACK (심화 과제 정답 모음)
// [B1] 새로운 적(외계인, 3점)  [B2] 회복 아이템  [B3] 점수에 따라 빨라지는 적
// [B4] A 버튼 누르고 있으면 연속 발사  [B5] B 버튼 3방향 특수 발사
// [B6] 보스 몬스터(체력 10)  [B7] 보스 등장 시 스테이지 변경
namespace SpriteKind {
    export const Alien = SpriteKind.create()
    export const Boss = SpriteKind.create()
}
function fire (vx: number) {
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
    `, ship, vx, -150)
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    fire(0)
})
// [B5] 3방향 특수 발사 (2초 쿨타임)
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (game.runtime() > specialReady) {
        fire(-50)
        fire(0)
        fire(50)
        specialReady = game.runtime() + 2000
    }
})
// [B4] A 버튼을 누르고 있으면 0.2초마다 발사
game.onUpdateInterval(200, function () {
    if (controller.A.isPressed()) {
        fire(0)
    }
})
game.onUpdateInterval(1000, function () {
    if (!(bossMode)) {
        enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
        enemy.setPosition(randint(10, 150), 0)
        // [B3] 점수가 높을수록 적이 빨라짐
        enemy.setVelocity(0, 50 + info.score() * 2)
        enemy.setFlag(SpriteFlag.AutoDestroy, true)
    }
})
// [B1] 3초마다 지그재그로 움직이는 외계인
game.onUpdateInterval(3000, function () {
    if (!(bossMode)) {
        alien = sprites.create(img`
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
        `, SpriteKind.Alien)
        alien.setPosition(randint(10, 150), 0)
        alien.setVelocity(randint(-40, 40), 40)
        alien.setBounceOnWall(true)
        alien.setFlag(SpriteFlag.AutoDestroy, true)
    }
})
// [B2] 7초마다 하트(회복 아이템)가 떨어짐
game.onUpdateInterval(7000, function () {
    heart = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . 2 2 2 . . . 2 2 2 . . . .
        . . 2 1 1 2 2 . 2 2 2 2 2 . . .
        . 2 1 1 2 2 2 2 2 2 2 2 2 2 . .
        . 2 1 2 2 2 2 2 2 2 2 2 2 2 . .
        . 2 2 2 2 2 2 2 2 2 2 2 2 2 . .
        . 2 2 2 2 2 2 2 2 2 2 2 2 2 . .
        . . 2 2 2 2 2 2 2 2 2 2 2 . . .
        . . . 2 2 2 2 2 2 2 2 2 . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . . 2 2 2 2 2 . . . . . .
        . . . . . . 2 2 2 . . . . . . .
        . . . . . . . 2 . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
    heart.setPosition(randint(10, 150), 0)
    heart.setVelocity(0, 30)
    heart.setFlag(SpriteFlag.AutoDestroy, true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeLifeBy(1)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Alien, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(3)
})
// [B6] 보스: 레이저에 맞을 때마다 체력 -1, 0이 되면 승리
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Boss, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    bossHP += -1
    otherSprite.sayText(bossHP, 300, false)
    if (bossHP <= 0) {
        sprites.destroy(otherSprite, effects.fire, 500)
        game.gameOver(true)
    }
})
function crash (enemySprite: Sprite) {
    sprites.destroy(enemySprite, effects.disintegrate, 200)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    crash(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Alien, function (sprite, otherSprite) {
    crash(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Boss, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    pause(1000)
})
info.onLifeZero(function () {
    game.gameOver(false)
})
// [B7] 점수 15점이 되면 보스 스테이지 시작
info.onScore(15, function () {
    bossMode = true
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Alien)
    scene.setBackgroundColor(12)
    game.splash("BOSS STAGE!")
    boss = sprites.create(img`
        . . 2 . . . . . . . . . . 2 . .
        . . 2 2 . . . . . . . . 2 2 . .
        . . . 2 c c c c c c c c 2 . . .
        . . c c c a a a a a a c c c . .
        . c c a a a a a a a a a a c c .
        . c a a 5 5 a a a a 5 5 a a c .
        c c a a 5 f 5 a a 5 f 5 a a c c
        c a a a a 5 a a a a 5 a a a a c
        c a a a a a a a a a a a a a a c
        c a a 1 f 1 f 1 f 1 f 1 f a a c
        c a a f 1 f 1 f 1 f 1 f 1 a a c
        . c a a a a a a a a a a a a c .
        . c c a a a a a a a a a a c c .
        . . c c a . a a a a . a c c . .
        . . . c c . c . . c . c c . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Boss)
    boss.setPosition(80, 20)
    boss.setVelocity(40, 0)
    boss.setBounceOnWall(true)
    bossHP = 10
})
let boss: Sprite = null
let heart: Sprite = null
let alien: Sprite = null
let enemy: Sprite = null
let laser: Sprite = null
let bossHP = 0
let bossMode = false
let specialReady = 0
let ship: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
info.setLife(3)
info.setScore(0)
```

## 교사용 오류 해결 가이드

| 증상 | 원인과 해결 |
|---|---|
| 적과 부딪혔는데 하트가 2~3개 한꺼번에 줄어든다 | 충돌 이벤트에서 적을 삭제하지 않았다. 겹쳐 있는 동안 다시 실행되므로 otherSprite 삭제를 맨 위에 둔다. |
| 게임이 점점 느려진다 | 적에 "자동 삭제"를 켜지 않아 화면 밖 적이 계속 쌓인다. 발사체는 자동으로 지워진다. |
| 레이저가 아래로 나간다 | vy를 음수로. 위쪽이 y가 작아지는 방향이다. |
| 적이 화면 위에 멈춰 있다 | 속도 설정 블록이 없거나 vy가 0이다. |
| 20점을 넘었는데 승리하지 않는다 | 조건문을 시작하면 안에 넣었다. 점수가 바뀌는 발사체-적 충돌 이벤트 안에 넣는다. |
| 적이 너무 많다/너무 적다 | 게임 업데이트 주기(ms)를 조절한다. 300보다 작으면 너무 많이 생성되니 주의. |
| 한 발로 적 두 개를 맞혀 점수가 2점 오른다 | 정상 동작. 레이저가 두 적과 동시에 겹친 경우이다. |

## MakeCode 프로젝트 만들기 (정확한 절차)

1. https://arcade.makecode.com → **새 프로젝트** → 이름 입력 → 생성
2. 위쪽 **JavaScript** 탭 클릭 → 기존 내용을 모두 지우고 위 소스를 붙여 넣기
3. 시뮬레이터에서 실행 확인 → **블록** 탭으로 돌아가면 블록으로 변환됨
4. 아래 이름 칸 옆 💾 → 게임이 담긴 **PNG 프로젝트 파일** 다운로드 → 이 PNG가 학생에게 배부할 시작/중간/완성 프로젝트 파일

> 소스의 타일맵은 `tiles.createTilemap(...)` 데이터로 들어 있어 블록 화면에서 **회색 블록 1개**로 보입니다(정상 동작, 실행에는 문제 없음). 블록으로 지도를 고치게 하려면 해당 블록 자리에 장면 → **타일 맵 설정** 블록을 넣고 타일맵 편집기에서 설계도를 보며 그리세요.
