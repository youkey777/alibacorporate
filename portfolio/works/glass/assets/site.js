/* 影坂硝子 — 画面の操作 */
(function () {
  'use strict';
  var D = document, H = D.documentElement, W = window.KAGE_WORKS, ORDER = window.KAGE_ORDER, COL = window.KAGE_COLORS;
  function $(s, r) { return (r || D).querySelector(s); } function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  var mem = { get: function (k) { try { return sessionStorage.getItem('kage-' + k); } catch (e) { return null; } }, set: function (k, v) { try { sessionStorage.setItem('kage-' + k, v); } catch (e) { } } };
  var yen = function (n) { return n.toLocaleString('ja-JP'); }, root = H.dataset.root || '';
  var calmQ = matchMedia('(prefers-reduced-motion: reduce)'), calm = calmQ.matches; if (calm) H.classList.add('calm');
  var small = function () { return innerWidth <= 900; };
  var params = new URLSearchParams(location.search);

  /* 選んだ時刻の光で、紙の色も少し変える */
  function hex(a) { return 'rgb(' + a.map(function (v) { return Math.round(255 * Math.pow(Math.min(1, v), 1 / 2.2)); }).join(',') + ')'; }
  function tint(h) {
    var l = window.KageGlass ? KageGlass.lightAt(h) : null; if (!l) return; var s = l.sun, a = l.amb, day = h < 17.6, m = [0, 1, 2].map(function (i) { return a[i] * 1 + s[i] * .62; }), mx = Math.max.apply(0, m), k = .885 / mx; 
    H.style.setProperty('--paper', hex(m.map(function (v) { return .55 * v * k + .45 * .885; }))); H.style.setProperty('--paper2', hex(m.map(function (v) { return v * k * .88; })));
    var sm = Math.max.apply(0, s); H.style.setProperty('--sun', hex(s.map(function (v) { return v / sm; })));
  }
  function clock(h) { var m = Math.round(h * 60 / 10) * 10; return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); }
  function word(h) { return h < 6.8 ? '夜明け' : h < 10.5 ? '朝の光' : h < 14.5 ? '昼の光' : h < 17.6 ? '夕方の光' : h < 18.6 ? '日暮れ' : '夜の灯り'; }

  /* ---------- 舞台（立体は1つを使い回す） ---------- */
  var K = null, dead = false, live = null, motion = mem.get('motion') !== 'off' && !calm, stages = [];
  $$('[data-stage]').forEach(function (el) { stages.push({ el: el, host: $('.stage__gl', el), name: el.dataset.stage, vis: 0, s: { work: el.dataset.work || 'yunagi', hour: +(el.dataset.hour || 8.4), rot: +(el.dataset.rot || 0), pitch: +(el.dataset.pitch || 28), rim: 0, belly: 0, tall: 0, color: null, n: null, tw: 0, dep: 1 } }); });
  function by(n) { return stages.filter(function (s) { return s.name === n; })[0]; }
  function place(s) { // 画面の形に合わせた、器の置き場所
    var st = K.st, h = s.s.hour, m = small(), eve = Math.max(0, Math.min(1, (h - 13) / 2.5)) * (h < 18.2 ? 1 : 0);
    if (s.name === 'hero') { st.sxT = m ? .04 - .08 * eve : .345 - .055 * eve; st.syT = m ? (s.host.clientHeight<760 ? -.075 : -.12) : .03; st.zoomT = m ? Math.max(s.host.clientHeight<760 ? 2.34 : 2.01,0.82*s.host.clientHeight/s.host.clientWidth) : 1.32; st.sxT += (s.s.dx || 0) + (!m && ['minawa','hanakage'].includes(s.s.work) ? .065 : 0); st.syT += s.s.dy || 0; }
    else if (s.name === 'work') { st.sxT = m ? .12 - .24 * eve : .3 - .16 * eve; st.syT = m ? 0 : .04; st.zoomT = m ? 1.70 : 1.3; }
    else if (s.name === 'make') { st.sxT = m ? .14 : -.3; st.syT = m ? .02 : .08; st.zoomT = m ? 1.5 : 1.34; }
    else if (s.name === 'making') { st.sxT = m ? .04 : .3; st.syT = m ? .06 : .06; st.zoomT = m ? 1.72 : 1.28; }
  }
  function colorOf(k) { return k ? [COL[k][1], COL[k][2]] : null; }
  function apply(s, inst) {
    var st = K.st, q = s.s; st.motion = motion && !(s.name === 'making' && calm); st.drift = motion ? 1 : 0; st.mixL = null; st.ghost = st.ghostT = 1;
    if (s.name === 'making') { st.rimT = st.bellyT = st.tallT = st.twT = 0; st.depT = 1; st.n = null; st.tint = null; making(); }
    else { K.setWork(q.work, inst); st.rimT = q.rim; st.bellyT = q.belly; st.tallT = q.tall; st.twT = q.tw; st.depT = q.dep; st.n = q.n; st.tint = colorOf(q.color); st.hourT = q.hour; st.pitchT = q.pitch; }
    if (inst) { place(s); ['rim', 'belly', 'tall', 'tw', 'dep', 'hour', 'pitch', 'sx', 'sy', 'zoom'].forEach(function (k) { st[k] = st[k + 'T']; }); st.rot = q.rot; st.rotV = 0; K.wipe(); }
  }
  function enter(s) {
    if (live === s) return; if (live) { live.s.rot = K.st.rot; live.el.classList.remove('is-live', 'is-ink'); }
    live = s; if (!s) { K.show(false); return; }
    s.host.insertBefore(K.canvas, s.host.firstChild); apply(s, true); K.show(true); K.size(s.host.clientWidth, s.host.clientHeight); ink(s); if (!K.isRunning()) K.start(); K.kick();
    var n = 0; K.onframe(function () { if (++n === 2) { s.el.classList.add('is-live'); if (s.inkOn) s.el.classList.add('is-ink'); } pulls(s); });
    motionUI(); if (s.name === 'hero' && !glided && motion && scrollY < 40) glide(s);
  }
  /* 文字を横切らずに、朝の光を器に通す。ドラッグした時だけ文字も屈折する。 */
  var glided = false;
  function glide(s){
    glided=true;
    const state=K.st, end=s.s.hour, dial=$('.day input',s.el), initial=end>7 && end<10 ? 6.04 : end;
    let start=0, last=0;
    s.gl=true;
    function time(h){
      state.hour=state.hourT=h;dial.value=h;
      $('.day output',s.el).textContent=clock(h);
      $('.day__word',s.el).textContent=word(h);
      dial.setAttribute('aria-valuetext',clock(h)+' '+word(h));tint(h);
    }
    function stop(){s.gl=false; s.el.removeEventListener('pointerdown',stop,true); s.el.removeEventListener('keydown',stop,true);if(K&&s===live){time(end);K.kick()}}
    s.el.addEventListener('pointerdown',stop,true);s.el.addEventListener('keydown',stop,true);
    time(initial);state.rot-=1.6;
    function step(now){
      if(!s.gl)return;
      if(!motion||live!==s||!K)return stop();
      if(!start&&s.el.classList.contains('is-live'))start=now;
      const t=start?Math.min(1,(now-start)/3600):0;
      const f=t*t*(3-2*t);
      state.rot+=(f-last)*1.6;last=f;time(initial+(end-initial)*f);K.kick();
      if(t<1)requestAnimationFrame(step);else stop();
    }
    requestAnimationFrame(step);
  }
  /* 大きな文字を机に写す。器を通すと文字も曲がって見える */
  function ink(s) {
    var h = $('h1', s.el); s.inkOn = false; if (!h || (s.name === 'work' && matchMedia('(max-width:900px)').matches) || !s.el.hasAttribute('data-ink')) { K.text(null); return; }
    var b = s.host.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1, 2600 / b.width), cv = D.createElement('canvas'); cv.width = Math.round(b.width * d); cv.height = Math.round(b.height * d); var c = cv.getContext('2d'), cs = getComputedStyle(h);
    c.fillStyle = '#000'; c.fillRect(0, 0, cv.width, cv.height); c.scale(d, d); c.fillStyle = '#fff'; c.font = cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; if ('fontKerning' in c) c.fontKerning = 'none'; c.textBaseline = 'alphabetic';
    var m = c.measureText('影'), A = m.fontBoundingBoxAscent, De = m.fontBoundingBoxDescent, r = D.createRange(), w = D.createTreeWalker(h, NodeFilter.SHOW_TEXT), n; if (!A) { K.text(null); return; }
    while (n = w.nextNode()) for (var i = 0; i < n.data.length; i++) { if (!n.data[i].trim()) continue; r.setStart(n, i); r.setEnd(n, i + 1); var q = r.getBoundingClientRect(); c.fillText(n.data[i], q.left - b.left, q.top - b.top + (q.height - A - De) / 2 + A); }
    K.text(cv); s.inkOn = true;
  }
  function pulls(s) {
    var i = K.info, p, sh = i.shape; if (!sh) return; var w = s.host.clientWidth, h = s.host.clientHeight; if (s.name !== 'hero' && s.name !== 'make') return;
    var R = function (t) { var v = sh.P[6]; for (var k = 5; k >= 0; k--)v = v * t + sh.P[k]; return Math.sqrt(Math.max(.01, v)); };
    p = K.project([R(1), sh.H, 0]); var a = $('.pull--rim', s.el); if (a) a.style.transform = 'translate(' + clamp(p[0] * w,24,w-24).toFixed(1) + 'px,' + (p[1] * h).toFixed(1) + 'px)';
    p = K.project([0, 0, sh.R0]); a = $('.pull--slide', s.el); if (a) a.style.transform = 'translate(' + clamp(p[0] * w,24,w-24).toFixed(1) + 'px,' + (p[1] * h + (small() ? -6 : 16)).toFixed(1) + 'px)';
    p = K.project([-R(.42), sh.H * .42, 0]); a = $('.pull--belly', s.el); if (a) a.style.transform = 'translate(' + clamp(p[0] * w,24,w-24).toFixed(1) + 'px,' + (p[1] * h).toFixed(1) + 'px)';
  }
  function pickStage() {
    if (!K || dead) return; var best = null; stages.forEach(function (s) { if (s.vis > .02 && (!best || s.vis > best.vis + (live === best ? .15 : live === s ? -.15 : 0))) best = s; }); if (D.hidden) best = null; if (!best) { if (live) K.show(false); return; } if (best === live) { K.show(true); return; } enter(best);
  }
  function boot() {
    if (!stages.length || !window.KageGlass) return; var c = D.createElement('canvas'); c.setAttribute('aria-hidden', 'true');
    try { K = params.has('still') ? null : KageGlass.create(c, { onlost: fail, force: params.has('force') }); } catch (e) { K = null; } if (!K) return fail();
    (function wait() { if (!K.ready()) return setTimeout(wait, 40); if (!K.check()) return fail(); window.kage = K; pickStage(); })();
  }
  /* 立体が使えない機械では、時刻と作品に合う止め絵に替える */
  function stillPic(s) { var h = s.s.hour, t = h < 10.5 ? 'asa' : h < 14.5 ? 'hiru' : h < 18.2 ? 'yu' : 'yoru', so = $('.poster source', s.el), n = root + 'img/' + s.s.work; if (so) so.srcset = n + '-' + t + '.jpg'; $('.poster img', s.el).src = n + '-w-' + t + '.jpg'; }
  function fail() { dead = true; if (live) { live.el.classList.remove('is-live', 'is-ink'); live = null; } K = null; H.classList.add('no-gl'); stages.forEach(function(s){s.host.removeAttribute('tabindex');s.host.removeAttribute('aria-label');s.host.removeAttribute('role');if(s.name==='work')stillPic(s)}); }

  if ('IntersectionObserver' in window) { var io = new IntersectionObserver(function (es) { es.forEach(function (e) { stages.forEach(function (s) { if (s.host === e.target) s.vis = e.isIntersecting ? e.intersectionRect.height / Math.max(1, Math.min(innerHeight, e.boundingClientRect.height)) : 0; }); }); pickStage(); }, { threshold: [0, .03, .1, .2, .35, .5, .65, .8, .95] }); stages.forEach(function (s) { io.observe(s.host); }); }
  D.addEventListener('visibilitychange', pickStage);
  var rz; addEventListener('resize', function () { if (!K || !live) return; K.size(live.host.clientWidth, live.host.clientHeight); place(live); clearTimeout(rz); rz = setTimeout(function () { if (live) { ink(live); K.kick(); } }, 120); });

  /* 回す */
  stages.forEach(function (s) {
    var id = null, x = 0, y = 0, t = 0; s.host.tabIndex = 0; s.host.setAttribute('role', 'group'); s.host.setAttribute('aria-label', 'ガラスの器。左右の矢印キーで回転、上下で見る高さを変えられます');
    s.host.addEventListener('pointerdown', function (e) { if (!K || live !== s || e.button) return; id = e.pointerId; x = e.clientX; y = e.clientY; t = performance.now(); K.st.held = true; K.st.rotV = 0; s.host.setPointerCapture(id); s.host.classList.add('is-held'); });
    s.host.addEventListener('pointermove', function (e) { if (e.pointerId !== id || !K) return; var dx = e.clientX - x, dy = e.clientY - y, n = performance.now(), dt = Math.max(8, n - t) / 1000; x = e.clientX; y = e.clientY; t = n; var k = 3.4 / Math.min(700, s.host.clientWidth); K.st.rot -= dx * k; K.st.rotV = K.st.rotV * .5 - dx * k / dt * .5; if (e.pointerType === 'mouse') { s.s.pitch = Math.max(9, Math.min(74, s.s.pitch + dy * .16)); K.st.pitchT = s.s.pitch; } K.kick(); });
    function up(e) { if (e.pointerId !== id || !K) return; id = null; K.st.held = false; if (performance.now() - t > 90 || calm) K.st.rotV = 0; K.st.rotV = Math.max(-5, Math.min(5, K.st.rotV)); s.host.classList.remove('is-held'); K.kick(); }
    s.host.addEventListener('pointerup', up); s.host.addEventListener('pointercancel', up);
    s.host.addEventListener('keydown', function (e) { if (!K || live !== s) return; var k = e.key; if (k === 'ArrowLeft' || k === 'ArrowRight') K.st.rot += k === 'ArrowLeft' ? .14 : -.14; else if (k === 'ArrowUp' || k === 'ArrowDown') { s.s.pitch = Math.max(9, Math.min(74, s.s.pitch + (k === 'ArrowUp' ? 5 : -5))); K.st.pitchT = s.s.pitch; } else return; e.preventDefault(); K.wipe(); K.kick(); });
  });

  /* つまんで形を変える */
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  $$('.pull:not(.pull--slide)').forEach(function (b) {
    var s = stages.filter(function (s) { return s.el.contains(b); })[0], rim = b.classList.contains('pull--rim'), id = null, x, y, o;
    function lim() { return K.info.shape ? Math.max(.12, (W[s.s.work].ball || Math.max.apply(0, W[s.s.work].R.map(function (r) { return r[1]; }))) * .5) : .3; }
    function set(r, t) { var m = lim(); if (rim) { s.s.rim = clamp(r, -m * .55, m); s.s.tall = clamp(t, -.22, .28); } else s.s.belly = clamp(r, -m * .6, m); K.st.rimT = s.s.rim; K.st.tallT = s.s.tall; K.st.bellyT = s.s.belly; shaped(s); K.kick(); }
    b.addEventListener('pointerdown', function (e) { if (!K) return; id = e.pointerId; x = e.clientX; y = e.clientY; o = { r: rim ? s.s.rim : s.s.belly, t: s.s.tall }; K.st.held = true; b.setPointerCapture(id); e.preventDefault(); });
    b.addEventListener('pointermove', function (e) { if (e.pointerId !== id) return; var u = K.info.shape.view * K.st.zoom / s.host.clientHeight; set(o.r + (e.clientX - x) * u * (rim ? 1 : -1), o.t - (e.clientY - y) * u / W[s.s.work].H); });
    ['pointerup', 'pointercancel'].forEach(function (n) { b.addEventListener(n, function (e) { if (e.pointerId === id) { id = null; if (K) { K.st.held = false; K.kick(); } } }); });
    b.addEventListener('keydown', function (e) { if (!K) return; var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (!d) return; e.preventDefault(); set((rim ? s.s.rim : s.s.belly) + d[0] * .03 * (rim ? 1 : -1), s.s.tall + d[1] * .03); });
  });
  $$('.pull--slide').forEach(function (b) { // 器を机の上で滑らせる
    var s = by('hero'), id = null, x, y, o;
    function set(dx, dy) { s.gl = false; var m = small(); s.s.dx = clamp(dx, m ? -.8 : -1.1, m ? .5 : .55); s.s.dy = clamp(dy, m ? -.1 : -.3, m ? .85 : .35); if (K && live === s) { place(s); K.kick(); } }
    b.addEventListener('pointerdown', function (e) { if (!K) return; id = e.pointerId; x = e.clientX; y = e.clientY; s.gl = false; o = [s.s.dx || 0, s.s.dy || 0]; b.setPointerCapture(id); e.preventDefault(); });
    b.addEventListener('pointermove', function (e) { if (e.pointerId === id) set(o[0] + (e.clientX - x) * 2 / s.host.clientWidth, o[1] - (e.clientY - y) * 2 / s.host.clientHeight); });
    ['pointerup', 'pointercancel'].forEach(function (n) { b.addEventListener(n, function () { id = null; }); });
    b.addEventListener('keydown', function (e) { var d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] }[e.key]; if (d) { e.preventDefault(); set((s.s.dx || 0) + d[0] * .06, (s.s.dy || 0) + d[1] * .06); } });
  });
  function shapeQuery(q) { var o = new URLSearchParams(); o.set('work', q.work); if (q.color) o.set('color', q.color); if (Math.abs(q.rim) + Math.abs(q.belly) + Math.abs(q.tall) + Math.abs(q.tw) > .01 || q.n || q.dep !== 1) { o.set('own', '1');['rim', 'belly', 'tall', 'tw', 'dep'].forEach(function (k) { o.set(k, q[k].toFixed(3)); }); if (q.n) o.set('n', q.n); } return '?' + o; }
  function shaped(s) { var b = $('.shaped', s.el), q = s.s, on = Math.abs(q.rim) + Math.abs(q.belly) + Math.abs(q.tall) > .012; if (b) { b.classList.toggle('is-on', on); $('a', b).href = root + 'order/index.html' + shapeQuery(q); } if (s.name === 'make') est(); }
  $$('[data-reset]').forEach(function (b) { b.addEventListener('click', function () { var s = stages.filter(function (s) { return s.el.contains(b); })[0]; s.s.rim = s.s.belly = s.s.tall = 0; if (K) { K.st.rimT = K.st.bellyT = K.st.tallT = 0; K.kick(); } shaped(s); }); });

  /* 時刻 */
  $$('.day').forEach(function (d) {
    var s = stages.filter(function (s) { return s.el.contains(d); })[0], i = $('input', d), o = $('output', d), w = $('.day__word', d), saved = +mem.get('hour');
    function set(h, quiet) { s.s.hour = h; i.value = h; o.textContent = clock(h); w.textContent = word(h); i.setAttribute('aria-valuetext', clock(h) + ' ' + word(h)); tint(h); mem.set('hour', h); if (K && live === s) { K.st.hourT = h; place(s); K.kick(); } if (dead) stillPic(s); }
    i.addEventListener('input', function () { set(+i.value); }); $$('.day__marks button', d).forEach(function (b) { b.style.left = (b.dataset.h - 6) / 15 * 100 + '%'; b.addEventListener('click', function () { set(+b.dataset.h); }); });
    set(s.name === 'hero' && saved >= 6 && saved <= 21 ? saved : s.s.hour);
  });
  if (!$('.day')) { var hh = +mem.get('hour'); if (hh >= 6 && hh < 17.6) tint(hh); }

  /* 冒頭の作品えらび */
  $$('.names').forEach(function (u) {
    var s = stages.filter(function (s) { return s.el.contains(u); })[0], now = $('.now', s.el);
    $$('button', u).forEach(function (b) { b.addEventListener('click', function () { var k = b.dataset.work, w = W[k]; $$('button', u).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); s.s.work = k; s.s.rim = s.s.belly = s.s.tall = 0; s.gl = false; s.s.dx = s.s.dy = 0; if (K && live === s) place(s); shaped(s); $('b', now).textContent = w.name; $('.now__k', now).textContent = w.kind; $('.now__p', now).textContent = yen(w.price) + '円'; $('a', now).href = root + 'works/' + k + '/index.html'; if (K && live === s) { K.setWork(k, calm); K.kick(); } if (dead) stillPic(s); }); });
  });

  /* 動きを止める */
  function motionUI() { $$('.motion').forEach(function (b) { b.setAttribute('aria-pressed', !motion); $('span', b).textContent = motion ? '動きを止める' : '動かす'; }); }
  $$('.motion').forEach(function (b) { b.addEventListener('click', function () { motion = !motion; mem.set('motion', motion ? 'on' : 'off'); if (K) { K.st.motion = motion; K.st.drift = motion ? 1 : 0; K.st.rotV = 0; K.kick(); } motionUI(); }); }); motionUI();

  /* 溶けた玉から器へ（スクロールの位置そのままに動く） */
  var mk = $('.making'), last = -1;
  function making() {
    if (!mk) return; var r = mk.getBoundingClientRect(), p = clamp(-r.top / Math.max(1, r.height - innerHeight), 0, 1), x = p * 3.5, i = Math.min(2, Math.floor(x)), t = Math.min(1, x - i); if (i === 2 && x >= 3) t = 1;
    $$('li', mk).forEach(function (l, n) { var q = clamp(x - n, 0, 1); if (n === 3) q = clamp((x - 3) / .5, 0, 1); l.style.setProperty('--p', q); l.classList.toggle('is-on', n === Math.min(3, Math.floor(x + .0001))); });
    if (K && live && live.name === 'making' && Math.abs(x - last) > 1e-4) { t = t < .12 ? 0 : t > .92 ? 1 : (t - .12) / .8; K.setMix(KAGE_MAKING[i], KAGE_MAKING[i + 1], t); K.st.mixL = [20.4, 8.4, clamp((x - 1.7) / 1.2, 0, 1)]; K.st.pitchT = 24; last = x; }
  }
  if (mk) { addEventListener('scroll', making, { passive: true }); making(); var _e = enter; enter = function (s) { last = -1; _e(s); }; }

  /* 影の見本帳 */
  $$('.book__sw button').forEach(function (b) { b.addEventListener('click', function () { $('.book').classList.toggle('is-glass', b.dataset.v === 'glass'); $$('.book__sw button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }); });

  /* 形から頼む */
  function ownPrice(w, q) { return Math.round(w.price * 1.25 * (1 + Math.max(0, q.tall) * .9 + Math.max(0, q.rim + q.belly) * .35 + (q.n > 14 && w.fl[0] <= 14 ? .1 : 0)) / 100) * 100; }
  var mkS = by('make');
  function est() { if (!mkS) return; var q = mkS.s, w = W[q.work], p = ownPrice(w, q); $('.est b').textContent = yen(p); $('.est .wk').textContent = w.weeks + 2; $('#own-go').href = root + 'order/index.html' + shapeQuery(q); }
  if (mkS) {
    $$('.make input').forEach(function (i) { i.addEventListener('input', function () { var q = mkS.s, v = +i.value; if (i.name === 'mk-color') q.color = i.value; else if (i.name === 'n') q.n = v; else q[i.name] = v; if (K && live === mkS) { var st = K.st; st.n = q.n; st.twT = q.tw; st.depT = q.dep; st.tint = colorOf(q.color); if (i.name === 'n' || i.name === 'mk-color') K.wipe(); K.kick(); } est(); }); }); est();
  }
  /* 作品ページの色 */
  $$('input[name=color][data-live]').forEach(function (i) { i.addEventListener('change', function () { var s = by('work'); s.s.color = i.value; var a = $('#buy'); if (a) a.href = root + 'order/index.html?work=' + s.s.work + '&color=' + i.value; if (K && live === s) { K.st.tint = colorOf(i.value); K.wipe(); K.kick(); } }); });

  /* 作品一覧のしぼりこみ */
  $$('.pick button').forEach(function (b) { b.addEventListener('click', function () { $$('.pick button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); $$('.list li').forEach(function (l) { l.hidden = b.dataset.f !== 'all' && l.dataset.light.indexOf(b.dataset.f) < 0; }); }); });

  /* ---------- 注文の相談 ---------- */
  var of = $('#order');
  if (of) {
    var own = params.get('own') === '1', val = function (n) { var e = of.querySelector('[name=' + n + ']:checked') || of.elements[n]; return e ? e.value : ''; };
    var pre = function (n, v) { var e = v && of.querySelector('[name=' + n + '][value="' + v.replace(/[^\w-]/g, '') + '"]'); if (e) e.checked = true; }; pre('work', params.get('work'));
    var ownT = ''; if (own) { var g = function (k) { var v = parseFloat(params.get(k)); return isFinite(v) ? v : 0; }, a = []; var mm = function (v) { return Math.round(Math.abs(v) * 200) + 'mm'; }; if (Math.abs(g('rim')) > .01) a.push('口を' + mm(g('rim')) + (g('rim') > 0 ? '広げる' : 'すぼめる')); if (Math.abs(g('belly')) > .01) a.push('胴を' + mm(g('belly')) + (g('belly') > 0 ? 'ふくらませる' : 'しぼる')); if (Math.abs(g('tall')) > .01) a.push('背を' + Math.round(Math.abs(g('tall')) * 100) + '%' + (g('tall') > 0 ? '高く' : '低く')); if (params.get('n')) a.push('ひだを' + (parseInt(params.get('n'), 10) || 10) + '本に'); if (Math.abs(g('tw')) > .05) a.push('ねじりを' + (g('tw') > 0 ? '強く' : '逆向きに')); ownT = a.join('、') || '元の形のまま'; $('#own').hidden = false; $('#own-t').textContent = ownT; }
    var colors = function () { var w = W[val('work')], keep = val('color') || params.get('color'), box = $('#colors'); if (own && COL[params.get('color')] && w.colors.indexOf(params.get('color')) < 0) w = { colors: [params.get('color')].concat(w.colors) }; box.innerHTML = ''; w.colors.forEach(function (c, i) { var l = D.createElement('label'); l.innerHTML = '<input type="radio" name="color" value="' + c + '"' + (c === keep || (i === 0 && w.colors.indexOf(keep) < 0) ? ' checked' : '') + '><i style="--c:' + COL[c][3] + '"></i>' + COL[c][0]; box.appendChild(l); }); };
    var calc = function () {
      var k = val('work'), w = W[k], n = clamp(parseInt(of.elements.qty.value, 10) || 1, 1, 20), unit = own ? ownPrice(w, { rim: g('rim'), belly: g('belly'), tall: clamp(g('tall'), -.3, .3), n: g('n') }) : w.price, box = val('box') === 'kiri' ? 3300 * n : 0, sub = unit * n + box, area = val('area'), ship = area === 'shop' ? 0 : sub >= 33000 ? 0 : area === 'far' ? 1900 : 1100, std = val('color') === w.colors[0], inStock = !own && std && w.stock >= n, weeks = own ? w.weeks + 2 : w.weeks;
      var d = new Date(); d.setDate(d.getDate() + (inStock ? 3 : weeks * 7)); while (d.getDay() === 2 || d.getDay() === 3 || (d.getMonth() === 11 && d.getDate() > 28) || (d.getMonth() === 0 && d.getDate() < 5)) d.setDate(d.getDate() + 1); // 休みの日は次の営業日へ
 $('#s-img').src = root + 'img/' + k + '-main.jpg'; $('#s-img').alt = w.name; $('#s-name').textContent = w.name + '（' + w.kind + '・' + COL[val('color')][0] + '）'; $('#s-unit').textContent = yen(unit) + '円 × ' + n; $('#s-box').textContent = box ? yen(box) + '円' : '0円'; $('#s-ship').textContent = ship ? yen(ship) + '円' : '0円'; $('#s-tot').textContent = yen(sub + ship);
      $('#s-day').textContent = (inStock ? '工房に在庫があります。' : own ? '形を起こすところから作ります。' : 'ご注文を受けてから作ります。') + 'いまのお申し込みで ' + (d.getMonth() + 1) + '月' + d.getDate() + '日ごろの' + (area === 'shop' ? 'お渡し' : '発送') + 'です。'; return { w: w, n: n, tot: sub + ship };
    };
    colors(); calc(); of.addEventListener('input', function (e) { if (e.target.name === 'work') colors(); calc(); $('#o-done').classList.remove('is-on'); }); of.addEventListener('change', calc);
    of.addEventListener('submit', function (e) { e.preventDefault(); var er = $('#o-err'), nm = of.elements.name.value.trim(), ml = of.elements.mail.value.trim(); er.textContent = !nm ? 'お名前を入れてください。' : !/^\S+@\S+\.\S+$/.test(ml) ? '返事を受け取れるメールアドレスを入れてください。' : ''; if (er.textContent) { (nm ? of.elements.mail : of.elements.name).focus(); return; } var r = calc(), b = $('#o-done'); $('#o-t').textContent = nm + ' 様、' + r.w.name + ' ' + r.n + '点、合計 ' + yen(r.tot) + '円の内容で承りました。'; b.classList.add('is-on'); b.focus(); });
  }

  /* ---------- 来店予約 ---------- */
  var vf = $('#visit');
  if (vf) {
    var cal = $('#cal'), day = null, t0 = new Date(); t0.setHours(0, 0, 0, 0); var wd = '日月火水木金土', slots = $('#slots'), off = 0;
    var S = { see: ['10:00', '11:30', '13:00', '14:30', '16:00'], light: ['9:00', '12:00', '15:30', '17:30'], blow: ['10:30', '14:00'] }, note = { '9:00': '朝の光', '12:00': '昼の光', '15:30': '夕方の光', '17:30': '灯りだけ' };
    var purpose = function () { return vf.querySelector('[name=for]:checked').value; };
    var draw = function () {
      var m = new Date(t0.getFullYear(), t0.getMonth() + off, 1), y = m.getFullYear(), mo = m.getMonth(), end = new Date(y, mo + 1, 0).getDate(), lim = new Date(t0); lim.setDate(lim.getDate() + 60); var h = '<table><caption class="vh">' + y + '年' + (mo + 1) + '月</caption><thead><tr>' + wd.split('').map(function (w) { return '<th scope="col">' + w + '</th>'; }).join('') + '</tr></thead><tbody><tr>', c = m.getDay(); for (var i = 0; i < c; i++)h += '<td></td>';
      for (var d = 1; d <= end; d++) { var x = new Date(y, mo, d), g = x.getDay(), ng = x <= t0 || x > lim || g === 2 || g === 3 || (mo === 0 && d < 5) || (mo === 11 && d > 28), id = y + '-' + (mo + 1) + '-' + d; h += '<td><button type="button" data-d="' + id + '"' + (ng ? ' disabled' : '') + ' aria-pressed="' + (day === id) + '" aria-label="' + (mo + 1) + '月' + d + '日 ' + wd[g] + '曜日">' + d + '</button></td>'; if ((c + d) % 7 === 0 && d < end) h += '</tr><tr>'; }
      cal.innerHTML = h + '</tr></tbody></table>'; $('#cal-m').textContent = y + '年' + (mo + 1) + '月'; $('#cal-p').disabled = off === 0; $('#cal-n').disabled = off >= 2;
    };
    var times = function () { var k = vf.querySelector('[name=time]:checked'), o = k && k.value; slots.innerHTML = S[purpose()].map(function (t) { return '<label><input type="radio" name="time" value="' + t + '"' + (t === o ? ' checked' : '') + '><span class="num">' + t + (purpose() === 'light' ? '<small>' + note[t] + '</small>' : '') + '</span></label>'; }).join(''); sum(); };
    var sum = function () { var d = day && day.split('-'), t = vf.querySelector('[name=time]:checked'), n = vf.elements.people.value; $('#v-day').textContent = d ? d[1] + '月' + d[2] + '日（' + wd[new Date(d[0], d[1] - 1, d[2]).getDay()] + '）' : 'まだ選んでいません'; $('#v-time').textContent = t ? t.value + 'から' : 'まだ選んでいません'; $('#v-for').textContent = { see: '作品を見る', light: '光の部屋で選ぶ', blow: '吹きガラスを体験する' }[purpose()]; $('#v-n').textContent = n + '人'; $('#v-cost').textContent = purpose() === 'blow' ? yen(4400 * n) + '円' : '無料'; $('#v-len').textContent = { see: '30分ほど', light: '60分', blow: '90分' }[purpose()]; };
    var f = params.get('for'); if (f && S[f]) vf.querySelector('[name=for][value=' + f + ']').checked = true;
    if (new Date(t0.getFullYear(), t0.getMonth() + 1, 0).getDate() - t0.getDate() < 3) off = 1; draw(); times(); $('#cal-p').addEventListener('click', function () { off--; draw(); }); $('#cal-n').addEventListener('click', function () { off++; draw(); });
    cal.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || b.disabled) return; day = b.dataset.d; $$('button', cal).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); sum(); });
    vf.addEventListener('change', function (e) { if (e.target.name === 'for') times(); else sum(); $('#v-done').classList.remove('is-on'); });
    vf.addEventListener('submit', function (e) { e.preventDefault(); var t = vf.querySelector('[name=time]:checked'), nm = vf.elements.name.value.trim(), er = $('#v-err'); er.textContent = !day ? '日にちを選んでください。' : !t ? '時間を選んでください。' : !nm ? 'お名前を入れてください。' : ''; if (er.textContent) { er.scrollIntoView({ block: 'center' }); return; } $('#v-t').textContent = nm + ' 様、' + $('#v-day').textContent + ' ' + t.value + 'から、' + $('#v-for').textContent + '。お待ちしています。'; $('#v-done').classList.add('is-on'); $('#v-done').focus(); });
  }
  boot();
})();
