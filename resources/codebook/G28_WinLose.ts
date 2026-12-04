// PIXEL CODE BOOK 28. 게임 종료 조건 (Win / Lose)
info.setLife(1)
info.onLifeZero(function () {
    game.gameOver(false)
})
info.changeLifeBy(-1)
