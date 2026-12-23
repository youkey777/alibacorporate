/* 店の決まり。ここだけ直せば全部のページに効く */
var MISE = {
  nagasa: {
    1: { na: '耳が出る長さ', mijika: '耳が出る' },
    2: { na: '耳たぶだけ見える長さ', mijika: '耳たぶだけ見える' },
    3: { na: '耳が隠れる長さ', mijika: '耳が隠れる' }
  },
  /* 長い一枚の下に添える説明。長さごとに、横・斜め前・後ろ */
  muki: {
    P: ['耳が全部見える長さ', '耳の下半分が見える長さ', '毛先は、あごの線'],
    Q: ['前髪は、眉へ流して', '耳の前に、ひと束', '頬に沿う毛先'],
    K: ['襟足は、生えぎわの形', '低い位置の丸み', '襟足を隠す、まっすぐな裾']
  },
  hito: {
    saeki: { na: '佐伯', yasumi: [1, 2] },
    toda: { na: '戸田', yasumi: [1, 4] },
    mizuno: { na: '水野', yasumi: [1, 0] }
  },
  menu: {
    eri: { na: '襟足だけ整える', fun: 20, en: 2200 },
    cut: { na: 'カット', fun: 60, en: 7700 },
    kawaki: { na: 'カットと、乾かし方', fun: 90, en: 9900 },
    some: { na: 'カットと、染める', fun: 150, en: 17600 }
  },
  hiraku: 10, shimeru: 19            /* 10時から19時まで。月曜は休み */
};
(function () {
  'use strict';
  var D = document, $ = function (s, r) { return (r || D).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); };
  var REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var KEY = 'mimiura', YOUBI = '日月火水木金土';
  /* 選んだ物。別のページへは、しまっておくのと、行き先の住所に付けるのと、両方で渡す */
  var st = { n: 2, h: '', m: 'cut', e: 0 };
  function yomu() {
    try { var o = JSON.parse(localStorage.getItem(KEY) || '{}'); for (var k in st) if (o[k] !== undefined) st[k] = o[k]; } catch (_) {}
    var q = new URLSearchParams(location.search);
    if (q.get('n')) { st.n = +q.get('n'); st.e = 1; } if (q.has('h')) st.h = q.get('h'); if (q.get('m')) st.m = q.get('m');
    if (!MISE.nagasa[st.n]) st.n = 2; if (!MISE.hito[st.h]) st.h = ''; if (!MISE.menu[st.m]) st.m = 'cut';
  }
  function shimau() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (_) {} }
  var yen = function (n) { return n.toLocaleString('ja-JP') + '円'; };

  /* ── 写真。横・斜め前・後ろを、いっしょに替える ── */
  var sou = $$('.sou[data-g]');
  function kaeru(n, ji) {
    sou.forEach(function (s) {
      var c = $('img.on', s), t = $('img[data-n="' + n + '"]', s); if (!t) return;
      s.dataset.ima = n; $$('img', s).forEach(function (i) { i.classList.remove('kuru'); });
      if (c === t) return;
      var go = function () {
        if (+s.dataset.ima !== n) return;
        if (REDUCED) { if (c) c.classList.remove('on'); t.classList.add('on'); return; }
        s.style.setProperty('--ji', (ji || .9) + 's'); t.classList.add('kuru');
        t.onanimationend = function () { if (+s.dataset.ima !== n) return; $$('img', s).forEach(function (i) { i.classList.toggle('on', i === t); i.classList.remove('kuru'); }); };
      };
      t.loading = 'eager';
      if (t.complete && t.naturalWidth) go(); else t.addEventListener('load', go, { once: true });
    });
  }

  /* ── 字のほうも、選んだ物にそろえる ── */
  function kaku() {
    var N = MISE.nagasa[st.n], H = MISE.hito[st.h], M = MISE.menu[st.m];
    $$('input[name=nagasa]').forEach(function (i) { i.checked = +i.value === st.n; });
    $$('button[data-dan]').forEach(function (b) { b.setAttribute('aria-pressed', +b.dataset.dan === st.n); });
    $$('[data-hito]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.hito === st.h); });
    $$('input[name=hito]').forEach(function (i) { i.checked = i.value === st.h; });
    $$('input[name=menu]').forEach(function (i) { i.checked = i.value === st.m; });
    $$('[data-t=nagasa]').forEach(function (e) { e.textContent = N.na; });
    $$('[data-t=dare]').forEach(function (e) { e.textContent = H ? H.na : '決めずに予約'; });
    $$('[data-t=dare2]').forEach(function (e) { e.textContent = H ? H.na : 'その日にいる者'; });
    $$('[data-t=menu]').forEach(function (e) { e.textContent = M.na + '　' + M.fun + '分　' + yen(M.en); });
    $$('[data-muki]').forEach(function (e) { e.textContent = MISE.muki[e.dataset.muki][st.n - 1]; });
    $$('[data-kotae]').forEach(function (e) { e.hidden = +e.dataset.kotae !== st.n; });
    $$('.sou img').forEach(function (i) { i.alt = i.dataset.n == st.n ? i.dataset.alt : ''; });
    $$('a[data-yoyaku]').forEach(function (a) { a.href = a.dataset.yoyaku + '?n=' + st.n + '&h=' + st.h + '&m=' + (a.dataset.m || st.m) + (a.dataset.hi ? '&d=' + a.dataset.hi + '&t=' + a.dataset.toki : ''); });
  }
  var koe = $('#koe');
  function erabu(k, v, damaru) {
    tomeru(); st[k] = v; if (k === 'n') { st.e = 1; kaeru(v); } shimau(); kaku(); if (k !== 'n' || $('#yoyaku')) akiKaku();
    if (koe && !damaru) koe.textContent = MISE.nagasa[st.n].na + '。' + (st.h ? '切る人、' + MISE.hito[st.h].na + '。' : '') + '横、斜め前、後ろの写真も同じ長さ。';
  }

  /* ── 開いて3秒で、ひとめぐり。さわったら、そこで止まる ── */
  var ban = [];
  function tomeru() { ban.forEach(clearTimeout); ban = []; }
  function meguru() {
    if (REDUCED || st.e || !$('.yoko')) return;
    var miseru = function (n) { return function () { st.n = n; kaeru(n, 1.3); kaku(); }; };
    $$('.yoko .sou img').forEach(function (i) { i.loading = 'eager'; });
    st.n = 1; sou.forEach(function (s) { s.dataset.ima = 1; $$('img', s).forEach(function (i) { i.classList.toggle('on', i.dataset.n === '1'); }); }); kaku();
    ban = [setTimeout(miseru(2), 1800), setTimeout(miseru(3), 4200), setTimeout(function () { miseru(2)(); }, 7000)];
  }

  /* ── 手のひらの画面では、長い一枚を横へ送る。指で送れなくても、右の字を押せば順に全部見られる ── */
  var naga = $('#nagame'), tsugi = $('#tsugi'), MU = ['横', '斜め前', '後ろ'], iku = 0;
  function okuri() {
    if (!naga) return;
    var haba = naga.scrollWidth - naga.clientWidth, i = haba < 8 ? 0 : Math.round(naga.scrollLeft / haba * 2);
    iku = i; $('.soe').dataset.ima = i; tsugi.textContent = MU[(i + 1) % 3] + (i === 2 ? 'へ戻る' : 'を見る');
  }
  if (naga) {
    naga.addEventListener('scroll', okuri, { passive: true }); window.addEventListener('resize', okuri); okuri();
    tsugi.addEventListener('click', function () { var h = naga.scrollWidth - naga.clientWidth; naga.scrollTo({ left: h * ((iku + 1) % 3) / 2, behavior: REDUCED ? 'auto' : 'smooth' }); });
  }

  /* ── 空き。日ごと・人ごとに、いつ開いても同じ結果になる見本の表 ── */
  function kazu(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ h >>> 15) >>> 0) % 100; }
  function hiji(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function hibi(n) { var a = [], t = new Date(); t.setHours(0, 0, 0, 0); for (var i = 1; i <= n; i++) a.push(new Date(t.getFullYear(), t.getMonth(), t.getDate() + i)); return a; }
  function yasumi(d) { var m = d.getMonth() + 1, k = d.getDate(); return d.getDay() === 1 || (m === 12 && k === 31) || (m === 1 && k <= 3); }
  function akiHito(d, h) { return !yasumi(d) && MISE.hito[h].yasumi.indexOf(d.getDay()) < 0; }
  function jikoku(d, h, m) {
    var fun = MISE.menu[m].fun, out = [], hs = h ? [h] : Object.keys(MISE.hito);
    for (var t = MISE.hiraku * 60; t + fun <= MISE.shimeru * 60; t += 60) {
      var ok = hs.some(function (x) {
        if (!akiHito(d, x)) return false;
        for (var u = t; u < t + fun; u += 60) if (kazu(hiji(d) + x + u) < 62) return false;   /* かかる時間の分だけ、続けて空いていること */
        return true;
      });
      if (ok) out.push(t);
    }
    return out;
  }
  var tj = function (t) { return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
  var hj = function (d) { return (d.getMonth() + 1) + '月' + d.getDate() + '日（' + YOUBI[d.getDay()] + '）'; };
  function akiKaku() {
    var b = $('#aki');
    if (b) {
      var a = []; hibi(28).some(function (d) { var j = jikoku(d, st.h, st.m); if (j.length) a.push([d, j[a.length % j.length]]); return a.length === 3; });
      b.innerHTML = ''; a.forEach(function (x) { var e = D.createElement('a'); e.className = 'oshi'; e.dataset.yoyaku = b.dataset.saki; e.dataset.hi = hiji(x[0]); e.dataset.toki = x[1]; e.textContent = hj(x[0]) + tj(x[1]); b.appendChild(e); }); kaku();
    }
    if ($('#yoyaku') && koyomi()) $('#d-hi').textContent = '選んだ時間は、この人と内容では空きなし。別の時間の選択を。';
  }

  /* ── 予約のページ ── */
  var hi = '', toki = '';
  function koyomi() {
    var mae = hi + toki, k = $('#koyomi'), ds = hibi(28), h = '', sen = ds[0].getDay();
    YOUBI.split('').forEach(function (y) { h += '<span aria-hidden="true">' + y + '</span>'; });
    for (var i = 0; i < sen; i++) h += '<span aria-hidden="true"></span>';
    var ari = false;
    ds.forEach(function (d, i) {
      var j = jikoku(d, st.h, st.m), s = hiji(d), on = s === hi && j.length; if (on) ari = true;
      h += '<button type="button" data-hi="' + s + '" aria-pressed="' + !!on + '" aria-label="' + hj(d) + (j.length ? '　空きあり' : '　空きなし') + '"' + (j.length ? '' : ' disabled') + '>' + (i === 0 || d.getDate() === 1 ? '<small>' + (d.getMonth() + 1) + '月</small>' : '') + d.getDate() + '</button>';
    });
    k.innerHTML = h; if (!ari) { hi = ''; toki = ''; } tokiKaku(); return mae.length > 10 && mae !== hi + toki;
  }
  function tokiKaku() {
    var b = $('#toki'); b.innerHTML = '';
    if (!hi) { b.textContent = '日を選ぶと、ここに空いている時間。'; matome(); return; }
    var p = hi.split('-'), d = new Date(+p[0], p[1] - 1, +p[2]), j = jikoku(d, st.h, st.m); if (j.indexOf(+toki) < 0) toki = '';
    j.forEach(function (t) { var e = D.createElement('button'); e.type = 'button'; e.dataset.toki = t; e.textContent = tj(t); e.setAttribute('aria-pressed', String(t) === String(toki)); b.appendChild(e); });
    matome();
  }
  function hibun() { if (!hi) return ''; var p = hi.split('-'); return hj(new Date(+p[0], p[1] - 1, +p[2])) + (toki !== '' ? tj(+toki) + 'から' + tj(+toki + MISE.menu[st.m].fun) + 'まで' : ''); }
  function matome() { $$('[data-t=itsu]').forEach(function (e) { e.textContent = hibun() || '未定'; }); }
  function yoyaku() {
    var f = $('#yoyaku'); if (!f) return;
    var q = new URLSearchParams(location.search); if (q.get('d')) { hi = q.get('d'); toki = q.get('t') || ''; }
    f.addEventListener('change', function (e) { var t = e.target; if (t.name === 'hito') erabu('h', t.value); if (t.name === 'menu') erabu('m', t.value); });
    $('#koyomi').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; hi = b.dataset.hi; koyomi(); var n = $('[data-hi="' + hi + '"]'); if (n) n.focus({ preventScroll: true }); $('#d-hi').textContent = ''; });
    $('#toki').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; toki = b.dataset.toki; tokiKaku(); var n = $('#toki [data-toki="' + toki + '"]'); if (n) n.focus({ preventScroll: true }); $('#d-hi').textContent = ''; });
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var r = f.renraku.value.trim(), ng = [
        ['#d-hi', !hi || toki === '' ? '日と時間が、まだ選ばれていません。' : '', '#koyomi button:not(:disabled)'],
        ['#d-na', f.onamae.value.trim() ? '' : '名前が、まだ書かれていません。', '#onamae'],
        ['#d-re', /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(r) || r.replace(/\D/g, '').length >= 10 ? '' : '電話番号かメールアドレスの形になっていません。', '#renraku']
      ], saki = null;
      ng.forEach(function (x) { $(x[0]).textContent = x[1]; var i = $(x[2]); if (i && i.matches('input')) i.setAttribute('aria-invalid', !!x[1]); if (x[1] && !saki) saki = i; });
      if (saki) { saki.focus(); return; }
      $('#k-na').textContent = f.onamae.value.trim(); $('#k-re').textContent = r;
      f.hidden = true; $('#hikae').hidden = false; $('#hikae h2').focus(); $('#hikae').scrollIntoView({ block: 'center', behavior: REDUCED ? 'auto' : 'smooth' });
    });
    $('#naosu').addEventListener('click', function () { $('#hikae').hidden = true; f.hidden = false; $('#onamae').focus(); });
  }

  yomu();
  D.addEventListener('change', function (e) { if (e.target.name === 'nagasa') erabu('n', +e.target.value); });
  D.addEventListener('click', function (e) {
    var b = e.target.closest('[data-dan]'); if (b) return erabu('n', +b.dataset.dan);
    b = e.target.closest('button[data-hito]'); if (b) return erabu('h', st.h === b.dataset.hito ? '' : b.dataset.hito);
  });
  sou.forEach(function (s) { s.dataset.ima = st.n; $$('img', s).forEach(function (i) { i.classList.toggle('on', +i.dataset.n === st.n); }); });
  kaku(); yoyaku(); akiKaku(); meguru();
  window.addEventListener('pageshow', function (e) { if (e.persisted) { yomu(); kaeru(st.n); kaku(); akiKaku(); } });
})();
