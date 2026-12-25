/* 相談メモと申し込みの確認。
   選んだ内容は、この端末のこのタブの中だけに置く（アドレスに付けない・送信しない） */
(function () {
  'use strict';
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var id = function (x) { return document.getElementById(x); };
  var KAGI = 'hodokime-v5';
  var YOUBI = ['火曜', '水曜', '木曜', '金曜', '土曜'];
  var JIKAN = ['10:00', '13:00', '15:00'];

  /* 質問ごとの、短い名前と、答えの下に出るメモ。最後の null は「とばす」 */
  var TOI = [
    ['時期', [
      '市区町村への死亡届（葬儀社が代行済みかも含む）を先に確かめます。',
      '財産と借りたお金を調べる段取りを、早いうちにメモへ書き出します。',
      'すでに終わった手続きと、これから残っている手続きを分けます。',
      '金額は書かず、通帳や証券の置き場所だけをご家族で書き出します。',
      'はがきや電話の記録から、亡くなったと知った日を一緒に確かめます。',
      null]],
    ['遺言書', [
      '自宅で見つけた遺言書は開けずに封筒のまま保管します（公正証書や法務局保管以外は検認が必要になるため、弁護士・司法書士へ確認します）。',
      '戸籍を集めて相続する人を確かめたうえで、ご家族で話し合う準備をします。',
      '公証役場と法務局に遺言書の有無を問い合わせる準備をします。',
      null]],
    ['財産', [
      '預金・不動産・保険・車を、だいたいの見当で1枚の表にします。',
      '中身を読む前に「銀行・保険・役所・その他」の4つの山に分けます。',
      '財産を使う前に借入先を調べ、必要に応じて弁護士・司法書士へ相談します。',
      '通帳と届いている郵便物を1か所に集めるところから始めます。',
      null]],
    ['家や土地', [
      'いまの名義がだれになっているかを確認し、登記申請は司法書士へ相談します。',
      '家や土地の名義変更は不要です。ほかの手続きへ進めます。',
      '毎年春に届く固定資産税の通知書を探して確認します。',
      null]],
    ['ご家族', [
      '決まった分け方は書面に残すため、資格のある専門家へ相談します。',
      '分け方の前に「何があるか」の一覧を全員で見る順番を作ります。',
      '相続人全員の住所確認の方法を、弁護士・司法書士へ相談します。',
      'いま思い浮かぶ範囲で、関わる人の名前だけを紙に書き出します。',
      null]]
  ];
  /* 「まだ先の準備」を選んでいるときだけ、言い方が変わるメモ */
  var MAE = {
    '1-0': '遺言書の置き場所をご家族に共有します。',
    '1-1': '遺言書を書くかどうかをご本人に確認します。',
    '1-2': '遺言書があるかを、ご本人に直接たずねておきます。',
    '2-2': '借入先と保証人の有無を書き出します。'
  };

  var o = { kotae: [null, null, null, null, null], youbi: 0, jikan: 0, aikata: 0 };
  try {
    var y = JSON.parse(sessionStorage.getItem(KAGI));
    if (y && Array.isArray(y.kotae) && y.kotae.length === 5) {
      o = {
        kotae: y.kotae.map(function (v, i) { return v !== null && v >= 0 && v < TOI[i][1].length ? +v : null; }),
        youbi: YOUBI[y.youbi] ? +y.youbi : 0,
        jikan: JIKAN[y.jikan] ? +y.jikan : 0,
        aikata: y.aikata >= 0 && y.aikata < 3 ? +y.aikata : 0
      };
    }
  } catch (e) {}
  function oku() { try { sessionStorage.setItem(KAGI, JSON.stringify(o)); } catch (e) {} }
  function memo(i) {
    var v = o.kotae[i];
    return v === null ? null : o.kotae[0] === 3 && MAE[i + '-' + v] || TOI[i][1][v];
  }
  function narabe(ol) {
    ol.textContent = '';
    TOI.forEach(function (t, i) {
      if (!memo(i)) { return; }
      var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('span');
      a.className = 'n'; a.textContent = t[0]; b.className = 'te'; b.textContent = memo(i);
      li.append(a, b); ol.append(li);
    });
    return ol.children.length;
  }

  /* ---- 上の帯のメニュー（スマホ） */
  var ue = id('ue'), men = ue.querySelector('.men'), hoka = [id('honbun'), document.querySelector('footer')];
  function menyu(h) {
    ue.classList.toggle('hiraku', h); men.setAttribute('aria-expanded', h);
    document.documentElement.style.overflow = h ? 'hidden' : '';
    hoka.forEach(function (x) { x.inert = h; });
  }
  men.addEventListener('click', function () { menyu(!ue.classList.contains('hiraku')); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && ue.classList.contains('hiraku')) { menyu(false); men.focus(); } });
  matchMedia('(min-width: 640px)').addEventListener('change', function () { menyu(false); });

  /* ---- 札は、見えたら静かに止まる */
  document.querySelectorAll('[data-miru]').forEach(function (x) {
    if (!('IntersectionObserver' in window)) { x.classList.add('mieta'); return; }
    new IntersectionObserver(function (e, t) { if (e[0].isIntersecting) { t.disconnect(); x.classList.add('mieta'); } }, { rootMargin: '0px 0px -30% 0px' }).observe(x);
  });

  /* ---- 折ってある下の段を開く */
  var ak = id('akeru');
  if (ak) {
    var futa = id('futa'), oya = ak.closest('.memo');
    var takasa = function () { futa.style.height = oya.classList.contains('hiraku') ? futa.firstElementChild.offsetHeight + 'px' : ''; };
    ak.addEventListener('click', function () {
      var h = oya.classList.toggle('hiraku');
      ak.setAttribute('aria-expanded', h);
      ak.textContent = h ? '折りたたむ' : 'あと2件を開く';
      takasa();
      /* 開いた紙が画面の下に隠れる時だけ、見える所まで送る */
      var sita = futa.getBoundingClientRect().top + futa.firstElementChild.offsetHeight + 24 - innerHeight;
      var ue = ak.getBoundingClientRect().top - 90;
      if (h && Math.min(sita, ue) > 0) { scrollBy({ top: Math.min(sita, ue), behavior: still ? 'auto' : 'smooth' }); }
    });
    addEventListener('resize', takasa);
  }

  /* ---- 5つの質問 */
  var form = id('toi-form');
  if (form) {
    var fs = form.querySelectorAll('.toi');
    var kaku = function () {
      fs.forEach(function (f, i) {
        var k = f.querySelector('.kaki'), t = memo(i), p = k.querySelector('p');
        
        var s = t || (o.kotae[i] === null ? '' : 'メモに書かずに、次へ進みます。');
        p.className = t ? 'te' : 's';
        if (p.textContent !== s) { p.textContent = s; }
      });
      var n = narabe(id('memo-ol'));
      id('memo-kara').hidden = n > 0;
      id('memo-insatsu').disabled = !n;
      id('memo-modosu').disabled = o.kotae.every(function (v) { return v === null; });
    };
    form.addEventListener('submit', function (e) { e.preventDefault(); });
    form.addEventListener('change', function (e) {
      o.kotae[Array.prototype.indexOf.call(fs, e.target.closest('.toi'))] = +e.target.value;
      oku(); kaku();
    });
    fs.forEach(function (f, i) { f.querySelectorAll('input').forEach(function (x, j) { x.checked = o.kotae[i] === j; }); });
    id('memo-insatsu').addEventListener('click', function () {
      document.body.classList.add('memo-dake'); window.print(); document.body.classList.remove('memo-dake');
    });
    id('memo-modosu').addEventListener('click', function () {
      o.kotae = [null, null, null, null, null]; oku();
      form.querySelectorAll('input').forEach(function (x) { x.checked = false; });
      kaku();
      fs[0].scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      fs[0].querySelector('input').focus({ preventScroll: true });
    });
    kaku();
  }

  /* ---- 申し込みの確認 */
  var mo = id('moshikomi');
  if (mo) {
    var ka = id('kakunin');
    ['youbi', 'jikan', 'aikata'].forEach(function (k) {
      mo.querySelectorAll('[name="' + k + '"]').forEach(function (x) { x.checked = +x.value === o[k]; });
    });
    mo.addEventListener('change', function (e) { if (e.target.type === 'radio') { o[e.target.name] = +e.target.value; oku(); } });
    /* 書き直したら、前の確認は閉じる（古い内容を残さない） */
    mo.addEventListener('input', function () { ka.hidden = true; });
    form.addEventListener('change', function () { ka.hidden = true; });
    id('memo-modosu').addEventListener('click', function () { ka.hidden = true; });
    mo.addEventListener('submit', function (e) {
      e.preventDefault();
      id('k-hi').textContent = YOUBI[o.youbi] + '　' + JIKAN[o.jikan];
      id('k-ai').textContent = ['相談室で　0円', '電話で　0円', 'ご自宅で　初回相談0円＋出張費3,300円（税込）'][o.aikata];
      id('k-na').textContent = [id('namae').value.trim(), id('tel').value.trim()].filter(Boolean).join('・') || '記入なし';
      id('k-koto').textContent = id('koto').value.trim() || '記入なし';
      var km = id('k-memo'), ol = document.createElement('ol');
      km.textContent = '';
      if (narabe(ol)) { km.append(ol); } else { km.textContent = '当日、相談室で一緒に作れます'; }
      ka.hidden = false;
      ka.querySelector('h2').focus({ preventScroll: true });
      ka.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    });
    id('erabinaosu').addEventListener('click', function () {
      ka.hidden = true;
      mo.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      mo.querySelector('input:checked').focus({ preventScroll: true });
    });
  }
})();
