/* 朱の糸。点をなめらかにつないで、より糸の目と影を付けて描く。動くのは一度だけ */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var n = 0;
  function michi(p) {
    var d = 'M' + p[0][0].toFixed(1) + ' ' + p[0][1].toFixed(1);
    for (var i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c, k = 1 / 6;
      d += 'C' + [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k, c[0] - (e[0] - b[0]) * k, c[1] - (e[1] - b[1]) * k, c[0], c[1]].map(function (v) { return v.toFixed(1); }).join(' ');
    }
    return d;
  }
  function el(t, o, oya) {
    var e = document.createElementNS(NS, t);
    for (var k in o) { e.setAttribute(k, o[k]); }
    oya.appendChild(e);
    return e;
  }
  /* 決まった並びの、なめらかなゆらぎ（-1〜1） */
  function yure(x, k) {
    return (Math.sin(x * .031 + k) + Math.sin(x * .073 + k * 2.3) * .6 + Math.sin(x * .171 + k * 4.1) * .3) / 1.9;
  }
  /* svg に p を通る糸を描く。w=太さ。oku(x,y)=奥ほど細くする割合。戻り値で 0〜1 まで見せる */
  function egaku(svg, p, w, oku) {
    svg.textContent = '';
    var id = 'ito' + (++n), moto = el('path', { d: michi(p) }, svg), L0 = moto.getTotalLength();
    var q = [], N = Math.ceil(L0 / 2.5), i;
    for (i = 0; i <= N; i++) { var c = moto.getPointAtLength(L0 * i / N); q.push([c.x, c.y]); }
    moto.remove();
    /* 置いた糸らしく、進む向きと直角に少しだけゆらす。太さも不ぞろいに */
    var r = q.map(function (v, i) {
      var a = q[Math.max(0, i - 1)], b = q[Math.min(N, i + 1)], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1, s = i * L0 / N;
      var hashi = Math.min(1, s / 30, (L0 - s) / 30), z = yure(s, 1.7) * w * .55 * hashi;
      return { x: v[0] - y / l * z, y: v[1] + x / l * z, tx: x / l, ty: y / l, w: w * (oku ? oku(v[0], v[1]) : 1) * (1 + .15 * yure(s * 2.3, .4) + .07 * yure(s * 7, 2)) * (.72 + .28 * hashi) };
    });
    var f = function (v) { return v.toFixed(2); };
    var men = function (k, dx, dy) {
      var a = '', b = '';
      r.forEach(function (o) {
        var h = o.w / 2 * k, x = o.x + dx * o.w, y = o.y + dy * o.w;
        a += (a ? 'L' : 'M') + f(x - o.ty * h) + ' ' + f(y + o.tx * h);
        b = 'L' + f(x + o.ty * h) + ' ' + f(y - o.tx * h) + b;
      });
      return a + b + 'Z';
    };
    var nuru = function (g, d, iro, u) { el('path', { d: d, style: 'fill:' + iro + ';stroke:none', opacity: u }, g); };
    var sen = 'M' + r.map(function (o) { return f(o.x) + ' ' + f(o.y); }).join('L');
    var m = el('mask', { id: id, maskUnits: 'userSpaceOnUse', x: -400, y: -400, width: 6000, height: 9000 }, svg);
    var mp = el('path', { d: sen, stroke: '#fff', 'stroke-width': w * 9 }, m);
    var g = el('g', { mask: 'url(#' + id + ')' }, svg);
    /* 影。外ほど薄い帯を重ねて、へりをやわらかくする。最後の一本は机に触れている所 */
    [[3.6, .75, 1.05, .045], [2.8, .65, .92, .055], [2.1, .55, .78, .075], [1.5, .42, .6, .11], [1.15, .2, .34, .24]].forEach(function (k) { nuru(g, men(k[0], k[1], k[2]), '#3a2110', k[3]); });
    nuru(g, men(1, 0, 0), '#8f2d18', 1);
    nuru(g, men(.7, -.09, -.13), '#b13d23', 1);
    nuru(g, men(.26, -.17, -.24), '#cf6a4e', .6);
    /* より目 */
    var yo = '', s = 0, ds = L0 / N, tsugi = 4;
    r.forEach(function (o) {
      if ((s += ds) < tsugi || s > L0 - 3) { return; }
      tsugi = s + Math.max(2.4, o.w * 1.15);
      var h = o.w * .42, e = o.w * .34;
      yo += 'M' + f(o.x - o.ty * h - o.tx * e) + ' ' + f(o.y + o.tx * h - o.ty * e) + 'L' + f(o.x + o.ty * h + o.tx * e) + ' ' + f(o.y - o.tx * h + o.ty * e);
    });
    el('path', { d: yo, stroke: '#6d1f10', 'stroke-opacity': .5, 'stroke-width': Math.max(.45, w * .2) }, g);
    /* 両はしの、ほつれ */
    var ho = '';
    [[r[0], -1], [r[N], 1]].forEach(function (k) {
      [-.32, .02, .26].forEach(function (t, i) { var o = k[0], u = o.w * [1.3, 1.9, 1.5][i]; ho += 'M' + f(o.x) + ' ' + f(o.y) + 'l' + f((o.tx * k[1] - o.ty * t) * u) + ' ' + f((o.ty * k[1] + o.tx * t) * u); });
    });
    el('path', { d: ho, stroke: '#a3341c', 'stroke-width': Math.max(.5, w * .24) }, g);
    var L = mp.getTotalLength();
    mp.style.strokeDasharray = L + ' ' + (L + 50);
    return {
      miseru: function (t) { if (t >= 1) { g.removeAttribute('mask'); } else { mp.style.strokeDashoffset = L * (1 - t); } },
      /* 点 v のいちばん近くまでの割合 */
      wariai: function (v) { var k = 0, m = 1e9; q.forEach(function (o, i) { var d = Math.hypot(o[0] - v[0], o[1] - v[1]); if (d < m) { m = d; k = i; } }); return k / N; }
    };
  }
  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  /* from から 1 まで、一度だけのばす。先に送り始めたら打ち切って、のびた形にする */
  function nobasu(o, from, ms, machi, owari) {
    if (still) { o.miseru(1); owari && owari(); return; }
    var t0 = performance.now() + machi, y0 = scrollY, ok = false;
    o.miseru(from);
    (function koma(t) {
      var k = Math.max(0, Math.min(1, (t - t0) / ms));
      if (Math.abs(scrollY - y0) > 60 && o.tomeru) { k = 1; }
      o.miseru(from + (1 - from) * ease(k));
      if (k < 1) { requestAnimationFrame(koma); } else if (!ok) { ok = true; owari && owari(); }
    })(performance.now());
  }

  /* ---- 入口: 写真の紙の左の辺から、角を回り、「見本を見る」の下まで */
  var kao = document.querySelector('.kao'), ks = document.getElementById('ito-kao'), sunda = false;
  var SOTO = .157; /* パソコンで、写真の左を画面の外へ出している割合（style.css の .kao .e img と同じ） */
  function kaoIto(ugoku) {
    var im = kao.querySelector('.e img'), a = kao.querySelector('.iku');
    if (!im.naturalWidth) { return; }
    var K = kao.getBoundingClientRect(), r = im.getBoundingClientRect(), b = a.getBoundingClientRect();
    var sp = /_sp/.test(im.currentSrc), op = getComputedStyle(im).objectPosition.split(' ').map(parseFloat);
    var nw = im.naturalWidth, nh = im.naturalHeight, s = Math.max(r.width / nw, r.height / nh);
    var ox = r.left - K.left + (r.width - nw * s) * op[0] / 100, oy = r.top - K.top + (r.height - nh * s) * op[1] / 100;
    /* 写真の中の位置（1500×1000 で測った数）を画面の位置へ */
    var P = function (x, y) {
      x /= 1500; y /= 1000;
      if (sp) { x = (x - .17) / .76; }
      return [ox + x * nw * s, oy + y * nh * s];
    };
    var L = b.left - K.left, R = b.right - K.left, y = b.bottom - K.top - 6;
    /* 紙の左の辺に沿って、指と字のあいだを上がる。手・封筒・通帳・湯のみは通らない */
    var p = [P(374, 636), P(402, 604), P(446, 575), P(500, 528), P(562, 474), P(610, 434), P(650, 394), P(676, 346), P(694, 300)], kado;
    if (sp) {
      /* 紙の角から、封筒と通帳のあいだの木の上を抜けて、上の白い紙へ */
      kado = P(716, 256);
      var x1 = P(884, 40)[0], u = oy + 6;
      p = p.concat([kado, P(712, 216), P(724, 178), P(760, 148), P(807, 119), P(850, 87), [x1, Math.min(P(0, 44)[1], u)]]);
      if (x1 - R > 60) { p.push([x1 - 6, y + (u - y) * .5], [x1 - 26, y + (u - y) * .2 + 3], [x1 - 60, y + 5]); } else { var x2 = Math.max(x1, R + 16); p.push([x2 + 1, y + (u - y) * .52], [x2 - 5, y + (u - y) * .2 + 3], [x2 - 20, y + 4]); }
      p.push([R - 10, y + 1], [(L + R) / 2, y], [L, y + 1]);
    } else {
      /* 紙の角を回り、封筒と手のあいだの木の上を左へ。そのまま白い紙に乗る */
      kado = P(712, 262);
      var q = P(300, 220), x0 = r.left - K.left + r.width * SOTO;
      p = p.concat([kado, P(694, 238), P(652, 250), P(604, 266), P(530, 257), P(450, 238), P(370, 226), q, [x0 - 4, P(0, 228)[1]], [x0 - 38, q[1] + (y - q[1]) * .3], [x0 - 46, q[1] + (y - q[1]) * .7], [x0 - 98, y - 18], [R + (x0 - R) * .36, y + 3], [R - 4, y + 1], [(L + R) / 2, y], [L, y + 1]]);
    }
    ks.setAttribute('width', K.width); ks.setAttribute('height', K.height);
    var ue = P(0, 200)[1], sita = P(0, 636)[1];
    var o = egaku(ks, p, sp ? 2 : 2.8, function (x, y) { return .86 + .34 * Math.max(0, Math.min(1, (y - ue) / (sita - ue))) * (sp || x > r.left - K.left + r.width * SOTO ? 1 : 0); });
    o.tomeru = true;
    /* 紙の上の分は最初から見えている */
    if (ugoku) { nobasu(o, o.wariai(kado), 900, 300, function () { sunda = true; }); } else { o.miseru(1); }
  }
  if (kao) {
    var im = kao.querySelector('.e img');
    var hajime = function () { kaoIto(true); };
    if (im.complete && im.naturalWidth) { hajime(); } else { im.addEventListener('load', hajime, { once: true }); }
    document.fonts && document.fonts.ready.then(function () { if (sunda) { kaoIto(false); } });
  }

  /* ---- 持ち帰る一枚: 左の辺に沿って上がり、角を回って上の辺へ */
  var ms = document.getElementById('ito-memo');
  function memoIto(ugoku) {
    var o = ms.parentNode.querySelector('.ori'), w = o.offsetWidth, h = o.offsetHeight, i = w > 400 ? 34 : 21;
    /* スマホは、紙の角にだけ沿わせて両はしを紙の上に置く（切れ端に見せない） */
    var p = w > 400
      ? [[-30, h * .93], [-6, h * .885], [i - 4, h * .8], [i + 2, h * .6], [i - 1, h * .38], [i + 1, h * .2], [i + 8, i + 16], [i + 34, i], [w * .4, i + 2], [w * .62, i - 2], [w * .8, i + 2]]
      : [[i + 5, h * .5], [i - 1, h * .43], [i + 1, h * .3], [i - 1, h * .17], [i + 5, i + 13], [i + 24, i], [w * .3, i + 2], [w * .46, i - 1], [w * .6, i + 5]];
    var x = egaku(ms, p, w > 400 ? 2.8 : 2);
    if (ugoku) { nobasu(x, 0, 1500, 150); } else { x.miseru(1); }
  }
  var mita = false;
  if (ms) {
    if (still || !('IntersectionObserver' in window)) { mita = true; memoIto(false); } else {
      memoIto(false); ms.style.visibility = 'hidden';
      new IntersectionObserver(function (e, t) {
        if (e[0].isIntersecting) { t.disconnect(); ms.style.visibility = ''; mita = true; memoIto(true); }
      }, { rootMargin: '0px 0px -45% 0px' }).observe(ms.parentNode);
    }
  }

  /* ---- 期限の一覧: 早い順に、一本でつなぐ */
  var gs = document.getElementById('ito-kigen');
  function kigenIto() {
    var u = gs.parentNode, h = u.offsetHeight, x = parseFloat(getComputedStyle(u).paddingLeft) - (innerWidth < 860 ? 36 : 56), p = [[x + 4, -20]];
    var hiro = innerWidth < 860 ? 1 : 1.7;
    for (var y = 90, i = 0; y < h - 70; y += [170, 260, 210, 300, 190][i % 5], i++) { p.push([x + [-5, 5, -2, 7, -7, 3, -3][i % 7] * hiro, y]); }
    p.push([x + 1, h - 10]);
    egaku(gs, p, innerWidth < 860 ? 1.9 : 2.6).miseru(1);
  }
  if (gs) { kigenIto(); document.fonts && document.fonts.ready.then(kigenIto); addEventListener('load', kigenIto); }

  var haba = innerWidth, takasa = innerHeight, mat;
  addEventListener('resize', function () {
    /* スマホの番地の欄が出入りするだけの時は描き直さない */
    if (innerWidth === haba && Math.abs(innerHeight - takasa) < 120) { return; }
    haba = innerWidth; takasa = innerHeight;
    clearTimeout(mat);
    mat = setTimeout(function () { kao && kaoIto(false); ms && memoIto(false); gs && kigenIto(); }, 120);
  });
})();
