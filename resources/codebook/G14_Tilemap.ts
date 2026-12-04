// PIXEL CODE BOOK 14. 타일맵 (Tilemap)
tiles.setCurrentTilemap(tiles.createTilemap(hex`04000300010101010100000101010101`, img`
    2 2 2 2
    2 . . 2
    2 2 2 2
    `, [sprites.dungeon.floorLight0, sprites.builtin.brick], TileScale.Sixteen))
