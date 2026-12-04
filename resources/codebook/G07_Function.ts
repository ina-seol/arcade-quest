// PIXEL CODE BOOK 7. 함수 (Function)
function spawnCoin () {
    let coin = sprites.create(sprites.food.smallApple, SpriteKind.Food)
    coin.setPosition(randint(10, 150), 60)
}
spawnCoin()
spawnCoin()
