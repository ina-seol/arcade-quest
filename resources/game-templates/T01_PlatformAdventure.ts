// TEMPLATE 01 — PLATFORM ADVENTURE (점프 액션)
// 조작: ← → 이동, A(스페이스) 점프 / 목표: 용암을 피해 보물 상자에 도착
// ✏ 바꿔 볼 변수: jumpPower(점프 힘), gravity(중력), runSpeed(달리기 속도)
let jumpPower = 170
let gravity = 400
let runSpeed = 80
tiles.setCurrentTilemap(tiles.createTilemap(hex`280008000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000005000000000000000000000000000000000000000000000000000000000000000000000500000000000000000000000000050000000000000000000000000000050000000000000500000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000101010100000000000000000000000000000000000400000000000000000000000001010101000002020202010101000001010101000000000006000101010101010101030301010101020202020303020202020202020303020202020303010101010102020202020202020303020202020202020203030202020202020203030202020203030202020202`, img`
    . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . . 2 2 2 2 . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . 2 2 2 2 . . 2 2 2 2 2 2 2 . . 2 2 2 2 . . . . . . .
    2 2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 . . 2 2 2 2 . . 2 2 2 2 2
    2 2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 2 . . 2 2 2 2 2 2 2 . . 2 2 2 2 . . 2 2 2 2 2
`, [img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, sprites.builtin.forestTiles0, sprites.builtin.forestTiles5, sprites.dungeon.hazardLava0, sprites.dungeon.stairNorth, sprites.dungeon.collectibleBlueCrystal, sprites.dungeon.chestClosed], TileScale.Sixteen))
scene.setBackgroundColor(9)
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(hero, runSpeed, 0)
hero.ay = gravity
tiles.placeOnRandomTile(hero, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(hero)
info.setLife(3)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    if (hero.isHittingTile(CollisionDirection.Bottom)) {
        hero.vy = 0 - jumpPower
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleBlueCrystal, function (sprite, location) {
    tiles.setTileAt(location, img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `)
    info.changeScoreBy(10)
})
// 용암 칸 2개에 동시에 닿으면 이벤트가 2번 실행됨 → 내 몸 가운데가 용암일 때만 처리(중복 충돌 방지)
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava0, function (sprite, location) {
    if (hero.tileKindAt(TileDirection.Center, sprites.dungeon.hazardLava0)) {
        tiles.placeOnRandomTile(hero, sprites.dungeon.stairNorth)
        info.changeLifeBy(-1)
    }
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    game.gameOver(true)
})
