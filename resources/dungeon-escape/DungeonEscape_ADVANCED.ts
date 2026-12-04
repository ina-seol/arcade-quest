// DUNGEON ESCAPE — ADVANCED PACK (심화 과제 정답 모음)
// [A1] 보물 상자  [A2] 순간이동 포털  [A3] 무적 시간(깜빡임)
// [A4] 몬스터 여러 마리  [A5] 열쇠 = 시간 보너스  [A6] 다음 스테이지  [A7] 열쇠 개수 말하기
function startStage () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    keyCount = 0
    if (stage == 1) {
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
    } else {
        tiles.setCurrentTilemap(tiles.createTilemap(hex`0c000b00010101010101010101010101010200000001000000000701010001010001000100000001010001030001000106010001010001010101000101010001010000000000000000000001010101010101000101010101010800000301000100000401010001010000050000010001010300010101010100000001010101010101010101010101`, img`
        2 2 2 2 2 2 2 2 2 2 2 2
        2 . . . . 2 . . . . . 2
        2 . 2 2 . 2 . 2 . . . 2
        2 . 2 . . 2 . 2 . 2 . 2
        2 . 2 2 2 2 . 2 2 2 . 2
        2 . . . . . . . . . . 2
        2 2 2 2 2 2 . 2 2 2 2 2
        2 . . . . 2 . 2 . . . 2
        2 . 2 2 . . . . . 2 . 2
        2 . . 2 2 2 2 2 . . . 2
        2 2 2 2 2 2 2 2 2 2 2 2
    `, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2, sprites.dungeon.chestClosed, sprites.dungeon.collectibleBlueCrystal, sprites.dungeon.collectibleRedCrystal, sprites.dungeon.chestOpen], TileScale.Sixteen))
    }
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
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
    // [A4] 몬스터 칸마다 몬스터 소환 (스테이지 2는 출발 칸 반대편)
    for (let value2 of tiles.getTilesByType(sprites.dungeon.floorDark2)) {
        monster = sprites.create(sprites.castle.skellyFront, SpriteKind.Enemy)
        tiles.placeOnTile(monster, value2)
        monster.follow(mySprite, 25 + stage * 10)
    }
}
// [A1] 보물 상자: 닫힌 상자를 열린 상자로 바꾸고 500점
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.chestOpen)
    info.changeScoreBy(500)
    music.baDing.play()
})
// [A2] 파란 크리스탈 포털 → 빨간 크리스탈 위치로 순간이동
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleBlueCrystal, function (sprite, location) {
    tiles.placeOnRandomTile(sprite, sprites.dungeon.collectibleRedCrystal)
    sprite.startEffect(effects.halo, 500)
})
// [A6] 탈출구: 스테이지 1이면 다음 스테이지로, 스테이지 2면 승리
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    if (keyCount >= 3) {
        if (stage == 1) {
            stage = 2
            game.splash("STAGE 2")
            startStage()
        } else {
            game.gameOver(true)
        }
    } else {
        mySprite.sayText("Find 3 keys!", 500, false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
    // [A5] 열쇠를 찾으면 시간 +10초
    info.changeCountdownBy(10)
    // [A7] 지금까지 모은 열쇠 개수 말하기
    mySprite.sayText(keyCount, 1000, false)
})
// [A3] 무적 시간: 1초 동안 깜빡이며 다시 맞지 않음
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    sprite.startEffect(effects.blizzard, 1000)
    pause(1000)
})
let monster: Sprite = null
let key: Sprite = null
let keyCount = 0
let stage = 1
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
info.setLife(3)
info.startCountdown(120)
startStage()
