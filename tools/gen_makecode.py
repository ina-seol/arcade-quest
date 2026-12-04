#!/usr/bin/env python3
"""Generate every MakeCode Arcade source for ARCADE QUEST.
All output is plain MakeCode TypeScript (the JavaScript tab of arcade.makecode.com).
Run verify.py afterwards to compile + decompile with pxt-arcade 4.2.1."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(__file__))
import mapcheck

ROOT = '/home/claude/arcade-quest/resources'
ART = json.load(open('/tmp/art.json'))
OUT = {}   # relpath -> code


def img(name, ind='    '):
    rows = ART[name] if isinstance(name, str) else name
    body = '\n'.join(ind + '    ' + ' '.join(r) for r in rows)
    return 'img`\n' + body + '\n' + ind + '`'

BLANK = ['................'] * 16


def tilemap(rows, legend, wallchars, ind='    '):
    """legend: char -> tile expression. index order = order of first appearance in legend."""
    keys = list(legend.keys())
    W, H = len(rows[0]), len(rows)
    data = bytes([W & 255, W >> 8, H & 255, H >> 8]) + bytes(keys.index(c) for r in rows for c in r)
    walls = '\n'.join(ind + '    ' + ' '.join('2' if c in wallchars else '.' for c in r) for r in rows)
    tiles = ', '.join(legend[k] for k in keys)
    return ('tiles.createTilemap(hex`' + data.hex() + '`, img`\n' + walls + '\n' + ind + '`, [' + tiles
            + '], TileScale.Sixteen)')


def put(path, code):
    OUT[path] = code.strip('\n') + '\n'

# ---------------------------------------------------------------------------
# BASIC MISSIONS 01-12  (each file is complete & runnable on its own)
# ---------------------------------------------------------------------------
SLIME = img('slime', '')
m = {}
m[1] = f'''
scene.setBackgroundColor(9)
let mySprite = sprites.create({SLIME}, SpriteKind.Player)
'''
m[2] = m[1] + 'controller.moveSprite(mySprite)\n'
m[3] = m[1] + 'controller.moveSprite(mySprite, 150, 150)\n'
m[4] = m[3] + 'mySprite.setPosition(20, 100)\n'
m[5] = m[4] + 'mySprite.setStayInScreen(true)\n'
ov6 = '''sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
})
'''
m[6] = ov6 + m[5] + 'let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)\nsnack.setPosition(120, 30)\n'
ov7 = '''sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeScoreBy(1)
})
'''
m[7] = ov7 + m[5] + 'let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)\nsnack.setPosition(120, 30)\n'
ov8 = '''sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), randint(10, 110))
})
'''
m[8] = ov8 + m[5] + 'let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)\nsnack.setPosition(randint(10, 150), randint(10, 110))\n'
cd9 = '''info.onCountdownEnd(function () {
    game.gameOver(true)
})
'''
m[9] = cd9 + m[8] + 'info.startCountdown(30)\n'
ov10 = '''sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    otherSprite.setPosition(randint(10, 150), 10)
})
'''
m[10] = ov10 + m[9] + 'info.setLife(3)\nlet ghost = sprites.create(' + img('ghost', '') + ', SpriteKind.Enemy)\nghost.setPosition(150, 10)\nghost.follow(mySprite, 30)\n'
SHIP_BASE = '''scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 0)
ship.setStayInScreen(true)
let alien = sprites.create(''' + img('alien', '') + ''', SpriteKind.Enemy)
alien.setPosition(80, 20)
'''
fire11 = '''controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    laser = sprites.createProjectileFromSprite(''' + img('laser') + ''', ship, 0, -150)
})
'''
hit11 = '''sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), 20)
})
'''
m[11] = fire11 + hit11 + 'let laser: Sprite = null\n' + SHIP_BASE
hit12 = '''sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    info.changeScoreBy(1)
    otherSprite.setPosition(randint(10, 150), 20)
    if (info.score() >= 10) {
        game.gameOver(true)
    }
})
'''
m[12] = fire11 + hit12 + 'let laser: Sprite = null\n' + SHIP_BASE
for i in range(1, 13):
    put(f'basic-missions/M{i:02d}.ts', m[i])

put('basic-missions/MonsterSnackHunt_final.ts', cd9 + ov8 + '''game.splash("MONSTER SNACK HUNT", "Eat snacks for 30 sec!")
''' + m[5] + 'let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)\nsnack.setPosition(randint(10, 150), randint(10, 110))\ninfo.startCountdown(30)\n')

# ---------------------------------------------------------------------------
# DUNGEON ESCAPE
# ---------------------------------------------------------------------------
DMAP = open('/tmp/m1.txt').read().strip().split('\n')
assert mapcheck.check(DMAP)[1]
DLEG = {'.': 'sprites.dungeon.floorDark0', '#': 'sprites.builtin.brick', 'S': 'sprites.dungeon.stairNorth',
        'K': 'sprites.dungeon.floorLightMoss', 'E': 'sprites.dungeon.stairLarge', 'M': 'sprites.dungeon.floorDark2'}
TM_NOWALL = tilemap(DMAP, DLEG, '', '')
TM_WALL = tilemap(DMAP, DLEG, '#', '')
KEY = img('key')
KEY0 = img('key', '    ')
D = {}
D[1] = 'let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)\n'
D[2] = D[1] + 'controller.moveSprite(mySprite)\n'
D[3] = 'tiles.setCurrentTilemap(' + TM_NOWALL + ')\n' + D[2]
D[4] = 'tiles.setCurrentTilemap(' + TM_WALL + ')\n' + D[2]
D[5] = D[4] + 'tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)\nscene.cameraFollowSprite(mySprite)\n'
keys6 = '''keyCount = 0
for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
    key = sprites.create(''' + KEY + ''', SpriteKind.Food)
    tiles.placeOnTile(key, value)
}
'''
D[6] = 'let key: Sprite = null\nlet keyCount = 0\n' + D[5] + keys6
ovk = '''sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
})
'''
D[7] = ovk + D[6]
ovexit = '''scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    if (keyCount >= 3) {
        game.gameOver(true)
    } else {
        mySprite.sayText("Find 3 keys!", 500, false)
    }
})
'''
D[8] = ovexit + D[7]
ovmon = '''sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    pause(1000)
})
'''
mon = '''info.setLife(3)
monster = sprites.create(sprites.castle.skellyFront, SpriteKind.Enemy)
tiles.placeOnRandomTile(monster, sprites.dungeon.floorDark2)
monster.follow(mySprite, 30)
info.startCountdown(120)
'''
D[9] = ovmon + ovexit + ovk + 'let monster: Sprite = null\n' + D[6] + mon
names = {1: 'player', 2: 'move', 3: 'tilemap', 4: 'walls', 5: 'start_camera', 6: 'keys', 7: 'collect', 8: 'exit', 9: 'win_lose'}
for i in range(1, 10):
    put(f'dungeon-escape/steps/DE_step{i:02d}_{names[i]}.ts', D[i])
put('dungeon-escape/DungeonEscape_START.ts', D[4])
put('dungeon-escape/DungeonEscape_MID.ts', D[7])
put('dungeon-escape/DungeonEscape_FINAL.ts', D[9])

# advanced: stage 2 map, chest, portal, invincibility flash, more monsters, time bonus, next stage
D2MAP = open('/tmp/m2.txt').read().strip().split('\n')
assert mapcheck.check(D2MAP)[1]
D2LEG = dict(DLEG); D2LEG.update({'C': 'sprites.dungeon.chestClosed', 'P': 'sprites.dungeon.collectibleBlueCrystal',
                                  'Q': 'sprites.dungeon.collectibleRedCrystal', 'O': 'sprites.dungeon.chestOpen'})
D2MAP_ROWS = D2MAP
TM2 = tilemap(D2MAP_ROWS, D2LEG, '#', '    ')
TM1b = tilemap(DMAP, DLEG, '#', '    ')
adv = '''// DUNGEON ESCAPE — ADVANCED PACK (심화 과제 정답 모음)
// [A1] 보물 상자  [A2] 순간이동 포털  [A3] 무적 시간(깜빡임)
// [A4] 몬스터 여러 마리  [A5] 열쇠 = 시간 보너스  [A6] 다음 스테이지  [A7] 열쇠 개수 말하기
function startStage () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    keyCount = 0
    if (stage == 1) {
        tiles.setCurrentTilemap(''' + TM1b + ''')
    } else {
        tiles.setCurrentTilemap(''' + TM2 + ''')
    }
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
    for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
        key = sprites.create(''' + img('key', '        ') + ''', SpriteKind.Food)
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
'''
put('dungeon-escape/DungeonEscape_ADVANCED.ts', adv)

# ---------------------------------------------------------------------------
# GALAXY DEFENDER
# ---------------------------------------------------------------------------
LASER = img('laser')
G = {}
G[1] = 'effects.starField.startScreenEffect()\nscene.setBackgroundColor(15)\n'
G[2] = G[1] + 'let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)\nship.setPosition(80, 100)\n'
G[3] = G[2] + 'controller.moveSprite(ship, 100, 100)\n'
G[4] = G[3] + 'ship.setStayInScreen(true)\n'
fire = '''controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    laser = sprites.createProjectileFromSprite(''' + LASER + ''', ship, 0, -150)
})
'''
G[5] = fire + 'let laser: Sprite = null\n' + G[4]
spawn6 = '''game.onUpdateInterval(1000, function () {
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
})
'''
spawn7 = '''game.onUpdateInterval(1000, function () {
    enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
'''
G[6] = fire + spawn6 + 'let enemy: Sprite = null\nlet laser: Sprite = null\n' + G[4]
G[7] = fire + spawn7 + 'let enemy: Sprite = null\nlet laser: Sprite = null\n' + G[4]
hit8 = '''sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
})
'''
crash9 = '''sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(otherSprite, effects.disintegrate, 200)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
})
'''
G[8] = hit8 + fire + spawn7 + 'let enemy: Sprite = null\nlet laser: Sprite = null\n' + G[4]
G[9] = crash9 + G[8]
G[10] = G[9] + 'info.setLife(3)\ninfo.setScore(0)\n'
hit11 = '''sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
    if (info.score() >= 20) {
        game.gameOver(true)
    }
})
'''
life11 = '''info.onLifeZero(function () {
    game.gameOver(false)
})
'''
G[11] = life11 + crash9 + hit11 + fire + spawn7 + 'let enemy: Sprite = null\nlet laser: Sprite = null\n' + G[4] + 'info.setLife(3)\ninfo.setScore(0)\n'
G12 = ('// ⚖ GAME BALANCE: 아래 표시된 숫자를 바꿔 난이도를 조절해 보세요\n' +
       G[11].replace('info.setLife(3)', 'info.setLife(3) // ⚖ 시작 체력')
       .replace('controller.moveSprite(ship, 100, 100)', 'controller.moveSprite(ship, 100, 100) // ⚖ 우주선 속도')
       .replace('game.onUpdateInterval(1000, function () {', 'game.onUpdateInterval(1000, function () { // ⚖ 적 등장 주기(ms)')
       .replace('if (info.score() >= 20) {', 'if (info.score() >= 20) { // ⚖ 목표 점수')
       .replace('enemy.setVelocity(0, 50)', 'enemy.setVelocity(0, 50) // ⚖ 적 속도'))
G[12] = G12
gnames = {1: 'space_bg', 2: 'ship', 3: 'move', 4: 'stay_in_screen', 5: 'fire', 6: 'spawn', 7: 'random_move', 8: 'hit_enemy',
          9: 'crash', 10: 'life_score', 11: 'win_lose', 12: 'balance'}
for i in range(1, 13):
    put(f'galaxy-defender/steps/GD_step{i:02d}_{gnames[i]}.ts', G[i])
put('galaxy-defender/GalaxyDefender_START.ts', G[4])
put('galaxy-defender/GalaxyDefender_MID.ts', G[8])
put('galaxy-defender/GalaxyDefender_FINAL.ts', G[12])

gadv = '''// GALAXY DEFENDER — ADVANCED PACK (심화 과제 정답 모음)
// [B1] 새로운 적(외계인, 3점)  [B2] 회복 아이템  [B3] 점수에 따라 빨라지는 적
// [B4] A 버튼 누르고 있으면 연속 발사  [B5] B 버튼 3방향 특수 발사
// [B6] 보스 몬스터(체력 10)  [B7] 보스 등장 시 스테이지 변경
namespace SpriteKind {
    export const Alien = SpriteKind.create()
    export const Boss = SpriteKind.create()
}
function fire (vx: number) {
    laser = sprites.createProjectileFromSprite(''' + img('laser', '    ') + ''', ship, vx, -150)
}
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    fire(0)
})
// [B5] 3방향 특수 발사 (2초 쿨타임)
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (game.runtime() > specialReady) {
        fire(-50)
        fire(0)
        fire(50)
        specialReady = game.runtime() + 2000
    }
})
// [B4] A 버튼을 누르고 있으면 0.2초마다 발사
game.onUpdateInterval(200, function () {
    if (controller.A.isPressed()) {
        fire(0)
    }
})
game.onUpdateInterval(1000, function () {
    if (!(bossMode)) {
        enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
        enemy.setPosition(randint(10, 150), 0)
        // [B3] 점수가 높을수록 적이 빨라짐
        enemy.setVelocity(0, 50 + info.score() * 2)
        enemy.setFlag(SpriteFlag.AutoDestroy, true)
    }
})
// [B1] 3초마다 지그재그로 움직이는 외계인
game.onUpdateInterval(3000, function () {
    if (!(bossMode)) {
        alien = sprites.create(''' + img('alien', '        ') + ''', SpriteKind.Alien)
        alien.setPosition(randint(10, 150), 0)
        alien.setVelocity(randint(-40, 40), 40)
        alien.setBounceOnWall(true)
        alien.setFlag(SpriteFlag.AutoDestroy, true)
    }
})
// [B2] 7초마다 하트(회복 아이템)가 떨어짐
game.onUpdateInterval(7000, function () {
    heart = sprites.create(''' + img('heart', '    ') + ''', SpriteKind.Food)
    heart.setPosition(randint(10, 150), 0)
    heart.setVelocity(0, 30)
    heart.setFlag(SpriteFlag.AutoDestroy, true)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    info.changeLifeBy(1)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Enemy, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(1)
})
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Alien, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    sprites.destroy(otherSprite, effects.fire, 200)
    info.changeScoreBy(3)
})
// [B6] 보스: 레이저에 맞을 때마다 체력 -1, 0이 되면 승리
sprites.onOverlap(SpriteKind.Projectile, SpriteKind.Boss, function (sprite, otherSprite) {
    sprites.destroy(sprite)
    bossHP += -1
    otherSprite.sayText(bossHP, 300, false)
    if (bossHP <= 0) {
        sprites.destroy(otherSprite, effects.fire, 500)
        game.gameOver(true)
    }
})
function crash (enemySprite: Sprite) {
    sprites.destroy(enemySprite, effects.disintegrate, 200)
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
}
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    crash(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Alien, function (sprite, otherSprite) {
    crash(otherSprite)
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Boss, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    pause(1000)
})
info.onLifeZero(function () {
    game.gameOver(false)
})
// [B7] 점수 15점이 되면 보스 스테이지 시작
info.onScore(15, function () {
    bossMode = true
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    sprites.destroyAllSpritesOfKind(SpriteKind.Alien)
    scene.setBackgroundColor(12)
    game.splash("BOSS STAGE!")
    boss = sprites.create(''' + img('boss', '    ') + ''', SpriteKind.Boss)
    boss.setPosition(80, 20)
    boss.setVelocity(40, 0)
    boss.setBounceOnWall(true)
    bossHP = 10
})
let boss: Sprite = null
let heart: Sprite = null
let alien: Sprite = null
let enemy: Sprite = null
let laser: Sprite = null
let bossHP = 0
let bossMode = false
let specialReady = 0
let ship: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
info.setLife(3)
info.setScore(0)
'''
put('galaxy-defender/GalaxyDefender_ADVANCED.ts', gadv)

# ---------------------------------------------------------------------------
# TEMPLATES
# ---------------------------------------------------------------------------
# T1 PLATFORM ADVENTURE ------------------------------------------------------
W = 40; H = 8
grid = [['.'] * W for _ in range(H)]
segments = [(0, 8, 6), (8, 10, None), (10, 14, 6), (14, 18, 5), (18, 20, None), (20, 24, 4), (24, 27, 5),
            (27, 29, None), (29, 33, 5), (33, 35, None), (35, 40, 6)]
for a, b, top in segments:
    for x in range(a, b):
        if top is None:
            grid[6][x] = 'L'; grid[7][x] = 'L'
        else:
            grid[top][x] = 'T'
            for y in range(top + 1, H): grid[y][x] = 'D'
grid[5][1] = 'S'
for x, y in ((5, 3), (12, 3), (16, 2), (21, 1), (30, 2)): grid[y][x] = 'C'
grid[5][38] = 'G'
PMAP = [''.join(r) for r in grid]
PLEG = {'.': img(BLANK, '    '), 'T': 'sprites.builtin.forestTiles0', 'D': 'sprites.builtin.forestTiles5',
        'L': 'sprites.dungeon.hazardLava0', 'S': 'sprites.dungeon.stairNorth', 'C': 'sprites.dungeon.collectibleBlueCrystal',
        'G': 'sprites.dungeon.chestClosed'}
t1 = '''// TEMPLATE 01 — PLATFORM ADVENTURE (점프 액션)
// 조작: ← → 이동, A(스페이스) 점프 / 목표: 용암을 피해 보물 상자에 도착
// ✏ 바꿔 볼 변수: jumpPower(점프 힘), gravity(중력), runSpeed(달리기 속도)
let jumpPower = 170
let gravity = 400
let runSpeed = 80
tiles.setCurrentTilemap(''' + tilemap(PMAP, PLEG, 'TD', '') + ''')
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
    tiles.setTileAt(location, sprites.dungeon.floorLight0)
    tiles.setTileAt(location, ''' + img(BLANK, '    ') + ''')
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
'''
t1 = t1.replace("    tiles.setTileAt(location, sprites.dungeon.floorLight0)\n", '')
put('game-templates/T01_PlatformAdventure.ts', t1)

# T2 MONSTER RPG ------------------------------------------------------------
RMAP = ['################',
        '#S....#........#',
        '#.##..#..C..##.#',
        '#.#N..#.....#..#',
        '#.#...###.###..#',
        '#..C.......M...#',
        '#.....##.......#',
        '###.#.##..###..#',
        '#C..#......C#..#',
        '#...#.M.....#.H#',
        '#...##..C...#..#',
        '################']
assert all(len(r) == 16 for r in RMAP)
RLEG = {'.': 'sprites.castle.tileGrass1', '#': 'sprites.castle.tileDarkGrass1', 'S': 'sprites.castle.tilePath5',
        'N': 'sprites.castle.tileGrass2', 'C': 'sprites.castle.tileGrass3', 'M': 'sprites.castle.tilePath1',
        'H': 'sprites.castle.tilePath2'}
ok = mapcheck.check(RMAP, targets='NCMH'); assert ok[0]
t2 = '''// TEMPLATE 02 — MONSTER RPG (몬스터 탐험)
// 조작: 방향키 이동 / 목표: NPC 이야기 듣기 → 크리스탈 5개 모으기 → 몬스터를 피하며 살아남기
// ✏ 바꿔 볼 변수: goal(모을 크리스탈 수), monsterSpeed(몬스터 속도)
namespace SpriteKind {
    export const NPC = SpriteKind.create()
}
let goal = 5
let monsterSpeed = 25
let talked = false
tiles.setCurrentTilemap(''' + tilemap(RMAP, RLEG, '#', '') + ''')
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(hero)
tiles.placeOnRandomTile(hero, sprites.castle.tilePath5)
scene.cameraFollowSprite(hero)
info.setLife(3)
let villager = sprites.create(sprites.castle.princessFront0, SpriteKind.NPC)
tiles.placeOnRandomTile(villager, sprites.castle.tileGrass2)
for (let spot of tiles.getTilesByType(sprites.castle.tileGrass3)) {
    let gem = sprites.create(''' + img('crystal', '        ') + ''', SpriteKind.Food)
    tiles.placeOnTile(gem, spot)
}
for (let spot2 of tiles.getTilesByType(sprites.castle.tilePath1)) {
    let monster = sprites.create(''' + img('ghost', '        ') + ''', SpriteKind.Enemy)
    tiles.placeOnTile(monster, spot2)
    monster.follow(hero, monsterSpeed)
}
let potion = sprites.create(''' + img('heart', '    ') + ''', SpriteKind.Food)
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
'''
put('game-templates/T02_MonsterRPG.ts', t2)

# T3 GALAXY SHOOTER (side scrolling with boss) --------------------------------
t3 = '''// TEMPLATE 03 — GALAXY SHOOTER (가로 슈팅 + 보스)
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
let ship = sprites.create(''' + img(list(''.join(r[i] for r in ART['ship'][::-1]) for i in range(16)), '') + ''', SpriteKind.Player)
ship.setPosition(20, 60)
controller.moveSprite(ship, 0, 100)
ship.setStayInScreen(true)
info.setLife(3)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let shot = sprites.createProjectileFromSprite(sprites.projectile.laser1, ship, 150, 0)
})
game.onUpdateInterval(900, function () {
    if (!(bossOn)) {
        let alien = sprites.create(''' + img('alien', '        ') + ''', SpriteKind.Enemy)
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
        boss = sprites.create(''' + img('boss', '        ') + ''', SpriteKind.Boss)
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
'''
put('game-templates/T03_GalaxyShooter.ts', t3)

# T4 PIXEL RACER ---------------------------------------------------------------
t4 = '''// TEMPLATE 04 — PIXEL RACER (레이싱 서바이벌)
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
'''
put('game-templates/T04_PixelRacer.ts', t4)

# T5 PUZZLE DUNGEON ------------------------------------------------------------
PZ = open('/tmp/m3.txt').read().strip().split('\n')
PZLEG = {'.': 'sprites.dungeon.floorDark0', '#': 'sprites.builtin.brick', 'S': 'sprites.dungeon.stairNorth',
         'K': 'sprites.dungeon.floorLightMoss', 'D': 'sprites.dungeon.doorLockedEast', 'E': 'sprites.dungeon.stairLarge',
         'B': 'sprites.dungeon.buttonOrange', 'C': 'sprites.dungeon.chestClosed', 'O': 'sprites.dungeon.buttonOrangeDepressed',
         'X': 'sprites.dungeon.doorOpenEast'}
t5 = '''// TEMPLATE 05 — PUZZLE DUNGEON (퍼즐 미로)
// 조작: 방향키 이동 / 순서: ① 주황 버튼 밟기 → ② 나타난 열쇠 줍기 → ③ 잠긴 문 열기 → ④ 계단으로 탈출
// ✏ 바꿔 볼 것: 버튼을 2개로 늘리기, 문을 2개로 늘리기, 보물 상자 점수
let buttonPressed = false
let hasKey = false
tiles.setCurrentTilemap(''' + tilemap(PZ, PZLEG, '#D', '') + ''')
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(hero)
tiles.placeOnRandomTile(hero, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(hero)
// ① 버튼을 밟으면 열쇠가 나타남
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.buttonOrange, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.buttonOrangeDepressed)
    buttonPressed = true
    let key = sprites.create(''' + img('key', '        ') + ''', SpriteKind.Food)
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
'''
put('game-templates/T05_PuzzleDungeon.ts', t5)

# T6 PIXEL ARENA ------------------------------------------------------------------
t6 = '''// TEMPLATE 06 — PIXEL ARENA (같은 화면 2인 대전)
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
    let coin = sprites.create(''' + img('coin', '        ') + ''', SpriteKind.Food)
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
'''
put('game-templates/T06_PixelArena.ts', t6)

for p, c in OUT.items():
    fp = os.path.join(ROOT, p); os.makedirs(os.path.dirname(fp), exist_ok=True)
    open(fp, 'w').write(c)
json.dump({'dungeon': DMAP, 'dungeon2': D2MAP, 'platform': PMAP, 'rpg': RMAP, 'puzzle': PZ},
          open('/home/claude/tools/maps.json', 'w'), indent=1)
print(len(OUT), 'files')
