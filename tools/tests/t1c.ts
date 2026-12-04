control.runInParallel(function () {
    pause(500)
    console.log("T life0=" + info.life())
    hero.setPosition(27 * 16 + 16, 40)
    pause(1500)
    console.log("T after life=" + info.life())
})
