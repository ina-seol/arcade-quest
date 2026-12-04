control.runInParallel(function () {
    pause(300)
    hero.setPosition(villager.x, villager.y)
    pause(300)
    console.log("T talked=" + talked)
})
control.runInParallel(function () {
    pause(6000)
    console.log("T resumed")
    for (let g of sprites.allOfKind(SpriteKind.Food)) {
        if (g != potion) { hero.setPosition(g.x, g.y); pause(200) }
    }
    console.log("T done score=" + info.score())
})
