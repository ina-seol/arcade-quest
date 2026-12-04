sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    pause(1000)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    if (keyCount >= 3) {
        game.gameOver(true)
    } else {
        mySprite.sayText("Find 3 keys!", 500, false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
})
let monster: Sprite = null
let key: Sprite = null
let keyCount = 0
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . . 2 . . . . . . . 2 . . . 2
    2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
    2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
    2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
    2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
    2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
    2 . . . 2 . . . . . . 2 . . . 2 . . . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
    2 . . . . . 2 . . . . . . 2 . . . 2 . 2
    2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
    2 . . . 2 . . . . . . . . . 2 . . . . 2
    2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
    2 . 2 . . . . . . . 2 . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(mySprite)
keyCount = 0
for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
    key = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . 5 5 5 5 . . . . . . . . . .
        . 5 5 5 5 5 5 . . . . . . . . .
        5 5 . 4 4 . 5 5 . . . . . . . .
        5 5 4 4 4 4 5 5 5 5 5 5 5 5 5 5
        5 5 4 4 4 4 5 5 4 4 4 4 4 4 4 5
        5 5 . 4 4 . 5 5 5 5 5 . 5 . 5 5
        . 5 5 5 5 5 5 . . . . 5 . 5 . .
        . . 5 5 5 5 . . . . . 5 5 5 . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
    tiles.placeOnTile(key, value)
}
info.setLife(3)
monster = sprites.create(sprites.castle.skellyFront, SpriteKind.Enemy)
tiles.placeOnRandomTile(monster, sprites.dungeon.floorDark2)
monster.follow(mySprite, 30)
info.startCountdown(120)
