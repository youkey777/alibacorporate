/* 京菓子 雪の畦　品書き・取り置き */
(() => {
  'use strict';
  const K = window.KASHI, NE = document.documentElement.dataset.ne || '';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const sizuka = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
  const TSUKI = ['いつも', '睦月', '如月', '弥生', '卯月', '皐月', '水無月', '文月', '葉月', '長月', '神無月', '霜月', '師走'];
  const S1 = '〇一二三四五六七八九';
  // 数を漢数字に（一〜九九九九九）
  const kan = n => { if (n > 9999) return kan(Math.floor(n / 10000)) + '万' + (n % 10000 ? kan(n % 10000) : ''); let s = ''; [[1000, '千'], [100, '百'], [10, '十'], [1, '']].forEach(([k, t]) => { const d = Math.floor(n / k) % 10; if (d) s += (d === 1 && t ? '' : S1[d]) + t; }); return s || '〇'; };
  const KAZU = ['', '一つ', '二つ', '三つ', '四つ', '五つ', '六つ', '七つ', '八つ', '九つ', '十'];
  const kazu = n => KAZU[n] || kan(n);
  const tj = s => `<i class="t">${s}</i>`;   // 縦書きの字は中の要素で縦にする（ボタン自体を縦にできない機械があるため）

  // 縦の記入欄が使えない機械では、記入欄だけ横にする
  { const i = document.createElement('input'); i.style.cssText = 'position:absolute;visibility:hidden;writing-mode:vertical-rl'; document.body.append(i); if (i.offsetHeight < i.offsetWidth) document.documentElement.classList.add('yoko'); i.remove(); }

  /* ---- 暦。水曜と正月三が日は休み ---- */
  const YOBI = '日月火水木金土';
  const aru = d => !(d.getDay() === 3 || (d.getMonth() === 0 && d.getDate() <= 3));
  const tasu = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const key = d => d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  let kyo = new Date(); kyo = tasu(kyo, 0);
  let saki = tasu(kyo, 2); while (!aru(saki)) saki = tasu(saki, 1);
  const KON = saki.getMonth() + 1;           // いま受け取れるいちばん早い日の月

  /* ---- 札（選んだ物）を覚えておく ---- */
  const F0 = { f: {}, hi: '', toki: '', tsu: 'kami', na: '', tel: '' };
  let S = { ...F0 };
  try { S = { ...F0, ...JSON.parse(localStorage.getItem('yuki-fuda') || '{}') }; } catch (e) {}
  Object.keys(S.f).forEach(k => { if (!K[k]) delete S.f[k]; });
  const oboeru = () => { try { localStorage.setItem('yuki-fuda', JSON.stringify({ ...S, na: '', tel: '' })); } catch (e) {} };
  const kosu = () => Object.values(S.f).reduce((a, b) => a + b, 0);
  const fudaTsuki = () => { const m = Object.keys(S.f).map(k => K[k].t).filter(Boolean); return m[0] || 0; };
  let shirase = null;                         // 月が違う菓子を選んだ時の知らせ
  const ireru = id => {
    const m = K[id].t, ima = fudaTsuki(); shirase = null;
    if (m && ima && m !== ima) {
      const mae = { ...S.f }; Object.keys(S.f).forEach(k => { if (K[k].t) delete S.f[k]; });
      shirase = { ji: TSUKI[m] + 'の菓子を書きました。' + TSUKI[ima] + 'の菓子は同じ日にお渡しできないため、札から外しています。', mae, hi: S.hi }; S.hi = '';
    }
    S.f[id] = S.f[id] || 1; if (S.hi && !hiIchiran().some(d => key(d) === S.hi)) S.hi = ''; kaku();
  };
  const hiIchiran = () => {
    const m = fudaTsuki(), r = [];
    if (!m) { for (let i = 0; i < 42; i++) r.push(tasu(saki, i)); return r; }
    for (let y = saki.getFullYear(); y < saki.getFullYear() + 2 && !r.some(aru); y++) { r.length = 0; for (let d = new Date(y, m - 1, 1); d.getMonth() === m - 1; d = tasu(d, 1)) if (d >= saki) r.push(d); }
    return r;
  };

  /* ---- 右肩の印と案内 ---- */
  const annai = $('.annai'), inB = $('.in button');
  const akeru = on => {
    annai.classList.toggle('aki', on); inB.setAttribute('aria-expanded', on); $('.in b').textContent = on ? '閉じる' : '案内';
    $$('main,.kado,.in .fuda').forEach(e => e.inert = on); document.documentElement.style.overflow = on ? 'hidden' : '';
    if (on) $('a', annai).focus({ preventScroll: true }); else inB.focus({ preventScroll: true });
  };
  annai.inert = true;
  inB.onclick = () => { const on = !annai.classList.contains('aki'); annai.inert = !on; akeru(on); };
  annai.addEventListener('click', e => { if (e.target.closest('a')) { akeru(false); annai.inert = true; } });
  addEventListener('keydown', e => { if (e.key === 'Escape' && annai.classList.contains('aki')) inB.onclick(); });

  /* ---- 刃が下りて、菓子が切れる ---- */
  let ban = 0;
  const kiru = (box, sora) => {
    const no = ++ban, ha = $('.ha', box), mae = $('.mae', box), ato = $('.ato', box), kaki = $('.kaki', box);
    const e = $('.e', box).offsetHeight, ue = parseFloat(getComputedStyle(ha).getPropertyValue('--ue')) || 40, L = ha.offsetHeight, top = sora * e;
    const kuru = p => { ha.style.transform = `scaleY(${p})`; };
    const kiri = p => { ato.style.clipPath = `inset(0 0 ${Math.max(0, Math.min(100, 100 - (p * L - ue) / e * 100))}% 0)`; };
    const owari = Math.max(.02, (ue + top - 7) / L);
    if (sizuka()) { kuru(owari); ato.style.clipPath = 'none'; mae.style.opacity = 0; if (kaki) kaki.style.opacity = 1; return; }
    kuru(0); kiri(0); mae.style.opacity = 0; if (kaki) kaki.style.opacity = 0;
    const t0 = performance.now(), yaku = x => x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
    (function f(t) {
      if (no !== ban) return; const s = (t - t0) / 1000, c = (a, b) => Math.max(0, Math.min(1, (s - a) / (b - a)));
      const p = yaku(c(.38, 1.55)), q = yaku(c(1.62, 2.15));
      mae.style.opacity = p * L > ue + e * .9 ? 0 : c(0, .36); kiri(p); kuru(p < 1 ? p : 1 + (owari - 1) * q);
      if (kaki) kaki.style.opacity = c(1.5, 2.0);
      if (s < 2.2) requestAnimationFrame(f); else ato.style.clipPath = 'none';
    })(t0);
  };
  const matsu = im => im.decode ? im.decode().catch(() => {}) : Promise.resolve();

  /* ---- 一枚目　品書き ---- */
  const shina = $('.shina');
  if (shina) {
    const retsu = $('.retsu', shina), hiraki = $('.hiraki', shina), root = document.documentElement;
    const bun = {}; $$('.tsukibun', retsu).forEach(b => bun[b.dataset.t] = b);
    let tsuki = KON, erabi = '', mado = 0, haba = 0;
    const junban = n => { const r = [tsuki]; if (n === 1) return r; if (tsuki) { let m = tsuki; while (r.length < n - 1) { m = m % 12 + 1; if (r.includes(m)) break; r.push(m); } r.push(0); } else { let m = KON; while (r.length < n) { r.push(m); m = m % 12 + 1; } } return r; };
    const hakaru = () => {
      const W = retsu.clientWidth, w = innerWidth, b = parseFloat(getComputedStyle(root).getPropertyValue('--bai')) || 1, min = (w >= 1000 ? 72 : 66) * b;
      mado = Math.max(1, Math.min(13, Math.floor(W / (3.79 * min)))); haba = W;
      root.style.setProperty('--okuri', Math.min(91.2 * b, W / mado / 3.79).toFixed(2) + 'px');
      retsu.classList.toggle('hitotsu', mado === 1); hiraki.classList.toggle('tsumi', W < 806 * b);
    };
    const naraberu = () => {
      const j = junban(mado); Object.values(bun).forEach(b => b.hidden = true);
      j.forEach(m => { bun[m].hidden = false; retsu.append(bun[m]); });
      $$('.tsuki button', shina).forEach(b => b.setAttribute('aria-pressed', +b.dataset.t === tsuki));
      const ji = [...Array(12).keys()].map(i => i + 1), i = ji.indexOf(tsuki), tsugi = tsuki ? tsuki % 12 + 1 : KON, mae = tsuki ? (tsuki + 10) % 12 + 1 : KON;
      const [a, b2, c] = $$('.okuru button', shina); if (a) { a.innerHTML = tj('次は' + TSUKI[tsugi]); a.dataset.t = tsugi; b2.innerHTML = tj('前は' + TSUKI[mae]); b2.dataset.t = mae; b2.hidden = !tsuki; c.hidden = !tsuki; }
    };
    const oku = id => {                       // 写真と添え書きの置き場所を決める
      const bt = $(`.mei[data-k=${id}]`, retsu), k = K[id], R = hiraki.getBoundingClientRect(), r = bt.getBoundingClientRect(), W = R.width;
      const x = r.left + r.width / 2 - R.left, e = $('.e', hiraki).offsetWidth, kaki = $('.kaki', hiraki), sue = $('.t>span:last-child', bt).getBoundingClientRect().bottom;
      let ex = x; const zu = e * .26;
      if (!hiraki.classList.contains('tsumi')) {
        const need = kaki.offsetWidth, hidari = Math.max(x, need + e / 2), migi = Math.min(x, W - need - e / 2), dl = hidari - x, dr = x - migi;
        if (dl <= dr) { ex = Math.min(hidari, x + zu); ex = Math.max(x - zu, Math.min(ex, W - e / 2 + 16)); kaki.style.left = 'auto'; kaki.style.right = (W - ex + e / 2) + 'px'; } else { ex = Math.max(migi, x - zu); kaki.style.right = 'auto'; kaki.style.left = (ex + e / 2) + 'px'; }
      } else { kaki.style.left = kaki.style.right = ''; ex = Math.max(e * .38 - 44, Math.min(W - e * .38, x)); }
      const st = hiraki.style; st.setProperty('--x', x + 'px'); st.setProperty('--ex', ex + 'px'); st.setProperty('--ue', Math.max(8, R.top - sue - 10) + 'px');
      root.style.setProperty('--iro', k.c);
    };
    const hiraku = async (id, hito) => {
      erabi = id; const k = K[id]; $$('.mei', retsu).forEach(b => b.setAttribute('aria-expanded', b.dataset.k === id));
      const no = ++ban; hiraki.style.opacity = hito ? 0 : 1; if (hito && !sizuka()) await new Promise(r => setTimeout(r, 200));
      const mae = $('.mae', hiraki), ato = $('.ato', hiraki); mae.src = `${NE}assets/k/${id}_a.webp`; ato.src = `${NE}assets/k/${id}_b.webp`; ato.alt = `${k.m}の切り口。${k.o}`;
      $('.kaki', hiraki).innerHTML = kakiji(id); await Promise.all([matsu(mae), matsu(ato)]); if (erabi !== id) return;
      oku(id); hiraki.style.transition = 'none'; $('.kaki', hiraki).style.opacity = 0; mae.style.opacity = 0; ato.style.clipPath = 'inset(0 0 100% 0)'; $('.ha', hiraki).style.transform = 'scaleY(0)'; hiraki.style.opacity = 1; void hiraki.offsetWidth; hiraki.style.transition = '';
      kiru(hiraki, k.y);
    };
    const kakiji = id => { const k = K[id]; return `<p class="hito">${k.h}</p><p><i>日持ち</i>　${k.d}</p><p><i>原材料</i>　${k.g.split('、').join('、<wbr>')}${k.al ? `　<wbr><span class="naka">（${k.al}を含む）</span>` : ''}</p><p class="en1">一つ　${kan(k.n)}円</p><button class="fudagata" data-ireru="${id}"><i class="t">取り置く</i></button>`; };
    const utsuru = m => { if (m === tsuki) return; tsuki = m; shina.classList.add('kieru'); setTimeout(() => { naraberu(); shina.classList.remove('kieru'); hiraku($('.mei', bun[m]).dataset.k); }, sizuka() ? 0 : 280); };
    retsu.addEventListener('click', e => { const b = e.target.closest('.mei'); if (b) hiraku(b.dataset.k, true); });
    retsu.addEventListener('keydown', e => { const d = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (!d) return; const L = $$('.mei', retsu).filter(b => b.offsetParent), n = L[L.indexOf(document.activeElement) + d]; if (n) { n.focus(); e.preventDefault(); } });
    $$('.tsuki button,.okuru button', shina).forEach(b => b.onclick = () => utsuru(+b.dataset.t));
    // 指で横へ払っても月が替わる
    let sx = null, sy; retsu.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    retsu.addEventListener('touchend', e => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null; if (Math.abs(dx) > 60 && Math.abs(dy) < 40 && mado === 1) utsuru(dx > 0 ? (tsuki ? tsuki % 12 + 1 : KON) : (tsuki ? (tsuki + 10) % 12 + 1 : KON)); }, { passive: true });
    let w0 = innerWidth; addEventListener('resize', () => { if (innerWidth === w0) return; w0 = innerWidth; hakaru(); naraberu(); if (!$(`.mei[data-k=${erabi}]`, retsu).offsetParent) hiraku($('.mei', bun[tsuki]).dataset.k); else { oku(erabi); } });
    const q = new URLSearchParams(location.search).get('m'); if (q && TSUKI[q]) tsuki = +q;
    hakaru(); naraberu(); shina.classList.add('sorotta');
    const hajime = $('.mei', bun[tsuki]).dataset.k; erabi = hajime;
    const ji = document.fonts ? document.fonts.ready : Promise.resolve();
    // 書体が遅くても、開いて1秒ほどで始める。届いたら置き場所だけ合わせ直す
    Promise.race([ji, new Promise(r => setTimeout(r, 700))]).then(() => setTimeout(() => hiraku(hajime), sizuka() ? 0 : 350));
    ji.then(() => setTimeout(() => { if ($('.kaki', hiraki).childElementCount) oku(erabi); }, 60));
  }

  /* ---- 菓子一つずつ ---- */
  const hito = $('.hitoshina .e');
  if (hito) {
    const box = $('.hitoshina'), k = K[box.dataset.k]; document.documentElement.style.setProperty('--iro', k.c);
    $('.ha', box).style.setProperty('--ue', '40px'); Promise.all($$('img', hito).map(matsu)).then(() => setTimeout(() => kiru(box, k.y), 450));
    $('.mou').onclick = () => kiru(box, k.y);
  }
  const shib = $('.shibori');
  if (shib) {
    const L = $$('.sou li');
    const f = () => {
      const v = n => ($(`input[name=${n}]:checked`, shib) || {}).value || '', a = v('an'), n = $$('input[name=nuki]:checked', shib).map(x => x.value), h = $('input[name=hi]', shib).checked; let c = 0;
      L.forEach(li => { const k = K[li.dataset.k], ok = (!a || k.an === a) && !n.some(x => k.al.includes(x)) && (!h || k.dn >= 1); li.hidden = !ok; c += ok; });
      $('.ikutsu').textContent = c ? kan(c) + '銘' : '合うものがありません';
    };
    shib.addEventListener('change', f); f();
  }

  /* ---- 取り置きの札 ---- */
  const T = $('#torioki'); let mado2 = 0, dankai = 0;
  const TOKI = ['十時から正午', '正午から三時', '三時から六時'];
  const TSU = { kami: ['紙の小箱', 0], sugi: ['杉の箱', 300] };
  const hako = () => S.tsu === 'sugi' ? Math.max(1, Math.ceil(kosu() / 9)) : 0;
  const kei = () => Object.entries(S.f).reduce((a, [k, n]) => a + K[k].n * n, 0) + hako() * 300;
  const hiji = d => `${kan(d.getMonth() + 1)}月${kan(d.getDate())}日`;
  const fudaShirushi = () => { const f = $('.in .fuda'), n = kosu(); f.hidden = !n; document.body.classList.toggle('aru-fuda', !!n); f.textContent = '札　' + kazu(n); f.setAttribute('aria-label', `取り置きの札を見る。いま${n}個`); };
  function kaku() {
    oboeru(); fudaShirushi(); if (!T) return;
    const ids = Object.keys(S.f), ae = document.activeElement, fk = T.contains(ae) && ae.dataset.fk, na = T.querySelector('[name=na]'), te = T.querySelector('[name=tel]'); if (na) { S.na = na.value; S.tel = te.value; }
    if (dankai === 1 && ids.length) return hikae();
    dankai = 0; const D = hiIchiran(), nm = innerWidth < 700 ? 10 : 14; if (mado2 >= D.length) mado2 = 0; if (S.hi) { const i = D.findIndex(d => key(d) === S.hi); if (i >= 0 && (i < mado2 || i >= mado2 + nm)) mado2 = Math.floor(i / nm) * nm; }
    const V = D.slice(mado2, mado2 + nm); let mm = -1; T.classList.toggle('aru', !!ids.length);
    T.innerHTML = `
    <div class="dan">
      <h2 class="dai">取り置きの札</h2>
      ${ids.length ? `<div class="erabi">${ids.map(k => `<div class="hin"><a href="${NE}kashi/${k}/index.html" style="--c:${K[k].c}">${K[k].m}</a><span class="kazu" aria-live="polite">${kazu(S.f[k])}</span><button class="tasu" data-n="${k},1" data-fk="p${k}" aria-label="${K[k].m}を一つ増やす"></button><button class="heru" data-n="${k},-1" data-fk="m${k}" aria-label="${K[k].m}を一つ減らす"></button><span class="nedan">${kan(K[k].n * S.f[k])}円</span><img src="${NE}assets/k/${k}_b.webp" alt="" width="84" height="84"></div>`).join('')}</div>`
        : `<p class="kara">まだ菓子を選んでいません。<br>${$('.shina') ? '上の品書きから、' : ''}菓子を一つお選びください。</p>`}
      ${shirase ? `<p class="shirase odayaka" role="status">${shirase.ji}　<button data-modosu data-fk="modosu"><i class="t">元に戻す</i></button></p>` : ''}
      ${!ids.length && !$('.shina') ? `<div class="tegaru">${Object.keys(K).filter(k => K[k].t === KON || !K[k].t).map(k => `<button data-ireru="${k}" aria-label="${K[k].m}を札に書く"><i class="t">${K[k].m}<small>${kan(K[k].n)}円</small></i></button>`).join('')}</div>` : ''}
    </div>
    ${ids.length ? `
    <div class="dan hinichi">
      <h3 class="dai">受け取る日</h3>
      <div class="tan" role="radiogroup" aria-label="受け取る日">${V.map(d => { const t = d.getMonth() !== mm || d.getDate() === 1, y = YOBI[d.getDay()]; mm = d.getMonth(); const j = kan(d.getDate()) + '日'; return (t ? `<div class="tsukina"><span>${kan(d.getMonth() + 1)}月</span></div>` : '') + (aru(d) ? `<label><input type="radio" name="hi" value="${key(d)}" data-fk="h${key(d)}" ${S.hi === key(d) ? 'checked' : ''} aria-label="${hiji(d)} ${y}曜日"><span>${j}<em>${y}</em></span></label>` : `<div class="yasumi"><span>${j}<em>休</em></span></div>`); }).join('')}</div>
      ${mado2 + nm < D.length ? `<button class="hodo kake" data-okuru="${mado2 + nm}" data-fk="ok"><i class="t">その先の日</i></button>` : ''}${mado2 ? `<button class="hodo kake" data-okuru="${mado2 - nm}" data-fk="om"><i class="t">手前の日</i></button>` : ''}
      <p class="shirase" data-e="hi" role="alert" hidden></p>
    </div>
    <div class="dan toki">
      <h3 class="dai">時と箱</h3>
      <div class="tan naga" role="radiogroup" aria-label="受け取る時" style="flex:none!important">${TOKI.map((t, i) => `<label><input type="radio" name="toki" value="${i}" data-fk="t${i}" ${S.toki === '' + i ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div>
      <p class="shirase" data-e="toki" role="alert" hidden></p>
      <div class="tan koto" role="radiogroup" aria-label="箱" style="flex:none!important;margin-right:24px"><label><input type="radio" name="tsu" value="kami" data-fk="b0" ${S.tsu === 'kami' ? 'checked' : ''}><span>紙の小箱　お代なし</span></label><label><input type="radio" name="tsu" value="sugi" data-fk="b1" ${S.tsu === 'sugi' ? 'checked' : ''}><span>杉の箱　九つ入　三百円</span></label></div>
    </div>
    <div class="dan nanori">
      <h3 class="dai">お名前</h3>
      <div class="kinyu"><label><span class="yomu">お名前</span><input name="na" data-fk="na" autocomplete="name" value="${(S.na || '').replace(/"/g, '&quot;')}"></label><label><span>電話</span><input name="tel" type="tel" data-fk="tel" inputmode="tel" autocomplete="tel" value="${(S.tel || '').replace(/"/g, '&quot;')}"></label></div>
      <p class="shirase" data-e="na" role="alert" hidden></p>
      <p class="kei" style="margin-right:34px"><small>合わせて</small>　${kan(kei())}円</p>
      <button class="fudagata" data-tashikameru data-fk="tk" style="margin-right:22px;align-self:flex-end"><i class="t">確かめる</i></button>
    </div>` : ''}`;
    if (fk) { const e = T.querySelector(`[data-fk="${fk}"]`); if (e) e.focus({ preventScroll: true }); }
  }
  const dame = (e, ji) => { const p = T.querySelector(`[data-e=${e}]`); p.textContent = ji; p.hidden = !ji; return !!ji; };
  function tashikameru() {
    S.na = T.querySelector('[name=na]').value.trim(); S.tel = T.querySelector('[name=tel]').value.trim();
    const a = dame('hi', S.hi ? '' : '受け取る日を、一つお選びください。'), b = dame('toki', S.toki !== '' ? '' : '受け取る時を、一つお選びください。');
    const su = S.tel.normalize('NFKC').replace(/\D/g, ''), c = dame('na', !S.na ? 'お名前をお書きください。' : (su.length < 10 || su.length > 11) ? '電話の番号を、市外局番からお書きください。' : '');
    if (a || b || c) { const t = T.querySelector(a ? '[name=hi]' : b ? '[name=toki]' : !S.na ? '[name=na]' : '[name=tel]'); t.focus({ preventScroll: true }); t.closest('.dan').scrollIntoView({ block: 'center' }); return; }
    dankai = 1; hikae(); T.scrollIntoView({ block: 'start' }); T.querySelector('h3').focus({ preventScroll: true });
  }
  function hikae() {
    T.classList.remove('aru');
    const [y, m, d] = S.hi.split('-').map(Number), D = new Date(y, m - 1, d), ay = kyo.getFullYear() !== y ? '来年 ' : '', esc = s => s.replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
    T.innerHTML = `<div class="hikae"><div class="kamifuda"><h3 tabindex="-1">取り置きの控え</h3>
      ${Object.entries(S.f).map(([k, n]) => `<p><span>${K[k].m}　${kazu(n)}</span><span>${kan(K[k].n * n)}円</span></p>`).join('')}
      <p><span>${TSU[S.tsu][0]}${hako() > 1 ? '　' + kazu(hako()) : ''}</span><span>${hako() ? kan(hako() * 300) + '円' : 'お代なし'}</span></p>
      <p><span>合わせて</span><span>${kan(kei())}円</span></p>
      <p><span>${ay}${hiji(D)}　${YOBI[D.getDay()]}曜</span><span>${TOKI[S.toki]}</span></p>
      <p><span>${esc(S.na)}　様</span><span class="su">${esc(S.tel.normalize('NFKC'))}</span></p></div></div>
      <div class="dan" style="justify-content:center;gap:26px;margin-top:44px"><button class="fudagata" data-tanomu><i class="t">これで頼む</i></button><button class="hodo kake" data-naosu><i class="t">書き直す</i></button><p class="shirase odayaka" role="status" data-sumi hidden>見本のため、送信されません。本物の店では、ここで控えの番号をお渡しします。</p></div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if (d.ireru) { dankai = 0; ireru(d.ireru); if (T) { T.scrollIntoView({ block: 'start' }); const p = T.querySelector(`[data-fk="p${d.ireru}"]`); if (p) p.focus({ preventScroll: true }); } }
    else if (d.n) { const [k, n] = d.n.split(','); S.f[k] = Math.min(30, (S.f[k] || 0) + +n); if (S.f[k] < 1) delete S.f[k]; shirase = null; if (S.hi && !hiIchiran().some(x => key(x) === S.hi)) S.hi = ''; kaku(); }
    else if (d.okuru) { mado2 = +d.okuru; const h = S.hi; S.hi = ''; const m = mado2; kaku(); S.hi = h; mado2 = m; }
    else if ('modosu' in d) { S.f = shirase.mae; S.hi = shirase.hi; shirase = null; kaku(); }
    else if ('tashikameru' in d) tashikameru();
    else if ('naosu' in d) { dankai = 0; kaku(); T.scrollIntoView({ block: 'start' }); }
    else if ('tanomu' in d) { T.querySelector('[data-sumi]').hidden = false; b.disabled = true; }
  });
  if (T) T.addEventListener('change', e => { const n = e.target.name; if (n === 'hi' || n === 'toki' || n === 'tsu') { S[n] = e.target.value; if (n !== 'tsu') dame(n, ''); oboeru(); if (n === 'tsu') kaku(); } });
  const p = new URLSearchParams(location.search).get('k');
  if (p && K[p]) { ireru(p); try { history.replaceState(null, '', location.pathname); } catch (e) {} }
  kaku();
})();
