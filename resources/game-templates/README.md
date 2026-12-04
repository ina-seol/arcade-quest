# 자율 게임 제작 참고 템플릿 6종

모든 템플릿은 실제 MakeCode Arcade에서 실행되는 기본 게임 엔진이며, 교재의 [▶ 플레이]로 공식 런타임에서 바로 체험할 수 있습니다. 학생은 **규칙 1가지 이상 변경 또는 새 기능 1가지 이상 추가**해야 합니다.


---

## T01 PLATFORM ADVENTURE — 점프 액션

- 난이도: ★★★ · 예상 개발 시간: 60~80분 · 추천 학습자: 던전·우주 게임을 끝낸 학생, 물리에 관심 있는 학생
- 완성 예상 화면: ../../assets/images/sim/T01.png
- 핵심 기능: 중력(ay), 점프(바닥에 닿았을 때만), 발판 타일맵, 용암 장애물, 도착점 보물 상자

### 학생이 수정할 수 있는 변수
| 변수 | 기본값 | 의미 |
|---|---|---|
| jumpPower | 170 | 점프 힘 |
| gravity | 400 | 중력 가속도 |
| runSpeed | 80 | 달리기 속도 |

### 자유롭게 추가할 수 있는 기능
- 2단 점프
- 움직이는 발판
- 코인 개수로 별점 주기
- 체크포인트
- 두 번째 맵

### 핵심 코딩 블록
```text
■ [A▾] 버튼 [누를 때▾]   〔컨트롤러〕
    ▪ 만약 hero 가 [아래쪽▾] 벽에 부딪치면 이면   〔논리〕
        ▪ hero [vy (속도 y)▾] 를 (0) - jumpPower 로 설정   〔스프라이트〕
```

### 공식 참고 자료
- https://arcade.makecode.com/reference/sprites/sprite/ay
- https://arcade.makecode.com/reference/sprites/sprite/is-hitting-tile

### 기본 게임 엔진 소스 (`game-templates/T01_PlatformAdventure.ts`)
```typescript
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
```

---

## T02 MONSTER RPG — 몬스터 탐험 RPG

- 난이도: ★★☆ · 예상 개발 시간: 50~70분 · 추천 학습자: 이야기·캐릭터를 좋아하는 학생
- 완성 예상 화면: ../../assets/images/sim/T02.png
- 핵심 기능: 타일맵 마을, NPC 대화(긴 텍스트 표시), 크리스탈 수집, 회복 물약, 추적하는 유령

### 학생이 수정할 수 있는 변수
| 변수 | 기본값 | 의미 |
|---|---|---|
| goal | 5 | 모아야 할 크리스탈 |
| monsterSpeed | 25 | 유령 속도 |
| talked | false | NPC와 이야기했는지 |

### 자유롭게 추가할 수 있는 기능
- NPC 대화 여러 번
- 퀘스트 완료 후 문 열기
- 상점(점수로 하트 구매)
- 보스 유령

### 핵심 코딩 블록
```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [NPC▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 만약 아님 talked 이면   〔논리〕
        ▪ talked 에 참 저장   〔변수〕
        ▪ "Hello hero! ..." 긴 텍스트 표시 [아래▾]   〔게임〕
```

### 공식 참고 자료
- https://arcade.makecode.com/reference/game/show-long-text
- https://arcade.makecode.com/reference/scene/place-on-random-tile

### 기본 게임 엔진 소스 (`game-templates/T02_MonsterRPG.ts`)
```typescript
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
```

---

## T03 GALAXY SHOOTER — 가로 우주 슈팅 + 보스

- 난이도: ★★★ · 예상 개발 시간: 50~70분 · 추천 학습자: GALAXY DEFENDER를 더 발전시키고 싶은 학생
- 완성 예상 화면: ../../assets/images/sim/T03.png
- 핵심 기능: 가로 스크롤 발사체, 적 자동 생성, 충돌, 점수, 보스 + 보스 공격

### 학생이 수정할 수 있는 변수
| 변수 | 기본값 | 의미 |
|---|---|---|
| bossHP | 15 | 보스 체력 |
| spawnSpeed | 60 | 적 속도 |
| bossAt | 10 | 보스 등장 점수 |

### 자유롭게 추가할 수 있는 기능
- 보스 2단계 패턴
- 파워업 아이템
- 보스 체력바(말하기)
- 스테이지 2

### 핵심 코딩 블록
```text
■ 스프라이트 종류 [Projectile▾] 스프라이트 가 스프라이트 종류 [Boss▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 스프라이트 삭제   〔스프라이트〕
    ▪ bossHP 값 (-1) 증가   〔변수〕
    ▪ 만약 bossHP [≤▾] (0) 이면   〔논리〕
        ▪ 게임 오버 [승리▾]   〔게임〕
```

### 공식 참고 자료
- https://arcade.makecode.com/reference/sprites/create-projectile-from-sprite
- https://arcade.makecode.com/--skillmap#galaxy

### 기본 게임 엔진 소스 (`game-templates/T03_GalaxyShooter.ts`)
```typescript
// TEMPLATE 03 — GALAXY SHOOTER (가로 슈팅 + 보스)
// 조작: ↑ ↓ 이동, A 발사 / 목표: 적 10기 격추 후 등장하는 보스 물리치기
// ✏ 바꿔 볼 변수: bossHP(보스 체력), spawnSpeed(적 속도), bossAt(보스가 나오는 점수)
namespace SpriteKind {
    export const Boss = SpriteKind.create()
}
let bossHP = 15
let spawnSpeed = 60
let bossAt = 10
let bossOn = false
let boss: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(8)
let ship = sprites.create(img`
    . . . . . . . . . . . . . . . .
    . . . b 9 2 2 2 . . . . . . . .
    . . . b 9 9 9 2 2 . . . . . . .
    . . . b 9 9 9 . . . . . . . . .
    . . . . 9 9 9 9 9 1 . . . . . .
    . . . b b 9 9 9 9 9 9 1 . . . .
    . . 4 b b b 9 1 1 9 8 9 9 1 . .
    2 4 5 9 9 9 9 8 8 8 8 8 8 9 9 1
    . 4 5 9 9 9 9 8 8 8 8 8 8 9 9 1
    . . 4 b b b 9 1 1 9 8 9 9 1 . .
    . . . b b 9 9 9 9 9 9 1 . . . .
    . . . . 9 9 9 9 9 1 . . . . . .
    . . . b 9 9 9 1 1 . . . . . . .
    . . . b 9 9 9 2 2 . . . . . . .
    . . . b 9 2 . . . . . . . . . .
    . . . . . . . . . . . . . . . .
`, SpriteKind.Player)
ship.setPosition(20, 60)
controller.moveSprite(ship, 0, 100)
ship.setStayInScreen(true)
info.setLife(3)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let shot = sprites.createProjectileFromSprite(sprites.projectile.laser1, ship, 150, 0)
})
game.onUpdateInterval(900, function () {
    if (!(bossOn)) {
        let alien = sprites.create(img`
            . . . a . . . . . . . . a . . .
            . . . . a . . . . . . a . . . .
            . . . . . a a a a a a . . . . .
            . . . a a a a a a a a a a . . .
            . . a a a 1 f a a 1 f a a a . .
            . . a a a f f a a f f a a a . .
            . a a a a a a a a a a a a a a .
            . a a a 3 a a a a a a 3 a a a .
            . a a a a a f f f a a a a a a .
            . . a a a a a a a a a a a a . .
            . . . a a . a a a a . a a . . .
            . . a a . . a . . a . . a a . .
            . a a . . a a . . a a . . a a .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `, SpriteKind.Enemy)
        alien.setPosition(160, randint(10, 110))
        alien.setVelocity(0 - spawnSpeed, randint(-20, 20))
        alien.setFlag(SpriteFlag.AutoDestroy, true)
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
    if (info.score() >= bossAt && !(bossOn)) {
        bossOn = true
        boss = sprites.create(img`
            . . 2 . . . . . . . . . . 2 . .
            . . 2 2 . . . . . . . . 2 2 . .
            . . . 2 c c c c c c c c 2 . . .
            . . c c c a a a a a a c c c . .
            . c c a a a a a a a a a a c c .
            . c a a 5 5 a a a a 5 5 a a c .
            c c a a 5 f 5 a a 5 f 5 a a c c
            c a a a a 5 a a a a 5 a a a a c
            c a a a a a a a a a a a a a a c
            c a a 1 f 1 f 1 f 1 f 1 f a a c
            c a a f 1 f 1 f 1 f 1 f 1 a a c
            . c a a a a a a a a a a a a c .
            . c c a a a a a a a a a a c c .
            . . c c a . a a a a . a c c . .
            . . . c c . c . . c . c c . . .
            . . . . . . . . . . . . . . . .
        `, SpriteKind.Boss)
        boss.setPosition(140, 60)
        boss.setVelocity(0, 50)
        boss.setBounceOnWall(true)
    }
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Boss, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    bossHP += -1
    otherSprite.startEffect(effects.fire, 100)
    if (bossHP <= 0) {
        game.gameOver(true)
    }
})
game.onUpdateInterval(1500, function () {
    if (bossOn) {
        let fireball = sprites.createProjectileFromSprite(sprites.projectile.explosion1, boss, -80, 0)
        fireball.setKind(SpriteKind.Enemy)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
})
```

---

## T04 PIXEL RACER — 레이싱 서바이벌

- 난이도: ★☆☆ · 예상 개발 시간: 40~60분 · 추천 학습자: 처음 자율 제작을 하는 학생
- 완성 예상 화면: ../../assets/images/sim/T04.png
- 핵심 기능: 좌우 이동 속도, 다른 차(장애물) 생성, 충돌, 1초 = 1점 생존 시간, 최고 기록 자동 저장

### 학생이 수정할 수 있는 변수
| 변수 | 기본값 | 의미 |
|---|---|---|
| carSpeed | 120 | 내 차 좌우 속도 |
| trafficSpeed | 60 | 다른 차 속도(5점마다 +10) |

### 자유롭게 추가할 수 있는 기능
- 연료 아이템
- 차선 3개 고정 이동
- 부스터
- 밤 모드(배경색)

### 핵심 코딩 블록
```text
■ 게임 업데이트하기 시간 [1000▾] ms   〔게임〕
    ▪ 점수 변화 값 (1)   〔정보〕
    ▪ 만약 현재 점수 / (5) 의 나머지 [=▾] (0) 이면   〔논리〕
        ▪ trafficSpeed 값 (10) 증가   〔변수〕
```

### 공식 참고 자료
- https://arcade.makecode.com/--skillmap#racer
- https://arcade.makecode.com/reference/game/on-update-interval

### 기본 게임 엔진 소스 (`game-templates/T04_PixelRacer.ts`)
```typescript
// TEMPLATE 04 — PIXEL RACER (레이싱 서바이벌)
// 조작: ← → 차선 이동 / 목표: 다른 차를 피해 최대한 오래 살아남기 (1초 = 1점)
// ✏ 바꿔 볼 변수: carSpeed(내 차 속도), trafficSpeed(다른 차 속도), spawnTime 대신 주기 숫자
namespace SpriteKind {
    export const Line = SpriteKind.create()
}
let carSpeed = 120
let trafficSpeed = 60
scene.setBackgroundColor(11)
let car = sprites.create(sprites.vehicle.carRedBack, SpriteKind.Player)
car.setPosition(80, 100)
controller.moveSprite(car, carSpeed, 0)
car.setStayInScreen(true)
info.setLife(3)
// 도로 중앙선(장식)
game.onUpdateInterval(400, function () {
    let line = sprites.create(img`
        1 1
        1 1
        1 1
        1 1
        1 1
        1 1
        `, SpriteKind.Line)
    line.setPosition(80, 0)
    line.setVelocity(0, trafficSpeed + 40)
    line.setFlag(SpriteFlag.AutoDestroy, true)
    line.z = -1
})
// 다른 차 등장
game.onUpdateInterval(1200, function () {
    let traffic = sprites.create(sprites.vehicle.carBlueFront, SpriteKind.Enemy)
    traffic.setPosition(randint(20, 140), 0)
    traffic.setVelocity(0, trafficSpeed)
    traffic.setFlag(SpriteFlag.AutoDestroy, true)
})
// 1초 버틸 때마다 1점, 5점마다 더 빨라짐
game.onUpdateInterval(1000, function () {
    info.changeScoreBy(1)
    if (info.score() % 5 == 0) {
        trafficSpeed += 10
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeLifeBy(-1)
    scene.cameraShake(6, 400)
})
```

---

## T05 PUZZLE DUNGEON — 퍼즐 미로

- 난이도: ★★★ · 예상 개발 시간: 60~80분 · 추천 학습자: 논리·순서 문제를 좋아하는 학생
- 완성 예상 화면: ../../assets/images/sim/T05.png
- 핵심 기능: 버튼 → 열쇠 등장(순서), 열쇠와 잠긴 문, 벽에 부딪칠 때 이벤트, 논리 조건(hasKey), 탈출

### 학생이 수정할 수 있는 변수
| 변수 | 기본값 | 의미 |
|---|---|---|
| buttonPressed | false | 버튼을 밟았는지 |
| hasKey | false | 열쇠를 가졌는지 |

### 자유롭게 추가할 수 있는 기능
- 버튼 2개를 순서대로
- 비밀번호 문(숫자 묻기)
- 움직이는 상자
- 스위치로 다리 생성

### 핵심 코딩 블록
```text
■ 유형 [Player▾] 스프라이트 가 다음 위치 벽에 부딪칠 때 location   〔장면〕
    ▪ 만약 타일의 location 은 [갤러리:dungeon.doorLockedEast] 이면   〔논리〕
        ▪ 만약 hasKey 이면   〔논리〕
            ▪ [갤러리:dungeon.doorOpenEast] 을 location 로 설정하기   〔장면〕
            ▪ location 에 벽 설정 [끄기▾]   〔장면〕
```

### 공식 참고 자료
- https://arcade.makecode.com/reference/scene/on-hit-wall
- https://arcade.makecode.com/reference/scene/set-wall-at

### 기본 게임 엔진 소스 (`game-templates/T05_PuzzleDungeon.ts`)
```typescript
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
```

---

## T06 PIXEL ARENA — 같은 화면 2인 대전

- 난이도: ★★☆ · 예상 개발 시간: 50~70분 · 추천 학습자: 친구와 함께 즐길 게임을 원하는 학생
- 완성 예상 화면: ../../assets/images/sim/T06.png
- 핵심 기능: 플레이어 1·2 (같은 키보드), 서로 다른 조작 (WASD / IJKL), 플레이어별 점수, 폭탄 충돌 -2, 60초 후 승자 판정

### 학생이 수정할 수 있는 변수
| 변수 | 기본값 | 의미 |
|---|---|---|
| winScore | 10 | 승리 점수 |

### 자유롭게 추가할 수 있는 기능
- 아이템으로 속도 업
- 서로 공 던지기
- 팀 모드
- 라운드 3판 2선승

### 핵심 코딩 블록
```text
▪ [플레이어 2▾] 에서 p2 를 버튼으로 작동하기 vx (90) vy (90)   〔컨트롤러〕
■ 스프라이트 종류 [Player2▾] 스프라이트 가 스프라이트 종류 [Food▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ otherSprite 삭제   〔스프라이트〕
    ▪ [플레이어 2▾] 점수 변화 값 (1)   〔정보〕
```

### 공식 참고 자료
- https://arcade.makecode.com/reference/controller/controller/move-sprite
- https://arcade.makecode.com/reference/info/player-info

### 기본 게임 엔진 소스 (`game-templates/T06_PixelArena.ts`)
```typescript
// TEMPLATE 06 — PIXEL ARENA (같은 화면 2인 대전)
// 조작: 플레이어 1 = W A S D (또는 방향키), 플레이어 2 = I J K L
// 목표: 60초 안에 코인 10개를 먼저 모으면 승리! 폭탄에 닿으면 코인 -2
// ✏ 바꿔 볼 변수: winScore(승리 점수), 폭탄 등장 주기, 플레이어 속도
namespace SpriteKind {
    export const Player2 = SpriteKind.create()
    export const Bomb = SpriteKind.create()
}
let winScore = 10
scene.setBackgroundColor(6)
let p1 = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
let p2 = sprites.create(sprites.castle.princess2Front, SpriteKind.Player2)
p1.setPosition(30, 60)
p2.setPosition(130, 60)
controller.player1.moveSprite(p1, 90, 90)
controller.player2.moveSprite(p2, 90, 90)
p1.setStayInScreen(true)
p2.setStayInScreen(true)
info.player1.setScore(0)
info.player2.setScore(0)
info.startCountdown(60)
game.onUpdateInterval(1200, function () {
    let coin = sprites.create(img`
            . . . . . . . . . . . . . . . .
            . . . . . 5 5 5 5 5 5 . . . . .
            . . . . 5 5 5 5 5 5 5 5 . . . .
            . . . 5 5 1 1 5 5 5 4 4 5 . . .
            . . 5 5 1 1 5 5 5 5 5 5 4 4 . .
            . . 5 5 1 5 5 4 4 5 5 5 4 e . .
            . . 5 5 1 5 5 4 5 5 5 5 4 e . .
            . . 5 5 5 5 5 4 5 5 5 5 4 e . .
            . . 5 5 5 5 5 4 5 5 5 5 4 e . .
            . . 5 5 5 5 5 4 5 5 5 5 4 e . .
            . . 5 5 5 5 5 4 4 5 5 5 e e . .
            . . . 5 5 5 5 5 5 5 5 e e . . .
            . . . . 4 5 5 5 5 4 e e . . . .
            . . . . . e e e e e e . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `, SpriteKind.Food)
    coin.setPosition(randint(10, 150), randint(15, 110))
    coin.lifespan = 4000
})
game.onUpdateInterval(2500, function () {
    let bomb = sprites.create(sprites.projectile.explosion1, SpriteKind.Bomb)
    bomb.setPosition(randint(10, 150), 0)
    bomb.setVelocity(randint(-30, 30), 50)
    bomb.setFlag(SpriteFlag.AutoDestroy, true)
})
function checkWin () {
    if (info.player1.score() >= winScore) {
        game.setGameOverMessage(true, "PLAYER 1 WINS!")
        game.gameOver(true)
    } else if (info.player2.score() >= winScore) {
        game.setGameOverMessage(true, "PLAYER 2 WINS!")
        game.gameOver(true)
    }
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.player1.changeScoreBy(1)
    checkWin()
})
sprites.onOverlap(SpriteKind.Player2, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.player2.changeScoreBy(1)
    checkWin()
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Bomb, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.fire, 200)
    info.player1.changeScoreBy(-2)
})
sprites.onOverlap(SpriteKind.Player2, SpriteKind.Bomb, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.fire, 200)
    info.player2.changeScoreBy(-2)
})
info.onCountdownEnd(function () {
    if (info.player1.score() > info.player2.score()) {
        game.setGameOverMessage(true, "PLAYER 1 WINS!")
    } else if (info.player2.score() > info.player1.score()) {
        game.setGameOverMessage(true, "PLAYER 2 WINS!")
    } else {
        game.setGameOverMessage(true, "DRAW!")
    }
    game.gameOver(true)
})
```
