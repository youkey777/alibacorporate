// メニュー、施工事例の見比べ、相談の控え、章の出方。通信はしない
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], D = document.documentElement;

// ── スマホのメニュー（開く・閉じる・Esc・後ろは動かない）
const bt = $('.akeru'), men = $('.men'), ura = [$('main'), $('.shita'), $('.skip')];
const men_ = (on, back = true) => { men.hidden = !on; bt.setAttribute('aria-expanded', on); bt.textContent = on ? '閉じる' : 'メニュー'; D.classList.toggle('aki', on); ura.forEach(e => { e.inert = on; }); if (!on && back) bt.focus({ preventScroll: true }); };
bt.addEventListener('click', () => men_(men.hidden));
addEventListener('keydown', e => { if (e.key === 'Escape' && !men.hidden) men_(false); });
matchMedia('(min-width:700px)').addEventListener('change', m => { if (m.matches && !men.hidden) men_(false, false); });
addEventListener('pageshow', () => { if (!men.hidden) men_(false, false); });

// ── 章の写真が、見えた所で静かに開く
if (!matchMedia('(prefers-reduced-motion:reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('mieta'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('main .e, main figure, .ishi li, .yakusoku h2').forEach(e => { if (e.getBoundingClientRect().top > innerHeight * .95) { e.classList.add('matsu'); io.observe(e); } });
}

// ── 工事の前と後
$$('.kurabe').forEach(k => { const b = $$('button', k); b.forEach(x => x.addEventListener('click', () => { b.forEach(y => y.setAttribute('aria-pressed', y === x)); k.classList.toggle('mae', x.dataset.k === 'mae'); })); });

// ── 相談の控え（どこにも送らない）
const f = $('.fomu form');
if (f) {
  const k = $('.kakunin');
  f.addEventListener('submit', e => {
    e.preventDefault(); const dl = $('dl', k); dl.textContent = '';
    [['種類', f.shu.value], ['場所', f.ba.value], ['広さや本数', f.hi.value], ['時期', f.ji.value], ['お名前', f.na.value], ['連絡先', f.re.value], ['困りごと', f.me.value]].forEach(([a, b]) => { const d = document.createElement('div'), t = document.createElement('dt'), v = document.createElement('dd'); t.textContent = a; v.textContent = b.trim() || '（空のまま）'; d.append(t, v); dl.append(d); });
    f.hidden = true; k.hidden = false; k.scrollIntoView({ block: 'start', behavior: 'instant' }); k.focus({ preventScroll: true });
  });
  // 送信を止める処理が準備できてから、見本の確認ボタンを使えるようにする。
  f.querySelector('button[type=submit]').disabled = false;
  $('button', k).addEventListener('click', () => { k.hidden = true; f.hidden = false; f.scrollIntoView({ block: 'start', behavior: 'instant' }); $('input:checked', f).focus({ preventScroll: true }); });
}
