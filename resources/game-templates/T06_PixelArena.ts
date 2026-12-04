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
