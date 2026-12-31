// ひさし、スマホのメニュー、揚げ物の選び替え、電話のメモ。通信はしない
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], D = document.documentElement;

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
