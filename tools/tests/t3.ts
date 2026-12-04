control.runInParallel(function () {
    pause(1500)
    info.setScore(9)
    let e = sprites.allOfKind(SpriteKind.Enemy)[0]
    e.setVelocity(0, 0)
    e.setPosition(ship.x + 40, ship.y)
    pause(100)
    let s1 = sprites.createProjectileFromSprite(sprites.projectile.laser1, ship, 150, 0)
    pause(800)
    console.log("T bossOn=" + bossOn + " score=" + info.score())
    for (let i = 0; i < 15; i++) {
        let s = sprites.createProjectileFromSprite(sprites.projectile.laser1, ship, 0, 0)
        s.setPosition(boss.x, boss.y)
        pause(150)
    }
    console.log("T bossHP=" + bossHP)
})
