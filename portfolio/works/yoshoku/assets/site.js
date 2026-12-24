// 皿の選び替えと、電話のメモ。通信はしない
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

// ── 皿を替える: 同じ場所で、皿ごと替わる
const kae = $('.kae');
if (kae) {
  const names = $$('.era input').map(i => i.value), sara = $$('img', kae);
  const go = v => {
    sara.forEach((s, i) => { const on = names[i] === v; s.classList.toggle('on', on); s.toggleAttribute('aria-hidden', !on); });
    $$('.hito [data-n]').forEach(s => { s.hidden = s.dataset.n !== v; });
  };
  $$('.era input').forEach(i => i.addEventListener('change', () => go(i.value)));
  addEventListener('pageshow', () => go($('.era input:checked').value));
  // 近づいたら3皿とも先に読む（押した時に空の皿を見せない）
  new IntersectionObserver((v, o) => v.some(x => x.isIntersecting) && (o.disconnect(), sara.forEach(i => { i.loading = 'eager'; i.decode?.().catch(() => {}); })), { rootMargin: '900px' }).observe(kae);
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
    o('k', [f.isu.checked && '子ども椅子', f.beb.checked && 'ベビーカー横付け'].filter(Boolean).join('・') || '特になし');
    o('n', f.n.value.trim() || '電話でお伝えください');
    f.hidden = true; kami.hidden = false; kami.focus({ preventScroll: true }); kami.scrollIntoView({ block: 'center', behavior: 'instant' });
  });
  $('[data-modoru]').onclick = () => { kami.hidden = true; f.hidden = false; f.scrollIntoView({ block: 'start', behavior: 'instant' }); $('input:checked', f).focus({ preventScroll: true }); };
}
