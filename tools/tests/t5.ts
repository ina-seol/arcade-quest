control.runInParallel(function () {
    pause(300)
    tiles.placeOnRandomTile(hero, sprites.dungeon.stairLarge)
    pause(200)
    console.log("T exit_reachable_by_teleport_only")
    game.reset()
})
