/* ARCADE QUEST — MakeCode-style block renderer.
   A block tree node:  [cat, text, children?, elseLabel?, elseChildren?]
     cat: 'sprites' | 'controller' | 'game' | 'scene' | 'info' | 'loops' | 'logic' | 'variables' | 'math' | 'music' | 'functions' | 'arrays' | 'images'
          prefix '!' = newly added block (gold outline), '~' = already placed (faded), '^' = hat/event block
     text tokens:  {var}  (num)  "string"  <dropdown>  [img:artName]  [gal:castle.heroWalkFront1]
                   «cat|reporter text»   ⟪cat|condition text⟫   ⊕ (expand)
*/
(function () {
  var CAT = {
    sprites: ['#4B7BEC', '스프라이트', 'Sprites'], controller: ['#D54322', '컨트롤러', 'Controller'],
    game: ['#8854D0', '게임', 'Game'], music: ['#E30FC0', '음악', 'Music'], scene: ['#4B6584', '장면', 'Scene'],
    info: ['#CF6A87', '정보', 'Info'], loops: ['#20BF6B', '반복', 'Loops'], logic: ['#45AAF2', '논리', 'Logic'],
    variables: ['#EC3B59', '변수', 'Variables'], math: ['#A55EEA', '계산', 'Math'], animation: ['#03AA74', '애니메이션', 'Animation'],
    images: ['#a5b1c2', '이미지(고급)', 'Images'], functions: ['#1446A0', '함수(고급)', 'Functions'], arrays: ['#FF8F08', '배열(고급)', 'Arrays'],
    text: ['#F5D547', '문자열(고급)', 'Text'], console: ['#002050', '콘솔(고급)', 'Console']
  };
  window.AQ_CAT = CAT;

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function galSrc(n) {
    if (window.AQ_GALLERY && window.AQ_GALLERY[n]) return window.AQ_GALLERY[n];
    return 'assets/images/gallery/' + n + '.png';
  }
  window.AQ_galSrc = galSrc;

  // find matching close bracket respecting nesting
  function matchClose(s, i, open, close) {
    var d = 0;
    for (var j = i; j < s.length; j++) {
      if (s[j] === open) d++;
      else if (s[j] === close) { d--; if (d === 0) return j; }
    }
    return -1;
  }

  function tokens(s) {
    var out = '', i = 0, buf = '';
    function flush() { if (buf.trim()) out += '<span class="tok-t">' + esc(buf.trim()) + '</span>'; buf = ''; }
    while (i < s.length) {
      var ch = s[i], j;
      if (ch === '{') { j = s.indexOf('}', i); flush(); out += '<span class="tok-var">' + esc(s.slice(i + 1, j)) + '</span>'; i = j + 1; continue; }
      if (ch === '(' && /^\(-?[\d.]+\)/.test(s.slice(i))) { j = s.indexOf(')', i); flush(); out += '<span class="tok-num">' + esc(s.slice(i + 1, j)) + '</span>'; i = j + 1; continue; }
      if (ch === '"') { j = s.indexOf('"', i + 1); flush(); out += '<span class="tok-str">' + esc(s.slice(i + 1, j)) + '</span>'; i = j + 1; continue; }
      if (ch === '<') { j = s.indexOf('>', i); flush(); out += '<span class="tok-dd">' + esc(s.slice(i + 1, j)) + '</span>'; i = j + 1; continue; }
      if (ch === '[' && (s.slice(i, i + 5) === '[img:' || s.slice(i, i + 5) === '[gal:')) {
        j = s.indexOf(']', i); flush();
        var kind = s.slice(i + 1, i + 4), name = s.slice(i + 5, j);
        var src = kind === 'img' ? (window.AQ_artURL ? window.AQ_artURL(name, 2) : '') : galSrc(name);
        out += '<span class="tok-img"><img class="px-img" alt="' + esc(name) + '" src="' + src + '"></span>'; i = j + 1; continue;
      }
      if (ch === '«') { j = matchClose(s, i, '«', '»'); flush(); out += rep(s.slice(i + 1, j), 'tok-rep'); i = j + 1; continue; }
      if (ch === '⟪') { j = matchClose(s, i, '⟪', '⟫'); flush(); out += rep(s.slice(i + 1, j), 'tok-hex'); i = j + 1; continue; }
      if (ch === '⊕') { flush(); out += '<span class="tok-plus">+</span>'; i++; continue; }
      if (ch === ' ') { flush(); i++; continue; }
      buf += ch; i++;
    }
    flush();
    return out;
  }
  function rep(inner, cls) {
    var bar = inner.indexOf('|'), cat = inner.slice(0, bar), txt = inner.slice(bar + 1);
    var c = CAT[cat] ? CAT[cat][0] : '#888';
    return '<span class="' + cls + '" style="--c:' + c + '">' + tokens(txt) + '</span>';
  }

  function block(node) {
    var cat = node[0], flags = '';
    while (/^[!~^]/.test(cat)) { flags += cat[0]; cat = cat.slice(1); }
    var color = CAT[cat] ? CAT[cat][0] : '#888';
    var hasMouth = Array.isArray(node[2]);
    var hat = flags.indexOf('^') >= 0;
    var cls = 'bk ' + (hat ? 'hat' : 'stmt') + (flags.indexOf('!') >= 0 ? ' new' : '') + (flags.indexOf('~') >= 0 ? ' ghost' : '');
    var h = '<div class="' + cls + '" style="--c:' + color + '" data-cat="' + cat + '"><div class="ln">' + tokens(node[1]) + '</div>';
    if (hasMouth) {
      h += '<div class="mouth">' + node[2].map(block).join('') + '</div>';
      if (node[3]) {
        h += '<div class="ln">' + tokens(node[3]) + '</div><div class="mouth">' + (node[4] || []).map(block).join('') + '</div>';
      }
      h += '<div class="tail"></div>';
    }
    return h + '</div>';
  }

  window.AQ_renderBlocks = function (tree, size) {
    return '<div class="blocks' + (size ? ' zoom-' + size : '') + '">' + tree.map(block).join('') + '</div>';
  };
  window.AQ_catChip = function (cat) {
    var c = CAT[cat] || ['#888', cat];
    return '<span class="cat" style="background:' + c[0] + '">' + c[1] + '</span>';
  };
  /* guide step: {cat, block, where, edit} → HTML (category chip → block name → where to drop) */
  window.AQ_renderGuide = function (steps) {
    return '<ol class="gsteps">' + steps.map(function (st) {
      if (typeof st === 'string') return '<li><span>' + st + '</span></li>';
      var s = '';
      if (st.cat) s += window.AQ_catChip(st.cat) + ' 열기 → ';
      if (st.block) s += '<b>' + esc(st.block) + '</b> 블록';
      if (st.where) s += ' → <span class="where">' + st.where + '</span>';
      if (st.edit) s += '<br><span class="note">✎ ' + st.edit + '</span>';
      return '<li><span>' + s + '</span></li>';
    }).join('') + '</ol>';
  };

  /* ---- syntax highlight for MakeCode TypeScript, with img`` literals folded ---- */
  var KW = /\b(let|const|function|if|else|for|of|while|return|true|false|null|namespace|export|new)\b/g;
  window.AQ_highlight = function (code, opts) {
    opts = opts || {};
    var hlLines = opts.hl || [];
    // fold img`...` literals
    var imgs = [];
    code = code.replace(/img`[\s\S]*?`/g, function (m) {
      var rows = m.split('\n').length - 2;
      var cols = (m.split('\n')[1] || '').trim().split(/\s+/).length;
      imgs.push(m); return '\u0001' + (imgs.length - 1) + ':' + cols + '×' + rows + '\u0002';
    });
    code = code.replace(/hex`[0-9a-f]{40,}`/g, function (m) { imgs.push(m); return '\u0001' + (imgs.length - 1) + ':TILEMAP\u0002'; });
    var lines = code.split('\n').map(function (line, idx) {
      var cm = '', ci = line.indexOf('//');
      if (ci >= 0 && line.slice(0, ci).split('"').length % 2 === 1) { cm = line.slice(ci); line = line.slice(0, ci); }
      var h = esc(line)
        .replace(/(&quot;[^&]*?&quot;)/g, '<span class="s">$1</span>')
        .replace(KW, '<span class="k">$1</span>')
        .replace(/\b(\d+)\b/g, '<span class="n">$1</span>')
        .replace(/\u0001(\d+):([^\u0002]+)\u0002/g, function (m, i, d) {
          return '<span class="imgfold" title="이미지/타일맵 데이터 (복사하면 전체가 복사됩니다)">' + (d === 'TILEMAP' ? 'hex`…타일맵 데이터…`' : 'img`🖼 ' + d + '`') + '</span>';
        });
      if (cm) h += '<span class="c">' + esc(cm) + '</span>';
      if (hlLines.indexOf(idx + 1) >= 0) h = '<span class="hl">' + (h || ' ') + '</span>';
      return h;
    });
    return lines.join('\n');
  };
})();
