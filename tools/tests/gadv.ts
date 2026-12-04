control.runInParallel(function () {
    pause(2500)
    info.setScore(14)
    let e = sprites.allOfKind(SpriteKind.Enemy)[0]
    e.setVelocity(0, 0)
    let s = sprites.createProjectileFromSprite(sprites.projectile.laser1, ship, 0, 0)
    s.setPosition(e.x, e.y)
    pause(1500)
    console.log("T bossMode=" + bossMode + " bossHP=" + bossHP)
})
control.runInParallel(function () {
    pause(6000)
    for (let i = 0; i < 10; i++) {
        let b = sprites.allOfKind(SpriteKind.Boss)[0]
        let s2 = sprites.createProjectileFromSprite(sprites.projectile.laser1, ship, 0, 0)
        s2.setPosition(b.x, b.y)
        pause(200)
    }
    console.log("T bossHP=" + bossHP)
})
