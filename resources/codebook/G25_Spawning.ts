// PIXEL CODE BOOK 25. 스프라이트 자동 생성 (Spawning)
game.onUpdateInterval(1000, function () {
    let enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
