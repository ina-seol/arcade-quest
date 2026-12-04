// PIXEL CODE BOOK 20. 발사체 (Projectile)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let laser = sprites.createProjectileFromSprite(sprites.projectile.star1, ship, 0, -150)
})
