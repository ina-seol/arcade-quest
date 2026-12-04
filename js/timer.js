/* ARCADE QUEST — activity / break timers (no sound by default) */
(function () {
  var T = window.AQ_Timer = { left: 0, total: 0, running: false, label: '', listeners: [], sound: false, _iv: null };
  function fmt(s) { s = Math.max(0, Math.ceil(s)); var m = Math.floor(s / 60), r = s % 60; return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; }
  T.fmt = fmt;
  function emit() { T.listeners.forEach(function (f) { try { f(T); } catch (e) {} }); }
  T.on = function (f) { T.listeners.push(f); };
  T.set = function (sec, label) { T.total = T.left = sec; T.label = label || ''; T.running = false; clearInterval(T._iv); emit(); };
  T.start = function (sec, label) {
    if (sec) T.set(sec, label);
    if (T.left <= 0) return;
    T.running = true; clearInterval(T._iv);
    var last = Date.now();
    T._iv = setInterval(function () {
      var now = Date.now(); T.left -= (now - last) / 1000; last = now;
      if (T.left <= 0) { T.left = 0; T.running = false; clearInterval(T._iv); T.ring(); }
      emit();
    }, 250);
    emit();
  };
  T.pause = function () { T.running = false; clearInterval(T._iv); emit(); };
  T.toggle = function () { T.running ? T.pause() : T.start(); };
  T.add = function (sec) { T.left = Math.max(0, T.left + sec); T.total = Math.max(T.total, T.left); emit(); };
  T.reset = function () { T.set(T.total, T.label); };
  T.ring = function () {
    if (!T.sound) return;
    try {
      var ctx = new (window.AudioContext || window.webkitAudioContext)();
      [0, .18, .36].forEach(function (d, i) {
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'square'; o.frequency.value = [660, 880, 990][i]; g.gain.value = .06;
        o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + d); o.stop(ctx.currentTime + d + .14);
      });
    } catch (e) {}
  };
})();
