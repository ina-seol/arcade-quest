scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.hazardLava0, function (sprite, location) {
    console.log("T lava col=" + location.column + " row=" + location.row + " hurt=" + hurt + " t=" + game.runtime() + " y=" + hero.y)
})
info.onLifeZero(function () {})
control.runInParallel(function () {
    pause(500)
    hero.setPosition(27 * 16 + 16, 40)
    pause(1500)
    console.log("T after_double_lava life=" + info.life())
})
