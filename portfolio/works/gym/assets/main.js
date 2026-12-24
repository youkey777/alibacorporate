// 日時を選ぶと、控えの見本にすぐ出す。どこにも送らない・保存しない
(() => {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const HEI = ['17:30', '19:00', '20:30', '21:30'];           // 平日
  const DONICHI = ['10:00', '11:30', '14:00', '15:30', '17:00']; // 土日
  const HI = ['月', '火', '水', '木', '金', '土', '日'];
  const MONO = ['ウェア上下', '室内シューズ', 'グローブ', '手首の布', 'タオル'];
  const DEN = ['打たれるのが怖い', 'ひとりでの参加で緊張している', '運動が久しぶり', '年齢が気になる'];
  const FUN = 60;
  const form = $('#form'), oku = {hei: '19:00', do: '10:00'};
  let hi = '金', sumi = false;
  const kind = h => '土日'.includes(h) ? 'do' : 'hei';
  const owari = t => { const [h, m] = t.split(':').map(Number), n = h * 60 + m + FUN; return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0'); };

  $('#hi').innerHTML = HI.map(h => h === '木'
    ? '<span class="erabu yasumi">木<small>定休</small></span>'
    : `<label class="erabu"><input type="radio" name="hi" value="${h}" aria-label="${h}曜"${h === hi ? ' checked' : ''}>${h}</label>`).join('');
  $('#mono').innerHTML = MONO.map(m => `<label class="chek"><input type="checkbox" name="mono" value="${m}" checked>${m}<em>0円</em></label>`).join('');
  $('#den').innerHTML = DEN.map(m => `<label class="chek"><input type="checkbox" name="den" value="${m}">${m}</label>`).join('');

  function jikan() {
    const k = kind(hi);
    $('#ji').innerHTML = (k === 'do' ? DONICHI : HEI).map(t => `<label class="erabu"><input type="radio" name="ji" value="${t}"${t === oku[k] ? ' checked' : ''}>${t}</label>`).join('');
  }
  const kaku = (id, t) => {
    const e = $(id);
    if (e.textContent === t) return;
    const hajimete = !e.textContent;
    e.textContent = t;
    if (hajimete) return;
    e.classList.remove('kawari'); void e.offsetWidth; e.classList.add('kawari');
  };
  const tick = n => $$(`[name=${n}]:checked`).map(e => e.value);
  function miseru() {
    const t = oku[kind(hi)], mono = tick('mono'), den = tick('den');
    kaku('#o_toki', `${hi}曜 ${t}〜${owari(t)}`);
    kaku('#o_mono', mono.join('、') || 'すべてご持参');
    kaku('#o_den', den.join('、') || '特になし');
    kaku('#o_na', form.namae.value.trim() || '記入なし');
    kaku('#o_ren', form.renraku.value.trim() || '記入なし');
    $('#ima').innerHTML = `<span>${hi}曜 ${t}〜${owari(t)}</span><span>${mono.length ? '貸出' + mono.length + '点' : 'すべてご持参'}</span><span>1,650円</span>`;
  }
  function modosu() { // 確認の前の見た目に戻す
    sumi = false;
    $('#sumi').hidden = true; $('#modoru').hidden = true;
    $('#kotowari').hidden = false; $('#kaku').hidden = false;
  }
  const machigai = () => {
    const v = form.renraku.value.normalize('NFKC').trim();
    const ok = !v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || /^\+?[\d\-() ]+$/.test(v) && v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 13;
    form.renraku.setAttribute('aria-invalid', !ok);
    $('#ayamari').textContent = ok ? '' : '電話番号かメールアドレスの形を確かめてください。空欄でも確認できます。';
    return !ok;
  };
  form.addEventListener('change', e => {
    if (e.target.name === 'hi') { hi = e.target.value; jikan(); }
    if (e.target.name === 'ji') oku[kind(hi)] = e.target.value;
    if (e.target.name === 'renraku') machigai();
    if (sumi) modosu();
    miseru();
  });
  form.addEventListener('input', e => {
    if (e.target.type !== 'text') return;
    if (e.target.name === 'renraku' && $('#ayamari').textContent) machigai();
    if (sumi) modosu();
    miseru();
  });
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (machigai()) { form.renraku.focus(); return; }
    miseru();
    sumi = true;
    $('#sumi').hidden = false; $('#modoru').hidden = false;
    $('#kotowari').hidden = true; $('#kaku').hidden = true;
    $('#kami').focus({preventScroll: true});
    const r = $('#sumi').getBoundingClientRect();
    if (r.bottom > innerHeight || r.top < 0) $('#sumi').scrollIntoView({block: 'center'});
  });
  $('#modoru').addEventListener('click', () => {
    modosu();
    const x = $('[name=hi]:checked');
    x.focus({preventScroll: true});
    $('#hi').scrollIntoView({block: 'center'});
  });
  jikan(); modosu(); miseru();

  // 60分の布は、見える所に来たら1回だけほどける
  const nuno = $('.nuno');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    nuno.classList.add('mada');
    new IntersectionObserver((l, o) => l.forEach(x => { if (x.isIntersecting) { nuno.classList.replace('mada', 'ugoku'); o.disconnect(); } }), {threshold: .8}).observe(nuno);
  }
  // 今読んでいる章を、上の札に出す
  const links = $$('.fuda nav a'), sho = links.map(a => $(a.getAttribute('href')));
  const koko = () => {
    let n = -1;
    sho.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .45) n = i; });
    links.forEach((a, i) => { a.classList.toggle('ima-koko', i === n); i === n ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'); });
  };
  let q = 0;
  addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; koko(); }); }, {passive: true});
  koko();
})();
