// TEMPLATE 05 — PUZZLE DUNGEON (퍼즐 미로)
// 조작: 방향키 이동 / 순서: ① 주황 버튼 밟기 → ② 나타난 열쇠 줍기 → ③ 잠긴 문 열기 → ④ 계단으로 탈출
// ✏ 바꿔 볼 것: 버튼을 2개로 늘리기, 문을 2개로 늘리기, 보물 상자 점수
let buttonPressed = false
let hasKey = false
tiles.setCurrentTilemap(tiles.createTilemap(hex`0e0007000101010101010101010101010101010200000100000000010000000101000100010001010001000100010100010000000103000400010501010001010101010001010101000101000000060000000100000007010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . 2 . . . . 2 . . . 2
    2 . 2 . 2 . 2 2 . 2 . 2 . 2
    2 . 2 . . . 2 . . 2 . 2 . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2
    2 . . . . . . . 2 . . . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.doorLockedEast, sprites.dungeon.stairLarge, sprites.dungeon.buttonOrange, sprites.dungeon.chestClosed, sprites.dungeon.buttonOrangeDepressed, sprites.dungeon.doorOpenEast], TileScale.Sixteen))
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(hero)
tiles.placeOnRandomTile(hero, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(hero)
// ① 버튼을 밟으면 열쇠가 나타남
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.buttonOrange, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.buttonOrangeDepressed)
    buttonPressed = true
    let key = sprites.create(img`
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
    tiles.placeOnRandomTile(key, sprites.dungeon.floorLightMoss)
    hero.sayText("Click! A key appeared.", 1500, false)
})
// ② 열쇠 줍기
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    hasKey = true
})
// ③ 잠긴 문(벽)에 부딪혔을 때 열쇠가 있으면 문이 열림
scene.onHitWall(SpriteKind.Player, function (sprite, location) {
    if (tiles.tileAtLocationEquals(location, sprites.dungeon.doorLockedEast)) {
        if (hasKey) {
            tiles.setTileAt(location, sprites.dungeon.doorOpenEast)
            tiles.setWallAt(location, false)
        } else {
            hero.sayText("Locked!", 500, false)
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.chestOpen)
    info.changeScoreBy(100)
})
// ④ 탈출
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    game.gameOver(true)
})
