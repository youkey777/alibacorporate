/* 朱の糸。点をなめらかにつないで、より糸の目と影を付けて描く。動くのは一度だけ */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var n = 0;
  /* 点 p をなめらかにつないだ線を、同じ間隔の点の並びにする。[点の並び, 長さ] */
  function narasu(p) {
    var s = [], l = [0], i, k;
    for (i = 0; i < p.length - 1; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      for (k = 0; k < 24; k++) {
        var t = k / 24, u = 1 - t, A = u * u * u, B = 3 * u * u * t, C = 3 * u * t * t, D = t * t * t;
        s.push([0, 1].map(function (n) { return A * b[n] + B * (b[n] + (c[n] - a[n]) / 6) + C * (c[n] - (e[n] - b[n]) / 6) + D * c[n]; }));
      }
    }
    s.push(p[p.length - 1]);
    for (i = 1; i < s.length; i++) { l.push(l[i - 1] + Math.hypot(s[i][0] - s[i - 1][0], s[i][1] - s[i - 1][1])); }
    var L = l[l.length - 1], N = Math.ceil(L / 2.5), q = [];
    for (i = 0, k = 1; i <= N; i++) {
      var d = L * i / N;
      while (k < l.length - 1 && l[k] < d) { k++; }
      var w = (d - l[k - 1]) / (l[k] - l[k - 1] || 1);
      q.push([s[k - 1][0] + (s[k][0] - s[k - 1][0]) * w, s[k - 1][1] + (s[k][1] - s[k - 1][1]) * w]);
    }
    return [q, L];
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
    var id = 'ito' + (++n), nn = narasu(p), q = nn[0], L0 = nn[1], N = q.length - 1;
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
    var L = 1000; mp.setAttribute('pathLength', L);
    mp.style.strokeDasharray = L + ' ' + (L + 10);
    return {
      miseru: function (t) { if (t >= 1) { g.removeAttribute('mask'); } else { mp.style.strokeDashoffset = L * (1 - t); } },
      /* 点 v のいちばん近くまでの割合 */
      wariai: function (v) { var k = 0, m = 1e9; q.forEach(function (o, i) { var d = Math.hypot(o[0] - v[0], o[1] - v[1]); if (d < m) { m = d; k = i; } }); return k / N; }
    };
  }
  function ease(t) { return 1 - Math.pow(1 - t, 2.4); }
  /* from から 1 まで、一度だけのばす。先に送り始めたら打ち切って、のびた形にする */
  function nobasu(o, from, ms, machi, owari) {
    if (still) { o.miseru(1); owari && owari(); return; }
    var t0 = performance.now() + machi, ok = false;
    o.miseru(from);
    (function koma(t) {
      var k = Math.max(0, Math.min(1, (t - t0) / ms));
            o.miseru(from + (1 - from) * ease(k));
      if (k < 1) { requestAnimationFrame(koma); } else if (!ok) { ok = true; owari && owari(); }
    })(performance.now());
  }

  /* もつれ。いくつもの輪が重なった糸のかたまり。c=中心 r=大きさ kazu=輪の数 */
  function motsure(cx, cy, rx, ry, kazu, mae, ato) {
    var p = [], N = kazu * 9;
    for (var i = 0; i <= N; i++) {
      var t = i / N, a = t * kazu * Math.PI * 2, k = .62 + .38 * Math.sin(a * .37 + 1.1);
      p.push([cx + (t - .5) * rx * .9 + rx * k * Math.cos(a * 1.02 + .5 * Math.sin(a * .31)) * .62, cy + ry * k * Math.sin(a + .7 * Math.sin(a * .43)) * .9]);
    }
    return (mae || []).concat(p, ato || []);
  }
  /* 丸い輪。左から来て、上へひと回りして右へ抜ける。(x,y)=下の線の位置。tate なら上から下へ */
  function wa(x, y, r, tate) {
    var p = [];
    for (var i = 0; i <= 14; i++) {
      var t = i / 14 * Math.PI * 2, a = r * Math.sin(t) + r * .95 * (i / 7 - 1), b = -r * (1 - Math.cos(t));
      p.push(tate ? [x - b, y + a] : [x + a, y + b]);
    }
    return p;
  }
  /* 名前ごとの通り道。el=svg の入れ物。戻り値は [点の並び, 太さ, のびる時間] */
  var MICHI = {
    kao: function (el) {
      var W = document.documentElement.clientWidth, x = parseFloat(getComputedStyle(document.querySelector('.ue .in')).marginLeft), hi = W > 1159;
      if (hi) { return [[[-20, 26], [x * .5, 34], [x + 40, 24]].concat(wa(x + 124, 22, 29), [[W * .32, 28], [W * .46, 22], [W * .62, 34], [W * .82, 22], [W + 30, 32]]), 3, 2600]; }
      return [[[-20, 62], [W * .2, 66]].concat(wa(W * .47, 58, 20), [[W * .7, 66], [W * .87, 56], [W + 20, 64]]), 2.3, 2000];
    },
    yurai: function (el) {
      var w = Math.min(el.clientWidth, 440);
      return [motsure(58, 46, 44, 34, 6, [[4, 66]], [[128, 56], [170, 40], [w * .6, 50], [w * .8, 42], [w - 6, 48]]), 2.3, 1400];
    },
    fuda: function (el) {
      var o = el.getBoundingClientRect(), W = document.documentElement.clientWidth, p = [], tate = innerWidth < 640;
      var c = [].map.call(el.querySelectorAll('.fuda'), function (f) { return [f.offsetLeft + f.offsetWidth / 2, f.offsetTop + 23, f.offsetWidth, f.offsetHeight]; });
      if (tate) {
        p.push([W - o.left + 20, c[0][1] - 44]);
        c.forEach(function (q, i) {
          var m = i % 2 ? -1 : 1;
          p.push([q[0] + 62 * m, q[1] - 9], [q[0], q[1]], [q[0] - 74 * m, q[1] - 4]);
          var n = c[i + 1];
          if (n) { var s = m > 0 ? -8 : el.clientWidth + 8; p.push([s + 14 * m, q[1] + 34], [s, q[1] + q[3] * .55], [s + 10 * m, n[1] - 40]); }
        });
        p.push([-60, c[2][1] + 14]);
      } else {
        p.push([-o.left - 20, c[0][1] - 74], [-o.left * .4, c[0][1] - 34]);
        c.forEach(function (q, i) {
          p.push([q[0] - 26, q[1] - 3], [q[0], q[1]], [q[0] + 26, q[1] - 2]);
          var n = c[i + 1]; if (n) { p.push([(q[0] + n[0]) / 2, (q[1] + n[1]) / 2 + 16]); }
        });
        p.push([el.clientWidth + (W - o.right) * .4, c[2][1] - 30], [W - o.left + 20, c[2][1] - 66]);
      }
      return [p, innerWidth < 1160 ? 2.3 : 3, 1200];
    },
    nagare: function (el) {
      var w = el.clientWidth, h = el.offsetHeight;
      if (innerWidth < 640) {
        /* 上から下へ、もつれ → 輪 → まっすぐ */
        var li = el.querySelectorAll('li'), y2 = li[1].offsetTop, y3 = li[2].offsetTop, x = 40;
        return [motsure(x, 62, 32, 44, 7, [[x + 18, -30], [x + 4, 0]], [[x + 8, 124], [x - 4, y2 - 34]].concat(wa(x - 14, y2 + 14, 17, true), [[x - 13, y2 + 52]], wa(x - 11, y2 + 82, 11, true), [[x - 8, y3 - 30], [x - 3, y3 + 6], [x - 4, y3 + 50], [x - 2, h - 6]])), 2.3, 1900];
      }
      var g = parseFloat(getComputedStyle(el.querySelector('ol')).columnGap), k = (w - 2 * g) / 3, b = w < 1000, y = b ? 104 : 132, a = k + g, c = 2 * (k + g), r = b ? 30 : 44;
      return [motsure(k * .42, y, b ? 74 : 108, b ? 56 : 80, b ? 9 : 11, [[0, y + 34], [k * .08, y + 22]], [[k * .86, y + 18], [a - g * .4, y + 16]].concat(wa(a + k * .12, y + 12, r), wa(a + k * (b ? .5 : .42), y + 12, r * .74), wa(a + k * (b ? .8 : .68), y + 10, r * .5), [[c - g * .5, y + 9], [c + k * .2, y + 5], [c + k * .5, y + 8], [c + k * .8, y + 5], [w, y + 7]])), b ? 2.5 : 3.1, 1900];
    },
    memo: function (el) {
      var o = el.querySelector('.ori'), w = o.offsetWidth, h = o.offsetHeight, i = w > 400 ? 34 : 21;
      return [w > 400 ? [[i + 6, h * .8], [i - 1, h * .62], [i + 1, h * .38], [i - 1, h * .2], [i + 8, i + 16], [i + 34, i], [w * .4, i + 2], [w * .62, i - 2], [w * .74, i + 5]]
        : [[i + 5, h * .5], [i - 1, h * .43], [i + 1, h * .3], [i - 1, h * .17], [i + 5, i + 13], [i + 24, i], [w * .3, i + 2], [w * .46, i - 1], [w * .6, i + 5]], w > 400 ? 2.8 : 2, 1500];
    },
    kigen: function (el) {
      var h = el.offsetHeight, x = innerWidth < 640 ? 16 : 24, p = [[x + 4, 0]];
      for (var y = 90, i = 0; y < h - 70; y += [170, 260, 210, 300, 190][i % 5], i++) { p.push([x + [-5, 5, -2, 7, -7, 3, -3][i % 7], y]); }
      p.push([x + 1, h - 10]);
      return [p, 2.3, 0];
    }
  };
  var zen = [].slice.call(document.querySelectorAll('svg[data-ito]')).map(function (s) { return { s: s, n: s.dataset.ito, mita: false }; });
  function kaku(z, ugoku) {
    var m = MICHI[z.n](z.s.parentNode), o = egaku(z.s, m[0], m[1]);
    if (ugoku && !still && m[2]) { nobasu(o, 0, m[2], 0); } else { o.miseru(1); }
  }
  var junbi = document.fonts ? document.fonts.ready : Promise.resolve();
  junbi.then(function () {
    if (still || !('IntersectionObserver' in window)) { zen.forEach(function (z) { z.mita = true; kaku(z); }); return; }
    var io = new IntersectionObserver(function (e) {
      e.forEach(function (x) {
        if (!x.isIntersecting) { return; }
        var z = zen.filter(function (z) { return z.s.parentNode === x.target; })[0];
        io.unobserve(x.target); z.mita = true; kaku(z, true);
      });
    }, { rootMargin: '0px 0px -6% 0px' });
    zen.forEach(function (z) { if (z.n === 'kao') { z.mita = true; kaku(z, true); } else { io.observe(z.s.parentNode); } });
  });
  var haba = innerWidth, mat;
  addEventListener('resize', function () {
    if (innerWidth === haba) { return; }
    haba = innerWidth; clearTimeout(mat);
    mat = setTimeout(function () { zen.forEach(function (z) { if (z.mita) { kaku(z); } }); }, 140);
  });
})();
