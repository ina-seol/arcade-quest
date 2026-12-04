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
