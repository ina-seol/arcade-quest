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
