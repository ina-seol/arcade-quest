/* ARCADE QUEST — HTML 체험 위젯 (MakeCode 실제 프로젝트가 아님, 개념 이해용)
   - coords   : 160×120 좌표 놀이터
   - velocity : vx, vy 속도 화살표
   - tilepaint: 타일맵 그리기 + 출발점에서 열쇠·탈출구까지 경로 검사(BFS)
   - loops    : 무한반복 vs 게임 업데이트 1000ms 비교
   - balance  : GALAXY DEFENDER 밸런스 실험실 (숫자 즉시 반영) */
(function () {
  var W = 160, H = 120;
  function art(name) { var c = window.AQ_artCanvas(name, 1); return c; }
  function cv(host, w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; host.appendChild(c); var g = c.getContext('2d'); g.imageSmoothingEnabled = false; return [c, g]; }
  var running = [];
  function loop(fn) { var alive = true, last = performance.now(); function f(t) { if (!alive) return; var dt = Math.min(.05, (t - last) / 1000); last = t; fn(dt); requestAnimationFrame(f); } requestAnimationFrame(f); var h = { stop: function () { alive = false; } }; running.push(h); return h; }
  window.AQ_stopWidgets = function () { running.forEach(function (r) { r.stop(); }); running = []; };
  function grid(g, step, col) { g.fillStyle = col; for (var x = 0; x <= W; x += step) g.fillRect(x, 0, 1, H); for (var y = 0; y <= H; y += step) g.fillRect(0, y, W, 1); }

  var WIDGETS = {};

  WIDGETS.coords = function (host) {
    host.innerHTML = '<div class="game-box"><div class="cvh"></div><div class="gctl"><span>화면을 클릭하면 슬라임이 그 좌표로 이동해요.</span></div>' +
      '<div class="slider-row"><span>x (0~160)</span><input type="range" min="0" max="160" value="80" class="sx"><output class="ox">80</output></div>' +
      '<div class="slider-row"><span>y (0~120)</span><input type="range" min="0" max="120" value="60" class="sy"><output class="oy">60</output></div>' +
      '<div class="wblk"></div></div>';
    var r = cv(host.querySelector('.cvh'), W, H), c = r[0], g = r[1], slime = art('slime');
    var sx = host.querySelector('.sx'), sy = host.querySelector('.sy'), pre = host.querySelector('.wblk');
    function draw() {
      var x = +sx.value, y = +sy.value;
      host.querySelector('.ox').textContent = x; host.querySelector('.oy').textContent = y;
      g.fillStyle = '#87f2ff'; g.fillRect(0, 0, W, H); grid(g, 20, 'rgba(0,63,173,.25)');
      g.fillStyle = '#003fad'; g.font = '6px monospace';
      g.fillText('(0,0)', 1, 7); g.fillText('(160,120)', 122, 117); g.fillText('x →', 140, 7); g.fillText('y ↓', 1, 116);
      g.fillStyle = 'rgba(255,33,33,.6)'; g.fillRect(x, 0, 1, H); g.fillRect(0, y, W, 1);
      g.drawImage(slime, Math.round(x - 8), Math.round(y - 8));
      pre.innerHTML = window.AQ_renderBlocks([['sprites', '{mySprite} 위치 설정 x (' + x + ') y (' + y + ')']]);
    }
    sx.oninput = sy.oninput = draw;
    c.onclick = function (e) { var b = c.getBoundingClientRect(); sx.value = Math.round((e.clientX - b.left) / b.width * W); sy.value = Math.round((e.clientY - b.top) / b.height * H); draw(); };
    draw();
  };

  WIDGETS.velocity = function (host) {
    host.innerHTML = '<div class="game-box"><div class="cvh"></div>' +
      '<div class="slider-row"><span>vx (좌우)</span><input type="range" min="-150" max="150" value="0" class="vx"><output class="ox">0</output></div>' +
      '<div class="slider-row"><span>vy (상하)</span><input type="range" min="-150" max="150" value="50" class="vy"><output class="oy">50</output></div>' +
      '<div class="wblk"></div></div>';
    var r = cv(host.querySelector('.cvh'), W, H), g = r[1], img = art('alien');
    var vx = host.querySelector('.vx'), vy = host.querySelector('.vy'), pre = host.querySelector('.wblk');
    var x = 80, y = 60;
    function upd() { host.querySelector('.ox').textContent = vx.value; host.querySelector('.oy').textContent = vy.value; pre.innerHTML = window.AQ_renderBlocks([['sprites', '{enemy} 속도 설정 vx (' + vx.value + ') vy (' + vy.value + ')']]) + '<p class="note" style="margin:4px 0 0">1초에 x ' + vx.value + ', y ' + vy.value + ' 픽셀 이동</p>'; }
    vx.oninput = vy.oninput = upd; upd();
    loop(function (dt) {
      x += vx.value * dt; y += vy.value * dt;
      if (x < -8) x = W + 8; if (x > W + 8) x = -8; if (y < -8) y = H + 8; if (y > H + 8) y = -8;
      g.fillStyle = '#0c0d1d'; g.fillRect(0, 0, W, H); grid(g, 20, 'rgba(126,200,227,.12)');
      g.drawImage(img, Math.round(x - 8), Math.round(y - 8));
      g.strokeStyle = '#F6CD75'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, y); g.lineTo(x + vx.value / 4, y + vy.value / 4); g.stroke();
      g.fillStyle = '#F6CD75'; g.fillRect(x + vx.value / 4 - 1, y + vy.value / 4 - 1, 3, 3);
    });
  };

  WIDGETS.loops = function (host) {
    host.innerHTML = '<div class="grid2"><div class="card pframe dark"><h4>무한반복 (forever)</h4><div class="big-timer cnt1" style="font-size:72px">0</div><p>쉬지 않고 계속 실행 (1초에 약 30~60번)</p></div>' +
      '<div class="card pframe dark"><h4>게임 업데이트하기 시간 1000 ms</h4><div class="big-timer cnt2" style="font-size:72px">0</div><p>정확히 1초에 1번 실행</p></div></div>' +
      '<div style="margin-top:10px"><button class="pbtn small rs">↻ 다시</button></div>';
    var a = 0, b = 0, acc = 0, e1 = host.querySelector('.cnt1'), e2 = host.querySelector('.cnt2');
    host.querySelector('.rs').onclick = function () { a = b = acc = 0; };
    loop(function (dt) { a++; acc += dt; if (acc >= 1) { acc -= 1; b++; } e1.textContent = a; e2.textContent = b; });
  };

  WIDGETS.tilepaint = function (host) {
    var CW = 12, CH = 9, TILES = [['wall', '#', '벽'], ['floor', '.', '바닥'], ['hero', 'S', '출발'], ['key', 'K', '열쇠'], ['exit', 'E', '탈출']];
    var map = ['############', '#S.........#', '#.####.###.#', '#....#...#.#', '###.##.#.#.#', '#K.....#K..#', '#.###.##.###', '#....K....E#', '############'].map(function (r) { return r.split(''); });
    var cur = '#';
    host.innerHTML = '<div class="row"><div class="col f3"><div class="cvh"></div></div><div class="col f2"><div class="panel-title">TILE PALETTE</div><div class="inv pal" style="grid-template-columns:repeat(5,1fr)"></div>' +
      '<button class="pbtn mint chk">▶ 경로 검사 (BFS)</button><div class="pframe dark pad res" style="font-size:28px">칸을 클릭/드래그해 지도를 바꾸고 경로 검사를 눌러 보세요. 출발점에서 열쇠·탈출구까지 갈 수 있어야 해요!</div></div></div>';
    var pal = host.querySelector('.pal');
    TILES.forEach(function (t) {
      var b = document.createElement('button'); b.className = 'slot'; b.style.cursor = 'pointer'; b.setAttribute('aria-label', t[2]);
      b.innerHTML = '<img class="px-img" src="' + window.AQ_artURL(t[0] === 'floor' ? 'floor' : t[0] === 'hero' ? 'hero' : t[0], 4) + '"><span>' + t[2] + '</span>';
      b.onclick = function () { cur = t[1]; pal.querySelectorAll('.slot').forEach(function (s) { s.style.borderColor = ''; }); b.style.borderColor = 'var(--gold)'; };
      pal.appendChild(b);
    });
    pal.firstChild.style.borderColor = 'var(--gold)';
    var r = cv(host.querySelector('.cvh'), CW * 16, CH * 16), c = r[0], g = r[1];
    var imgs = { '#': art('wall'), '.': art('floor'), 'S': art('hero'), 'K': art('key'), 'E': art('exit') }, mark = null;
    function draw() {
      for (var y = 0; y < CH; y++) for (var x = 0; x < CW; x++) {
        var ch = map[y][x]; g.drawImage(imgs['.'], x * 16, y * 16); if (ch !== '.') g.drawImage(imgs[ch], x * 16, y * 16);
        if (mark && mark[y][x] === 2) { g.fillStyle = 'rgba(233,139,131,.55)'; g.fillRect(x * 16, y * 16, 16, 16); }
        if (mark && mark[y][x] === 1) { g.fillStyle = 'rgba(130,212,172,.28)'; g.fillRect(x * 16, y * 16, 16, 16); }
      }
    }
    var painting = false;
    function paint(e) {
      var b = c.getBoundingClientRect(), x = Math.floor((e.clientX - b.left) / b.width * CW), y = Math.floor((e.clientY - b.top) / b.height * CH);
      if (x < 0 || y < 0 || x >= CW || y >= CH) return;
      if (cur === 'S') map.forEach(function (row) { row.forEach(function (v, i) { if (v === 'S') row[i] = '.'; }); });
      map[y][x] = cur; mark = null; draw();
    }
    c.onpointerdown = function (e) { painting = true; paint(e); }; c.onpointermove = function (e) { if (painting) paint(e); }; window.addEventListener('pointerup', function () { painting = false; });
    host.querySelector('.chk').onclick = function () {
      var s = null; map.forEach(function (row, y) { row.forEach(function (v, x) { if (v === 'S') s = [x, y]; }); });
      var res = host.querySelector('.res');
      if (!s) { res.innerHTML = '<b class="bad">출발점(S)이 없어요!</b> 출발 타일을 1칸 칠하세요.'; return; }
      mark = map.map(function (r) { return r.map(function () { return 0; }); });
      var q = [s]; mark[s[1]][s[0]] = 1;
      while (q.length) { var p = q.shift(); [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) { var x = p[0] + d[0], y = p[1] + d[1]; if (x >= 0 && y >= 0 && x < CW && y < CH && map[y][x] !== '#' && !mark[y][x]) { mark[y][x] = 1; q.push([x, y]); } }); }
      var keys = 0, keysOk = 0, exitOk = false, exits = 0;
      map.forEach(function (row, y) { row.forEach(function (v, x) { if (v === 'K') { keys++; if (mark[y][x]) keysOk++; else mark[y][x] = 2; } if (v === 'E') { exits++; if (mark[y][x]) exitOk = true; else mark[y][x] = 2; } }); });
      draw();
      res.innerHTML = (keysOk === keys && exitOk && keys >= 3 ? '<b class="good">CLEAR! 모든 열쇠(' + keys + '개)와 탈출구에 갈 수 있어요.</b>' : '<b class="bad">문제 발견!</b>') +
        '<br>도달 가능한 열쇠: ' + keysOk + ' / ' + keys + (keys < 3 ? ' <span class="bad">(열쇠 자리가 3개 이상 필요)</span>' : '') + '<br>탈출구: ' + (exits ? (exitOk ? '도달 가능' : '<span class="bad">막혀 있음</span>') : '<span class="bad">없음</span>') + '<br><span class="note">초록 = 갈 수 있는 칸, 빨강 = 갈 수 없는 목표</span>';
    };
    draw();
  };

  /* -------------------------------------------------------------- BALANCE LAB */
  WIDGETS.balance = function (host) {
    var P = { speed: 100, life: 3, spawn: 1000, enemy: 50, goal: 20 };
    var DEF = JSON.parse(JSON.stringify(P));
    var S = [['speed', '우주선 속도', 40, 200, 10], ['life', '시작 체력', 1, 9, 1], ['spawn', '적 등장 주기(ms)', 300, 2000, 100], ['enemy', '적 속도', 20, 150, 10], ['goal', '목표 점수', 5, 50, 5]];
    host.innerHTML = '<div class="row" style="gap:20px"><div class="col f3 game-box"><div class="cvh" style="position:relative"></div>' +
      '<div class="gctl"><span class="preview-badge">HTML 체험판</span><span>←→↑↓ 이동 · 스페이스 발사 (화면 클릭 후)</span><button class="pbtn small sky st">▶ 시작 / 다시</button><button class="pbtn small ghost df">기본값</button></div></div>' +
      '<div class="col f2"><div class="sl"></div><div class="panel-title">예상 난이도</div><div class="diff-meter">' + '<i></i>'.repeat(10) + '</div><div class="dtx note"></div>' +
      '<div class="wblk"></div></div></div>';
    var sl = host.querySelector('.sl');
    S.forEach(function (s) {
      var d = document.createElement('div'); d.className = 'slider-row';
      d.innerHTML = '<span>' + s[1] + '</span><input type="range" min="' + s[2] + '" max="' + s[3] + '" step="' + s[4] + '" value="' + P[s[0]] + '"><output>' + P[s[0]] + '</output>';
      var inp = d.querySelector('input'); inp.oninput = function () { P[s[0]] = +inp.value; d.querySelector('output').textContent = inp.value; meter(); };
      sl.appendChild(d);
    });
    function meter() {
      var d = 0;
      d += (P.enemy - 20) / 130 * 3; d += (2000 - P.spawn) / 1700 * 3.2; d += (9 - P.life) / 8 * 1.8; d += (200 - P.speed) / 160 * 1.2; d += (P.goal - 5) / 45 * 0.8;
      var n = Math.max(1, Math.min(10, Math.round(d)));
      host.querySelectorAll('.diff-meter i').forEach(function (i, k) { i.className = k < n ? 'on' : ''; });
      host.querySelector('.dtx').textContent = n <= 3 ? '쉬움 — 초보자도 쉽게 이길 수 있어요' : n <= 6 ? '적당함 — 집중하면 이길 수 있어요' : n <= 8 ? '어려움 — 연습이 필요해요' : '매우 어려움 — 거의 불가능할 수도!';
      host.querySelector('.wblk').innerHTML = window.AQ_renderBlocks([['controller', '{ship} 를 버튼으로 이동, vx (' + P.speed + ') vy (' + P.speed + ')'], ['info', '생명치 정하기 (' + P.life + ')'], ['^game', '게임 업데이트하기 시간 <' + P.spawn + '> ms', [['sprites', '{enemy} 속도 설정 vx (0) vy (' + P.enemy + ')']]], ['logic', '만약 ⟪logic|«info|현재 점수» <≥> (' + P.goal + ')⟫ 이면', [['game', '게임 오버 <승리>']]]], 's');
    }
    meter();
    var r = cv(host.querySelector('.cvh'), W, H), c = r[0], g = r[1]; c.tabIndex = 0;
    var ship = art('ship'), alien = art('alien'), laser = art('laser'), heart = art('heart');
    var st, keys = {};
    function reset() { st = { x: 80, y: 100, life: P.life, score: 0, en: [], sh: [], t: 0, next: 0, over: '', inv: 0, P: JSON.parse(JSON.stringify(P)) }; }
    reset(); st.over = 'PRESS START';
    c.addEventListener('keydown', function (e) { keys[e.key] = true; if (e.key === ' ') { e.preventDefault(); fire(); } if (e.key.indexOf('Arrow') === 0) e.preventDefault(); });
    c.addEventListener('keyup', function (e) { keys[e.key] = false; });
    function fire() { if (!st.over) st.sh.push({ x: st.x, y: st.y - 8 }); }
    host.querySelector('.st').onclick = function () { reset(); c.focus(); };
    host.querySelector('.df').onclick = function () { P = JSON.parse(JSON.stringify(DEF)); sl.querySelectorAll('.slider-row').forEach(function (d, i) { d.querySelector('input').value = P[S[i][0]]; d.querySelector('output').textContent = P[S[i][0]]; }); meter(); };
    var stars = []; for (var i = 0; i < 30; i++) stars.push([Math.random() * W, Math.random() * H, Math.random() * 20 + 10]);
    loop(function (dt) {
      g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
      stars.forEach(function (s) { s[1] += s[2] * dt; if (s[1] > H) s[1] = 0; g.fillStyle = '#fff'; g.fillRect(s[0] | 0, s[1] | 0, 1, 1); });
      var p = st.P;
      if (!st.over) {
        st.t += dt * 1000;
        var vx = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0), vy = (keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0);
        st.x = Math.max(8, Math.min(W - 8, st.x + vx * p.speed * dt)); st.y = Math.max(8, Math.min(H - 8, st.y + vy * p.speed * dt));
        if (st.t >= st.next) { st.next += p.spawn; st.en.push({ x: 10 + Math.random() * 140, y: 0 }); }
        st.en.forEach(function (e) { e.y += p.enemy * dt; }); st.sh.forEach(function (s) { s.y -= 150 * dt; });
        st.en = st.en.filter(function (e) {
          if (e.y > H + 8) return false;
          for (var k = 0; k < st.sh.length; k++) if (Math.abs(st.sh[k].x - e.x) < 8 && Math.abs(st.sh[k].y - e.y) < 10) { st.sh.splice(k, 1); st.score++; if (st.score >= p.goal) st.over = 'YOU WIN!'; return false; }
          if (Math.abs(st.x - e.x) < 11 && Math.abs(st.y - e.y) < 11) { st.life--; if (st.life <= 0) st.over = 'GAME OVER'; return false; }
          return true;
        });
        st.sh = st.sh.filter(function (s) { return s.y > -8; });
      }
      st.en.forEach(function (e) { g.drawImage(alien, Math.round(e.x - 8), Math.round(e.y - 8)); });
      st.sh.forEach(function (s) { g.drawImage(laser, Math.round(s.x - 8), Math.round(s.y - 8)); });
      g.drawImage(ship, Math.round(st.x - 8), Math.round(st.y - 8));
      for (var h = 0; h < Math.min(st.life, 9); h++) g.drawImage(heart, 1 + h * 9, 1, 9, 9);
      g.fillStyle = '#fff'; g.font = '8px monospace'; g.textAlign = 'right'; g.fillText(st.score + '/' + p.goal, W - 3, 9); g.textAlign = 'left';
      if (st.over) { g.fillStyle = 'rgba(0,0,0,.6)'; g.fillRect(0, 48, W, 24); g.fillStyle = st.over === 'YOU WIN!' ? '#fff609' : '#F5F0DF'; g.textAlign = 'center'; g.font = '10px monospace'; g.fillText(st.over, 80, 64); g.textAlign = 'left'; }
    });
  };

  window.AQ_mountWidgets = function (root) {
    root.querySelectorAll('[data-widget]').forEach(function (el) { var w = WIDGETS[el.getAttribute('data-widget')]; if (w) w(el); });
  };
})();
