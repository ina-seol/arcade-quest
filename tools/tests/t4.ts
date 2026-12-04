control.runInParallel(function () {
    pause(6000)
    console.log("T score=" + info.score() + " trafficSpeed=" + trafficSpeed + " sprites=" + sprites.allOfKind(SpriteKind.Enemy).length + "/" + sprites.allOfKind(SpriteKind.Line).length)
})
