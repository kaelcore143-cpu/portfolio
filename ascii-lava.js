/* ============================================================
   KAEL CORE® — ASCII LAVA LAMP (fondo del hero)
   · Canvas sin dependencias: campo de "metaballs" renderizado
     con caracteres ASCII en verde de marca.
   · Se pausa fuera de pantalla y con la pestaña oculta.
   · Con prefers-reduced-motion sigue activa pero a velocidad
     reducida, para no eliminar el efecto que pidió el dueño.
   ============================================================ */

(function () {
  'use strict';

  var canvas = document.getElementById('asciiLava');
  if (!canvas || typeof canvas.getContext !== 'function') return;
  var hero = document.getElementById('hero');
  if (!hero) return;

  var ctx = canvas.getContext('2d');
  var reduceQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var reduce = !!(reduceQuery && reduceQuery.matches);

  var RAMP = ' .:-=+*#%@';
  var FONT = 13;
  var CELL_W = 7.8;
  var CELL_H = 13;

  var dpr = 1;
  var width = 0;
  var height = 0;
  var cols = 0;
  var rows = 0;
  var blobs = [];
  var raf = 0;
  var lastDraw = 0;
  var startTime = 0;
  var visible = true;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  function buildBlobs() {
    var count = clamp(Math.round(cols / 16), 4, 8);
    blobs = [];
    for (var i = 0; i < count; i++) {
      blobs.push({
        x: rand(0.12, 0.88),
        y: rand(-0.15, 1.15),
        r: rand(0.07, 0.15),
        vy: rand(0.05, 0.12) * (i % 2 ? 1 : -1),
        sway: rand(0.25, 0.7),
        phase: rand(0, Math.PI * 2),
        pulse: rand(0.5, 1.2)
      });
    }
  }

  function resize() {
    var rect = hero.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = Math.ceil(width / CELL_W);
    rows = Math.ceil(height / CELL_H);
    buildBlobs();
    render(startTime ? performance.now() / 1000 - startTime : 0);
  }

  function render(t) {
    ctx.clearRect(0, 0, width, height);
    ctx.font = FONT + 'px "IBM Plex Mono", ui-monospace, "SFMono-Regular", Consolas, monospace';
    ctx.textBaseline = 'top';

    var buckets = {};
    var i;
    for (i = 0; i < RAMP.length; i++) buckets[i] = [];

    for (var gy = 0; gy < rows; gy++) {
      var py = (gy + 0.5) * CELL_H;
      for (var gx = 0; gx < cols; gx++) {
        var px = (gx + 0.5) * CELL_W;
        var field = 0;
        for (i = 0; i < blobs.length; i++) {
          var b = blobs[i];
          var bx = (b.x + Math.sin(t * b.sway + b.phase) * 0.07) * width;
          var by = b.y * height;
          var rr = b.r * width * (1 + 0.12 * Math.sin(t * b.pulse + b.phase));
          var dx = px - bx;
          var dy = py - by;
          field += (rr * rr) / (dx * dx + dy * dy + 1);
        }
        if (field < 0.85) continue;
        var idx = clamp(Math.floor((field - 0.85) / 1.6 * (RAMP.length - 1)), 1, RAMP.length - 1);
        buckets[idx].push(px, py);
      }
    }

    for (i = 1; i < RAMP.length; i++) {
      var list = buckets[i];
      if (!list.length) continue;
      var alpha = 0.18 + (i / (RAMP.length - 1)) * 0.55;
      ctx.fillStyle = 'rgba(184, 242, 59, ' + alpha.toFixed(2) + ')';
      var ch = RAMP.charAt(i);
      for (var k = 0; k < list.length; k += 2) {
        ctx.fillText(ch, list[k], list[k + 1]);
      }
    }
  }

  function step(now) {
    if (!startTime) startTime = now / 1000;
    var dt = Math.min(0.05, (now - lastDraw) / 1000 || 0);

    for (var i = 0; i < blobs.length; i++) {
      var b = blobs[i];
      b.y += b.vy * (reduce ? 0.45 : 1) * dt;
      if (b.y > 1.2) b.y = -0.2;
      if (b.y < -0.2) b.y = 1.2;
    }

    lastDraw = now;
    render(now / 1000 - startTime);
    raf = window.requestAnimationFrame(step);
  }

  function play() {
    if (raf || !visible || document.hidden) return;
    lastDraw = 0;
    raf = window.requestAnimationFrame(step);
  }

  function pause() {
    if (raf) {
      window.cancelAnimationFrame(raf);
      raf = 0;
    }
  }

  function sync() {
    if (!visible || document.hidden) {
      pause();
      render(startTime ? performance.now() / 1000 - startTime : 0);
      return;
    }
    play();
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      sync();
    }, { threshold: 0 }).observe(hero);
  }

  if (reduceQuery) {
    function onMotionChange() {
      reduce = reduceQuery.matches;
      sync();
    }
    if (reduceQuery.addEventListener) reduceQuery.addEventListener('change', onMotionChange);
    else if (reduceQuery.addListener) reduceQuery.addListener(onMotionChange);
  }

  document.addEventListener('visibilitychange', sync);

  if ('ResizeObserver' in window) {
    new ResizeObserver(resize).observe(hero);
  } else {
    window.addEventListener('resize', resize);
  }

  resize();
  sync();
})();
