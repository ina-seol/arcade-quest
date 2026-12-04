# 교사용 전체 정답 모음

학생 배부 자료와 분리해 보관하세요. (교재 안 정답 버튼은 수업 진행 편의 기능이며 보안 기능이 아닙니다.)

## 기초 미션 12종

### M01 첫 번째 몬스터 소환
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

### M02 몬스터 움직이기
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

### M03 달리기 속도 변경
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

### M04 원하는 위치에 배치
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

### M05 화면 밖으로 나가지 않기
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

### M06 보물 획득하기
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

### M07 점수 올리기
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

### M08 무작위 위치에 아이템 배치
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

### M09 30초 타임어택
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

### M10 하트 3개 설정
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

### M11 A 버튼으로 발사하기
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

### M12 목표 점수에 도달하면 승리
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

## DUNGEON ESCAPE (FINAL)
```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    pause(1000)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    if (keyCount >= 3) {
        game.gameOver(true)
    } else {
        mySprite.sayText("Find 3 keys!", 500, false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
})
let monster: Sprite = null
let key: Sprite = null
let keyCount = 0
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . . 2 . . . . . . . 2 . . . 2
    2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
    2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
    2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
    2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
    2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
    2 . . . 2 . . . . . . 2 . . . 2 . . . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
    2 . . . . . 2 . . . . . . 2 . . . 2 . 2
    2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
    2 . . . 2 . . . . . . . . . 2 . . . . 2
    2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
    2 . 2 . . . . . . . 2 . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(mySprite)
keyCount = 0
for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
    key = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . 5 5 5 5 . . . . . . . . . .
        . 5 5 5 5 5 5 . . . . . . . . .
        5 5 . 4 4 . 5 5 . . . . . . . .
        5 5 4 4 4 4 5 5 5 5 5 5 5 5 5 5
        5 5 4 4 4 4 5 5 4 4 4 4 4 4 4 5
        5 5 . 4 4 . 5 5 5 5 5 . 5 . 5 5
        . 5 5 5 5 5 5 . . . . 5 . 5 . .
        . . 5 5 5 5 . . . . . 5 5 5 . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
    tiles.placeOnTile(key, value)
}
info.setLife(3)
monster = sprites.create(sprites.castle.skellyFront, SpriteKind.Enemy)
tiles.placeOnRandomTile(monster, sprites.dungeon.floorDark2)
monster.follow(mySprite, 30)
info.startCountdown(120)
```

## GALAXY DEFENDER (FINAL)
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
