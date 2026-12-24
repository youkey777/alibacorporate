(() => {
  const $ = s => document.querySelector(s);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const yen = n => n.toLocaleString('ja-JP');

  // 入口。並んだ輪切りから、1枚の切り口へ。戻せる
  if (!calm) {
    document.documentElement.classList.add('ugoku');
    const box = $('#iriguchi'), zen = $('#zen'), yori = $('#yori'), moji = $('#moji');
    const ease = (p, a, b) => { const k = Math.min(1, Math.max(0, (p - a) / (b - a))); return k * k * (3 - 2 * k); };
    let last = -1, wait = false;
    const draw = () => {
      wait = false;
      const p = Math.min(1, Math.max(0, scrollY / (box.offsetHeight - innerHeight)));
      if (p === last) return;
      last = p;
      const m = 1 - ease(p, 0, .22);
      moji.style.opacity = m;
      moji.style.visibility = m ? '' : 'hidden';
      zen.style.transform = `scale(${1 + 2.1 * ease(p, 0, .5)})`;
      const y = ease(p, .48, .62);
      zen.style.opacity = 1 - ease(p, .35, .48); // いったん白をはさむ。2枚を濁らせない
      yori.style.opacity = y;
      yori.style.visibility = y ? '' : 'hidden';
      yori.style.transform = `scale(${1.22 - .22 * ease(p, .46, .95)})`;
      zen.style.visibility = y === 1 ? 'hidden' : '';
    };
    const ask = () => { if (!wait) { wait = true; requestAnimationFrame(draw); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', () => { last = -1; ask(); });
    draw();
  }

  // 柄・名入れ・本数は1つの入れ物で持つ
  const WOOD = {
    ho: ['ほお', 14300, 105, '白くて一番軽い木。使ううちに少しずつあめ色になります。'],
    kuri: ['くり', 14300, 110, 'はっきりした木目。使うほど色が深くなります。'],
    sakura: ['さくら', 15400, 110, 'なめらかな手ざわり。赤みが濃く落ち着きます。'],
    kurumi: ['くるみ', 16500, 110, 'こげ茶色の木。使ううちに少し明るくなります。'],
  };
  const NAME = 1100, SHIP = 660;
  const S = { wood: 'ho', name: '', qty: 1, bad: false };
  const total = () => (WOOD[S.wood][1] + (S.name ? NAME : 0)) * S.qty + SHIP;
  const days = () => `ご注文から${S.name ? 10 : 3}日以内`;
  const num = (el, n) => { const [a, b] = yen(n).split(','); const i = document.createElement('i'); i.textContent = ','; el.replaceChildren(a, i, b); };
  function draw() {
    const [n, y, g, t] = WOOD[S.wood];
    document.querySelectorAll('.tsuru img').forEach(i => i.classList.toggle('on', i.dataset.k === S.wood));
    num($('#ne'), y);
    $('#omo').textContent = `約${g}グラム`;
    $('#kawari').textContent = t;
    $('#kan').src = `assets/knife_${S.wood}.webp`;
    $('#kan').alt = `${n}の柄の三徳包丁。${S.name ? `刃の根元に「${S.name}」と入っています。` : ''}`;
    $('#hori').textContent = S.name;
    $('#hori').classList.toggle('nagai', [...S.name].length > 5);
    $('#hon').textContent = `${S.qty}本`;
    $('#heru').disabled = S.qty < 2;
    $('#fueru').disabled = S.qty > 4;
    num($('#go'), total());
    $('#hi').textContent = `${n}の柄${S.qty}本${S.name ? '、名入れあり' : ''}。${days()}に発送します。`;
  }
  document.querySelectorAll('[name=wood]').forEach(r => r.addEventListener('change', () => { S.wood = r.value; draw(); }));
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
    scrollTo({ top: $('.mihonto').getBoundingClientRect().top + scrollY - 40, behavior: calm ? 'auto' : 'smooth' });
    (on ? $('#kakuh') : mei).focus({ preventScroll: true });
  };
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    look();
    if (S.bad) return mei.focus();
    $('#kakul').replaceChildren(...[['柄の木', WOOD[S.wood][0]], ['名入れ', S.name ? `${S.name}（返品不可）` : 'なし'], ['本数', `${S.qty}本`], ['発送目安', days()], ['合計金額', `税込${yen(total())}円（送料込）`]].flatMap(([a, b]) => { const t = document.createElement('dt'), d = document.createElement('dd'); t.textContent = a; d.textContent = b; return [t, d]; }));
    flip(true);
  });
  $('#modoru').addEventListener('click', () => flip(false));
  addEventListener('pageshow', () => { const r = $('[name=wood]:checked'); if (r) S.wood = r.value; look(); });
  look();
})();
