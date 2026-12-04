// PIXEL CODE BOOK 16. 충돌 판정 (Overlap)
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
})
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(hero)
let apple = sprites.create(sprites.food.smallApple, SpriteKind.Food)
apple.setPosition(130, 60)
