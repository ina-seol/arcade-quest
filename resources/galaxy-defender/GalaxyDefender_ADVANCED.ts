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
