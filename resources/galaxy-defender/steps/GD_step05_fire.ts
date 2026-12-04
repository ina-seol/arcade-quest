controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    laser = sprites.createProjectileFromSprite(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . 5 5 . . . . . . .
        . . . . . . 5 1 1 5 . . . . . .
        . . . . . . 5 1 1 5 . . . . . .
        . . . . . . 5 1 1 5 . . . . . .
        . . . . . . . 4 4 . . . . . . .
        . . . . . . . 4 4 . . . . . . .
        . . . . . . . 2 2 . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, ship, 0, -150)
})
let laser: Sprite = null
effects.starField.startScreenEffect()
scene.setBackgroundColor(15)
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.moveSprite(ship, 100, 100)
ship.setStayInScreen(true)
