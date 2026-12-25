// ひさし、スマホのメニュー、揚げ物の選び替え、電話のメモ。通信はしない
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], D = document.documentElement;

// ── ひさし: いちばん上では出て、読み進めると巻き取る
const maki = () => D.classList.toggle('susumu', scrollY > 60);
addEventListener('scroll', maki, { passive: true }); maki();

// ── スマホのメニュー（開く・閉じる・Esc・後ろは動かない）
const bt = $('.akeru'), men = $('.men'), ura = [$('main'), $('.shita'), $('.skip')];
const men_ = (on, back = true) => {
  men.hidden = !on; bt.setAttribute('aria-expanded', on); $('span', bt).textContent = on ? '閉じる' : 'メニュー';
  D.classList.toggle('aki', on); ura.forEach(e => { e.inert = on; }); if (!on && back) bt.focus({ preventScroll: true });
};
bt.addEventListener('click', () => men_(men.hidden));
addEventListener('keydown', e => { if (e.key === 'Escape' && !men.hidden) men_(false); });
matchMedia('(min-width:1000px)').addEventListener('change', m => { if (m.matches && !men.hidden) men_(false, false); });
addEventListener('pageshow', () => { if (!men.hidden) men_(false, false); });

// ── 昼の揚げ物: 選ぶと、同じ卓の上で皿が替わる
const hiru = $('.hiru__e');
if (hiru) {
  const ra = $$('.era input'), sara = $$('img', hiru);
  const go = v => {
    sara.forEach((s, i) => { const on = ra[i].value === v; s.classList.toggle('on', on); s.toggleAttribute('aria-hidden', !on); s.loading = 'eager'; });
    $$('.hito [data-n]').forEach(s => { s.hidden = s.dataset.n !== v; });
  };
  ra.forEach(i => i.addEventListener('change', () => go(i.value)));
  addEventListener('pageshow', () => go($('.era input:checked').value));
}

// ── 電話のメモ（どこにも送らない）
const f = $('.memo');
if (f) {
  const kami = $('.dekita'), ji = t => t.replace(/^(\d+):(\d+)$/, (_, h, m) => h + '時' + (m === '00' ? '' : m + '分'));
  f.addEventListener('submit', e => {
    e.preventDefault();
    const a = +f.a.value, k = +f.k.value, o = (n, s) => { $(`[data-o=${n}]`, kami).textContent = s; };
    o('w', `${f.d.value}曜日 ${ji(f.t.value)}`);
    o('p', `大人${a}名` + (k ? `・子ども${k}名（計${a + k}名）` : ''));
    o('k', [f.isu.checked && '子ども用の椅子', f.beb.checked && 'ベビーカーを横に置く'].filter(Boolean).join('・') || '特になし');
    o('n', f.n.value.trim() || '電話でお伝えください');
    f.hidden = true; kami.hidden = false; kami.focus({ preventScroll: true }); kami.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  $('[data-modoru]').onclick = () => { kami.hidden = true; f.hidden = false; f.scrollIntoView({ block: 'start', behavior: 'instant' }); $('input:checked', f).focus({ preventScroll: true }); };
}
