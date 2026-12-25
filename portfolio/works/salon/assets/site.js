// 美容室 ユラリト v5
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, e) { return (e || document).querySelector(s); };
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };

  // ---- スマホのメニュー。開いている間は、後ろを動かさず、後ろを触れなくする
  var ue = $('.ue'), hi = $('.hiraku'), men = $('.men'), ura = $$('main, footer'), sp = matchMedia('(max-width: 639px)');
  function akeru(on, back) {
    if (ue.classList.contains('ake') === on) return;
    ue.classList.toggle('ake', on); hi.setAttribute('aria-expanded', on); hi.textContent = on ? '閉じる' : 'メニュー';
    document.documentElement.style.overflow = on ? 'hidden' : ''; ura.forEach(function (e) { e.inert = on; });
    if (!on && back) hi.focus();
  }
  hi.addEventListener('click', function () { akeru(hi.getAttribute('aria-expanded') !== 'true'); });
  men.addEventListener('click', function (e) { if (e.target.closest('a')) akeru(false); });
  sp.addEventListener('change', function () { akeru(false); });
  addEventListener('keydown', function (e) {
    if (!ue.classList.contains('ake')) return;
    if (e.key === 'Escape') return akeru(false, true);
    if (e.key !== 'Tab') return;
    var f = $$('a, button', ue).filter(function (x) { return x.getClientRects().length; }), a = document.activeElement;
    if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  // ---- 写真の下の縁。送った勢いで揺れ、ばねのように元の形へ戻る
  var yu = $$('.yure path');
  if (yu.length) {
    var p = 0, v = 0, last = scrollY, on = false, tm = 0;
    var kaku = function () { yu.forEach(function (e) { e.setAttribute('d', 'M0 ' + (26 + p * .5).toFixed(2) + 'C400 ' + (150 + p).toFixed(2) + ' 960 ' + (-34 - p).toFixed(2) + ' 1440 ' + (74 - p * .4).toFixed(2) + 'V122H0Z'); }); };
    var susumu = function (t) {
      var d = Math.min(32, t - tm || 16) / 1000; tm = t;
      for (var i = 0; i < 4; i++) { v += (-26 * p - 2.6 * v) * d / 4; p += v * d / 4; }
      p = Math.max(-46, Math.min(46, p));
      if (Math.abs(p) < .12 && Math.abs(v) < .4) { p = v = 0; on = false; kaku(); return; }
      kaku(); requestAnimationFrame(susumu);
    };
    var okosu = function () { if (!on && !calm.matches) { on = true; tm = performance.now(); requestAnimationFrame(susumu); } };
    addEventListener('scroll', function () { var y = scrollY, d = y - last; last = y; if (calm.matches) return; v += Math.max(-60, Math.min(60, d)) * .9; okosu(); }, { passive: true });
    if (!calm.matches) { p = 40; okosu(); }
  }

  // ---- 髪型の向き。前の写真は、新しい写真が出きるまで下に残す
  $$('[data-kata]').forEach(function (e) {
    var im = $$('.mir img', e), bt = $$('.muki button', e);
    bt.forEach(function (b) {
      b.addEventListener('click', function () {
        bt.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        var to = im.filter(function (i) { return i.dataset.a === b.dataset.a; })[0]; e.dataset.ima = b.dataset.a; to.loading = 'eager';
        var go = function () {
          if (e.dataset.ima !== to.dataset.a) return;                 // 待つ間に、別の向きが選ばれた
          im.forEach(function (i) { i.classList.remove('in2'); }); if (!to.classList.contains('on')) to.classList.add('in2');
          setTimeout(function () { if (e.dataset.ima === to.dataset.a) im.forEach(function (i) { i.classList.toggle('on', i === to); i.classList.remove('in2'); }); }, calm.matches ? 0 : 200);
        };
        to.decode ? to.decode().then(go, go) : go();
      });
    });
  });

  // ---- 予約控えの見本。どこにも送らない。前のページで選んだ内容は、アドレスの後ろで受け取る
  var bx = $('[data-form]'); if (!bx) return;
  var STYLE = { maru: '丸みのあるショート', ago: 'あご下ボブ', naga: '前髪を長く残したボブ', none: '決めずに当日相談' };
  var MENU = { cut: ['カット', 60, 7700], ren: ['カット＋乾かし方練習', 90, 9900], color: ['カット＋カラー', 150, 17600], main: ['6週間以内のメンテナンス', 20, 2200] };
  var STAFF = { none: ['指名なし', '火水木金土日'], saeki: ['佐伯', '水木金土日'], toda: ['戸田', '火水金土日'], mizuno: ['水野', '火水木金土'] };
  var TOKUI = { maru: 'saeki', ago: 'toda', naga: 'mizuno' };
  var st = { style: 'none', menu: 'cut', staff: 'none', day: '火', time: '10:00' }, fm = $('form', bx), kk = $('.kekka', bx);
  new URLSearchParams(location.search).forEach(function (x, k) { if (!(k in st)) return; st[k] = x; if (k === 'style' && TOKUI[x]) st.staff = TOKUI[x]; });
  var hm = function (m) { return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); };
  var mins = function (t) { var a = String(t).split(':'); return a[0] * 60 + +a[1]; };
  function put(k, x) { $$('[data-o="' + k + '"]', bx).forEach(function (e) { e.textContent = x; }); }
  function paint() {
    if (!STYLE[st.style]) st.style = 'none'; if (!MENU[st.menu]) st.menu = 'cut'; if (!STAFF[st.staff]) st.staff = 'none';
    var ds = STAFF[st.staff][1], m = MENU[st.menu], ts = []; if (st.day.length !== 1 || ds.indexOf(st.day) < 0) st.day = ds[0];
    for (var t = 600; t + m[1] <= 1140; t += 30) ts.push(hm(t)); if (ts.indexOf(st.time) < 0) st.time = ts[ts.length - 1];
    ['style', 'menu', 'staff', 'day'].forEach(function (k) { $$('input[name=' + k + ']', fm).forEach(function (r) { r.checked = r.value === st[k]; if (k === 'day') r.disabled = ds.indexOf(r.value) < 0; }); });
    var s = fm.elements.time; s.innerHTML = ts.map(function (x) { return '<option>' + x + '</option>'; }).join(''); s.value = st.time;
    put('style', STYLE[st.style]); put('menu', m[0]); put('sum', m[1] + '分　' + m[2].toLocaleString('ja-JP') + '円（税込）'); put('staff', STAFF[st.staff][0]); put('when', st.day + '曜　' + st.time + '〜' + hm(mins(st.time) + m[1]));
    ['name', 'tel', 'memo'].forEach(function (k) { put(k, fm.elements[k].value.trim() || '記入なし'); });
    var i = $('[data-o=photo]', bx), none = st.style === 'none'; i.classList.toggle('heya', none); i.src = '../assets/' + (none ? 'mado' : st.style + '_mae_m') + '.jpg';
  }
  function flip(on) { paint(); fm.hidden = on; kk.hidden = !on; bx.scrollIntoView({ block: 'start', behavior: 'instant' }); (on ? kk : $('input:checked', fm)).focus({ preventScroll: true }); }
  fm.addEventListener('change', function (e) { if (e.target.name in st) st[e.target.name] = e.target.value; paint(); });
  fm.addEventListener('submit', function (e) { e.preventDefault(); flip(true); });
  $('[data-back]', bx).addEventListener('click', function () { flip(false); });
  paint();
})();
