# PIXEL CODE BOOK — 코딩 개념 및 함수 사전 30

학생은 교재의 블록 그림을 보고 블록으로 조립합니다. 아래 소스는 교사 확인용이며 모두 컴파일 검증했습니다.

---

## 01. 알고리즘 (Algorithm) · 기본 개념 · LEVEL 07

**뜻** 문제를 해결하는 순서를 차례대로 정리한 것. 게임의 규칙도 "무엇을 하면 → 어떻게 된다"의 순서로 쓰면 알고리즘이 된다.

**게임에서는** 던전 탈출의 성공 알고리즘: ① 열쇠를 찾는다 → ② 열쇠 수를 1 늘린다 → ③ 탈출구에 닿으면 열쇠가 3개인지 확인 → ④ 맞으면 승리, 아니면 "더 찾아!"

**블록**
```text
■ 시작하면   〔반복〕
    ▪ 타이틀 표시 "1. Find keys" "2. Go to exit"   〔게임〕
```

**코드**
```typescript
game.splash("1. Find keys", "2. Go to exit")
game.splash("3. You win!")
```

**실행 결과** 두 개의 안내 화면이 순서대로 나타난다. A 버튼을 눌러야 다음으로 넘어간다.

**공식 문서** https://arcade.makecode.com/reference/game/splash

---

## 02. 순차 구조 (Sequence) · 기본 개념 · LEVEL 01

**뜻** 블록이 위에서 아래로 한 줄씩 차례대로 실행되는 것. 순서가 바뀌면 결과도 바뀐다.

**게임에서는** 스프라이트를 만든 다음에야 그 스프라이트를 움직일 수 있다. "이동" 블록이 "생성" 블록보다 위에 있으면 오류가 난다.

**블록**
```text
■ 시작하면   〔반복〕
    ▪ mySprite 에 스프라이트 [그림:slime] 종류 [Player▾] 저장   〔변수〕
    ▪ mySprite 위치 설정 x (30) y (60)   〔스프라이트〕
    ▪ mySprite 가 "1" 라고 말한다   〔스프라이트〕
    ▪ 일시 중지 [1000▾] ms   〔반복〕
    ▪ mySprite 가 "2" 라고 말한다   〔스프라이트〕
```

**코드**
```typescript
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
mySprite.setPosition(30, 60)
mySprite.sayText("1")
pause(1000)
mySprite.sayText("2")
```

**실행 결과** 말풍선이 "1"을 보여주고 1초 뒤 "2"로 바뀐다.

**공식 문서** https://arcade.makecode.com/blocks/on-start

---

## 03. 반복 구조 (Loop) · 기본 개념 · LEVEL 03

**뜻** 같은 일을 여러 번 되풀이하게 하는 블록. "4번 반복", "무한반복", "리스트의 각 값에 대해" 등이 있다.

**게임에서는** 열쇠 자리 타일마다 열쇠를 하나씩 만들 때 반복을 쓰면 블록을 여러 번 복사하지 않아도 된다.

**블록**
```text
■ 시작하면   〔반복〕
    ▪ (5) 번 반복 실행   〔반복〕
        ▪ coin 에 스프라이트 [그림:coin] 종류 [Food▾] 저장   〔변수〕
        ▪ coin 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (10) 부터 (110) 까지의 정수 랜덤값   〔스프라이트〕
```

**코드**
```typescript
for (let index = 0; index < 5; index++) {
    let coin = sprites.create(sprites.food.smallApple, SpriteKind.Food)
    coin.setPosition(randint(10, 150), randint(10, 110))
}
```

**실행 결과** 사과 5개가 화면 여기저기에 한 번에 나타난다.

**공식 문서** https://arcade.makecode.com/blocks/loops/repeat

---

## 04. 조건문 (If / Else) · 기본 개념 · LEVEL 04

**뜻** "만약 ~이면 이것을, 아니면 저것을" 하는 선택 블록. 조건이 참일 때만 안쪽 블록이 실행된다.

**게임에서는** 열쇠가 3개 이상이면 탈출 성공, 아니면 "Find 3 keys!"라고 말하기.

**블록**
```text
▪ 만약 현재 점수 [≥▾] (3) 이면   〔논리〕
    ▪ 게임 오버 [승리▾]   〔게임〕
  아니면
    ▪ mySprite 가 "Not yet!" 라고 말한다   〔스프라이트〕
```

**코드**
```typescript
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
info.setScore(2)
if (info.score() >= 3) {
    game.gameOver(true)
} else {
    mySprite.sayText("Not yet!")
}
```

**실행 결과** 점수가 2점이므로 "Not yet!"이라고 말한다. 점수를 3으로 바꾸면 승리 화면.

**공식 문서** https://arcade.makecode.com/blocks/logic/if

---

## 05. 변수 (Variable) · 기본 개념 · LEVEL 04

**뜻** 값을 담아 두는 이름 붙은 상자. 숫자, 스프라이트, 참/거짓 등을 저장했다가 꺼내 쓰고 바꿀 수 있다.

**게임에서는** keyCount 변수에 모은 열쇠 수를 저장. 열쇠를 주울 때마다 1씩 늘린다.

**블록**
```text
■ 시작하면   〔반복〕
    ▪ keyCount 에 (0) 저장   〔변수〕
    ▪ keyCount 값 (1) 증가   〔변수〕
```

**코드**
```typescript
let keyCount = 0
keyCount += 1
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
hero.sayText(keyCount)
```

**실행 결과** 모험가가 "1"이라고 말한다.

**공식 문서** https://arcade.makecode.com/blocks/variables

---

## 06. 이벤트 (Event) · 기본 개념 · LEVEL 02

**뜻** "~할 때" 자동으로 실행되는 블록 묶음. 버튼을 누를 때, 스프라이트가 닿았을 때, 시간이 끝났을 때처럼 어떤 일이 일어나기를 기다린다.

**게임에서는** A 버튼을 누를 때 → 발사. 시작하면 블록 안이 아니라 작업 공간에 따로 놓는다.

**블록**
```text
■ [A▾] 버튼 [누를 때▾]   〔컨트롤러〕
    ▪ 카메라 흔들기 픽셀 (4) 시간 [500▾] ms   〔장면〕
```

**코드**
```typescript
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    scene.cameraShake(4, 500)
})
```

**실행 결과** A 버튼(스페이스)을 누를 때마다 화면이 흔들린다.

**공식 문서** https://arcade.makecode.com/reference/controller/button/on-event

---

## 07. 함수 (Function) · 기본 개념 · LEVEL 08

**뜻** 여러 블록을 묶어 이름을 붙인 것. 이름만 부르면(호출) 묶인 블록이 한꺼번에 실행된다. 같은 일을 여러 곳에서 할 때 편리하다.

**게임에서는** startStage 함수 하나로 스테이지 1, 2의 맵·열쇠·몬스터를 다시 준비한다(던전 심화).

**블록**
```text
■ 함수 spawnCoin   〔함수(고급)〕
    ▪ coin 에 스프라이트 [그림:coin] 종류 [Food▾] 저장   〔변수〕
    ▪ coin 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (60)   〔스프라이트〕
■ 시작하면   〔반복〕
    ▪ 호출 spawnCoin   〔함수(고급)〕
    ▪ 호출 spawnCoin   〔함수(고급)〕
```

**코드**
```typescript
function spawnCoin () {
    let coin = sprites.create(sprites.food.smallApple, SpriteKind.Food)
    coin.setPosition(randint(10, 150), 60)
}
spawnCoin()
spawnCoin()
```

**실행 결과** 함수를 두 번 불러 사과가 2개 생긴다.

**공식 문서** https://arcade.makecode.com/types/function

---

## 08. 매개변수 (Parameter) · 기본 개념 · LEVEL 01

**뜻** 블록에 넣어 주는 값. 같은 블록이라도 매개변수(숫자 칸, 드롭다운)를 바꾸면 결과가 달라진다.

**게임에서는** 버튼으로 이동 블록의 vx, vy 매개변수로 달리기 속도를 정한다.

**블록**
```text
▪ mySprite 를 버튼으로 이동, vx (150) vy (50)   〔컨트롤러〕
```

**코드**
```typescript
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite, 150, 50)
```

**실행 결과** 좌우로는 빠르게, 위아래로는 느리게 움직인다.

**공식 문서** https://arcade.makecode.com/reference/controller/move-sprite

---

## 09. 좌표 (Coordinates (x, y)) · 물리·이동 · LEVEL 01

**뜻** 화면 속 위치를 나타내는 두 수. 화면은 가로 160, 세로 120 픽셀. 왼쪽 위가 (0, 0)이고 오른쪽으로 가면 x가, 아래로 가면 y가 커진다.

**게임에서는** 화면 가운데는 (80, 60). 우주선을 아래쪽 가운데(80, 100)에 놓는다.

**블록**
```text
▪ mySprite 위치 설정 x (80) y (100)   〔스프라이트〕
```

**코드**
```typescript
let mySprite = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
mySprite.setPosition(80, 100)
```

**실행 결과** 우주선이 화면 아래쪽 가운데에 놓인다.

**공식 문서** https://arcade.makecode.com/reference/sprites/sprite/set-position

---

## 10. 난수 (Random number) · 기본 개념 · LEVEL 02

**뜻** 정해진 범위 안에서 컴퓨터가 아무렇게나 고르는 수. 게임을 할 때마다 결과가 달라져 재미가 생긴다.

**게임에서는** 간식·적이 나타나는 위치를 매번 다르게 한다.

**블록**
```text
▪ snack 위치 설정 x (10) 부터 (150) 까지의 정수 랜덤값 y (10) 부터 (110) 까지의 정수 랜덤값   〔스프라이트〕
```

**코드**
```typescript
let snack = sprites.create(sprites.food.smallBurger, SpriteKind.Food)
snack.setPosition(randint(10, 150), randint(10, 110))
```

**실행 결과** 실행할 때마다 햄버거 위치가 바뀐다.

**공식 문서** https://arcade.makecode.com/reference/math/randint

---

## 11. 스프라이트 (Sprite) · 스프라이트 · LEVEL 01

**뜻** 게임 속에서 움직이고 부딪히는 그림 캐릭터. 플레이어, 적, 아이템, 총알이 모두 스프라이트다.

**게임에서는** 모험가, 열쇠, 해골, 우주선, 레이저, 소행성.

**블록**
```text
▪ mySprite 에 스프라이트 [그림:slime] 종류 [Player▾] 저장   〔변수〕
```

**코드**
```typescript
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
```

**실행 결과** 화면 가운데에 모험가가 나타난다.

**공식 문서** https://arcade.makecode.com/reference/sprites/create

---

## 12. 스프라이트 종류 (Sprite Kind) · 스프라이트 · LEVEL 02

**뜻** 스프라이트의 역할 이름표. Player, Food, Enemy, Projectile이 기본이고 새 종류를 만들 수도 있다. 충돌 이벤트는 종류끼리 정한다.

**게임에서는** 열쇠는 Food, 해골은 Enemy. 그래서 "Player와 Food가 닿았을 때"는 열쇠에만 반응한다.

**블록**
```text
▪ boss 에 스프라이트 [그림:boss] 종류 [Boss▾] 저장   〔변수〕
```

**코드**
```typescript
namespace SpriteKind {
    export const Boss = SpriteKind.create()
}
let boss = sprites.create(sprites.castle.skellyFront, SpriteKind.Boss)
```

**실행 결과** 새 종류 Boss를 가진 해골이 생긴다.

**공식 문서** https://arcade.makecode.com/reference/sprites/sprite/set-kind

---

## 13. 픽셀아트 (Pixel Art) · 스프라이트 · LEVEL 01

**뜻** 작은 네모 점(픽셀)을 하나하나 칠해 만든 그림. MakeCode는 16가지 색을 쓰고, 보통 16×16 칸에 그린다.

**게임에서는** 이미지 편집기에서 슬라임, 열쇠, 레이저를 직접 그린다. 칠하지 않은 칸은 투명하다.

**블록**
```text
▪ mySprite 에 스프라이트 [그림:heart] 종류 [Player▾] 저장   〔변수〕
```

**코드**
```typescript
let heart = sprites.create(img`
    . 2 2 . 2 2 .
    2 2 2 2 2 2 2
    2 2 2 2 2 2 2
    . 2 2 2 2 2 .
    . . 2 2 2 . .
    . . . 2 . . .
    `, SpriteKind.Player)
```

**실행 결과** 빨간 하트 그림 스프라이트가 나타난다. 숫자 2 = 빨강, . = 투명.

**공식 문서** https://arcade.makecode.com/reference/images/create

---

## 14. 타일맵 (Tilemap) · 타일맵 · LEVEL 03

**뜻** 작은 네모 그림(타일)을 바둑판처럼 이어 붙여 만든 큰 게임 지도. 화면보다 넓게 만들 수 있다.

**게임에서는** 20×15 칸 던전, 40×8 칸 점프 맵.

**블록**
```text
▪ 타일 맵 설정 [갤러리:dungeon.floorLight0] 타일맵   〔장면〕
```

**코드**
```typescript
tiles.setCurrentTilemap(tiles.createTilemap(hex`04000300010101010100000101010101`, img`
    2 2 2 2
    2 . . 2
    2 2 2 2
    `, [sprites.dungeon.floorLight0, sprites.builtin.brick], TileScale.Sixteen))
```

**실행 결과** 벽돌로 둘러싸인 작은 방이 그려진다. (실제 수업에서는 타일맵 편집기에 그린다.)

**공식 문서** https://arcade.makecode.com/reference/tiles/set-current-tilemap

---

## 15. 벽 타일 (Wall) · 타일맵 · LEVEL 03

**뜻** 스프라이트가 통과할 수 없도록 "벽"으로 지정한 타일. 그림과 벽은 따로 칠한다.

**게임에서는** 던전의 벽돌 칸. 잠긴 문을 열면 그 칸의 벽을 끈다.

**블록**
```text
▪ 타일맵 열 (9) 행 (3) 에 벽 설정 [끄기▾]   〔장면〕
```

**코드**
```typescript
tiles.setCurrentTilemap(tiles.createTilemap(hex`04000300010101010100000101010101`, img`
    2 2 2 2
    2 . . 2
    2 2 2 2
    `, [sprites.dungeon.floorLight0, sprites.builtin.brick], TileScale.Sixteen))
tiles.setWallAt(tiles.getTileLocation(3, 1), false)
```

**실행 결과** 오른쪽 벽 한 칸이 통과 가능해진다.

**공식 문서** https://arcade.makecode.com/reference/tiles/set-wall-at

---

## 16. 충돌 판정 (Overlap) · 게임 시스템 · LEVEL 02

**뜻** 두 스프라이트(또는 스프라이트와 타일)가 서로 겹쳤는지 확인하는 것. 겹치면 "닿았을 때" 이벤트가 실행된다.

**게임에서는** 플레이어가 열쇠에 닿으면 줍기, 레이저가 적에 닿으면 격추.

**블록**
```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Food▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ otherSprite 삭제   〔스프라이트〕
```

**코드**
```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
})
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(hero)
let apple = sprites.create(sprites.food.smallApple, SpriteKind.Food)
apple.setPosition(130, 60)
```

**실행 결과** 모험가가 사과에 닿으면 사과가 사라진다.

**공식 문서** https://arcade.makecode.com/reference/sprites/on-overlap

---

## 17. 이동 속도 (Velocity) · 물리·이동 · LEVEL 05

**뜻** 1초에 몇 픽셀 움직이는지. vx는 좌우(+는 오른쪽), vy는 상하(+는 아래쪽) 속도다.

**게임에서는** 소행성은 vy 50으로 아래로 떨어지고, 레이저는 vy -150으로 위로 날아간다.

**블록**
```text
▪ enemy 속도 설정 vx (0) vy (50)   〔스프라이트〕
```

**코드**
```typescript
let enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
enemy.setPosition(80, 0)
enemy.setVelocity(0, 50)
```

**실행 결과** 소행성이 위에서 아래로 천천히 내려온다.

**공식 문서** https://arcade.makecode.com/reference/sprites/sprite/set-velocity

---

## 18. 가속도 (Acceleration) · 물리·이동 · LEVEL 07

**뜻** 속도가 점점 변하는 정도. ax/ay 값만큼 매초 속도가 더해진다. 부드럽게 출발하거나 미끄러지는 느낌을 만든다.

**게임에서는** 레이싱 게임에서 서서히 빨라지는 자동차.

**블록**
```text
▪ car [ax (가속도 x)▾] 를 (30) 로 설정   〔스프라이트〕
```

**코드**
```typescript
let car = sprites.create(sprites.vehicle.carRedRight, SpriteKind.Player)
car.setPosition(10, 60)
car.ax = 30
```

**실행 결과** 자동차가 처음엔 천천히, 점점 빠르게 오른쪽으로 달린다.

**공식 문서** https://arcade.makecode.com/reference/sprites/sprite/ax

---

## 19. 중력 (Gravity) · 물리·이동 · LEVEL 07

**뜻** 아래쪽으로 계속 끌어당기는 가속도(ay). 점프 게임에서 캐릭터가 떨어지게 만든다.

**게임에서는** PLATFORM ADVENTURE: hero.ay = 400, 점프할 때 vy = -170.

**블록**
```text
▪ hero [ay (가속도 y)▾] 를 (400) 로 설정   〔스프라이트〕
```

**코드**
```typescript
let hero = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
hero.ay = 400
hero.setStayInScreen(true)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    hero.vy = -170
})
```

**실행 결과** 모험가가 바닥까지 떨어지고, A를 누르면 뛰어올랐다가 다시 떨어진다.

**공식 문서** https://arcade.makecode.com/reference/sprites/sprite/ay

---

## 20. 발사체 (Projectile) · 스프라이트 · LEVEL 05

**뜻** 어떤 스프라이트에서 출발해 정해진 속도로 날아가는 스프라이트. 화면 밖으로 나가면 자동으로 사라진다.

**게임에서는** 우주선의 레이저, 보스의 불덩이.

**블록**
```text
▪ laser 에 발사체 [그림:laser] 를 ship 에서 속도 vx (0) vy (-150) 저장   〔스프라이트〕
```

**코드**
```typescript
let ship = sprites.create(sprites.space.spaceRedShip, SpriteKind.Player)
ship.setPosition(80, 100)
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    let laser = sprites.createProjectileFromSprite(sprites.projectile.star1, ship, 0, -150)
})
```

**실행 결과** A 버튼을 누르면 별 모양 발사체가 위로 날아간다.

**공식 문서** https://arcade.makecode.com/reference/sprites/create-projectile-from-sprite

---

## 21. 카메라 추적 (Camera Follow) · 타일맵 · LEVEL 03

**뜻** 맵이 화면보다 클 때 카메라(보이는 부분)가 플레이어를 따라 움직이게 하는 것.

**게임에서는** 20×15 던전(320×240 픽셀)은 화면(160×120)보다 4배 크다. 모험가가 늘 화면 가운데 보인다.

**블록**
```text
▪ 카메라 스프라이트 따라다니기 mySprite   〔장면〕
```

**코드**
```typescript
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
```

**실행 결과** (타일맵이 있을 때) 움직이면 화면이 함께 따라간다.

**공식 문서** https://arcade.makecode.com/reference/scene/camera-follow-sprite

---

## 22. 점수 (Score) · 게임 시스템 · LEVEL 02

**뜻** 게임 속 성과를 나타내는 수. 정보 카테고리의 점수 블록을 쓰면 오른쪽 위에 자동으로 표시되고 최고 점수도 기록된다.

**게임에서는** 열쇠 100점, 적 격추 1점.

**블록**
```text
▪ 점수 변화 값 (1)   〔정보〕
```

**코드**
```typescript
info.setScore(0)
info.changeScoreBy(1)
```

**실행 결과** 오른쪽 위 점수판에 1이 표시된다.

**공식 문서** https://arcade.makecode.com/reference/info/change-score-by

---

## 23. 체력 (Life) · 게임 시스템 · LEVEL 06

**뜻** 플레이어가 몇 번 더 버틸 수 있는지. 생명 블록을 쓰면 하트로 표시되고 0이 되면 "생명치가 0일 때" 이벤트가 실행된다(없으면 게임 오버).

**게임에서는** 해골·소행성에 닿으면 생명 -1.

**블록**
```text
▪ 생명치 정하기 (3)   〔정보〕
▪ 생명치 변화 값 (-1)   〔정보〕
```

**코드**
```typescript
info.setLife(3)
info.changeLifeBy(-1)
```

**실행 결과** 왼쪽 위에 하트 2개가 남는다.

**공식 문서** https://arcade.makecode.com/reference/info/change-life-by

---

## 24. 카운트다운 (Countdown) · 게임 시스템 · LEVEL 02

**뜻** 정해진 시간부터 0까지 줄어드는 타이머. 0이 되면 "카운트다운 종료 시" 이벤트가 실행된다(없으면 게임 오버).

**게임에서는** MONSTER SNACK HUNT 30초, 던전 120초.

**블록**
```text
▪ 카운트다운 시작 (30) (s)   〔정보〕
■ 카운트다운 종료 시   〔정보〕
    ▪ 게임 오버 [승리▾]   〔게임〕
```

**코드**
```typescript
info.startCountdown(30)
info.onCountdownEnd(function () {
    game.gameOver(true)
})
```

**실행 결과** 30초가 지나면 YOU WIN! 화면.

**공식 문서** https://arcade.makecode.com/reference/info/start-countdown

---

## 25. 스프라이트 자동 생성 (Spawning) · 게임 시스템 · LEVEL 05

**뜻** 일정 시간마다 새 스프라이트를 만들어 내는 것. "게임 업데이트하기 시간 ms" 이벤트 안에서 스프라이트를 만든다.

**게임에서는** 1초마다 소행성 생성.

**블록**
```text
■ 게임 업데이트하기 시간 [1000▾] ms   〔게임〕
    ▪ enemy 에 스프라이트 [갤러리:space.spaceSmallAsteroid0] 종류 [Enemy▾] 저장   〔변수〕
    ▪ enemy 속도 설정 vx (0) vy (50)   〔스프라이트〕
```

**코드**
```typescript
game.onUpdateInterval(1000, function () {
    let enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 50)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
```

**실행 결과** 1초마다 소행성이 하나씩 위에서 떨어진다.

**공식 문서** https://arcade.makecode.com/reference/game/on-update-interval

---

## 26. 스프라이트 제거 (Destroy) · 스프라이트 · LEVEL 02

**뜻** 스프라이트를 게임에서 없애는 것. 먹은 아이템, 맞힌 적을 지우지 않으면 충돌이 계속 일어나거나 게임이 느려진다.

**게임에서는** 열쇠 줍기, 적 격추. 화면 밖으로 나간 적은 "자동 삭제"로 정리.

**블록**
```text
▪ otherSprite 삭제   〔스프라이트〕
▪ enemy 의 [자동 삭제▾] 를 [켜기▾]   〔스프라이트〕
```

**코드**
```typescript
let enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
enemy.setFlag(SpriteFlag.AutoDestroy, true)
enemy.setVelocity(0, 80)
let apple = sprites.create(sprites.food.smallApple, SpriteKind.Food)
sprites.destroy(apple, effects.fire, 500)
```

**실행 결과** 사과는 불꽃 효과와 함께 사라지고, 소행성은 화면 아래로 나가면 저절로 지워진다.

**공식 문서** https://arcade.makecode.com/reference/sprites/sprite/destroy

---

## 27. 게임 상태 (Game State) · 게임 시스템 · LEVEL 06

**뜻** 지금 게임이 어떤 상황인지 기억하는 값들. 점수, 생명, 남은 시간, 보스 모드인지, 열쇠를 가졌는지 등.

**게임에서는** bossMode(참/거짓)가 참이면 일반 적을 만들지 않는다.

**블록**
```text
■ 게임 업데이트하기 시간 [1000▾] ms   〔게임〕
    ▪ 만약 아님 bossMode 이면   〔논리〕
        ▪ … 적 생성 …   〔스프라이트〕
```

**코드**
```typescript
let bossMode = false
game.onUpdateInterval(1000, function () {
    if (!(bossMode)) {
        let enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
        enemy.setVelocity(0, 50)
        enemy.setFlag(SpriteFlag.AutoDestroy, true)
    }
})
info.onScore(5, function () {
    bossMode = true
})
```

**실행 결과** 점수가 5가 되면 bossMode가 참이 되어 소행성이 더 나오지 않는다.

**공식 문서** https://arcade.makecode.com/reference/info/on-score

---

## 28. 게임 종료 조건 (Win / Lose) · 게임 시스템 · LEVEL 04

**뜻** 게임이 언제 이기고 언제 지는지 정한 규칙. "게임 오버" 블록에서 승리/패배를 고른다.

**게임에서는** 승리: 열쇠 3개 + 탈출구, 20점 달성. 패배: 생명 0, 시간 0.

**블록**
```text
■ 생명치가 0일 때   〔정보〕
    ▪ 게임 오버 [패배▾]   〔게임〕
```

**코드**
```typescript
info.setLife(1)
info.onLifeZero(function () {
    game.gameOver(false)
})
info.changeLifeBy(-1)
```

**실행 결과** 생명이 0이 되어 GAME OVER(패배) 화면.

**공식 문서** https://arcade.makecode.com/reference/game/game-over

---

## 29. 디버깅 (Debugging) · 디버깅 · LEVEL 09

**뜻** 프로그램의 오류(버그)를 찾아 고치는 일. ① 예상과 실제가 어떻게 다른지 말하기 → ② 의심 블록 찾기 → ③ 하나만 고치고 다시 실행.

**게임에서는** "말하기" 블록으로 변수 값을 화면에 띄워 확인하거나, 시뮬레이터의 느린 실행(벌레 버튼)으로 순서를 본다.

**블록**
```text
▪ mySprite 가 keyCount 라고 말한다   〔스프라이트〕
```

**코드**
```typescript
let keyCount = 2
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
mySprite.sayText("keys:" + keyCount)
```

**실행 결과** "keys:2"라고 말해 변수 값을 눈으로 확인할 수 있다.

**공식 문서** https://arcade.makecode.com/reference/sprites/sprite/say

---

## 30. 게임 밸런스 (Game Balance) · 디버깅 · LEVEL 06

**뜻** 게임이 너무 쉽지도 어렵지도 않게 숫자(속도, 체력, 등장 주기, 목표 점수)를 맞추는 일. 직접 해 보고 친구에게 시켜 보며 조절한다.

**게임에서는** 적 등장 주기 1000 → 600ms로 줄이면 어려워지고, 체력 3 → 5로 늘리면 쉬워진다.

**블록**
```text
■ 게임 업데이트하기 시간 [600▾] ms   〔게임〕
    ▪ … 적 생성 …   〔스프라이트〕
▪ 생명치 정하기 (5)   〔정보〕
```

**코드**
```typescript
info.setLife(5)
game.onUpdateInterval(600, function () {
    let enemy = sprites.create(sprites.space.spaceSmallAsteroid0, SpriteKind.Enemy)
    enemy.setPosition(randint(10, 150), 0)
    enemy.setVelocity(0, 70)
    enemy.setFlag(SpriteFlag.AutoDestroy, true)
})
```

**실행 결과** 적이 더 자주, 더 빠르게 나오지만 생명이 5개라 오래 버틸 수 있다.

**공식 문서** https://arcade.makecode.com/educators
