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
