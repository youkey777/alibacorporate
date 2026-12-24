/* 朝窓通り眼科 v3 */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var root = document.documentElement;
  function save(box, k, v) { try { window[box].setItem(k, v); } catch (e) { /* 保存できない設定でも使える */ } }
  function load(box, k) { try { return window[box].getItem(k); } catch (e) { return null; } }

  /* ---- 文字の大きさ ---- */
  function size(v) {
    root.dataset.size = v;
    save('localStorage', 'asamado-size', v);
    $$('.size button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.value === v)); });
  }
  $$('.size button').forEach(function (b) { b.addEventListener('click', function () { size(b.value); }); });
  size(/^[123]$/.test(root.dataset.size) ? root.dataset.size : '1');

  /* ---- メニュー ---- */
  var op = $('.open'), menu = $('#menu');
  function flip(on) {
    menu.classList.toggle('on', on);
    op.setAttribute('aria-expanded', String(on));
    $('span', op).textContent = on ? '閉じる' : 'メニュー';
  }
  op.addEventListener('click', function () { flip(!menu.classList.contains('on')); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && menu.classList.contains('on')) { flip(false); op.focus(); } });

  /* ---- 今日の受付時間（日本の日付で見る） ---- */
  var HOLI = ('2027-01-11 2027-02-11 2027-02-23 2027-03-21 2027-03-22 2027-04-29 2027-05-03 2027-05-04 2027-05-05 ' +
    '2027-07-19 2027-08-11 2027-09-20 2027-09-23 2027-10-11 2027-11-03 2027-11-23 ' +
    '2028-01-10 2028-02-11 2028-02-23 2028-03-20 2028-04-29 2028-05-03 2028-05-04 2028-05-05 ' +
    '2028-07-17 2028-08-11 2028-09-18 2028-09-22 2028-10-09 2028-11-03 2028-11-23').split(' ');
  var TIME = { 1: ['9:00〜12:30', '14:30〜18:00'], 2: ['9:00〜12:30', '14:30〜18:00'], 3: ['9:00〜12:30'], 4: ['9:00〜12:30', '14:30〜18:00'], 5: ['9:00〜12:30', '14:30〜19:00'], 6: ['9:00〜13:00'], 0: [] };
  $$('.hours').forEach(function (h) {
    var d = new Date(Date.now() + 9 * 3600e3), w = d.getUTCDay(), m = d.getUTCMonth() + 1, a = d.getUTCDate();
    var nenmatsu = (m === 12 && a >= 30) || (m === 1 && a <= 3), holi = HOLI.indexOf(d.toISOString().slice(0, 10)) >= 0;
    var t = nenmatsu || holi ? [] : TIME[w], day = '今日は' + '日月火水木金土'[w] + '曜日';
    var say = nenmatsu ? '今日は年末年始の休診日です。' : holi ? '今日は祝日のため休診です。' : t.length ? day + '。受付は' + t.join('と') + 'です。' : day + '。休診です。';
    $('.today', h).innerHTML = say.replace(/\d+:\d+〜\d+:\d+/g, '<span class="nb">$&</span>');
    $$('tbody tr', h).forEach(function (r) { r.classList.toggle('now', r.dataset.day.split(' ').indexOf(String(t.length ? w : (nenmatsu || holi ? 0 : w))) >= 0); });
  });

  /* ---- 検査を選ぶと、合計の時間が変わる ---- */
  var exam = $('.exam');
  if (exam) {
    var sumUp = function () {
      var t = 35, drive = false;
      $$('input', exam).forEach(function (i) { if (i.checked) { t += +i.dataset.min; if ('drive' in i.dataset) drive = true; } });
      $('output', exam).textContent = t;
      $('.drive', exam).innerHTML = drive
        ? '<b>この日は車・バイク・自転車の運転をお控えください。</b> 終わってから<span class="nb">4〜5時間</span>ほど、まぶしくぼやけて見えます。電車・バスか、ほかの方の運転でお越しください。'
        : 'この組み合わせでは、瞳を広げる目薬は使いません。';
    };
    exam.addEventListener('change', sumUp);
    sumUp();
  }

  /* ---- 院内の道順（数字は建物のメートル） ---- */
  var WAY = {
    eki: { p: [[3.4, 0], [3.4, 6.4], [11, 6.4], [11, 7.5]], h: '受付まで約14メートル', s: '（曲がる所1つ・段差なし）', t: '自動ドアを入ってまっすぐ6メートル進み、左へ曲がって8メートル進むと右手が受付です。', on: ['uke'] },
    isu: { p: [[11, 0], [11, 7.5]], h: '受付まで約7メートル', s: '（曲がる所なし・段差なし）', t: 'ゆるい坂の先に幅2.1メートルの自動ドアがあり、まっすぐ7メートル進むと正面が受付です。高さ74センチの低い窓口へお寄りください。', on: ['uke'] },
    kuruma: { p: [[17.2, 0], [17.2, 6.4], [11, 6.4], [11, 7.5]], h: '受付まで約12メートル', s: '（曲がる所1つ・段差なし）', t: '自動ドアを入ってまっすぐ6メートル進み、右へ曲がって6メートル進むと左手が受付です。', on: ['uke'] },
    kensa: { p: [[11, 6.6], [4, 6.6], [4, 11.1]], h: '受付から約12メートル', t: '受付を背にして左へ7メートル進み、左へ曲がります。', on: ['kensa'] },
    shin: { p: [[11, 6.6], [18, 6.6], [18, 11.1]], h: '受付から約12メートル', t: '受付を背にして右へ7メートル進み、右へ曲がります。', on: ['shin'] },
    kai: { p: [[18, 11.1], [18, 6.6], [11, 6.6], [11, 7.5]], h: '診察室から約12メートル', t: '診察室を出て左へ曲がり、7メートル進むと左手の中央が台の低い会計窓口です。', on: ['kai'] },
    toi: { p: [[11, 6.6], [19.9, 6.6], [19.9, 5.2]], h: '受付から約12メートル', t: '受付を背にして右へ9メートル進むと、左手に車いすで入れるトイレがあります。', on: ['toi'] }
  };
  $$('.route').forEach(function (box) {
    var svg = $('.plan', box), m = +svg.dataset.m;
    function show(first) {
      var v = $('input:checked', box).value, w = WAY[v], ans = $('.ans', box);
      var p = w.p.map(function (q) { return [q[0] * m + 4, q[1] * m + 46]; });
      var e = p[p.length - 1], b = p[p.length - 2], line = $('.way', svg);
      line.classList.remove('draw');
      line.setAttribute('d', 'M' + p.map(function (q) { return q.join(' '); }).join('L'));
      if (!first) { line.getBoundingClientRect(); line.classList.add('draw'); }
      $('.from', svg).setAttribute('cx', p[0][0]);
      $('.from', svg).setAttribute('cy', p[0][1]);
      $('.tip', svg).setAttribute('transform', 'translate(' + e.join(' ') + ') rotate(' + (Math.atan2(e[1] - b[1], e[0] - b[0]) * 180 / Math.PI - 90) + ')');
      $$('[data-room]', svg).forEach(function (r) { r.classList.toggle('on', w.on.indexOf(r.dataset.room) >= 0); });
      $$('[data-door]', svg).forEach(function (r) { r.classList.toggle('on', r.dataset.door === v); });
      ans.innerHTML = '<b>' + w.h + (w.s ? '<small>' + w.s + '</small>' : '') + '</b><p>' + w.t + '</p>';
      if (!first && box.dataset.set === 'door') save('sessionStorage', 'asamado-door', v);
    }
    box.addEventListener('change', function () { show(false); });
    show(true);
  });

  /* ---- 受付票 ---- */
  var slip = $('#slip');
  if (slip) {
    var DOOR = {
      eki: ['駅側の入口', '自動ドアからまっすぐ6m、左へ曲がって8m（約14m・段差なし）'],
      isu: ['車いす・ベビーカーの入口', 'ゆるい坂と幅2.1mの自動ドアからまっすぐ7m（約7m・段差なし）'],
      kuruma: ['駐車場側の入口', '自動ドアからまっすぐ6m、右へ曲がって6m（約12m・段差なし）']
    };
    var KIND = {
      haji: ['初めての方の窓口', 'マイナ保険証または資格確認書、ふだんの眼鏡、コンタクトレンズとケース、お薬手帳、使っている目薬、紹介状（お持ちの方）', ''],
      ni: ['2回目からの方の窓口', '診察券、マイナ保険証または資格確認書、使っている目薬', '（前の受診から半年あいた方は受付で体調や薬の変化をうかがいます）']
    };
    var AM = { '土': '9:00〜13:00' }, PM = { '金': '14:30〜19:00', '水': '', '土': '' };
    var am = function (d) { return AM[d] || '9:00〜12:30'; };
    var pm = function (d) { return d in PM ? PM[d] : '14:30〜18:00'; };
    var got = function (n) { return $('input[name=' + n + ']:checked', slip).value; };
    var hoursOf = function () {
      var d = got('day'), p = $('input[value=pm]', slip);
      $('[data-t=am]').textContent = am(d);
      $('[data-t=pm]').textContent = pm(d) || '休診';
      p.disabled = !pm(d);
      if (p.disabled && p.checked) $('input[value=am]', slip).checked = true;
    };
    var pre = load('sessionStorage', 'asamado-door');
    if (pre && DOOR[pre]) $('input[name=door][value=' + pre + ']', slip).checked = true;
    slip.addEventListener('change', hoursOf);
    hoursOf();
    var ticket = $('#ticket'), dl = $('dl', ticket);
    var row = function (t, big, more) {
      var r = document.createElement('div'), a = document.createElement('dt'), b = document.createElement('dd'), c = document.createElement('b');
      a.textContent = t;
      c.textContent = big;
      b.appendChild(c);
      if (more) { var s = document.createElement('small'); s.textContent = more; b.appendChild(s); }
      r.appendChild(a);
      r.appendChild(b);
      dl.appendChild(r);
    };
    var turn = function (on) { // 書く紙と受付票を、同じ場所で入れ替える
      slip.hidden = on;
      ticket.hidden = !on;
      var k = $('#kami');
      window.scrollTo({ top: k.getBoundingClientRect().top + window.pageYOffset - 16, behavior: 'instant' });
      (on ? $('h3', ticket) : $('input[name=kind]:checked', slip)).focus({ preventScroll: true });
    };
    slip.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = got('day'), ap = got('ap'), k = KIND[got('kind')], g = DOOR[got('door')];
      var h = $$('input[name=help]:checked', slip).map(function (i) { return i.value; });
      dl.textContent = '';
      row('窓口', k[0]);
      row('来院予定の目安', d + '曜 ' + (ap === 'am' ? '午前 ' + am(d) : '午後 ' + pm(d)), '※受付時間内にお越しください');
      row('入口から受付まで', g[0], g[1]);
      row('持ち物', k[1], k[2]);
      row('お手伝いの希望', h.length ? h.join('、') : '特に指定なし');
      row('お名前', $('#nm').value.trim() || '記入なし');
      turn(true);
    });
    $('#redo').addEventListener('click', function () { turn(false); });
    $('#print').addEventListener('click', function () { window.print(); });
  }
})();
