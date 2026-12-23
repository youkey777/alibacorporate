/* 朝窓通り眼科　文字の大きさ・受付時間・床の線・受付票 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var root = document.documentElement;

  /* ---- 選んだことを覚えておく ---- */
  var mem = { entry: 'eki', kind: 'hajimete', size: '1' };
  try { Object.assign(mem, JSON.parse(localStorage.getItem('asamado') || '{}')); } catch (e) {}
  function keep() { try { localStorage.setItem('asamado', JSON.stringify(mem)); } catch (e) {} }

  /* ---- 文字の大きさ ---- */
  function setSize(v) {
    root.dataset.size = v;
    mem.size = v;
    keep();
    $$('.size button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === v)); });
    window.dispatchEvent(new Event('resize'));
  }
  $$('.size button').forEach(function (b) { b.addEventListener('click', function () { setSize(b.value); }); });

  /* ---- 受付時間（日本の時刻で見る） ---- */
  var AM = [9, 12.5], PM = [14.5, 18];
  var WEEK = { 1: [AM, PM], 2: [AM, PM], 3: [AM], 4: [AM, PM], 5: [AM, [14.5, 19]], 6: [[9, 13]], 0: [] };
  var NAME = '日月火水木金土';
  var HOLI = ('2027-01-11 2027-02-11 2027-02-23 2027-03-21 2027-03-22 2027-04-29 2027-05-03 2027-05-04 2027-05-05 ' +
    '2027-07-19 2027-08-11 2027-09-20 2027-09-23 2027-10-11 2027-11-03 2027-11-23 ' +
    '2028-01-10 2028-02-11 2028-02-23 2028-03-20 2028-04-29 2028-05-03 2028-05-04 2028-05-05 ' +
    '2028-07-17 2028-08-11 2028-09-18 2028-09-22 2028-10-09 2028-11-03 2028-11-23').split(' ');
  function jst() { return new Date(Date.now() + 9 * 3600e3); } // UTCの読み方で日本の時刻になる
  function iso(d) { return d.toISOString().slice(0, 10); }
  function closed(d) { // 祝日と、12月30日から1月3日まで
    var m = d.getUTCMonth() + 1, a = d.getUTCDate();
    return HOLI.indexOf(iso(d)) >= 0 || (m === 12 && a >= 30) || (m === 1 && a <= 3);
  }
  function open(d) { return closed(d) ? [] : WEEK[d.getUTCDay()]; }
  function add(d, n) { return new Date(d.getTime() + n * 864e5); }
  function hm(t) { var h = Math.floor(t); return h + ':' + ('0' + Math.round((t - h) * 60)).slice(-2); }
  function nextOpen(d) { for (var i = 1; i < 15; i++) { var e = add(d, i); if (open(e).length) return { d: e, i: i }; } }
  function dayWord(n) { return n.i === 1 ? 'あした' : (n.d.getUTCMonth() + 1) + '月' + n.d.getUTCDate() + '日'; }

  var A0 = 9, A1 = 19;
  function hours() {
    var box = $('.rows');
    if (!box) return;
    var now = jst(), day = now.getUTCDay(), t = now.getUTCHours() + now.getUTCMinutes() / 60;
    var today = open(now), last = today.length ? today[today.length - 1][1] : 0;
    var nx = nextOpen(now), nt = nx.d.getUTCDay(), over = today.length && t >= last;
    var ans = $('.ans'), say = $('.say');
    var nextSay = 'つぎは、' + dayWord(nx) + '（' + NAME[nt] + '）の' + hm(open(nx.d)[0][0]) + 'から受付しています。';
    if (!today.length) {
      ans.innerHTML = '<span class="ib">今日は休診です</span>';
      say.textContent = nextSay;
    } else if (over) {
      ans.innerHTML = '<span class="ib">今日の受付は終わりました</span>';
      say.textContent = nextSay;
    } else {
      ans.innerHTML = '<span class="n">' + hm(last) + '</span><span class="ib">まで受付しています</span>';
      if (t < today[0][0]) say.textContent = NAME[day] + '曜日の受付は、' + hm(today[0][0]) + 'に始まります。';
      else if (today[1] && t >= today[0][1] && t < today[1][0]) say.textContent = 'いまは昼の休みです。午後の受付は、' + hm(today[1][0]) + 'に始まります。';
      else if (today[1] && t < today[0][1]) say.textContent = '午前は' + hm(today[0][1]) + 'まで、午後は' + hm(today[1][0]) + 'からです。';
      else say.textContent = 'いま受付しています。時間までに入口をお通りください。';
    }
    var h = '';
    [1, 2, 3, 4, 5, 6, 0].forEach(function (w) {
      var is = w === day, list = is ? today : WEEK[w];
      var hot = is || ((!today.length || over) && w === nt);
      h += '<li class="' + (is ? 'today' : hot ? 'next' : '') + '"' + (hot ? ' data-hot' : '') + '>' +
        '<span class="d">' + (w === 0 ? '日' : NAME[w]) + '<span class="vh">曜日</span>' + (is ? '<em>今日</em>' : '') + '</span><span class="t">';
      list.forEach(function (r) {
        h += '<span class="bar n" style="left:' + pc(r[0]) + '%;width:' + (pc(r[1]) - pc(r[0])) + '%">' + hm(r[0]) + '–' + hm(r[1]) + '</span>';
      });
      if (!list.length) h += '<span class="off">' + (w === 0 ? '日曜日と祝日は休診です' : '休診です') + '</span>';
      if (is && t >= A0 && t <= A1) h += '<span class="nowt" style="left:' + pc(t) + '%"><span class="vh">いま' + hm(t) + '</span></span>';
      h += '</span></li>';
    });
    if (box.innerHTML !== h) box.innerHTML = h;
  }
  function pc(t) { return (t - A0) / (A1 - A0) * 100; }

  /* ---- 建物の寸法（メートル。平面図と院内の絵で同じ数字を使う） ---- */
  var ROUTE = {
    eki: { pts: [[3.4, 0], [3.4, 6.4], [11, 6.4], [11, 7.4]], name: '駅側', say: ['自動ドアを入って、まっすぐ6メートル進みます。', '天井の「受付」の板の下で、左へ曲がります。', '8メートル進むと、右手に受付があります。'] },
    isu: { pts: [[11, 0], [11, 7.4]], name: '車いす・ベビーカー', say: ['ゆるい坂の先に、幅2.1メートルの自動ドアがあります。', 'まっすぐ7メートル進むと、正面が受付です。', '台の低い所（高さ74センチ）へお寄りください。'] },
    kuruma: { pts: [[17.2, 0], [17.2, 6.4], [11, 6.4], [11, 7.4]], name: '駐車場側', say: ['自動ドアを入って、まっすぐ6メートル進みます。', '天井の「受付」の板の下で、右へ曲がります。', '6メートル進むと、左手に受付があります。'] }
  };
  function dist(p) { var s = 0; for (var i = 1; i < p.length; i++) s += Math.abs(p[i][0] - p[i - 1][0]) + Math.abs(p[i][1] - p[i - 1][1]); return s; }

  /* ---- 角を丸めた線 ---- */
  function tape(P, r) {
    var p = P.filter(function (q, i) { return !i || Math.hypot(q[0] - P[i - 1][0], q[1] - P[i - 1][1]) > .5; });
    // まっすぐ続く途中の点を抜く
    p = p.filter(function (q, i) {
      if (!i || i === p.length - 1) return true;
      var a = p[i - 1], b = p[i + 1];
      return Math.abs((q[0] - a[0]) * (b[1] - q[1]) - (q[1] - a[1]) * (b[0] - q[0])) > .5;
    });
    var d = 'M' + p[0][0] + ' ' + p[0][1], seg = [], len = 0, cur = p[0];
    for (var i = 1; i < p.length; i++) {
      var q = p[i], n = p[i + 1], L = Math.hypot(q[0] - cur[0], q[1] - cur[1]);
      if (n) {
        var L2 = Math.hypot(n[0] - q[0], n[1] - q[1]);
        var rr = Math.min(r, L * (i > 1 ? 1 : .98), i + 1 === p.length - 1 ? L2 * .98 : L2 / 2);
        var u = [(q[0] - cur[0]) / L, (q[1] - cur[1]) / L], v = [(n[0] - q[0]) / L2, (n[1] - q[1]) / L2];
        var s = [q[0] - u[0] * rr, q[1] - u[1] * rr], e = [q[0] + v[0] * rr, q[1] + v[1] * rr];
        d += 'L' + s[0] + ' ' + s[1] + 'A' + rr + ' ' + rr + ' 0 0 ' + (u[0] * v[1] - u[1] * v[0] > 0 ? 1 : 0) + ' ' + e[0] + ' ' + e[1];
        seg.push([len, cur, s]); len += L - rr;
        seg.push([len, s, e]); len += rr * Math.PI / 2;
        cur = e;
      } else {
        d += 'L' + q[0] + ' ' + q[1];
        seg.push([len, cur, q]); len += L;
      }
    }
    seg.push([len, cur = p[p.length - 1], cur]);
    return { d: d, len: len, seg: seg };
  }
  function yLen(T, y) { // 画面の高さ y までに、線は何ピクセル進むか
    var s = T.seg, out = 0;
    for (var i = 0; i < s.length - 1; i++) {
      var a = s[i], y0 = a[1][1], y1 = a[2][1], l = s[i + 1][0] - a[0];
      if (y1 <= y) out = s[i + 1][0];
      else if (y0 <= y && y1 > y0) { out = a[0] + l * (y - y0) / (y1 - y0); break; } else break;
    }
    return out;
  }
  function xAt(T, y) {
    for (var i = 0; i < T.seg.length - 1; i++) {
      var a = T.seg[i];
      if (a[1][1] <= y && a[2][1] >= y && a[2][1] > a[1][1]) return a[1][0] + (a[2][0] - a[1][0]) * (y - a[1][1]) / (a[2][1] - a[1][1]);
    }
    return null;
  }

  /* ---- 目の高さの絵に、同じ線を重ねる ---- */
  var CAM = {
    eki: { p: [3.55, .25, 1.5], t: [7.3, 8, 1.12], f: 19, s: 0 },
    kuruma: { p: [17.05, .25, 1.5], t: [13.3, 8, 1.12], f: 19, s: 0 },
    isu: { p: [11, .1, 1.12], t: [11, 8, 1.12], f: 21, s: -.02 }
  };
  function projector(c) {
    var o = [-c.p[0], c.p[1], c.p[2]], f = [-c.t[0] - o[0], c.t[1] - o[1], c.t[2] - o[2]];
    var m = Math.hypot(f[0], f[1], f[2]); f = f.map(function (v) { return v / m; });
    var r = [f[1], -f[0], 0], k = Math.hypot(r[0], r[1]); r = [r[0] / k, r[1] / k, 0];
    var u = [r[1] * f[2] - r[2] * f[1], r[2] * f[0] - r[0] * f[2], r[0] * f[1] - r[1] * f[0]], F = c.f / 36 * 1920;
    return function (x, y) {
      var d = [-x - o[0], y - o[1], -o[2]], z = d[0] * f[0] + d[1] * f[1] + d[2] * f[2];
      if (z < .3) return null;
      return [960 + F * (d[0] * r[0] + d[1] * r[1]) / z, 600 - F * (d[0] * u[0] + d[1] * u[1] + d[2] * u[2]) / z + c.s * 1920];
    };
  }
  function strip(key) {
    var pj = projector(CAM[key]), T = tape(ROUTE[key].pts.map(function (q) { return [q[0] * 100, q[1] * 100]; }), 55);
    var p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    p.setAttribute('d', T.d);
    var N = 120, out = [];
    for (var i = 0; i <= N; i++) {
      var l = T.len * i / N, a = p.getPointAtLength(l), b = p.getPointAtLength(Math.min(T.len, l + 1)), z = p.getPointAtLength(Math.max(0, l - 1));
      var dx = b.x - z.x, dy = b.y - z.y, m = Math.hypot(dx, dy) || 1, w = 13;
      var L = pj((a.x - dy / m * w) / 100, (a.y + dx / m * w) / 100), R = pj((a.x + dy / m * w) / 100, (a.y - dx / m * w) / 100);
      if (L && R) out.push([i / N, L, R]);
    }
    return out;
  }
  var eye = $('.eye svg'), poly = eye && $('polygon', eye), strips = {};
  function drawEye(p) {
    if (!poly) return;
    var s = strips[mem.entry] || (strips[mem.entry] = strip(mem.entry)), a = [], b = [];
    for (var i = 0; i < s.length && s[i][0] <= p; i++) { a.push(s[i][1]); b.unshift(s[i][2]); }
    poly.setAttribute('points', a.concat(b).map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' '));
  }

  /* ---- ページを通る床の線 ---- */
  var main = $('main.build'), F = null, head = 0, seenTo = 0, raf = 0, last = 0;
  function layout() {
    if (!main) return;
    var svg = $('.tape'), M = main.getBoundingClientRect(), css = getComputedStyle(root);
    var probe = $('.gate .in').getBoundingClientRect(), L = parseFloat(css.getPropertyValue('--L')), G = parseFloat(css.getPropertyValue('--G'));
    var small = innerWidth < 768, bl = probe.left - M.left, br = probe.right - M.left;
    var X = { L: small ? br - L / 2 - 4 : bl + G / 2, R: small ? br - L / 2 - 4 : br - G / 2, C: small ? br - L / 2 - 4 : (bl + br) / 2 };
    var mid = function (e) { var r = e.getBoundingClientRect(); return (r.top + r.bottom) / 2 - M.top; };
    // 壁の上の線（今日の帯から）
    var hero = $('.hero'), H = hero.getBoundingClientRect(), bars = $$('[data-hot] .bar', hero).pop(), bb = bars.getBoundingClientRect();
    var eyeR = $('.eye').getBoundingClientRect().right - M.left;
    var col = small ? X.R : innerWidth < 1200 ? br - G / 2 : eyeR + G / 2;
    var Lw = L * .78, floorH = small ? 88 : 104, wx = col - (small ? 5 : innerWidth < 1200 ? 10 : 34), hb = H.bottom - M.top, wy = hb - floorH;
    var a = [[bb.right - M.left - 1, (bb.top + bb.bottom) / 2 - M.top], [wx, (bb.top + bb.bottom) / 2 - M.top], [wx, wy]];
    var T1 = tape(a, Lw * .9);
    // 床から受付まで
    var P = [[col, hb]], st = mid($('.street')), pl = $$('.plan svg').filter(function (s) { return s.getClientRects().length; })[0];
    var R = pl.getBoundingClientRect(), vb = pl.viewBox.baseVal, mx = +pl.dataset.mx, my = +pl.dataset.my, oy = +pl.dataset.oy;
    var toPage = function (q) { return [R.left - M.left + q[0] * mx * R.width / vb.width, R.top - M.top + (q[1] * my + oy) * R.height / vb.height]; };
    var rt = ROUTE[mem.entry].pts.map(toPage), x;
    P.push([col, st], [rt[0][0], st]);
    var doorLen;
    rt.forEach(function (q) { P.push(q); });
    x = rt[rt.length - 1][0];
    // 受付から出口まで。通路ごとに、つぎの部屋の側へ曲がる
    $$('.aisle').forEach(function (e) { if (!e.getClientRects().length) return; var y = mid(e); P.push([x, y]); x = X[e.dataset.to]; P.push([x, y]); });
    P.push([x, mid($('.goal'))]);
    var T2 = tape(P, small ? L * .95 : L * 1.05);
    doorLen = yLen(T2, rt[0][1]);
    var recv = 0; // 受付の前までの長さ
    recv = yLen(T2, rt[rt.length - 1][1]);
    svg.innerHTML = '<path class="a" style="stroke-width:' + Lw + 'px"/><polygon class="f" fill="#0b5558"/><path class="b"/><circle class="me" r="' + L * .26 + '"/>';
    $('.a', svg).setAttribute('d', T1.d);
    $('.b', svg).setAttribute('d', T2.d);
    var la = $('.a', svg).getTotalLength(), lb = $('.b', svg).getTotalLength();
    F = { T1: T1, T2: T2, la: la, lf: floorH, lb: lb, door: doorLen, recv: recv, top: M.top + scrollY, wx: wx, wy: wy, col: col, hb: hb, Lw: Lw, L: L,
      a: $('.a', svg), f: $('.f', svg), b: $('.b', svg), me: $('.me', svg) };
    F.a.style.strokeDasharray = la + ' ' + (la + 9);
    F.b.style.strokeDasharray = lb + ' ' + (lb + 9);
    // 線の通る所だけ、図の壁を開ける
    $$('.wall').forEach(function (w) { var r = w.getBoundingClientRect(), wxx = xAt(T2, (r.top + r.bottom) / 2 - M.top); if (wxx != null) w.style.setProperty('--x', wxx - (r.left - M.left) + 'px'); });
    // 線の上の字
    F.words = $$('.fw', main).map(function (w) {
      var host = $(w.dataset.on), r = host.getBoundingClientRect(), y = r.top - M.top + r.height * parseFloat(w.dataset.at || 0) + parseFloat(w.dataset.dy || 0), xx = xAt(T2, y + 20);
      w.style.top = y + 'px';
      w.style.left = (xx == null ? -999 : xx) + 'px';
      return { el: w, l: yLen(T2, y + w.offsetHeight + 6) };
    });
    paint();
  }
  function paint() {
    if (!F) return;
    var h = head, a = Math.min(h, F.la);
    F.a.style.strokeDashoffset = F.la - a;
    var f = Math.max(0, Math.min(1, (h - F.la) / F.lf)), w0 = F.Lw / 2, w1 = F.L / 2, w = w0 + (w1 - w0) * f, x = F.wx + (F.col - F.wx) * f, y = F.wy + F.lf * f;
    F.f.setAttribute('points', f ? [[F.wx - w0, F.wy - .5], [F.wx + w0, F.wy - .5], [x + w, y + .5], [x - w, y + .5]].join(' ') : '');
    var b = Math.max(0, Math.min(F.lb, h - F.la - F.lf));
    F.b.style.strokeDashoffset = F.lb - b;
    var p = b > 0 ? F.b.getPointAtLength(Math.max(0, b - F.L * .5)) : f ? { x: x, y: y - 14 } : F.a.getPointAtLength(Math.max(0, a - F.L * .4));
    F.me.setAttribute('cx', p.x);
    F.me.setAttribute('cy', p.y);
    F.me.style.visibility = a > F.L ? 'visible' : 'hidden';
    F.words.forEach(function (w) { w.el.classList.toggle('on', b >= w.l && w.l > 0); });
    drawEye((b - F.door) / (F.recv - F.door));
  }
  function aim() { // 画面の下から4分の1の所まで線を伸ばす。1度引いた線は戻さない
    if (!F) return;
    var y = scrollY - F.top + innerHeight * .78;
    if (scrollY + innerHeight > document.documentElement.scrollHeight - 700) y = 1e6;
    var t = y >= F.hb - 30 ? F.la + F.lf + yLen(F.T2, y) : F.la + F.lf;
    var g = $('.gate .pick').getBoundingClientRect(); // 入口の場面では、受付まで通して見せる
    if (g.top < innerHeight * .9) t = Math.max(t, F.la + F.lf + F.recv);
    seenTo = Math.max(seenTo, t);
    if (!raf && head < seenTo) { last = 0; raf = requestAnimationFrame(step); }
  }
  function step(now) {
    raf = 0;
    var dt = last ? Math.min(.05, (now - last) / 1000) : .016;
    last = now;
    var left = seenTo - head, v = Math.max(620, Math.min(2600, left * 1.7)) * (innerWidth < 768 ? .7 : 1);
    head = still.matches ? seenTo : Math.min(seenTo, head + v * dt);
    paint();
    if (head < seenTo) raf = requestAnimationFrame(step);
  }

  /* ---- 入口を選ぶ ---- */
  function showEntry(redraw) {
    var r = ROUTE[mem.entry], m = Math.round(dist(r.pts));
    $$('input[name=entry],input[name=entry2]').forEach(function (i) { i.checked = i.value === mem.entry; });
    $$('.eye image').forEach(function (i) {
      var on = i.dataset.e === mem.entry;
      if (on && !i.getAttribute('href')) i.setAttribute('href', i.dataset.src);
      i.classList.toggle('on', on);
    });
    if ($('.facts')) {
      $('.facts .m').innerHTML = '<span class="vh">受付まで約</span>' + m + '<small>メートル</small>';
      $('.facts .turn').textContent = r.pts.length > 2 ? '曲がる所は1つ、段差はありません。' : '曲がる所も、段差もありません。';
      $('.facts ol').innerHTML = r.say.map(function (s) { return '<li>' + s + '</li>'; }).join('');
      $('.eye title').textContent = r.name + 'の入口から見た院内。床の青緑の線が受付まで続いています。';
      $('.eye figcaption').textContent = mem.entry === 'isu' ? '車いすの目の高さ（112センチ）から見た、入口の先です。' : r.name + 'の入口に立ったときに見える、院内のようすです。';
    }
    $$('.care').forEach(function (c) { c.dataset.car = mem.entry === 'kuruma' ? '1' : '0'; });
    if (main && F) {
      var keepHead = F.la + F.lf + yLen(F.T2, 0);
      layout();
      if (redraw) { head = Math.min(head, F.la + F.lf + yLen(F.T2, $('.street').getBoundingClientRect().top - main.getBoundingClientRect().top)); paint(); seenTo = Math.max(seenTo, F.la + F.lf + F.recv); }
      seenTo = Math.min(seenTo, F.la + F.lf + F.lb);
      aim();
    }
    ticket();
  }
  $$('input[name=entry],input[name=entry2]').forEach(function (i) {
    i.addEventListener('change', function () { mem.entry = i.value; keep(); showEntry(true); });
  });

  /* ---- 受付票 ---- */
  var form = $('#slip'), days = [];
  function setKind(k) {
    mem.kind = k;
    keep();
    $$('input[name=kind]').forEach(function (i) { i.checked = i.value === k; });
    $$('[data-kind]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.kind === k)); });
    ticket();
  }
  $$('[data-kind]').forEach(function (b) {
    b.addEventListener('click', function () {
      setKind(b.dataset.kind);
      $('#hyo').scrollIntoView({ behavior: still.matches ? 'auto' : 'smooth' });
      var i = $('input[name=when]:checked');
      if (i) i.focus({ preventScroll: true });
    });
  });
  var COL = [9, 10, 11, 12, 14.5, 15.5, 16.5, 17.5, 18.5];
  function free(d, c) { // その日のその時刻に受付しているか
    var now = jst(), t = now.getUTCHours() + now.getUTCMinutes() / 60;
    return !(d.i === 0 && c < t) && d.o.some(function (r) { return c >= r[0] && c <= r[1] - .5; });
  }
  function table() {
    var first = true;
    $('.table').innerHTML = days.map(function (d, n) {
      var nm = (d.d.getUTCMonth() + 1) + '/' + d.d.getUTCDate(), w = NAME[d.d.getUTCDay()];
      return '<div class="line" role="group" aria-label="' + nm + '（' + w + '）"><span class="dd"><b>' + w + '</b><span class="n">' + nm + '</span>' + (d.i === 0 ? '<em>今日</em>' : '') + '</span>' +
        COL.map(function (c) {
          if (!free(d, c)) return '<i></i>';
          var h = '<label><input type="radio" name="when" value="' + n + '|' + hm(c) + '"' + (first ? ' checked' : '') + '><span class="n">' + hm(c) + '</span></label>';
          first = false;
          return h;
        }).join('') + '</div>';
    }).join('');
  }
  function ticket() {
    if (!form || !days.length) return;
    var f = function (n) { return ($('input[name=' + n + ']:checked', form) || {}).value; };
    var wh = (f('when') || '0|').split('|'), d = days[+wh[0]], r = ROUTE[mem.entry];
    $('#k-day').innerHTML = '<span class="n">' + (d.d.getUTCMonth() + 1) + '</span>月<span class="n">' + d.d.getUTCDate() + '</span>日（' + NAME[d.d.getUTCDay()] + '）<span class="ib"><span class="n">' + wh[1] + '</span>ごろ</span>';
    $('#k-kind').textContent = mem.kind === 'hajimete' ? '初めての方の窓口' : '2回目からの方の窓口';
    $('#k-way').textContent = r.name + 'の入口から、受付まで約' + Math.round(dist(r.pts)) + 'メートル';
    $('#k-bring').textContent = mem.kind === 'hajimete' ? 'マイナ保険証か資格確認書、眼鏡やコンタクトレンズ、お薬手帳、紹介状（ある方）' : '診察券、マイナ保険証か資格確認書、使っている目薬';
    var help = $$('input[name=help]:checked', form).map(function (i) { return i.value; });
    $('#k-help').textContent = help.length ? help.join('、') : '特にありません';
    var nm = $('#nm').value.trim();
    $('#k-name').textContent = nm ? nm + ' 様' : 'まだ書かれていません';
    $('.ticket .done').hidden = true;
  }
  if (form) {
    var now0 = jst();
    for (var i = 0; days.length < 6; i++) {
      var d0 = { d: add(now0, i), i: i };
      d0.o = open(d0.d);
      if (COL.some(function (c) { return free(d0, c); })) days.push(d0);
    }
    table();
    form.addEventListener('change', function (e) {
      if (e.target.name === 'kind') setKind(e.target.value);
      ticket();
    });
    form.addEventListener('input', function (e) { if (e.target.type === 'text' || e.target.type === 'tel') ticket(); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var a = $('#nm'), b = $('#tl'), ok = true;
      var bad = function (el, m) { $('#' + el.id + '-e').textContent = m; el.setAttribute('aria-invalid', m ? 'true' : 'false'); if (m && ok) { el.focus(); ok = false; } };
      bad(a, a.value.trim() ? '' : 'お名前を書いてください。');
      var num = b.value.replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 65248); }).replace(/[^0-9]/g, '');
      bad(b, num.length === 10 || num.length === 11 ? '' : '電話番号を、数字10けたか11けたで書いてください。');
      if (!ok) return;
      ticket();
      var dn = $('.ticket .done');
      dn.hidden = false;
      dn.focus({ preventScroll: true });
      $('.ticket').scrollIntoView({ block: 'nearest', behavior: still.matches ? 'auto' : 'smooth' });
    });
    $('.ticket button').addEventListener('click', function () { print(); });
  }

  /* ---- 検査の時間を足す（検査と診療のページ） ---- */
  var exam = $('.exam');
  function total() {
    var on = $$('input:checked', exam), s = 35, day = [['受付と問診', 15]]; // 受付と問診票15分、診察10分、会計10分
    on.forEach(function (i) { s += +i.dataset.min; day.push([i.dataset.name, +i.dataset.min]); });
    day.push(['診察', 10], ['会計', 10]);
    $('.day').innerHTML = day.map(function (d) { return '<i style="flex-grow:' + d[1] + '"><b>' + d[0] + '</b><span class="n">' + d[1] + '</span></i>'; }).join('');
    $('.day').style.width = Math.min(100, 34 + s * .52) + '%';
    var no = on.some(function (i) { return i.dataset.drive; });
    $('.sum .n').innerHTML = s + '<small>分ほど</small>';
    $('.drive').classList.toggle('no', no);
    $('.drive').textContent = no ? '終わってから4〜5時間ほどは、車・バイク・自転車の運転をお控えください。' : 'この組み合わせでは、瞳を広げる目薬は使いません。';
  }
  if (exam) { exam.addEventListener('change', total); total(); }

  /* ---- 地図と院内図の線（道順と院内のページ） ---- */
  function trace(path, pts, r) {
    var T = tape(pts, r);
    path.setAttribute('d', T.d);
    var l = path.getTotalLength();
    path.style.strokeDasharray = l + ' ' + (l + 9);
    if (still.matches || !path.animate) { path.style.strokeDashoffset = 0; return; }
    path.style.strokeDashoffset = 0;
    path.animate([{ strokeDashoffset: l }, { strokeDashoffset: 0 }], { duration: 1500, easing: 'cubic-bezier(.45,.05,.4,1)' });
  }
  $$('.map [data-pts]').forEach(function (p) {
    var pts = p.dataset.pts.split(' ').map(function (s) { return s.split(',').map(Number); });
    trace(p, pts, 26);
  });
  var DEST = {
    kensa: { p: [[11, 7.4], [11, 6.9], [4, 6.9], [4, 10.9]], s: ['受付を背にして、左へ7メートル進みます。', '左へ曲がり、「検査室」の板をくぐります。'] },
    shin: { p: [[11, 7.4], [11, 6.9], [18, 6.9], [18, 10.9]], s: ['受付を背にして、右へ7メートル進みます。', '右へ曲がり、「診察室」の板をくぐります。'] },
    kai: { f: '診察室', p: [[18, 10.9], [18, 6.9], [11, 6.9], [11, 7.4]], s: ['診察室の板をくぐって出て、左へ曲がります。', '7メートル進むと、左手の真ん中が会計の窓口です。'] },
    toi: { p: [[11, 7.4], [11, 6.9], [20.2, 6.9], [20.2, 4.9]], s: ['受付を背にして、右へ9メートル進みます。', '左手に、車いすで入れるトイレがあります。'] }
  };
  function goTo(k) {
    var path = $('#route'), svg = path.ownerSVGElement, m = +svg.dataset.m, d = DEST[k];
    trace(path, d.p.map(function (q) { return [q[0] * m + 10, q[1] * m + 40]; }), m * .7);
    $('#from').textContent = (d.f || '受付') + 'から';
    $('#way').innerHTML = d.s.map(function (s) { return '<li><span class="ib">' + s + '</span></li>'; }).join('');
    $('#far').innerHTML = Math.round(dist(d.p)) + '<small>メートル</small>';
  }
  $$('input[name=dest]').forEach(function (i) { i.addEventListener('change', function () { goTo(i.value); }); });

  /* ---- 始める ---- */
  hours();
  setSize(String(mem.size));
  setKind(mem.kind);
  if ($('#route')) goTo('kensa');
  layout();
  showEntry(false);
  aim();
  if (main) {
    addEventListener('scroll', aim, { passive: true });
    var tm;
    var re = function () { clearTimeout(tm); tm = setTimeout(function () { hours(); var r = F ? head / (F.la + F.lf + F.lb) : 0; layout(); head = seenTo = r * (F.la + F.lf + F.lb); paint(); aim(); }, 80); };
    addEventListener('resize', re);
    if (window.ResizeObserver) { var h0 = 0; new ResizeObserver(function () { var h = main.offsetHeight; if (Math.abs(h - h0) > 2) { h0 = h; re(); } }).observe(main); }
    if (document.fonts) document.fonts.ready.then(re);
    setInterval(function () { hours(); if (head >= seenTo) { layout(); } }, 60000);
    // 近づいてから、ほかの入口の絵を読む
    new IntersectionObserver(function (e, ob) {
      if (!e[0].isIntersecting) return;
      ob.disconnect();
      $$('.eye image').forEach(function (i) { if (!i.getAttribute('href')) i.setAttribute('href', i.dataset.src); });
    }, { rootMargin: '300px' }).observe($('.eye'));
  }
})();
