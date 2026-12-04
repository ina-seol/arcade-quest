/* ARCADE QUEST — 게임 1 DUNGEON ESCAPE / 게임 2 GALAXY DEFENDER / 자율 제작 템플릿 6종 */

var HAT_OV_FOOD = '스프라이트 종류 <Player> {스프라이트} 가 스프라이트 종류 <Food> {otherSprite} 와 닿았을 때';
var HAT_OV_ENEMY = '스프라이트 종류 <Player> {스프라이트} 가 스프라이트 종류 <Enemy> {otherSprite} 와 닿았을 때';
var HAT_PROJ_ENEMY = '스프라이트 종류 <Projectile> {스프라이트} 가 스프라이트 종류 <Enemy> {otherSprite} 와 닿았을 때';
var HAT_TILE_EXIT = '유형 <Player> {스프라이트} 가 다음 위치의 타일과 겹칠 때 [gal:dungeon.stairLarge] {location}';

window.AQ_DUNGEON = {
  title: 'DUNGEON ESCAPE', ko: '미로 탈출 어드벤처',
  story: '저주받은 던전에 갇힌 모험가! 흩어진 황금 열쇠 3개를 모두 찾아 탈출 계단으로 가야 한다. 해골 몬스터를 조심하라.',
  rules: ['방향키로 모험가 이동', '황금 열쇠 1개 = 100점, 열쇠 수(keyCount) +1', '열쇠 3개를 모은 뒤 탈출 계단에 닿으면 승리', '열쇠가 부족하면 "Find 3 keys!" 말하기', '해골에 닿으면 하트 -1 (1초 무적), 하트 0 또는 120초 초과 시 패배'],
  objects: [
    ['mySprite', '스프라이트 (Player)', '모험가. 방향키로 움직이고 카메라가 따라간다', '갤러리 castle.heroWalkFront1'],
    ['key', '스프라이트 (Food)', '황금 열쇠. 이끼 바닥 타일 위치마다 1개씩 생성', '직접 그린 열쇠 이미지'],
    ['monster', '스프라이트 (Enemy)', '해골. 어두운 바닥 타일에서 나와 모험가를 추적(속도 30)', '갤러리 castle.skellyFront'],
    ['keyCount', '변수 (수)', '지금까지 모은 열쇠 수. 처음 0', '탈출 조건에 사용'],
    ['점수', '정보 블록', '열쇠 1개당 100점', '오른쪽 위 표시'],
    ['생명', '정보 블록', '하트 3개', '왼쪽 위 표시'],
    ['카운트다운', '정보 블록', '120초 제한 시간', '0초가 되면 패배']
  ],
  tiles: [
    ['#', 'builtin.brick', '벽 (벽 설정 ON)'], ['.', 'dungeon.floorDark0', '바닥'], ['S', 'dungeon.stairNorth', '출발점'],
    ['K', 'dungeon.floorLightMoss', '열쇠 자리'], ['M', 'dungeon.floorDark2', '몬스터 출발점'], ['E', 'dungeon.stairLarge', '탈출 계단']
  ],
  map: 'dungeon',
  steps: [
    { n: 1, t: '캐릭터 스프라이트 생성', file: 'dungeon-escape/steps/DE_step01_player.ts',
      guide: [{ cat: 'sprites', block: 'mySprite 에 스프라이트 ▢ 종류 Player 저장', where: '시작하면 안' }, { block: '이미지 칸', edit: '갤러리 → 모험가(빨간 모자) 선택' }],
      tree: [['^loops', '시작하면', [['!variables', '{mySprite} 에 «sprites|스프라이트 [gal:castle.heroWalkFront1] 종류 <Player>» 저장']]]] },
    { n: 2, t: '방향키 이동', file: 'dungeon-escape/steps/DE_step02_move.ts',
      guide: [{ cat: 'controller', block: 'mySprite 를 버튼으로 이동', where: 'mySprite 블록 아래' }],
      tree: [['^loops', '시작하면', [['~variables', '{mySprite} 에 «sprites|스프라이트 [gal:castle.heroWalkFront1] 종류 <Player>» 저장'], ['!controller', '{mySprite} 를 버튼으로 이동, ⊕']]]] },
    { n: 3, t: '타일맵 제작', file: 'dungeon-escape/steps/DE_step03_tilemap.ts', result: 'DE03',
      guide: [{ cat: 'scene', block: '타일 맵 설정', where: '시작하면 <b>맨 위</b>' }, { block: '회색 타일맵 칸 클릭', edit: '크기 20×15로 바꾸고, 설계도를 보며 바닥·출발점·열쇠 자리·몬스터 자리·탈출 계단 타일 칠하기' }],
      tree: [['^loops', '시작하면', [['!scene', '타일 맵 설정 «scene|[gal:dungeon.floorDark0] 20×15 타일맵»'], ['~variables', '{mySprite} 에 «sprites|스프라이트 [gal:castle.heroWalkFront1] 종류 <Player>» 저장'], ['~controller', '{mySprite} 를 버튼으로 이동, ⊕']]]] },
    { n: 4, t: '벽과 통로 설정', file: 'dungeon-escape/steps/DE_step04_walls.ts',
      guide: [{ block: '타일맵 편집기 왼쪽 도구의 "벽" 그리기', edit: '벽돌 타일 위를 모두 벽으로 칠한다 (빨간 테두리 = 벽)' }, '벽은 통과할 수 없다. 통로가 끊기지 않았는지 꼭 확인!'],
      tree: [['^loops', '시작하면', [['!scene', '타일 맵 설정 «scene|[gal:builtin.brick] 벽 칠한 타일맵»']]]] },
    { n: 5, t: '시작점 배치 + 카메라', file: 'dungeon-escape/steps/DE_step05_start_camera.ts', result: 'DE05',
      guide: [{ cat: 'scene', block: 'mySprite 를 랜덤으로 ▢ 위에 배치', where: '버튼으로 이동 아래', edit: '타일 칸: 출발점 계단' }, { cat: 'scene', block: '카메라 스프라이트 따라다니기', where: '그 아래' }],
      tree: [['^loops', '시작하면', [['~controller', '{mySprite} 를 버튼으로 이동, ⊕'], ['!scene', '{mySprite} 를 랜덤으로 [gal:dungeon.stairNorth] 위에 배치'], ['!scene', '카메라 스프라이트 따라다니기 {mySprite}']]]] },
    { n: 6, t: '열쇠 생성 및 배치', file: 'dungeon-escape/steps/DE_step06_keys.ts', result: 'DE06',
      guide: [{ cat: 'variables', block: '변수 만들기… → keyCount', where: '"keyCount 에 0 저장"을 시작하면 안에' }, { cat: 'loops', block: '리스트 의 각 값 에 대해 실행', where: '그 아래' }, { cat: 'scene', block: '모든 ▢ 위치 배열', where: '"리스트" 칸에 끼우기', edit: '타일: 이끼 바닥(열쇠 자리)' }, { cat: 'sprites', block: '스프라이트 저장', where: '반복 안', edit: '변수 key, 종류 Food, 열쇠 그리기' }, { cat: 'scene', block: 'mySprite 을 타일맵 열 행 위에 배치', where: '그 아래', edit: 'key 를 value 위에 (value를 끌어다 넣기)' }],
      tree: [['^loops', '시작하면', [['~scene', '카메라 스프라이트 따라다니기 {mySprite}'], ['!variables', '{keyCount} 에 (0) 저장'], ['!loops', '«scene|모든 [gal:dungeon.floorLightMoss] 위치 배열» 의 각 {value} 에 대해 실행', [['!variables', '{key} 에 «sprites|스프라이트 [img:key] 종류 <Food>» 저장'], ['!scene', '{key} 을 {value} 위에 배치']]]]]] },
    { n: 7, t: '충돌 이벤트 및 점수', file: 'dungeon-escape/steps/DE_step07_collect.ts',
      guide: [{ cat: 'sprites', block: '…와 닿았을 때', where: '빈 곳', edit: 'Player / Food' }, { cat: 'sprites', block: '삭제', where: '안', edit: 'otherSprite' }, { cat: 'variables', block: 'keyCount 값 1 증가', where: '그 아래' }, { cat: 'info', block: '점수 변화 값', where: '그 아래', edit: '100' }],
      tree: [['^sprites', HAT_OV_FOOD, [['!sprites', '{otherSprite} 삭제 ⊕'], ['!variables', '{keyCount} 값 (1) 증가'], ['!info', '점수 변화 값 (100)']]]] },
    { n: 8, t: '탈출구 활성화 조건', file: 'dungeon-escape/steps/DE_step08_exit.ts',
      guide: [{ cat: 'scene', block: '…가 다음 위치의 타일과 겹칠 때', where: '빈 곳', edit: '타일: 탈출 계단' }, { cat: 'logic', block: '만약 참 이면 아니면', where: '안' }, { cat: 'logic', block: '0 = 0', where: '조건 칸', edit: 'keyCount ≥ 3' }, { cat: 'game', block: '게임 오버 승리', where: '"이면" 칸' }, { cat: 'sprites', block: '…라고 말한다', where: '"아니면" 칸', edit: '"Find 3 keys!" 500 ms' }],
      tree: [['^scene', HAT_TILE_EXIT, [['!logic', '만약 ⟪logic|{keyCount} <≥> (3)⟫ 이면', [['!game', '게임 오버 <승리>']], '아니면', [['!sprites', '{mySprite} 가 "Find 3 keys!" 라고 말한다 (500)']]]]]] },
    { n: 9, t: '성공 및 실패 처리', file: 'dungeon-escape/steps/DE_step09_win_lose.ts', result: 'DE09',
      guide: [{ cat: 'info', block: '생명치 정하기 3', where: '시작하면 맨 아래' }, { cat: 'sprites', block: '스프라이트 저장 (monster, Enemy, 해골)', where: '그 아래' }, { cat: 'scene', block: '랜덤으로 위에 배치', edit: 'monster, 어두운 바닥' }, { cat: 'sprites', block: '추적', edit: 'monster 가 mySprite 를, 속도 30' }, { cat: 'info', block: '카운트다운 시작', edit: '120' }, { cat: 'sprites', block: 'Player / Enemy 닿았을 때', where: '빈 곳' }, { cat: 'info', block: '생명치 변화 값 -1', where: '안' }, { cat: 'loops', block: '일시 중지 1000 ms', where: '맨 아래 (무적 시간)' }],
      tree: [['^sprites', HAT_OV_ENEMY, [['!info', '생명치 변화 값 (-1)'], ['!scene', '카메라 흔들기 픽셀 (4) 시간 <300> ms'], ['!loops', '일시 중지 <1000> ms']]],
        ['^loops', '시작하면', [['~loops', '… 열쇠 반복 …', []], ['!info', '생명치 정하기 (3)'], ['!variables', '{monster} 에 «sprites|스프라이트 [gal:castle.skellyFront] 종류 <Enemy>» 저장'], ['!scene', '{monster} 를 랜덤으로 [gal:dungeon.floorDark2] 위에 배치'], ['!sprites', '{monster} 가 {mySprite} 를 추적 속도 (30)'], ['!info', '카운트다운 시작 (120) (s)']]]] },
    { n: 10, t: '자유 심화 기능 추가', file: 'dungeon-escape/DungeonEscape_ADVANCED.ts', result: 'DEADV',
      guide: ['아래 심화 과제 중 1개 이상을 골라 직접 추가하기', '추가한 기능과 바꾼 규칙을 클래스룸 과제에 적기'],
      tree: [['^scene', '유형 <Player> {스프라이트} 가 다음 위치의 타일과 겹칠 때 [gal:dungeon.chestClosed] {location}', [['!scene', '[gal:dungeon.chestOpen] 을 {location} 로 설정하기'], ['!info', '점수 변화 값 (500)']]]] }
  ],
  advanced: [
    { id: 'A1', t: '보물 상자', d: '닫힌 상자 타일에 닿으면 열린 상자로 바꾸고 500점. (장면 → 타일 을 … 로 설정하기)', lv: '★★' },
    { id: 'A2', t: '순간이동 포털', d: '파란 크리스탈 타일에 닿으면 빨간 크리스탈 타일 위치로 이동. (랜덤으로 위에 배치)', lv: '★★' },
    { id: 'A3', t: '무적 시간 + 깜빡임', d: '몬스터에 닿으면 효과 부여 후 1초 일시 중지. 연속으로 하트가 줄지 않는다.', lv: '★' },
    { id: 'A4', t: '몬스터 여러 마리', d: '어두운 바닥 타일마다 몬스터를 반복문으로 소환하고 스테이지마다 더 빠르게.', lv: '★★' },
    { id: 'A5', t: '열쇠 = 시간 보너스', d: '열쇠를 얻을 때마다 카운트다운 +10초. (카운트다운 변경 기준)', lv: '★' },
    { id: 'A6', t: '다음 스테이지', d: 'stage 변수와 함수로 두 번째 타일맵을 불러오고, 스테이지 2를 탈출하면 승리.', lv: '★★★' },
    { id: 'A7', t: '열쇠 개수 말하기', d: '열쇠를 주울 때 모험가가 지금까지 모은 개수를 말한다.', lv: '★' }
  ],
  debug: [
    ['열쇠를 다 모았는데 탈출이 안 된다', 'keyCount 값 증가 블록이 닿았을 때 안에 있는지, 조건이 keyCount ≥ 3인지 확인. 열쇠 자리 타일이 3개보다 적으면 3개를 모을 수 없다.'],
    ['모험가가 벽을 통과한다', '타일맵 편집기에서 "벽" 레이어를 칠하지 않았다. 벽돌 그림만 칠하면 통과된다.'],
    ['게임이 시작하자마자 화면이 검다/모험가가 안 보인다', '출발점 타일을 칠하지 않아 "랜덤으로 위에 배치"할 곳이 없다. 출발점 타일 1개를 칠한다.'],
    ['열쇠가 보이지 않는다', '열쇠 자리 타일(이끼)을 칠하지 않았거나, 반복의 리스트 칸에 다른 타일을 골랐다.'],
    ['하트가 한 번에 여러 개 사라진다', '몬스터 충돌 이벤트 안에 일시 중지 1000 ms를 넣어 무적 시간을 준다.'],
    ['몬스터가 벽에 걸려 안 쫓아온다', '추적은 직선으로 다가간다. 정상 동작이며, 오히려 숨는 전략이 생긴다. 몬스터 출발 위치를 통로에 둔다.'],
    ['탈출 계단에서 말풍선이 계속 깜빡인다', '타일 겹침 이벤트는 서 있는 동안 반복 실행된다. 말하기 시간(500ms)이 짧으면 정상.']
  ]
};

window.AQ_GALAXY = {
  title: 'GALAXY DEFENDER', ko: '우주 슈팅 게임',
  story: '은하 방어선에 소행성 떼가 몰려온다! 우주선을 조종해 레이저로 20개를 격추하면 지구를 지킨다.',
  rules: ['시작 체력 3', '우주선 이동 속도 100', '적 등장 주기 1초(1000ms)', '레이저는 화면 위쪽(vy -150)', '적은 화면 아래쪽(vy 50)으로 이동', '적 격추 +1점', '적과 충돌 시 체력 -1 (적은 사라짐)', '20점 달성 시 승리 / 체력 0이면 실패'],
  objects: [
    ['ship', '스프라이트 (Player)', '우주선. 방향키 이동(100), 화면에 머무르기', '갤러리 space.spaceRedShip'],
    ['laser', '스프라이트 (Projectile)', 'A 버튼으로 발사. 화면 밖으로 나가면 자동 삭제', '직접 그린 레이저'],
    ['enemy', '스프라이트 (Enemy)', '1초마다 화면 위 랜덤 x에서 생성, 아래로 이동, 자동 삭제 ON', '갤러리 space.spaceSmallAsteroid0'],
    ['점수', '정보', '격추 수', '20 이상이면 승리'],
    ['생명', '정보', '하트 3개', '0이면 실패']
  ],
  balance: [
    ['controller.moveSprite(ship, 100, 100)', '우주선 속도', '빠를수록 피하기 쉬움'],
    ['game.onUpdateInterval(1000, ...)', '적 등장 주기(ms)', '작을수록 적이 많아져 어려움'],
    ['enemy.setVelocity(0, 50)', '적 속도', '빠를수록 어려움'],
    ['info.setLife(3)', '시작 체력', '많을수록 쉬움'],
    ['info.score() >= 20', '목표 점수', '높을수록 게임이 길어짐']
  ],
  steps: [
    { n: 1, t: '우주 배경 설정', file: 'galaxy-defender/steps/GD_step01_space_bg.ts', result: 'GD01',
      guide: [{ cat: 'scene', block: '화면 이펙트 시작', where: '시작하면 안', edit: '효과를 별 배경(star field)으로' }, { cat: 'scene', block: '배경색 설정', edit: '검정(15)' }],
      tree: [['^loops', '시작하면', [['!scene', '화면 이펙트 <star field> 시작 ⊕'], ['!scene', '배경색 설정 <검정>']]]] },
    { n: 2, t: '플레이어 우주선 생성', file: 'galaxy-defender/steps/GD_step02_ship.ts', result: 'GD02',
      guide: [{ cat: 'sprites', block: '스프라이트 저장', edit: '변수 이름 ship, 갤러리 → 빨간 우주선' }, { cat: 'sprites', block: '위치 설정', edit: 'x 80, y 100' }],
      tree: [['^loops', '시작하면', [['~scene', '배경색 설정 <검정>'], ['!variables', '{ship} 에 «sprites|스프라이트 [gal:space.spaceRedShip] 종류 <Player>» 저장'], ['!sprites', '{ship} 위치 설정 x (80) y (100)']]]] },
    { n: 3, t: '방향키 조작', file: 'galaxy-defender/steps/GD_step03_move.ts',
      guide: [{ cat: 'controller', block: '버튼으로 이동', edit: 'ship, ⊕ 눌러 vx 100 vy 100' }],
      tree: [['^loops', '시작하면', [['~sprites', '{ship} 위치 설정 x (80) y (100)'], ['!controller', '{ship} 를 버튼으로 이동, vx (100) vy (100)']]]] },
    { n: 4, t: '화면 이탈 방지', file: 'galaxy-defender/steps/GD_step04_stay_in_screen.ts',
      guide: [{ cat: 'sprites', block: '화면에 머무르기 기능 켜기', edit: 'ship' }],
      tree: [['^loops', '시작하면', [['~controller', '{ship} 를 버튼으로 이동, vx (100) vy (100)'], ['!sprites', '{ship} 화면에 머무르기 기능 <켜기>']]]] },
    { n: 5, t: 'A 버튼 발사 이벤트', file: 'galaxy-defender/steps/GD_step05_fire.ts', result: 'GD05',
      guide: [{ cat: 'controller', block: 'A 버튼 누를 때', where: '빈 곳' }, { cat: 'sprites', block: '발사체 를 mySprite 에서 속도 저장', where: '안', edit: 'laser / ship / vx 0, vy -150' }],
      tree: [['^controller', '<A> 버튼 <누를 때>', [['!sprites', '{laser} 에 발사체 [img:laser] 를 {ship} 에서 속도 vx (0) vy (-150) 저장']]]] },
    { n: 6, t: '일정 시간마다 적 생성', file: 'galaxy-defender/steps/GD_step06_spawn.ts',
      guide: [{ cat: 'game', block: '게임 업데이트하기 시간 500 ms', where: '빈 곳', edit: '1000 ms (=1초)' }, { cat: 'sprites', block: '스프라이트 저장', where: '안', edit: 'enemy, 종류 Enemy, 갤러리 → 소행성' }],
      tree: [['^game', '게임 업데이트하기 시간 <1000> ms', [['!variables', '{enemy} 에 «sprites|스프라이트 [gal:space.spaceSmallAsteroid0] 종류 <Enemy>» 저장']]]] },
    { n: 7, t: '무작위 위치 및 이동 방향', file: 'galaxy-defender/steps/GD_step07_random_move.ts', result: 'GD07',
      guide: [{ cat: 'sprites', block: '위치 설정', edit: 'x: 10~150 랜덤, y: 0' }, { cat: 'sprites', block: '속도 설정', edit: 'vx 0, vy 50 (아래로)' }, { cat: 'sprites', block: '의 자동 삭제 를 끄기', edit: '켜기 (화면 밖 적 정리)' }],
      tree: [['^game', '게임 업데이트하기 시간 <1000> ms', [['~variables', '{enemy} 에 «sprites|스프라이트 [gal:space.spaceSmallAsteroid0] 종류 <Enemy>» 저장'], ['!sprites', '{enemy} 위치 설정 x «math|(10) 부터 (150) 까지의 정수 랜덤값» y (0)'], ['!sprites', '{enemy} 속도 설정 vx (0) vy (50)'], ['!sprites', '{enemy} 의 <자동 삭제> 를 <켜기>']]]] },
    { n: 8, t: '발사체와 적의 충돌', file: 'galaxy-defender/steps/GD_step08_hit_enemy.ts',
      guide: [{ cat: 'sprites', block: '닿았을 때', edit: 'Projectile / Enemy' }, { cat: 'sprites', block: '삭제 ×2', edit: '스프라이트(레이저), otherSprite(적, ⊕ 불 효과)' }, { cat: 'info', block: '점수 변화 값 1' }],
      tree: [['^sprites', HAT_PROJ_ENEMY, [['!sprites', '{스프라이트} 삭제 ⊕'], ['!sprites', '{otherSprite} 삭제 ⊖ <불> 효과 (200) ms'], ['!info', '점수 변화 값 (1)']]]] },
    { n: 9, t: '플레이어와 적의 충돌', file: 'galaxy-defender/steps/GD_step09_crash.ts',
      guide: [{ cat: 'sprites', block: '닿았을 때', edit: 'Player / Enemy' }, { cat: 'sprites', block: '삭제', edit: 'otherSprite (먼저 지워야 체력이 한 번만 준다!)' }, { cat: 'info', block: '생명치 변화 값 -1' }, { cat: 'scene', block: '카메라 흔들기' }],
      tree: [['^sprites', HAT_OV_ENEMY, [['!sprites', '{otherSprite} 삭제 ⊖ <분해> 효과 (200) ms'], ['!info', '생명치 변화 값 (-1)'], ['!scene', '카메라 흔들기 픽셀 (4) 시간 <300> ms']]]] },
    { n: 10, t: '체력 및 점수 표시', file: 'galaxy-defender/steps/GD_step10_life_score.ts',
      guide: [{ cat: 'info', block: '생명치 정하기 3', where: '시작하면 맨 아래' }, { cat: 'info', block: '점수 정하기 0' }],
      tree: [['^loops', '시작하면', [['~sprites', '{ship} 화면에 머무르기 기능 <켜기>'], ['!info', '생명치 정하기 (3)'], ['!info', '점수 정하기 (0)']]]] },
    { n: 11, t: '승리 및 실패 조건', file: 'galaxy-defender/steps/GD_step11_win_lose.ts', result: 'GD11',
      guide: [{ cat: 'logic', block: '만약 이면', where: '발사체-적 닿았을 때 맨 아래', edit: '현재 점수 ≥ 20' }, { cat: 'game', block: '게임 오버 승리', where: '만약 안' }, { cat: 'info', block: '생명치가 0일 때', where: '빈 곳' }, { cat: 'game', block: '게임 오버', edit: '패배' }],
      tree: [['^sprites', HAT_PROJ_ENEMY, [['~info', '점수 변화 값 (1)'], ['!logic', '만약 ⟪logic|«info|현재 점수» <≥> (20)⟫ 이면', [['!game', '게임 오버 <승리>']]]]], ['^info', '생명치가 0일 때', [['!game', '게임 오버 <패배>']]]] },
    { n: 12, t: '게임 밸런스 조정', file: 'galaxy-defender/steps/GD_step12_balance.ts',
      guide: ['BALANCE LAB에서 숫자를 바꿔 체험한 뒤, 내 게임의 숫자 5개 중 2개 이상을 바꾸기', '친구에게 플레이시키고 "너무 쉬움/적당/너무 어려움" 물어보기'],
      tree: [['^game', '게임 업데이트하기 시간 <⚖ 800> ms', [['~sprites', '{enemy} 속도 설정 vx (0) vy (⚖ 70)']]], ['^loops', '시작하면', [['~controller', '{ship} 를 버튼으로 이동, vx (⚖ 120) vy (⚖ 120)'], ['~info', '생명치 정하기 (⚖ 5)']]]] }
  ],
  advanced: [
    { id: 'B1', t: '새로운 적 추가', d: 'SpriteKind Alien 종류를 만들고 3초마다 지그재그로 내려오는 외계인(3점).', lv: '★★' },
    { id: 'B2', t: '회복 아이템', d: '7초마다 하트(Food)가 떨어지고, 먹으면 생명 +1.', lv: '★' },
    { id: 'B3', t: '점수에 따른 속도 변화', d: '적 속도 = 50 + 점수 × 2. 점수가 오를수록 빨라진다.', lv: '★★' },
    { id: 'B4', t: '연속 발사', d: '0.2초마다 "A 버튼 누름"이 참이면 발사.', lv: '★★' },
    { id: 'B5', t: '특수 발사체', d: 'B 버튼으로 3방향 레이저, 2초 쿨타임(시작 이후의 시간).', lv: '★★★' },
    { id: 'B6', t: '보스 몬스터', d: 'Boss 종류, 체력 변수 bossHP = 10, 맞을 때마다 -1, 0이면 승리.', lv: '★★★' },
    { id: 'B7', t: '스테이지 변경', d: '점수 15점 이벤트에서 배경색 변경 + "BOSS STAGE!" 타이틀 + 일반 적 정리.', lv: '★★' }
  ],
  debug: [
    ['적과 부딪혔는데 하트가 2~3개 한꺼번에 줄어든다', '충돌 이벤트에서 적을 삭제하지 않았다. 겹쳐 있는 동안 다시 실행되므로 otherSprite 삭제를 맨 위에 둔다.'],
    ['게임이 점점 느려진다', '적에 "자동 삭제"를 켜지 않아 화면 밖 적이 계속 쌓인다. 발사체는 자동으로 지워진다.'],
    ['레이저가 아래로 나간다', 'vy를 음수로. 위쪽이 y가 작아지는 방향이다.'],
    ['적이 화면 위에 멈춰 있다', '속도 설정 블록이 없거나 vy가 0이다.'],
    ['20점을 넘었는데 승리하지 않는다', '조건문을 시작하면 안에 넣었다. 점수가 바뀌는 발사체-적 충돌 이벤트 안에 넣는다.'],
    ['적이 너무 많다/너무 적다', '게임 업데이트 주기(ms)를 조절한다. 300보다 작으면 너무 많이 생성되니 주의.'],
    ['한 발로 적 두 개를 맞혀 점수가 2점 오른다', '정상 동작. 레이저가 두 적과 동시에 겹친 경우이다.']
  ]
};

window.AQ_TEMPLATES = [
  { id: 'T01', name: 'PLATFORM ADVENTURE', ko: '점프 액션', file: 'game-templates/T01_PlatformAdventure.ts', result: 'T01', diff: 3, time: '60~80분', who: '던전·우주 게임을 끝낸 학생, 물리에 관심 있는 학생',
    feats: ['중력(ay)', '점프(바닥에 닿았을 때만)', '발판 타일맵', '용암 장애물', '도착점 보물 상자'],
    vars: [['jumpPower', '170', '점프 힘'], ['gravity', '400', '중력 가속도'], ['runSpeed', '80', '달리기 속도']],
    ideas: ['2단 점프', '움직이는 발판', '코인 개수로 별점 주기', '체크포인트', '두 번째 맵'],
    core: [['^controller', '<A> 버튼 <누를 때>', [['logic', '만약 ⟪scene|{hero} 가 <아래쪽> 벽에 부딪치면⟫ 이면', [['sprites', '{hero} <vy (속도 y)> 를 «math|(0) - {jumpPower}» 로 설정']]]]]],
    docs: ['https://arcade.makecode.com/reference/sprites/sprite/ay', 'https://arcade.makecode.com/reference/sprites/sprite/is-hitting-tile'] },
  { id: 'T02', name: 'MONSTER RPG', ko: '몬스터 탐험 RPG', file: 'game-templates/T02_MonsterRPG.ts', result: 'T02', diff: 2, time: '50~70분', who: '이야기·캐릭터를 좋아하는 학생',
    feats: ['타일맵 마을', 'NPC 대화(긴 텍스트 표시)', '크리스탈 수집', '회복 물약', '추적하는 유령'],
    vars: [['goal', '5', '모아야 할 크리스탈'], ['monsterSpeed', '25', '유령 속도'], ['talked', 'false', 'NPC와 이야기했는지']],
    ideas: ['NPC 대화 여러 번', '퀘스트 완료 후 문 열기', '상점(점수로 하트 구매)', '보스 유령'],
    core: [['^sprites', '스프라이트 종류 <Player> {스프라이트} 가 스프라이트 종류 <NPC> {otherSprite} 와 닿았을 때', [['logic', '만약 ⟪logic|아님 {talked}⟫ 이면', [['variables', '{talked} 에 «logic|참» 저장'], ['game', '"Hello hero! ..." 긴 텍스트 표시 <아래>']]]]]],
    docs: ['https://arcade.makecode.com/reference/game/show-long-text', 'https://arcade.makecode.com/reference/scene/place-on-random-tile'] },
  { id: 'T03', name: 'GALAXY SHOOTER', ko: '가로 우주 슈팅 + 보스', file: 'game-templates/T03_GalaxyShooter.ts', result: 'T03', diff: 3, time: '50~70분', who: 'GALAXY DEFENDER를 더 발전시키고 싶은 학생',
    feats: ['가로 스크롤 발사체', '적 자동 생성', '충돌', '점수', '보스 + 보스 공격'],
    vars: [['bossHP', '15', '보스 체력'], ['spawnSpeed', '60', '적 속도'], ['bossAt', '10', '보스 등장 점수']],
    ideas: ['보스 2단계 패턴', '파워업 아이템', '보스 체력바(말하기)', '스테이지 2'],
    core: [['^sprites', '스프라이트 종류 <Projectile> {스프라이트} 가 스프라이트 종류 <Boss> {otherSprite} 와 닿았을 때', [['sprites', '{스프라이트} 삭제 ⊕'], ['variables', '{bossHP} 값 (-1) 증가'], ['logic', '만약 ⟪logic|{bossHP} <≤> (0)⟫ 이면', [['game', '게임 오버 <승리>']]]]]],
    docs: ['https://arcade.makecode.com/reference/sprites/create-projectile-from-sprite', 'https://arcade.makecode.com/--skillmap#galaxy'] },
  { id: 'T04', name: 'PIXEL RACER', ko: '레이싱 서바이벌', file: 'game-templates/T04_PixelRacer.ts', result: 'T04', diff: 1, time: '40~60분', who: '처음 자율 제작을 하는 학생',
    feats: ['좌우 이동 속도', '다른 차(장애물) 생성', '충돌', '1초 = 1점 생존 시간', '최고 기록 자동 저장'],
    vars: [['carSpeed', '120', '내 차 좌우 속도'], ['trafficSpeed', '60', '다른 차 속도(5점마다 +10)']],
    ideas: ['연료 아이템', '차선 3개 고정 이동', '부스터', '밤 모드(배경색)'],
    core: [['^game', '게임 업데이트하기 시간 <1000> ms', [['info', '점수 변화 값 (1)'], ['logic', '만약 ⟪logic|«math|«info|현재 점수» / (5) 의 나머지» <=> (0)⟫ 이면', [['variables', '{trafficSpeed} 값 (10) 증가']]]]]],
    docs: ['https://arcade.makecode.com/--skillmap#racer', 'https://arcade.makecode.com/reference/game/on-update-interval'] },
  { id: 'T05', name: 'PUZZLE DUNGEON', ko: '퍼즐 미로', file: 'game-templates/T05_PuzzleDungeon.ts', result: 'T05', diff: 3, time: '60~80분', who: '논리·순서 문제를 좋아하는 학생',
    feats: ['버튼 → 열쇠 등장(순서)', '열쇠와 잠긴 문', '벽에 부딪칠 때 이벤트', '논리 조건(hasKey)', '탈출'],
    vars: [['buttonPressed', 'false', '버튼을 밟았는지'], ['hasKey', 'false', '열쇠를 가졌는지']],
    ideas: ['버튼 2개를 순서대로', '비밀번호 문(숫자 묻기)', '움직이는 상자', '스위치로 다리 생성'],
    core: [['^scene', '유형 <Player> {스프라이트} 가 다음 위치 벽에 부딪칠 때 {location}', [['logic', '만약 ⟪logic|타일의 {location} 은 [gal:dungeon.doorLockedEast]⟫ 이면', [['logic', '만약 ⟪logic|{hasKey}⟫ 이면', [['scene', '[gal:dungeon.doorOpenEast] 을 {location} 로 설정하기'], ['scene', '{location} 에 벽 설정 <끄기>']]]]]]]],
    docs: ['https://arcade.makecode.com/reference/scene/on-hit-wall', 'https://arcade.makecode.com/reference/scene/set-wall-at'] },
  { id: 'T06', name: 'PIXEL ARENA', ko: '같은 화면 2인 대전', file: 'game-templates/T06_PixelArena.ts', result: 'T06', diff: 2, time: '50~70분', who: '친구와 함께 즐길 게임을 원하는 학생',
    feats: ['플레이어 1·2 (같은 키보드)', '서로 다른 조작 (WASD / IJKL)', '플레이어별 점수', '폭탄 충돌 -2', '60초 후 승자 판정'],
    vars: [['winScore', '10', '승리 점수']],
    ideas: ['아이템으로 속도 업', '서로 공 던지기', '팀 모드', '라운드 3판 2선승'],
    core: [['controller', '<플레이어 2> 에서 {p2} 를 버튼으로 작동하기 vx (90) vy (90)'],['^sprites', '스프라이트 종류 <Player2> {스프라이트} 가 스프라이트 종류 <Food> {otherSprite} 와 닿았을 때', [['sprites', '{otherSprite} 삭제 ⊕'], ['info', '<플레이어 2> 점수 변화 값 (1)']]]],
    docs: ['https://arcade.makecode.com/reference/controller/controller/move-sprite', 'https://arcade.makecode.com/reference/info/player-info'] }
];

/* 전체 블록 구조 (완성본) */
window.AQ_FULLTREES = {
  snack: window.AQ_SNACK_TREE,
  dungeon: [
    ['^sprites', HAT_OV_ENEMY, [['info', '생명치 변화 값 (-1)'], ['scene', '카메라 흔들기 픽셀 (4) 시간 <300> ms'], ['loops', '일시 중지 <1000> ms']]],
    ['^scene', HAT_TILE_EXIT, [['logic', '만약 ⟪logic|{keyCount} <≥> (3)⟫ 이면', [['game', '게임 오버 <승리>']], '아니면', [['sprites', '{mySprite} 가 "Find 3 keys!" 라고 말한다 (500)']]]]],
    ['^sprites', HAT_OV_FOOD, [['sprites', '{otherSprite} 삭제 ⊕'], ['variables', '{keyCount} 값 (1) 증가'], ['info', '점수 변화 값 (100)']]],
    ['^loops', '시작하면', [
      ['scene', '타일 맵 설정 «scene|[gal:dungeon.floorDark0] 20×15 던전»'],
      ['variables', '{mySprite} 에 «sprites|스프라이트 [gal:castle.heroWalkFront1] 종류 <Player>» 저장'],
      ['controller', '{mySprite} 를 버튼으로 이동, ⊕'],
      ['scene', '{mySprite} 를 랜덤으로 [gal:dungeon.stairNorth] 위에 배치'],
      ['scene', '카메라 스프라이트 따라다니기 {mySprite}'],
      ['variables', '{keyCount} 에 (0) 저장'],
      ['loops', '«scene|모든 [gal:dungeon.floorLightMoss] 위치 배열» 의 각 {value} 에 대해 실행', [['variables', '{key} 에 «sprites|스프라이트 [img:key] 종류 <Food>» 저장'], ['scene', '{key} 을 {value} 위에 배치']]],
      ['info', '생명치 정하기 (3)'],
      ['variables', '{monster} 에 «sprites|스프라이트 [gal:castle.skellyFront] 종류 <Enemy>» 저장'],
      ['scene', '{monster} 를 랜덤으로 [gal:dungeon.floorDark2] 위에 배치'],
      ['sprites', '{monster} 가 {mySprite} 를 추적 속도 (30)'],
      ['info', '카운트다운 시작 (120) (s)']
    ]]
  ],
  galaxy: [
    ['^info', '생명치가 0일 때', [['game', '게임 오버 <패배>']]],
    ['^sprites', HAT_OV_ENEMY, [['sprites', '{otherSprite} 삭제 ⊖ <분해> 효과 (200) ms'], ['info', '생명치 변화 값 (-1)'], ['scene', '카메라 흔들기 픽셀 (4) 시간 <300> ms']]],
    ['^sprites', HAT_PROJ_ENEMY, [['sprites', '{스프라이트} 삭제 ⊕'], ['sprites', '{otherSprite} 삭제 ⊖ <불> 효과 (200) ms'], ['info', '점수 변화 값 (1)'], ['logic', '만약 ⟪logic|«info|현재 점수» <≥> (20)⟫ 이면', [['game', '게임 오버 <승리>']]]]],
    ['^controller', '<A> 버튼 <누를 때>', [['sprites', '{laser} 에 발사체 [img:laser] 를 {ship} 에서 속도 vx (0) vy (-150) 저장']]],
    ['^game', '게임 업데이트하기 시간 <1000> ms', [['variables', '{enemy} 에 «sprites|스프라이트 [gal:space.spaceSmallAsteroid0] 종류 <Enemy>» 저장'], ['sprites', '{enemy} 위치 설정 x «math|(10) 부터 (150) 까지의 정수 랜덤값» y (0)'], ['sprites', '{enemy} 속도 설정 vx (0) vy (50)'], ['sprites', '{enemy} 의 <자동 삭제> 를 <켜기>']]],
    ['^loops', '시작하면', [['scene', '화면 이펙트 <star field> 시작 ⊕'], ['scene', '배경색 설정 <검정>'], ['variables', '{ship} 에 «sprites|스프라이트 [gal:space.spaceRedShip] 종류 <Player>» 저장'], ['sprites', '{ship} 위치 설정 x (80) y (100)'], ['controller', '{ship} 를 버튼으로 이동, vx (100) vy (100)'], ['sprites', '{ship} 화면에 머무르기 기능 <켜기>'], ['info', '생명치 정하기 (3)'], ['info', '점수 정하기 (0)']]]
  ]
};
