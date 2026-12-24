// 美容室 ユラリト v4
(function () {
  'use strict';
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, e) { return (e || document).querySelector(s); };
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };

  // ---- 同じ場所で写真を替える。前の写真は、新しい写真が出きるまで下に残す（途中で地が透けない）
  function kaeru(box, to) {
    var now = $('img.on', box); if (now === to) return;
    $$('img', box).forEach(function (i) { i.classList.remove('in'); i.setAttribute('aria-hidden', 'true'); });
    to.loading = 'eager'; to.removeAttribute('aria-hidden');
    var go = function () {
      if (to.hasAttribute('aria-hidden')) return;                       // 待つ間に、別の写真が選ばれた
      var end = function () { if (to.hasAttribute('aria-hidden')) return; $$('img', box).forEach(function (i) { i.classList.toggle('on', i === to); i.classList.remove('in'); }); };
      if (calm.matches) return end();
      to.classList.add('in'); setTimeout(end, 200);
    };
    to.decode ? to.decode().then(go, go) : go();
  }
  addEventListener('load', function () { $$('[data-hero] img').forEach(function (i) { i.loading = 'eager'; }); });

  // ---- 入口: 横顔 → 後ろ → 正面
  var hero = $('[data-hero]'), mw = $('[data-mawasu]');
  if (hero) {
    var jun = ['mae', 'yoko', 'ushiro'], go = ['横顔を見る', '後ろを見る', '正面を見る'], at = 0, kai = 0;
    mw.addEventListener('click', function () {
      at = (at + 1) % 3; var im = $('[data-a=' + jun[at] + ']', hero); if (!im.alt) im.alt = im.dataset.alt;
      kaeru(hero, im); $('span', mw).textContent = go[at]; $('svg', mw).style.transform = 'rotate(' + 360 * ++kai + 'deg)';
    });
  }

  // ---- 選んだ内容。次のページへは、アドレスの後ろと、このタブの中の記憶で渡す
  var up = document.body.dataset.up || '';
  var STYLE = { maru: '丸みのあるショート', ago: 'あご下ボブ', naga: '前髪を長く残したボブ', none: '髪型は当日相談' };
  var MENU = { cut: ['カット', 60, 7700], ren: ['乾かす練習付き', 90, 9900, 'カット＋乾かし方練習'], color: ['カット＋カラー', 150, 17600], main: ['6週間以内のメンテナンス', 20, 2200] };
  var STAFF = { none: ['指名なし', '火水木金土日', 'その日の出勤者が担当します。'], saeki: ['佐伯', '水木金土日', '丸みのあるショートが得意です。'], toda: ['戸田', '火水金土日', 'あご下ボブが得意です。'], mizuno: ['水野', '火水木金土', '前髪を長く残したボブが得意です。'] };
  var TOKUI = { maru: 'saeki', ago: 'toda', naga: 'mizuno' };
  var KEY = 'yurarito4', st = { style: 'ago', menu: 'ren', staff: 'toda', day: '火', time: '10:00' };
  try { Object.assign(st, JSON.parse(sessionStorage.getItem(KEY) || '{}')); } catch (e) { /* 記憶が使えない設定でも動く */ }
  new URLSearchParams(location.search).forEach(function (v, k) { if (!(k in st)) return; st[k] = v; if (k === 'style' && TOKUI[v]) st.staff = TOKUI[v]; });
  var hm = function (m) { return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); };
  var mins = function (t) { var a = String(t).split(':'); return a[0] * 60 + +a[1]; };
  var times = function () { var o = [], d = MENU[st.menu][1]; for (var m = 600; m + d <= 1140; m += 30) o.push(hm(m)); return o; };
  function fix() {
    if (!STYLE[st.style]) st.style = 'none'; if (!MENU[st.menu]) st.menu = 'ren'; if (!STAFF[st.staff]) st.staff = 'none';
    var ds = STAFF[st.staff][1]; if (st.day.length !== 1 || ds.indexOf(st.day) < 0) st.day = ds[0];
    var ts = times(); if (ts.indexOf(st.time) < 0) st.time = ts[ts.length - 1];
    try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* 同上 */ }
  }
  function put(k, v) { $$('[data-o="' + k + '"]').forEach(function (e) { if (e.textContent !== v) e.textContent = v; }); }
  function opts(s, vs, val, tail) { s.innerHTML = vs.map(function (v) { return '<option value="' + v + '">' + v + (tail || '') + '</option>'; }).join(''); s.value = val; }

  // ---- 髪型 × 向き。トップは3つから選び、髪型のページは1つずつ
  var era = $$('[data-erabu]'), tan = $('[data-tantou]');
  function kami(e) {
    var s = e.dataset.erabu || (st.style === 'none' ? e.dataset.now || 'ago' : st.style), a = e.dataset.muki || 'mae'; if (!e.dataset.erabu) e.dataset.now = s;
    $$('button[data-style]', e).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.style === st.style); });
    $$('.muki button', e).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.a === a); });
    kaeru($('.hito', e), $('img[data-s=' + s + '][data-a=' + a + ']', e));
  }
  era.forEach(function (e) {
    $$('button[data-style]', e).forEach(function (b) { b.addEventListener('click', function () { st.style = b.dataset.style; st.staff = TOKUI[st.style]; draw(); }); });
    $$('.muki button', e).forEach(function (b) { b.addEventListener('click', function () { e.dataset.muki = b.dataset.a; kami(e); }); });
  });
  if (tan) $$('.mei button', tan).forEach(function (b) { b.addEventListener('click', function () { st.staff = b.dataset.staff; draw(); }); });

  // ---- 全部の場所を、いま選んでいる内容にそろえる
  var hk = $('[data-hikae]'), F = {};
  if (hk) $$('[data-f]', hk).forEach(function (e) { F[e.dataset.f] = e; e.addEventListener('change', function () { st[e.dataset.f] = e.value; if (e.dataset.f === 'style' && TOKUI[st.style]) st.staff = TOKUI[st.style]; draw(); }); });
  function draw() {
    if (hk && st.menu === 'main') st.menu = 'ren';
    fix(); var m = MENU[st.menu], yen = m[1] + '分' + m[2].toLocaleString('ja-JP') + '円';
    era.forEach(kami);
    if (tan) {
      $$('.mei button', tan).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.staff === st.staff); });
      kaeru($('.hito', tan), $('img[data-staff=' + st.staff + ']', tan)); var k = $('[data-koto]', tan); if (k.textContent !== STAFF[st.staff][2]) k.textContent = STAFF[st.staff][2];
    }
    put('style', STYLE[st.style]); put('staff', hk && st.staff !== 'none' ? '担当 ' + STAFF[st.staff][0] : STAFF[st.staff][0]);
    put('menu', m[0] + ' ' + yen); put('mname', m[3] || m[0]); put('sum', yen + '（税込）'); put('when', st.day + '曜 ' + st.time + '〜' + hm(mins(st.time) + m[1]));
    var none = st.style === 'none', src = up + 'assets/' + (none ? 'mado' : st.style + '_mae_m') + '.jpg';
    $$('[data-o=photo]').forEach(function (i) { i.classList.toggle('heya', none); if (i.getAttribute('src') !== src) i.src = src; });
    if (hk) { F.style.value = st.style; F.menu.value = st.menu; F.staff.value = st.staff; opts(F.day, STAFF[st.staff][1].split(''), st.day, '曜'); opts(F.time, times(), st.time); }
  }

  // ---- 押すと開く所
  $$('.aku[aria-controls]').forEach(function (b) {
    var box = document.getElementById(b.getAttribute('aria-controls'));
    b.addEventListener('click', function () { var o = box.hidden; box.hidden = !o; b.setAttribute('aria-expanded', o); if (box.id === 'hikae') $('[data-when]').hidden = !o; });
  });

  // ---- 予約の見本
  var bx = $('[data-form]');
  if (bx) {
    var fm = $('form', bx), kk = $('.kekka', bx);
    var paint = function () {
      draw();
      ['style', 'menu', 'staff', 'day'].forEach(function (k) { $$('input[name=' + k + ']', fm).forEach(function (r) { r.checked = r.value === st[k]; if (k === 'day') r.disabled = STAFF[st.staff][1].indexOf(r.value) < 0; }); });
      opts(fm.elements.time, times(), st.time);
      ['name', 'tel', 'memo'].forEach(function (k) { put(k, fm.elements[k].value.trim() || '記入なし'); });
    };
    var flip = function (on) { paint(); fm.hidden = on; kk.hidden = !on; bx.scrollIntoView({ block: 'start', behavior: 'instant' }); (on ? kk : $('input:checked', fm)).focus({ preventScroll: true }); };
    fm.addEventListener('change', function (e) { if (e.target.name in st) st[e.target.name] = e.target.value; paint(); });
    fm.addEventListener('submit', function (e) { e.preventDefault(); flip(true); });
    $('[data-back]', bx).addEventListener('click', function () { flip(false); });
    paint();
  } else draw();
  addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
})();
