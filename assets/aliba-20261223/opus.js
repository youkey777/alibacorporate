/* しごと下層4ページ・opus案の動き */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = t => t < .5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2;
const once = (el, fn, margin = '0px 0px -18% 0px') => {
  if (!el) return;
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); fn(el); } }, { rootMargin: margin });
  io.observe(el);
};
const tween = (ms, step, done) => {
  if (calm) { step(1); done?.(); return () => {}; }
  let id, t0 = performance.now();
  const f = t => { const k = Math.min(1, (t - t0) / ms); step(k); k < 1 ? id = requestAnimationFrame(f) : done?.(); };
  id = requestAnimationFrame(f);
  return () => cancelAnimationFrame(id);
};
$$('.fold, .fig, .isle, .flow-body').forEach(el => once(el, e => e.classList.add('is-on')));

/* 選ぶボタンの共通部分（クリックと矢印キー） */
const tabset = (list, onPick) => {
  const btns = $$('[role=tab]', list);
  const pick = (i, focus) => {
    btns.forEach((b, n) => { b.setAttribute('aria-selected', n === i); b.tabIndex = n === i ? 0 : -1; });
    btns.forEach((b, n) => document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-on', n === i));
    if (focus) btns[i].focus();
    onPick(i);
  };
  btns.forEach((b, i) => {
    b.addEventListener('click', () => pick(i));
    b.addEventListener('keydown', e => {
      const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (d) { e.preventDefault(); pick((i + d + btns.length) % btns.length, true); }
    });
  });
  return pick;
};

/* ---------- Web: スクロールで入口へ近づく ---------- */
const arch = $('.oh-arch');
if (arch && !calm) {
  const f = () => arch.style.setProperty('--in', clamp(scrollY / 700, 0, 1).toFixed(3));
  addEventListener('scroll', f, { passive: true }); f();
}

/* ---------- AI: 3つの折り紙を結ぶ線 ---------- */
const flight = $('.flight');
if (flight) {
  const draw = () => {
    const box = flight.getBoundingClientRect();
    const p = $$('[data-stop]', flight).map(e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top]; });
    let d = `M${p[0]}`;
    for (let i = 1; i < p.length; i++) {
      const [x0, y0] = p[i - 1], [x1, y1] = p[i], h = (y1 - y0) * .55;
      d += `C${x0},${y0 + h} ${x1},${y1 - h} ${x1},${y1}`;
    }
    $('.flight-line path').setAttribute('d', d);
  };
  new ResizeObserver(draw).observe(flight);
}

/* ---------- AI: 散らばった紙が、鳥のつまみで片づく ---------- */
const stage = $('.desk-stage');
if (stage) {
  const NS = 'http://www.w3.org/2000/svg', N = 12;
  const C = { w: '#ffffff', c: '#fdf3dc', d: '#24408f', g: '#3a7fae', m: '#a9cbb0', p: '#dbe9dc', b: '#24408f', s: '#bcd8f1', o: '#f7a877', y: '#f5cf55' };
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  /* 片づいた形: x, y, 幅, 高さ, 角の丸み, 色, 傾き */
  const rows = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const tidy = [
    [[320, 226, 470, 372, 26, 'w'], ...rows(7, i => { const h = [64, 96, 82, 128, 112, 164, 196][i]; return [152 + i * 56, 380 - h / 2, 34, h, 12, i === 6 ? 'o' : i > 3 ? 'g' : 'm']; }), [186, 92, 128, 46, 23, 'p'], [330, 92, 128, 46, 23, 'p'], [462, 92, 104, 46, 23, 'p'], [548, 52, 48, 48, 24, 'y']],
    [...rows(9, i => [118 + (i / 3 | 0) * 202 + (i % 3 - 1) * 26, 176 + (i % 3) * 12, 96, 142, 10, i % 3 === 1 ? 'c' : 'w', (i % 3 - 1) * 9]), ...rows(3, i => [118 + i * 202, 306, 176, 148, 22, ['g', 'b', 'o'][i]])],
    [[452, 220, 220, 424, 40, 'd'], [452, 220, 198, 402, 30, 'w'], [452, 110, 168, 78, 18, 'o'], [452, 200, 168, 62, 18, 'p'], [452, 272, 168, 62, 18, 'p'], [452, 360, 168, 56, 28, 'g'], ...rows(6, i => [176, 340 - i * 24, 190, 112, 14, ['s', 'w', 'c', 'w', 's', 'w'][i], (i % 2 ? 2 : -2)])],
    rows(12, i => { const r = i / 3 | 0, y = 40 + r * 104, k = i % 3; return k === 0 ? [210, y, 300, 48, 24, 'w'] : k === 1 ? [420, y + 50, 290, 48, 24, r % 2 ? 'b' : 'g'] : [598, y + 50, 40, 40, 20, 'y']; }),
    [[320, 220, 480, 408, 26, 'w'], [206, 150, 196, 212, 20, 's'], [206, 122, 74, 74, 37, 'o'], [430, 66, 200, 28, 14, 'd'], ...rows(5, i => [i === 4 ? 392 : 430, 112 + i * 30, i === 4 ? 124 : 200, 12, 6, 'm']), [320, 296, 420, 12, 6, 'p'], [320, 322, 420, 12, 6, 'p'], [320, 376, 420, 52, 26, 'g']],
    rows(12, i => { const c = i / 4 | 0, x = 112 + c * 208, k = i % 4, big = c === 1 ? 1 : .9; return k === 0 ? [x, 220, 188 * big, 356 * big, 24, ['s', 'o', 'p'][c]] : k === 1 ? [x + [30, 0, -34][c], [140, 172, 200][c], [70, 108, 58][c], [70, 108, 58][c], 54, ['y', 'c', 'o'][c]] : k === 2 ? [x + [-20, 0, 14][c], [272, 282, 266][c], [104, 128, 112][c], [70, 58, 84][c], [35, 29, 14][c], ['g', 'b', 'm'][c]] : [x, 220 + 142 * big, 120 * big, 16, 8, c === 1 ? 'w' : 'w']; })
  ];
  const tick = (x, y, c = '#14181f') => `<path d="M${x - 8},${y}l6,7 11,-13" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ln = (x, y, w, c, o = 1, t = 7) => `<path d="M${x},${y}h${w}" stroke="${c}" stroke-width="${t}" stroke-linecap="round" opacity="${o}"/>`;
  const deco = [
    [186, 330, 462].map((x, i) => ln(x - 38, 92, [70, 56, 44][i], C.g, .7)).join('') + tick(548, 52),
    [118, 320, 522].map(x => ln(x - 58, 268, 62, '#fff', .9) + ln(x - 58, 288, 38, '#fff', .55)).join(''),
    ln(386, 96, 84, '#fff') + ln(386, 118, 124, '#fff', .75) + [190, 262].map(y => ln(386, y, 60, C.g, .8) + ln(386, y + 20, 112, C.m, .9)).join('') + ln(420, 360, 64, '#fff'),
    [0, 1, 2, 3].map(r => ln(88, 40 + r * 104, [170, 128, 196, 146][r], C.m, .8) + ln(302, 90 + r * 104, [180, 206, 150, 190][r], '#fff', .85) + tick(597, 90 + r * 104)).join(''),
    ln(268, 376, 104, '#fff'),
    `<rect x="215" y="31" width="210" height="378" rx="34" stroke="${C.g}" stroke-width="5"/>` + `<circle cx="424" cy="44" r="21" fill="${C.d}"/>` + tick(423, 44, '#fff')
  ];
  const rnd = (a, b) => { const x = Math.sin(a * 91.7 + b * 47.3) * 43758.5; return x - Math.floor(x); };
  const messy = c => rows(N, i => {
    const col = i % 4, row = i / 4 | 0;
    return [92 + col * 152 + (rnd(c, i) - .5) * 96, 86 + row * 132 + (rnd(i, c + 3) - .5) * 80, 84 + rnd(i, c) * 26, 106 + rnd(c + 1, i) * 24, 8, ['w', 'c', 'w', 's'][(i + c) % 4], (rnd(i + 5, c) - .5) * 92];
  });
  stage.innerHTML = rows(N, i => `<g><rect stroke="#14181f" stroke-opacity=".13"/><path stroke="#a4b1c4" stroke-width="5" stroke-linecap="round"/></g>`).join('') + '<g class="deco"></g>';
  const gs = $$('g', stage).slice(0, N), rect = gs.map(g => g.firstChild), mark = gs.map(g => g.lastChild), top = $('.deco', stage);
  const norm = a => a.map(p => ({ v: [p[0], p[1], p[2], p[3], p[4], p[6] || 0], f: hex(C[p[5]]) }));
  let from = norm(messy(0)), to = norm(tidy[0]), cur = [], p = 1, stop = () => {};
  const mix = (a, b, t) => ({ v: a.v.map((x, k) => lerp(x, b.v[k], t)), f: a.f.map((x, k) => lerp(x, b.f[k], t)) });
  const paint = (i, s, ink) => {
    const [x, y, w, h, r, a] = s.v;
    gs[i].setAttribute('transform', `translate(${x.toFixed(1)},${y.toFixed(1)}) rotate(${a.toFixed(1)})`);
    for (const [k, v] of Object.entries({ x: -w / 2, y: -h / 2, width: w, height: h, rx: Math.min(r, w / 2, h / 2) })) rect[i].setAttribute(k, v.toFixed(1));
    rect[i].setAttribute('fill', `rgb(${s.f.map(Math.round)})`);
    mark[i].setAttribute('d', `M${-w * .3},${-h * .24}h${w * .5}M${-w * .3},${-h * .04}h${w * .6}M${-w * .3},${h * .16}h${w * .34}`);
    mark[i].setAttribute('opacity', ink);
    cur[i] = s;
  };
  const track = $('.lever-track'), input = $('.lever input');
  const wave = t => 12 * Math.sin(t * Math.PI * 2);
  $('path', track).setAttribute('d', 'M' + rows(41, i => `${i * 10},${(24 - wave(i / 40)).toFixed(1)}`).join('L'));
  const show = v => {
    p = v;
    for (let i = 0; i < N; i++) {
      const t = ease(clamp(v * 1.55 - i / N * .55, 0, 1)), s = mix(from[i], to[i], t);
      s.v[1] -= Math.sin(t * Math.PI) * 46;
      paint(i, s, 1 - clamp(t * 2.2, 0, 1));
    }
    top.style.opacity = clamp((v - .88) / .12, 0, 1);
    track.style.setProperty('--p', v);
    track.style.setProperty('--by', (-wave(v)).toFixed(1) + 'px');
    input.value = Math.round(v * 100);
    input.setAttribute('aria-valuetext', v < .5 ? 'これまで' : 'AIで');
  };
  const run = (ms = 1900) => { stop = tween(ms, k => show(ease(k))); };
  const load = i => {
    stop();
    const start = cur.map(s => s), next = norm(messy(i));
    top.style.opacity = 0;
    const p0 = p;
    stop = tween(620, k => {
      const e = ease(k);
      next.forEach((n, j) => paint(j, mix(start[j], n, e), e));
      track.style.setProperty('--p', lerp(p0, 0, e)); track.style.setProperty('--by', (-wave(lerp(p0, 0, e))).toFixed(1) + 'px');
    }, () => { from = next; to = norm(tidy[i]); top.innerHTML = deco[i]; run(); });
  };
  let ready = false;
  const pick = tabset($('.desk-tabs'), i => ready && load(i));
  pick(0); ready = true; top.innerHTML = deco[0];
  show(calm ? 1 : 0);
  let touched = false;
  input.addEventListener('input', () => { touched = true; stop(); show(input.value / 100); });
  once(stage, () => { if (!touched) run(2400); }, '0px 0px -34% 0px');
}

/* ---------- Web: 幅を変えられる見本ページ ---------- */
const demo = $('.demo');
if (demo) {
  const MAX = 880, MIN = 340, fit = $('.demo-fit'), grip = $('.grip'), size = $('.demo-size');
  let w = MAX, s = 1, stop = () => {};
  const set = v => {
    w = clamp(v, MIN, MAX);
    demo.style.setProperty('--w', w.toFixed(1));
    size.textContent = w > 640 ? 'パソコンの幅' : w > 460 ? 'タブレットの幅' : 'スマホの幅';
    grip.setAttribute('aria-valuenow', Math.round(w));
    grip.setAttribute('aria-valuetext', size.textContent);
  };
  // 見本の高さが変わっても、同じ描画中に親のサイズを再計算しない。
  const fitDemo = () => {
    s = Math.min(1.12, fit.clientWidth / MAX);
    demo.style.setProperty('--s', s);
  };
  fitDemo();
  new ResizeObserver(() => {
    if (Math.min(1.12, fit.clientWidth / MAX) !== s) requestAnimationFrame(fitDemo);
  }).observe(fit);
  grip.addEventListener('pointerdown', e => {
    stop(); grip.setPointerCapture(e.pointerId);
    const x0 = e.clientX, w0 = w;
    const mv = ev => set(w0 + (ev.clientX - x0) * 2 / s);
    grip.addEventListener('pointermove', mv);
    grip.addEventListener('lostpointercapture', () => grip.removeEventListener('pointermove', mv), { once: true });
  });
  grip.addEventListener('keydown', e => {
    const d = { ArrowLeft: -40, ArrowDown: -40, ArrowRight: 40, ArrowUp: 40, Home: -MAX, End: MAX }[e.key];
    if (d) { e.preventDefault(); stop(); set(w + d); }
  });
  const btns = $$('.studio-list button');
  let chosen = false;
  const go = k => {
    demo.dataset.stage = k;
    btns.forEach(b => { const on = b.dataset.to === k; b.setAttribute('aria-pressed', on); b.closest('article').classList.toggle('is-on', on); });
  };
  btns.forEach(b => b.addEventListener('click', () => {
    chosen = true; go(b.dataset.to);
    if (innerWidth < 1024) demo.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'center' });
  }));
  set(MAX);
  once(demo, () => {
    if (chosen) return;
    if (calm) return go('design');
    setTimeout(() => {
      if (chosen) return;
      go('design');
      const a = w; stop = tween(2600, k => set(a - Math.sin(k * Math.PI) * 300));
    }, 1300);
  }, '0px 0px -40% 0px');
}

/* ---------- SNS: 投稿の束。写真を押すとハート、横に払うと次の投稿 ---------- */
const hearts = (host, n = 7) => {
  if (calm) return;
  const w = host.offsetWidth;
  for (let i = 0; i < n + 1; i++) {
    const h = document.createElement('span');
    h.className = i ? 'sn-pop is-small' : 'sn-pop';
    h.innerHTML = '<svg aria-hidden="true"><use href="#sn-heart"></use></svg>';
    host.append(h);
    const dx = (i / n - .55) * w * .78, dy = -w * (.2 + (i * 47 % 80) / 320), r = (i % 2 ? 1 : -1) * (10 + i * 4);
    const move = i
      ? [{ transform: 'translate(-50%,-50%) scale(.2)', opacity: 1 }, { transform: `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px)) scale(1) rotate(${r}deg)`, opacity: 1, offset: .6 }, { transform: `translate(calc(-50% + ${dx * 1.15}px), calc(-50% + ${dy - w * .1}px)) scale(.7) rotate(${r}deg)`, opacity: 0 }]
      : [{ transform: 'translate(-50%,-50%) scale(0) rotate(-16deg)', opacity: 1 }, { transform: 'translate(-50%,-50%) scale(1.22) rotate(4deg)', opacity: 1, offset: .24 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .38 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .72 }, { transform: 'translate(-50%,-74%) scale(.8)', opacity: 0 }];
    h.animate(move, { duration: i ? 1050 + i * 45 : 950, delay: i ? 90 : 0, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'both' }).finished.then(() => h.remove());
  }
};
const deck = $('.deck');
if (deck) {
  const cards = $$('.post', deck), n = cards.length;
  let top = 0, busy = false, own = false;
  const lay = () => cards.forEach((c, i) => { const d = (i - top + n) % n; c.dataset.d = d; c.inert = d > 0; });
  const like = (c, on = true) => {
    $('.post-like', c).setAttribute('aria-pressed', on);
    if (on) hearts($('.post-photo', c));
  };
  /* 前の投稿は払った方へ抜け、束のいちばん後ろへ戻る */
  const next = (x, y, from = 'none') => {
    if (busy) return;
    const c = cards[top];
    // 縦に並ぶ画面では説明文の領域へカードを飛ばさない。
    const stacked = matchMedia('(max-width:767px)').matches;
    if (x === undefined) x = stacked ? -deck.parentElement.clientWidth : -30;
    y = stacked ? 0 : (y ?? -620);
    top = (top + 1) % n;
    c.style.transform = '';
    if (calm) return lay();
    busy = true; c.classList.add('is-leaving'); lay();
    c.animate([{ transform: from === 'none' ? 'rotate(-3deg)' : from }, { transform: `translate(${x}px, ${y}px) rotate(${x > 0 ? 16 : -14}deg)` }], { duration: 480, easing: 'cubic-bezier(.5,0,.8,.5)' }).finished.then(() => {
      c.classList.remove('is-leaving');
      c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420 });
      $('.post-like', c).setAttribute('aria-pressed', false);
      busy = false;
    });
  };
  let p0 = null, dx = 0, dy = 0;
  deck.addEventListener('pointerenter', () => { own = true; });
  deck.addEventListener('focusin', () => { own = true; });
  $$('.post-like', deck).forEach(b => b.addEventListener('click', () => like(b.closest('.post'), b.getAttribute('aria-pressed') !== 'true')));
  deck.addEventListener('pointerdown', e => {
    own = true;
    if (busy || e.target.closest('button')) return;
    p0 = [e.clientX, e.clientY]; dx = dy = 0;
    deck.setPointerCapture(e.pointerId);
  });
  deck.addEventListener('pointermove', e => {
    if (!p0) return;
    dx = e.clientX - p0[0]; dy = e.clientY - p0[1];
    if (Math.hypot(dx, dy) > 6) { cards[top].classList.add('is-held'); cards[top].style.transform = `translate(${dx}px, ${dy * .5}px) rotate(${-3 + dx * .05}deg)`; }
  });
  const drop = e => {
    if (!p0) return;
    p0 = null;
    const c = cards[top], at = c.style.transform;
    c.classList.remove('is-held');
    if (e.type === 'pointerup' && Math.hypot(dx, dy) <= 6) {
      const r = c.getBoundingClientRect();
      if (e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom) like(c);
    } else if (e.type === 'pointerup' && Math.abs(dx) > 56) next(Math.sign(dx) * 720, dy, at);
    else c.style.transform = '';
  };
  deck.addEventListener('pointerup', drop); deck.addEventListener('pointercancel', drop);
  lay();
  /* 触られるまでの見本: ハートがついて、次の投稿へ。2周したら止まる */
  if (!calm) {
    let step = 0, seen = true;
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; }).observe(deck);
    const id = setInterval(() => {
      if (own || step >= n * 4) return clearInterval(id);
      if (!seen || document.hidden) return;
      step++ % 2 ? next() : like(cards[top]);
    }, 1900);
  }
}

/* ---------- SNS: 曜日を押すと、投稿がスマホの画面へ飛んで並ぶ ---------- */
const week = $('.week');
if (week) {
  const days = $$('.day', week), cells = $$('.cell', week), say = $('.week-say');
  const on = b => b.getAttribute('aria-pressed') === 'true';
  const cellOf = b => cells.find(c => c.dataset.i === b.dataset.i);
  const count = () => {
    const n = days.filter(on).length;
    say.firstChild.textContent = n ? `週${n}回` : 'お休みの週';
    say.lastChild.textContent = n === 0 ? '曜日を押して、投稿を入れてみてください。' : n < 3 ? '少なめから、ゆっくり始める形です。' : n < 6 ? '続けやすいペースです。' : 'にぎやかです。続けられる量か、一緒に見直しましょう。';
  };
  const place = b => {
    const cell = cellOf(b), old = new Map(cells.filter(c => !c.hidden).map(c => [c, c.getBoundingClientRect()]));
    cell.hidden = !on(b);
    if (calm) return;
    old.forEach((r, c) => {
      if (c.hidden) return;
      const q = c.getBoundingClientRect(), x = r.left - q.left, y = r.top - q.top;
      if (x || y) c.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.22,.8,.24,1)' });
    });
    if (!on(b)) return;
    const a = $('.pic', b).getBoundingClientRect(), z = cell.getBoundingClientRect(), fly = $('.pic', cell).cloneNode(true);
    fly.classList.add('is-flying');
    Object.assign(fly.style, { left: z.left + scrollX + 'px', top: z.top + scrollY + 'px', width: z.width + 'px', height: z.height + 'px' });
    document.querySelector('main').append(fly);
    const box = fly.offsetParent.getBoundingClientRect();
    fly.style.left = z.left - box.left + 'px'; fly.style.top = z.top - box.top + 'px';
    cell.classList.add('is-waiting');
    const x = a.left - z.left, y = a.top - z.top, s = a.width / z.width;
    fly.animate([
      { transform: `translate(${x}px, ${y}px) scale(${s})` },
      { transform: `translate(${x * .45}px, ${y * .45 - 70}px) scale(${Math.max(s, 1) * 1.12}) rotate(5deg)`, offset: .5 },
      { transform: 'none' }
    ], { duration: 720, easing: 'cubic-bezier(.4,.1,.2,1)' }).finished.then(() => {
      fly.remove(); cell.classList.remove('is-waiting');
      cell.animate([{ transform: 'scale(.9)' }, { transform: 'scale(1.06)', offset: .5 }, { transform: 'none' }], { duration: 340 });
    });
  };
  days.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', !on(b)); count(); place(b); }));
  count();
  /* 画面に入ったら、決めておいた4つが順に並ぶところを見せる */
  if (!calm) {
    const first = days.filter(on);
    let touched = false;
    first.forEach(b => { cellOf(b).hidden = true; });
    week.addEventListener('pointerdown', () => { touched = true; }, { once: true });
    once($('.profile', week), () => first.forEach((b, i) => setTimeout(() => { if (on(b)) place(b); }, touched ? 0 : 200 + i * 420)), '0px 0px -25% 0px');
  }
}

/* ---------- ゲーム: 端末をめくって選ぶ ---------- */
const shelf = $('.shelf');
if (shelf) {
  const phones = $$('.phone', shelf), n = phones.length;
  /* 選んだゲームごとの、うしろの地の色 */
  const TINT = ['#e9e6f8', '#f6e6d8', '#dcebf8', '#fbe6da', '#fdebd0', '#eeebe6'];
  let now = 0;
  const place = (at, silent) => phones.forEach((el, i) => {
    let d = i - at; d = ((d + n / 2) % n + n) % n - n / 2;
    const a = Math.abs(d), gap = el.offsetWidth * 1.12;
    el.style.transform = `translate(${d * gap}px, ${a * a * 26}px) rotate(${d * 6}deg) scale(${1 - Math.min(a, 2) * .1})`;
    el.style.opacity = clamp(3.1 - a, 0, 1);
    el.style.zIndex = 10 - Math.round(a * 2);
    el.classList.toggle('is-on', a < .5);
  });
  const pick = tabset($('.icons'), i => { now = i; place(i); shelf.parentElement.style.setProperty('--shelf', TINT[i] || phones[i].dataset.tint); });
  pick(0);
  addEventListener('resize', () => place(now));
  let x0 = null, dx = 0;
  shelf.addEventListener('pointerdown', e => { x0 = e.clientX; dx = 0; });
  addEventListener('pointermove', e => {
    if (x0 === null) return;
    dx = e.clientX - x0;
    if (Math.abs(dx) > 6) { shelf.classList.add('is-drag'); place(now - dx / (phones[0].offsetWidth * 1.12)); }
  });
  const up = e => {
    if (x0 === null) return;
    x0 = null; shelf.classList.remove('is-drag');
    if (Math.abs(dx) > 6) { const m = -Math.round(dx / (phones[0].offsetWidth * 1.12)) || (Math.abs(dx) > 40 ? -Math.sign(dx) : 0); pick(((now + m) % n + n) % n); }
    else if (e.type === 'pointerup') { const b = document.elementFromPoint(e.clientX, e.clientY)?.closest('.phone'); if (b) pick(+b.dataset.i); }
  };
  addEventListener('pointerup', up); addEventListener('pointercancel', up);
}
const chara = $('.chara');
chara?.addEventListener('click', () => {
  if (!calm) chara.animate([{ transform: 'none' }, { transform: 'scale(1.12,.84)', offset: .14 }, { transform: 'translateY(-150px) rotate(180deg)', offset: .5 }, { transform: 'rotate(360deg)', offset: .84 }, { transform: 'rotate(360deg) scale(1.1,.88)', offset: .91 }, { transform: 'rotate(360deg)' }], { duration: 950, easing: 'cubic-bezier(.3,.6,.4,1)' });
});
