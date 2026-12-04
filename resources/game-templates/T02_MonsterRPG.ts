// TEMPLATE 02 — MONSTER RPG (몬스터 탐험)
// 조작: 방향키 이동 / 목표: NPC 이야기 듣기 → 크리스탈 5개 모으기 → 몬스터를 피하며 살아남기
// ✏ 바꿔 볼 변수: goal(모을 크리스탈 수), monsterSpeed(몬스터 속도)
namespace SpriteKind {
    export const NPC = SpriteKind.create()
}
let goal = 5
let monsterSpeed = 25
let talked = false
tiles.setCurrentTilemap(tiles.createTilemap(hex`10000c00010101010101010101010101010101010102000000000100000000000000000101000101000001000004000001010001010001030000010000000000010000010100010000000101010001010100000101000004000000000000000500000001010000000000010100000000000000010101010001000101000001010100000101040000010000000000000401000001010000000100050000000000010006010100000001010000040000000100000101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . 2 . . . . . . . . 2
    2 . 2 2 . . 2 . . . . . 2 2 . 2
    2 . 2 . . . 2 . . . . . 2 . . 2
    2 . 2 . . . 2 2 2 . 2 2 2 . . 2
    2 . . . . . . . . . . . . . . 2
    2 . . . . . 2 2 . . . . . . . 2
    2 2 2 . 2 . 2 2 . . 2 2 2 . . 2
    2 . . . 2 . . . . . . . 2 . . 2
    2 . . . 2 . . . . . . . 2 . . 2
    2 . . . 2 2 . . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.castle.tileGrass1, sprites.castle.tileDarkGrass1, sprites.castle.tilePath5, sprites.castle.tileGrass2, sprites.castle.tileGrass3, sprites.castle.tilePath1, sprites.castle.tilePath2], TileScale.Sixteen))
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(hero)
tiles.placeOnRandomTile(hero, sprites.castle.tilePath5)
scene.cameraFollowSprite(hero)
info.setLife(3)
let villager = sprites.create(sprites.castle.princessFront0, SpriteKind.NPC)
tiles.placeOnRandomTile(villager, sprites.castle.tileGrass2)
for (let spot of tiles.getTilesByType(sprites.castle.tileGrass3)) {
    let gem = sprites.create(img`
            . . . . . . . 9 . . . . . . . .
            . . . . . . 9 9 9 . . . . . . .
            . . . . . 9 1 9 9 9 . . . . . .
            . . . . 9 9 1 9 9 9 9 . . . . .
            . . . 9 9 1 9 9 9 9 9 8 . . . .
            . . 9 9 9 1 9 9 9 9 9 8 8 . . .
            . 9 9 9 1 9 9 9 9 9 9 8 8 8 . .
            . 9 9 1 9 9 9 9 9 9 8 8 8 8 . .
            . . 9 9 9 9 9 9 9 8 8 8 8 . . .
            . . . 9 9 9 9 9 8 8 8 8 . . . .
            . . . . 9 9 9 8 8 8 8 . . . . .
            . . . . . 9 9 8 8 8 . . . . . .
            . . . . . . 9 8 8 . . . . . . .
            . . . . . . . 8 . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `, SpriteKind.Food)
    tiles.placeOnTile(gem, spot)
}
for (let spot2 of tiles.getTilesByType(sprites.castle.tilePath1)) {
    let monster = sprites.create(img`
            . . . . . . . . . . . . . . . .
            . . . . . c c c c c c . . . . .
            . . . . c b b b b b b c . . . .
            . . . c b b b b b b b b c . . .
            . . c b b 2 f b b 2 f b b c . .
            . . c b b f f b b f f b b c . .
            . . c b b b b b b b b b b c . .
            . . c b b b f f f f b b b c . .
            . . c b b b f 2 2 f b b b c . .
            . . c b b b b b b b b b b c . .
            . . c b b b b b b b b b b c . .
            . . c b b b b b b b b b b c . .
            . . c b c b b c b b c b b c . .
            . . c c . c c . c c . c c . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `, SpriteKind.Enemy)
    tiles.placeOnTile(monster, spot2)
    monster.follow(hero, monsterSpeed)
}
let potion = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . 2 2 2 . . . 2 2 2 . . . .
        . . 2 1 1 2 2 . 2 2 2 2 2 . . .
        . 2 1 1 2 2 2 2 2 2 2 2 2 2 . .
        . 2 1 2 2 2 2 2 2 2 2 2 2 2 . .
        . 2 2 2 2 2 2 2 2 2 2 2 2 2 . .
        . 2 2 2 2 2 2 2 2 2 2 2 2 2 . .
        . . 2 2 2 2 2 2 2 2 2 2 2 . . .
        . . . 2 2 2 2 2 2 2 2 2 . . . .
        . . . . 2 2 2 2 2 2 2 . . . . .
        . . . . . 2 2 2 2 2 . . . . . .
        . . . . . . 2 2 2 . . . . . . .
        . . . . . . . 2 . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
tiles.placeOnRandomTile(potion, sprites.castle.tilePath2)
sprites.onOverlap(SpriteKind.Player, SpriteKind.NPC, function (sprite, otherSprite) {
    if (!(talked)) {
        talked = true
        game.showLongText("Hello hero! Ghosts stole our crystals. Bring back 5 crystals!", DialogLayout.Bottom)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    if (otherSprite == potion) {
        info.changeLifeBy(1)
    } else {
        info.changeScoreBy(1)
        if (info.score() >= goal) {
            game.gameOver(true)
        }
    }
    sprites.destroy(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    pause(1000)
})
