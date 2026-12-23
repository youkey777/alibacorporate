/* うら書き写真便　写真を返す・見積もる・返事が手紙になる */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var ugokanai = matchMedia('(prefers-reduced-motion: reduce)');
  var yen = function (n) { return n.toLocaleString('ja-JP'); };

  /* 料金。ここだけで決める */
  var SHU = [
    { id: 'L', na: 'L判くらいまでの写真', mijika: 'L判くらいまでの写真', memo: '白黒の小さな写真も', tan: 50 },
    { id: 'D', na: '大きな写真や台紙つきの写真', mijika: '大きな写真や台紙つきの写真', memo: 'はがきより大きいもの', tan: 180 },
    { id: 'I', na: 'インスタント写真', mijika: 'インスタント写真', memo: '白い枠のついた厚いもの', tan: 70 },
    { id: 'A', na: 'アルバムに貼ったまま', mijika: 'アルバム', memo: '裏を写せた分は、あとから1枚40円', tan: 240, page: true }
  ];
  var URA = 40, HAKO = 2800, USB = 1600;

  /* 鉛筆の丸を付ける */
  var MARU = ['M14 9C36-1 80-1 94 12 104 24 88 38 52 39 18 40-3 30 2 17 5 9 20 4 40 2', 'M20 5C46-2 92 1 97 17 101 32 72 40 44 39 12 38-2 27 3 15 8 5 30 1 52 2'];
  $$('.en').forEach(function (e, i) {
    e.insertAdjacentHTML('beforeend', '<svg class="maru" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path d="' + MARU[i % 2] + '"/><path class="aka" pathLength="1" d="' + MARU[i % 2] + '"/></svg>');
  });

  /* 写真を返す */
  var tsui = $$('.tsui');
  var kazu = {}, moto = {}, sawatta = false;
  SHU.forEach(function (s) { kazu[s.id] = { n: 0, u: 0 }; });
  function kaesu(t, on) {
    t.classList.toggle('kaeshi', on);
    var b = $('.meku', t);
    b.setAttribute('aria-pressed', on);
    b.setAttribute('aria-label', on ? b.dataset.modosu : b.dataset.kaesu);
    hikaeru();
  }
  tsui.forEach(function (t) {
    $('.meku', t).addEventListener('click', function () {
      clearTimeout(t.toki);
      if (t.classList.contains('moguri')) { t.classList.remove('moguri'); kaesu(t, true); return; }
      kaesu(t, !t.classList.contains('kaeshi'));
    });
  });
  function kaeshita() { return tsui.filter(function (t) { return t.classList.contains('kaeshi'); }); }
  function kazoeru() {
    var k = {};
    SHU.forEach(function (s) { k[s.id] = { n: 0, u: 0 }; });
    kaeshita().forEach(function (t) { k[t.dataset.shu].n++; k[t.dataset.shu].u += +t.dataset.ji; });
    return k;
  }
  function utsusu(k) { SHU.forEach(function (s) { kazu[s.id] = { n: k[s.id].n, u: k[s.id].u }; }); }
  function hikaeru() {
    var k = kazoeru(), n = kaeshita().length, u = 0;
    SHU.forEach(function (s) { u += k[s.id].u; });
    var shurui = SHU.filter(function (s) { return k[s.id].n; }).map(function (s) { return s.mijika + 'が' + k[s.id].n + '枚'; }).join('、');
    $('#hikae').innerHTML = n ? '返してくださったのは' + shurui + '。そのうち' + u + '枚の裏に字がありました。<a href="#henshin">返信欄に控えました</a>' : 'まだ一枚も返していません。どれからでもどうぞ。';
    if (!sawatta) { utsusu(k); utsusuMoto(); }
    $('#utsuri').innerHTML = sawatta
      ? (n ? '<button type="button" id="modoshi">台紙で返した' + n + '枚の控えに戻す</button>' : '')
      : (n ? '台紙で返してくださった' + n + '枚を、先に書き入れておきました。お手もとの枚数に直してください。' : '');
    var m = $('#modoshi'); if (m) m.onclick = function () { sawatta = false; $$('[data-zen]').forEach(function (b) { b.classList.remove('eranda'); }); hikaeru(); $('#t4').scrollIntoView({ block: 'nearest' }); $('#k-L').focus({ preventScroll: true }); };
    kaku();
  }
  function utsusuMoto() { SHU.forEach(function (s) { moto[s.id] = { n: kazu[s.id].n, u: kazu[s.id].u }; }); }

  /* 返信欄の行 */
  function hako(id, na, yobi) {
    return '<label for="' + id + '">' + na + '</label><span class="hako"><button type="button" data-t="' + id + '" data-d="-1" aria-label="' + yobi + 'を1減らす">−</button><input id="' + id + '" inputmode="numeric" autocomplete="off" value="0" aria-label="' + yobi + '"><button type="button" data-t="' + id + '" data-d="1" aria-label="' + yobi + 'を1増やす">＋</button></span>';
  }
  $('#gyo').innerHTML = SHU.map(function (s) {
    return '<div class="shu"><p class="na">' + s.na + '<small>' + (s.page ? '1ページ ' : '1枚 ') + s.tan + '円　' + s.memo + '</small></p><div class="kazu">' +
      hako('k-' + s.id, s.page ? 'ページ数' : '枚数', s.na + 'の' + (s.page ? 'ページ数' : '枚数')) +
      (s.page ? '' : hako('u-' + s.id, '裏に字のある分', s.na + 'のうち裏に字のある枚数')) + '</div></div>';
  }).join('');
  function yomu(id, v) {
    var p = id.split('-'), k = kazu[p[1]];
    v = Math.max(0, Math.min(9999, Math.floor(v) || 0));
    if (p[0] === 'k') { k.n = v; if (k.u > v) k.u = v; } else { k.u = Math.min(v, 9999); if (k.u > k.n) k.n = k.u; }
    sawatta = true; utsusuMoto();
    $$('[data-zen]').forEach(function (b) { b.classList.remove('eranda'); });
    hikaeru();
  }
  $('#gyo').addEventListener('click', function (e) {
    var b = e.target.closest('[data-t]'); if (!b) return;
    var p = b.dataset.t.split('-'), k = kazu[p[1]];
    yomu(b.dataset.t, (p[0] === 'k' ? k.n : k.u) + (+b.dataset.d));
  });
  $('#gyo').addEventListener('change', function (e) {
    var v = e.target.value.replace(/[０-９]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 65248); }).replace(/[^0-9]/g, '');
    yomu(e.target.id, +v);
  });
  $('#gyo').addEventListener('focusin', function (e) { if (e.target.select) e.target.select(); });
  $('#gyo').addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('input')) { e.preventDefault(); e.target.blur(); } });

  /* 割合のまま増やす。端数は大きい順に1枚ずつ配る */
  $$('[data-zen]').forEach(function (b) {
    b.addEventListener('click', function () {
      var N = +b.dataset.zen, ks = SHU.filter(function (s) { return !s.page && moto[s.id].n; });
      var goukei = ks.reduce(function (a, s) { return a + moto[s.id].n; }, 0); if (!goukei) return;
      var w = ks.map(function (s) { var x = N * moto[s.id].n / goukei; return { id: s.id, n: Math.floor(x), a: x % 1 }; });
      var nokori = N - w.reduce(function (a, x) { return a + x.n; }, 0);
      w.slice().sort(function (p, q) { return q.a - p.a; }).slice(0, nokori).forEach(function (x) { x.n++; });
      w.forEach(function (x) { kazu[x.id] = { n: x.n, u: Math.round(x.n * moto[x.id].u / moto[x.id].n) }; });
      sawatta = true;
      $$('[data-zen]').forEach(function (c) { c.classList.toggle('eranda', c === b); });
      hikaeru();
    });
  });
  $$('[name=uke]').forEach(function (r) { r.addEventListener('change', kaku); });

  /* 計算 */
  function keisan() {
    var g = [], n = 0, u = 0, p = kazu.A.n, usb = $('[name=uke]:checked').value === 'usb';
    SHU.forEach(function (s) {
      var k = kazu[s.id]; if (!k.n) return;
      g.push({ na: s.mijika, s: s.tan + '円が' + yen(k.n) + (s.page ? 'ページ' : '枚'), k: s.tan * k.n });
      if (!s.page) { n += k.n; u += k.u; }
    });
    if (u) g.push({ na: '裏の字', s: URA + '円が' + yen(u) + '枚', k: URA * u });
    var hako = Math.max(1, Math.ceil(n / 1000 + p / 100 - 1e-9));
    g.push({ na: '箱と往復の送料', s: hako > 1 ? yen(HAKO) + '円が' + hako + '箱' : '', k: HAKO * hako });
    if (usb) g.push({ na: 'USBメモリ', s: '', k: USB });
    return { g: g, n: n, u: u, p: p, hako: hako, usb: usb, kei: g.reduce(function (a, x) { return a + x.k; }, 0) };
  }
  function kaku() {
    SHU.forEach(function (s) {
      $('#k-' + s.id).value = kazu[s.id].n;
      if (!s.page) $('#u-' + s.id).value = kazu[s.id].u;
    });
    var r = keisan(), aru = r.n + r.p > 0;
    $('#wariai').hidden = !r.n;
    $('#uchiwake').innerHTML = r.g.map(function (x) { return '<div><dt>' + x.na + (x.s ? '<small>' + x.s + '</small>' : '') + '</dt><dd>' + yen(x.k) + '円</dd></div>'; }).join('');
    $('#gokei').textContent = yen(r.kei);
    $('#tada').textContent = !aru ? '枚数を書いていただくと、写真の分が加わります。' : r.hako > 1 ? '一箱に入るのは、写真なら千枚、アルバムなら百ページほどです。' : '';
    if (aru) $('#e-maisu').textContent = '';
  }
  hikaeru();

  /* はじめの一枚。封をした手紙の間から抜け出して返る */
  var h = $('#hajime .tsui');
  if (ugokanai.matches || location.hash) kaesu(h, true);
  else {
    h.classList.add('moguri');
    h.toki = setTimeout(function () {
      h.classList.add('deru'); h.classList.remove('moguri');
      h.toki = setTimeout(function () { h.classList.remove('deru'); kaesu(h, true); }, 1150);
    }, 1300);
  }

  /* 台紙の一枚目だけ、見えたときに一度だけ浮いて、返せることを知らせる */
  if (!ugokanai.matches && 'IntersectionObserver' in window) {
    var k1 = $('.k1'), io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      io.disconnect();
      if (!k1.classList.contains('kaeshi')) { k1.classList.add('uku'); setTimeout(function () { k1.classList.remove('uku'); }, 1100); }
    }, { threshold: .9 });
    io.observe(k1);
  }

  /* 返事 */
  var f = $('#henji'), t = $('#hentou');
  function ayamari(id, bun) { var e = $('#' + id); e.setAttribute('aria-invalid', !!bun); $('#e-' + id).textContent = bun; return bun ? e : null; }
  $$('#namae,#mail').forEach(function (e) { e.addEventListener('input', function () { if (e.getAttribute('aria-invalid') === 'true') ayamari(e.id, ''); }); });
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  f.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var r = keisan(), na = $('#namae').value.trim(), ma = $('#mail').value.trim(), ko = $('#koto').value.trim();
    var warui = [];
    if (!(r.n + r.p)) { $('#e-maisu').textContent = '写真の枚数がまだのようです。だいたいで構いませんので、上の欄にお書きください。'; warui.push($('#k-L')); }
    warui.push(ayamari('namae', na ? '' : 'お名前をお書きください。'));
    warui.push(ayamari('mail', !ma ? 'お返事の届くメールをお書きください。' : /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ma) ? '' : 'メールの形になっていないようです。@ の前後をお確かめください。'));
    warui = warui.filter(Boolean); if (warui.length) { warui[0].focus(); return; }
    var b = SHU.filter(function (s) { return !s.page && kazu[s.id].n; }).map(function (s) { return s.mijika + 'が' + yen(kazu[s.id].n) + '枚'; });
    if (r.p) b.push('アルバムが' + yen(r.p) + 'ページ');
    $('#h-bun').innerHTML =
      '<p>お手紙ありがとうございました。手もとにあるのは、' + b.join('、') + 'です。' + (r.u ? '写真のうち' + yen(r.u) + '枚の裏に、字が書いてあります。' : r.n ? '裏に字はなさそうです。' : '') + '</p>' +
      '<p>データは' + (r.usb ? 'USBメモリで' : 'ダウンロードで') + '受け取ります。費用がおよそ' + yen(r.kei) + '円になることも承知しました。' + (r.hako > 1 ? r.hako + '箱と' : '箱と') + '送り状を送ってください。</p>' +
      (ko ? '<p>' + esc(ko).replace(/\n/g, '<br>') + '</p>' : '') + '<p>お返事は ' + esc(ma) + ' へお願いします。</p>';
    $('#h-na').textContent = na;
    $('#tokan-ato').textContent = ''; $('#tokan').hidden = false;
    f.hidden = true; t.hidden = false; t.focus({ preventScroll: true }); t.scrollIntoView({ block: 'start' });
  });
  $('#naosu').addEventListener('click', function () { t.hidden = true; f.hidden = false; $('#t4').scrollIntoView({ block: 'start' }); $('#k-L').focus({ preventScroll: true }); });
  $('#tokan').addEventListener('click', function () {
    $('#tokan-ato').textContent = '見本のため、このお返事はどこへも送られません。本当のお店でしたら、ここで汐田に届き、三日以内に箱をお送りする日をお知らせします。';
    this.hidden = true; $('#naosu').focus();
  });
})();
