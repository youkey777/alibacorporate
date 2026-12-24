/* 京菓子 雪の畦 */
(() => {
  'use strict';
  const K = window.KASHI, root = document.documentElement, NE = root.dataset.ne || '', $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const TSUKI = ['いつも', '睦月', '如月', '弥生', '卯月', '皐月', '水無月', '文月', '葉月', '長月', '神無月', '霜月', '師走'], YOBI = '日月火水木金土';
  const ku = (t) => t.split('|').map((x) => `<span class="nb">${x}</span>`).join(''); // 言葉の途中で折らない
  const sizuka = () => matchMedia('(prefers-reduced-motion:reduce)').matches, q = new URLSearchParams(location.search);
  const e = (id, x) => `${NE}assets/k/${id}_${x}.webp`;

  /* 暦。水曜と正月三が日は休み。受け取りは二日前まで */
  const day = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), key = (d) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  const aru = (d) => !(d.getDay() === 3 || (d.getMonth() === 0 && d.getDate() <= 3));
  const [qy, qm, qd] = (q.get('d') || '').split('-').map(Number), now = new Date(), kyo = qd ? new Date(qy, qm - 1, qd) : day(now, 0);
  let saki = day(kyo, 2); while (!aru(saki)) saki = day(saki, 1);
  const KON = kyo.getMonth() + 1, tsugi = KON % 12 + 1;
  const mada = saki.getMonth() + 1 === KON;             // 今月の菓子を、まだ受け取れるか
  const mi = (t) => Object.keys(K).filter((k) => K[k].t === t);
  window.YUKI = { tsuki: KON };
  const hi = (d) => `${d.getFullYear() !== kyo.getFullYear() ? d.getFullYear() + '年' : ''}${d.getMonth() + 1}月${d.getDate()}日（${YOBI[d.getDay()]}）`;

  /* 札（選んだ物）を覚えておく。名前や連絡先は聞かない */
  let S = { f: {}, hi: '', toki: '' }, shirase = null;
  try { S = { ...S, ...JSON.parse(localStorage.getItem('yuki-fuda4') || '{}') }; } catch (x) {}
  Object.keys(S.f).forEach((k) => { if (!K[k]) delete S.f[k]; });
  const oboe = () => { try { localStorage.setItem('yuki-fuda4', JSON.stringify(S)); } catch (x) {} };
  const kosu = () => Object.values(S.f).reduce((a, b) => a + b, 0), kei = () => Object.entries(S.f).reduce((a, [k, n]) => a + K[k].n * n, 0);
  const fudaT = () => Object.keys(S.f).map((k) => K[k].t).find(Boolean) || 0;
  const hizuke = () => { // 選んだ菓子を渡せる日
    const m = fudaT(), r = []; if (!m) { for (let i = 0; i < 42; i++) r.push(day(saki, i)); return r.filter(aru); }
    for (let y = saki.getFullYear(); y < saki.getFullYear() + 2; y++) { for (let d = new Date(y, m - 1, 1); d.getMonth() === m - 1; d = day(d, 1)) if (d >= saki && aru(d)) r.push(d); if (r.length) break; } return r;
  };
  const totonoe = () => { const h = hizuke(); if (!h.some((d) => key(d) === S.hi)) S.hi = h.length ? key(h[0]) : ''; };
  const kazu = (id, n) => {
    const m = K[id].t, i = fudaT(); shirase = null;
    if (n > 0 && m && i && m !== i) { shirase = { f: { ...S.f }, hi: S.hi, ji: ku(`${TSUKI[i]}の菓子は、|同じ日にお渡しできないため|外しました。`) }; Object.keys(S.f).forEach((k) => { if (K[k].t) delete S.f[k]; }); }
    S.f[id] = Math.max(0, Math.min(30, (S.f[id] || 0) + n)); if (!S.f[id]) delete S.f[id]; totonoe(); oboe(); fuda(); tori();
  };
  totonoe();

  /* 言葉を暦の月に合わせる */
  const T3 = mi(KON);
  if ($('.michi')) {
    $('.kao .shina').textContent = `${TSUKI[KON]}のひとつ　${K[T3[0]].m}`; $$('[data-ji]').forEach((h) => (h.textContent = h.dataset.ji.replace('{}', TSUKI[KON])));
    const s = $('.saki img'); if (KON !== 12) s.src = e(T3[0], 'a'); s.alt = K[T3[0]].m;
    $$('.mittsu a').forEach((a, i) => { const im = $('img', a); if (KON !== 12) im.src = e(T3[i], i === 2 ? 'b' : 'a'); $('b', a).textContent = K[T3[i]].m; a.addEventListener('click', () => { hito && hito.erabu(T3[i], true); }); });
  }

  /* 薄紙が一枚、斜めに通りすぎて、下の菓子が替わる */
  const toori = (dai, kaeru) => {
    const im = $('.k', dai); const no = (dai._n = (dai._n || 0) + 1); clearTimeout(dai._t); const old = $('.toori', dai); if (old) old.remove();
    const src = kaeru(), pre = new Image(); pre.src = src.src;
    const oku = () => { if (dai._n !== no) return; im.src = src.src; im.alt = src.alt; };
    (pre.decode ? pre.decode().catch(() => {}) : Promise.resolve()).then(() => {
      if (dai._n !== no) return; if (sizuka() || !im.getAttribute('src')) return oku();
      const p = document.createElement('i'); p.className = 'toori'; dai.append(p); dai._t = setTimeout(oku, 430); p.addEventListener('animationend', () => p.remove());
    });
  };
  /* 菓子を選ぶ欄（今月／いつも／一つの頁） */
  const ran = (box, ids, tsukiran) => {
    let id = ids[0], x = 'b', T = tsukiran ? KON : 0; const dai = $('.dai', box), er = $('.erabu', box);
    const ji = () => {
      const k = K[id], owari = k.t && k.t === KON && !mada; $('.mei', box) && ($('.mei', box).textContent = k.m);
      if (er) { er.innerHTML = ids.map((i) => `<button type="button" data-id="${i}" aria-pressed="${i === id}">${K[i].m}${tsukiran ? '' : `<small>${K[i].n}円</small>`}</button>`).join(''); $$('button', er).forEach((b) => (b.onclick = () => { if (b.dataset.id !== id) { R.erabu(b.dataset.id); $(`[data-id=${id}]`, er).focus({ preventScroll: true }); } })); }
      const ne = $('.ne', box); if (ne) ne.innerHTML = `ひとつ<b>${k.n}</b>円`;
      $('.mo', box).innerHTML = tsukiran || !er ? (k.al ? ku(k.al.replaceAll('、', '、|') + 'を含みます') : '') : ku(`日持ちは${k.d}。|${k.al}を含みます。`);
      const s1 = $('.s1', box); if (s1) { s1.innerHTML = `<span class="nb">${k.s}の菓子です。</span><span class="nb">日持ちは${k.d}。</span>`; $('.s2', box).innerHTML = ku(`材料は|${k.g.replaceAll('、', '、|')}。`); }
      kau();
    };
    const kau = () => {
      const k = K[id], n = S.f[id] || 0, c = $('.kau', box);
      if (k.t && k.t === KON && !mada) { c.innerHTML = `<p>${ku(`${TSUKI[KON]}の菓子の|お渡しは終わりました。`)}</p>` + (tsukiran ? `<button type="button" class="btn">${TSUKI[tsugi]}の三つを見る</button>` : ''); const b = $('button', c); if (b) b.onclick = () => { ids = mi(tsugi); R.erabu(ids[0]); }; return; }
      c.innerHTML = n ? `<div class="su"><button type="button" data-n="-1" aria-label="${k.m}を一つ減らす">−</button><span role="status">${n}</span><button type="button" data-n="1" aria-label="${k.m}を一つ増やす">＋</button></div><a class="sen" href="${$('.michi') ? '#fuda' : NE + 'torioki/index.html'}">札を見る</a>` : `<button type="button" class="btn" data-n="1">取り置きに加える</button>`;
      $$('[data-n]', c).forEach((b) => (b.onclick = () => { const v = +b.dataset.n; kazu(id, v); const f = $(`[data-n="${v}"]`, c) || $('[data-n]', c); f && f.focus({ preventScroll: true }); }));
    };
    const kao = () => ({ src: e(id, x), alt: x === 'b' ? `${K[id].m}の切り口。${K[id].o}` : `${K[id].m}。切る前` });
    const R = { kau, erabu(i, sugu) { const same = i === id && $('.k', dai).getAttribute('src'); id = i; x = 'b'; ji(); if (same) return; if (sugu) { const v = kao(), m = $('.k', dai); m.src = v.src; m.alt = v.alt; } else toori(dai, kao); } };
    $('.e', box).addEventListener('click', () => { x = x === 'b' ? 'a' : 'b'; toori(dai, kao); });
    ji(); if (!$('.k', dai).getAttribute('src')) { const v = kao(), m = $('.k', dai); m.src = v.src; m.alt = v.alt; } return R;
  };
  let hito = null; const rans = [];
  if ($('#hitotsu')) { hito = ran($('#hitotsu'), T3, true); rans.push(hito); }
  if ($('.itsumo')) rans.push(ran($('.itsumo'), mi(0), false));
  const HS = $('.hitoshina'); if (HS) rans.push(ran(HS, [HS.dataset.k], false));

  /* 札 */
  const gyo = (k) => { const n = S.f[k] || 0; return `<li><span class="na">${K[k].m}<small>${K[k].n}円</small></span><span class="su"><button type="button" data-k="${k}" data-n="-1" ${n ? '' : 'disabled'} aria-label="${K[k].m}を一つ減らす">−</button><b>${n}</b><button type="button" data-k="${k}" data-n="1" aria-label="${K[k].m}を一つ増やす">＋</button></span></li>`; };
  const narabi = (min) => { const a = mi(fudaT() || (mada ? KON : tsugi)), b = Object.keys(S.f).filter((k) => !a.includes(k)); return [...a, ...(min ? b : [...b, ...mi(0).filter((k) => !b.includes(k))])]; };
  const shiraseji = () => shirase ? `<p class="shi" role="status">${shirase.ji}<button type="button" class="sen" data-modosu>元に戻す</button></p>` : '';
  const tsunagu = (box, saikaku) => {
    $$('[data-k][data-n]', box).forEach((b) => (b.onclick = () => { const { k, n } = b.dataset; kazu(k, +n); const f = $(`[data-k="${k}"][data-n="${n}"]`, box); f && (f.disabled ? $(`[data-k="${k}"][data-n="1"]`, box) : f).focus({ preventScroll: true }); }));
    $$('[data-hi]', box).forEach((b) => (b.onclick = () => { const h = hizuke(), i = h.findIndex((d) => key(d) === S.hi) + +b.dataset.hi; if (h[i]) { S.hi = key(h[i]); oboe(); saikaku(); const f = $(`[data-hi="${b.dataset.hi}"]`, box); f && (f.disabled ? $(`[data-hi="${-b.dataset.hi}"]`, box) : f).focus({ preventScroll: true }); } }));
    const m = $('[data-modosu]', box); if (m) m.onclick = () => { S.f = shirase.f; S.hi = shirase.hi; shirase = null; oboe(); fuda(); tori(); };
  };
  function fuda() {
    rans.forEach((r) => r.kau()); const F = $('.kamifuda'); if (!F) return;
    const h = hizuke(), i = h.findIndex((d) => key(d) === S.hi);
    F.innerHTML = `<ul>${narabi(true).map(gyo).join('')}</ul>${shiraseji()}<p class="ji uke">受け取る日</p><div class="hi"><button type="button" data-hi="-1" ${i > 0 ? '' : 'disabled'} aria-label="前の日">←</button><span role="status">${h[i] ? hi(h[i]) : ''}</span><button type="button" data-hi="1" ${i < h.length - 1 ? '' : 'disabled'} aria-label="次の日">→</button></div><p class="kei">合計<b>${kei().toLocaleString()}</b>円</p>`;
    tsunagu(F, fuda);
  }

  /* 取り置きの頁 */
  const B = $('#torioki'), TOKI = ['十時から正午', '正午から三時', '三時から六時']; let dan = 0;
  function tori() {
    if (!B) return; const h = hizuke();
    if (dan) {
      const d = h.find((x) => key(x) === S.hi);
      B.innerHTML = `<div class="kamifuda hikae"><h2 tabindex="-1">取り置きの控え</h2><ul>${Object.entries(S.f).map(([k, n]) => `<li><span class="na">${K[k].m}　${n}つ</span><span>${(K[k].n * n).toLocaleString()}円</span></li>`).join('')}</ul><p>${hi(d)}<br>${TOKI[S.toki]}</p><p class="kei">合計<b>${kei().toLocaleString()}</b>円</p></div>
      <div class="ato"><p role="status">${ku('架空の制作見本のため、|送信や予約はされません。|お名前や連絡先なしのまま、|やり直せます。')}</p><button type="button" class="btn" data-naosu>選び直す</button><button type="button" class="sen" data-kesu>札をまっさらに戻す</button></div>`;
      $('[data-naosu]', B).onclick = () => { dan = 0; tori(); B.scrollIntoView(); }; $('[data-kesu]', B).onclick = () => { S = { f: {}, hi: '', toki: '' }; dan = 0; totonoe(); oboe(); tori(); B.scrollIntoView(); }; return;
    }
    const all = q.has('all') || B.dataset.all;
    B.innerHTML = `<div class="kamifuda"><ul>${narabi(!all).map(gyo).join('')}</ul>${all ? '' : '<button type="button" class="sen" data-all>いつもの菓子も選ぶ</button>'}${shiraseji()}
      <fieldset><legend>受け取る日</legend><div class="hi"><button type="button" data-hi="-1" ${S.hi && key(h[0]) === S.hi ? 'disabled' : ''} aria-label="前の日">←</button><span role="status">${hi(h.find((d) => key(d) === S.hi) || h[0])}</span><button type="button" data-hi="1" ${key(h.at(-1)) === S.hi ? 'disabled' : ''} aria-label="次の日">→</button></div></fieldset>
      <fieldset class="toki"><legend>受け取る時</legend>${TOKI.map((t, i) => `<label><input type="radio" name="toki" value="${i}" ${S.toki === '' + i ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
      <p class="kei">合計<b>${kei().toLocaleString()}</b>円</p></div>
      <div class="ato"><p class="dame" role="alert"></p><button type="button" class="btn" data-ok>札を確かめる</button><p class="ji">見本のため、送信や予約はされません。</p></div>`;
    tsunagu(B, tori); const a = $('[data-all]', B); if (a) a.onclick = () => { B.dataset.all = 1; tori(); $('[data-k=yukinoaze][data-n="1"]', B).focus({ preventScroll: true }); };
    $$('[name=toki]', B).forEach((r) => (r.onchange = () => { S.toki = r.value; oboe(); $('.dame', B).textContent = ''; }));
    $('[data-ok]', B).onclick = () => { const m = !kosu() ? '菓子の数を決めてください。' : S.toki === '' ? '受け取る時を選んでください。' : ''; $('.dame', B).textContent = m; if (m) return; dan = 1; tori(); B.scrollIntoView(); $('.hikae h2', B).focus({ preventScroll: true }); };
  }
  if (B && K[q.get('k')] && !S.f[q.get('k')]) kazu(q.get('k'), 1);
  fuda(); tori();

  /* 一年のお菓子を絞る */
  const F = $('.shibori');
  if (F) { const f = () => { const n = $$('[name=nuki]:checked', F).map((x) => x.value), h = +$('[name=hi]:checked', F).value; let c = 0; $$('.toshi section').forEach((s) => { let z = 0; $$('li', s).forEach((li) => { const k = K[li.dataset.k], ok = !n.some((x) => k.al.includes(x)) && k.dn >= h; li.hidden = !ok; z += ok; }); s.hidden = !z; c += z; }); document.body.classList.toggle('shibotta', n.length > 0 || h > 0); $('.ikutsu', F).textContent = c ? `${c}の菓子` : '合う菓子がありません。'; }; F.addEventListener('change', f); f(); }
})();
