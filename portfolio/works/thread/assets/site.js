/* 問い・相談メモ・予約。選んだ答えは番号だけを、ページのアドレスの後ろに付けて渡す（保存も送信もしない） */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* [急ぐ順, 次にすること, 理由, だれとするか] */
  var KOTAE = {
    itsu: [
      [1, '市区町村へ、死亡届を出します', '亡くなったことを知った日から7日以内です。葬儀社が代わりに出していることもあるので、先に確かめます。', 'ご家族か葬儀社が、市区町村の窓口へ'],
      [4, '3か月の期限の日を、暦に書きます', '相続するか、放棄するかを決める期限です。財産と借りたお金を、その日までに調べます。調べきれないときは、家庭裁判所に期間を延ばす申し立てもできます。', '申し立てを頼むときは、弁護士か司法書士へ'],
      [5, '終わった手続きに、印をつけます', '3か月の期限を過ぎていても、できることは残っています。済んだ物と残りを分けるところから始めます。', '相談室で一緒に'],
      [9, '通帳と証券の置き場所を、書き出します', 'まだ先の準備なら、金額は要りません。何がどこにあるかだけで、ご家族はずっと楽になります。', 'ご家族で。相談室で一緒に書くこともできます'],
      [1, '亡くなったことを知った日を、確かめます', '期限の多くは、知った日をもとに数えます。はがきや電話の記録が手がかりになります。', '相談室で一緒に']
    ],
    yuigon: [
      [2, '遺言書は、開けずにそのまま持ちます', '自宅で見つけた遺言書は、遅らせずに家庭裁判所へ「検認」を申し立てます。公正証書や、法務局に預けた物なら要りません。', '申し立てを頼むときは、弁護士か司法書士へ'],
      [8, 'ご家族みんなで、分け方を話す準備をします', '遺言書がないときは、相続する人全員の話し合いで決めます。先に、だれが相続する人かを戸籍で確かめます。', '準備は相談室で一緒に。話し合いの代理はできません'],
      [6, '公証役場と法務局に、遺言書があるか聞きます', '家にないと思っても、預けてあることがあります。どちらにも調べてもらう仕組みがあります。', 'ご自身で窓口へ。聞くことは、相談室で書き出します']
    ],
    zaisan: [
      [7, '分かっている物を、一枚の表にします', '預金、家と土地、保険、車。金額は「だいたい」で足ります。', '相談室で一緒に'],
      [7, '書類を、中を読まずに四つの山に分けます', '銀行、保険、役所、それ以外。読むのは、分けた後です。', '相談室で一緒に。90分で8,800円です'],
      [3, '借りたお金を、急いで調べます', '放棄するかを決める期限は、自分のために相続が始まったと知った時から3か月以内です。財産を使う前に、専門家の話を聞きます。', '弁護士か司法書士へ'],
      [7, '通帳と、届いている郵便を集めます', '中身は、いま分からなくてかまいません。集まった物を見ながら、何があるかを書き出します。', '相談室で一緒に']
    ],
    ie: [
      [8, '家と土地の名義を、確かめます', '相続で取得したと知った日から3年以内に、登記の申請が要ります。名義が祖父母のままのこともあります。', '登記の申請は、司法書士へ'],
      null,
      [8, '固定資産税の通知書を、探します', '毎年春に届く書類です。多くの家や土地は、ここに載っています。', 'ご家族で。見つからないときは、相談室で一緒に']
    ],
    hanashi: [
      [9, '決まった分け方を、書いて残します', '話がまとまっているうちに、書面にします。', '書類づくりは、資格のある専門家へ'],
      [8, '話す順番を、先に決めます', '分け方より先に「何があるか」を全員で見ます。その席に、相談員が同席することもできます。', '相談室で一緒に。分け方への意見は言いません'],
      [6, '連絡のとれない人の、今の住所を調べます', '分け方の話し合いには、相続する人全員が要ります。見つからないときの進め方も、あわせて聞きます。', '調べ方は、弁護士か司法書士へ'],
      [8, 'だれと話すことになるかを、書き出します', '相続する人がだれかは、戸籍で確かめます。いまは、分かる名前だけでかまいません。', '相談室で一緒に']
    ]
  };
  /* まだ先の準備のときは、亡くなった後の期限を出さず、いまご家族でできることを出す */
  var MAE = {
    yuigon: [
      [2, '遺言書の置き場所を、ご家族に伝えます', 'どこにあるか、だれが開けるか。公証役場や法務局に預けてあるかも書いておきます。', 'ご家族で'],
      [6, '遺言を書くかどうか、ご本人に聞きます', '書き方には決まりがあります。書くと決めたら、早めに専門家へ。', '公証役場か、弁護士・司法書士へ'],
      [6, '遺言書があるか、ご本人に聞きます', '元気なうちなら、聞くだけで済みます。後から探すと、何か所も回ることになります。', 'ご家族で']
    ],
    zaisan: [
      null,
      null,
      [3, '借りたお金と保証人を、書き出します', '相手と、残りの額と、だれかの保証人になっていないか。ご本人にしか分からないことなので、先に聞いておきます。', 'ご家族で。相談室で一緒に書くこともできます'],
      [7, '届いた郵便を、一年分とっておきます', '銀行、保険、税金の知らせがそろうと、何を持っているかが見えてきます。', 'ご家族で']
    ],
    ie: [
      [7, '家と土地の名義が、いまだれかを見ます', '祖父母のままになっていることがあります。いまのうちなら、事情を知る人に聞けます。', 'ご家族で。登記の申請は、司法書士へ'],
      null,
      null
    ],
    hanashi: [
      [9, '話したことを、紙に残します', '決めた理由も一緒に書いておくと、後で食い違いません。', '相談室で一緒に'],
      [8, '何があるかから、話し始めます', '分け方の話は後にします。家、通帳、保険の順に、ある物だけを一緒に書き出します。', '相談室で一緒に'],
      [5, 'その人の連絡先を、知っている人に聞きます', '話し合いが必要になったとき、いちばん時間がかかる所です。分かるうちに書いておきます。', 'ご家族で'],
      [8, '話しておきたい人の名前を、書き出します', 'まずは、すぐに思い浮かぶ人だけでかまいません。', 'ご家族で']
    ]
  };
  /* 期限の章の、最初の一文 */
  var IMA = [
    'この一週間のことなのですね。いちばん上の輪、死亡届の手前にいます。',
    '3か月以内のことなのですね。二つめの輪、相続の放棄を決める期限の手前にいます。',
    '3か月より前のことなのですね。二つめの輪は過ぎていますが、できることは残っています。',
    'まだ先の準備なのですね。この期限は始まっていませんので、どんな順に来るかだけ眺めてください。',
    'いつのことか分からなくても、大丈夫です。知った日を確かめるところから、一緒に始めます。'
  ];
  var JUN = ['itsu', 'yuigon', 'zaisan', 'ie', 'hanashi'];
  var KAZU = '五四三二一';
  var KARA = [null, null, null, null, null];

  function yomu() {
    var m = /m=([0-4x]{5})/.exec(location.hash);
    return m ? m[1].split('').map(function (c, i) {
      return c === 'x' || +c >= KOTAE[JUN[i]].length ? null : +c;
    }) : KARA.slice();
  }
  var sel = yomu();
  function hitotsu(i) {
    var v = sel[i];
    return v === null ? null : sel[0] === 3 && MAE[JUN[i]] && MAE[JUN[i]][v] || KOTAE[JUN[i]][v];
  }
  function koto() {
    return JUN.map(function (_, i) {
      return hitotsu(i);
    }).filter(Boolean).sort(function (a, b) {
      return a[0] - b[0];
    });
  }
  function kazu() {
    return sel.filter(function (v) {
      return v !== null;
    }).length;
  }
  function moji(tag, cls, t) {
    var e = document.createElement(tag);
    e.className = cls;
    e.textContent = t;
    return e;
  }
  function kaku(ol, list) {
    ol.textContent = '';
    list.forEach(function (k) {
      var li = document.createElement('li');
      li.append(moji('strong', 'suru', k[1]), moji('span', 'wake', k[2]), moji('span', 'dare', k[3]));
      ol.append(li);
    });
  }

  /* 答えを、ほかのページと予約まで持っていく */
  var links = Array.prototype.filter.call(document.querySelectorAll('a[href]'), function (a) {
    var h = a.getAttribute('href');
    return /\.html/.test(h) || a.hasAttribute('data-modoru');
  }).map(function (a) {
    var h = a.getAttribute('href').split('#');
    return [a, h[0], h[1] || ''];
  });
  function motaseru() {
    var m = kazu() ? 'm=' + sel.map(function (v) {
      return v === null ? 'x' : v;
    }).join('') : '';
    links.forEach(function (l) {
      var h = m && l[2] ? l[2] + '&' + m : m || l[2];
      l[0].setAttribute('href', l[1] + (h ? '#' + h : ''));
    });
    if (m && history.replaceState) {
      history.replaceState(null, '', '#' + m);
    } else if (/m=/.test(location.hash) && history.replaceState) {
      history.replaceState(null, '', location.pathname);
    }
    var n = koto().length;
    document.querySelectorAll('[data-kensu]').forEach(function (e) {
      e.hidden = !n;
      e.querySelector('b').textContent = n;
    });
  }
  function tobu() {
    /* 「場所&答え」の形で来たら、その場所へ進む */
    var at = /^#([a-z]+)/.exec(location.hash);
    var e = at && at[1] !== 'm' && document.getElementById(at[1]);
    if (e) {
      e.scrollIntoView();
    }
  }

  var toi = document.getElementById('toi');
  if (toi) {
    var ol = document.getElementById('memo-list');
    var update = function () {
      var n = kazu();
      var list = koto();
      kaku(ol, list);
      ol.hidden = !list.length;
      document.getElementById('memo-kara').hidden = list.length > 0;
      document.getElementById('memo-kara').textContent = n ? '答えていただいた分では、することはありません。ほかの問いも、答えられるものだけどうぞ。' : 'まだ何も書いていません。一つだけでも答えていただくと、することを急ぐ順に書いていきます。';
      document.getElementById('memo-nokori').textContent = n === 5 ? '結び目は、全部ほどけました。' : n ? '結び目は、あと' + KAZU.charAt(n) + 'つ残っています。残したままでも、相談に来ていただけます。' : '';
      document.getElementById('memo-dogu').hidden = !n;
      document.getElementById('ima').textContent = sel[0] === null ? '期限の多くは、亡くなったことや相続を知った日をもとに数えます。' : IMA[sel[0]];
      var koe = document.getElementById('ie-koe');
      koe.textContent = '';
      koe.append.apply(koe, sel[0] === null ? [moji('span', 'pc', '近いものを、'), '一つ選んでください。'] : ['メモに書きました。', moji('span', 'pc', '続きは、糸の先です。')]);
      JUN.forEach(function (k, i) {
        var h = document.getElementById('h-' + k);
        if (!h) {
          return;
        }
        var a = hitotsu(i);
        h.classList.toggle('kaita', sel[i] !== null);
        h.textContent = '';
        if (sel[i] === null) {
          h.append(moji('span', 'kara', '答えていただくと、次にすることをここに書きます。'));
        } else if (a) {
          h.append(moji('span', 'mae', 'メモに書きました'), moji('strong', 'suru', a[1]), moji('span', 'wake', a[2]), moji('span', 'dare', a[3]));
        } else {
          h.append(moji('span', 'mae', 'うかがいました'), moji('strong', 'suru', 'このことで、することはありません'));
        }
      });
      var maki = document.querySelector('[data-ito="maki"]');
      if (maki.getAttribute('data-n') !== String(n)) {
        maki.setAttribute('data-n', n);
        window.itoAgain && window.itoAgain();
      }
      motaseru();
    };
    toi.addEventListener('change', function (e) {
      sel[JUN.indexOf(e.target.name)] = +e.target.value;
      update();
      window.itoKotae && window.itoKotae(e.target.closest('fieldset'), +e.target.value);
    });
    document.getElementById('memo-insatsu').addEventListener('click', function () {
      document.body.classList.add('memo-dake');
      window.print();
      document.body.classList.remove('memo-dake');
    });
    document.getElementById('memo-modosu').addEventListener('click', function () {
      sel = KARA.slice();
      toi.querySelectorAll('input').forEach(function (x) {
        x.checked = false;
      });
      toi.querySelectorAll('fieldset').forEach(function (x) {
        window.itoKotae && window.itoKotae(x, -1);
      });
      update();
      scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
      toi.querySelector('input').focus({ preventScroll: true });
    });
    toi.addEventListener('submit', function (e) {
      e.preventDefault();
    });
    sel.forEach(function (v, i) {
      var x = v !== null && toi.querySelector('input[name="' + JUN[i] + '"][value="' + v + '"]');
      if (x) {
        x.checked = true;
        x.closest('fieldset').setAttribute('data-kotae', v);
      }
    });
    tobu();
    update();
    var mou = document.getElementById('mou');
    mou.hidden = still;
    mou.addEventListener('click', function () {
      window.itoReplay && window.itoReplay();
    });
  } else {
    motaseru();
  }

  /* 予約 */
  var form = document.getElementById('yoyaku');
  if (form) {
    var list2 = koto();
    kaku(document.getElementById('hiki-list'), list2);
    document.getElementById('hiki-list').hidden = !list2.length;
    document.getElementById('hiki-kara').hidden = list2.length > 0;
    var hi = null;
    var btn = form.querySelectorAll('.koyomi button');
    btn.forEach(function (b) {
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        btn.forEach(function (c) {
          c.setAttribute('aria-pressed', c === b);
        });
        hi = b.getAttribute('data-hi');
        document.getElementById('hi-erabi').textContent = hi;
        document.getElementById('hi-erabi').classList.add('kimatta');
        document.getElementById('a-hi').hidden = true;
      });
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var na = form.elements.namae.value.trim();
      var tel = form.elements.tel.value.trim();
      var ng = [];
      [['a-hi', !hi, btn[0]], ['a-na', !na, form.elements.namae], ['a-tel', !/^[0-9]{10,11}$/.test(tel.replace(/[０-９]/g, function (c) {
        return String.fromCharCode(c.charCodeAt(0) - 65248);
      }).replace(/[-‐－ー\s()（）]/g, '')), form.elements.tel]].forEach(function (c) {
        document.getElementById(c[0]).hidden = !c[1];
        if (c[2].tagName === 'INPUT') {
          c[2].setAttribute('aria-invalid', c[1]);
        }
        if (c[1]) {
          ng.push(c[2]);
        }
      });
      if (ng.length) {
        ng[0].focus();
        return;
      }
      var koe = form.elements.hitokoto.value.trim();
      var yo = document.getElementById('yomi');
      yo.textContent = '';
      [hi + 'の' + form.elements.jikan.value + 'に、' + form.elements.basho.value + 'お会いします。', 'お名前は、' + na + 'さん。お電話は、' + tel + 'です。', koe ? '先に伝えたいことは、「' + koe + '」です。' : '', list2.length ? '相談メモを' + list2.length + '件、お持ちいただきます。「' + list2.map(function (k) {
        return k[1];
      }).join('」「') + '」' : '相談メモは、その場で一緒に作ります。'].forEach(function (t) {
        if (t) {
          yo.append(moji('p', '', t));
        }
      });
      var k = document.getElementById('kakunin');
      k.hidden = false;
      document.getElementById('okutta').hidden = true;
      k.querySelector('h2').focus({ preventScroll: true });
      k.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'center' });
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
      btn[0].focus({ preventScroll: true });
    });
  }
})();
