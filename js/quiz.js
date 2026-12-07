/* ARCADE QUEST — CODE CHALLENGE engine
   정답은 사용자가 보기를 고르거나 [정답 보기]를 누르기 전에는 화면에 표시되지 않는다.
   (수업 진행용 표시 제어일 뿐, 보안 기능이 아니다: 정답 데이터는 content/quiz.js 에 들어 있다.) */
(function () {
  var TYPE = { mc: '객관식', predict: '결과 예측', fill: '빈칸 채우기', order: '실행 순서 배열', bug: '잘못된 블록 찾기', rule: '게임 규칙 변경', essay: '서술형' };
  var LETTER = ['A', 'B', 'C', 'D', 'E'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function shuffle(a, seed) { a = a.slice(); var s = seed || 7; for (var i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; var j = Math.floor(s / 233280 * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  window.AQ_renderQuestion = function (q, host, opts) {
    opts = opts || {};
    var h = '<div class="qwrap"><div class="kicker"><span class="chip">' + TYPE[q.type] + '</span><span>Q' + q.no + ' · ' + q.level + '</span></div>';
    h += '<h3 style="font-size:' + (opts.small ? 26 : 32) + 'px;color:var(--text);margin:10px 0 12px;line-height:1.35">' + esc(q.q) + '</h3>';
    if (q.tree) h += '<div style="margin:6px 0 12px">' + window.AQ_renderBlocks(q.tree) + '</div>';
    if (q.code) h += '<pre class="code" style="flex:none;margin-bottom:12px">' + window.AQ_highlight(q.code) + '</pre>';
    if (q.opts) {
      h += '<div class="quiz-opts">' + q.opts.map(function (o, i) { return '<button class="quiz-opt" data-i="' + i + '"><b>' + LETTER[i] + '</b><span>' + esc(o) + '</span></button>'; }).join('') + '</div>';
      h += '<div class="no-print" style="margin-top:10px;display:flex;gap:8px"><button class="pbtn small ghost q-show">정답 보기</button></div>';
    } else if (q.type === 'order') {
      var order = shuffle(q.items.map(function (_, i) { return i; }), q.no * 3 + 1);
      h += '<ol class="order-list">' + order.map(function (i) {
        return '<li data-i="' + i + '"><button class="ibtn ob up" aria-label="위로">▲</button><button class="ibtn ob dn" aria-label="아래로">▼</button><span>' + esc(q.items[i]) + '</span></li>';
      }).join('') + '</ol><div style="margin-top:10px;display:flex;gap:8px"><button class="pbtn small q-check">순서 확인</button><button class="pbtn small ghost q-show">정답 보기</button></div>';
    } else if (q.type === 'essay') {
      h += '<textarea class="answer" placeholder="여기에 생각을 적어 보세요. (저장되지 않아요)"></textarea>';
      h += '<div style="margin-top:10px"><button class="pbtn small q-show">예시 답안 보기</button></div>';
    }
    h += '<div class="quiz-fb pframe dark" style="display:none;margin-top:12px"></div></div>';
    host.innerHTML = h;
    var fb = host.querySelector('.quiz-fb');
    function feedback(html, good) { fb.style.display = 'block'; fb.style.boxShadow = '0 0 0 4px ' + (good ? 'var(--mint)' : 'var(--coral)'); fb.innerHTML = html; }
    function reveal() {
      if (q.opts) {
        host.querySelectorAll('.quiz-opt').forEach(function (b, i) { if (i === q.ans) b.classList.add('right'); });
        feedback('<b class="good">정답: ' + LETTER[q.ans] + '</b> — ' + esc(q.why), true);
      } else if (q.type === 'order') {
        feedback('<b class="good">정답 순서</b><ol style="margin:6px 0 4px">' + q.items.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>' + esc(q.why), true);
      } else {
        feedback('<b class="good">예시 답안</b><p style="margin:6px 0">' + esc(q.sample) + '</p><b>채점 포인트</b> (표현이 달라도 이 내용이 들어 있으면 정답)<ul>' + q.keys.map(function (k) { return '<li>' + esc(k) + '</li>'; }).join('') + '</ul>', true);
      }
    }
    host.querySelectorAll('.quiz-opt').forEach(function (b) {
      b.onclick = function () {
        var i = +b.getAttribute('data-i');
        host.querySelectorAll('.quiz-opt').forEach(function (x) { x.classList.remove('right', 'wrong'); });
        if (i === q.ans) { b.classList.add('right'); feedback('<b class="good">정답! EXP +10</b> — ' + esc(q.why), true); if (opts.onRight) opts.onRight(q); }
        else { b.classList.add('wrong'); feedback('<b class="bad">다시 생각해 볼까요?</b> ' + esc(q.wrong && q.wrong[i] ? q.wrong[i] : '') + ' <span class="note">(다른 보기를 골라 보세요)</span>', false); }
      };
    });
    var ol = host.querySelector('.order-list');
    if (ol) {
      ol.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; var li = b.closest('li');
        if (b.classList.contains('up') && li.previousElementSibling) ol.insertBefore(li, li.previousElementSibling);
        if (b.classList.contains('dn') && li.nextElementSibling) ol.insertBefore(li.nextElementSibling, li);
      });
      host.querySelector('.q-check').onclick = function () {
        var cur = Array.prototype.map.call(ol.children, function (li) { return +li.getAttribute('data-i'); });
        var ok = cur.every(function (v, i) { return v === i; });
        var right = cur.filter(function (v, i) { return v === i; }).length;
        if (ok) { feedback('<b class="good">완벽한 순서! EXP +10</b> — ' + esc(q.why), true); if (opts.onRight) opts.onRight(q); }
        else feedback('<b class="bad">' + right + ' / ' + cur.length + ' 칸이 맞았어요.</b> 버튼을 눌러 순서를 바꿔 보세요.', false);
      };
    }
    var sh = host.querySelector('.q-show'); if (sh) sh.onclick = reveal;
  };

  /* full CODE CHALLENGE overlay */
  window.AQ_Quiz = {
    i: 0,
    open: function (start) {
      var ov = document.getElementById('quizOverlay'); ov.classList.add('open');
      this.i = start || 0; this.render();
    },
    render: function () {
      var Q = window.AQ_QUIZ, self = this;
      var nav = document.getElementById('quizNav');
      nav.innerHTML = Q.map(function (q, i) { return '<button class="ibtn' + (i === self.i ? ' on' : '') + '" data-i="' + i + '" style="width:38px;height:34px;font-size:22px">' + q.no + '</button>'; }).join('');
      nav.querySelectorAll('button').forEach(function (b) { b.onclick = function () { self.i = +b.getAttribute('data-i'); self.render(); }; });
      window.AQ_renderQuestion(Q[this.i], document.getElementById('quizBody'), { onRight: function () { if (window.AQ_App) window.AQ_App.addExp(10); } });
    },
    step: function (d) { this.i = Math.max(0, Math.min(window.AQ_QUIZ.length - 1, this.i + d)); this.render(); }
  };
})();
