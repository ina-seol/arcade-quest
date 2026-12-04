control.runInParallel(function () {
    pause(400)
    console.log("T stage=" + stage + " keys=" + sprites.allOfKind(SpriteKind.Food).length + " monsters=" + sprites.allOfKind(SpriteKind.Enemy).length)
    for (let k of sprites.allOfKind(SpriteKind.Food)) { mySprite.setPosition(k.x, k.y); pause(250) }
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairLarge)
    pause(300)
})
control.runInParallel(function () {
    pause(4000)
    console.log("T stage=" + stage + " keys=" + sprites.allOfKind(SpriteKind.Food).length + " monsters=" + sprites.allOfKind(SpriteKind.Enemy).length + " score=" + info.score())
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.chestClosed)
    pause(300)
    console.log("T chest score=" + info.score())
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.collectibleBlueCrystal)
    pause(300)
    console.log("T portal onRed=" + mySprite.tileKindAt(TileDirection.Center, sprites.dungeon.collectibleRedCrystal))
    for (let k2 of sprites.allOfKind(SpriteKind.Food)) { mySprite.setPosition(k2.x, k2.y); pause(250) }
    console.log("T stage2 keys=" + keyCount)
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairLarge)
})
