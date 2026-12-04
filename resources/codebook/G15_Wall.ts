// PIXEL CODE BOOK 15. 벽 타일 (Wall)
tiles.setCurrentTilemap(tiles.createTilemap(hex`04000300010101010100000101010101`, img`
    2 2 2 2
    2 . . 2
    2 2 2 2
    `, [sprites.dungeon.floorLight0, sprites.builtin.brick], TileScale.Sixteen))
tiles.setWallAt(tiles.getTileLocation(3, 1), false)
