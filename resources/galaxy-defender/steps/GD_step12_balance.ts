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
