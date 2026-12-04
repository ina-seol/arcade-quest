control.runInParallel(function () {
    pause(1500)
    for (let i = 0; i < 3; i++) {
        let e = sprites.allOfKind(SpriteKind.Enemy)[0]
        if (e) { e.setPosition(ship.x, ship.y) }
        pause(1100)
    }
    console.log("T life=" + info.life())
})
