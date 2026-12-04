// TEMPLATE 03 — GALAXY SHOOTER (가로 슈팅 + 보스)
// 조작: ↑ ↓ 이동, A 발사 / 목표: 적 10기 격추 후 등장하는 보스 물리치기
// ✏ 바꿔 볼 변수: bossHP(보스 체력), spawnSpeed(적 속도), bossAt(보스가 나오는 점수)
namespace SpriteKind {
    export const Boss = SpriteKind.create()
}
let bossHP = 15
let spawnSpeed = 60
let bossAt = 10
let bossOn = false
let boss: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(8)
let ship = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . b 9 2 2 2 . . . . . . . .
    . . . b 9 9 9 2 2 . . . . . . .
    . . . b 9 9 9 . . . . . . . . .
    . . . . 9 9 9 9 9 1 . . . . . .
    . . . b b 9 9 9 9 9 9 1 . . . .
    . . 4 b b b 9 1 1 9 8 9 9 1 . .
    2 4 5 9 9 9 9 8 8 8 8 8 8 9 9 1
    . 4 5 9 9 9 9 8 8 8 8 8 8 9 9 1
    . . 4 b b b 9 1 1 9 8 9 9 1 . .
    . . . b b 9 9 9 9 9 9 1 . . . .
    . . . . 9 9 9 9 9 1 . . . . . .
    . . . b 9 9 9 1 1 . . . . . . .
    . . . b 9 9 9 2 2 . . . . . . .
    . . . b 9 2 . . . . . . . . . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
ship.setPosition(20, 60)
controller.moveSprite(ship, 0, 100)
ship.setStayInScreen(true)
info.setLife(3)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let shot = sprites.createProjectileFromSprite(sprites.projectile.laser1, ship, 150, 0)
})
game.onUpdateInterval(900, function () {
    if (!(bossOn)) {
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
        alien.setPosition(160, randint(10, 110))
        alien.setVelocity(0 - spawnSpeed, randint(-20, 20))
        alien.setFlag(SpriteFlag.AutoDestroy, true)
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
    if (info.score() >= bossAt && !(bossOn)) {
        bossOn = true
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
        boss.setPosition(140, 60)
        boss.setVelocity(0, 50)
        boss.setBounceOnWall(true)
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Boss, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    bossHP += -1
    otherSprite.startEffect(effects.fire, 100)
    if (bossHP <= 0) {
        game.gameOver(true)
    }
})
game.onUpdateInterval(1500, function () {
    if (bossOn) {
        let fireball = sprites.createProjectileFromSprite(sprites.projectile.explosion1, boss, -80, 0)
        fireball.setKind(SpriteKind.Enemy)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
})
