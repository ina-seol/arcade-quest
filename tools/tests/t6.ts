control.runInParallel(function () {
    pause(500)
    for (let i = 0; i < 10; i++) {
        let c = sprites.create(sprites.projectile.star1, SpriteKind.Food)
        c.setPosition(p2.x, p2.y)
        pause(150)
    }
    console.log("T p2=" + info.player2.score() + " p1=" + info.player1.score())
})
