// PIXEL CODE BOOK 27. 게임 상태 (Game State)
let bossMode = false
game.onUpdateInterval(1000, function () {
    if (!(bossMode)) {
        let enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
        enemy.setVelocity(0, 50)
        enemy.setFlag(SpriteFlag.AutoDestroy, true)
    }
})
info.onScore(5, function () {
    bossMode = true
})
