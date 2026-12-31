// たすけてチャット ゲーム版 v2（2026-12-06）
// 動画と同じ画面（e/chat.js）を e/player.html の中でその場で動かし、声・曲・効果音を混ぜた音（e/a/*.m4a）に合わせて進める。
// 相談（q）の最後の二択の札だけがボタンになり、選んだ方の続き（aA/aB）を再生する。
(function () {
"use strict";
const WEB = !!window.YOMU_WEB, CDN = window.YOMU_CDN || "e/a/";
const Y = (e, ep, k, v) => { try { window.YOMU && window.YOMU.ev(e, ep, k, v); } catch (x) {} };
const DATA = window.TCDATA, EPS = DATA.eps, BASES = DATA.bases;
const pad = (n) => String(n).padStart(2, "0");
const $ = (s, r) => (r || document).querySelector(s);
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
// 鍵なしで「はじめから遊び直す」をしたとき、見たエンディングを残すか（本人待ち 12/6。答えが出るまで残す＝true）
const REPLAY_KEEPS_ENDINGS = true;
// 動画で選ばれた返信（出た場所ごと。投稿の台帳から 2026-12-31）
const VIDEO = { youtube: "AAAABAAAAAAABBABBBABAABABABBBA", tiktok: "ABAAABABAABBBBABABBABAAABBBBAB", instagram: "ABABBABBBBBAABBABBBAABABBABBBB" };
const videoOf = (n) => { const y = (window.YOMU || {}).src, k = VIDEO[y] ? y : "youtube"; return [{ youtube: "YouTube", tiktok: "TikTok", instagram: "Instagram" }[k], VIDEO[k][n - 1]]; };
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
const SK = "tcg_v2";
function loadS() { try { return Object.assign({ picks: {}, key: false, ends: {}, mute: false, seen: {}, pro: false }, JSON.parse(localStorage.getItem(SK) || "{}")); } catch (e) { return { picks: {}, key: false, ends: {}, mute: false, seen: {}, pro: false }; } }
let S = loadS();
if (WEB) S.key = true;   // ブラウザ版は選び直しも無料
function saveS() { try { localStorage.setItem(SK, JSON.stringify(S)); } catch (e) {} }
window.addEventListener("storage", (ev) => { if (ev.key === SK) { S = loadS(); if (WEB) S.key = true; } });
const ep = (no) => EPS.find((e) => e.no === no);
const ttl = (e) => String(e.title).replace(/^No\.\d+\s*/, "");
function result(no, k) {   // その返信で相談者がどうなったか（ok / ng）。動画の続きの記録（rec）と同じ
  k = k || S.picks[no]; if (!k) return null;
  if (no === 30) return k === "A" ? "ng" : "ok";
  const b = BASES[`ep${pad(no)}_a${k}`]; return b ? b.rec : null;
}
function counts(skip) { let ok = 0, ng = 0; for (let n = 1; n <= 30; n++) { if (n === skip) continue; const r = result(n); if (r === "ok") ok++; else if (r === "ng") ng++; } return { ok, ng }; }
function okBefore30() { let n = 0; for (let i = 1; i <= 29; i++) if (result(i) === "ok") n++; return n; }
const unlocked = (no) => no === 1 || !!S.free || !!S.picks[no - 1] || !!S.picks[no];
const nextNo = () => { if (S.free && S.last) for (let n = S.last + 1; n <= 30; n++) if (!S.picks[n]) return n; for (let n = 1; n <= 30; n++) if (!S.picks[n]) return n; return null; };
function qBase(no) { if (no === 10 && result(1) === "ok" && BASES.ep10_q_ok1) return "ep10_q_ok1"; return `ep${pad(no)}_q`; }
function pic(n) { const ph = (BASES[qBase(n)] || {}).ph; return ph ? `e/assets/${ph}` : `e/c/ep${pad(n)}.webp`; }
const recHtml = (c) => `あなたの記録　<span class="o">無事 ${c.ok}人</span>｜途切れた ${c.ng}人`;

// ---------- 音 ----------
const AUD = $("#aud"), BGM = $("#bgm"), SFX = $("#sfx"), FXA = $("#fxa");
let bgmTarget = 0, bgmTimer = 0;
function bgm(vol, ms) {
  bgmTarget = S.mute ? 0 : Math.min(1, vol * 2); clearInterval(bgmTimer);
  if (bgmTarget > 0 && BGM.paused) { BGM.volume = 0; BGM.play().catch(() => {}); }
  const step = 40, n = Math.max(1, Math.round((ms || 800) / step)), v0 = BGM.volume, dv = (bgmTarget - v0) / n; let i = 0;
  bgmTimer = setInterval(() => { i++; BGM.volume = Math.max(0, Math.min(1, v0 + dv * i)); if (i >= n) { clearInterval(bgmTimer); if (bgmTarget === 0) BGM.pause(); } }, step);
}
function se(name, vol) { if (S.mute) return; try { SFX.src = CDN + name + ".m4a"; SFX.volume = vol == null ? 0.5 : vol; SFX.play().catch(() => {}); } catch (e) {} }
function unlockAudio() {   // iPhone では最初のタップの中で一度鳴らしておくと、あとから再生できる
  [AUD, SFX, FXA].forEach((a) => { try { a.muted = true; const p = a.play(); if (p) p.then(() => { a.pause(); a.muted = false; }).catch(() => { a.muted = false; }); } catch (e) {} });
}

// ---------- 画面の切り替え ----------
const app = $("#app");
let ROUTE = "";
function go(r) { ROUTE = r; if (r) enter(); closeSheet(); render(); }
function render() {
  window.scrollTo(0, 0); document.body.classList.remove("scrolled");
  paintTabs(); adBanner(ROUTE === "list" || ROUTE === "ends");
  if (ROUTE === "list") return list();
  if (ROUTE === "ends") return ends();
  if (ROUTE === "shop") return shop();
  if (ROUTE === "set") return settings();
  return title();
}
// 下のタブ（スマホアプリと同じ形。12/7 本人『ブラウザゲームっぽくて嫌…スマホアプリっぽく洗練して』）
const TABS = [["", "ホーム", "home"], ["list", "相談", "chat"], ["ends", "エンディング", "end"], ["shop", "選び直しの鍵", "key"], ["set", "設定", "set"]].filter((t) => !(WEB && t[0] === "shop"));
function paintTabs() {
  const t = $("#tabs"); t.hidden = false;
  t.innerHTML = TABS.map(([r, l, ic]) => `<button type="button" data-go="${r}" class="${ROUTE === r ? "on" : ""}" aria-label="${l}">${TI[ic]}<span>${l === "選び直しの鍵" ? "鍵" : l}</span>${r === "list" && nextNo() && S.pro ? '<i class="dot"></i>' : ""}</button>`).join("");
}
$("#tabs").addEventListener("click", (ev) => { const b = ev.target.closest("[data-go]"); if (b && b.dataset.go !== ROUTE) { go(b.dataset.go); } });
// 大きな見出し（下へ送ると上の細い帯に見出しが入る）
function nav(t, sub, right) {
  return `<header class="nav"><div class="nv-s">${esc(t)}</div></header><div class="lt"><div class="lt-r"><h1>${esc(t)}</h1>${right || ""}</div>${sub ? `<p>${sub}</p>` : ""}</div>`;
}
addEventListener("scroll", () => document.body.classList.toggle("scrolled", scrollY > 44), { passive: true });
function top(t) { return nav(t, ""); }
app.addEventListener("click", (ev) => { const b = ev.target.closest("[data-go]"); if (b) { go(b.dataset.go); } });

// ---------- 広告（12/7 本人『広告つけといて』）----------
// ストア版の包み（Capacitor など）が window.TCAds を用意したら、そちらで本物の広告を出す。試すページではテスト表示の枠だけ出す
//   TCAds.banner(true|false) … 一覧とエンディングの画面の下（タブのすぐ上）
//   TCAds.interstitial() → Promise … 話と話の間（2話ごと・No.03 から）。話の途中・選ぶ所・お金の画面には出さない
function adBanner(on) {
  if (WEB) return;
  if (window.TCAds && window.TCAds.banner) { try { window.TCAds.banner(on); } catch (e) {} return; }
  const b = $("#adb"); b.hidden = !on; document.body.classList.toggle("withad", on);
}
let adN = 0;
function adBreak(n, done) {
  if (WEB || n < 3 || (++adN) % 2) return done();
  if (window.TCAds && window.TCAds.interstitial) { bgm(0, 300); return window.TCAds.interstitial().then(done, done); }
  const d = document.createElement("div"); d.id = "adi";
  d.innerHTML = `<div class="adi-in"><div class="adi-tag">広告</div><div class="adi-box"><b>広告（テスト表示）</b><span>ストア版では、ここに全画面の広告が出ます</span></div><button type="button" class="adi-x" disabled>5</button></div>`;
  document.body.appendChild(d); let k = 5; const x = $(".adi-x", d);
  const t = setInterval(() => { k--; if (k > 0) { x.textContent = k; return; } clearInterval(t); x.disabled = false; x.innerHTML = "✕"; x.setAttribute("aria-label", "広告を閉じる"); }, 1000);
  x.onclick = () => { if (x.disabled) return; d.remove(); done(); };
}
function toast(t) { const d = $("#toast"); d.textContent = t; d.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => (d.hidden = true), 2400); }

// ---------- 最初のタップ ----------
function gate() {
  app.innerHTML = `<div id="gate"><div class="moon">${MOON}</div><div class="t1">タップして はじめる</div><div class="t2">音が出ます　イヤホンでどうぞ<br>この物語はフィクションです</div></div>`;
  $("#gate").addEventListener("click", () => { unlockAudio(); bgm(0.55, 1800); go(""); Y("start", 0); }, { once: true });
}

// ---------- 表紙 ----------
let titleTl = null;
function title() {
  if (titleTl) titleTl.kill();
  const c = counts(), nx = nextNo(), started = Object.keys(S.picks).length > 0;
  const begun = S.pro || (S.free && S.last);
  const ctaLabel = !begun ? "はじめる" : nx ? "つづきから" : "相談の一覧へ";
  const ctaSub = !begun ? "序章から" : nx ? `相談 No.${pad(nx)} が届いています` : "30件すべてに返信しました";
  app.innerHTML = `<div id="title">
    <div class="kv" style="background-image:url(e/c/c30_genkan_cover.webp)"></div><div class="kv2"></div><div class="noise"></div><div class="flick"></div>
    <div class="ghosts"></div>
    <div class="notif"><div class="ic">${MOON}</div><div class="nt"><div class="n1"><span>たすけてチャット</span><span>いま</span></div><div class="n2">${nx ? `新しい相談が届きました（No.${pad(nx)}）` : "あなたの返信で、朝を迎えた人がいます"}</div></div></div>
    <div class="logo"><div class="mk">${MOON}<span>相談アプリ</span></div><h1>${[..."たすけてチャット"].map((ch) => `<span class="ch">${ch}</span>`).join("")}</h1>
      <div class="sub">${WEB ? "あなたの返信で、<b>結末</b>が変わる。" : "返信は、<b>1回</b>だけ。"}</div></div>
    <div class="menu">
      ${started ? `<div class="chip">${recHtml(c)}</div>` : ""}
      <button class="pbtn" type="button" id="tstart"><span class="pb-ic">${TI.play}</span><span class="pb-t"><b>${ctaLabel}</b><small>${ctaSub}</small></span></button>
      ${WEB ? `<button class="wjump" type="button" id="tjump">動画で見た相談の、別の返信を選ぶ</button><div class="wfoot">無料　全30話　音が出ます<br><a href="https://www.aliba.online/policies/privacy/" target="_blank" rel="noopener">遊ばれ方を、名前なしで記録しています</a></div>` : ""}
    </div></div>`;
  bgm(0.55, 1200);
  if ($("#tjump")) $("#tjump").onclick = openAll;
  $("#tstart").onclick = () => { if (!begun) return playPrologue(); if (nx) return openEp(nx, true); go("list"); };
  // 動き: 表紙の絵がゆっくり寄る・光がゆれる・通知が降りる・題字が1字ずつ・吹き出しの影が浮かんで消える
  const T = $("#title"), tl = gsap.timeline(); titleTl = tl;
  gsap.fromTo($(".kv", T), { scale: 1.12 }, { scale: 1.0, duration: 14, ease: "power1.out" });
  const fl = $(".flick", T); gsap.to(fl, { opacity: 0.18, duration: 0.08, repeat: -1, yoyo: true, repeatDelay: 3.7, ease: "steps(1)" });
  tl.to($(".notif", T), { y: 0, duration: 0.6, ease: "back.out(1.6)" }, 0.6)
    .add(() => se("chime", 0.25), 0.65)
    .to($(".logo .mk", T), { opacity: 1, duration: 0.8 }, 1.0)
    .to($$(".logo h1 .ch", T), { opacity: 1, duration: 0.05, stagger: { each: 0.11, from: "random" } }, 1.2)
    .fromTo($(".logo h1", T), { filter: "blur(6px)" }, { filter: "blur(0px)", duration: 1.2 }, 1.2)
    .to($(".logo .sub", T), { opacity: 1, duration: 0.9 }, 2.4)
    .to($(".menu", T), { opacity: 1, duration: 0.8 }, 2.8)
    .to($(".notif", T), { y: "-140%", duration: 0.5, ease: "power2.in" }, 6.2);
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

// ---------- 動画で見た人の入口（ブラウザ版）: 30話を順番に関係なく開ける ----------
let HS = false, LASTEP = 0;
function enter(n) { if (n) LASTEP = n; if (WEB && !HS) { try { history.pushState({ y: 1 }, ""); HS = true; } catch (e) {} } }
if (WEB) addEventListener("popstate", () => {
  HS = false;
  if (!$("#roll").hidden) { closeRoll(); $("#tabs").hidden = false; return go("ends"); }
  if (!P.hidden) { stopBase(); enter(); return go("list"); }
  if (!$("#sheet").hidden) { closeSheet(); if (ROUTE) enter(); return; }
  if (ROUTE) go("");
});
function openAll() { if (!S.free) { S.free = true; saveS(); Y("jump", 0); } go("list"); }
// ---------- 相談の一覧 ----------
function list() {
  const done = Object.keys(S.picks).length, nx = nextNo(), c = counts();
  let h = nav("相談", `${done} / 30 件に返信しました`) + `<div class="wrap">
    <div class="stats"><div><b class="o">${c.ok}</b><span>無事</span></div><div><b>${c.ng}</b><span>途切れた</span></div><div><b>${30 - done}</b><span>のこり</span></div></div>`;
  if (nx && unlocked(nx) && (S.pro || (S.free && S.last))) {
    const e = ep(nx);
    h += `<button class="feat" type="button" data-ep="${nx}"><img class="cv" src="${pic(nx)}" alt=""><div class="sh"></div>
      <div class="fi"><span class="pill red"><i></i>新しい相談</span><div class="fno">相談 No.${pad(nx)}${nx % 5 === 0 ? "　特別な回" : ""}</div><div class="ftt">${esc(ttl(e))}</div></div><span class="fgo">${TI.play}開く</span></button>`;
  }
  if (WEB && !S.free) h += `<div class="group"><button class="cell link" type="button" id="ljump"><span class="ic">${TI.play}</span><span class="ct"><b>動画で見た相談を選ぶ</b><span>30件ぜんぶを、好きな所から読めるようにします</span></span><span class="chev">${TI.chev}</span></button></div>`;
  h += `<div class="sech">すべての相談</div><div class="grid">`;
  for (const e of EPS) {
    const n = e.no, open = unlocked(n), r = result(n), isNew = open && !S.picks[n], sp = n % 5 === 0;
    const cv = pic(n);
    if (!open) { h += `<button class="ep lock" type="button" data-ep="${n}"><div class="lk">${TI.lock}</div><div class="no">No.${pad(n)}</div><div class="tt dim">まだ届いていません</div></button>`; continue; }
    h += `<button class="ep ${isNew ? "new" : "done " + r}" type="button" data-ep="${n}"><img class="cv" src="${cv}" alt="" loading="lazy"><div class="sh"></div>
      <div class="no">No.${pad(n)}</div>${sp ? '<div class="sp">特別な回</div>' : ""}
      <div class="tt">${esc(ttl(e))}</div>
      ${isNew ? '<div class="st new">新着</div>' : `<div class="st ${r}">${r === "ok" ? TI.check + "無事" : "途切れた"}</div>`}</button>`;
  }
  h += `</div></div>`;
  app.innerHTML = h;
  bgm(0.4, 800);
  if ($("#ljump", app)) $("#ljump", app).onclick = openAll;
  if (WEB && LASTEP > 2) { const t = $(`.ep[data-ep="${LASTEP}"]`, app); if (t) t.scrollIntoView({ block: "center" }); LASTEP = 0; }
  $$(".ep, .feat", app).forEach((b) => (b.onclick = () => { const n = +b.dataset.ep; if (!unlocked(n)) { toast("前の相談に返信すると届きます"); return; } if (!S.pro && n === 1 && !S.picks[1] && !S.free) return playPrologue(); openEp(n); }));
}

// ---------- 話の扉 ----------
function sheet(html) { const s = $("#sheet"); s.innerHTML = `<div class="box"><div class="grab"></div>${html}</div>`; s.hidden = false; s.onclick = (ev) => { if (ev.target === s) closeSheet(); }; return s; }
function closeSheet() { const s = $("#sheet"); s.hidden = true; s.innerHTML = ""; }
function openEp(n, direct) {
  const e = ep(n), k = S.picks[n], r = result(n);
  if (!k && direct) return startEp(n);
  let h = `<div class="door"><div class="hero" style="background-image:url(${pic(n)})"></div><div class="in">
    <div class="no">相談 No.${pad(n)}${n % 5 === 0 ? "　特別な回" : ""}</div><h3>${esc(ttl(e))}</h3><div class="who">${esc(n === 30 ? "相談者　？？？" : "相談者　" + e.who)}</div>`;
  if (k) h += `<div class="res">あなたの返信　${k}　${esc(e[k] || "")}<br>結果　<b class="${r === "ok" ? "o" : "g"}">${r === "ok" ? "相談者は 無事" : "返信が 途切れた"}</b></div>`;
  if (WEB && S.free) { const [w, v] = videoOf(n); h += `<div class="res">${w} の動画で選ばれた返信<br>${v}　${esc(e[v] || "")}</div>`; }
  h += `<div class="btns">`;
  if (!k && WEB && S.free) h += `<button class="b1 red" type="button" id="d5">分かれ道から選ぶ</button><button class="b2" type="button" id="d1">相談をはじめから読む</button>`;
  else if (!k) h += `<button class="b1 red" type="button" id="d1">相談を開く</button>`;
  else if (WEB) h += `<button class="b1 red" type="button" id="d3">${TI.redo}もう片方の返信を選ぶ</button><button class="b2" type="button" id="d2">あなたの返信の続きを見る</button><button class="b2" type="button" id="d1">相談から見る</button>`;
  else {
    h += `<button class="b1" type="button" id="d2">あなたの返信の続きを見る</button><button class="b2" type="button" id="d1">相談から見る</button>`;
    if (S.key) h += `<button class="b2 key" type="button" id="d3">${TI.redo}この相談を選び直す</button>`;
    else h += `<button class="b2 key" type="button" id="d4">${TI.key}選び直しの鍵で、選び直す</button>`;
  }
  h += `<button class="b3" type="button" id="d0">閉じる</button></div></div></div>`;
  const s = sheet(h);
  $("#d0", s).onclick = closeSheet;
  if ($("#d1", s)) $("#d1", s).onclick = () => { closeSheet(); startEp(n); };
  if ($("#d2", s)) $("#d2", s).onclick = () => { closeSheet(); playA(n, k, false); };
  if ($("#d5", s)) $("#d5", s).onclick = () => { closeSheet(); startEp(n, false, true); };
  if ($("#d3", s)) $("#d3", s).onclick = () => { if (WEB) { closeSheet(); return startEp(n, true); } redo(n); };
  if ($("#d4", s)) $("#d4", s).onclick = () => { closeSheet(); go("shop"); };
}
function redo(n) {
  const s = sheet(`<div class="in"><div class="sh-ic gold">${TI.redo}</div><h3>No.${pad(n)} を選び直しますか？</h3>
    <p>今の返信を取り消して、分かれ道の少し前から、もう一度選べます。</p>
    <div class="btns"><button class="b1 red" type="button" id="r1">選び直す</button><button class="b3" type="button" id="r0">やめる</button></div></div>`);
  $("#r0", s).onclick = closeSheet;
  $("#r1", s).onclick = () => { closeSheet(); startEp(n, true); };
}

// ---------- 再生 ----------
const P = $("#player"), PF = $("#pframe");
let CUR = null, raf = 0, barT = 0;
window.TCPLAYER = {
  prepare(D) {   // player.html が buildChat の前に呼ぶ: 記録の数字と No.30 の3つめの返信
    if (!CUR) return;
    const c = counts(CUR.no); D.rec0 = { ok: c.ok, ng: c.ng }; D.recLabel = "あなたの記録";
    if (CUR.no === 30 && CUR.kind === "q" && D.choices && okBefore30() >= NEED_TRUE && !D.choices.find((x) => x.k === "C")) {
      D.choices.push({ k: "C", label: "あの夜の1通目に、「ここにいるよ」と返信する" }); CUR.hasC = true;
    }
  },
  ready(win, tl, D) {
    if (!CUR || CUR.win) return;
    CUR.win = win; CUR.tl = tl; CUR.D = D;
    win.document.addEventListener("click", onFrameClick, true);
    fit(); $("#pfade").classList.add("off");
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
  CUR = Object.assign({ name, B, start: B.start || 0, auto: AUTO, mode: "load", paused: false, picked: false, ended: false, kind: name.includes("_a") ? "a" : "q" }, opt || {}); paintAuto();
  P.hidden = false; $("#tabs").hidden = true; adBanner(false); $("#pfade").classList.remove("off"); $("#ptap").hidden = true; $("#pwait").hidden = true;
  const old = $("#result"); if (old) old.remove(); P.classList.remove("res");
  $("#pname").textContent = opt.label || "";
  $("#pskip").hidden = !(S.seen[name] && opt.skippable !== false);
  $("#pspeed").textContent = RATE > 1 ? "1.5倍" : "1倍";
  $("#phint").style.opacity = 1;
  showBar();
  bgm(BGM_EP, 900);
  AUD.src = `${CDN}${name}.m4a`; AUD.load(); FXA.pause(); FXA.src = `${CDN}${name}_fx.m4a`; FXA.load();
  PF.innerHTML = `<iframe src="e/player.html?b=${encodeURIComponent(name)}" title="相談の画面"></iframe>`;
  fit();
  cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
}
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
  const c = CUR;
  const go_ = () => { if (CUR !== c) return; const w = (c.hold || 0) - Date.now(); if (w > 0) return setTimeout(go_, w); AUD.muted = FXA.muted = S.mute; nextBeat(true); };
  if (AUD.readyState >= 1) go_(); else AUD.addEventListener("loadedmetadata", go_, { once: true });
}
function nextBeat(first) {
  if (!CUR || CUR.mode === "end") return;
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
  const p = AUD.play(); if (p) p.catch(() => { $("#ptap").hidden = false; });
  if (!CUR.fxHoldTo || FXA.currentTime < CUR.fxHoldTo - 0.05) FXA.play().catch(() => {});
  if (!first) $("#phint").style.opacity = 0;
}
function at() { if (window.YOMU && CUR) window.YOMU.at(CUR.no + "|" + (CUR.kind === "q" ? "相談" : "続き") + "|" + Math.round(CUR.bi / CUR.beats.length * 100)); }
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
$("#ptap button").onclick = (ev) => { ev.stopPropagation(); $("#ptap").hidden = true; AUD.play().catch(() => {}); };
function tick() {
  raf = requestAnimationFrame(tick);
  if (!CUR || !CUR.tl || !CUR.beats) return;
  if (!(CUR.mode === "play" && !CUR.fxHoldTo) && !FXA.paused && FXA.currentTime >= (CUR.fxStop || 0) - 0.012) FXA.pause();
  if (CUR.mode === "play" && CUR.fxHoldTo && FXA.paused && AUD.currentTime >= CUR.fxHoldTo) {   // 声が追いついたら効果音も続きから
    try { FXA.currentTime = AUD.currentTime; } catch (e) {}
    CUR.fxHoldTo = 0; CUR.fxStop = CUR.beats[CUR.bi].e; FXA.play().catch(() => {});
  }
  if (CUR.mode === "play") {
    if (window.YOMU) window.YOMU.alive();
    const bt = CUR.beats[CUR.bi], t = AUD.currentTime;
    const nb = CUR.beats[CUR.bi + 1];
    // 12/7 本人『オートで触らない時は、下の矢印なく、スルスルと動画のように流れていけばいい』＝オート中は止めずに次の発言へつなぐ
    if (nb && (nb.soft || (CUR.auto && !CUR.held)) && t >= bt.e - 0.012 && !AUD.ended) { twAll(); CUR.bi++; CUR.fxStop = Math.max(CUR.fxStop || 0, nb.e); CUR.tl.time(t); twBeat(t); paintPrev(); at(); }
    else if (t >= bt.e - 0.012 || AUD.ended) endBeat();
    else { CUR.tl.time(Math.max(t, bt.s)); twBeat(t); }
  }
  if (CUR.kind === "q" && CUR.B.choice != null && !CUR.armed && CUR.tl.time() >= armAt()) arm();
}
function stopBase(keepFrame) {
  cancelAnimationFrame(raf);
  try { AUD.pause(); FXA.pause(); } catch (e) {}
  if (CUR) clearTimeout(CUR.autoT);
  if (CUR && CUR.win) { try { CUR.win.document.removeEventListener("click", onFrameClick, true); } catch (e) {} }
  CUR = null; $("#pwait").hidden = true;
  if (!keepFrame) { PF.innerHTML = ""; P.hidden = true; $("#tabs").hidden = false; }
}
let AUTO = S.auto !== false;   // 12/7 本人『タップしなかったら勝手に進んでいくように』＝最初からオート。切ると押すまで待つ
function setAuto(v) { Y("auto", CUR && CUR.no, v ? "on" : "off"); AUTO = v; S.auto = v; saveS(); if (CUR) { CUR.auto = v; CUR.held = false; } paintAuto(); if (CUR && CUR.mode === "wait") { clearTimeout(CUR.autoT); if (v) CUR.autoT = setTimeout(() => nextBeat(), 700); } }
function paintAuto() { const on = AUTO && !(CUR && CUR.held), b = $("#ppause"); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on ? "true" : "false"); b.querySelector("span").textContent = on ? "オート" : "手動"; }
// 押して止めている間（手動の表示）に右上を押したら、オートに戻してそのまま流す
$("#ppause").onclick = (ev) => { ev.stopPropagation(); if (AUTO && CUR && CUR.held) { CUR.held = false; paintAuto(); if (CUR.mode === "wait") { clearTimeout(CUR.autoT); CUR.autoT = setTimeout(() => nextBeat(), 300); } } else setAuto(!AUTO); };
let RATE = 1;
$("#pspeed").onclick = (ev) => { ev.stopPropagation(); RATE = RATE > 1 ? 1 : 1.5; Y("speed", CUR && CUR.no, String(RATE)); AUD.playbackRate = FXA.playbackRate = RATE; $("#pspeed").textContent = RATE > 1 ? "1.5倍" : "1倍"; };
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
$("#pback").onclick = (ev) => { ev.stopPropagation(); stopBase(); bgm(0.4, 800); if (WEB) go("list"); else render(); };
document.addEventListener("visibilitychange", () => { if (document.hidden && CUR && CUR.mode === "play") { if (CUR.auto) { CUR.held = true; paintAuto(); } endBeat(); } });
$("#pframe").addEventListener("click", () => { if (CUR) CUR.lastTap = Date.now(); onTap(); });
$("#pwait").addEventListener("click", () => onTap());
function onFrameClick(ev) {
  if (!CUR) return;
  const now = Date.now(), last = CUR.lastTap || 0; CUR.lastTap = now;
  const card = ev.target.closest && ev.target.closest(".btn.gpick");
  if (card) {   // 文字送りの連打のつもりのタップで、取り消せない二択を選ばないように
    ev.stopPropagation();
    if (now - (CUR.armT || 0) < 1500 || now - last < 900) return;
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
  if (!CUR || CUR.picked) return;
  const n = CUR.no; S = loadS(); if (WEB) S.key = true;
  if (S.picks[n] && !CUR.redo) { k = S.picks[n]; }   // ほかの画面で先に選んでいたら、そちらを残す
  CUR.picked = true; paintPrev();
  Y("choice", n, k, CUR.redo ? "redo" : ""); S.last = n;
  S.picks[n] = k; if (n === 30) S.ends[k] = true; S.seen[CUR.name] = true; saveS();
  const doc = CUR.win.document;
  $$("#stage > .btn", doc).forEach((b) => { b.classList.remove("glow"); b.classList.add(b.dataset.k === k ? "chosen" : "dim"); });
  AUD.pause(); FXA.pause(); bgm(0.12, 300); se("don", 0.55);
  const c = CUR;   // 選んだ直後に ‹ で抜けたら、続きは始めない
  setTimeout(() => { if (CUR !== c) return; $("#pfade").classList.remove("off"); setTimeout(() => { if (CUR === c) playA(n, k, true); }, 500); }, 1100);
}
function onEnd() {
  if (!CUR) return;
  S = loadS(); if (WEB) S.key = true; S.seen[CUR.name] = true; saveS();
  const n = CUR.no;
  if (CUR.kind === "q") {
    if (CUR.prologue) { Y("pro_end", 0); S.pro = true; saveS(); $("#pfade").classList.remove("off"); return setTimeout(() => startEp(1), 700); }
    if (S.picks[n] && !CUR.redo && !CUR.watch) return;   // （別の画面で選ばれた）
    if (CUR.watch) return showResult(n, true);
    bgm(0.32, 1500);   // 返信を待つ間は曲を小さく流す
    return;
  }
  if (n === 30) { Y("ending", 30, CUR.k); return setTimeout(() => { stopBase(); openRoll(S.picks[30] || CUR.k); }, 600); }
  showResult(n, false);
}
function showResult(n, watchOnly) {
  if (!watchOnly) Y("ep_end", n, S.picks[n], result(n));
  const r = result(n), c = counts(), nx = nextNo();
  const d = document.createElement("div"); d.id = "result";
  const k = S.picks[n];
  const ph = (BASES[qBase(n)] || {}).ph, im = ph ? `e/assets/${ph}` : `e/c/ep${pad(n)}.webp`;
  d.innerHTML = `<div class="rbg" style="background-image:url(${im})"></div><div class="rph ${r}" style="background-image:url(${im})"></div><div class="k1">No.${pad(n)}　あなたの返信 ${k || ""}</div>
    <div class="k2 ${r}">${r === "ok" ? "相談者は、<br>無事です" : "返信が、<br>途切れました"}</div>
    <div class="k3">${recHtml(c)}</div>
    <div class="btns">
      ${nx ? `<button class="b1 red" type="button" id="x1">次の相談へ　No.${pad(nx)}</button>` : ""}
      ${(r === "ng" || WEB) && !watchOnly ? (S.key ? `<button class="b2 key" type="button" id="x3">${TI.redo}${WEB ? "もう片方の返信を選ぶ" : "この相談を選び直す"}</button>` : `<button class="b2 key" type="button" id="x4">${TI.key}選び直しの鍵で、選び直す</button>`) : ""}
      <button class="b2" type="button" id="x2">相談の一覧へ</button>
    </div>`;
  P.appendChild(d); P.classList.add("res"); void d.offsetWidth; d.classList.add("on");
  se(r === "ok" ? "chime" : "don", r === "ok" ? 0.3 : 0.5);
  bgm(0.4, 1500);
  if ($("#x1", d)) $("#x1", d).onclick = () => adBreak(n, () => startEp(nx));
  $("#x2", d).onclick = () => { stopBase(); go("list"); };
  if ($("#x3", d)) $("#x3", d).onclick = () => { if (WEB) return startEp(n, true); stopBase(); go("list"); redo(n); };
  if ($("#x4", d)) $("#x4", d).onclick = () => { stopBase(); go("shop"); };
}
function label(n, kind) { return `No.${pad(n)}${kind === "a" ? " 続き" : ""}`; }
function startEp(n, isRedo, near) {
  if (!unlocked(n)) return;
  S = loadS();
  const name = qBase(n), B = BASES[name];
  const watch = !!S.picks[n] && !isRedo;
  if (!P.hidden) { $("#pfade").classList.remove("off"); }
  Y("ep_start", n, watch ? "watch" : isRedo ? "redo" : near ? "near" : "q"); enter(n);
  const opt = { no: n, label: label(n, "q"), redo: !!isRedo, watch };
  openBase(name, opt);
  if (isRedo || near) { CUR.start = Math.max(B.start || 0, B.choice - 8); }
  if (!watch && !isRedo && !near) { dayCard(n); CUR.hold = Date.now() + 1900; }
  if (watch) { CUR.armed = true; }   // 答えた相談を見返すときは、札は押せない（選び直しは鍵で）
}
function dayCard(n) {
  const old = $("#dayc"); if (old) old.remove();
  const d = document.createElement("div"); d.id = "dayc";
  d.innerHTML = n === 30 ? `<div class="d1">最後の夜</div><div class="d2">30日目</div>` : `<div class="d1">回答者になって</div><div class="d2">${n}日目の夜</div>`;
  P.appendChild(d);
  gsap.timeline({ onComplete: () => d.remove() }).to(d, { opacity: 1, duration: 0.25 }).to(d, { opacity: 0, duration: 0.6, delay: 1.5 });
}
function playA(n, k, fresh) {
  if (n === 30 && fresh) { S = loadS(); S.ends[k] = true; saveS(); }
  openBase(`ep${pad(n)}_a${k}`, { no: n, k, label: label(n, "a") });
}
function playPrologue() { enter(); Y("pro_start", 0); openBase("ep00_q", { no: 0, prologue: true, label: "序章", skippable: true }); if (S.pro) $("#pskip").hidden = false; }

// ---------- エンドロール（No.30 のあと）----------
let ROLL = null;
function rollLines(k) {
  const e = ep(30), R = e.roll30 || {}, L = [];
  const okN = okBefore30(), ngNos = []; for (let i = 1; i <= 29; i++) if (result(i) === "ng") ngNos.push(i);
  const allOk = !ngNos.length && okN >= 29, sub = (t) => String(t).replace(/\{ok\}/g, okN).replace(/\{ng\}/g, ngNos.length);
  const add = (arr) => (arr || []).forEach((x) => {
    x = typeof x === "string" ? { text: x } : x; if (!x || x.text == null) return;
    if (x.when === "anyNg" && !ngNos.length) return; if (x.when === "noNg" && ngNos.length) return;
    if (x.when === "allOk" && !allOk) return; if (x.when === "notAllOk" && allOk) return;
    if (x.each === "ng") { ngNos.forEach((no) => L.push(Object.assign({}, x, { text: sub(x.text).replace(/\{no\}/g, pad(no)) }))); return; }
    L.push(Object.assign({}, x, { text: sub(x.text) }));
  });
  add((R.head || {})[k]); L.push({ credits: true }); add((R.mid || {})[k]); add((R.tail || {})[k]);
  if (k === "B" && R.hint && okBefore30() < NEED_TRUE) L.push({ text: R.hint, color: "gray", hold: 4, keep: true });
  return L;
}
function openRoll(k) {
  closeRoll(); P.hidden = true; PF.innerHTML = ""; $("#tabs").hidden = true; adBanner(false);
  const e = ep(30), rl = $("#roll");
  rl.innerHTML = `<div class="rbg" style="background-image:url(e/c/${k === "C" ? "c01_door" : "c30_hall"}.webp)"></div><button class="skip" type="button">とばす</button><div class="stage"></div>`; rl.hidden = false;
  const st = $(".stage", rl), L = rollLines(k), R = { dead: false, t: 0, i: -1, cur: null, ended: false }; ROLL = R;
  BGM.currentTime = 0; bgm(0.7, 2500);
  const FIN = RM ? 0 : 900, FOUT = RM ? 0 : 600, GAP = RM ? 150 : 380;
  const wait = (ms, fn) => { clearTimeout(R.t); R.t = setTimeout(() => { if (!R.dead) fn(); }, ms); };
  const hold = (x) => (Number(x.hold) > 0 ? Number(x.hold) : 2.6) * 1000;
  function mk(x) {
    const d = document.createElement("div"); d.className = "rl " + (["white", "gray", "red", "warm", "gray2warm"].includes(x.color) ? x.color : "white");
    d.textContent = x.text; st.appendChild(d); void d.offsetWidth; d.classList.add("on");
    if (x.color === "gray2warm") setTimeout(() => d.classList.add("warm2"), FIN + 300);
    return d;
  }
  function credits(done) {   // 29人の相談者が、記録どおりに流れる
    let h = `<div class="ch">相談者</div>`;
    for (let i = 1; i <= 29; i++) { const x = ep(i), r = result(i); h += `<div class="cr"><span class="n">No.${pad(i)}</span><span class="t">${esc(x.who)}<br>${esc(x.title)}</span><span class="r ${r}">${r === "ok" ? "無事" : r === "ng" ? "途切れた" : "未返信"}</span></div>`; }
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
      <button class="b1" type="button" id="z1">エンディング一覧へ</button><button class="b2" type="button" id="z2">タイトルへ</button>`;
    st.appendChild(b); setTimeout(() => b.classList.add("on"), 400);
    $("#z1", b).onclick = () => { closeRoll(); go("ends"); };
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
  const e = ep(30), N = e.ending || {}, done30 = !!S.picks[30];
  const desc = { A: "よるに、返事をした", B: "返事をしないで、画面を閉じた", C: `無事 ${NEED_TRUE}人以上で届く、3つめの返信` };
  const got = ["A", "B", "C"].filter((k) => S.ends[k]).length;
  let h = nav("エンディング", `${got} / 3 を見ました`) + `<div class="wrap"><div class="group">`;
  for (const k of ["A", "B", "C"]) {
    const g = !!S.ends[k];
    h += `<div class="cell endc ${g ? "got" : "lock"}"><div class="ek">${g ? k : TI.lock}</div><div class="ct"><b>${g ? `「${esc(N[k] || "")}」` : "まだ見ていない結末"}</b><span>${g ? esc(desc[k]) : k === "C" ? esc(desc.C) : "No.30 の返信で変わります"}</span></div>
      ${g ? `<button class="cap" type="button" data-end="${k}">${TI.play}見る</button>` : ""}</div>`;
  }
  h += `</div>`;
  if (!S.key) h += `<button class="cell link" type="button" data-go="shop"><span class="ic gold">${TI.key}</span><span class="ct"><b>ほかの結末を見る</b><span>選び直しの鍵で、No.30 を選び直せます</span></span><span class="chev">${TI.chev}</span></button>`;
  else if (done30) h += `<button class="cell link" type="button" id="e30"><span class="ic gold">${TI.redo}</span><span class="ct"><b>No.30 を選び直す</b><span>ほかの結末へ</span></span><span class="chev">${TI.chev}</span></button>`;
  h += `<div class="sech">よるについて分かったこと</div><div class="group">`;
  for (const x of EPS) { if (!x.clue) continue; h += S.picks[x.no] ? `<div class="cell clue"><span class="cn">No.${pad(x.no)}</span><span class="ct">${esc(x.clue)}</span></div>` : `<div class="cell clue lk"><span class="cn">No.${pad(x.no)}</span><span class="ct">まだ読んでいない特別な回</span></div>`; }
  h += `</div>${WEB ? LINKS() : ""}</div>`;
  app.innerHTML = h; bgm(0.4, 800); wireLinks();
  $$("[data-end]", app).forEach((b) => (b.onclick = () => playA(30, b.dataset.end, false)));
  if ($("#e30", app)) $("#e30", app).onclick = () => redo(30);
}

// ---------- 選び直しの鍵（買い切り）----------
function buyKey() {
  if (window.TCStore && window.TCStore.buy) { window.TCStore.buy("redo_key").then((ok) => { if (ok) { S = loadS(); S.key = true; saveS(); se("chime", 0.4); shop(); } }).catch(() => {}); return; }
  const s = sheet(`<div class="in"><div class="sh-ic gold">${TI.key}</div><h3>試作版です</h3><p>ストア版では、ここで 100円 の支払いになります。試作版なので、支払いなしで鍵を持たせます。</p>
    <div class="btns"><button class="b1 red" type="button" id="k1">鍵を持たせる（試作）</button><button class="b3" type="button" id="k0">やめる</button></div></div>`);
  $("#k0", s).onclick = closeSheet;
  $("#k1", s).onclick = () => { closeSheet(); S = loadS(); S.key = true; saveS(); se("chime", 0.4); shop(); };
}
function restoreKey() {
  if (window.TCStore && window.TCStore.restore) { window.TCStore.restore().then((ok) => { if (ok) { S = loadS(); S.key = true; saveS(); shop(); } else toast("買った記録が見つかりませんでした"); }); return; }
  toast("ストア版で使えます");
}
function shop() {
  let h = nav("選び直しの鍵", "") + `<div class="wrap">
    <div class="prod"><div class="pi">${IC.bigkey}</div><div class="pt"><b>選び直しの鍵</b><span>買い切り・一度の購入でずっと使えます</span>
      ${S.key ? `<div class="owned">${TI.check}購入済み</div>` : `<button class="buy" type="button" id="kb">¥100</button>`}</div></div>
    <p class="pdesc">購入すると、すべての話で選び直しができるようになります。</p>
    <div class="sech">できること</div>
    <div class="group">
      <div class="cell"><span class="ic gold">${TI.redo}</span><span class="ct"><b>すべての相談を選び直せる</b><span>返信した相談の、分かれ道の少し前から</span></span></div>
      <div class="cell"><span class="ic gold">${TI.end}</span><span class="ct"><b>ほかの結末も見られる</b><span>No.30 を選び直して、3つのエンディングへ</span></span></div>
    </div>
    ${S.key ? `<button class="b1 red wide" type="button" data-go="list">相談を選び直しに行く</button>` : ""}
    <div class="foot"><button type="button" class="tl" id="kr">購入を復元</button></div></div>`;
  app.innerHTML = h; bgm(0.4, 800);
  if ($("#kb", app)) $("#kb", app).onclick = buyKey;
  $("#kr", app).onclick = restoreKey;
}

// ---------- はじめからやり直す（12/7 本人『最初からできるように、リセットできるようにして』）----------
// 返信・序章を見た印・見たエンディング・見た話（とばすボタン）を消す。買った鍵と音の設定は残す
function askReset() {
  const s = sheet(`<div class="in"><div class="sh-ic red">${TI.redo}</div><h3>はじめからやり直しますか？</h3><p>序章からになります。30件の返信と、見たエンディングが消えます。${WEB ? "" : "<br>買った選び直しの鍵は残ります。"}</p>
    <div class="btns"><button class="b1 red" type="button" id="y1">はじめからやり直す</button><button class="b3" type="button" id="y0">やめる</button></div></div>`);
  $("#y0", s).onclick = closeSheet;
  $("#y1", s).onclick = () => {
    S = loadS(); S.picks = {}; S.ends = {}; S.seen = {}; S.pro = false; S.free = false; S.last = 0; saveS(); if (WEB) S.key = true; Y("reset", 0);
    closeSheet(); go(""); toast("はじめからにしました");
  };
}

// ---------- ブラウザ版: チャンネルと、もう1つのゲームへの道 ----------
const CH = { youtube: ["YouTube", "https://www.youtube.com/@tasukete-chat"], tiktok: ["TikTok", "https://www.tiktok.com/@tasukete_chat"], instagram: ["Instagram", "https://www.instagram.com/tasukete_chat/"] };
function LINKS() {
  const c = CH[(window.YOMU || {}).src] ? window.YOMU.src : "youtube";
  return `<div class="sech">ほかの物語</div><div class="group">
    <a class="cell link" data-f="moii" href="../mouiikai/?utm_source=tasukete_game&utm_medium=game"><span class="ic red">${TI.play}</span><span class="ct"><b>もういいかい を遊ぶ</b><span>全14話・12の結末。同じく無料です</span></span><span class="chev">${TI.chev}</span></a>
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
      <button class="cell link" type="button" id="s2"><span class="ic">${TI.book}</span><span class="ct"><b>序章をもう一度見る</b></span><span class="chev">${TI.chev}</span></button>
      <button class="cell link" type="button" id="s3"><span class="ic red">${TI.redo}</span><span class="ct"><b class="dang">はじめからやり直す</b><span>返信と見たエンディングが消えます${WEB ? "" : "。鍵は残ります"}</span></span></button>
    </div>
${WEB ? LINKS() : `    <div class="sech">購入</div>
    <div class="group">
      <button class="cell link" type="button" id="s4"><span class="ic gold">${TI.bag}</span><span class="ct"><b>購入を復元</b></span><span class="chev">${TI.chev}</span></button>
    </div>
`}
    <p class="note">この物語はフィクションです。実在の人物・団体・アプリとは関係ありません。${WEB ? `<br>BGM: かずち（OpenTracks）　効果音: 効果音ラボ<br><a href="https://www.aliba.online/policies/privacy/" target="_blank" rel="noopener">遊ばれ方を、名前なしで記録しています</a><br>© 合同会社aliba` : ""}</p>`;
  if (window.DEVBUILD) h += `<div class="devbar">開発用: <button type="button" id="dv1">29話を全部無事に</button><button type="button" id="dv2">無事20人に</button><button type="button" id="dv3">鍵を持たせる/外す</button><button type="button" id="dv4">記録を全部消す</button><button type="button" id="dv5">No.30 の手前へ（無事24人）</button><button type="button" id="dv6">No.30 の手前へ（無事20人）</button></div>`;
  h += `</div>`;
  app.innerHTML = h;
  $("#s1", app).onclick = () => { S.mute = !S.mute; saveS(); AUD.muted = S.mute; if (S.mute) bgm(0, 300); else bgm(0.4, 600); settings(); };
  $("#s5", app).onclick = () => { setAuto(!AUTO); settings(); };
  $("#s2", app).onclick = () => playPrologue();
  $("#s3", app).onclick = askReset;
  if ($("#s4", app)) $("#s4", app).onclick = restoreKey;
  wireLinks();
  if (window.DEVBUILD) {
    const okK = (n) => { for (const k of ["A", "B"]) if (result(n, k) === "ok") return k; return "A"; };
    $("#dv1", app).onclick = () => { for (let n = 1; n <= 29; n++) S.picks[n] = okK(n); S.pro = true; saveS(); toast("29話を無事にしました"); };
    $("#dv2", app).onclick = () => { for (let n = 1; n <= 29; n++) S.picks[n] = n <= 20 ? okK(n) : okK(n) === "A" ? "B" : "A"; S.pro = true; saveS(); toast("無事20人にしました"); };
    $("#dv3", app).onclick = () => { S.key = !S.key; saveS(); toast(S.key ? "鍵あり" : "鍵なし"); };
    const pre30 = (m) => { S = loadS(); S.picks = {}; for (let n = 1; n <= 29; n++) S.picks[n] = n <= m ? okK(n) : okK(n) === "A" ? "B" : "A"; S.pro = true; saveS(); toast(`No.30 の手前・無事${m}人`); };
    $("#dv5", app).onclick = () => pre30(24); $("#dv6", app).onclick = () => pre30(20);
    $("#dv4", app).onclick = () => { localStorage.removeItem(SK); S = loadS(); toast("消しました"); };
  }
}

paintAuto();
window.DEVBUILD = window.DEVBUILD || (!WEB && /[?&]dev=1/.test(location.search) && !window.TCStore);
if (WEB) document.body.classList.add("web");
if (WEB) fetch(CDN + "k1.bin").then((x) => x.arrayBuffer()).then((b) => {   // 曲は形を変えて置いてあるので、戻してから鳴らす
  const u = new Uint8Array(b); for (let i = 0; i < u.length; i++) u[i] ^= 0x5a;
  BGM.src = URL.createObjectURL(new Blob([u], { type: "audio/mp4" })); if (bgmTarget > 0) BGM.play().catch(() => {});
}).catch(() => {});
gate();
})();
