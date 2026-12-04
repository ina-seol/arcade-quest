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
