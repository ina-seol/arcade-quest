game.onUpdate(function () {
    let loc = hero.tilemapLocation()
    let c = loc.column
    let r = loc.row
    let wallAhead = tiles.tileAtLocationIsWall(tiles.getTileLocation(c + 1, r))
    let pit = true
    for (let rr = r + 1; rr < 8; rr++) {
        if (tiles.tileAtLocationIsWall(tiles.getTileLocation(c + 1, rr))) { pit = false }
    }
    if (hero.isHittingTile(CollisionDirection.Bottom) && (wallAhead || pit)) {
        hero.vy = 0 - jumpPower
    }
})
control.runInParallel(function () {
    for (let i = 0; i < 12; i++) {
        pause(1000)
        console.log("T t=" + i + " col=" + hero.tilemapLocation().column + " life=" + info.life() + " score=" + info.score())
    }
})
