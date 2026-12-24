// 選んだ柄・名入れ・本数は1つの入れ物で持ち、柄の章・完成見本・総額・確認で同じ物を出す
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const yen = n => n.toLocaleString('ja-JP');
  const WOOD = { ho: ['ほお', 14300, 105], kuri: ['くり', 14300, 110], sakura: ['さくら', 15400, 110], kurumi: ['くるみ', 16500, 110] };
  const NAME = 1100;
  const SHIP = 660;
  const S = { wood: 'ho', name: '', qty: 1, bad: false };

  // 2 断面。0 = 厚みを落とさない形、1 = アオナの刃。1ミリ = 横66.6・たて7
  const CX = 85;
  const Y = mm => 96 + mm * 7;
  const X = (mm, s) => CX + s * mm * 33.3;
  const shape = t => {
    const mid = 1.8 + (0.7 - 1.8) * t;
    const kata = 1.8 + (0.42 - 1.8) * t;
    const ky = 46 - kata / 2 / Math.tan(Math.PI / 12);
    const p = s => [[1.8, 0], [mid, 36], [kata, ky]].map(([w, y]) => `${X(w, s).toFixed(1)} ${Y(y).toFixed(1)}`);
    if (t < .5) { const q = s => [[1.8, 0], [1.8 + (mid - 1.8) * ky / 36, ky]].map(([w, y]) => `${X(w, s).toFixed(1)} ${Y(y).toFixed(1)}`); return `M${q(-1).join('L')}L${CX} ${Y(46)}L${q(1).reverse().join('L')}Z`; }
    return `M${p(-1).join('L')}L${CX} ${Y(46)}L${p(1).reverse().join('L')}Z`;
  };
  $('#moto').setAttribute('d', shape(0));
  $('#sa').setAttribute('d', shape(0));
  $('#ha').setAttribute('d', shape(1));
  if (!calm && 'IntersectionObserver' in window) {
    $('#ha').setAttribute('d', shape(0));
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting) return;
      o.disconnect();
      const t0 = performance.now() + 200;
      (function f(t) {
        const k = Math.min(1, Math.max(0, (t - t0) / 1200));
        $('#ha').setAttribute('d', shape(1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(f);
      })(performance.now());
    }, { threshold: .4 }).observe($('.danmen svg'));
  }

  // 3 切り口
  const kiri = $('#kiri');
  const yoru = $('#yoru');
  const say = t => { $('#live').textContent = t; };
  $$('[name=yasai]').forEach(r => r.addEventListener('change', () => {
    kiri.dataset.v = r.value;
    $$('.kaisetsu').forEach(p => { p.hidden = p.dataset.v !== r.value; });
    say(r.value === 'tomato' ? 'トマトの切り口の写真に切り替えました。' : '長ねぎの切り口の写真に切り替えました。');
  }));
  yoru.addEventListener('click', () => {
    const on = kiri.classList.toggle('chikai');
    yoru.setAttribute('aria-pressed', on);
    yoru.textContent = on ? '全体を見る' : '切り口を近くで見る';
    say(on ? '切り口を近くで見る実寸に近い写真に切り替えました。' : 'まな板と包丁の全体写真に戻しました。');
  });

  // 5・6 柄、名入れ、本数、総額
  const rows = l => l.map(([a, b, c]) => { const d = document.createElement('div'); if (c) d.className = c; const t = document.createElement('dt'); t.textContent = a; const v = document.createElement('dd'); v.textContent = b; d.append(t, v); return d; });
  const total = () => (WOOD[S.wood][1] + (S.name ? NAME : 0)) * S.qty + SHIP;
  const days = () => (S.name ? 'ご注文から10日以内' : 'ご注文から3日以内');
  function draw() {
    const [n, y, g] = WOOD[S.wood];
    $$('[name=wood],[name=wood2]').forEach(r => { r.checked = r.value === S.wood; });
    $('#ima').textContent = `選択中：${n}の柄（税込${yen(y)}円・重さ約${g}グラム）`;
    const k = $('#kan');
    k.src = `assets/knife_${S.wood}.webp`;
    k.alt = `選んだ${n}の柄をつけたアオナの三徳包丁の全体写真。${S.name ? '刃の根元近くに刻印の位置が示されています。' : ''}`;
    $('#hori').textContent = S.name;
    $('#kanji').textContent = `${n}の柄／名入れ：${S.name ? `「${S.name}」` : 'なし'}／${S.qty}本`;
    $('#hon').textContent = `${S.qty}本`;
    $('#heru').disabled = S.qty < 2;
    $('#fueru').disabled = S.qty > 4;
    $('#kin').replaceChildren(...rows([[`三徳包丁（${n}）`, `${yen(y)}円 × ${S.qty}本`], ...(S.name ? [['名入れ', `1,100円 × ${S.qty}本`]] : []), ['送料', '660円（全国一律・税込）'], ['合計（税込）', `${yen(total())}円`, 'go'], ['発送の目安', `${days()}に発送`]]));
  }
  $$('[name=wood],[name=wood2]').forEach(r => r.addEventListener('change', () => { S.wood = r.value; draw(); }));
  const mei = $('#mei');
  const look = () => {
    const v = mei.value.trim();
    S.bad = [...v].length > 8 || !/^[ぁ-ゖァ-ヺーA-Za-zＡ-Ｚａ-ｚ]*$/.test(v);
    S.name = S.bad ? '' : v;
    mei.setAttribute('aria-invalid', S.bad);
    $('#mei-e').textContent = S.bad ? 'ひらがな・カタカナ・ローマ字で8文字以内にしてください。' : '';
    draw();
  };
  mei.addEventListener('input', e => { if (!e.isComposing) look(); });
  mei.addEventListener('compositionend', look);
  mei.addEventListener('change', look);
  $('#heru').addEventListener('click', () => { S.qty = Math.max(1, S.qty - 1); draw(); });
  $('#fueru').addEventListener('click', () => { S.qty = Math.min(5, S.qty + 1); draw(); });
  const flip = on => {
    $('#ran').hidden = on;
    $('#kaku').hidden = !on;
    const go = $('#kumi').getBoundingClientRect().top + scrollY - 12;
    scrollTo({ top: go, behavior: calm ? 'auto' : 'smooth' });
    (on ? $('#kakuh') : $('[name=wood2]:checked')).focus({ preventScroll: true });
  };
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    look();
    if (S.bad) return mei.focus();
    $('#kakul').replaceChildren(...rows([['柄の木', WOOD[S.wood][0]], ['名入れ', S.name ? `「${S.name}」（返品不可）` : 'なし'], ['本数', `${S.qty}本`], ['発送目安', days()], ['合計金額（税込・送料込）', `${yen(total())}円`, 'go']]));
    flip(true);
  });
  $('#modoru').addEventListener('click', () => flip(false));
  // 前に入れた物が残って開かれた時も、画面と中身をそろえる
  addEventListener('pageshow', () => { const r = $('[name=wood]:checked'); if (r) S.wood = r.value; look(); });
  look();
})();
