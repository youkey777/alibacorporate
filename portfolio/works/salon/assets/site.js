// 美容室 ユラリト
(function () {
  'use strict';
  var root = document.body.dataset.root || '';
  var calm = matchMedia('(prefers-reduced-motion: reduce)');
  var $ = function (s, e) { return (e || document).querySelector(s); };
  var $$ = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var STYLE = { maru: '丸みのあるショート', ago: 'あご下ボブ', naga: '前髪を長く残したボブ', none: '当日相談' };
  var MENU = { cut: ['カット', 60, 7700], ren: ['カット＋乾かし方練習', 90, 9900], color: ['カット＋カラー', 150, 17600], main: ['前回から6週間以内のメンテナンス', 20, 2200] };
  var STAFF = { none: ['指名なし', '火水木金土日'], saeki: ['佐伯', '水木金土日'], toda: ['戸田', '火水金土日'], mizuno: ['水野', '火水木金土'] };

  // ---- 選んだ内容。アドレスの後ろと、このタブの中の記憶で次のページへ渡す
  var KEY = 'yurarito';
  var st = { style: 'none', menu: 'ren', staff: 'none', day: '火', time: '10:00' };
  try { Object.assign(st, JSON.parse(sessionStorage.getItem(KEY) || '{}')); } catch (e) { /* 記憶が使えない設定でも動く */ }
  new URLSearchParams(location.search).forEach(function (v, k) { if (k in st) st[k] = v; });
  function fmt(m) { return Math.floor(m / 60) + ':' + ('0' + m % 60).slice(-2); }
  function mins(t) { var a = String(t).split(':'); return a[0] * 60 + +a[1]; }
  function times() { var o = [], d = MENU[st.menu][1]; for (var m = 600; m + d <= 1140; m += 30) o.push(fmt(m)); return o; }
  function fix() {
    if (!STYLE[st.style]) st.style = 'none';
    if (!MENU[st.menu]) st.menu = 'ren';
    if (!STAFF[st.staff]) st.staff = 'none';
    var ds = STAFF[st.staff][1]; if (st.day.length !== 1 || ds.indexOf(st.day) < 0) st.day = ds[0];
    var ts = times(); if (ts.indexOf(st.time) < 0) st.time = ts[ts.length - 1];
  }
  function keep() {
    fix(); try { sessionStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* 同上 */ }
    var q = '?' + ['style', 'menu', 'staff', 'day', 'time'].map(function (k) { return k + '=' + encodeURIComponent(st[k]); }).join('&');
    var a = $('.hend .btn'); if (a) a.href = root + 'yoyaku/index.html' + q;
  }
  keep();

  // ---- メニュー（スマホ）
  var mb = $('.mbtn'), hd = $('.hd');
  function menu(o) { hd.classList.toggle('open', o); mb.setAttribute('aria-expanded', o); mb.textContent = o ? '閉じる' : 'メニュー'; }
  mb.addEventListener('click', function () { menu(!hd.classList.contains('open')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && hd.classList.contains('open')) { menu(false); mb.focus(); } });
  document.addEventListener('click', function (e) { if (hd.classList.contains('open') && !hd.contains(e.target)) menu(false); });

  // ---- 正面・横・後ろ。押した向きと、いま大きい向きが場所を入れ替わる
  $$('[data-tri]').forEach(function (tri) {
    var figs = $$('.fig', tri);
    figs.forEach(function (f) {
      f.addEventListener('click', function () {
        var big = $('[data-slot="0"]', tri); if (big === f) return;
        var pair = [f, big], old = pair.map(function (x) { return x.getBoundingClientRect(); });
        var s = f.dataset.slot; f.dataset.slot = 0; big.dataset.slot = s;
        figs.forEach(function (x) { x.setAttribute('aria-pressed', x === f); });
        if (calm.matches || !f.animate) return;
        pair.forEach(function (x, i) {
          var r = x.getBoundingClientRect();
          x.style.zIndex = i ? 1 : 2;
          x.animate([{ transform: 'translate(' + (old[i].left - r.left) + 'px,' + (old[i].top - r.top) + 'px) scale(' + old[i].width / r.width + ')' }, { transform: 'none' }],
            { duration: 620, easing: 'cubic-bezier(.22,.8,.24,1)' }).onfinish = function () { x.style.zIndex = ''; };
        });
      });
    });
  });

  // ---- 髪型を選ぶ
  var tabs = $$('[role=tab]'), picked = $('.picked');
  function show(k, focus) {
    tabs.forEach(function (t) {
      var on = t.dataset.style === k; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; if (on && focus) t.focus();
      $('#p-' + t.dataset.style).hidden = !on;
    });
    $$('.stage .fig img').forEach(function (i) { var on = i.dataset.s === k; i.loading = 'eager'; i.classList.toggle('on', on); on ? i.removeAttribute('aria-hidden') : i.setAttribute('aria-hidden', 'true'); });
    said();
  }
  function said() {
    if (!picked) return;
    $$('[data-pick]').forEach(function (b) { var on = b.dataset.pick === st.style; b.classList.toggle('done', on); b.textContent = on ? 'この髪型を選んでいます' : 'この髪型を相談用に選ぶ'; });
    picked.textContent = st.style !== 'none' ? '「' + STYLE[st.style] + '」を相談用の写真として選びました。予約の控えに自動で引き継がれます。' : '';
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { show(t.dataset.style); });
    t.addEventListener('keydown', function (e) {
      var d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!d) return;
      e.preventDefault(); show(tabs[(i + d + tabs.length) % tabs.length].dataset.style, true);
    });
  });
  $$('[data-pick]').forEach(function (b) { b.addEventListener('click', function () { st.style = b.dataset.pick; keep(); said(); draw(); }); });
  if (tabs.length) st.style !== 'none' ? show(st.style) : said();

  // ---- 予約の控え
  function put(k, v) { $$('[data-o="' + k + '"]').forEach(function (e) { e.textContent = v; }); }
  function draw() {
    var m = MENU[st.menu], yen = m[2].toLocaleString('ja-JP') + '円';
    put('style', STYLE[st.style]); put('staff', STAFF[st.staff][0]);
    put('menu', m[0] + '　' + m[1] + '分　' + yen + '（税込）'); put('mname', m[0]); put('sum', m[1] + '分／' + yen + '（税込）');
    put('when', st.day + '曜　' + st.time + '〜' + fmt(mins(st.time) + m[1]));
    var src = root + 'assets/' + (st.style === 'none' ? 'tennai' : st.style + '_mae') + '.jpg';
    $$('[data-o=photo]').forEach(function (i) {
      if (i.getAttribute('src') === src) return;
      i.src = src; if (!calm.matches && i.animate) i.animate([{ opacity: 0.15 }, { opacity: 1 }], { duration: 420, easing: 'ease-out' });
    });
  }
  function opts(sel, vs, val, lab) { sel.innerHTML = vs.map(function (v) { return '<option value="' + v + '">' + (lab ? lab(v) : v) + '</option>'; }).join(''); sel.value = val; }

  var hk = $('[data-hikae]');
  if (hk) {
    var F = {}; $$('[data-f]', hk).forEach(function (e) { F[e.dataset.f] = e; });
    var sync = function () {
      if (st.menu === 'main') st.menu = 'ren';
      keep(); F.style.value = st.style; F.menu.value = st.menu; F.staff.value = st.staff;
      opts(F.day, STAFF[st.staff][1].split(''), st.day, function (d) { return d + '曜'; }); opts(F.time, times(), st.time); draw(); said();
    };
    Object.keys(F).forEach(function (k) { F[k].addEventListener('change', function () { st[k] = F[k].value; sync(); }); });
    $$('[data-pick]').forEach(function (b) { b.addEventListener('click', sync); });
    sync();
  }

  var bx = $('[data-form]');
  if (bx) {
    var fm = $('form', bx);
    var paint = function () {
      keep();
      ['style', 'menu', 'staff', 'day'].forEach(function (k) { $$('input[name=' + k + ']', fm).forEach(function (r) { r.checked = r.value === st[k]; if (k === 'day') r.disabled = STAFF[st.staff][1].indexOf(r.value) < 0; }); });
      opts(fm.elements.time, times(), st.time);
      put('name', fm.elements.name.value.trim() || '記入なし'); put('tel', fm.elements.tel.value.trim() || '記入なし'); put('memo', fm.elements.memo.value.trim() || '特になし');
      draw();
    };
    fm.addEventListener('change', function (e) { if (e.target.name in st) st[e.target.name] = e.target.value; paint(); });
    var flip = function (on) {
      paint(); bx.classList.toggle('done', on);
      var to = on ? $('.kagami', bx) : fm;
      bx.scrollIntoView({ block: 'start', behavior: calm.matches ? 'auto' : 'smooth' });
      if (on) to.focus({ preventScroll: true }); else $('input:checked', fm).focus({ preventScroll: true });
    };
    fm.addEventListener('submit', function (e) { e.preventDefault(); flip(true); });
    $('[data-back]', bx).addEventListener('click', function () { flip(false); });
    paint();
  }
  addEventListener('pageshow', function (e) { if (e.persisted) location.reload(); });
})();
