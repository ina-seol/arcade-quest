/* ARCADE QUEST — presentation engine
   localStorage 에는 현재 슬라이드 위치, 미션 체크 상태, EXP, 화면 설정만 저장한다. (개인정보 저장 없음) */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var KEY = 'arcadeQuest.v1';
  var store = (function () { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } })();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  store.checks = store.checks || {}; store.exp = store.exp || 0;

  var MK = 'https://arcade.makecode.com/';
  var DAYS = window.AQ_DAYS, SL = window.AQ_SLIDES;
  var MIS = {}; window.AQ_MISSIONS.forEach(function (m) { MIS[m.id] = m; });
  var GAMES = { dungeon: window.AQ_DUNGEON, galaxy: window.AQ_GALAXY };
  var TPL = {}; window.AQ_TEMPLATES.forEach(function (t) { TPL[t.id] = t; });
  var PLAN = {}; window.AQ_PLANS.forEach(function (p) { PLAN[p.level] = p; });
  SL.forEach(function (s, i) { s.i = i; if (!s.id) s.id = 's' + i; });

  function code(path) { return (window.AQ_CODE && window.AQ_CODE[path]) || '// 소스 파일: resources/' + path; }
  function vbadge(path) {
    var v = window.AQ_VERIFY && window.AQ_VERIFY.compile[path.split('/').pop()];
    if (!v) return '';
    return '<span class="chip" style="background:var(--mint);font-size:14px" title="pxt-arcade ' + window.AQ_VERIFY.version + ' 컴파일·블록 변환 검증">✔ 컴파일 검증</span>';
  }
  function img(name, sz, cls) { return '<img class="px-img ' + (cls || '') + '" alt="" src="' + window.AQ_artURL(name, 4) + '" style="width:' + (sz || 64) + 'px;height:' + (sz || 64) + 'px">'; }
  function sim(id) { return (window.AQ_SIMIMG && window.AQ_SIMIMG[id]) || 'assets/images/sim/' + id + '.png'; }
  function kick(s, label) {
    var d = DAYS[s.day] || DAYS[0];
    return '<div class="kicker">' + (s.lv ? '<span>LEVEL ' + String(s.lv).padStart(2, '0') + '</span><span>·</span>' : (s.day ? '<span>' + d.stage + '</span><span>·</span>' : '')) + '<span>' + esc(label || s.sec || '') + '</span></div>';
  }
  function foot(s) { return '<div class="slide-foot"><span>' + (s.lv ? 'LEVEL ' + String(s.lv).padStart(2, '0') + ' / 10' : (DAYS[s.day] || DAYS[0]).en) + '</span><span>' + (s.exp ? 'EXP +' + s.exp : '') + '</span></div>'; }
  function codePanel(path, opts) {
    opts = opts || {};
    var c = code(path), id = 'c' + Math.random().toString(36).slice(2, 8);
    return '<div class="code-wrap ' + (opts.cls || '') + '" style="' + (opts.style || 'flex:1') + '"><div class="code-bar"><span>JavaScript · ' + esc(path.split('/').pop()) + '</span>' + vbadge(path) + '<span class="grow"></span>' +
      '<button class="pbtn small sky" data-copy="' + esc(path) + '">⧉ 코드 복사</button>' +
      '<a class="pbtn small ghost" href="resources/' + esc(path) + '" download>⬇ .ts</a>' +
      '<a class="pbtn small ghost" href="' + MK + '" target="_blank" rel="noopener">MakeCode ↗</a></div>' +
      (opts.reveal ? '<div class="reveal" style="flex:1;display:flex;min-height:0"><div class="cover"><button class="pbtn" data-reveal>정답 코드 펼치기</button></div><pre class="code content" id="' + id + '">' + window.AQ_highlight(c, { hl: opts.hl }) + '</pre></div>'
        : '<pre class="code" id="' + id + '">' + window.AQ_highlight(c, { hl: opts.hl }) + '</pre>') + '</div>';
  }
  function playBtn(game, label) { return '<button class="pbtn mint" data-play="' + game + '">▶ ' + (label || '실제 게임 플레이') + '</button>'; }
  function checklist(key, items) {
    return '<ul class="check-list">' + items.map(function (t, i) { var k = key + ':' + i; return '<li><label><input type="checkbox" data-ck="' + k + '"' + (store.checks[k] ? ' checked' : '') + '><span>' + t + '</span></label></li>'; }).join('') + '</ul>';
  }
  function timerBox(min, label) {
    return '<div class="pframe dark pad center" style="gap:8px"><div class="panel-title" style="justify-content:center">' + esc(label || 'BUILD TIME') + '</div><div class="big-timer slide-timer" data-min="' + min + '">' + String(min).padStart(2, '0') + ':00</div>' +
      '<div class="timer-row no-print"><button class="pbtn" data-timer="start" data-min="' + min + '" data-label="' + esc(label || '') + '">▶ 시작</button><button class="pbtn ghost" data-timer="pause">❚❚</button><button class="pbtn ghost" data-timer="add">+1분</button><button class="pbtn ghost" data-timer="reset">↺</button></div></div>';
  }
  function npc(name, text, speaker) { return '<div class="row" style="align-items:flex-end;gap:18px">' + img(name, 128, 'bob') + '<div class="dialog pframe f1" style="font-size:29px;line-height:1.5"><span class="speaker">' + esc(speaker || 'NPC') + '</span>' + text + '</div></div>'; }
  function bonusBox(q, ans) {
    return '<div class="bonus pframe gold">' + img('star', 44) + '<div class="f1"><div class="bt">BONUS QUEST</div><p>' + esc(q) + '</p></div>' +
      (ans ? '<button class="pbtn small ghost" data-toggle-next>정답 블록</button><div class="hidden-ans" hidden style="position:absolute;right:20px;bottom:90px;z-index:5;max-width:820px"><div class="pframe pad" style="background:#252740">' + window.AQ_renderBlocks(ans) + '</div></div>' : '') + '</div>';
  }

  /* ------------------------------------------------------------------ RENDERERS */
  var R = {};
  R.title = function () {
    var stars = ''; for (var i = 0; i < 70; i++) stars += '<i style="left:' + (i * 37 % 100) + '%;top:' + (i * 53 % 88) + '%;animation-delay:' + (i % 7) * .3 + 's;' + (i % 3 ? 'width:2px;height:2px' : '') + '"></i>';
    return '<div class="slide title-screen" data-day="0"><div class="starfield">' + stars + '</div><div class="ground-strip" style="background-image:url(' + window.AQ_artURL('wall', 4) + ')"></div>' +
      '<div class="tag">MAKECODE ARCADE · 정보캠프</div><div class="logo-big">ARCADE<br>QUEST</div><div class="sub">GAME DEVELOPER CAMP</div>' +
      '<div class="title-cast">' + img('dev', 96, 'bob') + img('hero', 80) + img('slime', 72) + img('robot', 80) + img('ship', 80) + img('alien', 72) + img('boss', 96, 'bob') + '</div>' +
      '<div class="meta">10 LEVELS · 5 STAGES</div><div class="sub" style="font-size:30px;color:var(--gold)">CREATE YOUR OWN GAME!</div>' +
      '<button class="press blink" data-go="next" autofocus>▶ PRESS START</button><div class="note">← → 방향키로 이동 · F 전체 화면 · T 목차 · C 코드북 · Q 퀴즈</div></div>';
  };
  R.worldmap = function () {
    var pos = [[12, 70], [31, 32], [52, 66], [72, 30], [89, 64]];
    var arts = ['dev', 'key', 'ship', 'hammer', 'trophy'];
    var path = pos.map(function (p) { return p[0] + ',' + p[1]; }).join(' ');
    var h = '<div class="slide" data-day="0"><div class="kicker"><span>WORLD MAP</span><span>·</span><span>5일간의 퀘스트</span></div><h2>STAGE SELECT</h2><div class="worldmap pframe dark">' +
      '<svg class="path" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="' + path + '" fill="none" stroke="#595B82" stroke-width="1.6" stroke-dasharray="2 1.6" vector-effect="non-scaling-stroke" style="stroke-width:8px"/></svg>';
    for (var d = 1; d <= 5; d++) {
      var D = DAYS[d], first = SL.filter(function (s) { return s.day === d; })[0];
      var done = SL.filter(function (s) { return s.day === d; }).every(function (s) { return s.i <= (store.max || 0); });
      h += '<button class="stage-node" data-day="' + d + '" data-goto="' + first.i + '" style="left:' + pos[d - 1][0] + '%;top:' + pos[d - 1][1] + '%">' +
        '<div class="isle pframe accent" style="border-radius:50%;background:radial-gradient(circle,var(--a2) 0 45%,var(--a1) 46% 70%,#0e0f1f 71%)">' + img(arts[d - 1], 112) + (done ? img('flag', 36, 'flag') : '') + '</div>' +
        '<div class="lbl">' + D.stage + '</div><div class="nm">' + D.en + '</div><div class="lv">' + D.ko + ' · LEVEL ' + D.levels.join('·') + '</div></button>';
    }
    return h + '</div></div>';
  };
  R.text = function (s) {
    return '<div class="slide" data-day="' + s.day + '">' + kick(s) + '<h2>' + esc(s.title) + '</h2><div class="row f1" style="min-height:0">' +
      '<div class="col f3">' + s.body + '</div>' + (s.side ? '<div class="col f2">' + s.side + '</div>' : '') + '</div>' + foot(s) + '</div>';
  };
  R.stage = function (s) {
    var D = DAYS[s.day];
    var bgsrc = (window.AQ_BG && window.AQ_BG['stage' + s.day]) || 'assets/backgrounds/stage' + s.day + '.png';
    return '<div class="slide center" data-day="' + s.day + '" style="gap:16px;background:linear-gradient(rgba(23,24,46,.72),rgba(23,24,46,.88)),url(' + bgsrc + ') center/cover;image-rendering:pixelated">' +
      '<div class="tag" style="font-size:30px">' + D.stage + '</div><h2 style="font-size:96px;color:var(--a1)">' + D.en + '</h2><div class="big" style="color:var(--a2)">' + D.ko + '</div>' +
      '<div class="row" style="gap:30px;justify-content:center;margin:10px 0">' + D.cast.map(function (a) { return img(a, 120, 'bob'); }).join('') + '</div>' +
      '<div class="pframe pad" style="max-width:1100px;font-size:26px">' + D.story + '</div><div class="row" style="gap:16px;justify-content:center">' +
      D.levels.map(function (l) { return '<span class="chip" style="font-size:24px">LEVEL ' + String(l).padStart(2, '0') + ' · ' + esc(PLAN[l].title) + '</span>'; }).join('') + '</div></div>';
  };
  R.level = function (s) {
    var P = PLAN[s.lv];
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'LEVEL INTRO — 오늘의 미션') +
      '<div class="row f1" style="align-items:center"><div class="col f3" style="gap:26px"><h2 style="font-size:84px;color:var(--a1)">LEVEL ' + String(s.lv).padStart(2, '0') + '</h2><h2>' + esc(P.title) + '</h2><div class="tag" style="font-size:26px">' + P.en + '</div>' +
      npc(s.npc || 'dev', s.quest, s.speaker || 'QUEST GIVER') + '</div><div class="col f2 center">' + (s.shot ? '<img class="screen" src="' + sim(s.shot) + '" alt="게임 화면">' : img(s.art || 'gamepad', 320, 'bob')) + '</div></div>' + foot(s) + '</div>';
  };
  R.goals = function (s) {
    var P = PLAN[s.lv], total = P.flow.reduce(function (a, f) { return a + f[0]; }, 0);
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'LEARNING GOAL — 학습 목표') + '<h2>' + esc(P.title) + '</h2><div class="row f1">' +
      '<div class="col f1"><div class="pframe pad"><div class="panel-title">QUEST GOALS</div><ul class="goal-list">' + P.goals.map(function (g) { return '<li>' + esc(g) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="pframe dark pad"><div class="panel-title">CODING SKILLS</div><div class="row" style="flex-wrap:wrap;gap:8px">' + P.concepts.map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') + '</div></div></div>' +
      '<div class="col f1"><div class="panel-title">QUEST LOG · ' + total + '분</div><div class="timeline">' + P.flow.map(function (f) { return '<div class="tl-item"><span class="m">' + f[0] + '분</span><span>' + esc(f[1]) + '<br><span class="w">' + esc(f[2]) + '</span></span><span class="w">' + esc(f[3]) + '</span></div>'; }).join('') + '</div></div></div>' + foot(s) + '</div>';
  };
  R.preview = function (s) {
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'GAME PREVIEW — 완성 게임 체험') + '<h2>' + esc(s.title) + '</h2><div class="row f1" style="min-height:0">' +
      '<div class="col f3" style="min-height:0"><div class="player-host pframe" style="flex:1;min-height:0;position:relative;background:#0e0f1f" data-game="' + s.game + '"><div class="center" style="position:absolute;inset:0;gap:16px">' +
      '<img class="screen" style="width:60%" src="' + sim(s.shot) + '" alt=""><div>' + playBtn(s.game, '여기서 플레이 (MakeCode 런타임)') + '</div></div></div></div>' +
      '<div class="col f2 preview-side" style="min-height:0;font-size:21px">' + s.body + '<div class="note">이 미리보기는 resources 폴더의 MakeCode 소스를 공식 Arcade 시뮬레이터 런타임으로 실행한 것입니다. 블록 코딩은 MakeCode 편집기에서 합니다.</div>' +
      '<div class="row" style="gap:10px;flex-wrap:wrap"><a class="pbtn sky" href="games/player.html?game=' + s.game + '" target="_blank" rel="noopener">새 창으로 열기 ↗</a></div></div></div>' + foot(s) + '</div>';
  };
  R.concept = function (s) {
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'CONCEPT — 코딩 개념') + '<h2>' + esc(s.title) + '</h2><div class="row f1" style="min-height:0">' +
      '<div class="col ' + (s.wide ? 'f2' : 'f1') + '">' + s.body + '</div>' + (s.widget ? '<div class="col f1" data-widget="' + s.widget + '"></div>' : (s.side ? '<div class="col f1">' + s.side + '</div>' : '')) + '</div>' + foot(s) + '</div>';
  };
  R.widget = function (s) {
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, s.sec || 'INTERACTIVE') + '<h2>' + esc(s.title) + '</h2>' + (s.body || '') + '<div class="f1" data-widget="' + s.widget + '" style="min-height:0"></div>' + foot(s) + '</div>';
  };
  function questLayout(s, o) {
    // o: {qno, title, path, npc, tree, guide, shot, resultText, bonus, bonusAns, file, hl}
    return '<div class="slide" data-day="' + s.day + '" style="gap:14px">' + kick(s, o.head) +
      '<div class="quest-head pframe">' + img(o.npc || 'dev', 84, 'npc') + '<div class="f1"><div class="qno">' + o.qno + '</div><div class="qtitle">' + esc(o.title) + '</div><div class="qpath">' + esc(o.path) + '</div></div>' +
      '<div class="col" style="gap:8px;align-items:flex-end"><button class="pbtn small sky" data-show-code>⟨/⟩ 정답 코드</button>' + (o.extra || '') + '</div></div>' +
      '<div class="row quest-body"><div class="col f3" style="min-height:0"><div class="pframe dark pad f1" style="overflow:auto;min-height:0"><div class="panel-title">BLOCK GUIDE<span class="grow"></span><span class="note" style="font-family:var(--font-body)">금색 테두리 = 새로 넣는 블록</span></div>' +
      '<div class="row" style="gap:18px;align-items:flex-start"><div class="f1" style="min-width:0">' + window.AQ_renderBlocks(o.tree) + '</div><div style="flex:0 0 40%">' + window.AQ_renderGuide(o.guide) + '</div></div></div></div>' +
      '<div class="col f2" style="min-height:0"><div class="pframe dark pad"><div class="result-hud"><span>RESULT</span><span>' + (o.hud || '') + '</span></div>' +
      (o.shot ? '<img class="screen" src="' + sim(o.shot) + '" alt="실행 결과 화면">' : '<div class="screen center" style="color:var(--muted);font-size:18px">실행 화면은 직접 확인!</div>') +
      '<div class="screen-cap">' + esc(o.resultText || '') + '</div></div>' + (o.side || '') + '</div></div>' +
      (o.bonus ? bonusBox(o.bonus, o.bonusAns) : '') + foot(s) +
      '<div class="code-drawer" hidden style="position:absolute;inset:150px 56px 60px;z-index:8;display:flex;flex-direction:column"><div class="pframe" style="flex:1;display:flex;flex-direction:column;padding:12px;min-height:0;background:#1b1c35">' +
      '<div class="row" style="align-items:center;margin-bottom:8px"><div class="panel-title f1" style="margin:0">ANSWER CODE — 정답 JavaScript (노란 줄 = 이번에 추가)</div><button class="pbtn small coral" data-show-code>닫기 ✕</button></div>' + codePanel(o.file, { hl: o.hl }) + '</div></div></div>';
  }
  R.mission = function (s) {
    var m = MIS[s.m];
    var errs = '<button class="pbtn small coral" data-toggle-next>🐞 자주 하는 실수</button><div class="pop pframe" hidden><div class="panel-title">COMMON ERRORS — 흔히 발생하는 오류</div>' +
      m.errors.map(function (e) { return '<p style="margin:0 0 10px"><b class="bad">✖ ' + esc(e.bug) + '</b><br><span class="good">→ ' + esc(e.fix) + '</span></p>'; }).join('') + '<div class="panel-title" style="margin-top:6px">LEARNING GOAL</div><p>' + esc(m.goal) + '</p></div>';
    return questLayout(s, { head: 'QUEST ' + String(m.no).padStart(2, '0') + ' · ' + (m.tier === 'core' ? '필수 미션' : '심화 미션'), qno: 'MISSION ' + String(m.no).padStart(2, '0') + ' — ' + m.en, title: m.problem, path: m.path + '  |  핵심: ' + m.key,
      npc: m.npc, tree: m.tree, guide: m.guide, shot: m.result, resultText: m.resultText, bonus: m.bonus.q, bonusAns: m.bonus.a, file: m.code, hl: (window.AQ_CODE_HL || {})[m.code], extra: errs,
      hud: m.no >= 7 ? 'SCORE ✔' : '' });
  };
  R.step = function (s) {
    var G = GAMES[s.game], st = G.steps[s.n - 1];
    var total = G.steps.length;
    var prog = '<div class="row" style="gap:3px;margin-top:6px">' + G.steps.map(function (x) { return '<i style="flex:1;height:10px;background:' + (x.n < s.n ? 'var(--a2)' : x.n === s.n ? 'var(--gold)' : '#2b2d4a') + '"></i>'; }).join('') + '</div>';
    return questLayout(s, { head: 'CODE GUIDE — ' + G.title + ' STEP ' + s.n + ' / ' + total, qno: G.title + ' · STEP ' + String(s.n).padStart(2, '0'), title: st.t, path: G.ko + '  |  ' + (st.guide[0].cat ? window.AQ_CAT[st.guide[0].cat][1] + ' 카테고리부터' : '직접 해 보기'),
      npc: s.game === 'dungeon' ? 'hero' : 'robot', tree: st.tree, guide: st.guide, shot: st.result || (s.game === 'dungeon' ? 'DE' : 'GD') + String(s.n).padStart(2, '0'), resultText: s.rt || '', file: st.file, hl: (window.AQ_CODE_HL || {})[st.file], extra: prog,
      bonus: s.bonus || null });
  };
  R.fullcode = function (s) {
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'COMPLETE SOURCE — 전체 블록과 코드') + '<h2>' + esc(s.title) + '</h2><div class="row f1" style="min-height:0">' +
      '<div class="col f1 pframe dark pad" style="overflow:auto;min-height:0">' + ((s.tree || window.AQ_FULLTREES[s.treeKey]) ? window.AQ_renderBlocks(s.tree || window.AQ_FULLTREES[s.treeKey], 's') : '') + (s.note ? '<p class="note" style="margin-top:12px">' + s.note + '</p>' : '') + '</div>' +
      '<div class="col f1" style="min-height:0">' + codePanel(s.file, { cls: 'code-small' }) + '</div></div>' + foot(s) + '</div>';
  };
  R.blueprint = function (s) {
    var G = GAMES.dungeon, M = window.AQ_MAPS[s.map || 'dungeon'];
    var legend = {}; G.tiles.forEach(function (t) { legend[t[0]] = t; });
    var cells = M.map(function (row) { return row.split('').map(function (ch) { var t = legend[ch] || legend['.']; return '<img class="px-img" src="' + window.AQ_galSrc(t[1]) + '" alt="' + ch + '" title="' + esc(t[2]) + '">'; }).join(''); }).join('');
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'MAP BLUEPRINT — 타일맵 설계도') + '<h2>' + esc(s.title) + '</h2><div class="row f1" style="min-height:0">' +
      '<div class="col f3 center"><div style="display:grid;grid-template-columns:repeat(' + M[0].length + ',1fr);width:100%;max-width:920px;border:4px solid var(--ink);box-shadow:0 0 0 4px var(--line)" class="bp">' + cells + '</div></div>' +
      '<div class="col f2"><div class="pframe dark pad"><div class="panel-title">TILE LEGEND · ' + M[0].length + '×' + M.length + '</div><table class="mtbl">' + G.tiles.map(function (t) { return '<tr><td style="width:56px"><img class="px-img" style="width:40px;height:40px" src="' + window.AQ_galSrc(t[1]) + '"></td><td>' + esc(t[2]) + '<br><span class="note">갤러리 ' + esc(t[1]) + '</span></td></tr>'; }).join('') + '</table></div>' +
      '<div class="achv">' + img('trophy', 40) + '<span>경로 검증 완료: 출발점에서 열쇠 3개·몬스터 칸·탈출구 포함 ' + s.reach + '칸 모두 도달 가능</span></div><p class="note">타일맵 편집기에서 크기를 20×15로 바꾸고 이 설계도를 보며 칠하세요. 벽은 "벽 그리기" 도구로 따로 칠해야 합니다.</p></div></div>' + foot(s) + '</div>';
  };
  R.build = function (s) {
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'BUILD TIME — 직접 만들기') + '<h2>' + esc(s.title) + '</h2><div class="row f1" style="min-height:0">' +
      '<div class="col f3"><div class="pframe pad"><div class="panel-title">MISSION CHECKLIST</div>' + checklist(s.id, s.tasks) + '</div>' + (s.hint ? '<div class="pframe dark pad" style="font-size:20px"><div class="panel-title">HINT</div>' + s.hint + '</div>' : '') + '</div>' +
      '<div class="col f2">' + timerBox(s.min, s.tlabel || 'BUILD TIME') + (s.side || '') + '</div></div>' + foot(s) + '</div>';
  };
  R.challenge = function (s) {
    var list = s.items || (GAMES[s.game] ? GAMES[s.game].advanced : []);
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'CHALLENGE — 추가 미션') + '<h2>' + esc(s.title) + '</h2><div class="grid3 f1" style="align-content:start">' +
      list.map(function (a) { return '<div class="card pframe dark"><h4>' + esc(a.id) + ' ' + esc(a.t) + ' <span style="float:right;color:var(--gold)">' + (a.lv || '') + '</span></h4><p>' + esc(a.d) + '</p></div>'; }).join('') + '</div>' +
      (s.file ? '<div class="row" style="gap:10px;align-items:center"><span class="note">정답 모음(모두 컴파일·실행 검증):</span><button class="pbtn small sky" data-copy="' + s.file + '">⧉ 정답 코드 복사</button><a class="pbtn small ghost" href="resources/' + s.file + '" download>⬇ .ts</a>' + (s.play ? playBtn(s.play, '정답 게임 플레이') : '') + '</div>' : '') + foot(s) + '</div>';
  };
  R.debug = function (s) {
    var list = s.items || GAMES[s.game].debug;
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'DEBUG LAB — 오류 수정') + '<h2>' + esc(s.title) + '</h2><div class="row f1" style="min-height:0"><div class="col f1" style="overflow:auto;min-height:0;gap:10px">' +
      list.map(function (d, i) { return '<div class="pframe dark" style="padding:10px 14px;display:flex;gap:12px;align-items:flex-start">' + img('bug', 40) + '<div class="f1"><b style="color:var(--coral)">BUG ' + (i + 1) + '</b> ' + esc(d[0]) + '<div class="reveal" style="margin-top:6px"><div class="cover" style="position:relative;inset:auto;padding:4px"><button class="pbtn small ghost" data-reveal>해결 방법 보기</button></div><div class="content good" style="font-size:20px">→ ' + esc(d[1]) + '</div></div></div></div>'; }).join('') +
      '</div>' + (s.side ? '<div class="col" style="flex:0 0 34%">' + s.side + '</div>' : '') + '</div>' + foot(s) + '</div>';
  };
  R.clear = function (s) {
    var qs = (s.quiz || []).map(function (n) { return window.AQ_QUIZ[n - 1]; });
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'LEVEL CLEAR — 학습 확인') + '<div class="row" style="align-items:center;gap:20px">' + img('trophy', 80, 'bob') + '<h2 class="f1">LEVEL ' + String(s.lv).padStart(2, '0') + ' CLEAR?</h2>' +
      '<div class="achv">' + img('star', 40) + '<span>퀴즈를 맞히면 EXP +10</span></div></div><div class="row f1" style="min-height:0">' +
      '<div class="col f1"><div class="pframe pad"><div class="panel-title">MISSION CHECK</div>' + checklist(s.id, s.checks) + '</div></div>' +
      '<div class="col f2 pframe dark pad" style="overflow:auto;min-height:0"><div class="panel-title">CODE CHALLENGE<span class="grow"></span>' + qs.map(function (q, i) { return '<button class="pbtn small ghost" data-qpick="' + i + '">Q' + q.no + '</button>'; }).join('') + '</div><div class="qhost" data-qs="' + (s.quiz || []).join(',') + '"></div></div></div>' + foot(s) + '</div>';
  };
  R.submit = function (s) {
    var C = window.AQ_CLASSROOM[s.dayNo - 1], G = window.AQ_SAVE_GUIDE;
    return '<div class="slide submit-compact" data-day="' + s.day + '">' + kick(s, 'SAVE & SUBMIT — 저장 및 클래스룸 제출') + '<h2>' + esc(C.title) + '</h2><div class="row f1" style="min-height:0">' +
      '<div class="col f1"><div class="pframe pad"><div class="panel-title">SAVE POINT ' + img('disk', 28) + '</div><ol class="gsteps">' + G.save.map(function (t) { return '<li><span>' + esc(t) + '</span></li>'; }).join('') + '</ol></div>' +
      '<div class="pframe dark pad" style="font-size:19px"><b style="color:var(--gold)">파일 이름</b> <span class="kbd">' + esc(C.file) + '</span><br><span class="note">' + esc(G.warn) + '</span></div></div>' +
      '<div class="col f1" style="min-height:0;overflow:auto"><div class="pframe pad"><div class="panel-title">제출 내용</div><ul>' + C.submit.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="pframe dark pad"><div class="panel-title">제출 전 체크</div>' + checklist(s.id, C.check) + '</div>' +
      '<div class="row" style="gap:10px"><button class="pbtn sky" data-copy-text="classroom:' + s.dayNo + '">⧉ 과제 안내문 복사</button><a class="pbtn ghost" href="resources/classroom/DAY0' + s.dayNo + '_assignment.txt" download>⬇ 안내문 .txt</a></div></div></div>' + foot(s) + '</div>';
  };
  R.break = function (s) {
    return '<div class="slide center" data-day="' + s.day + '" style="gap:16px"><div class="tag" style="font-size:28px">SAVE POINT · BREAK TIME</div><h2 style="font-size:72px">쉬는 시간 10분</h2>' +
      '<div class="row" style="gap:24px">' + img('heart', 90, 'bob') + img('slime', 90) + img('coin', 90, 'bob') + '</div>' +
      '<div class="pframe pad" style="width:900px">' + timerBox(10, 'HP 회복 중…') + '<div class="hpbar" style="margin-top:16px"><i class="hp-fill" style="width:0%"></i></div></div>' +
      '<p class="note">💾 쉬기 전에 MakeCode 저장! · 눈 쉬기 · 물 마시기 · 크롬북 화면 덮기</p></div>';
  };
  R.templates = function (s) {
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'GAME GENRES — 장르 체험') + '<h2>' + esc(s.title) + '</h2><div class="grid3 f1" style="align-content:start">' +
      window.AQ_TEMPLATES.map(function (t, i) { return '<div class="card pframe dark" style="display:flex;gap:12px"><img class="px-img" src="' + sim(t.result) + '" style="width:44%;border:3px solid var(--ink)"><div class="f1"><h4>' + t.id + ' ' + t.name + '</h4><p>' + esc(t.ko) + '<br>난이도 ' + '★'.repeat(t.diff) + '☆'.repeat(3 - t.diff) + '<br>' + esc(t.time) + '</p>' +
        '<button class="pbtn small mint" data-play="' + t.id + '">▶ 플레이</button> <button class="pbtn small ghost" data-goto="' + (s.i + 1) + '" data-tpl="' + i + '">자세히</button></div></div>'; }).join('') + '</div>' + foot(s) + '</div>';
  };
  R.template = function (s) {
    var cur = s.cur || 0, t = window.AQ_TEMPLATES[cur];
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, 'TEMPLATE — 자율 제작 참고') + '<div class="row" style="gap:8px;flex-wrap:wrap">' + window.AQ_TEMPLATES.map(function (x, i) { return '<button class="pbtn small ' + (i === cur ? '' : 'ghost') + '" data-tpl-tab="' + i + '">' + x.id + ' ' + x.name + '</button>'; }).join('') + '</div>' +
      '<div class="row f1" style="min-height:0"><div class="col" style="flex:0 0 34%"><img class="screen" src="' + sim(t.result) + '" alt="' + esc(t.name) + ' 실행 화면">' +
      '<div class="pframe dark pad" style="font-size:18px"><b style="color:var(--gold)">' + esc(t.ko) + '</b> · 난이도 ' + '★'.repeat(t.diff) + '☆'.repeat(3 - t.diff) + ' · ' + esc(t.time) + '<br>추천: ' + esc(t.who) + '</div>' +
      '<div class="row" style="gap:8px;flex-wrap:wrap">' + playBtn(t.id, '플레이') + '<button class="pbtn small sky" data-copy="' + t.file + '">⧉ 엔진 코드 복사</button><a class="pbtn small ghost" href="resources/' + t.file + '" download>⬇ .ts</a></div></div>' +
      '<div class="col f1" style="min-height:0;overflow:auto"><div class="grid2"><div class="card pframe"><h4>핵심 기능</h4><ul>' + t.feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card pframe"><h4>바꿀 수 있는 변수</h4><table class="mtbl">' + t.vars.map(function (v) { return '<tr><td><span class="tok-var" style="color:#fff">' + v[0] + '</span></td><td>' + v[1] + '</td><td>' + esc(v[2]) + '</td></tr>'; }).join('') + '</table></div></div>' +
      '<div class="card pframe dark"><h4>핵심 코딩 블록</h4>' + window.AQ_renderBlocks(t.core, 's') + '</div>' +
      '<div class="grid2"><div class="card pframe dark"><h4>추가해 볼 기능</h4><p>' + t.ideas.map(esc).join(' · ') + '</p></div><div class="card pframe dark"><h4>공식 참고 자료</h4><p style="font-size:16px">' + t.docs.map(function (d) { return '<a href="' + d + '" target="_blank" rel="noopener">' + d.replace('https://arcade.makecode.com', '') + '</a>'; }).join('<br>') + '</p></div></div>' +
      '<div class="achv">' + img('scroll', 36) + '<span>RULE: 템플릿을 그대로 제출하면 안 돼요! 규칙 1가지 이상 바꾸기 또는 새 기능 1가지 이상 추가</span></div></div></div>' + foot(s) + '</div>';
  };
  function formHTML(F, key) {
    return '<div class="form-grid">' + F.fields.map(function (f, i) {
      var k = key + i, full = /스케치|발견한|좋았던|개선/.test(f[0]) ? ' full' : '';
      if (/스케치/.test(f[0])) return '<label class="full">' + esc(f[0]) + '<div class="sketch"></div></label>';
      if (f[2] === 'star') return '<label>' + esc(f[0]) + '<select data-f="' + k + '"><option value="">선택</option><option>★★★★★ 매우 그렇다</option><option>★★★★ 그렇다</option><option>★★★ 보통</option><option>★★ 조금 아니다</option><option>★ 아니다</option></select></label>';
      return '<label class="' + full + '">' + esc(f[0]) + '<textarea data-f="' + k + '" placeholder="' + esc(f[1]) + '" rows="2"></textarea></label>';
    }).join('') + '</div>';
  }
  R.form = function (s) {
    var F = s.form === 'gdd' ? window.AQ_GDD : window.AQ_REPORT;
    return '<div class="slide" data-day="' + s.day + '">' + kick(s, F.title) + '<div class="row" style="align-items:center"><h2 class="f1">' + esc(F.ko) + '</h2>' +
      '<button class="pbtn small sky" data-copy-text="' + s.form + '">⧉ 양식 복사 (Docs·Forms용)</button> <button class="pbtn small ghost" data-print="' + s.form + '">🖨 인쇄</button> <a class="pbtn small ghost" href="resources/worksheets/' + (s.form === 'gdd' ? 'GAME_DESIGN_DOCUMENT' : 'GAME_TEST_REPORT') + '.txt" download>⬇ .txt</a></div>' +
      '<div class="pframe dark pad f1" style="overflow:auto;min-height:0">' + formHTML(F, s.form) + '<p class="note" style="margin-top:8px">※ 이 화면에 적은 내용은 저장되지 않아요. 클래스룸의 Google 문서/설문에 작성해 제출하세요.</p></div>' + foot(s) + '</div>';
  };
  R.awards = function (s) {
    return '<div class="slide" data-day="5">' + kick(s, 'AWARDS — 시상') + '<h2>ARCADE FESTIVAL AWARDS</h2><div class="grid3 f1" style="align-content:center">' +
      window.AQ_AWARDS.map(function (a) { return '<div class="card pframe gold center" style="gap:8px;padding:22px">' + img(a[0], 84, 'bob') + '<h4 style="color:var(--gold);font-size:26px">' + a[1] + '</h4><p>' + esc(a[2]) + '</p></div>'; }).join('') + '</div>' + foot(s) + '</div>';
  };
  R.ending = function (s) {
    return '<div class="slide title-screen" data-day="5"><div class="logo-big" style="font-size:92px">GAME CLEAR!</div><div class="sub">YOU ARE A GAME DEVELOPER</div>' +
      '<div class="title-cast">' + ['dev', 'hero', 'slime', 'robot', 'ship', 'alien', 'trophy'].map(function (a) { return img(a, 88, a === 'trophy' ? 'bob' : ''); }).join('') + '</div>' +
      '<div class="pframe pad" style="font-size:26px;max-width:1100px">5일 동안 스프라이트 → 이벤트 → 변수·조건 → 타일맵 → 발사체 → 밸런스 → 나만의 게임까지! 집에서도 <b>arcade.makecode.com</b> 에서 계속 만들 수 있어요.</div>' +
      '<div class="meta">EXP <span class="exp-total">0</span> · THANK YOU FOR PLAYING</div><button class="pbtn" data-goto="1">↺ WORLD MAP</button></div>';
  };

  /* ------------------------------------------------------------------ APP */
  var App = window.AQ_App = {
    i: 0,
    init: function () {
      var h = location.hash.match(/s=([\w-]+)/);
      var start = 0;
      if (h) { var f = SL.filter(function (s) { return s.id === h[1]; })[0]; if (f) start = f.i; }
      else if (typeof store.i === 'number' && store.i < SL.length) start = store.i;
      this.buildNav(); this.buildTOC(); this.buildCodebook();
      if (store.rm) document.body.classList.add('reduce-motion');
      window.AQ_Timer.on(this.onTimer.bind(this));
      window.addEventListener('resize', this.fit.bind(this));
      document.addEventListener('keydown', this.onKey.bind(this));
      document.addEventListener('fullscreenchange', this.fit.bind(this));
      document.addEventListener('click', this.onClick.bind(this));
      document.addEventListener('change', function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-ck'); if (k) { store.checks[k] = e.target.checked; if (e.target.checked) App.addExp(5); save(); } });
      window.addEventListener('hashchange', function () { var m = location.hash.match(/s=([\w-]+)/); if (m) { var f = SL.filter(function (s) { return s.id === m[1]; })[0]; if (f && f.i !== App.i) App.go(f.i); } });
      this.go(start, true);
      this.updExp();
    },
    buildNav: function () {
      var st = $('#navSteps');
      st.innerHTML = SL.map(function (s, i) { var lvStart = i > 0 && SL[i - 1].lv !== s.lv; return '<button aria-label="' + (i + 1) + '번 슬라이드" title="' + (i + 1) + '. ' + esc(s.title || s.sec || s.type) + '" class="' + (lvStart ? 'lv' : '') + '" data-goto="' + i + '"></button>'; }).join('');
    },
    buildTOC: function () {
      var h = '<div class="toc-days">';
      for (var d = 0; d <= 5; d++) {
        var D = DAYS[d];
        h += '<div class="toc-day pframe dark" data-day="' + d + '"><h3>' + (d ? 'DAY ' + d + ' · ' : '') + D.en + '</h3><div class="note">' + D.ko + '</div>';
        var lastLv = -1;
        SL.forEach(function (s) {
          if (s.day !== d) return;
          if (s.lv && s.lv !== lastLv) { h += '<div class="lvl">LEVEL ' + String(s.lv).padStart(2, '0') + ' ' + esc(PLAN[s.lv].title) + '</div>'; lastLv = s.lv; }
          h += '<button data-goto="' + s.i + '" data-toc="' + s.i + '">' + (s.i + 1) + '. ' + esc(s.title || s.sec || s.type) + '</button>';
        });
        h += '</div>';
      }
      h += '</div><div class="toc-extra"><button class="pbtn sky" data-open="codebook">📖 PIXEL CODE BOOK</button><button class="pbtn lav" data-open="quiz">⚔ CODE CHALLENGE</button><button class="pbtn mint" data-open="res">📦 자료실 (다운로드)</button>' +
        '<button class="pbtn ghost" data-act="rm">애니메이션 줄이기</button><button class="pbtn ghost" data-act="sound">타이머 알림음</button><button class="pbtn ghost" data-act="codefont">코드 글꼴 바꾸기</button><button class="pbtn coral" data-act="resetall">진행 기록 초기화</button></div>';
      $('#tocBody').innerHTML = h;
    },
    buildCodebook: function () {
      var cats = ['전체']; window.AQ_GLOSSARY.forEach(function (g) { if (cats.indexOf(g.cat) < 0) cats.push(g.cat); });
      $('#cbCats').innerHTML = cats.map(function (c, i) { return '<button class="pbtn small ' + (i ? 'ghost' : '') + '" data-cbcat="' + c + '">' + c + '</button>'; }).join('');
      this.cb = { cat: '전체', q: '', cur: 1 };
      this.renderCB();
    },
    renderCB: function () {
      var cb = this.cb, q = cb.q.trim().toLowerCase();
      var list = window.AQ_GLOSSARY.filter(function (g) { return (cb.cat === '전체' || g.cat === cb.cat) && (!q || (g.term + g.en + g.desc + g.use + g.code).toLowerCase().indexOf(q) >= 0); });
      $('#cbList').innerHTML = list.length ? list.map(function (g) { return '<button data-cb="' + g.no + '" class="' + (g.no === cb.cur ? 'cur' : '') + '"><span class="no">' + String(g.no).padStart(2, '0') + '</span><span>' + esc(g.term) + ' <span class="note">' + esc(g.en) + '</span></span></button>'; }).join('') : '<p class="note">검색 결과가 없어요.</p>';
      if (list.length && !list.some(function (x) { return x.no === cb.cur; })) { cb.cur = list[0].no; return this.renderCB(); }
      var g = window.AQ_GLOSSARY[cb.cur - 1];
      var file = 'codebook/G' + String(g.no).padStart(2, '0') + '_' + g.en.replace(/[^A-Za-z]+/g, '') + '.ts';
      $('#cbEntry').innerHTML = '<div class="cb-entry"><div class="row" style="align-items:center;gap:14px">' + img(g.art, 64) + '<div class="f1"><h3>' + String(g.no).padStart(2, '0') + '. ' + esc(g.term) + ' <span class="note" style="font-size:20px">' + esc(g.en) + '</span></h3><span class="chip">' + esc(g.cat) + '</span> <span class="chip" style="background:var(--sky)">' + esc(g.lesson) + '</span></div></div>' +
        '<div class="sec">뜻</div><p>' + esc(g.desc) + '</p><div class="sec">게임에서는 이렇게!</div><p>' + esc(g.use) + '</p><div class="sec">MakeCode 블록</div>' + window.AQ_renderBlocks(g.tree, 's') +
        '<div class="sec">JavaScript 예제</div>' + codePanel(file, { style: 'flex:none' }) + '<div class="sec">실행 결과</div><p>' + esc(g.result) + '</p><div class="sec">공식 문서</div><p><a href="' + g.doc + '" target="_blank" rel="noopener">' + g.doc + ' ↗</a></p></div>';
    },
    fit: function () {
      var st = $('#stage'), host = $('#slideHost');
      var flow = st.clientWidth < 760 || window.innerHeight < 420;
      document.body.classList.toggle('flow', flow);
      if (flow) { host.style.transform = ''; return; }
      var sc = Math.min(st.clientWidth / 1600, st.clientHeight / 900);
      host.style.transform = 'translate(-50%, -50%) scale(' + sc + ')';
    },
    go: function (i, first) {
      i = Math.max(0, Math.min(SL.length - 1, i));
      window.AQ_stopWidgets && window.AQ_stopWidgets();
      this.i = i; var s = SL[i];
      store.i = i; store.max = Math.max(store.max || 0, i); save();
      if (!first || location.hash) { try { history.replaceState(null, '', '#s=' + s.id); } catch (e) {} }
      var host = $('#slideHost');
      var fn = R[s.type] || R.text;
      host.innerHTML = fn(s);
      var sl = host.firstChild; if (sl && !sl.getAttribute('data-day')) sl.setAttribute('data-day', s.day);
      document.getElementById('app').setAttribute('data-day', s.day);
      window.AQ_hydrateArt(host);
      window.AQ_mountWidgets(host);
      var qh = $('.qhost', host); if (qh) this.mountQ(qh, 0);
      this.syncTimers();
      this.fit();
      // HUD
      var D = DAYS[s.day];
      $('#where').innerHTML = (s.day ? '<b>DAY ' + s.day + '</b> ' + D.en : '<b>OPENING</b>') + (s.lv ? ' · LEVEL ' + String(s.lv).padStart(2, '0') + ' ' + esc(PLAN[s.lv].title) : '') + ' · ' + esc(s.title || s.sec || '');
      $('#count').textContent = (i + 1) + ' / ' + SL.length;
      $$('#navSteps button').forEach(function (b, k) { b.className = (b.className.indexOf('lv') >= 0 ? 'lv ' : '') + (k < i ? 'done' : k === i ? 'cur' : ''); });
      $$('#tocBody [data-toc]').forEach(function (b) { b.classList.toggle('cur', +b.getAttribute('data-toc') === i); });
      var pct = Math.round(i / (SL.length - 1) * 100); $('#expFill').style.width = pct + '%'; $('#expTxt').textContent = 'QUEST ' + pct + '%';
      if (s.timer && !window.AQ_Timer.running) window.AQ_Timer.set(s.timer * 60, s.title);
      $('#app').focus && 0;
      var et = $('.exp-total', host); if (et) et.textContent = store.exp;
    },
    mountQ: function (qh, k) {
      var nos = qh.getAttribute('data-qs').split(',').filter(Boolean).map(Number);
      if (!nos.length) return;
      window.AQ_renderQuestion(window.AQ_QUIZ[nos[k] - 1], qh, { small: true, onRight: function () { App.addExp(10); } });
      $$('[data-qpick]').forEach(function (b) { b.classList.toggle('ghost', +b.getAttribute('data-qpick') !== k); });
    },
    next: function () { this.go(this.i + 1); }, prev: function () { this.go(this.i - 1); },
    addExp: function (n) { store.exp = (store.exp || 0) + n; save(); this.updExp(); },
    updExp: function () { $('#expNum').textContent = 'EXP ' + (store.exp || 0); },
    onTimer: function (T) {
      var el = $('#hudTimer'); el.textContent = T.fmt(T.left); el.classList.toggle('alarm', T.total > 0 && T.left <= 0);
      this.syncTimers();
    },
    syncTimers: function () {
      var T = window.AQ_Timer;
      $$('.slide-timer').forEach(function (el) {
        var mine = T.total === (+el.getAttribute('data-min')) * 60;
        el.textContent = mine ? T.fmt(T.left) : String(el.getAttribute('data-min')).padStart(2, '0') + ':00';
        el.classList.toggle('done', mine && T.left <= 0);
      });
      var hp = $('.hp-fill'); if (hp && T.total === 600) hp.style.width = (100 - T.left / T.total * 100) + '%';
    },
    overlay: function (id, open) {
      if (!id) { $$('.overlay.open').forEach(function (x) { x.classList.remove('open'); }); return; }
      var o = document.getElementById(id); if (!o) return;
      var willOpen = open == null ? !o.classList.contains('open') : open;
      $$('.overlay.open').forEach(function (x) { x.classList.remove('open'); });
      if (willOpen) { o.classList.add('open'); var f = $('input, button', o); f && f.focus(); }
    },
    play: function (game) {
      if (window.AQ_SINGLE) { this.toast('단일 HTML(오프라인) 버전에는 게임 런타임이 없어요. 온라인 교재 또는 MakeCode에서 실행하세요.'); return; }
      var host = $('.player-host[data-game="' + game + '"]');
      var src = 'games/player.html?game=' + game + (host ? '&compact=1' : '');
      if (host) { host.innerHTML = '<iframe title="게임 미리보기" src="' + src + '" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay"></iframe>'; return; }
      $('#playFrame').innerHTML = '<iframe title="게임 미리보기" src="' + src + '" style="width:100%;height:100%;border:0"></iframe>';
      $('#playTitle').textContent = 'GAME PREVIEW · ' + game;
      this.overlay('playOverlay', true);
    },
    copy: function (text, msg) {
      function ok() { App.toast(msg || '복사했어요! MakeCode의 JavaScript 탭에 붙여 넣으세요.'); }
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, fallback); else fallback();
      function fallback() { var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); ok(); } catch (e) { App.toast('복사 실패: 코드를 직접 선택해 복사하세요.'); } t.remove(); }
    },
    toast: function (m) { var t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(this._tt); this._tt = setTimeout(function () { t.classList.remove('show'); }, 2600); },
    textFor: function (key) {
      if (key.indexOf('classroom:') === 0) return window.AQ_TEXT.classroom[+key.split(':')[1] - 1];
      return window.AQ_TEXT[key];
    },
    onClick: function (e) {
      if (window.AQ_SINGLE) {
        var dl = e.target.closest('a[href^="resources/"], a[href^="games/"]');
        if (dl) {
          e.preventDefault();
          var p = dl.getAttribute('href').replace(/^resources\//, ''), txt = null, m;
          if (window.AQ_CODE[p]) txt = window.AQ_CODE[p];
          else if ((m = p.match(/^classroom\/DAY0(\d)_assignment\.txt$/))) txt = window.AQ_TEXT.classroom[+m[1] - 1];
          else if (/GAME_DESIGN_DOCUMENT\.txt$/.test(p)) txt = window.AQ_TEXT.gdd;
          else if (/GAME_TEST_REPORT\.txt$/.test(p)) txt = window.AQ_TEXT.report;
          if (txt == null) { this.toast('이 자료는 온라인 버전(자료실 폴더)에서 받을 수 있어요.'); return; }
          var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain;charset=utf-8' })); a.download = p.split('/').pop(); document.body.appendChild(a); a.click(); a.remove();
          return;
        }
      }
      var t = e.target.closest('[data-goto],[data-go],[data-copy],[data-copy-text],[data-reveal],[data-show-code],[data-play],[data-timer],[data-open],[data-close],[data-cb],[data-cbcat],[data-qpick],[data-tpl-tab],[data-toggle-next],[data-print],[data-act]');
      if (!t) return;
      var a;
      if ((a = t.getAttribute('data-goto')) != null) { this.overlay(null, false); if (t.hasAttribute('data-tpl')) SL[+a].cur = +t.getAttribute('data-tpl'); this.go(+a); return; }
      if ((a = t.getAttribute('data-go'))) { a === 'next' ? this.next() : this.prev(); return; }
      if ((a = t.getAttribute('data-copy'))) { this.copy(code(a)); return; }
      if ((a = t.getAttribute('data-copy-text'))) { this.copy(this.textFor(a), '복사했어요! 클래스룸/구글 문서에 붙여 넣으세요.'); return; }
      if (t.hasAttribute('data-reveal')) { t.closest('.reveal').classList.add('open'); return; }
      if (t.hasAttribute('data-show-code')) { var d = $('.code-drawer'); if (d) d.hidden = !d.hidden; return; }
      if (t.hasAttribute('data-toggle-next')) { var n = t.nextElementSibling; n.hidden = !n.hidden; return; }
      if ((a = t.getAttribute('data-play'))) { this.play(a); return; }
      if ((a = t.getAttribute('data-timer'))) {
        var T = window.AQ_Timer;
        if (a === 'start') { var m = +t.getAttribute('data-min'); if (T.total !== m * 60 || T.left <= 0) T.start(m * 60, t.getAttribute('data-label')); else T.start(); }
        if (a === 'pause') T.pause(); if (a === 'add') T.add(60); if (a === 'reset') T.reset();
        return;
      }
      if ((a = t.getAttribute('data-open'))) {
        if (a === 'quiz') { this.overlay('quizOverlay', true); window.AQ_Quiz.open(window.AQ_Quiz.i); return; }
        this.overlay({ toc: 'tocOverlay', codebook: 'cbOverlay', res: 'resOverlay', timer: 'timerOverlay' }[a]); return;
      }
      if (t.hasAttribute('data-close')) { this.overlay(null, false); $('#playFrame').innerHTML = ''; return; }
      if ((a = t.getAttribute('data-cb'))) { this.cb.cur = +a; this.renderCB(); return; }
      if ((a = t.getAttribute('data-cbcat'))) { this.cb.cat = a; $$('[data-cbcat]').forEach(function (b) { b.classList.toggle('ghost', b.getAttribute('data-cbcat') !== a); }); this.renderCB(); return; }
      if ((a = t.getAttribute('data-qpick')) != null) { this.mountQ($('.qhost'), +a); return; }
      if ((a = t.getAttribute('data-tpl-tab')) != null) { SL[this.i].cur = +a; this.go(this.i); return; }
      if ((a = t.getAttribute('data-print'))) { this.printForm(a); return; }
      if ((a = t.getAttribute('data-act'))) {
        if (a === 'rm') { store.rm = !store.rm; document.body.classList.toggle('reduce-motion', store.rm); save(); this.toast(store.rm ? '애니메이션을 줄였어요' : '애니메이션 켜짐'); }
        if (a === 'sound') { window.AQ_Timer.sound = !window.AQ_Timer.sound; this.toast(window.AQ_Timer.sound ? '타이머 종료 알림음 켜짐' : '알림음 꺼짐'); }
        if (a === 'codefont') { store.pxcode = !store.pxcode; document.documentElement.style.setProperty('--font-code', store.pxcode ? "'PixelFull13', 'GalmuriMono', monospace" : "'GalmuriMono', 'PixelFull13', 'Consolas', monospace"); save(); this.toast(store.pxcode ? '코드 글꼴: PixelFull13' : '코드 글꼴: 고정폭 픽셀(GalmuriMono)'); }
        if (a === 'resetall') { if (confirm('체크리스트, EXP, 진행 위치 기록을 지울까요?')) { localStorage.removeItem(KEY); location.hash = ''; location.reload(); } }
      }
    },
    printForm: function (key) {
      var F = key === 'gdd' ? window.AQ_GDD : window.AQ_REPORT;
      var w = window.open('', '_blank');
      if (!w) { this.toast('팝업이 차단되었어요. resources/worksheets 의 파일을 인쇄하세요.'); return; }
      w.document.write('<html><head><meta charset="utf-8"><title>' + F.title + '</title><style>body{font-family:sans-serif;padding:24px}h1{font-size:22px}table{width:100%;border-collapse:collapse}td{border:1px solid #333;padding:10px;vertical-align:top}td:first-child{width:28%;font-weight:bold}.s{height:220px}</style></head><body><h1>ARCADE QUEST — ' + F.title + ' (' + F.ko + ')</h1><p>이름(번호): ________ 날짜: ________</p><table>' +
        F.fields.map(function (f) { return '<tr><td>' + f[0] + (f[1] ? '<br><small>' + f[1] + '</small>' : '') + '</td><td class="' + (/스케치/.test(f[0]) ? 's' : '') + '">' + (f[2] === 'star' ? '☆ ☆ ☆ ☆ ☆' : '&nbsp;') + '</td></tr>'; }).join('') + '</table><script>window.print()<\/script></body></html>');
      w.document.close();
    },
    onKey: function (e) {
      var tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || e.target.isContentEditable) { if (e.key === 'Escape') { e.target.blur(); if (e.target.closest('.overlay')) this.overlay(null, false); } return; }
      if (e.target.tagName === 'CANVAS') return; // HTML 체험판 조작
      if (e.key === 'Escape') { this.overlay(null, false); $('#playFrame').innerHTML = ''; return; }
      if ($('.overlay.open')) { if ($('#quizOverlay.open') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { window.AQ_Quiz.step(e.key === 'ArrowRight' ? 1 : -1); e.preventDefault(); } return; }
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { this.next(); e.preventDefault(); }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { this.prev(); e.preventDefault(); }
      else if (e.key === 'Home') this.go(0); else if (e.key === 'End') this.go(SL.length - 1);
      else if (e.key === 'f' || e.key === 'F') this.fullscreen();
      else if (e.key === 't' || e.key === 'T') this.overlay('tocOverlay');
      else if (e.key === 'c' || e.key === 'C') this.overlay('cbOverlay');
      else if (e.key === 'q' || e.key === 'Q') { this.overlay('quizOverlay', true); window.AQ_Quiz.open(window.AQ_Quiz.i); }
      else if (e.key === 'm' || e.key === 'M') this.go(1);
    },
    fullscreen: function () {
      var d = document;
      if (!d.fullscreenElement) (d.documentElement.requestFullscreen || function () {}).call(d.documentElement); else d.exitFullscreen && d.exitFullscreen();
    }
  };
  document.addEventListener('DOMContentLoaded', function () {
    $('#cbSearch').addEventListener('input', function () { App.cb.q = this.value; App.renderCB(); });
    $('#hudTimer').addEventListener('click', function () { window.AQ_Timer.toggle(); });
    App.init();
  });
})();
