// PIXEL CODE BOOK 30. 게임 밸런스 (Game Balance)
info.setLife(5)
game.onUpdateInterval(600, function () {
    let enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 70)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
