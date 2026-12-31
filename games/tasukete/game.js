// たすけてチャット（ブラウザ公開版。2026-12-31〜 このファイルを直接直す）
// 動画と同じ画面（e/chat.js）を e/player.html の中でその場で動かし、声・効果音の音（CDN の *.m4a）に合わせて進める。
// 相談（q）の最後の二択の札だけがボタンになり、選んだ方の続き（aA/aB）を再生する。相談は1件ずつ、返信した順に届く。
(function () {
"use strict";
const CDN = window.YOMU_CDN || "e/a/";
const Y = (e, ep, k, v) => { try { window.YOMU && window.YOMU.ev(e, ep, k, v); } catch (x) {} };
const DATA = window.TCDATA, EPS = DATA.eps, BASES = DATA.bases;
const pad = (n) => String(n).padStart(2, "0");
const $ = (s, r) => (r || document).querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
const NEED_TRUE = (EPS.find((e) => e.needOk) || {}).needOk || 24;
const MOON = '<svg viewBox="0 0 64 64"><path d="M40 6a26 26 0 1 0 18 44A22 22 0 1 1 40 6z" fill="#FF5A4D"/></svg>';
const MOON_Y = '<svg viewBox="0 0 64 64"><path d="M40 6a26 26 0 1 0 18 44A22 22 0 1 1 40 6z" fill="none" stroke="#BFD4FF" stroke-width="4"/></svg>';
const TI = {
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 10.5L12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8a2.5 2.5 0 0 1-2.5 2.5H10l-4.5 4v-4h0A2.5 2.5 0 0 1 4 13.5z"/></svg>',
  end: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3.5l2.5 5.2 5.7.8-4.1 4 1 5.6L12 16.4l-5.1 2.7 1-5.6-4.1-4 5.7-.8z"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="8" cy="12" r="4.2"/><path d="M12.2 12H21M18 12v3.2M15.2 12v2.2"/></svg>',
  set: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 13.5a7.6 7.6 0 0 0 0-3l2-1.5-2-3.4-2.3 1a7.5 7.5 0 0 0-2.6-1.5L14 2.6h-4l-.5 2.5a7.5 7.5 0 0 0-2.6 1.5l-2.3-1-2 3.4 2 1.5a7.6 7.6 0 0 0 0 3l-2 1.5 2 3.4 2.3-1a7.5 7.5 0 0 0 2.6 1.5l.5 2.5h4l.5-2.5a7.5 7.5 0 0 0 2.6-1.5l2.3 1 2-3.4z"/></svg>',
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4.5h4.5"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l10.5-6.5z"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11" stroke-linecap="round"/></svg>',
  auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 6.5v11l7-5.5zM12 6.5v11l7-5.5z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 5.5C6.5 4 9.5 4 12 5.5v14c-2.5-1.5-5.5-1.5-8 0zM20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M5 8h14l-1 12H6zM9 8V6.5a3 3 0 0 1 6 0V8"/></svg>',
};
const IC = {
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="#cdd3e6" stroke-width="1.6"><rect x="4" y="3" width="7" height="8" rx="1.5"/><rect x="13" y="3" width="7" height="8" rx="1.5"/><rect x="4" y="13" width="7" height="8" rx="1.5"/><rect x="13" y="13" width="7" height="8" rx="1.5"/></svg>',
  end: '<svg viewBox="0 0 24 24" fill="none" stroke="#cdd3e6" stroke-width="1.6"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>',
  key: '<svg viewBox="0 0 24 24" fill="none" stroke="#f1d79b" stroke-width="1.6"><circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3M15 12v2"/></svg>',
  set: '<svg viewBox="0 0 24 24" fill="none" stroke="#cdd3e6" stroke-width="1.6"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/></svg>',
  lock: '<svg viewBox="0 0 24 24" fill="none" stroke="#8d94ad" stroke-width="1.6"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  bigkey: '<svg viewBox="0 0 64 64" fill="none" stroke="#f1d79b" stroke-width="3"><circle cx="20" cy="32" r="11"/><circle cx="20" cy="32" r="4"/><path d="M31 32h26M50 32v8M43 32v6"/></svg>',
};

// ---------- 記録 ----------
// picks＝今の道の返信 / prev＝「ここから戻る」の前に選んでいた返信 / seen＝読み終えた話（続きの A・B も） / ends＝見たエンディング（そのときの29件の返信つき）
// run＝戻る・やり直すたびに増える番号 / era＝やり直した回数（別の画面に残った古い道から、記録が混ざるのを防ぐ）
const aBase = (n, k) => `ep${pad(n)}_a${k}`;
const okKey = (n, k) => k === "A" || k === "B" || (n === 30 && k === "C");
function norm(o, loose) {
  const isO = (x) => !!x && typeof x === "object" && !Array.isArray(x), obj = (x) => (isO(x) ? x : {}), now = o.v >= 3;
  const p = obj(o.picks), v = obj(o.prev), e = obj(o.ends), sn = obj(o.seen);
  if (!loose) {   // 一部でも壊れていたら使わず、控えから戻す
    if (!isO(o.picks) || (now && !(isO(o.ends) && isO(o.seen)))) return null;
    for (const n in p) if (!(n >= 1 && n <= 30 && okKey(+n, p[n]))) return null;
  }
  const R = { v: 3, picks: {}, prev: {}, ends: {}, seen: {}, mute: o.mute === true, auto: o.auto !== false, pro: !!o.pro, rate: o.rate === 1.5 ? 1.5 : 1 };
  for (let n = 1; n <= 30; n++) { if (okKey(n, p[n])) R.picks[n] = p[n]; if (okKey(n, v[n])) R.prev[n] = v[n]; }
  // 見た結末は、そのときの29件の返信と一緒に残す。前の版の印（true）は、No.30 に返信した記録がある時だけ引き継ぐ
  for (const k of ["A", "B", "C"]) if (/^[AB]{29}$/.test(e[k]) || e[k] === "old") R.ends[k] = e[k]; else if (e[k] === true && (R.picks[30] || R.prev[30] || (!now && k !== "C"))) R.ends[k] = "old";
  for (const b in sn) if (sn[b] && BASES[b]) R.seen[b] = true;
  let gap = false; for (let n = 1; n <= 30; n++) { if (!R.picks[n]) gap = true; else if (gap) { R.prev[n] = R.picks[n]; delete R.picks[n]; } }   // 前の版で先へ飛んだ返信は「前に選んだ返信」へ。今の道は、いつも No.01 からつながっている
  return R;
}
// クッキーに入れる控え（短くする）: 返信.前の返信.結末3つ.読んだ続き.設定.番号3つ.読みかけの位置
function pack(o, pos) {
  const L = (x) => { let t = ""; for (let n = 1; n <= 30; n++) t += x[n] || "-"; return t; };
  let sn = ""; for (let n = 1; n <= 30; n++) sn += ["A", "B", "C"].reduce((b, k, i) => b + (o.seen[aBase(n, k)] ? 1 << i : 0), 0);
  const p = pos && pos.name ? [pos.no, pos.kind, pos.k || "", Math.round(pos.t * 100), pos.run].join("-") : "0", a = Object.entries((pos && pos.a) || {}).map(([n, x]) => [n, x[0], Math.round(x[1] * 100)].join("-")).join("_") || "0";
  const q = pos && pos.q && pos.q.no ? [pos.q.no, Math.round((Number(pos.q.t) || 0) * 100), pos.q.run].join("-") : "0";   // 返信前の読みかけ
  return ["2", L(o.picks), L(o.prev), ...["A", "B", "C"].map((k) => o.ends[k] || "0"), sn, (o.pro ? "p" : "") + (o.mute ? "m" : "") + (o.auto ? "" : "x") + (o.rate > 1 ? "r" : "") + (o.seen.ep10_q ? "a" : "") + (o.seen.ep10_q_ok1 ? "b" : "") || "0", o.era, o.run, o.n, p, a, q].join(".");
}
function unpack(t) {
  const [v, p, q, a, b, c, sn, f, era, run, n_, po, am, pq] = t.split("."); if (v !== "2") return null;
  const o = { v: 3, picks: {}, prev: {}, ends: {}, seen: {}, pro: f.includes("p"), mute: f.includes("m"), auto: !f.includes("x"), rate: f.includes("r") ? 1.5 : 1, era: +era, run: +run, n: +n_ };
  for (let n = 1; n <= 30; n++) { if (p[n - 1] !== "-") o.picks[n] = p[n - 1]; if (q[n - 1] !== "-") o.prev[n] = q[n - 1]; ["A", "B", "C"].forEach((k, i) => { if (+sn[n - 1] & (1 << i)) { o.seen[aBase(n, k)] = true; if (n !== 10) o.seen[`ep${pad(n)}_q`] = true; } }); }
  [["A", a], ["B", b], ["C", c]].forEach(([k, x]) => { if (x !== "0") o.ends[k] = x; });
  if (o.pro) o.seen.ep00_q = true; if (f.includes("a")) o.seen.ep10_q = true; if (f.includes("b")) o.seen.ep10_q_ok1 = true;   // No.10 は、No.01 の結果で中身が2種類ある
  const qn = (n) => (n === 10 ? (result(1, p[0]) === "ok" ? "ep10_q_ok1" : "ep10_q") : `ep${pad(n)}_q`);
  let pos = null;
  if (po !== "0") { const [no, kind, k, tt, r] = po.split("-"); pos = { no: +no, kind, k: k || undefined, t: tt / 100, run: +r, name: kind === "a" ? aBase(+no, k) : qn(+no) }; }
  if (am && am !== "0") { pos = pos || {}; pos.a = {}; am.split("_").forEach((x) => { const [n, k, tt] = x.split("-"); pos.a[n] = [k, tt / 100]; }); }
  if (pq && pq !== "0") { const [no, tt, r] = pq.split("-"); pos = pos || {}; pos.q = { no: +no, name: qn(+no), t: tt / 100, run: +r }; }
  return { o, pos };
}
const ST = window.YOMU_SAVE("tcg_v2", norm, { g: "t", pack, unpack, empty: { v: 3, picks: {}, ends: {}, seen: {} }, merge: (a, b) => { for (const k of ["seen", "ends"]) a[k] = Object.assign({}, b[k], a[k]); } });
let S = ST.read(), ERA = S.era;
const upd = (fn) => (S = ST.update(fn));
ST.onfail = () => toast("このブラウザでは、続きを保存できません", 6000);
// 別の画面で「はじめからやり直す」が押されていたら、この画面に残った古い道は閉じる（true＝閉じた）
function gone() {
  S = ST.read(); if (S.era === ERA) return false; ERA = S.era;
  if ($("#gate")) return true;
  closeRoll(); stopBase(); go(""); toast("ほかの画面で、はじめからになりました"); return true;
}
ST.watch(() => { if (gone() || $("#gate")) return; if (P.hidden && $("#roll").hidden) { AUTO = S.auto; RATE = S.rate; paintAuto(); closeSheet(); render(); } });
const ep = (no) => EPS.find((e) => e.no === no);
const ttl = (e) => String(e.title).replace(/^No\.\d+\s*/, "");
function result(no, k) {   // その返信で相談者がどうなったか（ok / ng）。動画の続きの記録（rec）と同じ
  k = k || S.picks[no]; if (!k) return null;
  if (no === 30) return k === "A" ? "ng" : "ok";
  const b = BASES[`ep${pad(no)}_a${k}`]; return b ? b.rec : null;
}
function countsOf(t) { let ok = 0, ng = 0; for (let i = 1; i <= t.length; i++) { const r = t[i - 1] === "-" ? null : result(i, t[i - 1]); if (r === "ok") ok++; else if (r === "ng") ng++; } return { ok, ng }; }
function okBefore30() { let n = 0; for (let i = 1; i <= 29; i++) if (result(i) === "ok") n++; return n; }
const unread = () => { for (let n = 1; n <= 29; n++) if (S.picks[n] && !known(n)) return n; return 0; };   // 返信したのに、続きをまだ読んでいない相談
const nextNo = () => { for (let n = 1; n <= 30; n++) if (!S.picks[n]) return n === 30 && unread() ? null : n; return null; };   // 最後の相談は、29件の続きを読み終えてから届く
const unlocked = (no) => !!S.picks[no] || no === nextNo();   // 届いているのは、返信した相談と、次の1件だけ
const known = (n) => !!S.picks[n] && !!S.seen[aBase(n, S.picks[n])] && (n < 30 || !!S.ends[S.picks[30]]);   // 続きまで読み終えて、結果を知っている
const viewed = (n) => ["A", "B", "C"].filter((k) => okKey(n, k) && S.seen[aBase(n, k)] && (n < 30 || S.ends[k]));
// 「前と同じ返信」で通れるか（読んだことのある話だけ。No.30 は必ず自分で選ぶ）
const canSame = (n) => n < 30 && !!S.prev[n] && !!S.seen[aBase(n, S.prev[n])] && !!S.seen[qBase(n)];
const snap = (kn) => { let t = ""; for (let i = 1; i <= 29; i++) t += (!kn || known(i)) && S.picks[i] || "-"; return t; };   // kn＝続きまで読んだ分だけ
// 途中で閉じた所。今の記録と合わないものは使わない。返信したあとの続きは、相談ごとに覚える（a: {番号: [返信, 秒]}）
function aPos(n) { const m = (ST.pos() || {}).a, x = m && m[n]; return Array.isArray(x) && x[0] === S.picks[n] ? Math.max(0, Number(x[1]) || 0) : 0; }
// 読みかけの所は、最後に開いた画面だけが書く（古い画面が、新しい続きを上書きしない）
const mine = () => { const p = ST.pos(); return !p || !p.own || p.own === ST.tab; };
function setPos(q, n, a, claim) {
  if (!claim && !mine()) return;   // 相談ごとの位置も、最後に開いた画面だけが書く   // q＝いま読んでいる所（null で消す） / a＝その相談の続きの位置（null で消す）
  const w = ST.pos() || {}, m = Object.assign({}, w.a || (w.kind === "a" && w.no && w.k ? { [w.no]: [w.k, w.t] } : null));   // 相談ごとの欄が無い、前の版の読みかけも引き継ぐ
  if (n) { if (a) m[n] = a; else delete m[n]; }
  for (const i in m) if (!S.picks[i] || !Array.isArray(m[i]) || m[i][0] !== S.picks[i] || known(i)) delete m[i];
  const o = ST.pos() || {}, qq = q && q.kind === "q" && q.no ? { no: q.no, name: q.name, t: q.t, run: q.run } : o.q && !S.picks[o.q.no] ? o.q : null;   // 返信前の読みかけは、ほかの相談の続きを読んでも残す
  if (q === undefined) q = Object.assign({}, o); else if (q) q.own = ST.tab;
  ST.setPos(q || qq || Object.keys(m).length ? Object.assign({}, q, { a: m, q: qq }) : null);
}
// まだ返信していない相談の読みかけ
function midQ(n) { const x = (ST.pos() || {}).q; return x && x.no === n && x.run === S.run && !S.picks[n] && n === nextNo() && x.name === qBase(n) && x.t > 0 ? { no: n, kind: "q", t: Number(x.t) || 0 } : null; }
function resume() {
  const p = ST.pos();
  if (p && p.run === S.run && BASES[p.name]) {
    const t = Math.max(0, Number(p.t) || 0);
    if (p.no === 0 && p.name === "ep00_q" && !S.pro) return { no: 0, kind: "q", t };
    if (p.kind === "q" && S.pro && p.no === nextNo() && p.name === qBase(p.no)) return { no: p.no, kind: "q", t };
    if (p.kind === "a" && p.no >= 1 && S.picks[p.no] === p.k && p.name === aBase(p.no, p.k)) return { no: p.no, kind: "a", k: p.k, t };
  }
  let m = 30; while (m > 0 && !S.picks[m]) m--;   // 最後に返信した相談の続きを、まだ読み終えていない
  if (m === 29 && unread()) m = unread();
  if (m && S.pro && !known(m)) return { no: m, kind: "a", k: S.picks[m], t: aPos(m) };
  if (S.pro && nextNo()) return midQ(nextNo());
  return null;
}
function goResume(x) {
  if (!x.no) return playPrologue(x.t);
  if (x.kind === "q") return startEp(x.no, { from: x.t });
  playA(x.no, x.k, { from: x.t });
}
function qBase(no) { if (no === 10 && result(1) === "ok" && BASES.ep10_q_ok1) return "ep10_q_ok1"; return `ep${pad(no)}_q`; }
function pic(n) { const ph = (BASES[qBase(n)] || {}).ph; return ph ? `e/assets/${ph}` : `e/c/ep${pad(n)}.webp`; }
function shown() { let ok = 0, ng = 0; for (let n = 1; n <= 29; n++) if (known(n)) result(n) === "ok" ? ok++ : ng++; return { ok, ng }; }   // 画面に出す数（まだ読んでいない続きの結果は、先に見せない）
const recHtml = (c) => `あなたの記録　<span class="o">無事 ${c.ok}人</span>｜途切れた ${c.ng}人`;

// ---------- 音 ----------
const AUD = $("#aud"), BGM = $("#bgm"), SFX = $("#sfx"), FXA = $("#fxa");
let bgmTarget = 0, bgmTimer = 0;
function bgm(vol, ms) {
  bgmTarget = S.mute ? 0 : Math.min(1, vol * 2); clearInterval(bgmTimer);
  if (bgmTarget > 0 && BGM.paused && !document.hidden) { BGM.volume = 0; BGM.play().catch(() => {}); }
  const step = 40, n = Math.max(1, Math.round((ms || 800) / step)), v0 = BGM.volume, dv = (bgmTarget - v0) / n; let i = 0;
  bgmTimer = setInterval(() => { i++; BGM.volume = Math.max(0, Math.min(1, v0 + dv * i)); if (i >= n) { clearInterval(bgmTimer); if (bgmTarget === 0) BGM.pause(); } }, step);
}
function se(name, vol) { if (S.mute || document.hidden) return; try { SFX.src = CDN + name + ".m4a"; SFX.volume = vol == null ? 0.5 : vol; SFX.play().catch(() => {}); } catch (e) {} }
function unlockAudio() {   // iPhone では最初のタップの中で一度鳴らしておくと、あとから再生できる
  [AUD, SFX, FXA].forEach((a) => { try { a.muted = true; const p = a.play(); if (p) p.then(() => { a.pause(); a.muted = false; }).catch(() => { a.muted = false; }); } catch (e) {} });
}

// ---------- 画面の切り替え ----------
const app = $("#app");
let ROUTE = "";
function go(r) { ROUTE = r; if (r) enter(); closeSheet(); render(); }
function render() {
  window.scrollTo(0, 0); document.body.classList.remove("scrolled");
  paintTabs();
  if (ROUTE === "list") return list();
  if (ROUTE === "ends") return ends();
  if (ROUTE === "set") return settings();
  return title();
}
// 下のタブ（スマホアプリと同じ形。12/7 本人『ブラウザゲームっぽくて嫌…スマホアプリっぽく洗練して』）
const TABS = [["", "ホーム", "home"], ["list", "相談", "chat"], ["ends", "エンディング", "end"], ["set", "設定", "set"]];
function paintTabs() {
  const t = $("#tabs"); t.hidden = false;
  t.innerHTML = TABS.map(([r, l, ic]) => `<button type="button" data-go="${r}" class="${ROUTE === r ? "on" : ""}" aria-label="${l}">${TI[ic]}<span>${l}</span>${r === "list" && nextNo() && S.pro ? '<i class="dot"></i>' : ""}</button>`).join("");
}
$("#tabs").addEventListener("click", (ev) => { const b = ev.target.closest("[data-go]"); if (b && b.dataset.go !== ROUTE) { go(b.dataset.go); } });
// 大きな見出し（下へ送ると上の細い帯に見出しが入る）
function nav(t, sub, right) {
  return `<header class="nav"><div class="nv-s">${esc(t)}</div></header><div class="lt"><div class="lt-r"><h1>${esc(t)}</h1>${right || ""}</div>${sub ? `<p>${sub}</p>` : ""}</div>`;
}
addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 44), { passive: true });
function top(t) { return nav(t, ""); }
app.addEventListener("click", (ev) => { const b = ev.target.closest("[data-go]"); if (b) { go(b.dataset.go); } });

function toast(t, ms) { const d = $("#toast"); d.textContent = t; d.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (d.hidden = true), ms || 2400); }

// ---------- 最初のタップ ----------
function gate() {
  app.innerHTML = `<div id="gate"><div class="moon">${MOON}</div><div class="t1">タップして はじめる</div><div class="t2">音が出ます　イヤホンでどうぞ<br>この物語はフィクションです</div></div>`;
  $("#gate").addEventListener("click", () => { unlockAudio(); bgm(0.55, 1800); go(""); Y("start", 0); window.YOMU_PERSIST(); }, { once: true });
}

// ---------- 表紙 ----------
let titleTl = null, titled = false;
function title() {
  if (titleTl) titleTl.kill();
  const c = shown(), nx = nextNo(), started = c.ok + c.ng > 0, rs = resume();
  const left = 3 - Object.keys(S.ends).length;
  const ctaLabel = !S.pro && !rs ? "はじめる" : rs || nx ? "つづきから" : left ? "別の結末をさがす" : "相談の一覧へ";
  const ctaSub = rs ? (!rs.no ? "序章の途中から" : rs.kind === "q" ? `相談 No.${pad(rs.no)} の途中から` : `No.${pad(rs.no)} の続きから`) : !S.pro ? "序章から" : nx ? `相談 No.${pad(nx)} が届いています` : left ? `まだ見ていない結末が、${left}つあります` : "3つの結末を、すべて見ました";
  app.innerHTML = `<div id="title">
    <div class="kv" style="background-image:url(e/c/c30_genkan_cover.webp)"></div><div class="kv2"></div><div class="noise"></div><div class="flick"></div>
    <div class="ghosts"></div>
    <div class="notif"><div class="ic">${MOON}</div><div class="nt"><div class="n1"><span>たすけてチャット</span><span>いま</span></div><div class="n2">${nx ? `新しい相談が届きました（No.${pad(nx)}）` : c.ok ? "あなたの返信で、朝を迎えた人がいます" : "30件の相談が、終わりました"}</div></div></div>
    <div class="logo"><div class="mk">${MOON}<span>相談アプリ</span></div><h1>${[..."たすけてチャット"].map((ch) => `<span class="ch">${ch}</span>`).join("")}</h1>
      <div class="sub">あなたの返信で、<b>結末</b>が変わる。</div></div>
    <div class="menu">
      ${started ? `<div class="chip">${recHtml(c)}</div>` : ""}
      <button class="pbtn" type="button" id="tstart"><span class="pb-ic">${TI.play}</span><span class="pb-t"><b>${ctaLabel}</b><small>${ctaSub}</small></span></button>
      <a class="wjump" data-f="moii" href="${MOII}">「もういいかい」を遊ぶ<span>${TI.chev}</span></a>
      <div class="wfoot">無料　全30話　音が出ます</div>
    </div></div>`;
  bgm(0.55, 1200);
  wireLinks();
  $("#tstart").onclick = () => { if (rs) return goResume(rs); if (!S.pro) return playPrologue(); if (nx) return next(nx); go(left ? "ends" : "list"); };
  // 動き: 表紙の絵がゆっくり寄る・光がゆれる・通知が降りる・題字が1字ずつ・吹き出しの影が浮かんで消える
  const T = $("#title"), tl = gsap.timeline(); titleTl = tl;
  // 押せるのは、ボタンが見えてから。題字の動きは最初の1回だけ（押せば飛ばせる）
  let ready = false; const on = () => { if (ready) return; ready = true; titled = true; setTimeout(() => { const m = $(".menu", T); if (m) m.style.pointerEvents = "auto"; }, 260); };
  T.addEventListener("pointerdown", () => { if (!ready && tl.time() > 0.5) { tl.progress(1, true); on(); } });
  gsap.fromTo($(".kv", T), { scale: 1.12 }, { scale: 1.0, duration: 14, ease: "power1.out" });
  const fl = $(".flick", T); gsap.to(fl, { opacity: 0.18, duration: 0.08, repeat: -1, yoyo: true, repeatDelay: 3.7, ease: "steps(1)" });
  tl.to($(".notif", T), { y: 0, duration: 0.6, ease: "back.out(1.6)" }, 0.6)
    .add(() => se("chime", 0.25), 0.65)
    .to($(".logo .mk", T), { opacity: 1, duration: 0.8 }, 1.0)
    .to($$(".logo h1 .ch", T), { opacity: 1, duration: 0.05, stagger: { each: 0.11, from: "random" } }, 1.2)
    .fromTo($(".logo h1", T), { filter: "blur(6px)" }, { filter: "blur(0px)", duration: 1.2 }, 1.2)
    .to($(".logo .sub", T), { opacity: 1, duration: 0.9 }, 2.4)
    .to($(".menu", T), { opacity: 1, duration: 0.8 }, 2.8)
    .add(on, 3.1)
    .to($(".notif", T), { y: "-140%", duration: 0.5, ease: "power2.in" }, 6.2);
  if (titled) { tl.progress(1, true); ready = true; $(".menu", T).style.pointerEvents = "auto"; }
  const G = $(".ghosts", T), lines = [["たすけて。だれか、いますか", 0], ["インターホンが1回鳴った", 0], ["開けないで", 1], ["お母さんの声みたい", 0], ["既読 0", 0], ["ねえ、返事をして", 0], ["ドアの外にいるのは、だれ？", 0]];
  let gi = 0;
  function ghost() {
    if (!document.body.contains(G)) return;
    const [t, me] = lines[gi++ % lines.length];
    const d = document.createElement("div"); d.className = "gb" + (me ? " me" : ""); d.innerHTML = esc(t) + `<span class="rd">${me ? "既読" : "23:4" + (gi % 10)}</span>`;
    d.style.left = (me ? 30 + Math.random() * 20 : 6 + Math.random() * 24) + "%"; d.style.top = Math.random() * 78 + "%"; G.appendChild(d);
    gsap.timeline({ onComplete: () => d.remove() }).fromTo(d, { opacity: 0, y: 14 }, { opacity: 0.55, y: 0, duration: 1.2 }).to(d, { opacity: 0, duration: 1.6, delay: 1.8 });
    setTimeout(ghost, 1700 + Math.random() * 900);
  }
  setTimeout(ghost, 3200);
}
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

// ---------- スマホの「戻る」で、ゲームの外へ出ない ----------
let HS = false, LASTEP = 0;
function enter(n) { if (n) LASTEP = n; if (!HS) { try { history.pushState({ y: 1 }, ""); HS = true; } catch (e) {} } }
addEventListener("popstate", () => {
  HS = false;
  if ($("#gate")) return;
  if (!$("#roll").hidden) { closeRoll(); $("#tabs").hidden = false; return go("ends"); }
  if (!P.hidden) return leave();
  if (!$("#sheet").hidden) { closeSheet(); if (ROUTE) enter(); return; }
  if (ROUTE) go("");
});
// ---------- 相談の一覧 ----------
function list() {
  const done = Object.keys(S.picks).length, nx = nextNo(), c = shown(), rs = resume();
  let h = nav("相談", `${done} / 30 件に返信しました`) + `<div class="wrap">
    <div class="stats"><div><b class="o">${c.ok}</b><span>無事</span></div><div><b>${c.ng}</b><span>途切れた</span></div><div><b>${30 - done}</b><span>のこり</span></div></div>`;
  if (rs && rs.no && rs.kind === "a") h += `<div class="group"><button class="cell link" type="button" id="lres"><span class="ic red">${TI.play}</span><span class="ct"><b>No.${pad(rs.no)} の続きを読む</b><span>返信したあとの話が、まだ途中です</span></span><span class="chev">${TI.chev}</span></button></div>`;
  if (nx && S.pro) {
    const e = ep(nx), mid = !!midQ(nx) || (rs && rs.kind === "q" && rs.no === nx);
    h += `<button class="feat" type="button" data-ep="${nx}"><img class="cv" src="${pic(nx)}" alt=""><div class="sh"></div>
      <div class="fi"><span class="pill red"><i></i>${mid ? "読みかけ" : "新しい相談"}</span><div class="fno">相談 No.${pad(nx)}${nx % 5 === 0 ? "　特別な回" : ""}</div><div class="ftt">${esc(ttl(e))}</div></div><span class="fgo">${TI.play}開く</span></button>`;
  }
  h += `<div class="sech">すべての相談</div>${done ? '<p class="hint">返信した相談を押すと、「ここから戻る」で選び直せます</p>' : ""}<div class="grid">`;
  for (const e of EPS) {
    const n = e.no, open = unlocked(n) && (S.pro || !!S.picks[n]), r = result(n), sp = n % 5 === 0, past = !S.picks[n] && viewed(n).length > 0;
    if (!open && !past) { h += `<button class="ep lock" type="button" data-ep="${n}"><div class="lk">${TI.lock}</div><div class="no">No.${pad(n)}</div><div class="tt dim">まだ届いていません</div></button>`; continue; }
    const st = S.picks[n] ? (known(n) ? (n === 30 ? '<div class="st ng">読みました</div>' : `<div class="st ${r}">${r === "ok" ? TI.check + "無事" : "途切れた"}</div>`) : '<div class="st ng">続きが途中</div>') : open ? '<div class="st new">新着</div>' : '<div class="st ng">前に返信</div>';
    h += `<button class="ep ${S.picks[n] ? "done " + (known(n) ? r : "") : open ? "new" : "past"}" type="button" data-ep="${n}"><img class="cv" src="${pic(n)}" alt="" loading="lazy"><div class="sh"></div>
      <div class="no">No.${pad(n)}</div>${sp ? '<div class="sp">特別な回</div>' : ""}
      <div class="tt">${esc(ttl(e))}</div>
      ${st}</button>`;
  }
  h += `</div></div>`;
  app.innerHTML = h;
  bgm(0.4, 800);
  if ($("#lres", app)) $("#lres", app).onclick = () => goResume(rs);
  if (LASTEP > 2) { const t = $(`.ep[data-ep="${LASTEP}"]`, app); if (t) t.scrollIntoView({ block: "center" }); }
  LASTEP = 0;
  $$(".ep, .feat", app).forEach((b) => (b.onclick = () => {
    const n = +b.dataset.ep;
    if (!S.pro && n === 1 && !S.picks[1]) { const x = resume(); return x ? goResume(x) : playPrologue(); }
    if (!unlocked(n) && !viewed(n).length) return toast(n === 30 && S.picks[29] ? `No.${pad(unread())} の続きを読み終えると届きます` : S.pro ? "前の相談に返信すると届きます" : "序章を読むと届きます");
    openEp(n);
  }));
}

// ---------- 話の扉 ----------
function sheet(html) { const s = $("#sheet"); s.innerHTML = `<div class="box"><div class="grab"></div>${html}</div>`; s.hidden = false; s.onclick = (ev) => { if (ev.target === s) closeSheet(); }; return s; }
function closeSheet() { const s = $("#sheet"); s.hidden = true; s.innerHTML = ""; }
function openEp(n) {
  if (gone()) return;
  const e = ep(n), k = S.picks[n], r = result(n), kn = known(n), rs = resume(), mid = rs && rs.no === n ? rs : midQ(n), open = unlocked(n), pv = !k && S.prev[n];
  let h = `<div class="door"><div class="hero" style="background-image:url(${pic(n)})"></div><div class="in">
    <div class="no">相談 No.${pad(n)}${n % 5 === 0 ? "　特別な回" : ""}</div><h3>${esc(ttl(e))}</h3><div class="who">${esc(n === 30 ? "相談者　？？？" : "相談者　" + e.who)}</div>`;
  if (k) h += `<div class="res">あなたの返信　${k}　${esc(e[k] || "")}${kn && n < 30 ? `<br>結果　<b class="${r === "ok" ? "o" : "g"}">${r === "ok" ? "相談者は 無事" : "返信が 途切れた"}</b>` : ""}</div>`;
  else if (pv) h += `<div class="res">前に選んだ返信　${pv}　${esc(e[pv] || "")}${open ? "" : `<br>No.${pad(nextNo() || unread())} から順に返信すると、もう一度選べます`}</div>`;
  h += `<div class="btns">`;
  if (!k && open) {
    h += mid ? `<button class="b1 red" type="button" data-a="mid">読みかけの所から</button><button class="b2" type="button" data-a="q">相談をはじめから読む</button>` : `<button class="b1 red" type="button" data-a="q">相談を開く</button>`;
    if (canSame(n)) { h += `<button class="b2" type="button" data-a="same">前と同じ返信（${pv}）で、次へ進む</button>`; const m = sameTo(n); if (m > n) h += `<button class="b2" type="button" data-a="all">No.${pad(m)} まで、前と同じ返信にする</button>`; }
  }
  if (k) {
    if (!kn) h += `<button class="b1 red" type="button" data-a="a">返信の続きを読む</button>`;
    h += `<button class="${kn ? "b1 red" : "b2"}" type="button" data-a="back">${kn ? TI.redo : ""}ここから戻る</button><div class="bnote">分かれ目に戻って、返信を選び直します</div>`;
    if (kn) h += `<button class="b2" type="button" data-a="a">返信のあとの続きを、もう一度見る</button>`;
    h += `<button class="b2" type="button" data-a="q">相談から、もう一度見る</button>`;
  }
  for (const x of viewed(n)) if (x !== k) h += `<button class="b2" type="button" data-a="old" data-k="${x}">返信 ${x} の続きを、もう一度見る</button>`;
  h += `<button class="b3" type="button" data-a="x">閉じる</button></div></div></div>`;
  const s = sheet(h);
  const ACT = { x: closeSheet, mid: () => { closeSheet(); goResume(mid); }, q: () => { closeSheet(); startEp(n, k ? { watch: true } : {}); }, a: () => { closeSheet(); playA(n, k, { replay: kn, from: kn ? 0 : aPos(n) }); }, back: () => { closeSheet(); back(n); }, same: () => { closeSheet(); same(n, n); }, all: () => { closeSheet(); same(n, sameTo(n)); } };
  $$("[data-a]", s).forEach((b) => (b.onclick = () => { if (gone()) return; if (b.dataset.a === "old") { closeSheet(); return playA(n, b.dataset.k, { replay: true }); } ACT[b.dataset.a](); }));
}
// 次の相談へ。前に返信したことのある相談なら扉を出す（同じ返信で通るか、選び直すかを決められる）
function next(n) { const r = midQ(n); if (r) return goResume(r); if (S.prev[n]) { stopBase(); go("list"); openEp(n); } else startEp(n); }
// 戻る前と同じ返信で進む（n から m まで）
function sameTo(n) { let m = n; while (m < 29 && !S.picks[m + 1] && canSame(m + 1)) m++; return m; }
function same(n, m) {
  S = ST.read(); if (nextNo() !== n || !canSame(n)) return render();
  upd((o) => { for (let i = n; i <= m; i++) if (!o.picks[i] && o.prev[i]) { o.picks[i] = o.prev[i]; delete o.prev[i]; } }); setPos(null);
  Y("same", n, String(m - n + 1)); se("chime", 0.25);
  const nx = nextNo(); LASTEP = nx || m; go("list");
  toast(m > n ? `No.${pad(n)} 〜 No.${pad(m)} を、前と同じ返信にしました` : `No.${pad(n)} を、前と同じ返信にしました`);
  if (nx && S.prev[nx]) openEp(nx);
}
// ---------- ここから戻る（12/31 本人『助けれた、助けれてないみたいなやつまで戻って、そこからまた分岐させていける』）----------
// 分かれ目（二択の少し前）へ戻る。記録が変わるのは、返信を選んだ時だけ。途中でやめたら元のまま
function back(n) {
  const later = Object.keys(S.picks).map(Number).filter((x) => x > n);
  if (!later.length) return startEp(n, { redo: true });
  const s = sheet(`<div class="in"><div class="sh-ic red">${TI.redo}</div><h3>No.${pad(n)} の分かれ目へ<wbr>戻りますか？</h3>
    <p>返信を選び直して、そこから先を順番に遊び直します。</p>
    <ul class="bl"><li><b>選び直しになる</b><span>返信を変えると、No.${pad(later[0])}${later.length > 1 ? ` 〜 No.${pad(later[later.length - 1])}` : ""} の${later.length}件。前と同じ返信で、すぐ進むこともできます</span></li><li><b>残る</b><span>見たエンディングと、読んだ続き</span></li></ul>
    <div class="btns"><button class="b1 red" type="button" id="r1">ここから戻る</button><button class="b3" type="button" id="r0">やめる</button></div></div>`);
  $("#r0", s).onclick = closeSheet;
  $("#r1", s).onclick = () => { closeSheet(); startEp(n, { redo: true }); };
}

// ---------- 再生 ----------
const P = $("#player"), PF = $("#pframe");
let CUR = null, raf = 0, barT = 0;
window.TCPLAYER = {
  prepare(D) {   // player.html が buildChat の前に呼ぶ: 記録の数字と No.30 の3つめの返信
    if (!CUR) return;
    const c = countsOf(CUR.snap || snap(true).slice(0, Math.max(0, CUR.no - 1))); D.rec0 = { ok: c.ok, ng: c.ng }; D.recLabel = "あなたの記録";
    if (CUR.no === 30 && CUR.kind === "q" && D.choices && okBefore30() >= NEED_TRUE && !D.choices.find((x) => x.k === "C")) {
      D.choices.push({ k: "C", label: "あの夜の1通目に、「ここにいるよ」と返信する" }); CUR.hasC = true;
    }
  },
  ready(win, tl, D) {
    if (!CUR || CUR.win) return;
    CUR.win = win; CUR.tl = tl; CUR.D = D;
    win.document.addEventListener("click", onFrameClick, true);
    fit(); $("#pfade").classList.add("off");
    if (CUR.redo && !CUR.from) {   // 分かれ目の少し前の、発言の頭から（写真が大きく出ている間は避ける）
      const c = CUR.B.choice, inZ = (t) => (D.zooms || []).some((z) => z.t0 - 0.2 < t && t < z.t1 + 0.6), L = (D.gv || []).map((v) => v[1]).filter((t) => t <= c - 4 && t > c - 26 && !inZ(t));
      if (L.length) CUR.start = Math.max(0, Math.max(...L) - 0.12);
    }
    tl.time(CUR.start);
    startBeats();
  },
};
function fit() {
  const f = $("iframe", PF); if (!f) return;
  const s = Math.min(innerWidth / 1080, innerHeight / 1920);
  f.style.transform = `scale(${s}) translate(-50%,-50%)`;
}
addEventListener("resize", fit);
function showBar() { $("#pbar").classList.remove("hide"); }   // 読み進める形では上の帯は出しっぱなし（オート・速さ・とばすをいつでも押せる）
const BGM_EP = 0.45;   // 話の中の曲の大きさ（bgm() で2倍＝0.9。曲のファイルを −6dB で焼いてあるので約 −28LUFS＝声より約13dB小さい。iPhone は音量が効かないのでファイルの −27LUFS のまま）
function openBase(name, opt) {
  stopBase(true);
  const B = BASES[name];
  CUR = Object.assign({ name, B, opt: opt || {}, run: S.run, start: B.start || 0, auto: AUTO, mode: "load", paused: false, picked: false, armed: !!(opt && opt.watch), ended: false, kind: name.includes("_a") ? "a" : "q" }, opt || {}); paintAuto();
  P.hidden = false; $("#tabs").hidden = true; closeSheet(); $("#pfade").classList.remove("off"); $("#ptap").hidden = true; $("#pwait").hidden = true;
  const old = $("#result"); if (old) old.remove(); P.classList.remove("res");
  $("#pname").textContent = opt.label || "";
  $("#pskip").hidden = !(S.seen[name] && !CUR.redo);
  $("#pspeed").textContent = RATE > 1 ? "1.5倍" : "1倍";
  $("#phint").style.opacity = 1;
  showBar();
  bgm(BGM_EP, 900);
  const me = CUR; const wd = () => { CUR.wd = setTimeout(() => { if (CUR !== me || CUR.going) return; if (document.hidden || CUR.later) return wd(); broken(); }, 15000); }; wd();   // 画面が隠れていた間は、失敗に数えない
  AUD.src = `${CDN}${name}.m4a`; AUD.load(); FXA.pause(); FXA.src = `${CDN}${name}_fx.m4a`; FXA.load();
  PF.innerHTML = `<iframe src="e/player.html?b=${encodeURIComponent(name)}" title="相談の画面"></iframe>`;
  fit(); if (CUR.keep) { const q = ST.pos(); if (q && q.own !== ST.tab) { q.own = ST.tab; ST.setPos(q); } }   // この画面が、続きを書く役になる
  cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
}
// 電波が悪くて読み込めない・止まったとき: 押せば同じ所から読み直せる
function broken() {
  if (!CUR || CUR.broken) return; CUR.broken = true; Y("neterr", CUR.no);
  clearTimeout(CUR.autoT); try { AUD.pause(); FXA.pause(); } catch (e) {}
  $("#pfade").classList.add("off"); $("#pwait").hidden = true; const b = $("#ptap button"); b.innerHTML = "読み込めませんでした<br><small>押すと、もう一度読み込みます</small>"; $("#ptap").hidden = false;
}
AUD.addEventListener("error", () => { if (CUR && AUD.getAttribute("src")) broken(); });
function reload_() { const c = CUR, at = c.beats && c.bi >= 0 ? c.beats[c.bi].s : c.opt.from || 0; openBase(c.name, Object.assign({}, c.opt, { start: c.start, from: at, hold: 0 })); }
// ---------- 読み進める形（12/6 本人『クリックしたら文字がバババッと出て、音声が止まって、もう一回押したら次の会話に行く』）----------
// 声ごとに区切る。押す→今の発言の文字が全部出て声が止まる。もう一回押す→次の発言と声。曲は別に流しっぱなし
function makeBeats() {
  const D = CUR.D, st = CUR.start, END = CUR.B.END;
  const gv = (D.gv || []).filter(([id, s]) => s > st + 0.05).map(([id, s, d]) => ({ id, s, d })).sort((x, y) => x.s - y.s);
  // 動きの最中（吹き出しが出る・消える・入力中…・写真が寄る／戻る）では止めない
  const win = [];
  D.items.forEach((it) => {
    if (it.kind === "typing") win.push([it.t - 0.02, (it.until || it.t + 1.2) + 0.02]);
    else { win.push([it.t - 0.02, it.t + 0.5]); if (it.until) win.push([it.until - 0.02, it.until + 0.35]); }
  });
  (D.zooms || []).forEach((z) => { win.push([z.t0 - 0.02, z.t0 + 0.55]); win.push([z.t1 - 0.02, z.t1 + 0.55]); });
  const bs = [st];
  gv.forEach((v, i) => {
    if (i + 1 >= gv.length) return;
    const vend = v.s + v.d, ni = (D.items || []).find((it) => it.id === gv[i + 1].id);
    const nx = Math.min(gv[i + 1].s, ni && ni.t > vend ? ni.t : Infinity);   // 次の吹き出しが出る前に止める
    let p = Math.min(vend + 0.35, nx - 0.05);
    for (let k = 0; k < 8; k++) {
      const fx = (D.gsfx || []).find(([t, d]) => t < p && p < t + d + 0.05);   // 効果音が鳴っている途中なら、鳴り終わるまで待つ
      if (fx && fx[0] + fx[1] + 0.06 < nx - 0.05) { p = fx[0] + fx[1] + 0.06; continue; }
      if (fx && fx[0] - 0.02 > vend) { p = fx[0] - 0.02; continue; }   // 次の発言に重なる効果音は、押した後に次の発言と一緒に鳴らす
      const w = win.find(([a, b]) => a < p && p < b); if (!w) break;
      p = w[0] - 0.01 > vend ? w[0] - 0.01 : Math.min(w[1] + 0.01, nx - 0.05);
    }
    if (p > bs[bs.length - 1] + 0.3 && p < END - 0.3) bs.push(p);
  });
  // 1つの声で吹き出しが2つ以上（「母はいつも、…」と「すぐ『寒い』って…」など）のときは、吹き出しごとのつなぎ目を足す
  // つなぎ目では止まらずに声が流れ続ける。途中で押したときだけ、その吹き出しまでで止まる（12/7 本人『一回押したのに2つ進む』）
  const soft = new Set();
  gv.forEach((v) => twSegs(v).forEach((g, i) => {
    if (!i) return; const q = g.s - 0.01;
    if (bs.some((x) => Math.abs(x - q) < 0.3) || q >= END - 0.3) return;
    bs.push(q); soft.add(q);
  }));
  bs.sort((a, b) => a - b);
  CUR.beats = bs.map((s, i) => ({ s, e: i + 1 < bs.length ? bs[i + 1] : END, soft: soft.has(s) }));
  const segs = []; gv.forEach((v) => twSegs(v).forEach((g) => segs.push(g)));
  CUR.beats.forEach((bt) => { bt.g = segs.filter((g) => g.s >= bt.s - 0.02 && g.s < bt.e - 0.02); bt.v = bt.g; });
}
function twEl(id) {   // その声の吹き出しの字（1文字ずつ出すために字を小分けにしておく）
  const it = CUR.win.__items && CUR.win.__items[id]; if (!it) return null;
  const el = it.node.querySelector(".bub, .band span, .mbub, .qt"); if (!el) return null;
  if (!el.__tw) {
    const doc = CUR.win.document, spans = [];
    const walk = (n) => {
      [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const f = doc.createDocumentFragment();
          for (const ch of c.textContent) { const sp = doc.createElement("span"); sp.textContent = ch; f.appendChild(sp); spans.push(sp); }
          c.replaceWith(f);
        } else if (c.nodeType === 1 && c.tagName !== "BR" && c.tagName.toLowerCase() !== "svg") walk(c);
      });
    };
    walk(el); el.__tw = spans; el.__n = spans.length;
  }
  return el;
}
function twSet(el, n) { if (el.__n === n) return; el.__tw.forEach((sp, i) => (sp.style.visibility = i < n ? "" : "hidden")); el.__n = n; }
function twSegs(v) {   // 1つの声で吹き出しが2つ以上（u5 と u5b など）のときは、声の長さを吹き出しが出る時刻で分ける
  if (v.segs) return v.segs;
  const its = (CUR.D.items || []).filter((it) => it.id === v.id || (it.id.length === v.id.length + 1 && it.id.startsWith(v.id) && /[a-z]$/.test(it.id))).sort((a, b) => a.t - b.t);
  const vend = v.s + v.d;
  v.segs = its.map((it, i) => ({ id: it.id, s: i ? it.t : v.s, e: i + 1 < its.length ? its[i + 1].t : vend }));
  return v.segs;
}
function twBeat(t) {
  const bt = CUR.beats[CUR.bi]; if (!bt) return;
  bt.g.forEach((g) => { const el = twEl(g.id); if (!el) return; const f = Math.max(0, Math.min(1, (t - g.s) / ((g.e - g.s) * 0.8 + 0.05))); twSet(el, Math.ceil(f * el.__tw.length)); });
}
function twAll() { const bt = CUR && CUR.beats && CUR.beats[CUR.bi]; if (!bt) return; bt.g.forEach((g) => { const el = twEl(g.id); if (el) twSet(el, el.__tw.length); }); }
function startBeats() {
  makeBeats(); CUR.bi = -1; CUR.mode = "wait";
  if (CUR.from > 0) { let j = 0; CUR.beats.forEach((b, i) => { if (b.s <= CUR.from + 0.02 && !b.soft) j = i; }); CUR.bi = j - 1; CUR.tl.time(CUR.beats[j].s); }   // 前に閉じた発言の頭から
  const c = CUR;
  const go_ = () => { if (CUR !== c || c.going) return; const w = (c.hold || 0) - Date.now(); if (w > 0) return setTimeout(go_, w); AUD.muted = FXA.muted = S.mute; nextBeat(true); };
  if (AUD.readyState >= 1) go_(); else AUD.addEventListener("loadedmetadata", go_, { once: true });
}
function nextBeat(first) {
  if (!CUR || CUR.mode === "end" || CUR.broken) return;
  if (document.hidden) { CUR.mode = "wait"; CUR.later = first ? 2 : 1; return; }   // 画面が隠れている間は、声を始めない
  clearTimeout(CUR.wd); CUR.going = true;
  clearTimeout(CUR.autoT); $("#pwait").hidden = true;
  if (CUR.bi >= CUR.beats.length - 1) return;
  (CUR.hidT || []).forEach((x) => (x.style.visibility = "")); CUR.hidT = [];
  CUR.bi++; const bt = CUR.beats[CUR.bi]; paintPrev(); at();
  if (Math.abs(AUD.currentTime - bt.s) > 0.06) { try { AUD.currentTime = bt.s; } catch (e) {} }
  // 待つ間に鳴らし切った効果音の残り（fxTail）があるときは、効果音は巻き戻さず、声がそこへ追いつくまで待ってから続ける
  const q = FXA.currentTime, tail = CUR.fxTail || 0; CUR.fxTail = 0;
  if (tail > bt.s + 0.06 && q > bt.s - 0.3) { CUR.fxHoldTo = tail; CUR.fxStop = tail; }
  else { if (FXA.paused || Math.abs(q - bt.s) > 0.12) { try { FXA.currentTime = bt.s; } catch (e) {} } CUR.fxHoldTo = 0; CUR.fxStop = bt.e; }
  AUD.playbackRate = FXA.playbackRate = RATE;
  CUR.tl.time(bt.s); twBeat(bt.s); CUR.mode = "play";
  const p = AUD.play(), me = CUR; if (p) p.catch((e) => { if (CUR !== me || me.broken || (e && e.name === "AbortError")) return; $("#ptap button").textContent = "▶ 再生する"; $("#ptap").hidden = false; });
  if (!CUR.fxHoldTo || FXA.currentTime < CUR.fxHoldTo - 0.05) FXA.play().catch(() => {});
  if (!first) $("#phint").style.opacity = 0;
}
function at() {
  if (CUR && CUR.keep && !CUR.picked && CUR.run === S.run) { const t = Math.round(CUR.beats[CUR.bi].s * 100) / 100; setPos({ no: CUR.no, kind: CUR.kind, k: CUR.k, name: CUR.name, run: CUR.run, t }, CUR.kind === "a" ? CUR.no : 0, CUR.kind === "a" ? [CUR.k, t] : null); }
  if (window.YOMU && CUR) window.YOMU.at(CUR.no + "|" + (CUR.kind === "q" ? "相談" : "続き") + "|" + Math.round(CUR.bi / CUR.beats.length * 100));
}
function endBeat(byTap) {   // 今の発言を最後まで出して止める
  if (!CUR || !CUR.beats) return;
  const bt = CUR.beats[CUR.bi], left = Math.max(0, bt.e - AUD.currentTime); AUD.pause();
  CUR.tl.time(bt.e - 0.001); twAll();
  try { AUD.currentTime = bt.e; } catch (e) {}
  if (CUR.bi >= CUR.beats.length - 1) { CUR.mode = "end"; CUR.tl.time(CUR.B.END); if (!CUR.ended) { CUR.ended = true; onEnd(); } return; }
  // 止まる点で鳴っている短い効果音（ノック・チャイム・ブルブル）は、待つ間に鳴らし切る
  const fx = (CUR.D.gsfx || []).find(([t, d]) => d <= 3.2 && t < bt.e && bt.e < t + d);
  CUR.fxTail = fx ? fx[0] + fx[1] : 0; CUR.fxStop = Math.max(bt.e, CUR.fxTail, CUR.fxHoldTo || 0);
  if (CUR.fxTail && FXA.paused && FXA.currentTime < CUR.fxTail - 0.05) FXA.play().catch(() => {});
  else if (!CUR.fxTail && !CUR.fxHoldTo && FXA.currentTime >= bt.e - 0.012) FXA.pause();
  if (!bt.g.length) { CUR.mode = "wait"; return nextBeat(); }   // 声の無い区切り（写真・時刻だけ）は待たずに次へ
  CUR.mode = "wait"; placeWait(bt); $("#pwait").hidden = false;
  // 待っている間は、次の人の「入力中…」の点は隠す（押したら出す）
  (CUR.D.items || []).forEach((it) => { if (it.kind === "typing" && it.t < bt.e && bt.e < (it.until || it.t + 1.2)) { const x = CUR.win.__items[it.id]; if (x) { x.node.style.visibility = "hidden"; CUR.hidT = (CUR.hidT || []).concat(x.node); } } });
  // オート: 声が終わったら少し間をおいて次へ。押して全部出したときは、声の残りの長さぶん読む時間をとる
  if (CUR.auto && !CUR.held) CUR.autoT = setTimeout(() => nextBeat(), byTap ? Math.min(4000, Math.max(1400, left * 1000 / RATE + 600)) : 900 / RATE);
}
function placeWait(bt) {   // ▼を、いま読んだ吹き出しの右下に付ける（よるの終わりの帯など、吹き出しが無いときは画面の下）
  const w = $("#pwait"); w.classList.remove("at"); w.style.left = w.style.top = "";
  const g = bt.g[bt.g.length - 1], it = g && CUR.win.__items && CUR.win.__items[g.id], f = $("iframe", PF);
  if (!it || !f) return;
  const el = it.node.querySelector(".bub, .band, .mbub, .card") || it.node, r = el.getBoundingClientRect(), fr = f.getBoundingClientRect(), k = fr.width / 1080;
  if (!r.width || r.bottom < 300 || r.bottom > 1900) return;
  w.style.left = fr.left + r.right * k + "px"; w.style.top = fr.top + r.bottom * k + "px"; w.classList.add("at");
}
function onTap() {
  if (!CUR || !CUR.tl || !CUR.beats) return;
  if (CUR.armed && !CUR.watch && !CUR.picked) return;   // 札が出たら、あとは札を選ぶだけ
  if (CUR.hold && Date.now() < CUR.hold) return;   // 「○日目の夜」の札が出ている間は押しても進まない
  if (!$("#ptap").hidden) return;
  // 12/7 本人『一回ピッて押して止めた時はそこの文章で止まって、次の文章にはもう一回押さないと』『もう一回押して流れ始めた時には、もう一回オートに戻って』
  if (CUR.mode === "play") { if (CUR.auto) { CUR.held = true; paintAuto(); } endBeat(true); }
  else if (CUR.mode === "wait") { if (CUR.held) { CUR.held = false; paintAuto(); } nextBeat(); }
}
$("#ptap button").onclick = (ev) => { ev.stopPropagation(); $("#ptap").hidden = true; if (CUR && CUR.broken) return reload_(); AUD.play().catch(() => {}); if (!FXA.ended) FXA.play().catch(() => {}); };
function tick() {
  raf = requestAnimationFrame(tick);
  if (!CUR || !CUR.tl || !CUR.beats || CUR.broken) return;
  if (!(CUR.mode === "play" && !CUR.fxHoldTo) && !FXA.paused && FXA.currentTime >= (CUR.fxStop || 0) - 0.012) FXA.pause();
  if (CUR.mode === "play" && CUR.fxHoldTo && FXA.paused && AUD.currentTime >= CUR.fxHoldTo) {   // 声が追いついたら効果音も続きから
    try { FXA.currentTime = AUD.currentTime; } catch (e) {}
    CUR.fxHoldTo = 0; CUR.fxStop = CUR.beats[CUR.bi].e; FXA.play().catch(() => {});
  }
  if (CUR.mode === "play") {
    if (window.YOMU) window.YOMU.alive();
    const now = Date.now(); if (AUD.currentTime !== CUR.lastT || AUD.paused) { CUR.lastT = AUD.currentTime; CUR.lastAt = now; CUR.slow = false; }   // 声が進まない＝通信待ち
    else if (now - CUR.lastAt > 20000) return broken();
    else if (now - CUR.lastAt > 3000 && !CUR.slow) { CUR.slow = true; toast("読み込み中です…"); }
    const bt = CUR.beats[CUR.bi], t = AUD.currentTime;
    const nb = CUR.beats[CUR.bi + 1];
    // 12/7 本人『オートで触らない時は、下の矢印なく、スルスルと動画のように流れていけばいい』＝オート中は止めずに次の発言へつなぐ
    if (nb && (nb.soft || (CUR.auto && !CUR.held)) && t >= bt.e - 0.012 && !AUD.ended) { twAll(); CUR.bi++; CUR.fxStop = Math.max(CUR.fxStop || 0, nb.e); CUR.tl.time(t); twBeat(t); paintPrev(); at(); }
    else if (t >= bt.e - 0.012 || AUD.ended) endBeat();
    else { CUR.tl.time(Math.max(t, bt.s)); twBeat(t); }
  }
  if (CUR.kind === "q" && CUR.B.choice != null && !CUR.choT && CUR.tl.time() >= CUR.B.choice) CUR.choT = Date.now();   // 札が見えた時刻
  if (CUR.kind === "q" && CUR.B.choice != null && !CUR.armed && CUR.tl.time() >= armAt()) arm();
}
function stopBase(keepFrame) {
  cancelAnimationFrame(raf);
  try { AUD.pause(); FXA.pause(); } catch (e) {}
  if (CUR) { clearTimeout(CUR.autoT); clearTimeout(CUR.wd); }
  $("#ptap").hidden = true;
  if (CUR && CUR.win) { try { CUR.win.document.removeEventListener("click", onFrameClick, true); } catch (e) {} }
  CUR = null; $("#pwait").hidden = true;
  if (!keepFrame) { PF.innerHTML = ""; P.hidden = true; $("#tabs").hidden = false; }
}
let AUTO = S.auto !== false;   // 12/7 本人『タップしなかったら勝手に進んでいくように』＝最初からオート。切ると押すまで待つ
function setAuto(v) { Y("auto", CUR && CUR.no, v ? "on" : "off"); AUTO = v; upd((o) => { o.auto = v; }); if (CUR) { CUR.auto = v; CUR.held = false; } paintAuto(); if (CUR && CUR.mode === "wait") { clearTimeout(CUR.autoT); if (v) CUR.autoT = setTimeout(() => nextBeat(), 700); } }
function paintAuto() { const on = AUTO && !(CUR && CUR.held), b = $("#ppause"); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); b.querySelector("span").textContent = on ? "オート" : "手動"; }
// 押して止めている間（手動の表示）に右上を押したら、オートに戻してそのまま流す
$("#ppause").onclick = (ev) => { ev.stopPropagation(); if (AUTO && CUR && CUR.held) { CUR.held = false; paintAuto(); if (CUR.mode === "wait") { clearTimeout(CUR.autoT); CUR.autoT = setTimeout(() => nextBeat(), 300); } } else setAuto(!AUTO); };
let RATE = S.rate;
$("#pspeed").onclick = (ev) => { ev.stopPropagation(); RATE = RATE > 1 ? 1 : 1.5; upd((o) => { o.rate = RATE; }); Y("speed", CUR && CUR.no, String(RATE)); AUD.playbackRate = FXA.playbackRate = RATE; $("#pspeed").textContent = RATE > 1 ? "1.5倍" : "1倍"; };
$("#pprev").onclick = (ev) => {
  ev.stopPropagation(); if (!CUR || !CUR.beats || CUR.mode === "end" || CUR.mode === "load") return;
  if ((CUR.armed && !CUR.watch) || CUR.picked) return;
  const now = CUR.bi, playedLong = CUR.mode === "play" && AUD.currentTime - CUR.beats[now].s > 1.2;
  let j = playedLong ? now : now - 1;
  while (j > 0 && (!CUR.beats[j].g.length || CUR.beats[j].soft)) j--;   // 声の無い区切り・吹き出しのつなぎ目はとばして、発言の頭へ
  if (j < 0) j = 0;
  clearTimeout(CUR.autoT); AUD.pause(); FXA.pause(); CUR.fxTail = 0; CUR.fxHoldTo = 0;
  // 先に出ていた吹き出しの字は、戻った先でまた1文字ずつ出す
  CUR.beats.forEach((bt, i) => { if (i >= j) bt.g.forEach((g) => { const el = twEl(g.id); if (el) twSet(el, 0); }); });
  if (CUR.auto) { CUR.held = true; paintAuto(); }   // 戻ったときも手で押した扱い＝その発言を読んだら止まる
  CUR.bi = j - 1; CUR.mode = "wait"; nextBeat();
  paintPrev();
};
function paintPrev() { const b = $("#pprev"); if (b) b.disabled = !CUR || !CUR.beats || CUR.bi <= 0 || (!!CUR.armed && !CUR.watch) || !!CUR.picked; }
$("#pskip").onclick = (ev) => {
  ev.stopPropagation(); if (!CUR || !CUR.beats) return;
  const B = CUR.B, to = CUR.kind === "q" && B.choice != null ? B.choice - 0.6 : B.END - 3.5;
  let j = 0; CUR.beats.forEach((bt, i) => { if (bt.s <= to) j = i; });
  if (j > CUR.bi) { AUD.pause(); FXA.pause(); CUR.bi = j - 1; CUR.mode = "wait"; nextBeat(); }
  $("#pskip").hidden = true;
};
$("#pback").onclick = (ev) => { ev.stopPropagation(); leave(); };
function leave() { const set = CUR && CUR.prologue && !CUR.keep; stopBase(); go(set ? "set" : "list"); }
document.addEventListener("visibilitychange", () => {   // ほかのアプリへ移ったら曲も止める
  if (document.hidden) BGM.pause(); else if (bgmTarget > 0 && !$("#gate")) BGM.play().catch(() => {});
  if (!document.hidden && CUR && CUR.later) { const f = CUR.later === 2; CUR.later = 0; nextBeat(f); }
});
document.addEventListener("visibilitychange", () => { if (document.hidden && CUR && CUR.mode === "play") { if (CUR.auto) { CUR.held = true; paintAuto(); } endBeat(); } });
$("#pframe").addEventListener("click", () => { window.YOMU_TAP(); onTap(); });
$("#pwait").addEventListener("click", () => onTap());
function onFrameClick(ev) {
  if (!CUR) return;
  const now = Date.now(); window.YOMU_TAP();
  const card = ev.target.closest && ev.target.closest(".btn.gpick");
  if (card) {   // 文字送りの連打のつもりのタップで、取り消せない二択を選ばないように
    ev.stopPropagation();
    if (now - (CUR.armT || 0) < 1200) return;
    if (window.YOMU_MASH(CUR.choT || CUR.armT)) { if (now - CUR.armT > 2200) toast("いちど指を離してから、選んでください"); return; }
    return pick(card.dataset.k);
  }
  onTap();
}

// 1日目の最後: 二択の札をボタンにする
function armAt() {   // 札の近くで流れる声（「あなたなら、AとB、どちらを選びますか？」）が言い終わってから
  if (CUR.armAt != null) return CUR.armAt;
  const c = CUR.B.choice; let e = c + 0.9;
  (CUR.D.gv || []).forEach(([id, st, d]) => { if (st < c + 4 && st + d > c - 1) e = Math.max(e, st + d + 0.5); });
  return (CUR.armAt = Math.min(e, CUR.B.END - 0.2));
}
function arm() {
  CUR.armed = true; CUR.armT = Date.now(); paintPrev();
  const doc = CUR.win.document, cards = $$("#stage > .btn", doc), ch = CUR.D.choices || [];
  cards.forEach((b, i) => { const c = ch[i]; if (!c) return; b.dataset.k = c.k; b.classList.add("gpick", "glow"); });
  if (CUR.hasC) {   // 3つめの返信 C: A・B を伏せ、C だけを先に出す（C を見せ切ってから A・B）
    const cC = cards.find((b) => b.dataset.k === "C"), ab = cards.filter((b) => b.dataset.k !== "C");
    ab.forEach((b) => b.classList.add("hidec"));
    if (cC) { cC.style.borderColor = "#fff"; }
    se("chime", 0.35);
    setTimeout(() => ab.forEach((b) => b.classList.remove("hidec")), 2600);
  }
}
function pick(k) {
  if (!CUR || CUR.picked || gone()) return;
  const n = CUR.no, redo = !!CUR.redo, old = S.picks[n];
  if (S.run !== CUR.run || (redo ? !S.picks[n] : nextNo() !== n && !S.picks[n])) { stopBase(); go("list"); return toast("ほかの画面で、記録が進んでいました"); }
  if (S.picks[n] && !redo) { k = S.picks[n]; toast("ほかの画面で、先に返信していました"); }
  CUR.picked = true; paintPrev();
  let later = 0;
  if (redo) ST.keep();
  upd((o) => {
    if (redo && old !== k) { for (let i = n + 1; i <= 30; i++) if (o.picks[i]) { o.prev[i] = o.picks[i]; delete o.picks[i]; later++; } o.run++; }   // 返信を変えたら、ここから先は選び直し。前の返信は prev に残す
    o.picks[n] = k; delete o.prev[n]; o.seen[CUR.name] = true;
  });
  const again = redo && old === k && !!S.seen[aBase(n, k)];   // 同じ返信を選び直しただけ＝読み返し。ほかの読みかけの所は動かさない
  if (!again) setPos({ no: n, kind: "a", k, name: aBase(n, k), run: S.run, t: 0 }, n, [k, 0], true);
  Y("choice", n, k, redo ? "redo" : ""); if (redo) Y("rewind", n, (old || "") + k, String(later));
  const doc = CUR.win.document;
  $$("#stage > .btn", doc).forEach((b) => { b.classList.remove("glow"); b.classList.add(b.dataset.k === k ? "chosen" : "dim"); });
  AUD.pause(); FXA.pause(); bgm(0.12, 300); se("don", 0.55);
  const c = CUR;   // 選んだ直後に ‹ で抜けたら、続きは始めない
  setTimeout(() => { if (CUR !== c) return; $("#pfade").classList.remove("off"); setTimeout(() => { if (CUR === c) playA(n, k, { replay: again }); }, 500); }, 1100);
}
function onEnd() {
  if (!CUR || gone()) return;
  const c = CUR, n = c.no, fresh = !c.replay && !c.watch;
  if (c.kind === "q") {
    if (c.prologue) { Y("pro_end", 0); upd((o) => { o.pro = true; o.seen[c.name] = true; }); if (c.keep) setPos(null); $("#pfade").classList.remove("off"); return setTimeout(() => { if (CUR !== c) return; if (c.keep && nextNo()) next(nextNo()); else { stopBase(); go(c.keep ? "list" : "set"); } }, 700); }
    if (c.watch) { $("#pfade").classList.remove("off"); return setTimeout(() => { if (CUR === c) playA(n, S.picks[n], { replay: known(n) }); }, 700); }
    bgm(0.32, 1500);   // 返信を待つ間は曲を小さく流す
    return;
  }
  const same_ = S.picks[n] === c.k && S.run === c.run;
  upd((o) => { o.seen[c.name] = true; if (n === 30 && fresh) o.ends[c.k] = /^[AB]{29}$/.test(c.snap) ? c.snap : "old"; });
  if (fresh && same_) setPos(mine() ? null : undefined, n);
  if (n === 30) { Y("ending", 30, c.k, fresh ? "" : "replay"); return setTimeout(() => { if (CUR !== c) return; stopBase(); openRoll(c.k, c.snap); }, 600); }
  showResult(n, c.k, fresh);
}
function showResult(n, k, fresh) {
  const r = result(n, k), mine = S.picks[n] === k;
  if (fresh) Y("ep_end", n, k, r);
  const c = shown(), nx = nextNo();
  const d = document.createElement("div"); d.id = "result";
  const ph = (BASES[qBase(n)] || {}).ph, im = ph ? `e/assets/${ph}` : `e/c/ep${pad(n)}.webp`;
  d.innerHTML = `<div class="rbg" style="background-image:url(${im})"></div><div class="rph ${r}" style="background-image:url(${im})"></div><div class="k1">No.${pad(n)}　${mine ? "あなたの返信" : "前に選んだ返信"} ${k}</div>
    <div class="k2 ${r}">${r === "ok" ? "相談者は、<br>無事です" : "返信が、<br>途切れました"}</div>
    <div class="k3">${mine ? recHtml(c) : "今の記録には、数えていません"}</div>
    <div class="btns">
      ${!nx && !S.picks[30] && unread() ? `<button class="b1 red" type="button" id="x5">No.${pad(unread())} の続きを読む</button>` : ""}${nx ? `<button class="b1 red" type="button" id="x1">${fresh ? "次の" : "届いている"}相談へ　No.${pad(nx)}</button>` : ""}
      ${mine ? `<button class="b2" type="button" id="x3">${TI.redo}ここから戻る</button>` : ""}
      <button class="b2" type="button" id="x2">相談の一覧へ</button>
    </div>`;
  P.appendChild(d); P.classList.add("res"); void d.offsetWidth; d.classList.add("on");
  window.YOMU_GUARD($(".btns", d), 1500);   // 連打の勢いで、次の話へ進ませない
  se(r === "ok" ? "chime" : "don", r === "ok" ? 0.3 : 0.5);
  bgm(0.4, 1500);
  if ($("#x1", d)) $("#x1", d).onclick = () => next(nx);
  if ($("#x5", d)) $("#x5", d).onclick = () => { const m = unread(); playA(m, S.picks[m], { from: aPos(m) }); };
  $("#x2", d).onclick = () => { stopBase(); go("list"); };
  if ($("#x3", d)) $("#x3", d).onclick = () => { const later = Object.keys(S.picks).some((x) => +x > n); if (later) { stopBase(); go("list"); } back(n); };
}
function label(n, kind) { return `No.${pad(n)}${kind === "a" ? " 続き" : ""}`; }
// o: redo＝分かれ目から選び直す / watch＝読み返すだけ（札は押せない） / from＝途中の秒から
function startEp(n, o) {
  o = o || {}; if (gone()) return;
  if (!unlocked(n) || (o.redo && !S.picks[n])) { stopBase(); return go("list"); }
  const name = qBase(n), B = BASES[name], watch = !!S.picks[n] && !o.redo;
  if (!P.hidden) $("#pfade").classList.remove("off");
  Y("ep_start", n, watch ? "watch" : o.redo ? "redo" : o.from ? "resume" : "q"); enter(n);
  const opt = { no: n, label: label(n, "q"), redo: !!o.redo, watch, from: o.from || 0, keep: !watch && !o.redo, snap: n === 30 ? snap() : null };
  if (o.redo) opt.start = Math.max(B.start || 0, B.choice - 8);
  openBase(name, opt);
  if (!watch && !o.redo && !o.from) { dayCard(n); CUR.hold = Date.now() + 1900; }
}
function dayCard(n) {
  const old = $("#dayc"); if (old) old.remove();
  const d = document.createElement("div"); d.id = "dayc";
  d.innerHTML = n === 30 ? `<div class="d1">最後の夜</div><div class="d2">30日目</div>` : `<div class="d1">回答者になって</div><div class="d2">${n}日目の夜</div>`;
  P.appendChild(d);
  gsap.timeline({ onComplete: () => d.remove() }).to(d, { opacity: 1, duration: 0.25 }).to(d, { opacity: 0, duration: 0.6, delay: 1.5 });
}
// replay＝読み返し（記録は動かさない）。そうでなければ、返信した直後の続き
function playA(n, k, o) {
  o = o || {}; if (gone()) return; enter(n);
  openBase(aBase(n, k), { no: n, k, label: label(n, "a"), replay: !!o.replay, from: o.from || 0, keep: !o.replay, snap: n !== 30 ? null : o.replay && (S.ends[k] || "").length === 29 ? S.ends[k] : snap() });
}
function playPrologue(from) { enter(); Y("pro_start", 0); openBase("ep00_q", { no: 0, prologue: true, label: "序章", from: from || 0, keep: !S.pro }); }

// ---------- エンドロール（No.30 のあと）----------
let ROLL = null;
function rollLines(k, sn) {
  const res = (i) => (sn[i - 1] === "-" ? null : result(i, sn[i - 1]));
  const e = ep(30), R = e.roll30 || {}, L = [];
  const okN = countsOf(sn).ok, ngNos = []; for (let i = 1; i <= 29; i++) if (res(i) === "ng") ngNos.push(i);
  const allOk = !ngNos.length && okN >= 29, sub = (t) => String(t).replace(/\{ok\}/g, okN).replace(/\{ng\}/g, ngNos.length);
  const add = (arr) => (arr || []).forEach((x) => {
    x = typeof x === "string" ? { text: x } : x; if (!x || x.text == null) return;
    if (!okN && /朝を迎えた人がいます/.test(x.text)) return;   // 無事が0人なら出さない
    if (x.when === "anyNg" && !ngNos.length) return; if (x.when === "noNg" && ngNos.length) return;
    if (x.when === "allOk" && !allOk) return; if (x.when === "notAllOk" && allOk) return;
    if (x.each === "ng") { ngNos.forEach((no) => L.push(Object.assign({}, x, { text: sub(x.text).replace(/\{no\}/g, pad(no)) }))); return; }
    L.push(Object.assign({}, x, { text: sub(x.text) }));
  });
  add((R.head || {})[k]); if (/[AB]/.test(sn)) L.push({ credits: true }); add((R.mid || {})[k]); add((R.tail || {})[k]);
  if (k === "B" && R.hint && okN < NEED_TRUE) L.push({ text: R.hint, color: "gray", hold: 4, keep: true });
  return L;
}
function openRoll(k, sn) {
  closeRoll(); P.hidden = true; PF.innerHTML = ""; $("#tabs").hidden = true; enter();
  const e = ep(30), rl = $("#roll");
  rl.innerHTML = `<div class="rbg" style="background-image:url(e/c/${k === "C" ? "c01_door" : "c30_hall"}.webp)"></div><button class="skip" type="button">とばす</button><div class="stage"></div>`; rl.hidden = false;
  const st = $(".stage", rl), L = rollLines(k, sn), R = { dead: false, t: 0, i: -1, cur: null, ended: false }; ROLL = R;
  BGM.currentTime = 0; bgm(0.7, 2500);
  const FIN = RM ? 0 : 900, FOUT = RM ? 0 : 600, GAP = RM ? 150 : 380;
  const wait = (ms, fn) => { clearTimeout(R.t); R.t = setTimeout(() => { if (R.dead) return; if (document.hidden) return wait(600, fn); fn(); }, ms); };   // 隠れている間は進めない
  const hold = (x) => (Number(x.hold) > 0 ? Number(x.hold) : 2.6) * 1000;
  function mk(x) {
    const d = document.createElement("div"); d.className = "rl " + (["white", "gray", "red", "warm", "gray2warm"].includes(x.color) ? x.color : "white");
    d.textContent = x.text; st.appendChild(d); void d.offsetWidth; d.classList.add("on");
    if (x.color === "gray2warm") setTimeout(() => d.classList.add("warm2"), FIN + 300);
    return d;
  }
  function credits(done) {   // 29人の相談者が、記録どおりに流れる
    let h = `<div class="ch">相談者</div>`;
    for (let i = 1; i <= 29; i++) { const x = ep(i), r = sn[i - 1] === "-" ? null : result(i, sn[i - 1]); h += `<div class="cr"><span class="n">No.${pad(i)}</span><span class="t">${esc(x.who)}<br>${esc(x.title)}</span><span class="r ${r}">${r === "ok" ? "無事" : r === "ng" ? "途切れた" : "未返信"}</span></div>`; }
    h += `<div class="ch" style="margin-top:30px">案内役</div><div class="cr"><span class="n">No.00</span><span class="t">よる</span><span class="r"></span></div>`;
    const c = document.createElement("div"); c.className = "credits"; c.innerHTML = h; rl.appendChild(c);
    const dist = c.offsetHeight + innerHeight + 40, dur = RM ? 0.2 : Math.max(18, dist / 70);
    R.tw = gsap.to(c, { y: -dist, duration: dur, ease: "none", onComplete: () => { c.remove(); done(); } });
  }
  function next() {
    if (R.dead) return; R.i++;
    if (R.i >= L.length) return fin();
    const x = L[R.i];
    if (x.credits) { R.cur = null; return credits(() => wait(GAP, next)); }
    const d = mk(x); R.cur = { d, x };
    wait(FIN + hold(x), () => { if (x.keep) { R.cur = null; return next(); } d.classList.add("out"); wait(FOUT, () => { d.remove(); R.cur = null; wait(GAP, next); }); });
  }
  function fin() {
    if (R.ended) return; R.ended = true; $(".skip", rl).hidden = true;
    const name = (e.ending || {})[k] || "";
    const b = document.createElement("div"); b.className = "end";
    b.innerHTML = `<div class="rl white on" style="font-size:13px;letter-spacing:.3em;color:#9aa1bb">エンディング ${k}「${esc(name)}」</div>
      <button class="b1 red" type="button" id="z1">エンディング一覧へ</button>${S.picks[30] ? `<button class="b2" type="button" id="z3">${TI.redo}ここから戻る</button>` : ""}<button class="b2" type="button" id="z2">タイトルへ</button>`;
    st.appendChild(b); b.style.visibility = "hidden"; setTimeout(() => { if (R.dead) return; b.style.visibility = ""; window.YOMU_GUARD(b, 1200); b.classList.add("on"); }, RM ? 100 : 1500);   // 最後の一文を読む間をとってから出す
    $("#z1", b).onclick = () => { closeRoll(); go("ends"); };
    if ($("#z3", b)) $("#z3", b).onclick = () => { closeRoll(); go("list"); startEp(30, { redo: true }); };
    $("#z2", b).onclick = () => { closeRoll(); go(""); };
  }
  function skipAll() {
    if (R.ended) return; clearTimeout(R.t); if (R.tw) R.tw.kill(); $$(".credits", rl).forEach((c) => c.remove());
    st.innerHTML = ""; const last = L.filter((x) => x.keep && x.text).pop(); if (last) mk(last); R.i = L.length; fin();
  }
  $(".skip", rl).onclick = skipAll;
  rl.onclick = (ev) => { if (ev.target.closest("button")) return; if (R.tw && R.tw.isActive()) { R.tw.timeScale(R.tw.timeScale() > 1 ? 1 : 4); return; } if (R.cur && !R.ended) { clearTimeout(R.t); const c = R.cur; R.cur = null; if (!c.x.keep) c.d.remove(); next(); } };
  void rl.offsetWidth; rl.classList.add("on"); wait(RM ? 200 : 1400, next);
}
function closeRoll() { if (ROLL) { ROLL.dead = true; clearTimeout(ROLL.t); if (ROLL.tw) ROLL.tw.kill(); } ROLL = null; const rl = $("#roll"); rl.hidden = true; rl.classList.remove("on"); rl.innerHTML = ""; }

// ---------- エンディング一覧 ----------
function ends() {
  const e = ep(30), N = e.ending || {}, any = ["A", "B", "C"].filter((k) => S.ends[k]);
  const desc = { A: "よるに、返事をした", B: "返事をしないで、画面を閉じた", C: "いちばん最初の夜に、返事をした" };
  let h = nav("エンディング", `${any.length} / 3 を見ました`) + `<div class="wrap"><div class="group">`;
  for (const k of ["A", "B", "C"]) {   // まだ見ていない結末は、名前も中身も行き方も出さない
    const g = !!S.ends[k];
    h += `<div class="cell endc ${g ? "got" : "lock"}"><div class="ek">${g ? k : TI.lock}</div><div class="ct"><b>${g ? `「${esc(N[k] || "")}」` : "まだ見ていない結末"}</b><span>${g ? esc(desc[k]) : "？？？"}</span></div>
      ${g ? `<button class="cap" type="button" data-end="${k}">${TI.play}見る</button>` : ""}</div>`;
  }
  h += `</div>`;
  if (any.length && any.length < 3) h += `<p class="note">返信が変わると、最後に届くものも変わります。</p>`;
  if (S.picks[30] && S.ends[S.picks[30]]) h += `<button class="cell link" type="button" id="e30"><span class="ic red">${TI.redo}</span><span class="ct"><b>最後の分かれ目へ、<wbr>ここから戻る</b><span>前の相談へは「相談」の一覧から戻れます</span></span><span class="chev">${TI.chev}</span></button>`;
  h += `<div class="sech">よるについて分かったこと</div><div class="group">`;
  for (const x of EPS) { if (!x.clue) continue; h += viewed(x.no).length ? `<div class="cell clue"><span class="cn">No.${pad(x.no)}</span><span class="ct">${esc(x.clue)}</span></div>` : `<div class="cell clue lk"><span class="cn">No.${pad(x.no)}</span><span class="ct">まだ読んでいない特別な回</span></div>`; }
  h += `</div>${LINKS()}</div>`;
  app.innerHTML = h; bgm(0.4, 800); wireLinks();
  $$("[data-end]", app).forEach((b) => (b.onclick = () => playA(30, b.dataset.end, { replay: true })));
  if ($("#e30", app)) $("#e30", app).onclick = () => back(30);
}

// ---------- はじめからやり直す（12/7 本人『最初からできるように、リセットできるようにして』）----------
// 返信・序章を見た印・見たエンディング・見た話（とばすボタン）を消す。音とオートの設定は残す
function askReset() {
  const s = sheet(`<div class="in"><div class="sh-ic red">${TI.redo}</div><h3>はじめからやり直しますか？</h3><p>序章からになります。返信と、見たエンディングが全部消えます。<br>途中の相談へ戻るだけなら、相談の一覧の「ここから戻る」を使ってください。</p>
    <div class="btns"><button class="b1 red" type="button" id="y1">はじめからやり直す</button><button class="b3" type="button" id="y0">やめる</button></div></div>`);
  $("#y0", s).onclick = closeSheet;
  $("#y1", s).onclick = () => {
    ST.keep(); upd((o) => { o.picks = {}; o.prev = {}; o.ends = {}; o.seen = {}; o.pro = false; o.run++; o.era++; }); ERA = S.era; titled = false; AUTO = S.auto; ST.setPos(null); Y("reset", 0);
    closeSheet(); go(""); toast("はじめからにしました");
  };
}

// ---------- ブラウザ版: チャンネルと、もう1つのゲームへの道 ----------
const CH = { youtube: ["YouTube", "https://www.youtube.com/@tasukete-chat"], tiktok: ["TikTok", "https://www.tiktok.com/@tasukete_chat"], instagram: ["Instagram", "https://www.instagram.com/tasukete_chat/"] };
const MOII = "../mouiikai/?utm_source=tasukete_game&utm_medium=game";
function LINKS() {
  const c = CH[(window.YOMU || {}).src] ? window.YOMU.src : "youtube";
  return `<div class="sech">ほかの物語</div><div class="group">
    <a class="cell link" data-f="moii" href="${MOII}"><span class="ic red">${TI.play}</span><span class="ct"><b>「もういいかい」を遊ぶ</b><span>全14話・12の結末。同じく無料です</span></span><span class="chev">${TI.chev}</span></a>
    <a class="cell link" data-f="${c}" href="${CH[c][1]}" target="_blank" rel="noopener"><span class="ic">${TI.chat}</span><span class="ct"><b>たすけてチャットの動画を見る</b><span>${CH[c][0]}</span></span><span class="chev">${TI.chev}</span></a></div>`;
}
function wireLinks() { $$("[data-f]").forEach((a) => a.addEventListener("click", () => Y("follow", null, a.dataset.f))); }
// ---------- 設定（iPhone の設定と同じ、まとまった一覧）----------
function settings() {
  let h = nav("設定", "") + `<div class="wrap">
    <div class="sech">再生</div>
    <div class="group">
      <div class="cell"><span class="ic">${TI.sound}</span><span class="ct"><b>音を消す</b></span><button class="tg ${S.mute ? "on" : ""}" type="button" id="s1" role="switch" aria-checked="${S.mute}" aria-label="音を消す"></button></div>
      <div class="cell"><span class="ic">${TI.auto}</span><span class="ct"><b>オートで進む</b><span>タップしなくても、次の発言へ進みます</span></span><button class="tg ${AUTO ? "on" : ""}" type="button" id="s5" role="switch" aria-checked="${AUTO}" aria-label="オートで進む"></button></div>
    </div>
    <div class="sech">物語</div>
    <div class="group">
      <button class="cell link" type="button" id="s2"><span class="ic">${TI.book}</span><span class="ct"><b>${S.seen.ep00_q ? "序章をもう一度見る" : "序章を見る"}</b></span><span class="chev">${TI.chev}</span></button>
      <button class="cell link" type="button" id="s3"><span class="ic red">${TI.redo}</span><span class="ct"><b class="dang">はじめからやり直す</b><span>返信と見たエンディングが消えます</span></span></button>
    </div>
${LINKS()}
    <p class="note">${ST.ok() ? "" : "<b>いまは、続きを保存できていません。</b>ブラウザの設定（プライベートブラウズなど）か、端末の空きを確かめてください。<br>"}続きは、このスマホ（パソコン）の、このブラウザの中に残ります。別のブラウザで開いたときや、ブラウザの履歴を消したときは、はじめからになります。<br><br>この物語はフィクションです。実在の人物・団体・アプリとは関係ありません。<br>BGM: かずち（OpenTracks）　効果音: 効果音ラボ<br>© 合同会社aliba　<a href="https://www.aliba.online/policies/privacy/" target="_blank" rel="noopener">プライバシーポリシー</a></p>`;
  h += `</div>`;
  app.innerHTML = h;
  $("#s1", app).onclick = () => { upd((o) => { o.mute = !o.mute; }); AUD.muted = FXA.muted = S.mute; if (S.mute) bgm(0, 300); else bgm(0.4, 600); settings(); };
  $("#s5", app).onclick = () => { setAuto(!AUTO); settings(); };
  $("#s2", app).onclick = () => playPrologue();
  $("#s3", app).onclick = askReset;
  wireLinks();
}

paintAuto();
document.body.classList.add("web");
fetch(CDN + "k1.bin").then((x) => x.arrayBuffer()).then((b) => {   // 曲は形を変えて置いてあるので、戻してから鳴らす
  const u = new Uint8Array(b); for (let i = 0; i < u.length; i++) u[i] ^= 0x5a;
  BGM.src = URL.createObjectURL(new Blob([u], { type: "audio/mp4" })); if (bgmTarget > 0 && !document.hidden) BGM.play().catch(() => {});
}).catch(() => {});
gate();
})();
