// PIXEL CODE BOOK 19. 중력 (Gravity)
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
hero.ay = 400
hero.setStayInScreen(true)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    hero.vy = -170
})
