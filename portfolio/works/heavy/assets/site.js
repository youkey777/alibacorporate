(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // スマホのメニュー
  const mb = $('[data-menu]');
  const set = (on) => {
    mb.setAttribute('aria-expanded', on);
    mb.textContent = on ? '閉じる' : 'メニュー';
    document.body.classList.toggle('hiraku', on);
  };
  mb.addEventListener('click', () => set(mb.getAttribute('aria-expanded') !== 'true'));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('hiraku')) {
      set(false);
      mb.focus();
    }
  });
  addEventListener('pageshow', (e) => e.persisted && set(false));

  // 選んだ物を、次のページの住所に付けて渡す（どこにも保存しない）
  const vals = (f, n) => $$(`[name=${n}]:checked`, f).map((i) => i.value);
  const go = (f, extra = {}) => {
    const q = new URLSearchParams(extra);
    ['job', 'lic', 'day'].forEach((n) => {
      const v = vals(f, n).filter((x) => x !== 'mada');
      if (v.length) q.set(n, v.join('.'));
    });
    const s = q.toString();
    location.href = f.getAttribute('action') + (s ? '?' + s : '');
  };
  const mini = $('[data-mini]');
  if (mini) mini.addEventListener('submit', (e) => {
    e.preventDefault();
    go(mini);
  });

  // 入社月の月給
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
      go(pay);
    });
    calc();
  }

  // 見学と応募の申し込み（確かめる所まで。送らない）
  const form = $('[data-form]');
  if (form) {
    const text = (i) => i.nextElementSibling.textContent;
    const genba = $('[data-genba]');
    const show = () => {
      genba.hidden = vals(form, 'kind')[0] !== 'kengaku';
    };
    const q = new URLSearchParams(location.search);
    const got = [];
    ['kind', 'job', 'lic', 'day'].forEach((n) => {
      (q.get(n) || '').split('.').forEach((v) => {
        const i = v && $$(`[name=${n}]`, form).find((x) => x.value === v);
        if (!i) return;
        i.checked = true;
        if (n !== 'kind') got.push(text(i));
      });
    });
    if (got.length) {
      const p = $('[data-hiki]');
      p.textContent = `前のページで選んだ「${got.join('、')}」をあらかじめ選択しています。`;
      p.hidden = false;
    }
    form.addEventListener('change', show);
    addEventListener('pageshow', show);
    show();
    const step = (k) => {
      $$('[data-step]').forEach((s) => (s.hidden = s.dataset.step !== k));
      const t = $(`[data-step=${k}] ${k === 'ireru' ? 'form' : 'h2'}`);
      scrollTo({ top: k === 'ireru' ? t.getBoundingClientRect().top + scrollY - 24 : 0, behavior: 'instant' });
      if (k === 'ireru') $('input:checked', t).focus({ preventScroll: true });
      else t.focus({ preventScroll: true });
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const pick = (n) => $$(`[name=${n}]:checked`, form).map(text).join('、');
      const val = (n) => $(`[name=${n}]`, form).value.trim();
      const see = vals(form, 'kind')[0] === 'kengaku';
      const L = [['希望する内容', pick('kind')], ['気になる職種', pick('job')]];
      if (see) L.push(['見てみたい現場', pick('genba')]);
      L.push(['持っている資格', pick('lic')], ['見学・面談に行ける曜日', pick('day')], ['希望する時期や日付のメモ', val('toki')], ['お名前', val('namae')], ['電話番号またはメールアドレス', val('renraku')], ['事前に聞いておきたいこと', val('kiku')], ['集合場所', '鈴鳴市 錨町（架空の住所）の車庫'], ['持ち物', '動きやすい服（靴・ヘルメット貸出、履歴書不要）']);
      const dl = $('[data-list]');
      dl.replaceChildren(...L.map(([a, b]) => {
        const d = document.createElement('div');
        const t = document.createElement('dt');
        const v = document.createElement('dd');
        t.textContent = a;
        v.textContent = b || '未記入';
        if (!b) v.className = 'nashi';
        d.append(t, v);
        return d;
      }));
      step('kakunin');
    });
    $$('[data-go]').forEach((b) => b.addEventListener('click', () => step(b.dataset.go)));
  }
})();
