// ペカリ: 左右の色と仕上げ・塗り回数・肌・買う本数を1か所で持ち、入口から注文まで同じ物を使う
const COLORS = [['ichigo', 'いちご'], ['anzu', 'あんず'], ['momo', 'もも'], ['tsutsuji', 'つつじ'], ['bekko', 'べっこう'], ['budo', 'ぶどう']];
const NOTE = ['まっすぐな明るい赤', '日なたのような明るい橙', '素の唇になじむやわらかな桃色', '青みを含んだ冴えた紅', '赤みを帯びた落ち着いた茶', '深みのある濃い紫'];
const FINS = ['つや', 'うるみ', 'マット'];
const SIDE = ['左', '右'];
const E = 'assets/e/';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion:reduce)');
const S = { slot: [{ c: 0, f: 0 }, { c: 0, f: 2 }, { c: 2, f: 0 }], side: 0, step: 0, coat: 1, skin: 1, order: [0, 1], q: 0, cut: .5, touched: false };
const nm = s => `${COLORS[s.c][1]}　${FINS[s.f]}`;
const id = s => `${COLORS[s.c][0]}_${s.f}`;
const say = t => { $('#live').textContent = t; };
const load = src => { const m = new Image(); m.src = src; return m.decode().catch(() => {}); };
const press = (list, fn) => list.forEach((b, i) => b.setAttribute('aria-pressed', !!fn(b, i)));

// ---- 塗り面。変えた側だけ、新しい色が境目から外へ一気に塗られる
const men = $('#men');
const hon = $('#hon');
const pic = (n, cls = '') => `<picture class="${cls}"><source media="(min-aspect-ratio:7/10)" srcset="${E}pc_${n}.webp"><img src="${E}sp_${n}.webp" alt="" draggable="false"></picture>`;
const wide = matchMedia('(min-aspect-ratio:7/10)');
let turn = [0, 0];
async function paint(i, now) {
  const s = S.slot[i];
  const box = $(`.gawa[data-s="${i}"]`);
  const n = ++turn[i];
  const p = wide.matches ? 'pc' : 'sp';
  await Promise.all([load(`${E}${p}_${id(s)}.webp`), load(`${E}bon_${id(s)}.webp`), s.f ? 0 : load(`${E}${p}_${COLORS[s.c][0]}_k.webp`)]);
  if (n !== turn[i]) return;
  const old = [...box.children];
  const el = document.createElement('div');
  el.className = 'sou';
  el.innerHTML = pic(id(s)) + (s.f ? '' : pic(`${COLORS[s.c][0]}_k`, 'k'));
  box.append(el);
  hon.children[i].src = `${E}bon_${id(s)}.webp`;
  const done = () => old.forEach(o => o.remove());
  if (now || calm.matches) return done();
  const c = S.cut * 100;
  const a = el.animate(i ? [{ clipPath: `polygon(${c}% 0,${c}% 0,${c - 14}% 100%,${c - 14}% 100%)` }, { clipPath: `polygon(${c}% 0,116% 0,100% 100%,${c - 14}% 100%)` }] : [{ clipPath: `polygon(${c + 14}% 0,${c + 14}% 0,${c}% 100%,${c}% 100%)` }, { clipPath: `polygon(0% 0,${c + 14}% 0,${c}% 100%,-16% 100%)` }], { duration: 620, easing: 'cubic-bezier(.25,.5,.25,1)' });
  a.onfinish = done;
}

// ---- 境目。口紅をつまむか、面をなぞると動く。つやの側だけ、光が一緒に動く
let prog = 0;
function place() {
  const w = men.clientWidth;
  men.style.setProperty('--cut', `${S.cut * 100}%`);
  men.style.setProperty('--hx', `${S.cut * w}px`);
  men.style.setProperty('--k', Math.min(1, Math.abs(S.cut - .5) * 3.2).toFixed(3));
  hon.setAttribute('aria-valuenow', Math.round(S.cut * 100));
  hon.setAttribute('aria-valuetext', `左の${nm(S.slot[0])}が${Math.round(S.cut * 100)}パーセント`);
}
const cut = v => { S.cut = Math.min(.88, Math.max(.12, v)); place(); };
{
  let x0 = null, c0 = 0, on = false;
  men.addEventListener('pointerdown', e => { if (e.button) return; x0 = e.clientX; c0 = S.cut; on = false; S.touched = true; });
  addEventListener('pointermove', e => {
    if (x0 === null) return;
    if (!on) { if (Math.abs(e.clientX - x0) < 4) return; on = true; try { men.setPointerCapture(e.pointerId); } catch {} }
    cut(c0 + (e.clientX - x0) / men.clientWidth);
  });
  const up = e => {
    if (x0 !== null && !on && e.type === 'pointerup' && prog > .6) { const x = e.clientX / men.clientWidth; if (!e.target.closest('.hon')) side(x > S.cut ? 1 : 0); }
    x0 = null;
  };
  addEventListener('pointerup', up);
  addEventListener('pointercancel', up);
}
hon.addEventListener('keydown', e => {
  const d = { ArrowLeft: -.04, ArrowDown: -.04, ArrowRight: .04, ArrowUp: .04 }[e.key];
  if (d) { e.preventDefault(); S.touched = true; cut(S.cut + d); }
  if (e.key === 'Home' || e.key === 'End') { e.preventDefault(); cut(e.key === 'Home' ? 0 : 1); }
});
// 送ると、入口の言葉が消え、口紅が見える所まで上がる
const ban = $('#ban');
const goal = () => $('#kura').offsetHeight - innerHeight;
function scroll() {
  const h = men.clientHeight;
  const b = ban.offsetHeight;
  prog = Math.min(1, Math.max(0, scrollY / goal()));
  const hh = hon.offsetHeight;
  const y0 = (h - hh) * (h > innerWidth ? .47 : .46);
  const y1 = h - innerHeight + Math.max(24, (innerHeight - b) * .12);
  men.style.setProperty('--hy', `${y0 + (y1 - y0) * prog}px`);
  const o = Math.max(0, 1 - prog * 2.4);
  $('#iri').style.setProperty('--iri', o.toFixed(3));
  $('#iri').style.visibility = o ? '' : 'hidden';
  place();
}
addEventListener('scroll', scroll, { passive: true });
addEventListener('resize', scroll);

// ---- 選ぶ所。色を選んだら、同じ場所が仕上げに替わる
const toi = $('#toi');
const nade = (c, f) => `<img src="${E}nade_${COLORS[c][0]}_${f}.webp" alt="" width="330" height="210">`;
function ask(el, step, s, move) {
  const html = step
    ? `<div class="mai fin">${FINS.map((t, i) => `<button type="button" data-fin="${i}" aria-pressed="${i === s.f}">${nade(s.c, i)}<span>${t}</span></button>`).join('')}<button type="button" class="back" data-back>色を選び直す</button></div>`
    : `<div class="mai">${COLORS.map((c, i) => `<button type="button" data-col="${i}" aria-label="${c[1]}（${NOTE[i]}）" aria-pressed="${i === s.c}">${nade(i, s.f)}<span>${c[1]}</span></button>`).join('')}</div>`;
  const old = el.firstElementChild;
  if (!move || !old || calm.matches) { el.innerHTML = html; return; }
  old.classList.add('out');
  setTimeout(() => { el.innerHTML = html; const m = el.firstElementChild; m.classList.add('in'); m.offsetWidth; m.classList.remove('in'); if (document.activeElement === document.body) $('[aria-pressed=true]', m)?.focus({ preventScroll: true }); }, 260);
}
function side(i) {
  if (S.side !== i) S.step = 0;
  S.side = i;
  words();
  ask(toi, S.step, S.slot[i]);
}
function words() {
  $$('.iriNa button').forEach((b, i) => { b.textContent = nm(S.slot[i]); });
  $$('#na button').forEach((b, i) => { b.textContent = nm(S.slot[i]); b.setAttribute('aria-pressed', i === S.side); b.setAttribute('aria-label', `${SIDE[i]}を変える ${nm(S.slot[i])}`); });
  const same = S.slot[0].c === S.slot[1].c && S.slot[0].f === 0 && S.slot[1].f === 2;
  // 明るい色を選んで上へ戻った時も、白い字が読めるように
  $('#iri').classList.toggle('usui', S.slot.slice(0, 2).some(s => s.c === 1 || s.c === 2));
  $('#h1').innerHTML = same ? '<span>同じ色の口紅、</span><span>つやとマット。</span>' : '<span>口紅の色と</span><span>仕上げを比べる</span>';
}
$$('[data-go]').forEach((b, i) => b.addEventListener('click', () => { S.touched = true; side(i); scrollTo({ top: goal(), behavior: calm.matches ? 'auto' : 'smooth' }); $$('#na button')[i].focus({ preventScroll: true }); }));
$$('#na button').forEach((b, i) => b.addEventListener('click', () => side(i)));
let wait = 0;
toi.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const s = S.slot[S.side];
  clearTimeout(wait);
  if (b.dataset.col) {
    s.c = +b.dataset.col;
    press($$('[data-col]', toi), x => x === b);
    say(`${SIDE[S.side]}を${COLORS[s.c][1]}に変えました。`);
    S.step = 1;
    load(`${E}${wide.matches ? 'pc' : 'sp'}_${COLORS[s.c][0]}_1.webp`);
    wait = setTimeout(() => ask(toi, 1, s, true), 760);
  } else if (b.dataset.fin) {
    s.f = +b.dataset.fin;
    press($$('[data-fin]', toi), x => x === b);
    say(`${SIDE[S.side]}の仕上げを${FINS[s.f]}に変えました。`);
  } else { S.step = 0; ask(toi, 0, s, true); return; }
  words(); paint(S.side); strokes(S.side); arm(); buy();
});

// ---- 塗り回数
const nuri = $('#nuri');
function strokes(i) {
  const n = id(S.slot[i]);
  $$('.suji')[i].innerHTML = `<img src="${E}nuri_${n}_1.webp" alt="" loading="lazy"><img class="ni" src="${E}nuri_${n}_2.webp" alt="" loading="lazy">`;
  $('#hada').setAttribute('aria-label', `肌の上に、左は${nm(S.slot[0])}、右は${nm(S.slot[1])}を${S.coat}回塗った見本です。`);
}
function coat(n) {
  S.coat = n;
  nuri.dataset.coat = n;
  press($$('[data-coat]', nuri), b => +b.dataset.coat === n);
  $('#hada').setAttribute('aria-label', `肌の上に、左は${nm(S.slot[0])}、右は${nm(S.slot[1])}を${n}回塗った見本です。`);
  arm();
}
let coated = false;
$$('.kai button').forEach(b => b.addEventListener('click', () => { coated = true; coat(+b.dataset.coat); say(`${b.textContent}の見え方に変えました。`); }));
// 初めて見えた時に1度だけ、2回目が上から塗られる
new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { o.disconnect(); setTimeout(() => { if (!coated) coat(2); }, calm.matches ? 0 : 700); } }, { threshold: .6 }).observe($('#hada'));

// ---- 肌の上で
const SKINS = [['とても明るい肌', '#f3d6c2'], ['明るい肌', '#e6bd9f'], ['中くらいの肌', '#cf9a76'], ['小麦色の肌', '#a66f4c'], ['深い色の肌', '#6a412c']];
$('#iro').innerHTML = SKINS.map((s, i) => `<button type="button" data-hada="${i}" style="--h:${s[1]}" aria-label="${s[0]}"></button>`).join('');
function arm() {
  $$('.fu').forEach((f, i) => { f.innerHTML = `<img src="${E}ude_${id(S.slot[i])}_${S.coat}.webp" alt="" loading="lazy">`; });
  $('#udeE').setAttribute('aria-label', `${SKINS[S.skin][0]}の上に、左は${nm(S.slot[0])}、右は${nm(S.slot[1])}を塗った見本です。`);
  $('#iroN').textContent = SKINS[S.skin][0];
  press($$('[data-hada]'), (b, i) => i === S.skin);
}
$('#iro').addEventListener('click', async e => {
  const b = e.target.closest('button');
  if (!b) return;
  S.skin = +b.dataset.hada;
  arm();
  say(`${SKINS[S.skin][0]}の上に変えました。`);
  const src = `${E}hada_${S.skin}.webp`;
  await load(src);
  if (src !== `${E}hada_${S.skin}.webp`) return;
  const old = $$('.chi');
  const m = document.createElement('img');
  m.className = 'chi ue';
  m.alt = '';
  m.src = src;
  old.at(-1).after(m);
  setTimeout(() => old.forEach(o => o.remove()), 520);
});

// ---- 買う本数。選んだ口紅だけが、赤い台に立つ
const PLAN = [[1980, 280], [3740, 280], [5400, 0]];
const yen = n => n.toLocaleString('ja-JP');
const sum = n => PLAN[n - 1][0] + PLAN[n - 1][1];
const hako = $('#hako');
$('#tatsu').innerHTML = [0, 1, 2].map(() => '<figure class="nai"><img alt="" width="330" height="1232"></figure>').join('');
function buy() {
  const n = S.order.length;
  $$('#tatsu figure').forEach((f, i) => {
    const k = S.order.indexOf(i);
    f.classList.toggle('nai', k < 0);
    // いない物は、自分のいつもの場所で台の下へ下がる
    f.style.setProperty('--x', `${k < 0 ? [-62, 62, 118][i] : (k - (n - 1) / 2) * (n > 2 ? 118 : 124)}px`);
    const src = `${E}bon_${id(S.slot[i])}.webp`;
    if (!f.firstChild.src.endsWith(src)) f.firstChild.src = src;
  });
  $('#tatsu').setAttribute('aria-label', `買う口紅は${n}本。${S.order.map(i => nm(S.slot[i])).join('、')}。`);
  $('#gokei').innerHTML = `${n}本　送料込み <span class="nb">${yen(sum(n))}円</span>`;
  $('#hyo').innerHTML = PLAN.map((p, i) => `<li class="${i === n - 1 ? 'on' : ''}">${i + 1}本<span class="kazu">${yen(p[0] + p[1])}<small>円</small></span><span class="chu">${p[1] ? `${yen(p[0])}円＋送料${p[1]}円` : '送料無料'}</span></li>`).join('');
  $('#mei').innerHTML = S.order.map(i => `<li>${nm(S.slot[i])}</li>`).join('') + `<li>送料　${PLAN[n - 1][1] ? `${PLAN[n - 1][1]}円` : '無料'}</li>`;
  $('#kin').innerHTML = `${yen(sum(n))}<small>円</small>`;
  $('#kekka').hidden = true;
  $('#uchi').hidden = false;
}
const WAY = [['左の1本だけ', '0'], ['右の1本だけ', '1'], ['2本とも買う', '01']];
function way(move) {
  const key = S.order.join('');
  const third = S.order.includes(2);
  hako.innerHTML = `<div class="mittsu" role="group" aria-label="買う本数">${WAY.map(w => `<button type="button" data-way="${w[1]}" aria-pressed="${w[1] === key}">${w[0]}</button>`).join('')}</div>${third ? '<button type="button" class="ao" data-off>3本目を外す</button>' : '<button type="button" class="ao" data-add>3本目を追加する</button>'}`;
}
hako.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const d = b.dataset;
  const s = S.slot[2];
  clearTimeout(S.w3);
  if (d.way) { S.order = [...d.way].map(Number); buy(); way(); $(`[data-way="${d.way}"]`, hako).focus({ preventScroll: true }); }
  else if ('add' in d) { S.order = [0, 1, 2]; buy(); hako.innerHTML = ''; ask(hako, 0, s); if (innerWidth < 1000) $('#kau').scrollIntoView({ block: 'end' }); $('[aria-pressed=true]', hako).focus({ preventScroll: true }); }
  else if ('off' in d) { S.order = [0, 1]; buy(); way(); $('[data-add]', hako).focus({ preventScroll: true }); }
  else if (d.col) { s.c = +d.col; buy(); press($$('[data-col]', hako), x => x === b); S.w3 = setTimeout(() => ask(hako, 1, s, true), 760); }
  else if (d.fin) { s.f = +d.fin; buy(); press($$('[data-fin]', hako), x => x === b); S.w3 = setTimeout(() => way(), 760); }
  else if ('back' in d) ask(hako, 0, s, true);
  say(`${S.order.length}本、送料込み${yen(sum(S.order.length))}円です。`);
});

// ---- 注文の見本
$('#kaku').addEventListener('click', () => {
  const n = S.order.length;
  $('#kekkaT').innerHTML = `ペカリ ${n}本<br>${S.order.map(i => `<span class="nb">${nm(S.slot[i])}</span>`).join('<br>')}<br>送料込み合計 ${yen(sum(n))}円（税込）<br><br>架空の制作見本のため、<br>注文の送信や購入手続きは<br>行われていません。`;
  $('#uchi').hidden = true;
  $('#kekka').hidden = false;
  $('#kekka').focus({ preventScroll: true });
  $('#chumon').scrollIntoView({ block: 'start' });
});
$('#naoshi').addEventListener('click', () => { $('#kekka').hidden = true; $('#uchi').hidden = false; $('#kau').scrollIntoView(); $('[aria-pressed=true]', hako)?.focus({ preventScroll: true }); });
$$('.ao[aria-controls]').forEach(b => b.addEventListener('click', () => { const t = document.getElementById(b.getAttribute('aria-controls')); t.hidden = !t.hidden; b.setAttribute('aria-expanded', !t.hidden); }));

// ---- はじめ
words();
ask(toi, 0, S.slot[0]);
[0, 1].forEach(i => { paint(i, true); strokes(i); });
coat(1);
buy();
way();
scroll();
document.documentElement.classList.add('up');
// 触らなくても、口紅が少し動いて「動かせる」と分かる。1度だけ
if (!calm.matches) setTimeout(() => {
  const t0 = performance.now();
  (function f(t) { if (S.touched || prog > .1) return cut(.5); const x = Math.min(1, (t - t0) / 1500); cut(.5 + Math.sin(x * Math.PI) ** 2 * .16); if (x < 1) requestAnimationFrame(f); })(t0);
}, 500);
// 押した瞬間に変わるよう、残りの絵は後から静かに読んでおく。粒の多い「うるみ」は重いので、色を選んだ時に読む
addEventListener('load', () => setTimeout(async () => {
  const p = wide.matches ? 'pc' : 'sp';
  for (const c of COLORS) await Promise.all([0, 2].flatMap(f => [load(`${E}${p}_${c[0]}_${f}.webp`), load(`${E}bon_${c[0]}_${f}.webp`)]).concat([0, 1, 2].map(f => load(`${E}nade_${c[0]}_${f}.webp`))));
}, 900));
window.__S = S;
