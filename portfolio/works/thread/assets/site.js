/* 質問・相談メモ・予約。選んだ内容は番号だけをページのアドレスの後ろに付けて渡す（保存も送信もしない） */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var menu = document.getElementById('menu');
  var michi = document.getElementById('michi');
  if (menu) {
    menu.addEventListener('click', function () {
      var on = michi.classList.toggle('aita');
      menu.setAttribute('aria-expanded', on);
      menu.textContent = on ? 'とじる' : 'メニュー';
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && michi.classList.contains('aita')) {
        menu.click();
        menu.focus();
      }
    });
  }

  /* [急ぐ順, 次にすること, 理由や窓口] */
  var KOTAE = {
    itsu: [
      [1, '市区町村へ、死亡届を出す', '亡くなったことを知った日から7日以内。葬儀社が代わりに出していることもあるので、先に確かめます。'],
      [4, '三か月の期限の日を、暦に書く', '相続するか、放棄するかを決める期限です。財産と借りたお金を、その日までに調べます。調べきれないときは、家庭裁判所に期間を延ばす申し立てもできます。'],
      [5, '終わった手続きに、印をつける', '三か月の期限を過ぎていても、できることは残っています。済んだ物と残りを分けるところから始めます。'],
      [9, '通帳と証券の、置き場所を書き出す', 'まだ先の準備なら、金額は要りません。何がどこにあるかだけで、家族はずっと楽になります。']
    ],
    yuigon: [
      [2, '遺言書は、開けずにそのまま持つ', '自宅で見つけた遺言書は、遅らせずに家庭裁判所へ「検認」を申し立てます。公正証書や、法務局に預けた物なら要りません。'],
      [8, '家族みんなで分け方を話す準備をする', '遺言書がないときは、相続する人全員の話し合いで決めます。先に、だれが相続する人かを戸籍で確かめます。'],
      [6, '遺言書があるか、公証役場と法務局に聞く', '家にないと思っても、預けてあることがあります。どちらにも調べてもらう仕組みがあります。']
    ],
    zaisan: [
      [7, '分かっている物を、一枚の表にする', '預金・家と土地・保険・車。金額は「だいたい」で足ります。'],
      [7, '書類を、中を読まずに四つの山に分ける', '銀行、保険、役所、それ以外。読むのは、分けた後です。相談室で一緒に分けられます。'],
      [3, '借りたお金を、急いで調べる', '放棄するかを決める期限は、自分のために相続が始まったと知った時から三か月以内です。財産を使う前に、弁護士か司法書士へつなぎます。']
    ],
    ie: [
      [8, '家と土地の、名義を確かめる', '相続で取得したと知った日から3年以内に、登記の申請が要ります。名義が祖父母のままのこともあります。'],
      null,
      [8, '固定資産税の通知書を探す', '毎年春に届く書類です。家や土地があれば、ここに載っています。']
    ],
    hanashi: [
      [9, '決まった分け方を、書いて残す', '話がまとまっているうちに、書面にします。書類づくりは、資格のある人へつなぎます。'],
      [8, '話す順番を、先に決める', '分け方より先に「何があるか」を全員で見ます。その席に、相談員が同席することもできます。'],
      [6, '連絡のとれない人の、今の住所を調べる', '分け方の話し合いには、相続する人全員が要ります。調べ方と、見つからないときの進め方を専門家に聞きます。']
    ]
  };
  /* まだ先の準備のときは、亡くなった後の期限を出さず、いま家族でできることを出す */
  var MAE = {
    yuigon: [
      [2, '遺言書の置き場所を、家族に伝える', 'どこにあるか、だれが開けるか。公証役場や法務局に預けてあるかも書いておきます。'],
      [6, '遺言を書くかどうか、本人に聞く', '書き方には決まりがあります。書くと決めたら、公証役場か専門家につなぎます。'],
      [6, '遺言書があるか、本人に聞く', '元気なうちなら、聞くだけで済みます。後から探すと、何か所も回ることになります。']
    ],
    zaisan: [
      null,
      null,
      [3, '借りたお金と保証人を、書き出す', '相手と、残りの額と、だれかの保証人になっていないか。本人にしか分からないことなので、先に聞いておきます。']
    ],
    ie: [
      [7, '家と土地の名義が、いまだれかを見る', '祖父母のままになっていることがあります。いまのうちなら、事情を知る人に聞けます。'],
      null,
      null
    ],
    hanashi: [
      [9, '話したことを、紙に残す', '決めた理由も一緒に書いておくと、後で食い違いません。'],
      [8, '何があるかから、話し始める', '分け方の話は後にします。家、通帳、保険の順に、ある物だけを一緒に書き出します。'],
      [5, 'その人の連絡先を、知っている人に聞く', '話し合いが必要になったとき、いちばん時間がかかる所です。分かるうちに書いておきます。']
    ]
  };
  var JUN = ['itsu', 'yuigon', 'zaisan', 'ie', 'hanashi'];

  function yomu() {
    var m = /m=([0-9x]{5})/.exec(location.hash);
    return m ? m[1].split('').map(function (c) {
      return c === 'x' ? null : +c;
    }) : [null, null, null, null, null];
  }
  function koto(sel) {
    var out = [];
    sel.forEach(function (v, i) {
      var mae = sel[0] === 3 && MAE[JUN[i]] && MAE[JUN[i]][v];
      var k = v === null ? null : mae || KOTAE[JUN[i]][v];
      if (k) {
        out.push(k);
      }
    });
    return out.sort(function (a, b) {
      return a[0] - b[0];
    });
  }
  function kaku(ol, list) {
    ol.textContent = '';
    list.forEach(function (k) {
      var li = document.createElement('li');
      var b = document.createElement('b');
      var s = document.createElement('span');
      b.textContent = k[1];
      s.textContent = k[2];
      li.append(b, s);
      ol.append(li);
    });
  }
  var kata = function (sel) {
    return sel.map(function (v) {
      return v === null ? 'x' : v;
    }).join('');
  };

  var toi = document.getElementById('toi');
  if (toi) {
    var sel = yomu();
    var ol = document.getElementById('memo-list');
    var kara = document.getElementById('memo-kara');
    var nokori = document.getElementById('memo-nokori');
    var iku = document.getElementById('memo-iku');
    var saki = iku.getAttribute('href');
    var update = function () {
      var list = koto(sel);
      kaku(ol, list);
      var n = sel.filter(function (v) {
        return v !== null;
      }).length;
      kara.hidden = list.length > 0;
      kara.textContent = n === 0 ? 'まだ白紙です。答えられるものから、どうぞ。' : 'これについては、することはありません。ほかも選んでみてください。';
      ol.hidden = list.length === 0;
      nokori.textContent = n === 0 ? '結び目は、あと五つ。' : n < 5 ? '結び目は、あと' + '五四三二一'.charAt(n) + 'つ。急ぐ物から順に並べています。' : '全部ほどけました。急ぐ物から順に並べています。';
      iku.textContent = list.length ? 'このメモで予約へ進む' : 'メモなしで予約へ進む';
      iku.href = n ? saki + '#m=' + kata(sel) : saki;
      document.getElementById('memo-insatsu').hidden = list.length === 0;
      document.getElementById('memo-modosu').hidden = n === 0;
    };
    toi.addEventListener('change', function (e) {
      var i = JUN.indexOf(e.target.name);
      sel[i] = +e.target.value;
      window.itoKnot(e.target.closest('.toi').querySelector('[data-ito]'), true);
      update();
    });
    document.getElementById('memo-insatsu').addEventListener('click', function () {
      document.body.classList.add('memo-dake');
      window.print();
      document.body.classList.remove('memo-dake');
    });
    document.getElementById('memo-modosu').addEventListener('click', function () {
      sel = [null, null, null, null, null];
      toi.querySelectorAll('input').forEach(function (x) {
        x.checked = false;
      });
      toi.querySelectorAll('[data-ito]').forEach(function (x) {
        window.itoKnot(x, false);
      });
      update();
      toi.querySelector('input').focus();
    });
    sel.forEach(function (v, i) {
      if (v !== null) {
        var x = toi.querySelector('input[name="' + JUN[i] + '"][value="' + v + '"]');
        if (x) {
          x.checked = true;
          x.closest('.toi').querySelector('[data-ito]').setAttribute('data-open', '1');
        }
      }
    });
    update();
  }
  var mou = document.getElementById('mou');
  if (mou) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      mou.hidden = true;
    }
    mou.addEventListener('click', function () {
      window.itoReplay();
    });
  }

  /* 予約 */
  var form = document.getElementById('yoyaku');
  if (form) {
    var s2 = yomu();
    var list2 = koto(s2);
    if (list2.length) {
      kaku(document.getElementById('hiki-list'), list2);
      document.getElementById('hiki-kara').hidden = true;
      document.querySelectorAll('a[data-modoru]').forEach(function (a) {
        a.href = a.getAttribute('href').replace('#kiku', '#m=' + kata(s2));
      });
    }
    var hi = null;
    var hiran = document.getElementById('hi-erabi');
    form.querySelectorAll('.koyomi button').forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        form.querySelectorAll('.koyomi button').forEach(function (c) {
          c.setAttribute('aria-pressed', c === b);
        });
        hi = b.getAttribute('data-hi');
        hiran.textContent = hi + 'を選んでいます。';
        document.getElementById('a-hi').hidden = true;
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var na = form.elements.namae.value.trim();
      var tel = form.elements.tel.value.trim();
      var ng = [];
      [['a-hi', !hi, form.querySelector('.koyomi button')], ['a-na', !na, form.elements.namae], ['a-tel', !/^[0-9]{10,11}$/.test(tel.replace(/[０-９]/g, function (c) {
        return String.fromCharCode(c.charCodeAt(0) - 65248);
      }).replace(/[-‐－ー\s()（）]/g, '')), form.elements.tel]].forEach(function (c) {
        document.getElementById(c[0]).hidden = !c[1];
        if (c[1]) {
          ng.push(c[2]);
        }
      });
      if (ng.length) {
        ng[0].focus();
        return;
      }
      var rows = [['日', hi], ['時間', form.elements.jikan.value], ['会い方', form.elements.basho.value], ['お名前', na], ['電話', tel], ['先に伝えたいこと', form.elements.hitokoto.value.trim() || 'なし'], ['持っていく相談メモ', list2.length ? list2.map(function (k) {
        return k[1];
      }).join('／') : 'なし（その場で一緒に作ります）']];
      var dl = document.getElementById('kaku-dl');
      dl.textContent = '';
      rows.forEach(function (r) {
        var d = document.createElement('div');
        var a = document.createElement('dt');
        var b = document.createElement('dd');
        a.textContent = r[0];
        b.textContent = r[1];
        d.append(a, b);
        dl.append(d);
      });
      var k = document.getElementById('kakunin');
      k.hidden = false;
      document.getElementById('okutta').hidden = true;
      var h = k.querySelector('h2');
      h.focus({ preventScroll: true });
      k.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    });
    /* 書き直したら、前の確認は閉じる（古い内容のまま進めない） */
    ['input', 'click'].forEach(function (t) {
      form.addEventListener(t, function (e) {
        if (t === 'input' || e.target.closest('.koyomi button')) {
          document.getElementById('kakunin').hidden = true;
        }
      });
    });
    document.getElementById('okuru').addEventListener('click', function () {
      document.getElementById('okutta').hidden = false;
    });
    document.getElementById('naosu').addEventListener('click', function () {
      form.scrollIntoView({ block: 'start' });
      form.querySelector('.koyomi button').focus({ preventScroll: true });
    });
  }
})();
