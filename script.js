(function () {
  var ROWS = ["00000000000000000000000000388888830000000000000000000000000000000000000000000008888885000003355553300000", "00000000000000000000000000388888850000000000000000000000000000000000000000000008888885000588888888888300", "00000000000000000000000000388888830000000000000000000000000000000000000000000008888885038888888888888880", "35555500003555555000055555558888500355555555555550000035588885300000000355888558888885088888888888888883", "88888880038888888300588888888888830888888888888883003888888888888300038888888888888885388888850038888885", "38888883088888888800888888888888850888888888888883058888888888888830388888888888888885003333300388888883", "08888885388888888835888888388888850355558888888850588888853358888883888888853388888885000000005888888850", "03888888888888888888888885388888850000058888888300888888888888888888888888500038888885000003888888888500", "00888888888888888888888880388888850000888888883000888888888888888888888888500008888885000388888888850000", "00388888888883888888888850388888850038888888500000888888888888888888888888500038888885005888888883000000", "00088888888850588888888800388888850588888885333330588888850038888883888888830088888885088888888855555553", "00058888888830388888888500388888855888888888888888388888888888888880588888888888888885588888888888888888", "00008888888800058888888000388888855888888888888888305888888888888500058888888888888888588888888888888888", "00003888888300008888883000088888833888888888888885000055888888550000000588888855888885388888888888888885"];
  var TEXT = "FernLatchEndroidFilesJumpDHarnessAndroidKotlinJetpackComposeMaterialYouShizukuPrivacyLocalFirstOfflineNoAdsNoTrackers";
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  function hash(n) {
    n = (n ^ 61) ^ (n >>> 16);
    n = n + (n << 3);
    n = n ^ (n >>> 4);
    n = Math.imul(n, 0x27d4eb2d);
    n = n ^ (n >>> 15);
    return (n >>> 0) / 4294967296;
  }

  function initArt(art, cv) {
    var ctx = cv.getContext("2d");
    if (!ctx) return;
    var css = getComputedStyle(document.documentElement);
    var glyph = [];
    for (var g = 0; g < 8; g++) glyph.push(css.getPropertyValue("--glyph-" + g).trim());
    var accent = css.getPropertyValue("--color-accent").trim();
    var cells = [], map = {}, cw = 0, chh = 0, cols = 0, W = 0, H = 0, dpr = 1;
    var flare = {}, start = 0, raf = 0, ptr = null;

    function layout() {
      W = art.clientWidth; H = art.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = W < 720 ? 108 : 130;
      cw = W / cols; chh = cw * 1.85;
      var rowsTotal = Math.floor(H / chh);
      var mw = ROWS[0].length;
      var c0 = Math.max(0, cols - mw - 2);
      var r0 = W < 720 ? 1 : 2;
      cells = []; map = {}; flare = {};
      var lit = {};
      for (var r = 0; r < ROWS.length; r++) {
        for (var c = 0; c < mw; c++) {
          var lvl = +ROWS[r].charAt(c);
          if (lvl > 0) lit[(r + r0) * cols + (c + c0)] = lvl;
        }
      }
      var i = 0;
      for (var rr = 0; rr < rowsTotal; rr++) {
        for (var cc = 0; cc < cols; cc++) {
          var k = rr * cols + cc, v = lit[k], dim = false;
          if (!v) {
            var h1 = hash(k + 7);
            if (h1 < 0.06) { v = h1 < 0.02 ? 2 : 1; dim = true; } else continue;
          }
          var cell = { x: (cc + 0.5) * cw, y: (rr + 0.5) * chh, lvl: v, row: rr, col: cc, dim: dim, ch: TEXT.charAt(i % TEXT.length), key: k };
          i++;
          cells.push(cell); map[k] = cell;
        }
      }
      cells.rowsTotal = rowsTotal;
    }

    function draw(now) {
      var t = reduce ? 1e9 : now - start;
      ctx.clearRect(0, 0, W, H);
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      var big = Math.round(cw * 1.35), small = Math.round(cw * 0.9);
      var busy = false;
      for (var i = 0; i < cells.length; i++) {
        var c = cells[i];
        var at = c.row * 38;
        var ch = c.ch, lvl = c.lvl, col;
        if (t < at) { if (!c.dim && t > at - 500) { ch = TEXT.charAt((c.key + (t / 60 | 0)) % TEXT.length); lvl = 1; busy = true; } else { busy = true; continue; } }
        else if (t < at + 400) { if (hash(c.key + (t / 70 | 0)) > 0.45) ch = TEXT.charAt((c.key * 7 + (t / 70 | 0)) % TEXT.length); busy = true; }
        var f = flare[c.key] || 0;
        if (f > 0.02) { busy = true; flare[c.key] = f * 0.93; } else if (f) delete flare[c.key];
        col = f > 0.25 ? accent : glyph[Math.min(7, lvl - 1)];
        var size = (c.dim && f <= 0.25) ? small : big;
        ctx.font = "400 " + size + 'px "Martian Mono", ui-monospace, monospace';
        ctx.fillStyle = col;
        ctx.fillText(ch, c.x, c.y);
      }
      art.classList.add("art-ready");
      if (busy && !reduce) raf = requestAnimationFrame(draw); else raf = 0;
    }

    function kick() { if (!raf && !reduce) raf = requestAnimationFrame(draw); }

    function stir(e) {
      var rect = art.getBoundingClientRect();
      var x = e.clientX - rect.left, y = e.clientY - rect.top;
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;
      var cc = Math.floor(x / cw), rr = Math.floor(y / chh), R = 6;
      for (var dy = -R; dy <= R; dy++) {
        for (var dx = -R; dx <= R; dx++) {
          var d = Math.sqrt(dx * dx + dy * dy);
          if (d > R) continue;
          var cell = map[(rr + dy) * cols + (cc + dx)];
          if (cell) flare[cell.key] = Math.max(flare[cell.key] || 0, 1 - d / R);
        }
      }
      kick();
    }

    function run() {
      layout();
      seen = art.clientWidth + "x" + art.clientHeight;
      start = performance.now();
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    }

    function relayout() {
      layout(); start = -1e9;
      if (raf) cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    }
    var seen = 0;
    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        var w = art.clientWidth + "x" + art.clientHeight;
        if (w !== seen && seen) relayout();
        seen = w;
      }).observe(art);
    } else {
      window.addEventListener("resize", relayout);
    }
    if (!reduce) window.addEventListener("pointermove", stir, { passive: true });

    var go = function () { run(); };
    if (document.fonts && document.fonts.load) {
      Promise.race([
        document.fonts.load('400 16px "Martian Mono"'),
        new Promise(function (r) { setTimeout(r, 800); })
      ]).then(go, go);
    } else go();
  }

  ready(function () {
    var y = document.getElementById("y");
    if (y) y.textContent = String(new Date().getFullYear());
    var art = document.querySelector(".art");
    var cv = art && art.querySelector("canvas");
    if (art && cv) initArt(art, cv);
    var links = document.querySelectorAll("[data-dialog]");
    Array.prototype.forEach.call(links, function (a) {
      var d = document.getElementById(a.getAttribute("data-dialog"));
      if (!d || typeof d.showModal !== "function") return;
      a.addEventListener("click", function (e) { e.preventDefault(); d.showModal(); });
      d.addEventListener("click", function (e) { if (e.target === d) d.close(); });
    });
  });
})();
