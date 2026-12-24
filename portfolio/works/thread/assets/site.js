/* 5つの質問と相談メモ・申し込みの確認。
   選んだ内容は、この端末のこのタブの中だけに置く（アドレスに付けない・送信しない） */
(function () {
  'use strict';
  var doc = document.documentElement;
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var id = function (x) {
    return document.getElementById(x);
  };
  var KAGI = 'hodokime-v3';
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
      '預金・不動産・保険・車を、おおよその見当で1枚の表にします。',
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
        kotae: y.kotae.map(function (v, i) {
          return v !== null && v >= 0 && v < TOI[i][1].length ? +v : null;
        }),
        youbi: YOUBI[y.youbi] ? +y.youbi : 0,
        jikan: JIKAN[y.jikan] ? +y.jikan : 0,
        aikata: y.aikata >= 0 && y.aikata < 3 ? +y.aikata : 0
      };
    }
  } catch (e) {}
  function oku() {
    try {
      sessionStorage.setItem(KAGI, JSON.stringify(o));
    } catch (e) {}
  }
  function memo(i) {
    var v = o.kotae[i];
    if (v === null) {
      return null;
    }
    return o.kotae[0] === 3 && MAE[i + '-' + v] || TOI[i][1][v];
  }
  function memoList() {
    return TOI.map(function (t, i) {
      return [t[0], memo(i)];
    }).filter(function (x) {
      return x[1];
    });
  }
  function el(tag, cls, t) {
    var e = document.createElement(tag);
    if (cls) {
      e.className = cls;
    }
    if (t) {
      ire(e, t);
    }
    return e;
  }
  /* 行の途中で割れると読みにくい言葉は、ひとかたまりにして入れる */
  function ire(e, t) {
    e.textContent = '';
    t.split(/(おおよその|「[^」]*」|1枚の|司法書士へ|その他)/).forEach(function (x, i) {
      if (i % 2) {
        var n = document.createElement('span');
        n.className = 'nb';
        n.textContent = x;
        e.append(n);
      } else if (x) {
        e.append(x);
      }
    });
  }
  function narabe(ol) {
    ol.textContent = '';
    memoList().forEach(function (m) {
      var li = el('li');
      li.append(el('span', 'm-na', m[0]), el('span', 'te-ji', m[1]));
      ol.append(li);
    });
  }

  /* ---- スマホの案内 ---- */
  var mb = document.querySelector('.a-btn');
  function tojiru(f) {
    mb.setAttribute('aria-expanded', !!f);
    mb.textContent = f ? '閉じる' : 'メニュー';
  }
  mb.addEventListener('click', function () {
    tojiru(mb.getAttribute('aria-expanded') !== 'true');
  });
  addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mb.getAttribute('aria-expanded') === 'true') {
      tojiru(false);
      mb.focus();
    }
  });
  addEventListener('click', function (e) {
    if (!e.target.closest('.atama')) {
      tojiru(false);
    }
  });

  /* ---- 5つの質問 ---- */
  var form = id('toi-form');
  if (form) {
    var gyo = form.querySelectorAll('.hitokoto');
    var egaku = function (atta) {
      gyo.forEach(function (p, i) {
        var t = memo(i);
        var m = p.querySelector('.h-moji');
        var s = t || (o.kotae[i] === null ? '選ぶと、ここにメモが1行入ります' : 'メモには追加せず次へ進みます');
        if (m.textContent !== s) {
          ire(m, s);
        }
        p.classList.toggle('kaita', !!t);
        m.classList.toggle('te-ji', !!t);
        if (!t || atta === i) {
          p.classList.remove('ima-kaita');
        }
        if (atta === i && t && !still) {
          void p.offsetWidth;
          p.classList.add('ima-kaita');
        }
      });
      var n = memoList().length;
      narabe(id('memo-ol'));
      id('memo-kara').hidden = n > 0;
      id('memo-insatsu').disabled = !n;
      id('memo-modosu').disabled = !o.kotae.some(function (v) {
        return v !== null;
      });
      window.itoMusubu && window.itoMusubu();
    };
    form.addEventListener('change', function (e) {
      var f = e.target.closest('.toi');
      var i = Array.prototype.indexOf.call(form.querySelectorAll('.toi'), f);
      o.kotae[i] = +e.target.value;
      oku();
      egaku(i);
      if (TOI[i][1][o.kotae[i]] === null && e.target.matches(':not(:focus-visible)')) {
        /* とばしたら、次の質問を見える所へ */
        var tsugi = f.nextElementSibling;
        if (tsugi) {
          setTimeout(function () {
            tsugi.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
          }, 420);
        }
      }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
    });
    id('memo-insatsu').addEventListener('click', function () {
      doc.classList.add('memo-dake');
      window.print();
      doc.classList.remove('memo-dake');
    });
    id('memo-modosu').addEventListener('click', function () {
      o.kotae = [null, null, null, null, null];
      oku();
      form.querySelectorAll('input').forEach(function (x) {
        x.checked = false;
      });
      egaku(-1);
      var a = form.querySelector('.toi');
      a.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
      a.querySelector('input').focus({ preventScroll: true });
    });
    form.querySelectorAll('.toi').forEach(function (f, i) {
      f.querySelectorAll('input').forEach(function (x, j) {
        x.checked = o.kotae[i] === j;
      });
    });
    egaku(-1);
  }

  /* ---- トップの、かんたんな確認 ---- */
  var kan = id('kantan');
  if (kan) {
    var ima = function () {
      id('ima').textContent = YOUBI[o.youbi] + 'の' + JIKAN[o.jikan] + 'に、' + ['相談室', '電話', 'ご自宅'][o.aikata] + 'での初回相談（45分・0円）を確認しています。上で作った相談メモはそのまま端末で見返せます。';
    };
    if (o.aikata > 1) {
      o.aikata = 0;
    }
    kan.querySelectorAll('[name="aikata"]').forEach(function (x) {
      x.checked = +x.value === o.aikata;
    });
    kan.querySelectorAll('[name="hi"]').forEach(function (x) {
      x.checked = x.value === YOUBI[o.youbi] + ' ' + JIKAN[o.jikan];
    });
    kan.addEventListener('change', function (e) {
      if (e.target.name === 'hi') {
        var v = e.target.value.split(' ');
        o.youbi = YOUBI.indexOf(v[0]);
        o.jikan = JIKAN.indexOf(v[1]);
      } else {
        o.aikata = +e.target.value;
      }
      oku();
      ima();
    });
    kan.addEventListener('submit', function (e) {
      e.preventDefault();
    });
    ima();
  }

  /* ---- 申し込みの確認 ---- */
  var mo = id('moshikomi');
  if (mo) {
    var ka = id('kakunin');
    ['youbi', 'jikan', 'aikata'].forEach(function (k) {
      mo.querySelectorAll('[name="' + k + '"]').forEach(function (x) {
        x.checked = +x.value === o[k];
      });
    });
    mo.addEventListener('change', function (e) {
      if (e.target.type === 'radio') {
        o[e.target.name] = +e.target.value;
        oku();
      }
    });
    /* 書き直したら、前の確認は閉じる（古い内容を残さない） */
    mo.addEventListener('input', function () {
      ka.hidden = true;
    });
    mo.addEventListener('submit', function (e) {
      e.preventDefault();
      id('k-hi').textContent = YOUBI[o.youbi] + '　' + JIKAN[o.jikan];
      id('k-ai').textContent = ['相談室で　0円', '電話で　0円', 'ご自宅で　初回相談0円＋出張費3,300円（税込）'][o.aikata];
      var na = id('namae').value.trim();
      var tel = id('tel').value.trim();
      id('k-na').textContent = (na || '記入なし') + '・' + (tel || '記入なし');
      if (!na && !tel) {
        id('k-na').textContent = '記入なし';
      }
      id('k-koto').textContent = id('koto').value.trim() || '特になし';
      var km = id('k-memo');
      km.textContent = '';
      if (memoList().length) {
        var ol = el('ol', 'memo-ol');
        narabe(ol);
        km.append(ol);
      } else {
        km.textContent = '当日、相談室で一緒に作れます';
      }
      ka.hidden = false;
      ka.querySelector('h2').focus({ preventScroll: true });
      /* 押した所の横に出る。紙の頭が画面の外なら、頭が見える所まで動かす */
      var ue = ka.getBoundingClientRect().top;
      if (innerWidth <= 1100 || ue < 0) {
        scrollBy({ top: ue - 24, behavior: still ? 'auto' : 'smooth' });
      }
    });
    id('erabinaosu').addEventListener('click', function () {
      ka.hidden = true;
      mo.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      mo.querySelector('input:checked').focus({ preventScroll: true });
    });
  }
})();
