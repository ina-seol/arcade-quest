/* ARCADE QUEST — 5일 10차시 슬라이드 구성 */
window.AQ_DAYS = [
  { stage: 'OPENING', en: 'ARCADE QUEST', ko: '캠프 오리엔테이션', levels: [], cast: ['dev'], story: '' },
  { stage: 'STAGE 1', en: 'TRAINING', ko: '개발자 훈련소 — MakeCode Arcade 기초', levels: [1, 2], cast: ['dev', 'slime', 'snack'],
    story: '신입 개발자 여러분, 환영합니다! 오늘은 게임 엔진 MakeCode Arcade의 사용법을 익히고, 첫 번째 미니게임 MONSTER SNACK HUNT를 출시합니다.' },
  { stage: 'STAGE 2', en: 'DUNGEON', ko: '던전 탐험 — 미로 탈출 어드벤처', levels: [3, 4], cast: ['hero', 'key', 'ghost', 'exit'],
    story: '저주받은 던전에 모험가가 갇혔다! 타일맵으로 던전을 설계하고, 열쇠 3개를 모아야 열리는 탈출 시스템을 코딩하라.' },
  { stage: 'STAGE 3', en: 'GALAXY', ko: '우주 탐험 — 우주 슈팅 게임', levels: [5, 6], cast: ['ship', 'laser', 'alien', 'boss'],
    story: '은하 방어선에 외계 소행성 떼가 몰려온다! 우주선, 레이저, 적 생성, 체력과 점수 시스템을 만들고 게임 밸런스를 맞춰라.' },
  { stage: 'STAGE 4', en: 'CREATE', ko: '게임 제작 공방 — 자율 게임 기획·개발', levels: [7, 8], cast: ['hammer', 'scroll', 'gamepad'],
    story: '이제 여러분이 게임 디렉터! 6가지 장르 템플릿을 참고해 기획서를 쓰고, 나만의 규칙과 기능을 가진 게임을 개발한다.' },
  { stage: 'STAGE 5', en: 'FESTIVAL', ko: '게임 페스티벌 — 완성과 출시', levels: [9, 10], cast: ['trophy', 'star', 'coin'],
    story: '출시일이 다가왔다! 버그를 잡고, 친구들의 테스트로 게임을 다듬은 뒤, ARCADE FESTIVAL에서 서로의 게임을 체험한다.' }
];

(function () {
  var S = [];
  function add(o) { S.push(o); }
  function ul(a) { return '<ul>' + a.filter(Boolean).map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>'; }
  function box(title, html, cls) { return '<div class="pframe ' + (cls || '') + ' pad"><div class="panel-title">' + title + '</div>' + html + '</div>'; }
  function blk(tree, size) { return window.AQ_renderBlocks(tree, size); }
  function px(n, s) { return '<i data-art="' + n + '" style="display:inline-block;width:' + (s || 48) + 'px;height:' + (s || 48) + 'px;vertical-align:middle"></i>'; }
  var BOARD = window.AQ_EDITION === 'board';
  var PAD = !BOARD; // 기본판 = USB 게임패드 수업
  function gs(a) { return '<ol class="gsteps">' + a.map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('') + '</ol>'; }
  var who = { t: '<span class="who t">교사</span>', s: '<span class="who s">학생</span>' };

  /* ================================================================ OPENING */
  add({ type: 'title', day: 0, id: 'title', title: 'PRESS START' });
  add({ type: 'worldmap', day: 0, id: 'map', title: 'WORLD MAP' });
  add({ type: 'text', day: 0, id: 'camp', sec: 'CAMP GUIDE', title: '5일 동안 게임 개발자가 된다!',
    body: box('QUEST OVERVIEW', ul(['<b>5일 · 10 LEVEL · 하루 40분 + 쉬는 시간 10분 + 40분</b>', (BOARD ? '<b>매 차시 BOARD TIME: 레트로 아케이드 보드로 진짜 게임기 플레이 테스트</b>' : PAD ? '<b>PAD TIME: 내 게임패드를 꽂고 진짜 게임기처럼 플레이</b>' : null), 'DAY 1 기초 훈련 → DAY 2 던전 게임 → DAY 3 우주 슈팅 → DAY 4 나만의 게임 기획·개발 → DAY 5 출시 & 페스티벌', '도구: Microsoft MakeCode Arcade (블록 코딩)', '제출: Google Classroom (매일 1개 과제)'])) +
      box('RULES OF THE GUILD', ul(['미션 성공·퀴즈 정답·체크리스트 완료 → <b style="color:var(--gold)">EXP 획득</b>', '막히면 ① BLOCK GUIDE 다시 보기 → ② 짝에게 묻기 → ③ 손 들기', '매 차시 끝 5분: 💾 저장 → 클래스룸 제출', '생성형 AI는 사용하지 않아요. 내 손으로 직접 만든 게임이 진짜 실력!'], 'dark')),
    side: '<div class="inv">' + ['dev', 'slime', 'hero', 'key', 'ship', 'alien', 'boss', 'heart', 'coin', 'crystal', 'trophy', 'gamepad'].map(function (a) { return '<div class="slot">' + px(a, 56) + '</div>'; }).join('') + '</div><p class="note">이번 캠프에서 만나는 캐릭터와 아이템</p>' });
  add({ type: 'text', day: 0, id: 'howto', sec: 'HOW TO USE', title: '이 교재 사용법',
    body: box('전자칠판 (교사)', ul(['<span class="kbd">→</span> <span class="kbd">←</span> 슬라이드 이동 · <span class="kbd">F</span> 전체 화면 · <span class="kbd">T</span> 목차 · <span class="kbd">M</span> 월드맵', '<span class="kbd">C</span> PIXEL CODE BOOK · <span class="kbd">Q</span> CODE CHALLENGE · 오른쪽 위 시계 = 활동 타이머', 'BONUS 정답·해결 방법은 버튼을 눌러야 보여요 (수업 진행용 가림 기능)'])) +
      box('크롬북 (학생)', ul(['클래스룸의 교재 링크로 같은 페이지 열기', '왼쪽: 교재 / 오른쪽: MakeCode (창 2개 나란히: 창 끌어서 화면 양쪽 끝에 붙이기)', 'BLOCK GUIDE를 보며 MakeCode <b>블록</b>으로 직접 조립 (정답도 블록 그림으로 확인)', '체크리스트와 위치는 이 크롬북에만 저장(개인정보 저장 없음)'], 'dark')),
    side: '<div class="pframe pad center" style="gap:10px">' + px('gamepad', 120) + '<p style="font-size:33px">BLOCK GUIDE 읽는 법</p>' + blk([['^loops', '시작하면', [['~sprites', '{mySprite} 위치 설정 x (20) y (100)'], ['!sprites', '{mySprite} 화면에 머무르기 기능 <켜기>']]]]) + '<p class="note">흐린 블록 = 이미 있는 블록<br>금색 테두리 NEW = 이번에 넣을 블록</p></div>' });
  add({ type: 'text', day: 0, id: 'tour', sec: 'MAKECODE TOUR', title: 'MakeCode Arcade 화면 둘러보기',
    body: '<div class="grid2">' + [['① 시뮬레이터', '왼쪽 게임기. 블록을 바꾸면 자동으로 다시 실행. 화면 클릭 후 키보드로 조작 (방향키/WASD, A=스페이스, B=엔터)'], ['② 블록 카테고리', '스프라이트(파랑), 컨트롤러(주황), 게임(보라), 장면(남색), 정보(분홍), 반복(초록), 논리(하늘), 변수(빨강), 계산(보라)…'],
      ['③ 작업 공간', '블록을 끌어다 조립하는 곳. "시작하면" 블록 안에 끼운 블록만 처음에 실행'], ['④ 블록 탭', '위쪽 탭이 <b>블록</b>인지 확인! 우리 캠프는 블록으로만 만들어요 (JavaScript 탭은 쓰지 않아요)'],
      ['⑤ 저장 💾', '아래 이름 칸 + 디스크 버튼 → 게임이 들어 있는 PNG 파일 다운로드'], ['⑥ 홈 → 가져오기', '저장한 PNG를 다시 불러와 이어서 만들기']].map(function (x) { return '<div class="card pframe dark"><h4>' + x[0] + '</h4><p>' + x[1] + '</p></div>'; }).join('') + '</div>',
    side: box('카테고리 색 = 블록 색', '<div class="row" style="flex-wrap:wrap;gap:8px">' + ['sprites', 'controller', 'game', 'music', 'scene', 'info', 'loops', 'logic', 'variables', 'math'].map(function (c) { return window.AQ_catChip(c); }).join('') + '</div><p class="note" style="margin-top:10px">교재 BLOCK GUIDE의 색 칩을 보고 같은 색 카테고리를 여세요. 함수·배열·이미지는 [고급] 아래에 있어요.</p><p style="margin-top:12px"><a class="pbtn sky" href="https://arcade.makecode.com/" target="_blank" rel="noopener">arcade.makecode.com 열기 ↗</a></p>', 'dark') });
  add({ type: 'text', day: 0, id: 'savehow', sec: 'SAVE POINT', title: '저장 · 불러오기 · 제출 약속',
    body: box('💾 저장 (매 차시 끝!)', '<ol class="gsteps">' + window.AQ_SAVE_GUIDE.save.map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('') + '</ol>') + box('📂 불러오기', '<ol class="gsteps">' + window.AQ_SAVE_GUIDE.load.map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('') + '</ol>', 'dark'),
    side: box('🔗 공유 링크 (학교 정책에 따라)', ul(window.AQ_SAVE_GUIDE.share), 'dark') + '<div class="achv">' + px('lock', 40) + '<span>개인정보 보호: 게임 이름·말풍선·그림에 실명, 학교, 연락처를 넣지 않기</span></div><p class="note">' + window.AQ_SAVE_GUIDE.policy + '</p>' });

  /* ================================================================ DAY 1 */
  /* ---------------------------------------------------------------- BOARD EDITION: 보드 오리엔테이션 */
  if (BOARD) {
  add({ type: 'text', day: 0, id: 'bdhello', sec: 'BOARD EDITION', title: '내 손 안의 게임기 — 레트로 아케이드 보드',
    body: '<div class="grid2">' + [['① 컬러 화면', 'MakeCode 시뮬레이터와 같은 크기의 작은 화면. 내 게임이 여기서 돌아가요'], ['② 방향 버튼 ↑↓←→', '키보드 방향키 대신 진짜 버튼으로 캐릭터를 움직여요'],
      ['③ A · B 버튼', '시뮬레이터의 A(스페이스) · B(엔터)와 같은 버튼'], ['④ micro:bit V2', '보드의 두뇌. 보드 위 슬롯에 꽂아요. <b>V2만 됩니다</b> (V1은 안 돼요)'],
      ['⑤ USB 단자 (micro:bit)', '크롬북과 연결해 게임을 넣는 곳. 연결하면 파일 앱에 MICROBIT 드라이브가 생겨요'], ['⑥ 전원 스위치 · 리셋', '스위치로 켜고 끄기. 리셋 버튼 = 게임 처음부터 다시']].map(function (x) { return '<div class="card pframe dark"><h4>' + x[0] + '</h4><p>' + x[1] + '</p></div>'; }).join('') + '</div>',
    side: '<div class="pframe pad center" style="gap:10px">' + px('board', 150) + '<p style="font-size:33px">micro:bit 레트로 아케이드 PRO<br>+ micro:bit V2</p><p class="note">시뮬레이터에서 만들고 → 보드로 옮겨 → 진짜 게임기로 플레이!</p></div>' +
      box('이번 캠프의 보드 시간', ul(['매 차시 <b>BOARD TIME</b> 5~7분', '2인 1대: <b>드라이버</b>(게임 넣기) · <b>테스터</b>(플레이) — 게임마다 역할 바꾸기', '1인 1대라면 혼자 두 역할 모두!']), 'dark') });
  add({ type: 'text', day: 0, id: 'bdrule', sec: 'BOARD EDITION', title: '보드 사용 약속 — 게임기를 지켜라!',
    body: box('SAFETY RULES', ul(['보드는 <b>두 손으로</b> 잡고, 책상 가운데에 두기 (떨어뜨리면 화면이 깨져요)', 'micro:bit를 꽂거나 뺄 때는 <b>전원을 끄고</b> 천천히 똑바로', 'USB 케이블은 선이 아니라 <b>머리 부분</b>을 잡고 빼기', '건전지 칸은 열지 않기 — 전원이 안 켜지면 선생님께', '물·음료는 보드 근처에 두지 않기', '버튼은 손가락으로만! 연필·펜으로 누르지 않기'])) +
      box('끝날 때 (매 차시)', ul(['① 전원 OFF → ② 케이블 정리 → ③ 보드 번호 확인 → ④ 반납 바구니']), 'dark'),
    side: '<div class="pframe pad center" style="gap:12px">' + px('board', 120) + px('lock', 64) + '<p style="font-size:33px">보드에는 번호가 있어요.<br>매일 <b style="color:var(--gold)">같은 번호</b> 보드를 써요.</p></div><div class="achv">' + px('heart', 40) + '<span>망가졌거나 이상하면 숨기지 말고 바로 알리기 — 혼나지 않아요!</span></div>' });
  add({ type: 'text', day: 0, id: 'bdflash', sec: 'BOARD EDITION', title: '보드에 게임 넣기 — FLASH 5단계',
    body: box('⚡ FLASH (게임 넣기)', gs(['<b>(처음 한 번만)</b> MakeCode 오른쪽 위 ⚙ → <b>정보</b>(About) → <b>실험</b>(Experiments) → <b>Experimental Hardware</b>를 Enabled로', 'micro:bit V2를 보드에 꽂고, USB 케이블로 크롬북과 연결 → 파일 앱에 <b>MICROBIT</b> 드라이브가 보이면 OK', 'MakeCode 왼쪽 아래 <b>다운로드</b> → 하드웨어 목록을 <b>맨 아래까지</b> 내려 <b>N3</b> (micro:bit V2 / Retro Shield) 선택', '파일 앱 → <b>다운로드</b> 폴더의 <b>.hex</b> 파일을 <b>MICROBIT</b> 드라이브로 끌어다 놓기', 'micro:bit 뒷면 불빛이 깜빡이다 멈추면 끝! 보드 전원 켜기 → 게임 시작'])),
    side: box('기억하기', ul(['<b>.hex</b> = 보드에 넣는 파일 (게임기용)', '<b>💾 PNG</b> = 저장·제출·이어서 만들기용 — 매 차시 꼭 따로 저장!', '처음 꽂았을 때 화면이 비어 있는 건 정상: 아직 게임을 안 넣었으니까요', '시뮬레이터에서 먼저 확인 → 그다음 보드로']), 'dark') +
      '<div class="achv">' + px('gamepad', 40) + '<span>다운로드 창에서 하드웨어를 한 번 고르면 다음부터는 바로 .hex가 받아져요.</span></div>' });
  add({ type: 'text', day: 0, id: 'bdfix', sec: 'BOARD EDITION', title: '보드가 이상해요! — TROUBLESHOOTING',
    body: '<table class="mtbl" style="font-size:28px"><tr><th>증상</th><th>먼저 해 볼 것</th></tr>' + [
      ['MICROBIT 드라이브가 안 보여요', '케이블을 끝까지 다시 꽂기 → 다른 USB 포트 → 다른 케이블(충전 전용 케이블은 안 돼요)'],
      ['하드웨어 목록에 N3가 없어요', '⚙ → 정보 → 실험에서 Experimental Hardware가 Enabled인지 확인 후 새로고침'],
      ['화면이 까맣거나 하얘요', '전원 스위치 확인 → 리셋 버튼 → micro:bit가 끝까지 꽂혔는지 (전원 끄고)'],
      ['게임이 느리거나 멈춰요', '스프라이트가 너무 많지 않은지, 화면 밖으로 나간 적·레이저를 삭제하는지 확인'],
      ['화면에 숫자(에러 코드)가 나와요', '숫자를 적어서 선생님께. 020은 메모리 부족 → 스프라이트·이미지 줄이기'],
      ['버튼이 반대로 움직여요', '보드는 정상! vx · vy 부호(+/−)와 방향키 블록을 다시 확인']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td></tr>'; }).join('') + '</table>',
    side: '<div class="pframe pad center" style="gap:10px">' + px('board', 110) + px('bug', 64) + '<p style="font-size:30px">3분 안에 안 되면<br><b style="color:var(--gold)">손 들기</b> → 그동안 시뮬레이터로 계속 개발</p></div>' });
  }
  /* ---------------------------------------------------------------- 기본판: USB 게임패드 */
  if (PAD) {
  add({ type: 'text', day: 0, id: 'pdhello', sec: 'GAMEPAD', title: '게임패드를 꽂으면 진짜 게임기!',
    body: '<div class="grid2">' + [['① 방향 버튼 ↑↓←→', '키보드 방향키 대신 진짜 버튼으로 캐릭터를 움직여요'], ['② A 버튼', '키보드의 스페이스와 같아요. 레이저 발사!'],
      ['③ B 버튼', '키보드의 엔터와 같아요'], ['④ 패드 두 개를 꽂으면', '두 번째 패드는 자동으로 <b>2P(플레이어 2)</b>가 돼요']].map(function (x) { return '<div class="card pframe dark"><h4>' + x[0] + '</h4><p>' + x[1] + '</p></div>'; }).join('') + '</div>' +
      box('이번 캠프의 PAD TIME', ul(['코딩은 키보드로, <b>플레이는 패드로!</b>', '게임을 완성할 때마다 5분씩 패드로 플레이', '마지막 날에는 친구들의 게임을 패드로 체험']), 'dark'),
    side: '<div class="pframe pad center" style="gap:12px">' + px('gamepad', 150) + '<p style="font-size:33px">MakeCode에서 만들고<br>→ 패드를 꽂고<br>→ 바로 플레이!</p></div>' });
  add({ type: 'text', day: 0, id: 'pdplug', sec: 'GAMEPAD', title: '패드 꽂기 3단계',
    body: box('PLUG & PLAY', gs(['패드의 USB를 크롬북에 꽂기', 'MakeCode <b>게임 화면을 한 번 클릭</b>하기', '패드의 <b>아무 버튼이나 한 번 누르기</b> → 이제 움직여요!'])) +
      '<table class="mtbl" style="font-size:28px"><tr><th>이럴 때는</th><th>먼저 해 볼 것</th></tr>' + [
      ['눌러도 반응이 없어요', '게임 화면 클릭 → 아무 버튼 누르기 → 그래도 안 되면 뺐다 꽂고 페이지 새로고침'],
      ['A와 B 자리가 달라요', '고장이 아니에요. 버튼을 하나씩 눌러 A를 찾아요'],
      ['내 캐릭터가 안 움직여요 (패드 2개)', '먼저 연결된 패드가 1P예요. 한 개만 꽂고 새로고침'],
      ['방향 버튼만 안 돼요', '선생님께 알리고 키보드로 계속하기']].map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td></tr>'; }).join('') + '</table>',
    side: box('패드 약속', ul(['선이 아니라 <b>머리 부분</b>을 잡고 빼기', '패드를 던지거나 줄로 돌리지 않기', '매일 <b>같은 번호</b> 패드 쓰기', '끝나면 선을 정리해서 바구니에']), 'dark') + '<div class="pframe pad center">' + px('gamepad', 96) + '</div>' });
  }
  add({ type: 'stage', day: 1, id: 'd1', title: 'STAGE 1 TRAINING' });
  add({ type: 'level', day: 1, lv: 1, id: 'l1', title: 'LEVEL 01 시작', npc: 'dev', speaker: '수석 개발자 픽셀', art: 'slime',
    quest: '어서 와, 신입 개발자! 첫 임무는 간단해. <b>나만의 몬스터를 그려 게임 화면에 소환하고, 방향키로 움직여 봐.</b> 화면 밖으로 도망가지 않게 하는 것도 잊지 말고!' });
  add({ type: 'goals', day: 1, lv: 1, id: 'l1g', title: '학습 목표' });
  add({ type: 'concept', day: 1, lv: 1, id: 'l1c', title: '스프라이트 = 게임 속 모든 캐릭터',
    body: box('SPRITE', '<p>게임 화면에서 <b>움직이고, 부딪히고, 사라지는</b> 그림을 스프라이트라고 해요.</p>' + ul(['플레이어 · 적 · 아이템 · 총알 = 모두 스프라이트', '스프라이트마다 <b>종류(Kind)</b> 이름표가 있어요: Player, Food, Enemy, Projectile', '그림은 16색 픽셀아트, 보통 16×16칸']) ) +
      box('PIXEL ART 미니 실습', ul(['스프라이트 블록의 회색 네모 클릭 → 이미지 편집기', '왼쪽 팔레트에서 색 고르고 칸 칠하기 · 투명(체크무늬)은 안 보이는 칸', '[갤러리] 탭에서 이미 있는 그림을 고를 수도 있어요', '완료(Done) 누르면 블록에 그림이 들어가요']), 'dark'),
    side: '<div class="inv" style="grid-template-columns:repeat(3,1fr)">' + [['slime', 'Player'], ['snack', 'Food'], ['ghost', 'Enemy'], ['laser', 'Projectile'], ['key', 'Food'], ['boss', 'Boss(새 종류)']].map(function (x) { return '<div class="slot">' + px(x[0], 72) + '<span>' + x[1] + '</span></div>'; }).join('') + '</div>' });
  add({ type: 'text', day: 1, lv: 1, id: 'l1start', sec: 'CODE GUIDE — 시작하기', title: 'MakeCode 접속 & 새 프로젝트 만들기',
    body: '<ol class="gsteps" style="font-size:36px">' + ['크롬북 Chrome에서 <b>arcade.makecode.com</b> 접속 (클래스룸 링크 클릭)', '<b>새 프로젝트</b> 버튼 → 이름 <b>MonsterSnackHunt</b> 입력 → <b>생성</b>', '왼쪽 시뮬레이터, 가운데 카테고리, 오른쪽 작업 공간 확인', '작업 공간에 이미 있는 <b>시작하면</b> 블록 찾기 (게임이 시작될 때 1번 실행)', '언어가 영어면: 오른쪽 위 ⚙ → Language → 한국어'].map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('') + '</ol>',
    side: '<div class="pframe dark pad center" style="gap:12px">' + blk([['^loops', '시작하면', []]]) + '<p>모든 게임은 여기서 시작!</p><a class="pbtn" href="https://arcade.makecode.com/" target="_blank" rel="noopener">MakeCode 열기 ↗</a><p class="note">학교 계정 로그인은 선택. 로그인하지 않아도 크롬북 브라우저에 저장되지만, 꼭 PNG로 저장·제출하세요.</p></div>', timer: 5 });
  add({ type: 'mission', day: 1, lv: 1, m: 'M01', exp: 100, title: 'M01 첫 번째 몬스터 소환' });
  add({ type: 'widget', day: 1, lv: 1, id: 'l1xy', sec: 'CONCEPT — 좌표', title: '게임 화면의 좌표 (x, y)', widget: 'coords',
    body: '<p>화면은 <b>가로 160 × 세로 120</b> 픽셀. 왼쪽 위가 (0, 0), <b>오른쪽으로 갈수록 x↑, 아래로 갈수록 y↑</b> — 수학 그래프와 y 방향이 반대예요!</p>' });
  add({ type: 'mission', day: 1, lv: 1, m: 'M02', exp: 100, title: 'M02 몬스터 움직이기' });
  add({ type: 'mission', day: 1, lv: 1, m: 'M03', exp: 100, title: 'M03 달리기 속도 변경' });
  add({ type: 'mission', day: 1, lv: 1, m: 'M04', exp: 100, title: 'M04 원하는 위치에 배치' });
  add({ type: 'mission', day: 1, lv: 1, m: 'M05', exp: 100, title: 'M05 화면 밖으로 나가지 않기' });
  add({ type: 'build', day: 1, lv: 1, id: 'l1b', title: 'BUILD TIME — 기초 코딩 미션', min: 10, timer: 10,
    tasks: ['M01 배경색 + 내가 그린 몬스터 소환', 'M02 방향키로 이동', 'M03 속도 150으로 변경', 'M04 출발 위치 (20, 100)', 'M05 화면에 머무르기 켜기', 'BONUS: 짝의 몬스터를 조종해 보고 칭찬 1가지 말하기'],
    hint: '블록이 회색이면 시작하면 블록 밖에 떨어진 것! 다시 끼워 넣으세요. 블록 색 = 카테고리 색입니다.' });
  add({ type: 'debug', day: 1, lv: 1, id: 'l1d', title: 'DEBUG LAB — 자주 생기는 오류',
    items: [['블록이 회색(흐리게) 보이고 실행되지 않는다', '시작하면 블록 안에 "딸깍" 끼워지지 않았다. 끌어서 홈에 맞춘다.'], ['방향키를 눌러도 몬스터가 안 움직인다', '시뮬레이터 화면을 한 번 클릭해 키보드 입력을 받게 한다.'], ['몬스터가 보이지 않는다', '이미지가 비어 있거나 투명색만 칠했다. 색을 칠한다.'], ['y를 크게 했는데 위로 간다고 생각했다', '화면은 아래로 갈수록 y가 커진다.'], ['다른 스프라이트가 움직인다', '버튼으로 이동 블록의 빨간 변수 칸을 확인한다.']],
    side: '<div class="pframe pad center">' + px('bug', 120) + '<p style="font-size:33px">버그를 찾으면<br><b style="color:var(--gold)">BUG HUNTER</b> EXP +20</p></div>' });
  if (BOARD) add({ type: 'build', day: 1, lv: 1, id: 'bd1', title: 'BOARD TIME 1 — 첫 FLASH!', min: 7, timer: 7, tlabel: 'BOARD TIME',
    tasks: ['(처음 한 번) Experimental Hardware 켜기', '오늘 만든 이동 게임을 N3로 다운로드', '.hex 파일을 MICROBIT 드라이브로 끌어다 놓기', '보드의 진짜 방향 버튼으로 캐릭터 움직이기', '시뮬레이터와 보드의 다른 점 1가지 말하기'],
    hint: '2인 1대라면 드라이버(게임 넣기)와 테스터(플레이)를 정하고, 다음 BOARD TIME에는 역할을 바꿔요. 막히면 목차 → "보드가 이상해요!" 화면.', side: '<div class="pframe pad center">' + px('board', 120) + '</div>' });
  if (PAD) add({ type: 'build', day: 1, lv: 1, id: 'pd1', title: 'PAD TIME 1 — 진짜 버튼으로 첫 조종!', min: 5, timer: 5, tlabel: 'PAD TIME',
    tasks: ['패드 꽂기 → 게임 화면 클릭 → 아무 버튼 누르기', '방향 버튼으로 내 몬스터 움직이기', '화면 네 귀퉁이를 한 바퀴 돌기', '속도를 바꾸고 다시 조종해 보기 — 언제 손맛이 제일 좋나요?'],
    hint: '안 움직이면 목차 → "패드 꽂기 3단계" 화면을 봐요.', side: '<div class="pframe pad center">' + px('slime', 80) + px('gamepad', 110) + '</div>' });
  add({ type: 'clear', day: 1, lv: 1, id: 'l1clear', exp: 200, quiz: [1, 2, 3], checks: ['MakeCode 새 프로젝트를 만들 수 있다', '스프라이트를 만들고 그림을 그릴 수 있다', '방향키 이동과 속도를 바꿀 수 있다', 'x, y 좌표로 위치를 정할 수 있다'], title: 'LEVEL 01 CLEAR' });
  add({ type: 'break', day: 1, id: 'd1break', title: '쉬는 시간', timer: 10 });
  add({ type: 'level', day: 1, lv: 2, id: 'l2', title: 'LEVEL 02 시작', npc: 'hero', speaker: '모험가 레드', shot: 'SNACK_0',
    quest: '배고픈 몬스터를 도와줘! <b>30초 동안 간식을 최대한 많이 먹는 MONSTER SNACK HUNT</b>를 완성해서 오늘 클래스룸에 출시하자. 간식은 먹을 때마다 다른 곳에 나타나야 해!' });
  add({ type: 'goals', day: 1, lv: 2, id: 'l2g', title: '학습 목표' });
  add({ type: 'preview', day: 1, lv: 2, id: 'l2p', game: 'SNACK', shot: 'SNACK', title: 'MONSTER SNACK HUNT 체험',
    body: box('GAME RULES', ul(['방향키로 슬라임 이동', '햄버거를 먹으면 +1점, 햄버거는 랜덤 위치로 이동', '30초가 끝나면 점수 기록 (YOU WIN + 최고 점수)'])) + box('생각해 보기', ul(['어떤 블록이 필요할까?', '"먹었다"는 걸 컴퓨터는 어떻게 알까?']), 'dark') });
  add({ type: 'concept', day: 1, lv: 2, id: 'l2c', title: '이벤트와 충돌(겹침)',
    body: box('EVENT = "~할 때" 블록', '<p>시작하면 블록은 게임 시작 때 1번. <b>이벤트 블록</b>은 어떤 일이 일어날 때마다 자동으로 실행돼요. 작업 공간 빈 곳에 따로 놓아요.</p>' + blk([['^sprites', '스프라이트 종류 <Player> {스프라이트} 가 스프라이트 종류 <Food> {otherSprite} 와 닿았을 때', [['info', '점수 변화 값 (1)']]]], 's')) +
      box('sprite vs otherSprite', ul(['<span class="tok-var">스프라이트</span> = 앞쪽 종류(Player) = 나', '<span class="tok-var">otherSprite</span> = 뒤쪽 종류(Food) = 내가 닿은 상대', '간식을 지우려면 <b>otherSprite</b>를 삭제!']), 'dark'),
    side: '<div class="pframe pad center" style="gap:14px"><div class="row" style="gap:6px;align-items:center">' + px('slime', 96) + '<span class="vs">→</span>' + px('snack', 96) + '</div><div class="tag">OVERLAP!</div><div class="row" style="gap:10px;align-items:center">' + px('coin', 56) + '<span class="big" style="color:var(--gold)">+1 POINT</span></div><p class="note">두 그림의 칠해진 픽셀이 겹치는 순간 이벤트 실행</p></div>' });
  add({ type: 'mission', day: 1, lv: 2, m: 'M06', exp: 100, title: 'M06 보물 획득하기' });
  add({ type: 'mission', day: 1, lv: 2, m: 'M07', exp: 100, title: 'M07 점수 올리기' });
  add({ type: 'mission', day: 1, lv: 2, m: 'M08', exp: 100, title: 'M08 무작위 위치에 아이템 배치' });
  add({ type: 'mission', day: 1, lv: 2, m: 'M09', exp: 150, title: 'M09 30초 타임어택' });
  add({ type: 'fullcode', day: 1, lv: 2, id: 'l2full', title: 'MONSTER SNACK HUNT 완성본', file: 'basic-missions/MonsterSnackHunt_final.ts', treeKey: 'snack', note: '블록 3덩어리: ① 카운트다운 종료 시 ② 닿았을 때 ③ 시작하면. 위아래 순서는 상관없어요(이벤트는 각자 기다려요).' });
  add({ type: 'build', day: 1, lv: 2, id: 'l2rule', title: 'CHALLENGE — 나만의 규칙으로 바꾸기', min: 5, timer: 5,
    tasks: ['점수를 1점 → 다른 점수로', '시간 30초 → 다른 시간으로', '이동 속도 바꾸기', '간식 그림 바꾸기 (갤러리 → 음식)', '먹으면 시간 +2초 (카운트다운 변경 기준)', '빠른 학습자: M10 하트 3개 + 쫓아오는 유령'],
    hint: '바꾼 것 1가지를 클래스룸 과제에 꼭 적어 주세요. "무엇을, 어떤 숫자로" 바꿨는지!' });
  add({ type: 'debug', day: 1, lv: 2, id: 'l2d', title: 'DEBUG LAB — 점수가 이상해요',
    items: [['간식을 먹었는데 점수가 여러 점 오른다', '겹친 상태가 계속되면 이벤트가 반복된다. 간식을 삭제하거나 위치를 옮긴다.'], ['점수가 계속 1점이다', '"점수 정하기 1"을 썼다. "점수 변화 값 1"을 써야 더해진다.'], ['슬라이드처럼 슬라임이 사라진다', '삭제 블록에 스프라이트(나)를 넣었다. otherSprite로 바꾼다.'], ['닿아도 아무 일이 없다', '간식 종류가 Food인지, 이벤트의 종류가 Player/Food인지 확인.'], ['30초가 끝나면 GAME OVER가 나온다', '카운트다운 종료 시 이벤트에 게임 오버 <승리>를 넣지 않았다(없으면 기본 패배).']] });
  if (BOARD) add({ type: 'build', day: 1, lv: 2, id: 'bd2', title: 'BOARD TIME 2 — MONSTER SNACK HUNT 보드 출시', min: 6, timer: 6, tlabel: 'BOARD TIME',
    tasks: ['완성한 게임을 💾 PNG로 먼저 저장', 'N3로 다운로드 → MICROBIT에 넣기', '보드로 간식 10개 먹기 도전', '짝의 게임도 내 보드에서 한 판 플레이', '보드 전원 OFF → 반납 약속 지키기'],
    hint: '역할 교대! 이번에는 테스터가 드라이버가 되어 게임을 넣어요.', side: '<div class="pframe pad center">' + px('snack', 96) + px('board', 96) + '</div>' });
  if (PAD) add({ type: 'build', day: 1, lv: 2, id: 'pd2', title: 'PAD TIME 2 — 간식 빨리 먹기 대결', min: 5, timer: 5, tlabel: 'PAD TIME',
    tasks: ['완성한 게임을 💾 PNG로 먼저 저장', '패드로 한 판 플레이하고 점수 적기', '짝과 자리를 바꿔 서로의 게임 한 판씩', '짝의 게임에서 재미있는 점 1가지 말하기', '패드 정리해서 바구니에'],
    hint: '점수가 비슷하게 나오면 시간이나 속도를 바꿔 더 짜릿하게 만들어 봐요.', side: '<div class="pframe pad center">' + px('snack', 96) + px('gamepad', 110) + '</div>' });
  add({ type: 'clear', day: 1, lv: 2, id: 'l2clear', exp: 200, quiz: [5, 6, 7, 11], checks: ['충돌 이벤트로 아이템을 먹게 만들었다', '점수가 1씩 오른다', '간식이 랜덤 위치로 이동한다', '30초 뒤 게임이 끝난다', '규칙을 1가지 이상 바꿨다'], title: 'LEVEL 02 CLEAR' });
  add({ type: 'submit', day: 1, lv: 2, id: 'd1sub', dayNo: 1, timer: 5, title: 'LEVEL UP 01 제출' });

  /* ================================================================ DAY 2 */
  add({ type: 'stage', day: 2, id: 'd2', title: 'STAGE 2 DUNGEON' });
  add({ type: 'level', day: 2, lv: 3, id: 'l3', title: 'LEVEL 03 시작', npc: 'hero', speaker: '모험가 레드', shot: 'DE09',
    quest: '여긴 저주받은 던전이야… 출구가 보이지 않아! <b>타일맵으로 던전 지도를 만들고 벽을 세워 줘.</b> 내가 미로를 탐험할 수 있도록 카메라도 나를 따라오게 해 줘!' });
  add({ type: 'goals', day: 2, lv: 3, id: 'l3g', title: '학습 목표' });
  add({ type: 'preview', day: 2, lv: 3, id: 'l3p', game: 'DUNGEON', shot: 'DE09', title: 'DUNGEON ESCAPE 체험',
    body: box('GAME RULES', ul(window.AQ_DUNGEON.rules)) + box('STORY', '<p>' + window.AQ_DUNGEON.story + '</p>', 'dark') });
  add({ type: 'concept', day: 2, lv: 3, id: 'l3c', title: '타일맵 = 그림 조각으로 만든 지도', wide: true,
    body: box('TILEMAP', ul(['16×16 그림 조각(<b>타일</b>)을 바둑판처럼 칠해서 만든 큰 지도', '화면(10×7.5칸)보다 크게 만들 수 있어요 → 던전은 <b>20×15칸</b>', '그림과 <b>벽</b>은 따로! 벽을 칠해야 통과 못 해요', '특별한 타일(출발, 열쇠 자리, 탈출)을 코드에서 위치 표시로 사용'])) +
      box('타일맵 편집기 사용법', '<ol class="gsteps">' + ['장면 → <b>타일 맵 설정</b> 블록의 회색 칸 클릭', '왼쪽 아래 크기 16×16 → <b>20×15</b>로 변경', '갤러리 dungeon 타일 고르기 → 붓으로 칠하기', '<b>벽 그리기</b> 도구로 벽 칸 칠하기(빨간 표시)', '완료(Done)'].map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('') + '</ol>', 'dark'),
    side: '<div class="inv" style="grid-template-columns:repeat(3,1fr)">' + window.AQ_DUNGEON.tiles.map(function (t) { return '<div class="slot"><img class="px-img" style="width:64%;height:64%" src="' + window.AQ_galSrc(t[1]) + '"><span>' + t[2] + '</span></div>'; }).join('') + '</div>' });
  add({ type: 'widget', day: 2, lv: 3, id: 'l3paint', sec: 'CONCEPT — 경로 검사', title: '막힌 길은 없을까? 지도 검사하기', widget: 'tilepaint',
    body: '<p>게임 디자이너는 플레이어가 <b>출발점에서 열쇠와 탈출구까지 갈 수 있는지</b> 꼭 확인해요. 컴퓨터가 갈 수 있는 칸을 하나씩 넓혀 가며 찾는 방법(너비 우선 탐색)을 체험해 봐요.</p>' });
  add({ type: 'blueprint', day: 2, lv: 3, id: 'l3bp', map: 'dungeon', reach: 138, title: 'DUNGEON ESCAPE 설계도 (20×15)' });
  for (var n = 1; n <= 5; n++) add({ type: 'step', day: 2, lv: 3, game: 'dungeon', n: n, exp: 50, title: 'STEP ' + n + ' ' + window.AQ_DUNGEON.steps[n - 1].t,
    rt: ['모험가가 화면 가운데 나타난다.', '방향키로 모험가가 움직인다.', '설계도대로 던전이 그려진다. 아직 벽을 통과할 수 있다.', '벽돌 칸에 막혀 통로로만 다닌다.', '모험가가 출발 계단에서 시작하고, 화면이 모험가를 따라간다.'][n - 1] });
  add({ type: 'build', day: 2, lv: 3, id: 'l3b', title: 'BUILD TIME — 나만의 던전 맵', min: 15, timer: 15,
    tasks: ['20×15 타일맵 만들기', '벽돌 칸에 벽 칠하기', '출발점 1칸, 열쇠 자리 3칸 이상, 몬스터 자리 1칸, 탈출 계단 1칸', '출발점 배치 + 카메라 따라다니기', '짝과 지도 바꿔 탐험: 막힌 길 찾아주기'],
    hint: '설계도를 그대로 따라 해도 좋고, 나만의 모양으로 바꿔도 좋아요. 단, 출발점에서 모든 열쇠와 탈출구까지 길이 이어져야 해요!' });
  add({ type: 'clear', day: 2, lv: 3, id: 'l3clear', exp: 200, quiz: [9, 12], checks: ['타일맵을 20×15로 만들었다', '벽 레이어를 칠했다', '출발점에서 시작하고 카메라가 따라온다', '짝이 내 던전을 탐험해 보았다'], title: 'LEVEL 03 CLEAR' });
  add({ type: 'break', day: 2, id: 'd2break', title: '쉬는 시간', timer: 10 });
  add({ type: 'level', day: 2, lv: 4, id: 'l4', title: 'LEVEL 04 시작', npc: 'ghost', speaker: '던전의 유령', shot: 'DE06',
    quest: '후후… 이 던전의 문은 <b>황금 열쇠 3개</b>가 있어야 열리지. 열쇠를 세는 방법도, 탈출 조건도 직접 코딩해야 할 거다. 그리고 내 친구 해골이 너를 쫓아갈 거야!' });
  add({ type: 'goals', day: 2, lv: 4, id: 'l4g', title: '학습 목표' });
  add({ type: 'concept', day: 2, lv: 4, id: 'l4c', title: '반복 · 변수 · 조건문',
    body: box('반복: 열쇠 자리마다 열쇠 만들기', blk([['loops', '«scene|모든 [gal:dungeon.floorLightMoss] 위치 배열» 의 각 {value} 에 대해 실행', [['variables', '{key} 에 «sprites|스프라이트 [img:key] 종류 <Food>» 저장'], ['scene', '{key} 을 {value} 위에 배치']]]], 's')) +
      box('변수: 열쇠 개수 세기', blk([['variables', '{keyCount} 값 (1) 증가']], 's'), 'dark') + box('조건문: 탈출해도 될까?', blk([['logic', '만약 ⟪logic|{keyCount} <≥> (3)⟫ 이면', [['game', '게임 오버 <승리>']], '아니면', [['sprites', '{mySprite} 가 "Find 3 keys!" 라고 말한다']]]], 's'), 'dark'),
    side: '<div class="pframe pad center" style="gap:10px"><div class="row" style="gap:6px">' + px('key', 64) + px('key', 64) + px('key', 64) + '</div><div class="big" style="color:var(--gold)">keyCount = 3</div><div class="row" style="gap:8px;align-items:center">' + px('hero', 72) + '<span class="vs">→</span>' + px('exit', 72) + '</div><p>3개 이상이면 → <b class="good">탈출!</b><br>아니면 → "Find 3 keys!"</p></div>' });
  for (n = 6; n <= 9; n++) add({ type: 'step', day: 2, lv: 4, game: 'dungeon', n: n, exp: 50, title: 'STEP ' + n + ' ' + window.AQ_DUNGEON.steps[n - 1].t,
    rt: { 6: '열쇠 자리(이끼 바닥) 3곳에 황금 열쇠가 나타난다.', 7: '열쇠를 주우면 사라지고 점수 +100.', 8: '열쇠가 부족하면 말풍선, 3개면 YOU WIN!', 9: '해골이 쫓아오고 닿으면 하트 -1(1초 무적). 120초 제한.' }[n] });
  add({ type: 'fullcode', day: 2, lv: 4, id: 'l4full', title: 'DUNGEON ESCAPE 최종 완성 블록', file: 'dungeon-escape/DungeonEscape_FINAL.ts', treeKey: 'dungeon', note: '타일맵은 MAP BLUEPRINT를 보며 타일맵 편집기로 직접 그려요. 블록은 위에서 아래로 차례대로 조립!' });
  add({ type: 'challenge', day: 2, lv: 4, id: 'l4ch', game: 'dungeon', title: 'CHALLENGE — 심화 과제 7종', file: 'dungeon-escape/DungeonEscape_ADVANCED.ts', play: 'DUNGEON_ADV' });
  add({ type: 'debug', day: 2, lv: 4, id: 'l4d', game: 'dungeon', title: 'DEBUG LAB — 던전 오류 해결' });
  add({ type: 'build', day: 2, lv: 4, id: 'l4test', title: 'PLAY TEST — 친구 던전 탈출하기', min: 5, timer: 5,
    tasks: ['짝의 크롬북으로 던전을 처음부터 플레이', '열쇠 3개 전에 탈출구에 가 보기 (막혀야 정상)', '해골에 일부러 닿아 하트가 1개씩 주는지 확인', '발견한 버그 1개를 친절하게 알려주기'] });
  if (BOARD) add({ type: 'build', day: 2, lv: 4, id: 'bd4', title: 'BOARD TIME 3 — 진짜 버튼으로 던전 탈출', min: 7, timer: 7, tlabel: 'BOARD TIME',
    tasks: ['DUNGEON ESCAPE를 보드에 넣기', '보드로 열쇠 3개 모아 탈출 성공하기', '벽에 끼거나 너무 어려운 곳 찾기', '시뮬레이터로 돌아와 고치고 → 다시 보드로 확인'],
    hint: '보드 버튼은 키보드보다 손이 바빠요. 몬스터가 너무 빠르면 속도를 조금 낮춰도 좋아요.', side: '<div class="pframe pad center">' + px('hero', 80) + px('key', 64) + px('board', 96) + '</div>' });
  if (PAD) add({ type: 'build', day: 2, lv: 4, id: 'pd4', title: 'PAD TIME 3 — 진짜 버튼으로 던전 탈출', min: 5, timer: 5, tlabel: 'PAD TIME',
    tasks: ['패드로 내 던전 탈출 성공하기', '좁은 길에서 자꾸 벽에 걸리는 곳 찾기', '지도나 속도를 한 군데 고치기', '다시 패드로 확인하기'],
    hint: '패드로 하면 키보드와 느낌이 달라요. 너무 어려우면 길을 넓히거나 속도를 조금 낮춰요.', side: '<div class="pframe pad center">' + px('hero', 80) + px('key', 64) + px('gamepad', 110) + '</div>' });
  add({ type: 'clear', day: 2, lv: 4, id: 'l4clear', exp: 200, quiz: [8, 10], checks: ['반복으로 열쇠를 만들었다', 'keyCount 변수로 개수를 센다', '조건문으로 탈출을 판단한다', '몬스터·시간으로 실패 조건을 만들었다'], title: 'LEVEL 04 CLEAR' });
  add({ type: 'submit', day: 2, lv: 4, id: 'd2sub', dayNo: 2, timer: 5, title: 'LEVEL UP 02 제출' });

  /* ================================================================ DAY 3 */
  add({ type: 'stage', day: 3, id: 'd3', title: 'STAGE 3 GALAXY' });
  add({ type: 'level', day: 3, lv: 5, id: 'l5', title: 'LEVEL 05 시작', npc: 'robot', speaker: '함장 로봇 B-07', shot: 'GD11',
    quest: '비상! 비상! 소행성 떼가 은하 방어선으로 접근 중! <b>우주선을 만들고 A 버튼으로 레이저를 발사</b>할 수 있게 해 줘. 적은 1초마다 끝없이 몰려온다!' });
  add({ type: 'goals', day: 3, lv: 5, id: 'l5g', title: '학습 목표' });
  add({ type: 'preview', day: 3, lv: 5, id: 'l5p', game: 'GALAXY', shot: 'GD11', title: 'GALAXY DEFENDER 체험',
    body: box('GAME RULES', ul(window.AQ_GALAXY.rules)) });
  add({ type: 'widget', day: 3, lv: 5, id: 'l5v', sec: 'CONCEPT — 속도', title: '속도 vx, vy — 어느 방향으로 얼마나 빨리?', widget: 'velocity',
    body: '<p><b>vx</b>: +면 오른쪽, −면 왼쪽 · <b>vy</b>: +면 아래, −면 위. 숫자는 1초에 움직이는 픽셀 수예요. 레이저는 위로 가니까 <b>vy = −150</b>!</p>' });
  for (n = 1; n <= 4; n++) add({ type: 'step', day: 3, lv: 5, game: 'galaxy', n: n, exp: 50, title: 'STEP ' + n + ' ' + window.AQ_GALAXY.steps[n - 1].t,
    rt: ['검은 우주에 별이 흘러간다.', '빨간 우주선이 화면 아래쪽 가운데에 있다.', '방향키로 우주선이 움직인다.', '우주선이 화면 가장자리에서 멈춘다.'][n - 1] });
  add({ type: 'widget', day: 3, lv: 5, id: 'l5loop', sec: 'CONCEPT — 반복과 시간', title: '무한반복 vs 일정 시간마다', widget: 'loops',
    body: '<p>적을 <b>1초에 1마리</b>씩 만들려면? 무한반복은 너무 빨라요. <b>게임 → 게임 업데이트하기 시간 1000 ms</b> 이벤트를 써요. (1000 ms = 1초)</p>' });
  add({ type: 'step', day: 3, lv: 5, game: 'galaxy', n: 5, exp: 50, title: 'STEP 5 A 버튼 발사 이벤트', rt: '스페이스를 누를 때마다 레이저가 위로 날아간다.' });
  add({ type: 'mission', day: 3, lv: 5, m: 'M11', exp: 120, title: 'M11 A 버튼으로 발사하기 (정리)' });
  add({ type: 'step', day: 3, lv: 5, game: 'galaxy', n: 6, exp: 50, title: 'STEP 6 일정 시간마다 적 생성', rt: '1초마다 소행성이 화면 가운데에 생긴다(아직 움직이지 않음).' });
  add({ type: 'step', day: 3, lv: 5, game: 'galaxy', n: 7, exp: 50, title: 'STEP 7 무작위 위치와 이동 방향', rt: '소행성이 랜덤 위치에서 아래로 떨어지고, 화면 밖으로 나가면 자동 삭제된다.' });
  add({ type: 'clear', day: 3, lv: 5, id: 'l5clear', exp: 200, quiz: [4, 13, 18], checks: ['우주선이 움직이고 화면에 머문다', 'A 버튼으로 레이저가 위로 나간다', '1초마다 적이 생기고 아래로 이동한다', '화면 밖 적이 자동 삭제된다'], title: 'LEVEL 05 CLEAR' });
  add({ type: 'break', day: 3, id: 'd3break', title: '쉬는 시간', timer: 10 });
  add({ type: 'level', day: 3, lv: 6, id: 'l6', title: 'LEVEL 06 시작', npc: 'boss', speaker: '외계 보스 ZORG', shot: 'GDADV',
    quest: '크하하! 레이저만 쏘면 끝인 줄 알았나? <b>맞히면 점수, 부딪히면 체력 감소, 20점이면 승리, 체력 0이면 패배</b> — 진짜 전투 시스템을 만들어 보시지!' });
  add({ type: 'goals', day: 3, lv: 6, id: 'l6g', title: '학습 목표' });
  for (n = 8; n <= 10; n++) add({ type: 'step', day: 3, lv: 6, game: 'galaxy', n: n, exp: 50, title: 'STEP ' + n + ' ' + window.AQ_GALAXY.steps[n - 1].t,
    rt: { 8: '레이저에 맞은 소행성이 불꽃과 함께 사라지고 +1점.', 9: '우주선에 부딪힌 소행성은 사라지고 하트 -1(한 번만!).', 10: '왼쪽 위 하트 3개, 오른쪽 위 점수 0으로 시작.' }[n] });
  add({ type: 'mission', day: 3, lv: 6, m: 'M10', exp: 120, title: 'M10 하트 3개 설정 (복습)' });
  add({ type: 'step', day: 3, lv: 6, game: 'galaxy', n: 11, exp: 50, title: 'STEP 11 승리 및 실패 조건', rt: '20점이면 YOU WIN!, 하트 0이면 GAME OVER.' });
  add({ type: 'mission', day: 3, lv: 6, m: 'M12', exp: 120, title: 'M12 목표 점수에 도달하면 승리' });
  add({ type: 'widget', day: 3, lv: 6, id: 'l6bal', sec: 'BALANCE LAB', title: '게임 밸런스 실험실', widget: 'balance',
    body: '<p>숫자 5개를 바꾸고 직접 플레이해 보세요. <b>적 등장 주기를 줄이면? 체력을 늘리면?</b> 오른쪽 블록이 MakeCode의 어느 숫자인지 바로 보여 줘요. (이 화면은 개념 체험용 HTML 체험판이에요)</p>' });
  add({ type: 'step', day: 3, lv: 6, game: 'galaxy', n: 12, exp: 50, title: 'STEP 12 게임 밸런스 조정', rt: '내가 정한 숫자로 난이도가 바뀐다. 친구에게 난이도를 물어보자.' });
  if (BOARD) add({ type: 'build', day: 3, lv: 6, id: 'bd6', title: 'BOARD TIME 4 — 보드에서 밸런스 맞추기', min: 8, timer: 8, tlabel: 'BOARD TIME',
    tasks: ['GALAXY DEFENDER를 보드에 넣고 1판 플레이', '버튼을 계속 누르며 레이저 연사 — 느려지지 않나요?', '화면 밖으로 나간 적·레이저를 삭제하는지 확인', '보드에서 딱 맞는 숫자로 밸런스 다시 조절', '시뮬레이터 점수 vs 보드 점수 비교하기'],
    hint: '보드는 진짜 게임기라 시뮬레이터보다 어렵게 느껴질 수 있어요. "적 등장 주기"를 늘리거나 "적 속도"를 줄여 보세요.', side: '<div class="pframe pad center">' + px('ship', 80) + px('alien', 64) + px('board', 96) + '</div>' });
  if (PAD) add({ type: 'build', day: 3, lv: 6, id: 'pd6', title: 'PAD TIME 4 — 패드로 밸런스 맞추기', min: 5, timer: 5, tlabel: 'PAD TIME',
    tasks: ['A 버튼을 찾아 레이저 쏘기', '패드로 GALAXY DEFENDER 한 판 플레이', '적 속도나 적 등장 주기 중 숫자 하나 바꾸기', '다시 플레이 — 더 재미있어졌나요?'],
    hint: '너무 쉬우면 적을 자주, 너무 어려우면 적을 느리게! 숫자는 한 번에 하나만 바꿔요.', side: '<div class="pframe pad center">' + px('ship', 80) + px('alien', 64) + px('gamepad', 110) + '</div>' });
  add({ type: 'fullcode', day: 3, lv: 6, id: 'l6full', title: 'GALAXY DEFENDER 최종 완성 블록', file: 'galaxy-defender/GalaxyDefender_FINAL.ts', treeKey: 'galaxy', note: '⚖ 밸런스 숫자(속도·생성 간격·생명)를 바꿔 가며 난이도를 맞춰 보세요.' });
  add({ type: 'challenge', day: 3, lv: 6, id: 'l6ch', game: 'galaxy', title: 'CHALLENGE — 심화 과제 7종', file: 'galaxy-defender/GalaxyDefender_ADVANCED.ts', play: 'GALAXY_ADV' });
  add({ type: 'debug', day: 3, lv: 6, id: 'l6d', game: 'galaxy', title: 'DEBUG LAB — 슈팅 게임 오류 해결' });
  add({ type: 'clear', day: 3, lv: 6, id: 'l6clear', exp: 200, quiz: [14, 15, 16, 17, 19], checks: ['레이저로 적을 맞히면 점수가 오른다', '부딪히면 체력이 1만 줄어든다', '20점 승리 / 체력 0 패배가 작동한다', '밸런스 숫자를 2개 이상 바꿨다'], title: 'LEVEL 06 CLEAR' });
  add({ type: 'submit', day: 3, lv: 6, id: 'd3sub', dayNo: 3, timer: 5, title: 'LEVEL UP 03 제출' });

  /* ================================================================ DAY 4 */
  add({ type: 'stage', day: 4, id: 'd4', title: 'STAGE 4 CREATE' });
  add({ type: 'level', day: 4, lv: 7, id: 'l7', title: 'LEVEL 07 시작', npc: 'dev', speaker: '수석 개발자 픽셀', art: 'scroll',
    quest: '이제 너희가 게임 디렉터야. <b>어떤 게임을 만들지 기획서부터 쓰자.</b> 6가지 장르 템플릿을 참고해도 좋지만, 규칙 하나는 꼭 너만의 것으로 바꿔야 해!' });
  add({ type: 'goals', day: 4, lv: 7, id: 'l7g', title: '학습 목표' });
  add({ type: 'templates', day: 4, lv: 7, id: 'l7tpl', title: '6가지 장르 템플릿 체험' });
  add({ type: 'template', day: 4, lv: 7, id: 'l7tpl2', title: '템플릿 자세히 보기', cur: 0 });
  add({ type: 'text', day: 4, lv: 7, id: 'l7idea', sec: 'GAME IDEA — 게임 주제 정하기', title: '게임 아이디어 = 장르 + 세계관 + 규칙 1가지',
    body: box('아이디어 공식', '<div class="row" style="gap:12px;align-items:center;font-size:36px;flex-wrap:wrap"><span class="chip">장르</span>+<span class="chip" style="background:var(--sky)">세계관</span>+<span class="chip" style="background:var(--mint)">주인공</span>+<span class="chip" style="background:var(--coral)">나만의 규칙</span></div>' +
      ul(['예) 레이싱 + 바닷속 + 거북이 + "해파리에 닿으면 3초 동안 느려짐"', '예) 플랫폼 + 과자 나라 + 쿠키 + "우유 웅덩이에서는 점프가 2배"', '예) 2인 대전 + 운동장 + 강아지 두 마리 + "뼈다귀를 먼저 10개"'])) +
      box('짝 피드백 (3분)', ul(['짝에게 아이디어를 30초 동안 설명', '짝은 "재밌을 것 같은 점 1개 + 질문 1개"', '성공·실패 조건이 분명한지 서로 확인']), 'dark'),
    side: '<div class="pframe pad center" style="gap:10px">' + px('scroll', 110) + '<p style="font-size:33px">너무 큰 게임은 NO!<br><b style="color:var(--gold)">40분 안에 핵심이 돌아가는</b><br>작은 게임부터</p></div>', timer: 10 });
  add({ type: 'form', day: 4, lv: 7, id: 'l7gdd', form: 'gdd', title: 'GAME DESIGN DOCUMENT', timer: 10 });
  add({ type: 'build', day: 4, lv: 7, id: 'l7b', title: 'BUILD TIME — 템플릿 + 내 캐릭터', min: 15, timer: 15,
    tasks: ['템플릿의 ⧉ 엔진 코드 복사 → MakeCode 새 프로젝트 → 위쪽 JavaScript 탭에 붙여넣기 (이때 한 번만!)', '바로 블록 탭으로 돌아와 블록 구조 살펴보기 — 이후는 블록으로만 수정', '주인공 그림을 내 캐릭터로 다시 그리기', '적·아이템 그림 바꾸기', '처음부터 만들고 싶으면: 기획서의 핵심 기능 1부터 블록으로'],
    hint: '템플릿의 타일맵은 블록 화면에서 회색 블록으로 보여요. 맵을 바꾸려면 "타일 맵 설정" 블록을 새로 넣고 직접 그리면 돼요.' });
  add({ type: 'break', day: 4, id: 'd4break', title: '쉬는 시간', timer: 10 });
  add({ type: 'level', day: 4, lv: 8, id: 'l8', title: 'LEVEL 08 시작', npc: 'robot', speaker: '함장 로봇 B-07', art: 'hammer',
    quest: '개발 스프린트 시작! <b>기획서의 핵심 기능 3가지를 하나씩 구현하고, 하나 만들 때마다 실행해서 확인하고 저장</b>하는 거야. 막히면 PIXEL CODE BOOK을 검색해!' });
  add({ type: 'goals', day: 4, lv: 8, id: 'l8g', title: '학습 목표' });
  add({ type: 'text', day: 4, lv: 8, id: 'l8loop', sec: 'DEV LOOP — 개발 루틴', title: '만들기 → 실행 → 고치기 → 저장',
    body: '<div class="row" style="gap:14px;align-items:center;justify-content:center;margin:10px 0">' + [['hammer', '① 기능 1개 만들기'], ['gamepad', '② 바로 실행'], ['bug', '③ 버그 고치기'], ['disk', '④ 💾 저장']].map(function (x, i) { return (i ? '<span class="vs">→</span>' : '') + '<div class="pframe pad center" style="width:220px;gap:8px">' + px(x[0], 80) + '<b>' + x[1] + '</b></div>'; }).join('') + '</div>' +
      box('REMIX RULE — 꼭 지키기', ul(['템플릿을 쓴 경우 <b>규칙 1가지 이상 변경</b> 또는 <b>새 기능 1가지 이상 추가</b>', '바꾼 내용은 클래스룸 과제에 적기 ("무엇을 → 어떻게")', '추천 추가 기능: 타이틀 화면, 효과음, 회복 아이템, 제한 시간, 보스, 2단계 스테이지']), 'gold'),
    side: box('검색해서 쓰기', '<p>📖 <b>C</b> 키 또는 목차의 PIXEL CODE BOOK → "중력", "발사체", "난수" 검색 → 블록 그림과 실행 결과 확인</p><button class="pbtn sky" data-open="codebook">PIXEL CODE BOOK 열기</button>', 'dark') });
  if (PAD) add({ type: 'text', day: 4, lv: 8, id: 'pdtip', sec: 'PAD TIP', title: '패드로 하면 더 재미있는 게임 만들기',
    body: '<div class="grid2">' + [['① 버튼은 두 개만', '방향 버튼과 A, B만 써도 충분해요. 조작이 쉬워야 친구가 바로 즐겨요'], ['② 조작법 알려 주기', '게임을 시작할 때 "A: 점프"처럼 한 줄로 보여 줘요'],
      ['③ 패드로 자주 확인', '기능 하나를 추가할 때마다 패드로 한 판! 손이 불편한 곳을 찾아요'], ['④ 도전: 2인 게임', '2P가 움직이는 게임이라면 패드 두 개를 꽂고 짝과 대결해요']].map(function (x) { return '<div class="card pframe dark"><h4>' + x[0] + '</h4><p>' + x[1] + '</p></div>'; }).join('') + '</div>',
    side: '<div class="pframe pad center" style="gap:10px">' + px('gamepad', 130) + '<p style="font-size:30px">내일은 친구들이<br>패드로 내 게임을 해요!</p></div>' });
  if (BOARD) add({ type: 'text', day: 4, lv: 8, id: 'bdtip', sec: 'BOARD TIP', title: '보드에서도 쌩쌩 달리는 게임 만들기',
    body: '<div class="grid2">' + [['① 화면 밖이면 삭제', '총알·적·떨어지는 아이템은 화면 밖으로 나가면 자동 삭제 (스프라이트 카테고리의 "화면 밖으로 나가면 삭제" 기능 켜기)'], ['② 한 번에 너무 많이 X', '"게임 업데이트하기"로 만드는 스프라이트는 시간 간격을 넉넉히'],
      ['③ 그림은 알맞게', '아주 큰 이미지·긴 애니메이션은 보드의 기억 공간(메모리)을 많이 써요'], ['④ 자주 FLASH', '기능 하나 추가할 때마다 보드에서 확인하면 문제를 빨리 찾아요']].map(function (x) { return '<div class="card pframe dark"><h4>' + x[0] + '</h4><p>' + x[1] + '</p></div>'; }).join('') + '</div>',
    side: '<div class="pframe pad center" style="gap:10px">' + px('board', 110) + '<p style="font-size:30px">micro:bit는 작은 컴퓨터!<br>기억 공간이 크롬북보다 훨씬 작아요.</p></div><div class="achv">' + px('bug', 40) + '<span>화면에 020이 나오면 = 메모리 부족 → 스프라이트·그림 줄이기</span></div>' });
  add({ type: 'build', day: 4, lv: 8, id: 'l8b', title: 'BUILD TIME — 핵심 시스템 구현', min: 25, timer: 25,
    tasks: ['핵심 기능 1 구현 + 실행 확인', '핵심 기능 2 구현 + 실행 확인', '핵심 기능 3 구현 + 실행 확인', '성공 조건 작동', '실패 조건 작동', '나만의 특별한 기능 (시간이 되면)'],
    hint: '10분마다 💾 저장! 한 번에 여러 개를 바꾸지 말고 하나 바꾸고 실행하세요. 오류가 나면 마지막에 바꾼 블록부터 의심!' });
  add({ type: 'build', day: 4, lv: 8, id: 'l8test', title: 'MID PLAY TEST — 중간 테스트', min: 5, timer: 5,
    tasks: ['짝과 크롬북 바꾸기', '1분 동안 말없이 플레이 (설명 없이 이해되는지)', '버그 1개 또는 아쉬운 점 1개 알려주기', '들은 내용을 기획서 아래에 메모'] });
  add({ type: 'submit', day: 4, lv: 8, id: 'd4sub', dayNo: 4, timer: 5, title: 'LEVEL UP 04 제출' });

  /* ================================================================ DAY 5 */
  add({ type: 'stage', day: 5, id: 'd5', title: 'STAGE 5 FESTIVAL' });
  add({ type: 'level', day: 5, lv: 9, id: 'l9', title: 'LEVEL 09 시작', npc: 'dev', speaker: '수석 개발자 픽셀', art: 'bug',
    quest: '출시 전 마지막 점검! 진짜 게임 회사도 출시 전에 <b>QA(품질 검사)</b>를 해. 체크리스트로 점검하고, 친구의 테스트 보고서로 게임을 다듬자.' });
  add({ type: 'goals', day: 5, lv: 9, id: 'l9g', title: '학습 목표' });
  add({ type: 'build', day: 5, lv: 9, id: 'l9check', title: 'RELEASE CHECKLIST — 출시 체크리스트', min: 5, timer: 5,
    tasks: ['게임 시작 시 제목·조작 방법 안내가 나온다 (타이틀 표시)', '성공 조건이 정상 작동한다', '실패 조건이 정상 작동한다', '점수/생명/시간이 화면에 보인다', '충돌 시 점수·체력이 한 번만 바뀐다', '화면 밖으로 나간 적·아이템이 정리된다', '실명·개인정보가 없다'] });
  add({ type: 'debug', day: 5, lv: 9, id: 'l9d', title: 'DEBUG LAB — 모든 게임 공통 버그 패턴',
    items: [['이벤트가 여러 번 실행된다(중복 충돌)', '닿은 상대를 삭제/이동하거나, 일시 중지로 무적 시간을 준다. 타일 2칸에 동시에 닿는 경우도 있다(템플릿 01 참고).'], ['조건이 확인되지 않는다', '조건문이 시작하면 안에 있으면 처음 1번만 검사. 값이 바뀌는 이벤트 안에 넣는다.'], ['게임이 점점 느려진다', '자동 삭제를 켜거나 다 쓴 스프라이트를 삭제한다.'], ['변수가 엉뚱한 값', '말하기 블록으로 변수 값을 화면에 띄워 확인한다.'], ['방향이 반대', 'vy 부호 확인: 위쪽은 음수.'], ['블록이 회색', '이벤트/시작하면 밖에 떨어진 블록. 다시 끼운다.']],
    side: '<div class="pframe pad">' + window.AQ_renderGuide(['예상과 실제가 어떻게 다른지 말로 설명', '의심 블록 찾기 (마지막에 바꾼 곳부터)', '하나만 고치고 바로 실행', '고친 내용을 기록']) + '</div>' });
  add({ type: 'build', day: 5, lv: 9, id: 'l9fix', title: 'BUILD TIME — 오류 수정 & 추가 기능', min: 15, timer: 15,
    tasks: ['체크리스트에서 안 된 항목 고치기', '타이틀 표시로 게임 소개 추가', '효과(삭제 효과, 카메라 흔들기)로 손맛 추가', '시간이 남으면 추가 기능 1개'] });
  add({ type: 'form', day: 5, lv: 9, id: 'l9report', form: 'report', title: 'GAME TEST REPORT', timer: 10 });
  add({ type: 'build', day: 5, lv: 9, id: 'l9fb', title: 'FEEDBACK — 피드백 반영', min: 5, timer: 5,
    tasks: ['받은 테스트 보고서 읽기', '고칠 것 1가지 고르기', '고치고 실행해 확인', '"친구 피드백 → 내가 고친 것"을 과제에 적기'] });
  add({ type: 'submit', day: 5, lv: 9, id: 'd5sub', dayNo: 5, timer: 5, title: 'FINAL QUEST 제출' });
  add({ type: 'break', day: 5, id: 'd5break', title: '쉬는 시간', timer: 10 });
  add({ type: 'level', day: 5, lv: 10, id: 'l10', title: 'LEVEL 10 시작', npc: 'hero', speaker: '모험가 레드', art: 'trophy',
    quest: 'ARCADE FESTIVAL 개막! 오늘은 <b>모두가 플레이어이자 개발자</b>야. 친구들의 게임을 체험하고, 별점과 응원을 남기고, 내 게임을 자랑스럽게 소개하자!' });
  add({ type: 'goals', day: 5, lv: 10, id: 'l10g', title: '학습 목표' });
  add({ type: 'build', day: 5, lv: 10, id: 'l10gal', title: 'GAME GALLERY — 상호 체험', min: 15, timer: 15,
    tasks: [BOARD ? '모둠 보드에 내 게임 FLASH + 자리 카드(제목·조작법) 세우기' : PAD ? '내 크롬북에 게임 실행 + 패드 꽂기 + 자리 카드(제목·조작법) 세우기' : '내 크롬북에 게임 실행 + 자리 카드(제목·조작법) 세우기', '친구 게임 3개 이상 체험', '게임마다 칭찬 1개 + 제안 1개 남기기', '최고의 게임에 별 스티커'],
    hint: '체험 규칙: 다른 사람의 블록을 바꾸지 않기 · 친절한 말로 피드백 · 3분마다 이동 (5분 전 준비 시간 포함)' , tlabel: 'GALLERY' });
  add({ type: 'text', day: 5, lv: 10, id: 'l10pres', sec: 'PRESENTATION — 대표 개발자 발표', title: '1분 발표 템플릿',
    body: box('발표 순서', '<ol class="gsteps" style="font-size:36px">' + ['게임 제목과 장르', '어떤 세계? 주인공은?', '조작 방법', '<b>성공 조건 알고리즘</b>: 무엇을 하면 → 무엇이 바뀌고 → 언제 이기는지', '가장 어려웠던 버그와 해결 방법', '직접 추가한 나만의 기능'].map(function (x) { return '<li><span>' + x + '</span></li>'; }).join('') + '</ol>'),
    side: box('CODE CHALLENGE 20', '<p>내 게임의 성공 조건을 알고리즘(순서)으로 설명하기</p><button class="pbtn lav" data-open="quiz">퀴즈 열기</button>', 'dark') + timerBox10(), timer: 10 });
  add({ type: 'form', day: 5, lv: 10, id: 'l10eval', form: 'report', title: '상호 평가', timer: 5 });
  add({ type: 'awards', day: 5, lv: 10, id: 'l10aw', title: 'AWARDS' });
  if (PAD) add({ type: 'build', day: 5, lv: 10, id: 'pdpack', title: 'PAD RETURN — 패드 반납', min: 2, timer: 2, tlabel: 'RETURN',
    tasks: ['내 게임 💾 PNG 최종 저장 · 클래스룸 제출 확인', '머리 부분을 잡고 패드 빼기', '선 정리하고 번호 확인 후 바구니에'],
    hint: '집에서도 키보드나 USB 게임패드로 내 게임을 계속 할 수 있어요.', side: '<div class="pframe pad center">' + px('gamepad', 120) + px('trophy', 80) + '</div>' });
  if (BOARD) add({ type: 'build', day: 5, lv: 10, id: 'bdpack', title: 'BOARD RETURN — 게임기 반납', min: 3, timer: 3, tlabel: 'RETURN',
    tasks: ['내 게임 💾 PNG 최종 저장 · 클래스룸 제출 확인', '보드 전원 OFF', 'micro:bit · 케이블 정리 (선생님 안내대로)', '보드 번호 확인 후 반납 바구니에'],
    hint: '5일 동안 게임기를 아껴 줘서 고마워요! 다음 개발자도 이 보드로 멋진 게임을 만들 거예요.', side: '<div class="pframe pad center">' + px('board', 120) + px('trophy', 80) + '</div>' });
  add({ type: 'ending', day: 5, lv: 10, id: 'end', title: 'GAME CLEAR' });

  function timerBox10() { return ''; }
  window.AQ_SLIDES = S;
})();
