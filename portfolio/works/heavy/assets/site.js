(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // 選んだ物を、次のページの住所に付けて渡す（どこにも保存しない）
  const vals = (f, n) => $$(`[name=${n}]:checked`, f).map((i) => i.value);

  // 入社する月の月給
  const pay = $('[data-pay]');
  if (pay) {
    const calc = () => {
      const y = (n) => $$(`[name=${n}]:checked`, pay).reduce((a, i) => a + +i.dataset.yen, 0);
      const b = y('job');
      const l = y('lic');
      $('[data-sum]').textContent = (b + l).toLocaleString('ja-JP');
      $('[data-base]').textContent = b.toLocaleString('ja-JP');
      $('[data-lic]').textContent = l.toLocaleString('ja-JP');
    };
    pay.addEventListener('change', calc);
    addEventListener('pageshow', calc);
    pay.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = new URLSearchParams();
      ['job', 'lic'].forEach((n) => vals(pay, n).length && q.set(n, vals(pay, n).join('.')));
      location.href = `${pay.getAttribute('action')}?${q}#form`;
    });
    calc();
  }

  // 相談・見学・応募の欄（確かめる所まで。送らない）
  const form = $('[data-form]');
  if (form) {
    const text = (i) => i.nextElementSibling.textContent;
    const genba = $('[data-genba]');
    const show = () => genba && (genba.hidden = vals(form, 'kind')[0] !== 'kengaku');
    const q = new URLSearchParams(location.search);
    const got = [];
    ['kind', 'job', 'lic'].forEach((n) => (q.get(n) || '').split('.').forEach((v) => {
      const i = v && $$(`[name=${n}]`, form).find((x) => x.value === v);
      if (!i) return;
      i.checked = true;
      if (n !== 'kind') got.push(text(i));
    }));
    if (got.length) {
      $('[data-hiki]').textContent = `前のページで選んだ「${got.join('、')}」を、先に選んであります。`;
      $('[data-hiki]').hidden = false;
    }
    form.addEventListener('change', show);
    addEventListener('pageshow', show);
    show();
    const step = (k) => {
      $$('[data-step]').forEach((s) => (s.hidden = s.dataset.step !== k));
      const t = $(`[data-step=${k}] ${k === 'ireru' ? 'input' : 'h3'}`);
      $('#form').scrollIntoView({ block: 'start', behavior: 'instant' });
      t.focus({ preventScroll: true });
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      $('[data-list]').replaceChildren(...$$('[data-ran]', form).filter((r) => !r.hidden).map((r) => {
        const v = r.matches('fieldset') ? $$(':checked', r).map(text).join('、') : $('input, textarea', r).value.trim();
        const d = document.createElement('div');
        const a = document.createElement('dt');
        const b = document.createElement('dd');
        a.textContent = r.dataset.ran;
        b.textContent = v || '未記入';
        if (!v) b.className = 'nashi';
        d.append(a, b);
        return d;
      }));
      step('kakunin');
    });
    $$('[data-go]').forEach((b) => b.addEventListener('click', () => step(b.dataset.go)));
  }
})();
