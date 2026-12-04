// PIXEL CODE BOOK 21. 카메라 추적 (Camera Follow)
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
