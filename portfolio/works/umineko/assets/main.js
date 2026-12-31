(() => {
  const D = [6, 13, 20, 27], $ = s => document.querySelector(s), all = s => [...document.querySelectorAll(s)];
  // 日にちのタイルを、先頭と予約台の2か所へ同じ形で置く
  all('.days').forEach(f => D.forEach(d => f.insertAdjacentHTML('beforeend',
    `<label><input type="radio" name="day-${f.dataset.days}" value="${d}"><span><b class="n"><small>2/</small>${d}</b><em>土</em></span></label>`)));
  let day = null;
  const yen = () => 4800 + 1800 * (kids() - 1), kids = () => +$('[name=kids]:checked').value;
  const draw = () => {
    all('.days input').forEach(i => i.checked = +i.value === day);
    $('#golabel').textContent = day ? `2月${day}日で予約へ` : '日を選んで予約へ';
    if (day) $('#err').textContent = '';
    $('#who').textContent = `大人1人・子ども${kids()}人`;
    $('#yen').textContent = yen().toLocaleString('ja-JP');
  };
  document.addEventListener('change', e => {
    if (e.target.name?.startsWith('day-')) day = +e.target.value;
    draw();
  });
  $('#pick').addEventListener('submit', e => e.preventDefault());
  $('#form').addEventListener('submit', e => {
    e.preventDefault();
    if (!day) { $('#err').textContent = '先に、行く日を選んでください'; $('#form .days input').focus(); return; }
    $('#dt').textContent = `2月${day}日（土）10:00–12:30`;
    $('#dsum').textContent = `大人1人・子ども${kids()}人　${yen().toLocaleString('ja-JP')}円（税込）`;
    $('#dal').textContent = `食物アレルギー: ${$('[name=allergy]').value.trim() || '記入なし'}`;
    $('#done').showModal();
  });
  $('#close').addEventListener('click', () => $('#done').close());
  $('#done').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
  draw();

  // 動きは1か所だけ: 読んでいる所に合わせて、黄色い線がアジの頭からしっぽへ進む
  const run = $('.run'), knife = $('.knife');
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const mv = () => {
      const r = run.getBoundingClientRect(), wide = innerWidth >= 900;
      const p = wide ? (innerHeight * .75 - r.top) / (innerHeight * .7) : (innerHeight * .5 - r.top) / r.height;
      knife.style.setProperty('--p', Math.min(1, Math.max(0, p)));
      knife.style.opacity = p > 0 && p < 1 ? 1 : 0;
    };
    addEventListener('scroll', mv, { passive: true }); addEventListener('resize', mv); mv();
  }
})();
