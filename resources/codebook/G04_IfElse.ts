// PIXEL CODE BOOK 4. 조건문 (If / Else)
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
info.setScore(2)
if (info.score() >= 3) {
    game.gameOver(true)
} else {
    mySprite.sayText("Not yet!")
}
