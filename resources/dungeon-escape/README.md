# DUNGEON ESCAPE — 미로 탈출 어드벤처

저주받은 던전에 갇힌 모험가! 흩어진 황금 열쇠 3개를 모두 찾아 탈출 계단으로 가야 한다. 해골 몬스터를 조심하라.

## 게임 규칙
- 방향키로 모험가 이동
- 황금 열쇠 1개 = 100점, 열쇠 수(keyCount) +1
- 열쇠 3개를 모은 뒤 탈출 계단에 닿으면 승리
- 열쇠가 부족하면 "Find 3 keys!" 말하기
- 해골에 닿으면 하트 -1 (1초 무적), 하트 0 또는 120초 초과 시 패배

## 오브젝트 및 변수 목록

| 이름 | 종류 | 역할 | 비고 |
|---|---|---|---|
| mySprite | 스프라이트 (Player) | 모험가. 방향키로 움직이고 카메라가 따라간다 | 갤러리 castle.heroWalkFront1 |
| key | 스프라이트 (Food) | 황금 열쇠. 이끼 바닥 타일 위치마다 1개씩 생성 | 직접 그린 열쇠 이미지 |
| monster | 스프라이트 (Enemy) | 해골. 어두운 바닥 타일에서 나와 모험가를 추적(속도 30) | 갤러리 castle.skellyFront |
| keyCount | 변수 (수) | 지금까지 모은 열쇠 수. 처음 0 | 탈출 조건에 사용 |
| 점수 | 정보 블록 | 열쇠 1개당 100점 | 오른쪽 위 표시 |
| 생명 | 정보 블록 | 하트 3개 | 왼쪽 위 표시 |
| 카운트다운 | 정보 블록 | 120초 제한 시간 | 0초가 되면 패배 |

## 타일맵 설계도 (20×15)

```text
    ####################
    #S.....#.......#..K#
    #.####.#.#####.#.#.#
    #.#....#.#...#.....#
    #.#.####.#.#.#####.#
    #.......##.#.....#.#
    ###.#.###..#####.#.#
    #...#K...M.#...#...#
    #.#####.####.#.###.#
    #.....#......#...#.#
    #####.#######.#.##.#
    #K..#.........#....#
    #.#.#####.#.###.##.#
    #.#.......#.....#.E#
    ####################
```

| 기호 | 갤러리 타일 | 의미 |
|---|---|---|
| `#` | builtin.brick | 벽 (벽 설정 ON) |
| `.` | dungeon.floorDark0 | 바닥 |
| `S` | dungeon.stairNorth | 출발점 |
| `K` | dungeon.floorLightMoss | 열쇠 자리 |
| `M` | dungeon.floorDark2 | 몬스터 출발점 |
| `E` | dungeon.stairLarge | 탈출 계단 |

**경로 검증(BFS)**: 출발점(S)에서 바닥 138칸 전부 도달 가능 — 열쇠 3곳 (18,1) (5,7) (1,11), 몬스터 (9,7), 탈출 (18,13). 스테이지 2 지도(12×11)도 55칸 전부 도달 가능.

## 제공 파일

| 파일 | 내용 |
|---|---|
| DungeonEscape_START.ts | 시작 프로젝트 |
| DungeonEscape_MID.ts | 중간 단계 프로젝트 |
| DungeonEscape_FINAL.ts | 최종 완성 프로젝트 |
| DungeonEscape_ADVANCED.ts | 심화 과제 정답 모음 |
| steps/ | 단계별 누적 소스 (각 단계 블록과 동일) |

## 단계별 블록 조립 (학생용 설명서)

### STEP 1. 캐릭터 스프라이트 생성

1. [스프라이트] 열기 → mySprite 에 스프라이트 ▢ 종류 Player 저장 블록 → 시작하면 안
2. 이미지 칸 블록  (갤러리 → 모험가(빨간 모자) 선택)

```text
■ 시작하면   〔반복〕
    ▪ mySprite 에 스프라이트 [갤러리:castle.heroWalkFront1] 종류 [Player▾] 저장   〔변수〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/steps/DE_step01_player.ts)</summary>

```typescript
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
```

</details>

### STEP 2. 방향키 이동

1. [컨트롤러] 열기 → mySprite 를 버튼으로 이동 블록 → mySprite 블록 아래

```text
■ 시작하면   〔반복〕
    ▪ mySprite 에 스프라이트 [갤러리:castle.heroWalkFront1] 종류 [Player▾] 저장   〔변수〕
    ▪ mySprite 를 버튼으로 이동,   〔컨트롤러〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/steps/DE_step02_move.ts)</summary>

```typescript
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
```

</details>

### STEP 3. 타일맵 제작

1. [장면] 열기 → 타일 맵 설정 블록 → 시작하면 맨 위
2. 회색 타일맵 칸 클릭 블록  (크기 20×15로 바꾸고, 설계도를 보며 바닥·출발점·열쇠 자리·몬스터 자리·탈출 계단 타일 칠하기)

```text
■ 시작하면   〔반복〕
    ▪ 타일 맵 설정 [갤러리:dungeon.floorDark0] 20×15 타일맵   〔장면〕  ← NEW
    ▪ mySprite 에 스프라이트 [갤러리:castle.heroWalkFront1] 종류 [Player▾] 저장   〔변수〕
    ▪ mySprite 를 버튼으로 이동,   〔컨트롤러〕
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/steps/DE_step03_tilemap.ts)</summary>

```typescript
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
    . . . . . . . . . . . . . . . . . . . .
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
```

</details>

### STEP 4. 벽과 통로 설정

1. 타일맵 편집기 왼쪽 도구의 "벽" 그리기 블록  (벽돌 타일 위를 모두 벽으로 칠한다 (빨간 테두리 = 벽))
2. 벽은 통과할 수 없다. 통로가 끊기지 않았는지 꼭 확인!

```text
■ 시작하면   〔반복〕
    ▪ 타일 맵 설정 [갤러리:builtin.brick] 벽 칠한 타일맵   〔장면〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/steps/DE_step04_walls.ts)</summary>

```typescript
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . . 2 . . . . . . . 2 . . . 2
    2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
    2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
    2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
    2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
    2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
    2 . . . 2 . . . . . . 2 . . . 2 . . . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
    2 . . . . . 2 . . . . . . 2 . . . 2 . 2
    2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
    2 . . . 2 . . . . . . . . . 2 . . . . 2
    2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
    2 . 2 . . . . . . . 2 . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
```

</details>

### STEP 5. 시작점 배치 + 카메라

1. [장면] 열기 → mySprite 를 랜덤으로 ▢ 위에 배치 블록 → 버튼으로 이동 아래  (타일 칸: 출발점 계단)
2. [장면] 열기 → 카메라 스프라이트 따라다니기 블록 → 그 아래

```text
■ 시작하면   〔반복〕
    ▪ mySprite 를 버튼으로 이동,   〔컨트롤러〕
    ▪ mySprite 를 랜덤으로 [갤러리:dungeon.stairNorth] 위에 배치   〔장면〕  ← NEW
    ▪ 카메라 스프라이트 따라다니기 mySprite   〔장면〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/steps/DE_step05_start_camera.ts)</summary>

```typescript
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . . 2 . . . . . . . 2 . . . 2
    2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
    2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
    2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
    2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
    2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
    2 . . . 2 . . . . . . 2 . . . 2 . . . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
    2 . . . . . 2 . . . . . . 2 . . . 2 . 2
    2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
    2 . . . 2 . . . . . . . . . 2 . . . . 2
    2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
    2 . 2 . . . . . . . 2 . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(mySprite)
```

</details>

### STEP 6. 열쇠 생성 및 배치

1. [변수] 열기 → 변수 만들기… → keyCount 블록 → "keyCount 에 0 저장"을 시작하면 안에
2. [반복] 열기 → 리스트 의 각 값 에 대해 실행 블록 → 그 아래
3. [장면] 열기 → 모든 ▢ 위치 배열 블록 → "리스트" 칸에 끼우기  (타일: 이끼 바닥(열쇠 자리))
4. [스프라이트] 열기 → 스프라이트 저장 블록 → 반복 안  (변수 key, 종류 Food, 열쇠 그리기)
5. [장면] 열기 → mySprite 을 타일맵 열 행 위에 배치 블록 → 그 아래  (key 를 value 위에 (value를 끌어다 넣기))

```text
■ 시작하면   〔반복〕
    ▪ 카메라 스프라이트 따라다니기 mySprite   〔장면〕
    ▪ keyCount 에 (0) 저장   〔변수〕  ← NEW
    ▪ 모든 [갤러리:dungeon.floorLightMoss] 위치 배열 의 각 value 에 대해 실행   〔반복〕  ← NEW
        ▪ key 에 스프라이트 [그림:key] 종류 [Food▾] 저장   〔변수〕  ← NEW
        ▪ key 을 value 위에 배치   〔장면〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/steps/DE_step06_keys.ts)</summary>

```typescript
let key: Sprite = null
let keyCount = 0
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . . 2 . . . . . . . 2 . . . 2
    2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
    2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
    2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
    2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
    2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
    2 . . . 2 . . . . . . 2 . . . 2 . . . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
    2 . . . . . 2 . . . . . . 2 . . . 2 . 2
    2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
    2 . . . 2 . . . . . . . . . 2 . . . . 2
    2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
    2 . 2 . . . . . . . 2 . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(mySprite)
keyCount = 0
for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
    key = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . 5 5 5 5 . . . . . . . . . .
        . 5 5 5 5 5 5 . . . . . . . . .
        5 5 . 4 4 . 5 5 . . . . . . . .
        5 5 4 4 4 4 5 5 5 5 5 5 5 5 5 5
        5 5 4 4 4 4 5 5 4 4 4 4 4 4 4 5
        5 5 . 4 4 . 5 5 5 5 5 . 5 . 5 5
        . 5 5 5 5 5 5 . . . . 5 . 5 . .
        . . 5 5 5 5 . . . . . 5 5 5 . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
    tiles.placeOnTile(key, value)
}
```

</details>

### STEP 7. 충돌 이벤트 및 점수

1. [스프라이트] 열기 → …와 닿았을 때 블록 → 빈 곳  (Player / Food)
2. [스프라이트] 열기 → 삭제 블록 → 안  (otherSprite)
3. [변수] 열기 → keyCount 값 1 증가 블록 → 그 아래
4. [정보] 열기 → 점수 변화 값 블록 → 그 아래  (100)

```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Food▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ otherSprite 삭제   〔스프라이트〕  ← NEW
    ▪ keyCount 값 (1) 증가   〔변수〕  ← NEW
    ▪ 점수 변화 값 (100)   〔정보〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/steps/DE_step07_collect.ts)</summary>

```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
})
let key: Sprite = null
let keyCount = 0
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . . 2 . . . . . . . 2 . . . 2
    2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
    2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
    2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
    2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
    2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
    2 . . . 2 . . . . . . 2 . . . 2 . . . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
    2 . . . . . 2 . . . . . . 2 . . . 2 . 2
    2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
    2 . . . 2 . . . . . . . . . 2 . . . . 2
    2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
    2 . 2 . . . . . . . 2 . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(mySprite)
keyCount = 0
for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
    key = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . 5 5 5 5 . . . . . . . . . .
        . 5 5 5 5 5 5 . . . . . . . . .
        5 5 . 4 4 . 5 5 . . . . . . . .
        5 5 4 4 4 4 5 5 5 5 5 5 5 5 5 5
        5 5 4 4 4 4 5 5 4 4 4 4 4 4 4 5
        5 5 . 4 4 . 5 5 5 5 5 . 5 . 5 5
        . 5 5 5 5 5 5 . . . . 5 . 5 . .
        . . 5 5 5 5 . . . . . 5 5 5 . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
    tiles.placeOnTile(key, value)
}
```

</details>

### STEP 8. 탈출구 활성화 조건

1. [장면] 열기 → …가 다음 위치의 타일과 겹칠 때 블록 → 빈 곳  (타일: 탈출 계단)
2. [논리] 열기 → 만약 참 이면 아니면 블록 → 안
3. [논리] 열기 → 0 = 0 블록 → 조건 칸  (keyCount ≥ 3)
4. [게임] 열기 → 게임 오버 승리 블록 → "이면" 칸
5. [스프라이트] 열기 → …라고 말한다 블록 → "아니면" 칸  ("Find 3 keys!" 500 ms)

```text
■ 유형 [Player▾] 스프라이트 가 다음 위치의 타일과 겹칠 때 [갤러리:dungeon.stairLarge] location   〔장면〕
    ▪ 만약 keyCount [≥▾] (3) 이면   〔논리〕  ← NEW
        ▪ 게임 오버 [승리▾]   〔게임〕  ← NEW
      아니면
        ▪ mySprite 가 "Find 3 keys!" 라고 말한다 (500)   〔스프라이트〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/steps/DE_step08_exit.ts)</summary>

```typescript
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    if (keyCount >= 3) {
        game.gameOver(true)
    } else {
        mySprite.sayText("Find 3 keys!", 500, false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
})
let key: Sprite = null
let keyCount = 0
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . . 2 . . . . . . . 2 . . . 2
    2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
    2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
    2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
    2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
    2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
    2 . . . 2 . . . . . . 2 . . . 2 . . . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
    2 . . . . . 2 . . . . . . 2 . . . 2 . 2
    2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
    2 . . . 2 . . . . . . . . . 2 . . . . 2
    2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
    2 . 2 . . . . . . . 2 . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(mySprite)
keyCount = 0
for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
    key = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . 5 5 5 5 . . . . . . . . . .
        . 5 5 5 5 5 5 . . . . . . . . .
        5 5 . 4 4 . 5 5 . . . . . . . .
        5 5 4 4 4 4 5 5 5 5 5 5 5 5 5 5
        5 5 4 4 4 4 5 5 4 4 4 4 4 4 4 5
        5 5 . 4 4 . 5 5 5 5 5 . 5 . 5 5
        . 5 5 5 5 5 5 . . . . 5 . 5 . .
        . . 5 5 5 5 . . . . . 5 5 5 . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
    tiles.placeOnTile(key, value)
}
```

</details>

### STEP 9. 성공 및 실패 처리

1. [정보] 열기 → 생명치 정하기 3 블록 → 시작하면 맨 아래
2. [스프라이트] 열기 → 스프라이트 저장 (monster, Enemy, 해골) 블록 → 그 아래
3. [장면] 열기 → 랜덤으로 위에 배치 블록  (monster, 어두운 바닥)
4. [스프라이트] 열기 → 추적 블록  (monster 가 mySprite 를, 속도 30)
5. [정보] 열기 → 카운트다운 시작 블록  (120)
6. [스프라이트] 열기 → Player / Enemy 닿았을 때 블록 → 빈 곳
7. [정보] 열기 → 생명치 변화 값 -1 블록 → 안
8. [반복] 열기 → 일시 중지 1000 ms 블록 → 맨 아래 (무적 시간)

```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 생명치 변화 값 (-1)   〔정보〕  ← NEW
    ▪ 카메라 흔들기 픽셀 (4) 시간 [300▾] ms   〔장면〕  ← NEW
    ▪ 일시 중지 [1000▾] ms   〔반복〕  ← NEW
■ 시작하면   〔반복〕
    ▪ … 열쇠 반복 …   〔반복〕
    ▪ 생명치 정하기 (3)   〔정보〕  ← NEW
    ▪ monster 에 스프라이트 [갤러리:castle.skellyFront] 종류 [Enemy▾] 저장   〔변수〕  ← NEW
    ▪ monster 를 랜덤으로 [갤러리:dungeon.floorDark2] 위에 배치   〔장면〕  ← NEW
    ▪ monster 가 mySprite 를 추적 속도 (30)   〔스프라이트〕  ← NEW
    ▪ 카운트다운 시작 (120) (s)   〔정보〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/steps/DE_step09_win_lose.ts)</summary>

```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    pause(1000)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    if (keyCount >= 3) {
        game.gameOver(true)
    } else {
        mySprite.sayText("Find 3 keys!", 500, false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
})
let monster: Sprite = null
let key: Sprite = null
let keyCount = 0
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . . 2 . . . . . . . 2 . . . 2
    2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
    2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
    2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
    2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
    2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
    2 . . . 2 . . . . . . 2 . . . 2 . . . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
    2 . . . . . 2 . . . . . . 2 . . . 2 . 2
    2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
    2 . . . 2 . . . . . . . . . 2 . . . . 2
    2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
    2 . 2 . . . . . . . 2 . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(mySprite)
keyCount = 0
for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
    key = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . 5 5 5 5 . . . . . . . . . .
        . 5 5 5 5 5 5 . . . . . . . . .
        5 5 . 4 4 . 5 5 . . . . . . . .
        5 5 4 4 4 4 5 5 5 5 5 5 5 5 5 5
        5 5 4 4 4 4 5 5 4 4 4 4 4 4 4 5
        5 5 . 4 4 . 5 5 5 5 5 . 5 . 5 5
        . 5 5 5 5 5 5 . . . . 5 . 5 . .
        . . 5 5 5 5 . . . . . 5 5 5 . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
    tiles.placeOnTile(key, value)
}
info.setLife(3)
monster = sprites.create(sprites.castle.skellyFront, SpriteKind.Enemy)
tiles.placeOnRandomTile(monster, sprites.dungeon.floorDark2)
monster.follow(mySprite, 30)
info.startCountdown(120)
```

</details>

### STEP 10. 자유 심화 기능 추가

1. 아래 심화 과제 중 1개 이상을 골라 직접 추가하기
2. 추가한 기능과 바꾼 규칙을 클래스룸 과제에 적기

```text
■ 유형 [Player▾] 스프라이트 가 다음 위치의 타일과 겹칠 때 [갤러리:dungeon.chestClosed] location   〔장면〕
    ▪ [갤러리:dungeon.chestOpen] 을 location 로 설정하기   〔장면〕  ← NEW
    ▪ 점수 변화 값 (500)   〔정보〕  ← NEW
```

<details><summary>이 단계까지의 전체 코드 (dungeon-escape/DungeonEscape_ADVANCED.ts)</summary>

```typescript
// DUNGEON ESCAPE — ADVANCED PACK (심화 과제 정답 모음)
// [A1] 보물 상자  [A2] 순간이동 포털  [A3] 무적 시간(깜빡임)
// [A4] 몬스터 여러 마리  [A5] 열쇠 = 시간 보너스  [A6] 다음 스테이지  [A7] 열쇠 개수 말하기
function startStage () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    keyCount = 0
    if (stage == 1) {
        tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
        2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
        2 . . . . . . 2 . . . . . . . 2 . . . 2
        2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
        2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
        2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
        2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
        2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
        2 . . . 2 . . . . . . 2 . . . 2 . . . 2
        2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
        2 . . . . . 2 . . . . . . 2 . . . 2 . 2
        2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
        2 . . . 2 . . . . . . . . . 2 . . . . 2
        2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
        2 . 2 . . . . . . . 2 . . . . . 2 . . 2
        2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    `, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
    } else {
        tiles.setCurrentTilemap(tiles.createTilemap(hex`0c000b00010101010101010101010101010200000001000000000701010001010001000100000001010001030001000106010001010001010101000101010001010000000000000000000001010101010101000101010101010800000301000100000401010001010000050000010001010300010101010100000001010101010101010101010101`, img`
        2 2 2 2 2 2 2 2 2 2 2 2
        2 . . . . 2 . . . . . 2
        2 . 2 2 . 2 . 2 . . . 2
        2 . 2 . . 2 . 2 . 2 . 2
        2 . 2 2 2 2 . 2 2 2 . 2
        2 . . . . . . . . . . 2
        2 2 2 2 2 2 . 2 2 2 2 2
        2 . . . . 2 . 2 . . . 2
        2 . 2 2 . . . . . 2 . 2
        2 . . 2 2 2 2 2 . . . 2
        2 2 2 2 2 2 2 2 2 2 2 2
    `, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2, sprites.dungeon.chestClosed, sprites.dungeon.collectibleBlueCrystal, sprites.dungeon.collectibleRedCrystal, sprites.dungeon.chestOpen], TileScale.Sixteen))
    }
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
    for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
        key = sprites.create(img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . 5 5 5 5 . . . . . . . . . .
            . 5 5 5 5 5 5 . . . . . . . . .
            5 5 . 4 4 . 5 5 . . . . . . . .
            5 5 4 4 4 4 5 5 5 5 5 5 5 5 5 5
            5 5 4 4 4 4 5 5 4 4 4 4 4 4 4 5
            5 5 . 4 4 . 5 5 5 5 5 . 5 . 5 5
            . 5 5 5 5 5 5 . . . . 5 . 5 . .
            . . 5 5 5 5 . . . . . 5 5 5 . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `, SpriteKind.Food)
        tiles.placeOnTile(key, value)
    }
    // [A4] 몬스터 칸마다 몬스터 소환 (스테이지 2는 출발 칸 반대편)
    for (let value2 of tiles.getTilesByType(sprites.dungeon.floorDark2)) {
        monster = sprites.create(sprites.castle.skellyFront, SpriteKind.Enemy)
        tiles.placeOnTile(monster, value2)
        monster.follow(mySprite, 25 + stage * 10)
    }
}
// [A1] 보물 상자: 닫힌 상자를 열린 상자로 바꾸고 500점
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.chestOpen)
    info.changeScoreBy(500)
    music.baDing.play()
})
// [A2] 파란 크리스탈 포털 → 빨간 크리스탈 위치로 순간이동
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleBlueCrystal, function (sprite, location) {
    tiles.placeOnRandomTile(sprite, sprites.dungeon.collectibleRedCrystal)
    sprite.startEffect(effects.halo, 500)
})
// [A6] 탈출구: 스테이지 1이면 다음 스테이지로, 스테이지 2면 승리
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    if (keyCount >= 3) {
        if (stage == 1) {
            stage = 2
            game.splash("STAGE 2")
            startStage()
        } else {
            game.gameOver(true)
        }
    } else {
        mySprite.sayText("Find 3 keys!", 500, false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
    // [A5] 열쇠를 찾으면 시간 +10초
    info.changeCountdownBy(10)
    // [A7] 지금까지 모은 열쇠 개수 말하기
    mySprite.sayText(keyCount, 1000, false)
})
// [A3] 무적 시간: 1초 동안 깜빡이며 다시 맞지 않음
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    sprite.startEffect(effects.blizzard, 1000)
    pause(1000)
})
let monster: Sprite = null
let key: Sprite = null
let keyCount = 0
let stage = 1
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
info.setLife(3)
info.startCountdown(120)
startStage()
```

</details>

## 블록코딩 전체 구조 (FINAL)

```text
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Enemy▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ 생명치 변화 값 (-1)   〔정보〕
    ▪ 카메라 흔들기 픽셀 (4) 시간 [300▾] ms   〔장면〕
    ▪ 일시 중지 [1000▾] ms   〔반복〕
■ 유형 [Player▾] 스프라이트 가 다음 위치의 타일과 겹칠 때 [갤러리:dungeon.stairLarge] location   〔장면〕
    ▪ 만약 keyCount [≥▾] (3) 이면   〔논리〕
        ▪ 게임 오버 [승리▾]   〔게임〕
      아니면
        ▪ mySprite 가 "Find 3 keys!" 라고 말한다 (500)   〔스프라이트〕
■ 스프라이트 종류 [Player▾] 스프라이트 가 스프라이트 종류 [Food▾] otherSprite 와 닿았을 때   〔스프라이트〕
    ▪ otherSprite 삭제   〔스프라이트〕
    ▪ keyCount 값 (1) 증가   〔변수〕
    ▪ 점수 변화 값 (100)   〔정보〕
■ 시작하면   〔반복〕
    ▪ 타일 맵 설정 [갤러리:dungeon.floorDark0] 20×15 던전   〔장면〕
    ▪ mySprite 에 스프라이트 [갤러리:castle.heroWalkFront1] 종류 [Player▾] 저장   〔변수〕
    ▪ mySprite 를 버튼으로 이동,   〔컨트롤러〕
    ▪ mySprite 를 랜덤으로 [갤러리:dungeon.stairNorth] 위에 배치   〔장면〕
    ▪ 카메라 스프라이트 따라다니기 mySprite   〔장면〕
    ▪ keyCount 에 (0) 저장   〔변수〕
    ▪ 모든 [갤러리:dungeon.floorLightMoss] 위치 배열 의 각 value 에 대해 실행   〔반복〕
        ▪ key 에 스프라이트 [그림:key] 종류 [Food▾] 저장   〔변수〕
        ▪ key 을 value 위에 배치   〔장면〕
    ▪ 생명치 정하기 (3)   〔정보〕
    ▪ monster 에 스프라이트 [갤러리:castle.skellyFront] 종류 [Enemy▾] 저장   〔변수〕
    ▪ monster 를 랜덤으로 [갤러리:dungeon.floorDark2] 위에 배치   〔장면〕
    ▪ monster 가 mySprite 를 추적 속도 (30)   〔스프라이트〕
    ▪ 카운트다운 시작 (120) (s)   〔정보〕
```

## 완성 게임 전체 소스 (교사 확인용)

```typescript
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    pause(1000)
})
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    if (keyCount >= 3) {
        game.gameOver(true)
    } else {
        mySprite.sayText("Find 3 keys!", 500, false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
})
let monster: Sprite = null
let key: Sprite = null
let keyCount = 0
tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    2 . . . . . . 2 . . . . . . . 2 . . . 2
    2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
    2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
    2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
    2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
    2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
    2 . . . 2 . . . . . . 2 . . . 2 . . . 2
    2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
    2 . . . . . 2 . . . . . . 2 . . . 2 . 2
    2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
    2 . . . 2 . . . . . . . . . 2 . . . . 2
    2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
    2 . 2 . . . . . . . 2 . . . . . 2 . . 2
    2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
`, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
scene.cameraFollowSprite(mySprite)
keyCount = 0
for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
    key = sprites.create(img`
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . 5 5 5 5 . . . . . . . . . .
        . 5 5 5 5 5 5 . . . . . . . . .
        5 5 . 4 4 . 5 5 . . . . . . . .
        5 5 4 4 4 4 5 5 5 5 5 5 5 5 5 5
        5 5 4 4 4 4 5 5 4 4 4 4 4 4 4 5
        5 5 . 4 4 . 5 5 5 5 5 . 5 . 5 5
        . 5 5 5 5 5 5 . . . . 5 . 5 . .
        . . 5 5 5 5 . . . . . 5 5 5 . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
        . . . . . . . . . . . . . . . .
    `, SpriteKind.Food)
    tiles.placeOnTile(key, value)
}
info.setLife(3)
monster = sprites.create(sprites.castle.skellyFront, SpriteKind.Enemy)
tiles.placeOnRandomTile(monster, sprites.dungeon.floorDark2)
monster.follow(mySprite, 30)
info.startCountdown(120)
```

## 학생용 심화 과제

| 번호 | 과제 | 설명 | 난이도 |
|---|---|---|---|
| A1 | 보물 상자 | 닫힌 상자 타일에 닿으면 열린 상자로 바꾸고 500점. (장면 → 타일 을 … 로 설정하기) | ★★ |
| A2 | 순간이동 포털 | 파란 크리스탈 타일에 닿으면 빨간 크리스탈 타일 위치로 이동. (랜덤으로 위에 배치) | ★★ |
| A3 | 무적 시간 + 깜빡임 | 몬스터에 닿으면 효과 부여 후 1초 일시 중지. 연속으로 하트가 줄지 않는다. | ★ |
| A4 | 몬스터 여러 마리 | 어두운 바닥 타일마다 몬스터를 반복문으로 소환하고 스테이지마다 더 빠르게. | ★★ |
| A5 | 열쇠 = 시간 보너스 | 열쇠를 얻을 때마다 카운트다운 +10초. (카운트다운 변경 기준) | ★ |
| A6 | 다음 스테이지 | stage 변수와 함수로 두 번째 타일맵을 불러오고, 스테이지 2를 탈출하면 승리. | ★★★ |
| A7 | 열쇠 개수 말하기 | 열쇠를 주울 때 모험가가 지금까지 모은 개수를 말한다. | ★ |

정답: `DungeonEscape_ADVANCED.ts`

```typescript
// DUNGEON ESCAPE — ADVANCED PACK (심화 과제 정답 모음)
// [A1] 보물 상자  [A2] 순간이동 포털  [A3] 무적 시간(깜빡임)
// [A4] 몬스터 여러 마리  [A5] 열쇠 = 시간 보너스  [A6] 다음 스테이지  [A7] 열쇠 개수 말하기
function startStage () {
    sprites.destroyAllSpritesOfKind(SpriteKind.Food)
    sprites.destroyAllSpritesOfKind(SpriteKind.Enemy)
    keyCount = 0
    if (stage == 1) {
        tiles.setCurrentTilemap(tiles.createTilemap(hex`14000f00010101010101010101010101010101010101010101020000000000010000000000000001000003010100010101010001000101010101000100010001010001000000000100010000000100000000000101000100010101010001000100010101010100010100000000000000010100010000000000010001010101000100010101000001010101010001000101000000010300000005000100000001000000010100010101010100010101010001000101010001010000000000010000000000000100000001000101010101010001010101010101000100010100010103000001000000000000000000010000000001010001000101010101000100010101000101000101000100000000000000010000000000010004010101010101010101010101010101010101010101`, img`
        2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
        2 . . . . . . 2 . . . . . . . 2 . . . 2
        2 . 2 2 2 2 . 2 . 2 2 2 2 2 . 2 . 2 . 2
        2 . 2 . . . . 2 . 2 . . . 2 . . . . . 2
        2 . 2 . 2 2 2 2 . 2 . 2 . 2 2 2 2 2 . 2
        2 . . . . . . . 2 2 . 2 . . . . . 2 . 2
        2 2 2 . 2 . 2 2 2 . . 2 2 2 2 2 . 2 . 2
        2 . . . 2 . . . . . . 2 . . . 2 . . . 2
        2 . 2 2 2 2 2 . 2 2 2 2 . 2 . 2 2 2 . 2
        2 . . . . . 2 . . . . . . 2 . . . 2 . 2
        2 2 2 2 2 . 2 2 2 2 2 2 2 . 2 . 2 2 . 2
        2 . . . 2 . . . . . . . . . 2 . . . . 2
        2 . 2 . 2 2 2 2 2 . 2 . 2 2 2 . 2 2 . 2
        2 . 2 . . . . . . . 2 . . . . . 2 . . 2
        2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2 2
    `, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2], TileScale.Sixteen))
    } else {
        tiles.setCurrentTilemap(tiles.createTilemap(hex`0c000b00010101010101010101010101010200000001000000000701010001010001000100000001010001030001000106010001010001010101000101010001010000000000000000000001010101010101000101010101010800000301000100000401010001010000050000010001010300010101010100000001010101010101010101010101`, img`
        2 2 2 2 2 2 2 2 2 2 2 2
        2 . . . . 2 . . . . . 2
        2 . 2 2 . 2 . 2 . . . 2
        2 . 2 . . 2 . 2 . 2 . 2
        2 . 2 2 2 2 . 2 2 2 . 2
        2 . . . . . . . . . . 2
        2 2 2 2 2 2 . 2 2 2 2 2
        2 . . . . 2 . 2 . . . 2
        2 . 2 2 . . . . . 2 . 2
        2 . . 2 2 2 2 2 . . . 2
        2 2 2 2 2 2 2 2 2 2 2 2
    `, [sprites.dungeon.floorDark0, sprites.builtin.brick, sprites.dungeon.stairNorth, sprites.dungeon.floorLightMoss, sprites.dungeon.stairLarge, sprites.dungeon.floorDark2, sprites.dungeon.chestClosed, sprites.dungeon.collectibleBlueCrystal, sprites.dungeon.collectibleRedCrystal, sprites.dungeon.chestOpen], TileScale.Sixteen))
    }
    tiles.placeOnRandomTile(mySprite, sprites.dungeon.stairNorth)
    for (let value of tiles.getTilesByType(sprites.dungeon.floorLightMoss)) {
        key = sprites.create(img`
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . 5 5 5 5 . . . . . . . . . .
            . 5 5 5 5 5 5 . . . . . . . . .
            5 5 . 4 4 . 5 5 . . . . . . . .
            5 5 4 4 4 4 5 5 5 5 5 5 5 5 5 5
            5 5 4 4 4 4 5 5 4 4 4 4 4 4 4 5
            5 5 . 4 4 . 5 5 5 5 5 . 5 . 5 5
            . 5 5 5 5 5 5 . . . . 5 . 5 . .
            . . 5 5 5 5 . . . . . 5 5 5 . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
            . . . . . . . . . . . . . . . .
        `, SpriteKind.Food)
        tiles.placeOnTile(key, value)
    }
    // [A4] 몬스터 칸마다 몬스터 소환 (스테이지 2는 출발 칸 반대편)
    for (let value2 of tiles.getTilesByType(sprites.dungeon.floorDark2)) {
        monster = sprites.create(sprites.castle.skellyFront, SpriteKind.Enemy)
        tiles.placeOnTile(monster, value2)
        monster.follow(mySprite, 25 + stage * 10)
    }
}
// [A1] 보물 상자: 닫힌 상자를 열린 상자로 바꾸고 500점
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.chestClosed, function (sprite, location) {
    tiles.setTileAt(location, sprites.dungeon.chestOpen)
    info.changeScoreBy(500)
    music.baDing.play()
})
// [A2] 파란 크리스탈 포털 → 빨간 크리스탈 위치로 순간이동
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.collectibleBlueCrystal, function (sprite, location) {
    tiles.placeOnRandomTile(sprite, sprites.dungeon.collectibleRedCrystal)
    sprite.startEffect(effects.halo, 500)
})
// [A6] 탈출구: 스테이지 1이면 다음 스테이지로, 스테이지 2면 승리
scene.onOverlapTile(SpriteKind.Player, sprites.dungeon.stairLarge, function (sprite, location) {
    if (keyCount >= 3) {
        if (stage == 1) {
            stage = 2
            game.splash("STAGE 2")
            startStage()
        } else {
            game.gameOver(true)
        }
    } else {
        mySprite.sayText("Find 3 keys!", 500, false)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Food, function (sprite, otherSprite) {
    sprites.destroy(otherSprite)
    keyCount += 1
    info.changeScoreBy(100)
    // [A5] 열쇠를 찾으면 시간 +10초
    info.changeCountdownBy(10)
    // [A7] 지금까지 모은 열쇠 개수 말하기
    mySprite.sayText(keyCount, 1000, false)
})
// [A3] 무적 시간: 1초 동안 깜빡이며 다시 맞지 않음
sprites.onOverlap(SpriteKind.Player, SpriteKind.Enemy, function (sprite, otherSprite) {
    info.changeLifeBy(-1)
    scene.cameraShake(4, 300)
    sprite.startEffect(effects.blizzard, 1000)
    pause(1000)
})
let monster: Sprite = null
let key: Sprite = null
let keyCount = 0
let stage = 1
let mySprite = sprites.create(sprites.castle.heroWalkFront1, SpriteKind.Player)
controller.moveSprite(mySprite)
scene.cameraFollowSprite(mySprite)
info.setLife(3)
info.startCountdown(120)
startStage()
```

## 교사용 오류 해결 가이드

| 증상 | 원인과 해결 |
|---|---|
| 열쇠를 다 모았는데 탈출이 안 된다 | keyCount 값 증가 블록이 닿았을 때 안에 있는지, 조건이 keyCount ≥ 3인지 확인. 열쇠 자리 타일이 3개보다 적으면 3개를 모을 수 없다. |
| 모험가가 벽을 통과한다 | 타일맵 편집기에서 "벽" 레이어를 칠하지 않았다. 벽돌 그림만 칠하면 통과된다. |
| 게임이 시작하자마자 화면이 검다/모험가가 안 보인다 | 출발점 타일을 칠하지 않아 "랜덤으로 위에 배치"할 곳이 없다. 출발점 타일 1개를 칠한다. |
| 열쇠가 보이지 않는다 | 열쇠 자리 타일(이끼)을 칠하지 않았거나, 반복의 리스트 칸에 다른 타일을 골랐다. |
| 하트가 한 번에 여러 개 사라진다 | 몬스터 충돌 이벤트 안에 일시 중지 1000 ms를 넣어 무적 시간을 준다. |
| 몬스터가 벽에 걸려 안 쫓아온다 | 추적은 직선으로 다가간다. 정상 동작이며, 오히려 숨는 전략이 생긴다. 몬스터 출발 위치를 통로에 둔다. |
| 탈출 계단에서 말풍선이 계속 깜빡인다 | 타일 겹침 이벤트는 서 있는 동안 반복 실행된다. 말하기 시간(500ms)이 짧으면 정상. |

## MakeCode 프로젝트 만들기 (정확한 절차)

1. https://arcade.makecode.com → **새 프로젝트** → 이름 입력 → 생성
2. 위쪽 **JavaScript** 탭 클릭 → 기존 내용을 모두 지우고 위 소스를 붙여 넣기
3. 시뮬레이터에서 실행 확인 → **블록** 탭으로 돌아가면 블록으로 변환됨
4. 아래 이름 칸 옆 💾 → 게임이 담긴 **PNG 프로젝트 파일** 다운로드 → 이 PNG가 학생에게 배부할 시작/중간/완성 프로젝트 파일

> 소스의 타일맵은 `tiles.createTilemap(...)` 데이터로 들어 있어 블록 화면에서 **회색 블록 1개**로 보입니다(정상 동작, 실행에는 문제 없음). 블록으로 지도를 고치게 하려면 해당 블록 자리에 장면 → **타일 맵 설정** 블록을 넣고 타일맵 편집기에서 설계도를 보며 그리세요.
