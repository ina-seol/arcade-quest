control.runInParallel(function () {
    pause(300)
    console.log("T keys_on_map=" + sprites.allOfKind(SpriteKind.Food).length)
    console.log("T monsters=" + sprites.allOfKind(SpriteKind.Enemy).length + " life=" + info.life())
    // exit before keys -> must NOT win
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairLarge)
    pause(400)
    console.log("T at_exit_without_keys keyCount=" + keyCount)
    for (let k of sprites.allOfKind(SpriteKind.Food)) {
        mySprite.setPosition(k.x, k.y)
        pause(250)
    }
    console.log("T collected keyCount=" + keyCount + " score=" + info.score())
    // monster hit + invincibility
    let m = sprites.allOfKind(SpriteKind.Enemy)[0]
    mySprite.setPosition(m.x, m.y)
    pause(500)
    console.log("T after_monster life=" + info.life())
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairLarge)
    pause(200)
    console.log("T reached_exit")
})
