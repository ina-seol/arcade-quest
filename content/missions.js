/* ARCADE QUEST — 기초 코딩 미션 12종
   code: resources 폴더의 실제 MakeCode 소스 경로 (pxt-arcade로 컴파일·시뮬레이터 실행 검증 완료)
   tree: 블록 조립 그림 (! = 이번 미션에서 새로 넣는 블록, ~ = 이미 놓여 있는 블록) */
window.AQ_MISSIONS = [
{
  no: 1, id: 'M01', title: '첫 번째 몬스터 소환', en: 'SUMMON YOUR FIRST MONSTER', key: '스프라이트 생성', tier: 'core', day: 1, level: 1,
  path: '스프라이트 → 생성', npc: 'dev',
  goal: '스프라이트가 무엇인지 알고, 직접 그린 몬스터를 게임 화면에 나타낼 수 있다.',
  problem: '하늘색 배경 위에 내가 직접 그린 슬라임 몬스터를 등장시켜라!',
  guide: [
    { cat: 'scene', block: '배경색 설정', where: '<b>시작하면</b> 블록 안으로 끌어다 넣기', edit: '색 칸을 눌러 하늘색(9번) 고르기' },
    { cat: 'sprites', block: 'mySprite 에 스프라이트 ▢ 종류 Player 저장', where: '배경색 설정 블록 <b>아래</b>에 딱 붙이기' },
    { block: '회색 네모(이미지 칸)', where: '클릭 → 이미지 편집기', edit: '16×16 칸에 슬라임을 그리거나 [갤러리] 탭에서 고르고 Done(완료) 누르기' }
  ],
  tree: [['^loops', '시작하면', [
    ['!scene', '배경색 설정 <하늘색>'],
    ['!variables', '{mySprite} 에 «sprites|스프라이트 [img:slime] 종류 <Player>» 저장']
  ]]],
  code: 'basic-missions/M01.ts', result: 'M01',
  resultText: '하늘색 화면 한가운데(x 80, y 60)에 슬라임이 나타난다. 아직 움직이지는 않는다.',
  errors: [
    { bug: '블록이 시작하면 밖에 떨어져 있어 회색(흐리게)으로 보인다.', fix: '블록을 시작하면 안쪽 홈에 "딸깍" 소리가 날 때까지 끼운다. 회색 블록은 실행되지 않는다.' },
    { bug: '그림을 그렸는데 화면에 아무것도 안 보인다.', fix: '이미지 편집기에서 투명(체크무늬) 색으로만 칠했는지 확인. 다른 색으로 칠해야 보인다.' }
  ],
  bonus: { q: '슬라임 말고 나만의 몬스터를 하나 더 그려서 Enemy 종류로 소환해 보자.', a: [['^loops', '시작하면', [['~variables', '{mySprite} 에 «sprites|스프라이트 [img:slime] 종류 <Player>» 저장'], ['!variables', '{monster} 에 «sprites|스프라이트 [img:ghost] 종류 <Enemy>» 저장']]]] }
},
{
  no: 2, id: 'M02', title: '몬스터 움직이기', en: 'MOVE THE MONSTER', key: '방향키와 입력', tier: 'core', day: 1, level: 1,
  path: '컨트롤러 → 버튼으로 이동', npc: 'dev',
  goal: '방향키 입력으로 스프라이트를 움직이는 블록을 사용할 수 있다.',
  problem: '방향키(또는 W A S D)를 누르면 슬라임이 그쪽으로 움직이게 만들어라!',
  guide: [
    { cat: 'controller', block: 'mySprite 를 버튼으로 이동', where: 'mySprite 생성 블록 <b>바로 아래</b>' },
    '시뮬레이터 화면을 한 번 클릭한 뒤 방향키를 눌러 확인하기'
  ],
  tree: [['^loops', '시작하면', [
    ['~scene', '배경색 설정 <하늘색>'],
    ['~variables', '{mySprite} 에 «sprites|스프라이트 [img:slime] 종류 <Player>» 저장'],
    ['!controller', '{mySprite} 를 버튼으로 이동, ⊕']
  ]]],
  code: 'basic-missions/M02.ts', result: 'M02',
  resultText: '방향키를 누르는 동안 슬라임이 위·아래·왼쪽·오른쪽으로 움직인다.',
  errors: [
    { bug: '방향키를 눌러도 움직이지 않는다.', fix: '시뮬레이터 화면을 먼저 클릭해야 키보드 입력이 들어간다. 블록의 변수 이름이 mySprite인지도 확인.' },
    { bug: '다른 스프라이트가 움직인다.', fix: '버튼으로 이동 블록의 변수 칸(빨간 칸)을 움직이고 싶은 스프라이트로 바꾼다.' }
  ],
  bonus: { q: '좌우로만 움직이고 위아래로는 못 움직이게 하려면? (힌트: ⊕를 눌러 vy를 바꾸기)', a: [['controller', '{mySprite} 를 버튼으로 이동, vx (100) vy (0)']] }
},
{
  no: 3, id: 'M03', title: '달리기 속도 변경', en: 'SPEED UP!', key: '매개변수와 속도', tier: 'core', day: 1, level: 1,
  path: '컨트롤러 → 버튼으로 이동 ⊕', npc: 'dev',
  goal: '블록의 매개변수(vx, vy) 값을 바꾸어 이동 속도를 조절할 수 있다.',
  problem: '슬라임이 기본보다 1.5배 빠르게(초당 150픽셀) 달리게 만들어라!',
  guide: [
    { block: '버튼으로 이동 블록 끝의 ⊕', where: '클릭해서 vx, vy 칸 펼치기' },
    { block: 'vx 칸, vy 칸', edit: '두 칸 모두 100 → 150으로 바꾸기' },
    '숫자를 50, 300 등으로 바꿔 보며 느낌을 비교하기'
  ],
  tree: [['^loops', '시작하면', [
    ['~variables', '{mySprite} 에 «sprites|스프라이트 [img:slime] 종류 <Player>» 저장'],
    ['!controller', '{mySprite} 를 버튼으로 이동, vx (150) vy (150)']
  ]]],
  code: 'basic-missions/M03.ts', result: 'M03',
  resultText: '같은 시간 동안 이전보다 더 멀리 이동한다. vx는 좌우 속도, vy는 상하 속도(픽셀/초)이다.',
  errors: [
    { bug: '숫자를 바꿨는데 변화가 없다.', fix: '⊕를 누르지 않고 다른 블록의 숫자를 바꾼 경우. 버튼으로 이동 블록의 vx, vy를 바꿔야 한다.' },
    { bug: '너무 빨라서 조종이 어렵다.', fix: '게임이 어려워질 수 있다. 80~200 사이가 조종하기 좋다(게임 밸런스).' }
  ],
  bonus: { q: '좌우는 빠르게(200), 위아래는 느리게(50) 움직이도록 바꿔 보자.', a: [['controller', '{mySprite} 를 버튼으로 이동, vx (200) vy (50)']] }
},
{
  no: 4, id: 'M04', title: '원하는 위치에 배치', en: 'SET THE POSITION', key: 'x, y 좌표', tier: 'core', day: 1, level: 1,
  path: '스프라이트 → 물리 → 위치 설정', npc: 'dev',
  goal: '게임 화면의 x, y 좌표를 이해하고 스프라이트를 원하는 위치에 놓을 수 있다.',
  problem: '게임이 시작되면 슬라임이 화면 왼쪽 아래(x 20, y 100)에서 출발하게 하라!',
  guide: [
    { cat: 'sprites', block: 'mySprite 위치 설정 x 0 y 0', where: '버튼으로 이동 블록 아래' },
    { block: 'x, y 칸', edit: 'x = 20, y = 100 입력 (화면 크기: 가로 160, 세로 120)' }
  ],
  tree: [['^loops', '시작하면', [
    ['~variables', '{mySprite} 에 «sprites|스프라이트 [img:slime] 종류 <Player>» 저장'],
    ['~controller', '{mySprite} 를 버튼으로 이동, vx (150) vy (150)'],
    ['!sprites', '{mySprite} 위치 설정 x (20) y (100)']
  ]]],
  code: 'basic-missions/M04.ts', result: 'M04',
  resultText: '슬라임이 왼쪽 아래에서 시작한다. x가 커지면 오른쪽, y가 커지면 아래쪽이다.',
  errors: [
    { bug: 'y를 100으로 했는데 위쪽에 나타났다고 생각했다.', fix: '게임 화면은 위쪽이 y=0이다. 수학 그래프와 반대로, 아래로 갈수록 y가 커진다.' },
    { bug: '스프라이트가 화면 밖으로 사라졌다.', fix: 'x는 0~160, y는 0~120 사이 값을 쓴다. 위치는 스프라이트의 가운데 점 기준이다.' }
  ],
  bonus: { q: '슬라임을 화면 오른쪽 위 구석에 배치하려면 x, y는 몇일까?', a: [['sprites', '{mySprite} 위치 설정 x (150) y (10)']] }
},
{
  no: 5, id: 'M05', title: '화면 밖으로 나가지 않기', en: 'STAY IN SCREEN', key: '스프라이트 속성', tier: 'core', day: 1, level: 1,
  path: '스프라이트 → 효과 → 화면에 머무르기', npc: 'dev',
  goal: '스프라이트 속성(화면에 머무르기)을 켜고 끌 수 있다.',
  problem: '아무리 방향키를 눌러도 슬라임이 화면 밖으로 나가지 못하게 막아라!',
  guide: [
    { cat: 'sprites', block: 'mySprite 화면에 머무르기 기능 켜기', where: '위치 설정 블록 아래' },
    '한쪽 방향키를 계속 눌러 벽에서 멈추는지 확인하기'
  ],
  tree: [['^loops', '시작하면', [
    ['~controller', '{mySprite} 를 버튼으로 이동, vx (150) vy (150)'],
    ['~sprites', '{mySprite} 위치 설정 x (20) y (100)'],
    ['!sprites', '{mySprite} 화면에 머무르기 기능 <켜기>']
  ]]],
  code: 'basic-missions/M05.ts', result: 'M05',
  resultText: '화면 가장자리에 닿으면 더 이상 나가지 않고 멈춘다.',
  errors: [
    { bug: '그래도 화면 밖으로 나간다.', fix: '드롭다운이 "끄기"로 되어 있지 않은지, 변수 칸이 mySprite인지 확인.' }
  ],
  bonus: { q: '화면에 머무르기 대신 "벽에 닿으면 튕기기"를 켜고, 속도 설정으로 슬라임이 스스로 튕겨 다니게 해 보자.', a: [['sprites', '{mySprite} 속도 설정 vx (50) vy (40)'], ['sprites', '{mySprite} 벽에 닿으면 튕기기 기능 <켜기>']] }
},
{
  no: 6, id: 'M06', title: '보물 획득하기', en: 'GET THE TREASURE', key: '충돌(겹침) 이벤트', tier: 'core', day: 1, level: 2,
  path: '스프라이트 → 오버랩 → 닿았을 때', npc: 'hero',
  goal: '두 스프라이트가 겹쳤을 때 실행되는 충돌 이벤트를 만들 수 있다.',
  problem: '슬라임이 간식(Food)에 닿으면 간식이 사라지게 만들어라!',
  guide: [
    { cat: 'sprites', block: 'mySprite 에 스프라이트 ▢ 종류 Player 저장', where: '시작하면 맨 아래', edit: '변수 이름을 snack으로 바꾸고(드롭다운 → 새 변수), 종류를 Food로, 갤러리에서 햄버거 선택' },
    { cat: 'sprites', block: '위치 설정', where: '그 아래', edit: 'snack, x 120, y 30' },
    { cat: 'sprites', block: '스프라이트 종류 Player … 와 닿았을 때', where: '작업 공간의 <b>빈 곳</b>에 따로 놓기', edit: '두 번째 종류를 Food로 바꾸기' },
    { cat: 'sprites', block: 'mySprite 삭제', where: '닿았을 때 블록 안', edit: 'mySprite 칸에 이벤트의 otherSprite를 끌어다 넣기' }
  ],
  tree: [
    ['^sprites', '스프라이트 종류 <Player> {스프라이트} 가 스프라이트 종류 <Food> {otherSprite} 와 닿았을 때', [
      ['!sprites', '{otherSprite} 삭제 ⊕']
    ]],
    ['^loops', '시작하면', [
      ['~sprites', '{mySprite} 화면에 머무르기 기능 <켜기>'],
      ['!variables', '{snack} 에 «sprites|스프라이트 [gal:food.smallBurger] 종류 <Food>» 저장'],
      ['!sprites', '{snack} 위치 설정 x (120) y (30)']
    ]]
  ],
  code: 'basic-missions/M06.ts', result: 'M06',
  resultText: '슬라임을 움직여 햄버거에 닿게 하면 햄버거가 사라진다.',
  errors: [
    { bug: '닿아도 아무 일도 없다.', fix: '닿았을 때 블록의 종류가 Player / Food인지 확인. 간식의 종류를 Player로 만들면 이벤트가 실행되지 않는다.' },
    { bug: '슬라임이 사라진다!', fix: '삭제 블록에 스프라이트(나 자신)를 넣었다. otherSprite(상대방)를 넣어야 한다.' }
  ],
  bonus: { q: '간식이 사라질 때 효과가 보이도록 삭제 블록의 ⊕를 눌러 효과를 골라 보자.', a: [['sprites', '{otherSprite} 삭제 ⊖ <불> 효과 (500) ms']] }
},
{
  no: 7, id: 'M07', title: '점수 올리기', en: 'SCORE UP', key: '점수 변수', tier: 'core', day: 1, level: 2,
  path: '정보 → 점수 변화 값', npc: 'hero',
  goal: '점수 블록으로 게임 점수를 바꾸고 화면에 표시할 수 있다.',
  problem: '간식을 먹을 때마다 점수가 1점씩 올라가게 만들어라!',
  guide: [
    { cat: 'info', block: '점수 변화 값 1', where: '닿았을 때 블록 안, 삭제 블록 <b>아래</b>' },
    '점수 블록을 처음 쓰면 화면 오른쪽 위에 점수판이 자동으로 나타난다'
  ],
  tree: [['^sprites', '스프라이트 종류 <Player> {스프라이트} 가 스프라이트 종류 <Food> {otherSprite} 와 닿았을 때', [
    ['~sprites', '{otherSprite} 삭제 ⊕'],
    ['!info', '점수 변화 값 (1)']
  ]]],
  code: 'basic-missions/M07.ts', result: 'M07',
  resultText: '간식을 먹으면 오른쪽 위 점수가 1이 된다.',
  errors: [
    { bug: '점수가 1이 아니라 여러 점 오른다.', fix: '간식을 삭제하지 않으면 겹쳐 있는 동안 계속 점수가 오를 수 있다. 삭제하거나 위치를 옮겨야 한다.' },
    { bug: '점수판이 안 보인다.', fix: '점수 블록이 시작하면 안에 있으면 처음 한 번만 실행된다. 닿았을 때 블록 안에 있어야 한다.' }
  ],
  bonus: { q: '간식 하나에 5점씩 얻도록 바꿔 보자.', a: [['info', '점수 변화 값 (5)']] }
},
{
  no: 8, id: 'M08', title: '무작위 위치에 아이템 배치', en: 'RANDOM SPAWN', key: '난수(랜덤)', tier: 'core', day: 1, level: 2,
  path: '계산 → 정수 랜덤값', npc: 'hero',
  goal: '난수 블록으로 아이템을 매번 다른 위치에 나타나게 할 수 있다.',
  problem: '간식을 먹으면 사라지는 대신, 화면의 아무 곳으로 순간이동하게 만들어라!',
  guide: [
    { block: '닿았을 때 안의 삭제 블록', where: '왼쪽 블록 목록으로 끌어다 버리기(삭제)' },
    { cat: 'sprites', block: 'mySprite 위치 설정', where: '닿았을 때 안, 점수 블록 아래', edit: '변수 칸에 otherSprite 넣기' },
    { cat: 'math', block: '0 부터 10 까지의 정수 랜덤값', where: 'x 칸과 y 칸에 하나씩 끼우기', edit: 'x: 10 ~ 150, y: 10 ~ 110' }
  ],
  tree: [['^sprites', '스프라이트 종류 <Player> {스프라이트} 가 스프라이트 종류 <Food> {otherSprite} 와 닿았을 때', [
    ['~info', '점수 변화 값 (1)'],
    ['!sprites', '{otherSprite} 위치 설정 x «math|(10) 부터 (150) 까지의 정수 랜덤값» y «math|(10) 부터 (110) 까지의 정수 랜덤값»']
  ]]],
  code: 'basic-missions/M08.ts', result: 'M08',
  resultText: '간식을 먹을 때마다 간식이 예측할 수 없는 새 위치로 이동하고 점수가 오른다.',
  errors: [
    { bug: '간식이 화면 가장자리에 반쯤 잘려 나온다.', fix: '범위를 0~160이 아니라 10~150처럼 가장자리를 조금 남긴다.' },
    { bug: '가끔 1번에 2점이 오른다.', fix: '새 위치가 우연히 슬라임 바로 위일 수 있다. 정상 동작이지만, 범위를 바꾸거나 슬라임과 거리를 두는 규칙을 생각해 볼 수 있다.' }
  ],
  bonus: { q: '시작할 때 간식의 첫 위치도 랜덤으로 바꿔 보자.', a: [['sprites', '{snack} 위치 설정 x «math|(10) 부터 (150) 까지의 정수 랜덤값» y «math|(10) 부터 (110) 까지의 정수 랜덤값»']] }
},
{
  no: 9, id: 'M09', title: '30초 타임어택', en: '30 SEC TIME ATTACK', key: '카운트다운', tier: 'core', day: 1, level: 2,
  path: '정보 → 카운트다운', npc: 'hero',
  goal: '카운트다운과 종료 이벤트로 제한 시간이 있는 게임을 만들 수 있다.',
  problem: '30초 안에 간식을 최대한 많이 먹는 MONSTER SNACK HUNT를 완성하라!',
  guide: [
    { cat: 'info', block: '카운트다운 시작 10 (s)', where: '시작하면 맨 아래', edit: '10 → 30' },
    { cat: 'info', block: '카운트다운 종료 시', where: '작업 공간 빈 곳' },
    { cat: 'game', block: '게임 오버 승리', where: '카운트다운 종료 시 안', edit: '시간이 끝나면 점수가 기록되는 "승리" 화면' }
  ],
  tree: [
    ['^info', '카운트다운 종료 시', [['!game', '게임 오버 <승리>']]],
    ['^loops', '시작하면', [
      ['~variables', '{snack} 에 «sprites|스프라이트 [gal:food.smallBurger] 종류 <Food>» 저장'],
      ['!info', '카운트다운 시작 (30) (s)']
    ]]
  ],
  code: 'basic-missions/M09.ts', result: 'M09',
  resultText: '오른쪽 위에 30.00부터 줄어드는 타이머가 보이고, 0이 되면 YOU WIN과 점수·최고 점수가 표시된다.',
  errors: [
    { bug: '카운트다운 종료 시 블록이 없으면?', fix: '자동으로 "게임 오버(패배)" 화면이 나온다. 승리 화면을 원하면 이벤트를 직접 만든다.' },
    { bug: '타이머가 시작하자마자 끝난다.', fix: '숫자 단위가 초(s)이다. 30을 0.3 등으로 쓰지 않았는지 확인.' }
  ],
  bonus: { q: '간식을 먹을 때마다 시간이 2초 늘어나게 해 보자. (정보 → 카운트다운 변경 기준)', a: [['info', '카운트다운 변경 기준 (2) (초)']] }
},
{
  no: 10, id: 'M10', title: '하트 3개 설정', en: 'THREE HEARTS', key: '체력과 게임 상태', tier: 'advanced', day: 3, level: 6,
  path: '정보 → 생명 / 스프라이트 → 추적', npc: 'robot',
  goal: '생명(체력) 블록과 적 충돌 이벤트로 게임 상태를 관리할 수 있다.',
  problem: '하트 3개로 시작하고, 슬라임을 쫓아오는 유령에 닿을 때마다 하트가 1개씩 줄게 만들어라!',
  guide: [
    { cat: 'info', block: '생명치 정하기 3', where: '시작하면 안' },
    { cat: 'sprites', block: 'mySprite 에 스프라이트 ▢ 종류 Player 저장', where: '시작하면 안', edit: '변수 ghost, 종류 Enemy' },
    { cat: 'sprites', block: 'myEnemy 가 mySprite 를 추적', where: '그 아래', edit: 'ghost 가 mySprite 를 추적, 속도 30' },
    { cat: 'sprites', block: '…와 닿았을 때', where: '빈 곳', edit: 'Player 와 Enemy' },
    { cat: 'info', block: '생명치 변화 값 -1', where: '닿았을 때 안' },
    { cat: 'scene', block: '카메라 흔들기', where: '그 아래' },
    { cat: 'sprites', block: '위치 설정', where: '그 아래', edit: 'otherSprite 를 x 랜덤, y 10 으로 (유령을 멀리 보내 연속 충돌 막기)' }
  ],
  tree: [
    ['^sprites', '스프라이트 종류 <Player> {스프라이트} 가 스프라이트 종류 <Enemy> {otherSprite} 와 닿았을 때', [
      ['!info', '생명치 변화 값 (-1)'],
      ['!scene', '카메라 흔들기 픽셀 (4) 시간 <300> ms'],
      ['!sprites', '{otherSprite} 위치 설정 x «math|(10) 부터 (150) 까지의 정수 랜덤값» y (10)']
    ]],
    ['^loops', '시작하면', [
      ['!info', '생명치 정하기 (3)'],
      ['!variables', '{ghost} 에 «sprites|스프라이트 [img:ghost] 종류 <Enemy>» 저장'],
      ['!sprites', '{ghost} 위치 설정 x (150) y (10)'],
      ['!sprites', '{ghost} 가 {mySprite} 를 추적 속도 (30)']
    ]]
  ],
  code: 'basic-missions/M10.ts', result: 'M10',
  resultText: '왼쪽 위에 하트 3개가 보이고, 유령이 슬라임을 천천히 쫓아온다. 닿으면 하트가 줄고 0개가 되면 게임 오버.',
  errors: [
    { bug: '한 번 닿았는데 하트가 한꺼번에 다 사라진다.', fix: '유령이 계속 겹쳐 있으면 이벤트가 다시 실행된다. 유령 위치를 옮기거나, 일시 중지(1000ms)로 무적 시간을 준다.' },
    { bug: '하트가 안 보인다.', fix: '생명치 정하기 블록을 시작하면 안에 넣어야 하트가 표시된다.' }
  ],
  bonus: { q: '생명이 0이 되면 "게임 오버(패배)" 대신 메시지를 띄우고 끝내 보자. (정보 → 생명치가 0일 때)', a: [['^info', '생명치가 0일 때', [['game', '게임 오버 <패배>']]]] }
},
{
  no: 11, id: 'M11', title: 'A 버튼으로 발사하기', en: 'FIRE WITH A', key: '버튼 이벤트와 발사체', tier: 'advanced', day: 3, level: 5,
  path: '컨트롤러 → A 버튼 누를 때 / 스프라이트 → 발사체', npc: 'robot',
  goal: '버튼 이벤트가 언제 실행되는지 알고, 발사체를 만들 수 있다.',
  problem: 'A 버튼(스페이스)을 누르면 우주선에서 레이저가 위로 발사되고, 외계인을 맞히면 점수를 얻게 하라!',
  guide: [
    { cat: 'controller', block: 'A 버튼 누를 때', where: '작업 공간 빈 곳' },
    { cat: 'sprites', block: 'projectile 에 발사체 ▢ 를 mySprite 에서 속도 vx vy 저장', where: 'A 버튼 누를 때 안', edit: '변수 laser, 위치 ship, vx 0, vy -150 (위쪽은 음수!)' },
    { cat: 'sprites', block: '…와 닿았을 때', where: '빈 곳', edit: 'Projectile 과 Enemy' },
    { cat: 'sprites', block: '삭제', where: '닿았을 때 안', edit: '스프라이트(레이저) 삭제' },
    { cat: 'info', block: '점수 변화 값 1', where: '그 아래' },
    { cat: 'sprites', block: '위치 설정', where: '그 아래', edit: 'otherSprite를 x 랜덤, y 20 (외계인 재등장)' }
  ],
  tree: [
    ['^controller', '<A> 버튼 <누를 때>', [
      ['!sprites', '{laser} 에 발사체 [img:laser] 를 {ship} 에서 속도 vx (0) vy (-150) 저장']
    ]],
    ['^sprites', '스프라이트 종류 <Projectile> {스프라이트} 가 스프라이트 종류 <Enemy> {otherSprite} 와 닿았을 때', [
      ['!sprites', '{스프라이트} 삭제 ⊕'],
      ['!info', '점수 변화 값 (1)'],
      ['!sprites', '{otherSprite} 위치 설정 x «math|(10) 부터 (150) 까지의 정수 랜덤값» y (20)']
    ]]
  ],
  code: 'basic-missions/M11.ts', result: 'M11',
  resultText: '스페이스를 누를 때마다 레이저가 한 발씩 위로 날아간다. 화면 밖으로 나간 레이저는 자동으로 사라진다.',
  errors: [
    { bug: '레이저가 아래로 날아간다.', fix: '게임 화면은 아래가 +y이다. 위로 쏘려면 vy를 음수(-150)로.' },
    { bug: '버튼을 누르고 있어도 한 발만 나간다.', fix: '"누를 때" 이벤트는 누르는 순간 한 번 실행된다. 연사는 게임 업데이트 + "A 버튼 누름" 조건으로 만든다(심화).' }
  ],
  bonus: { q: 'B 버튼을 누르면 레이저 2발이 대각선(vx -50, 50)으로 나가게 해 보자.', a: [['^controller', '<B> 버튼 <누를 때>', [['sprites', '{laser} 에 발사체 [img:laser] 를 {ship} 에서 속도 vx (-50) vy (-150) 저장'], ['sprites', '{laser} 에 발사체 [img:laser] 를 {ship} 에서 속도 vx (50) vy (-150) 저장']]]] }
},
{
  no: 12, id: 'M12', title: '목표 점수에 도달하면 승리', en: 'REACH THE GOAL', key: '조건문과 종료', tier: 'advanced', day: 3, level: 6,
  path: '논리 → 만약 ~ 이면 / 게임 → 게임 오버', npc: 'robot',
  goal: '조건문으로 목표 점수에 도달했는지 검사하고 게임을 끝낼 수 있다.',
  problem: '외계인을 맞혀 점수가 10점 이상이 되면 YOU WIN! 화면이 나오게 하라!',
  guide: [
    { cat: 'logic', block: '만약 참 이면', where: '닿았을 때 블록 안 맨 아래' },
    { cat: 'logic', block: '0 = 0 비교', where: '"참" 자리에 끼우기', edit: '= 를 ≥ 로 바꾸기' },
    { cat: 'info', block: '현재 점수', where: '비교 블록 왼쪽 칸', edit: '오른쪽 칸은 10' },
    { cat: 'game', block: '게임 오버 승리', where: '만약 블록 안' }
  ],
  tree: [['^sprites', '스프라이트 종류 <Projectile> {스프라이트} 가 스프라이트 종류 <Enemy> {otherSprite} 와 닿았을 때', [
    ['~sprites', '{스프라이트} 삭제 ⊕'],
    ['~info', '점수 변화 값 (1)'],
    ['~sprites', '{otherSprite} 위치 설정 x «math|(10) 부터 (150) 까지의 정수 랜덤값» y (20)'],
    ['!logic', '만약 ⟪logic|«info|현재 점수» <≥> (10)⟫ 이면', [['!game', '게임 오버 <승리>']]]
  ]]],
  code: 'basic-missions/M12.ts', result: 'M12',
  resultText: '10번째 명중과 동시에 YOU WIN! 화면과 점수가 나온다.',
  errors: [
    { bug: '점수가 10점을 넘었는데도 끝나지 않는다.', fix: '만약 블록이 시작하면 안에 있으면 처음 한 번만 검사한다. 점수가 바뀌는 닿았을 때 블록 안에 있어야 한다.' },
    { bug: '= 10 으로 했더니 가끔 안 끝난다.', fix: '점수가 한 번에 2점 이상 오르면 10을 건너뛸 수 있다. ≥ (크거나 같다)를 쓰는 것이 안전하다.' }
  ],
  bonus: { q: '정보 → "점수 100 일 때" 이벤트 블록으로 같은 기능을 더 짧게 만들 수 있을까?', a: [['^info', '점수 (10) 일 때', [['game', '게임 오버 <승리>']]]] }
}
];

/* MONSTER SNACK HUNT 완성 블록 (DAY 1 LEVEL 02 결과물) */
window.AQ_SNACK_TREE = [
  ['^info', '카운트다운 종료 시', [['game', '게임 오버 <승리>']]],
  ['^sprites', '스프라이트 종류 <Player> {스프라이트} 가 스프라이트 종류 <Food> {otherSprite} 와 닿았을 때', [
    ['info', '점수 변화 값 (1)'],
    ['sprites', '{otherSprite} 위치 설정 x «math|(10) 부터 (150) 까지의 정수 랜덤값» y «math|(10) 부터 (110) 까지의 정수 랜덤값»']
  ]],
  ['^loops', '시작하면', [
    ['game', '타이틀 표시 "MONSTER SNACK HUNT" "Eat snacks for 30 sec!"'],
    ['scene', '배경색 설정 <하늘색>'],
    ['variables', '{mySprite} 에 «sprites|스프라이트 [img:slime] 종류 <Player>» 저장'],
    ['controller', '{mySprite} 를 버튼으로 이동, vx (150) vy (150)'],
    ['sprites', '{mySprite} 위치 설정 x (20) y (100)'],
    ['sprites', '{mySprite} 화면에 머무르기 기능 <켜기>'],
    ['variables', '{snack} 에 «sprites|스프라이트 [gal:food.smallBurger] 종류 <Food>» 저장'],
    ['sprites', '{snack} 위치 설정 x «math|(10) 부터 (150) 까지의 정수 랜덤값» y «math|(10) 부터 (110) 까지의 정수 랜덤값»'],
    ['info', '카운트다운 시작 (30) (s)']
  ]]
];
