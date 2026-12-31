// たすけてチャット ひな形（1080x1920）。中身は window.TLD（timeline.js）だけを差し替えて全部の本を作る。
// 文字・吹き出し・選択肢は y 250〜1570 の中、メッセージの列は y 526〜1480・x 60〜900。y 900 より下は x 930 より左。
// 1日目: 分かれ道（choices）＋終わりの案内（guide）。2日目: 「No.xx の続き」(cont)・回答者の吹き出し(kind "me")・
// 時刻の切り替え(clock[].emph)・応答なし(cues.lost)・記録の数字(rec)・答え合わせ(recap)・終わりの画(outro)。
(function () {
  const W = 1080, H = 1920, TOP = 526, BOTTOM = 1480, GAP = 26, ENDTOP = 490, SAFE_BOTTOM = 1570;
  const MOON = '<svg viewBox="0 0 64 64"><path d="M40 6a26 26 0 1 0 18 44A22 22 0 1 1 40 6z" fill="#FF5A4D"/></svg>';
  const MOON_Y = '<svg viewBox="0 0 64 64"><path d="M40 6a26 26 0 1 0 18 44A22 22 0 1 1 40 6z" fill="none" stroke="#BFD4FF" stroke-width="4"/></svg>';
  const SVGNS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent, html) {
    const e = document.createElement(tag);
    for (const k in attrs || {}) { if (k === "style") e.style.cssText = attrs[k]; else e.setAttribute(k, attrs[k]); }
    if (html !== undefined) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  }
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  // 丸を付ける言葉を <span class="kw"> で包む（最初の1か所だけ）。短い言葉は行の途中で折らない
  function markText(text, mark, one) {
    const t = esc(text);
    if (!mark) return t;
    const m = esc(mark), k = t.indexOf(m);
    if (k < 0) return t;
    return t.slice(0, k) + `<span class="kw${mark.length <= 8 || one ? " nw" : ""}">${m}</span>` + t.slice(k + m.length);
  }
  // 手書きふうの丸（少し傾いた楕円を1周より少し多く回し、描き始めと終わりをずらす）
  function handCircle(cx, cy, rx, ry, seed, sq) {
    const r = (i) => { const x = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453; return x - Math.floor(x); };
    const rot = (r(1) - 0.5) * (sq ? 0.04 : 0.12), a0 = -2.3 + r(2) * 0.4, a1 = a0 + Math.PI * 2 + (sq ? 0.12 : 0.45);   // 言葉の丸は描き終わりの重なりと傾きを小さく（横に長い丸のしっぽが別の行・別の言葉にかからないように）
    let d = "";
    for (let i = 0; i <= 72; i++) {
      const a = a0 + (a1 - a0) * i / 72, w = 1 + 0.02 * Math.sin(a * 3 + seed) + (i / 72) * 0.035;
      const ca = Math.cos(a), sa = Math.sin(a), e = sq ? 2 / sq : 1;   // sq: 角を少し張った丸（言葉の丸。横の字にかからず言葉を囲む）
      const x = Math.sign(ca) * Math.pow(Math.abs(ca), e) * rx * w, y = Math.sign(sa) * Math.pow(Math.abs(sa), e) * ry * w;
      const X = cx + x * Math.cos(rot) - y * Math.sin(rot), Y = cy + x * Math.sin(rot) + y * Math.cos(rot);
      d += (i ? " L " : "M ") + X.toFixed(1) + " " + Y.toFixed(1);
    }
    return d;
  }
  window.buildChat = function () {
    const D = window.TLD, C = D.cues;
    const root = document.getElementById("stage");
    const tl = gsap.timeline({ paused: true });
    const warn = [];

    // ---- 後ろの絵 ----
    const bg = el("div", { id: "bg", style: `background-image:url(assets/${D.bg});filter:blur(10px) brightness(${D.bgBright || 1.0}) saturate(0.8)` }, root);
    (D.bgx || []).forEach((b) => {   // 場面が変わったら後ろの絵を替える（同じぼかし・同じ動き。重ねて1秒で入れ替える）
      const nb = el("div", { id: "bg_" + b.img.replace(/\W/g, ""), class: "bgx", style: `position:absolute;left:-60px;top:-60px;width:1200px;height:2040px;background-size:cover;background-position:center;background-image:url(assets/${b.img});filter:blur(10px) brightness(${b.bright || D.bgBright || 1.0}) saturate(0.8);opacity:0` }, root);
      tl.fromTo(nb, { opacity: 0 }, { opacity: 0.95, duration: b.dur || 1.0, ease: "power1.inOut", immediateRender: false }, b.t);
      tl.fromTo(nb, { scale: 1.0, x: 0, y: 0 }, { scale: 1.12, x: -24, y: -30, duration: C.END, ease: "none", immediateRender: false }, 0);
    });
    el("div", { id: "bgshade" }, root);
    const flick = el("div", { id: "flick" }, root);
    tl.set(bg, { opacity: 0.95 }, 0);   // エンジン版 11/29: 0秒目から画面が見える（ショートの最初のコマが表紙・一覧に使われるため。黒からのフェードをやめた）
    tl.fromTo(bg, { scale: 1.0, x: 0, y: 0 }, { scale: 1.12, x: -24, y: -30, duration: C.END, ease: "none", immediateRender: false }, 0);
    // 光のゆれ（固定の並びで、どのコマから描いても同じ）
    let ft = 0, k = 0;
    const fl = [0.6, 0.45, 0.7, 0.5, 0.62, 0.4, 0.66, 0.52];
    while (ft < C.END) { const a = fl[k % fl.length], b = fl[(k + 1) % fl.length]; tl.fromTo(flick, { opacity: a }, { opacity: b, duration: 1.7, ease: "sine.inOut", immediateRender: false }, ft); ft += 1.7; k++; }

    // ---- 上の帯 ----
    const head = el("div", { id: "head" }, root);
    el("div", { class: "brand" }, head, MOON + "<span>たすけてチャット</span>");
    el("div", { class: "no" }, head, D.cont ? `<b>${D.no}</b> の続き` : `相談 <b>${D.no}</b>`);
    const st = el("div", { class: "st" }, head);
    // 時刻。emph の切り替えは、途中の時刻を早送りで数えて見せる（時間が飛んだと分かるように）
    const clockSeq = [];
    (D.clock || []).forEach((c, i) => {
      if (c.emph && i > 0) {
        const p = D.clock[i - 1].label.split(":").map(Number), q = c.label.split(":").map(Number);
        const m0 = p[0] * 60 + p[1], m1 = q[0] * 60 + q[1], n = 7;
        for (let j = 1; j < n; j++) {
          const m = Math.round(m0 + (m1 - m0) * j / n);
          clockSeq.push({ t: c.t + j * 0.09, label: `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`, roll: true });
        }
        clockSeq.push({ t: c.t + n * 0.09, label: c.label, emph: true });
      } else clockSeq.push({ t: i === 0 ? 0 : c.t, label: c.label });
    });
    const clocks = clockSeq.map((c) => el("span", { class: "clk", style: "opacity:0" }, st, `<i>●</i>相談中　<em>${c.label}</em>`));
    clockSeq.forEach((c, i) => {
      tl.set(clocks[i], { opacity: 1 }, c.t);
      if (i) tl.set(clocks[i - 1], { opacity: 0 }, c.t);
      if (c.emph) {  // 新しい時刻を少し大きく打ち込む
        const em = clocks[i].querySelector("em");
        tl.fromTo(em, { scale: 1.35, color: "#FFFFFF" }, { scale: 1, color: "#C9CFDA", duration: 0.7, ease: "power3.out", immediateRender: false }, c.t);
      }
    });
    // 応答なし: 「● 相談中」を灰色の「● 応答なし」に替える（時刻はその時のまま）
    if (C.lost !== undefined) {
      let lab = clockSeq.length ? clockSeq[0].label : "";
      clockSeq.forEach((c) => { if (c.t <= C.lost) lab = c.label; });
      const ln = el("span", { class: "clk lost", style: "opacity:0" }, st, `<i>●</i>応答なし　<em>${lab}</em>`);
      clocks.forEach((n) => tl.to(n, { opacity: 0, duration: 0.25, immediateRender: false }, C.lost));
      tl.fromTo(ln, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, C.lost + 0.1);
    }
    // 記録（数字は箱の中で下から上へ入れ替わる）。エンジン版: 始まりの数字 D.rec0={ok,ng} と帯の名前 D.recLabel を差し込める
    const R0 = D.rec0 || { ok: 0, ng: 0 }, RL = D.recLabel || "記録";
    const numHtml = (w) => { const a = R0[w], ch = D.rec && D.rec.which === w; return `<span class="num" data-w="${w}"><span>${a}</span>${ch ? `<span>${a + 1}</span>` : ""}</span>`; };
    const rec = el("div", { class: "rec" }, head, `<span class="lab">${esc(RL)}</span> <span class="ok">無事 ${numHtml("ok")}人</span>｜<span class="ng">途切れた ${numHtml("ng")}人</span>`);
    // 数字の箱の幅は、見えている数字の幅に合わせる（9→10 のように桁が増えるときは入れ替わりと一緒に広げる）
    const fitNums = () => rec.querySelectorAll(".num").forEach((nm) => { const ws = Array.from(nm.children).map((c) => { c.style.display = "inline-block"; const w = c.offsetWidth; c.style.display = ""; return w; }); nm.dataset.w0 = ws[0]; nm.dataset.w1 = ws[ws.length - 1]; nm.style.width = ws[ws.length - 1] + "px"; });
    fitNums();
    // 帯の幅（960px）に入らなければ字を少しずつ小さくする（1行のまま。40px まで）
    let fs = 48; while (rec.offsetWidth > 950 && fs > 40) { fs -= 2; rec.style.fontSize = fs + "px"; fitNums(); }
    if (rec.offsetWidth > 960) warn.push("記録の帯: 幅 " + rec.offsetWidth);
    window.__recFont = fs;
    rec.querySelectorAll(".num").forEach((nm) => { nm.style.width = nm.dataset.w0 + "px"; });
    if (D.rec) {
      const grp = rec.querySelector("." + D.rec.which), num = grp.querySelector(".num"), [n0, n1] = num.children;
      const lit = D.rec.which === "ok" ? "#9BF0BC" : "#E6E9EF", base = D.rec.which === "ok" ? "#5FD38D" : "#C9CFDA";
      tl.fromTo(n0, { yPercent: 0 }, { yPercent: -100, duration: 0.45, ease: "power2.in", immediateRender: false }, D.rec.t);
      tl.fromTo(n1, { yPercent: 0 }, { yPercent: -100, duration: 0.55, ease: "back.out(2.4)", immediateRender: false }, D.rec.t + 0.2);
      if (num.dataset.w0 !== num.dataset.w1) tl.fromTo(num, { width: Number(num.dataset.w0) }, { width: Number(num.dataset.w1), duration: 0.35, ease: "power2.out", immediateRender: false }, D.rec.t + 0.15);
      tl.fromTo(grp, { color: lit, textShadow: "0 0 18px " + lit }, { color: base, textShadow: "0 0 0px rgba(0,0,0,0)", duration: 1.6, ease: "power1.out", immediateRender: false }, D.rec.t + 0.2);
    }
    el("div", { class: "rule" }, head);
    tl.set(head, { opacity: 1, y: 0 }, 0);

    // ---- メッセージの列 ----
    // メッセージの列は上の帯の下（y 480）で切り、上はしは短くぼかして消す。写真の拡大と暗幕も同じ枠の中
    const clip = el("div", { id: "listclip" }, root);
    const list = el("div", { id: "list" }, clip);
    const items = {};
    D.items.forEach((it) => {
      let n;
      if (it.kind === "yoru") {
        n = el("div", { class: "item yoru" + (it.odd ? " odd" : "") }, list, `<div class="band">${MOON_Y}<span>${esc(it.text)}</span></div>`);   // 12/2 No.05: odd＝様子のおかしいよる（印の無い帯は今まで通り）
      } else if (it.kind === "prev") {   // 2日目の頭: 前回の相談（細い枠の小さなカード・声なし）
        n = el("div", { class: "item prev" }, list, `<div class="ph">${esc("あなたが返信した相談")}</div><div class="pt">${esc(it.text).split("|").join("<br>")}</div>` + (it.opts ? `<div class="po">${esc(it.opts)}</div>` : ""));
      } else if (it.kind === "me") {
        n = el("div", { class: "item me" }, list, `<div class="nm"><span>${esc(it.name || "回答者のみなさん")}</span></div><div class="mbub">${esc(it.text)}</div>`);
        // 名札（選ばれ方の札）が列の幅に入らなければ字を少しずつ小さくする（1行のまま・40px まで）
        const nm = n.querySelector(".nm span"); let f = 44; while (nm.offsetWidth > 820 && f > 40) { f -= 2; n.querySelector(".nm").style.fontSize = f + "px"; }
        if (nm.offsetWidth > 830) warn.push("名札: 幅 " + nm.offsetWidth);
        window.__meTag = { text: it.name || "回答者のみなさん", font: f, width: nm.offsetWidth };
      } else if (it.kind === "time" && it.img) {   // 12/2 No.15: 「アイコンが変わりました」の知らせ（変わった後のアイコンを上に大きめに出す。img の無い時刻の表示は下の今まで通り）
        n = el("div", { class: "item tmark ticon" }, list, `<i class="tav" style="background-image:url(assets/${it.img})"></i><span>${esc(it.text).split("|").join("<br>")}</span>`);   // 「|」はそこで折る（線はかたまりの上と下に1本ずつ）
      } else if (it.kind === "time") {   // 時刻が進む表示（列の中・声なし）
        n = el("div", { class: "item tmark" }, list, `<span>${esc(it.text)}</span>`);
      } else if (it.kind === "quote") {
        n = el("div", { class: "item user quote" }, list, `<div class="ava">${D.ava}</div><div class="card"><div class="qh">${esc(it.head)}</div><div class="qt">${esc(it.text)}</div></div>`);
      } else if (it.kind === "photo") {
        n = el("div", { class: "item user photo" }, list, `<div class="ava">${D.ava}</div><div class="pic" style="background-image:url(assets/${it.img});background-position:${it.thumbPos || "center"}"></div>`);
      } else if (it.kind === "typing") {
        n = el("div", { class: "item user typing" + (it.gray ? " gray" : "") }, list, `<div class="ava">${D.ava}</div><div class="bub"><span class="dot"></span><span class="dot"></span><span class="dot"></span></div>`);
      } else {
        n = el("div", { class: "item user" + (it.gray ? " gray" : "") }, list, `<div class="ava">${D.ava}</div><div class="bub">${esc(it.text).split("|").join("<br>")}</div>`);   // 12/2 No.05: gray＝古い・別の人の吹き出し
      }
      if (it.kind === "prev" && it.opts) {   // 二択の1行がカードに入らなければ「｜」の所で2行にする（11/29 No.02）
        const po = n.querySelector(".po");
        if (po.scrollWidth > po.clientWidth + 1 || n.offsetWidth > 840) po.innerHTML = esc(it.opts).split("｜").join("<br>");
        // 12/7 No.08: 2行にしても1行が長いと右はしが切れた（「部屋の中にい」）。入るまで字を小さくする（収まる回は今までどおり 40px）
        let fs = 40;
        while ((po.scrollWidth > po.clientWidth + 1 || n.offsetWidth > 840) && fs > 30) { fs -= 1; po.style.fontSize = fs + "px"; }
        // 12/29 No.29: 30px でも入らない長い二択は、A・B それぞれを言葉の切れ目で2行に折る（入る回は今までどおり）
        if (po.scrollWidth > po.clientWidth + 1 || n.offsetWidth > 840) {
          po.classList.add("wrap"); po.style.fontSize = "38px";
          po.innerHTML = esc(it.opts).split("｜").map((x) => `<div>${x}</div>`).join("");
        }
        if (po.scrollWidth > po.clientWidth + 1 || n.offsetWidth > 840) warn.push("前回の相談: 二択の字が枠に入らない");
      }
      n.style.top = "0px";
      items[it.id] = { node: n, it, h: n.offsetHeight };
    });
    // 入力中の点（ゆれる）
    D.items.filter((i) => i.kind === "typing").forEach((i) => {
      const dots = items[i.id].node.querySelectorAll(".dot");
      dots.forEach((d, j) => {
        for (let t = i.t; t < (i.until || i.t + 1.2) + 0.6; t += 0.6) tl.fromTo(d, { y: 0, opacity: 0.5 }, { y: -10, opacity: 1, duration: 0.3, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t + j * 0.12);
      });
    });
    // 時刻順に「列の中身」を作り直し、毎回すべての位置を下から積み直す
    const evs = [];
    D.items.forEach((i) => { evs.push({ t: i.t, add: i.id }); if (i.until) evs.push({ t: i.until, rm: i.id }); });
    evs.sort((a, b) => a.t - b.t || (a.rm ? -1 : 1));
    let state = [];               // 古い→新しい
    const cur = {};               // id → {y, shown}
    const slotsAt = [];           // 写真の拡大で使う: 時刻ごとの位置
    // 2026-11-22 直し（チャット係2）: 同じ時刻の出入り（入力中の点が消える＋吹き出しが届く）を1回にまとめて積み直し、
    // 前の吹き出しは新しい吹き出しが跳ね上がる前に上へ逃がす（届いた吹き出しが前の吹き出しに重ならないように）。
    // No.01 の1日目（cont でない No.01）は前の動きのまま（見た目を変えない）
    const NEWFLOW = !!D.cont || D.no !== "No.01";
    const groups = [];
    evs.forEach((e) => { const g = groups[groups.length - 1]; if (NEWFLOW && g && e.t - g[0].t < 0.06) g.push(e); else groups.push([e]); });   // 0.06秒以内の出入りは1回にまとめる（写真と入力中の点がほぼ同時に届く所）
    let lastFade = -9;            // 最後に「上へ流しながら消す」を始めた時刻（よるの帯など）。その最中は前倒しで動かさない（追い越して重なるため）
    groups.forEach((g) => {
      const t = g[0].t, rms = [];
      g.forEach((e) => { if (e.rm) { state = state.filter((x) => x !== e.rm); rms.push(e.rm); } else state.push(e.add); });
      rms.forEach((rm) => { if (cur[rm] && cur[rm].shown && items[rm].it.kind !== "typing") lastFade = t; });
      let y = BOTTOM; const pos = {};
      for (let j = state.length - 1; j >= 0; j--) { const id = state[j]; y -= items[id].h; pos[id] = y; y -= GAP; }
      slotsAt.push({ t, pos: Object.assign({}, pos) });
      for (const id of state) {
        const node = items[id].node, ny = pos[id];
        const visible = ny >= TOP - 4;
        if (!cur[id]) {
          // 新しく届く: 下から小さく跳ねて止まる（回答者の吹き出しは右下から）
          const org = items[id].it.kind === "me" ? "100% 100%" : "0% 100%";
          if (items[id].it.kind === "prev" && t <= 0.35) { tl.set(node, { y: ny, opacity: 1, scale: 1 }, 0); cur[id] = { y: ny, shown: true, arr: 0 }; continue; }   // 前回の相談は0秒目から見せる
          if (C.hookEnd !== undefined && (items[id].it.instant || (items[id].it.kind === "prev" && t <= C.hookEnd + 0.35))) { tl.set(node, { opacity: 0 }, 0); tl.set(node, { y: ny, opacity: 1, scale: 1 }, t); cur[id] = { y: ny, shown: true, arr: t }; continue; }   // 12/3 冷たい頭のある話だけ: 前回の相談と、声を鳴らさない帯は、暗転が明けた時にはもう出ている
          tl.set(node, { opacity: 0 }, 0);
          tl.fromTo(node, { y: ny + 70, opacity: 0, scale: 0.9, transformOrigin: org }, { y: ny, opacity: 1, scale: 1, duration: 0.42, ease: "back.out(2.2)", immediateRender: false }, t);
          cur[id] = { y: ny, shown: true, arr: t + 0.42 };
        } else if (cur[id].shown) {
          const up = ny < cur[id].y;
          const early = NEWFLOW && up && t - 0.12 > lastFade + 0.35 && t - 0.12 >= cur[id].arr;   // 届く動きの途中の吹き出しは前倒ししない
          const t0 = early ? Math.max(0, t - 0.12) : t, d = early ? 0.26 : 0.36;
          if (cur[id].y !== ny) tl.fromTo(node, { y: cur[id].y }, { y: ny, duration: d, ease: "power2.out", immediateRender: false }, t0);
          if (!visible) { tl.fromTo(node, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "power1.in", immediateRender: false }, t0); cur[id].shown = false; }
          cur[id].y = ny;
        }
      }
      rms.forEach((rm) => {
        if (!(cur[rm] && cur[rm].shown)) return;
        const typ = items[rm].it.kind === "typing";
        // 入力中の点はすぐ消す。ふつうの吹き出し（よるの帯）は0.3秒で上へ流しながら消す
        tl.fromTo(items[rm].node, { opacity: 1, y: cur[rm].y }, { opacity: 0, y: cur[rm].y - (typ ? 0 : 40), duration: typ ? 0.08 : 0.3, ease: "power1.in", immediateRender: false }, t);
        cur[rm].shown = false;
      });
    });
    // 12/2 No.15: 相談者のアイコンが変わる（time の行に img がある話だけ。列の中の相談者の丸を、その時刻から img の絵に替える。答え合わせの「1日目の記録」の丸は替えない）
    D.items.filter((i) => i.kind === "time" && i.img).forEach((i) => {
      list.querySelectorAll(".user .ava").forEach((a) => {
        const v = el("i", { class: "avi", style: `background-image:url(assets/${i.img})` }, a);
        tl.set(v, { opacity: 0 }, 0);
        tl.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, i.t + 0.2);
      });
    });
    function posAt(id, t) { let p = null; slotsAt.forEach((s) => { if (s.t <= t + 1e-6 && s.pos[id] !== undefined) p = s.pos[id]; }); return p; }
    // 応答なし: 相談者の印を灰色に
    if (C.lost !== undefined) {
      const avas = list.querySelectorAll(".ava");
      tl.to(avas, { backgroundColor: "#2B2E35", borderColor: "#4B4F58", color: "#6F7580", duration: 0.6, ease: "power1.out", immediateRender: false }, C.lost + 0.1);
    }

    // ---- 写真の拡大（届いた写真が広がって、また列へ縮んで戻る）----
    const zdim = el("div", { id: "zoomdim" }, clip);
    D.zooms.forEach((z, zi) => {
      const zn = el("div", { id: "zoom" + zi, class: "abs", style: `border-radius:22px;background-size:cover;background-position:${z.pos || "center"};background-image:url(assets/${z.img});opacity:0;box-shadow:0 30px 90px rgba(0,0,0,0.8);z-index:6` }, clip);
      if (z.stamp) el("div", { class: "stamp" }, zn, esc(z.stamp));   // 見守りカメラの画面の時刻（絵には文字を入れず、ここで重ねる）
      const ty0 = posAt(z.photo, z.t0), ty1 = posAt(z.photo, z.t1 + 0.6);   // エンジン版: 縮んで戻る先は、戻り切るまでに列が動いた後の位置（戻る途中で次の吹き出し・帯が届いて重ならないように）
      const thumb0 = { left: 164, top: ty0, width: 300, height: 400 };
      const thumb1 = { left: 164, top: ty1, width: 300, height: 400 };
      const bubTop = posAt(z.under, z.t0 + 0.01);
      // 広がった大きさ: 幅は z.w（省くと900。縦長の写真を広く見せたいときに狭める）、高さは説明の吹き出しの上まで
      const bw = z.w || 900, big = { left: 90 + (900 - bw) / 2, top: TOP + 6, width: bw, height: Math.max(560, bubTop - 30 - (TOP + 6)) };
      tl.set(zn, Object.assign({ opacity: 0 }, thumb0), 0);
      tl.fromTo(zn, Object.assign({ opacity: 1 }, thumb0), Object.assign({ opacity: 1, duration: 0.5, ease: "power3.out", immediateRender: false }, big), z.t0);
      tl.fromTo(zn, { scale: 1 }, { scale: 1.04, duration: z.t1 - z.t0, ease: "none", immediateRender: false }, z.t0);
      tl.fromTo(zn, Object.assign({ scale: 1.04 }, big), Object.assign({ scale: 1, duration: 0.45, ease: "power2.inOut", immediateRender: false }, thumb1), z.t1);
      tl.set(zn, { opacity: 0 }, z.t1 + 0.46);
      tl.fromTo(zdim, { opacity: 0 }, { opacity: 1, duration: 0.4, immediateRender: false }, z.t0);
      tl.fromTo(zdim, { opacity: 1 }, { opacity: 0, duration: 0.4, immediateRender: false }, z.t1);
      // 拡大中、説明の吹き出しは暗幕より手前に出す
      const un = items[z.under].node;
      tl.set(un, { zIndex: 7 }, z.t0); tl.set(un, { zIndex: 0 }, z.t1 + 0.45);
    });

    const dim = el("div", { id: "dim" }, root);
    function darkenList(t) {
      tl.fromTo(dim, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, t);
      tl.fromTo(list, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "power1.out", immediateRender: false }, t + 0.1);
    }
    function checkSafe(node, top, what) {   // 安全域の外に出たら、書き出しの前に分かるように残す
      const b = top + node.offsetHeight, l = node.offsetLeft, r = l + node.offsetWidth;
      if (top < 250 || b > SAFE_BOTTOM) warn.push(`${what}: y ${Math.round(top)}〜${Math.round(b)}`);
      if (b > 900 && r > 930 && node.dataset.inner !== "1") warn.push(`${what}: x 〜${Math.round(r)}（y 900 より下で x 930 を超える）`);
    }

    // ---- 1日目: 分かれ道と終わりの案内（上から よるの帯→候補2つ→案内3つ→フィクション を積む）----
    if (D.choices) {
      darkenList(C.choice);
      let y = ENDTOP + 40;   // 直し7: 余白を使って上下に広げる
      if (D.choices.some((c) => c.label.length > 11)) y = ENDTOP - 20;   // 11/30 No.03: 二択が2行のボタンになるときは、全体を上へ寄せて下のフィクションの断りと離す
      const yb = el("div", { class: "item yoru endyoru", style: "z-index:8;top:0" }, root, `<div class="band">${MOON_Y}<span>${esc(D.endYoru)}</span></div>`);
      tl.set(yb, { opacity: 0 }, 0);
      tl.fromTo(yb, { opacity: 0, y: y + 40 }, { opacity: 1, y, duration: 0.42, ease: "back.out(2)", immediateRender: false }, C.yoruEnd);
      checkSafe(yb, y, "よるの帯"); y += yb.offsetHeight + 60;
      D.choices.forEach((c, i) => {
        const b = el("div", { class: "btn", style: "top:0" }, root, `<div class="k">${c.k}</div><div class="l">${esc(c.label)}</div>`);
        // 11/30 No.03: 二択の文が長くて1行（60px）に入らないときは、「、」の後ろで2行に折り、字を少し小さくして、ボタンを高くする
        const lb = b.querySelector(".l");
        if (lb.scrollWidth > 640) { lb.innerHTML = esc(c.label).split("、").join("、<br>"); lb.style.fontSize = (D.choiceFont || 50) + "px";   /* 12/2 No.25: 話の側（story.py の X["choiceFont"]）が指定したときだけ字を小さくする。指定が無ければ今まで通り 50px */ lb.style.lineHeight = "1.25"; lb.style.whiteSpace = "normal"; lb.style.textAlign = "left"; b.style.height = "auto"; b.style.minHeight = "140px"; b.style.padding = "18px 24px"; }
        const by = y;
        tl.fromTo(b, { opacity: 0, y: by + 260 }, { opacity: 1, y: by, duration: 0.55, ease: "back.out(1.6)", immediateRender: false }, C.choice + 0.25 + i * 0.14);
        // 押せそうに見える小さな呼吸
        tl.fromTo(b, { scale: 1 }, { scale: 1.025, duration: 0.9, yoyo: true, repeat: Math.max(1, Math.floor((C.END - C.choice - 1.5) / 0.9)), ease: "sine.inOut", immediateRender: false }, C.choice + 1.2 + i * 0.45);
        checkSafe(b, by, "候補" + c.k); y += b.offsetHeight + 34;
      });
      y += (D.choiceAfter != null ? D.choiceAfter : 44);   /* 12/2 No.25: 話の側（X["choiceAfter"]）が指定したときだけ、札と案内の間を詰める。指定が無ければ今まで通り 44px */
      // 案内の文の「|」はそこで折る（文の途中の変な所で折らないため。| は画面に出ない）
      const gl = (D.guide || []).map((g) => el("div", { class: "guide", style: "top:0" }, root, esc(g).split("|").join("<br>")));
      const fic = el("div", { class: "guide fic", style: "top:0" }, root, "この物語はフィクションです");
      gl.forEach((n, i) => {
        const gy = y, t = C.guide[i];
        tl.fromTo(n, { opacity: 0, y: gy + 26 }, { opacity: 1, y: gy, duration: 0.45, ease: "power3.out", immediateRender: false }, t);
        checkSafe(n, gy, "案内" + (i + 1)); y += n.offsetHeight + 52;
      });
      // 直し7（早川さん）: フィクションの断りは下のはしに小さく、二択の画が出る時から出しておく
      const fy = SAFE_BOTTOM - 14 - fic.offsetHeight;
      tl.fromTo(fic, { opacity: 0, y: fy }, { opacity: 1, y: fy, duration: 0.5, ease: "power1.out", immediateRender: false }, C.choice + 0.3);
      checkSafe(fic, fy, "フィクション");
    }

    // ---- 2日目: 答え合わせ（1日目の吹き出しを同じ見た目で出し、手がかりの言葉に朱赤の丸を描く）----
    if (D.recap) {
      darkenList(C.recap);
      D.recap.forEach((g, gi) => {
        const box = el("div", { class: "recap", style: `top:${ENDTOP}px`, "data-inner": "1" }, root);
        el("div", { class: "item yoru rband" }, box, `<div class="band">${MOON_Y}<span>${esc(g.yoru).split("|").join("<br>")}</span></div>`);   // 12/14: 「|」はそこで折る（ほかの帯と同じ。「|」の無い話は今まで通り）
        el("div", { class: "rhead" }, box, "<span>相談の記録</span>");
        const nodes = g.items.map((it) => it.kind === "time"   // 12/26 No.30: 時刻の表示（日付が手がかりの回）
          ? el("div", { class: "ri tmark rtime" }, box, `<span>${markText(it.text, it.mark, true)}</span>`)
          : it.kind === "yoru"   // 12/26 No.30: 相談に出た、よるの帯
          ? el("div", { class: "ri yoru ryoru" + (it.odd ? " odd" : "") }, box, `<div class="band">${MOON_Y}<span>${esc(it.text).split("|").join("<br>")}</span></div>`)
          : it.kind === "photo"
          ? el("div", { class: "ri user photo" }, box, `<div class="ava">${D.ava}</div><div class="pic" style="background-image:url(assets/${it.img});background-position:${it.pos || "center"}"></div>`)
          : el("div", { class: "ri user" + (it.gray ? " gray" : "") }, box, `<div class="ava">${D.ava}</div><div class="bub"${it.one ? ' style="max-width:770px"' : ""}>${markText(it.text, it.mark, it.one).split("|").join("<br>")}</div>`));   // one: 丸を付ける言葉を1行に収める（折る所は text の「|」。吹き出しを少しだけ広げてよい）
        // 11/29 No.02: よるの文が長く、下の安全域（y 1570）を越えるときは、写真を小さくして収める（縦 400→ 最小 220px・横は 3:4）
        const over = ENDTOP + box.offsetHeight - (SAFE_BOTTOM - 10);
        if (over > 0) box.querySelectorAll(".ri.photo .pic").forEach((pc) => { const h = Math.max(220, 400 - over); pc.style.height = h + "px"; pc.style.width = Math.round(h * 0.75) + "px"; });
        checkSafe(box, ENDTOP, "答え合わせ" + (gi + 1));
        // エンジン版 11/29: 見出し→吹き出し→丸→次の吹き出し→丸 を、よるの声に合わせて順に出す（同じ画面が長く止まらないように）
        const rh = box.querySelector(".rhead");
        if (g.headT !== undefined) { tl.set(rh, { opacity: 0 }, 0); tl.fromTo(rh, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", immediateRender: false }, g.headT); }
        g.items.forEach((it, ii) => { if (it.showT === undefined) return; tl.set(nodes[ii], { opacity: 0 }, 0); tl.fromTo(nodes[ii], { opacity: 0, y: 40, scale: 0.96, transformOrigin: "0% 100%" }, { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(2)", immediateRender: false }, it.showT); });
        // 丸の位置: 言葉の箱（行をまたぐときは行ごと）を、この箱の中の座標で測る
        const svg = document.createElementNS(SVGNS, "svg");
        svg.setAttribute("class", "marks"); svg.setAttribute("width", W); svg.setAttribute("height", box.offsetHeight + 40);
        box.appendChild(svg);
        const br = box.getBoundingClientRect(), sc = br.width / box.offsetWidth;
        g.items.forEach((it, ii) => {
          const rects = [];
          if (it.kind === "photo" && it.box) {
            const pr = nodes[ii].querySelector(".pic").getBoundingClientRect();
            rects.push({ x: (pr.left - br.left) / sc + it.box[0] * pr.width / sc, y: (pr.top - br.top) / sc + it.box[1] * pr.height / sc, w: it.box[2] * pr.width / sc, h: it.box[3] * pr.height / sc });
          } else if (it.mark) {
            const kw = nodes[ii].querySelector(".kw");
            if (!kw) { warn.push("丸の言葉が見つからない: " + it.mark); return; }
            for (const r of kw.getClientRects()) rects.push({ x: (r.left - br.left) / sc, y: (r.top - br.top) / sc, w: r.width / sc, h: r.height / sc });
          }
          rects.forEach((r, ri) => {
            const p = document.createElementNS(SVGNS, "path");
            p.setAttribute("d", handCircle(r.x + r.w / 2, r.y + r.h / 2, r.w / 2 + (it.kind === "photo" ? 10 : 2), r.h / 2 + (it.kind === "photo" ? 10 : 6), gi * 7 + ii * 3 + ri + 1, it.kind === "photo" ? 0 : 2.6));
            if (it.kind !== "photo") p.style.strokeWidth = "5";
            p.setAttribute("class", "mk"); svg.appendChild(p);
            const len = p.getTotalLength();
            p.style.strokeDasharray = len; p.style.strokeDashoffset = len;
            tl.fromTo(p, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.55, ease: "power1.inOut", immediateRender: false }, it.markT + ri * 0.4);
            window.__marks = (window.__marks || []).concat([{ group: gi, word: it.mark || "写真", x: Math.round(r.x), y: Math.round(r.y + ENDTOP), w: Math.round(r.w), h: Math.round(r.h) }]);
          });
        });
        // 出方: 少し下からせり上がる。次の答え合わせ・終わりの画で消える
        const t0 = g.t + (D.roll ? 0.35 : 0), t1 = gi + 1 < D.recap.length ? D.recap[gi + 1].t : (D.after && D.after.length ? D.after[0].t - (D.roll ? 0.35 : 0.1) : (D.outro ? (D.outro.fadeAt !== undefined ? D.outro.fadeAt : D.outro.t) : C.END + 1));   // fadeAt: 終わりの画の文字より前に消し切る。12/2: 答え合わせの後のよる（D.after）がある話だけ、その前に消す
        tl.set(box, { opacity: 0 }, 0);
        tl.fromTo(box, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.45, ease: "power3.out", immediateRender: false }, t0);
        tl.fromTo(box, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "power1.in", immediateRender: false }, t1 - 0.05);
      });
    }

    // ---- 2日目: 答え合わせの後のよる（12/2 No.05 特別回で足した。D.after が無い話は何も変わらない）----
    // D.after = [{t, text, odd}]。暗い画面の真ん中に、よるの帯を上から順に積む。odd の帯は様子のおかしい見た目。終わりの画の前に消す
    if (D.after && D.after.length) {
      const abox = el("div", { class: "afterbox", "data-inner": "1" }, root);
      const ans = D.after.map((a) => a.del
        ? el("div", { class: "item adel" }, abox, `<span>${esc(a.text).split("|").join("<br>")}</span>`)   // 12/2 No.15: del＝「メッセージの送信を取り消しました」の知らせ（帯でなく、列の中の時刻の表示と同じ形）
        : el("div", { class: "item yoru abd" + (a.odd ? " odd" : "") }, abox, `<div class="band">${MOON_Y}<span>${esc(a.text).split("|").join("<br>")}</span></div>`));   // 「|」はそこで折る
      // 12/2 No.15: until のある帯は、その時刻にさっと消え、消えた所へ後の帯が積まれる（送信の取り消し）。until の無い話は下の今まで通り
      const cut = D.after.some((a) => a.until !== undefined);
      let ah = abox.offsetHeight;
      if (cut) {
        const hide = (f) => ans.forEach((n, i) => { n.style.display = f(D.after[i]) ? "none" : ""; });
        hide((a) => a.until === undefined); const h1 = abox.offsetHeight;   // 消える前に見えている帯
        hide((a) => a.until !== undefined); const h2 = abox.offsetHeight;   // 消えた後に積まれる帯
        ans.forEach((n) => { n.style.display = ""; });
        ah = Math.max(h1, h2);
        ans.forEach((n, i) => { const u = D.after[i].until; if (u === undefined) return; tl.fromTo(n, { opacity: 1 }, { opacity: 0, duration: 0.2, ease: "power1.in", immediateRender: false }, u); tl.set(n, { display: "none" }, u + 0.22); });
      }
      const atop = Math.round(960 - ah / 2); abox.style.top = atop + "px";
      if (cut) { if (atop < 250 || atop + ah > SAFE_BOTTOM) warn.push(`答え合わせの後のよる: y ${atop}〜${atop + ah}`); } else checkSafe(abox, atop, "答え合わせの後のよる");
      const aend = D.outro ? (D.outro.fadeAt !== undefined ? D.outro.fadeAt : D.outro.t) : C.END + 1;
      ans.forEach((n, i) => { tl.set(n, { opacity: 0 }, 0); tl.fromTo(n, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.42, ease: "back.out(2)", immediateRender: false }, D.after[i].t); });
      tl.fromTo(abox, { opacity: 1 }, { opacity: 0, duration: 0.35, ease: "power1.in", immediateRender: false }, aend - 0.05);
    }

    // ---- 2日目: 終わりの画（文字を1つずつ）----
    if (D.outro) {
      const O = D.outro, box = el("div", { class: "outro", "data-inner": "1" }, root);
      const ns = O.lines.map((s) => el("div", { class: "oline" }, box, esc(s).split("|").join("<br>")));   // 「|」はそこで折る（11/29。案内と同じ決まり）
      // 直し7（早川さん）: フィクションの断りは文から離して下のはしに小さく。文どうしの間も広げる
      const fic = el("div", { class: "guide fic", style: "top:0;z-index:9" }, root, esc(O.fic));
      const total = box.offsetHeight, top = Math.round(980 - total / 2);
      box.style.top = top + "px"; checkSafe(box, top, "終わりの画");
      const fy = SAFE_BOTTOM - 14 - fic.offsetHeight;
      tl.set(fic, { y: fy, opacity: 0 }, 0);
      tl.fromTo(fic, { opacity: 0 }, { opacity: 1, duration: 0.5, ease: "power1.out", immediateRender: false }, O.t);
      checkSafe(fic, fy, "フィクション");
      if (!D.recap) darkenList(O.t - 0.3);
      ns.forEach((n, i) => {
        tl.set(n, { opacity: 0 }, 0);
        tl.fromTo(n, { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.5, ease: "power3.out", immediateRender: false }, O.t + i * O.step);
      });
    }

    // ---- 最終話のエンドロール（12/26 No.30 で足した。D.roll が無い話は何も変わらない）----
    // D.roll = {t, cards:[{t,t1,text,color,small,y,keep}], bgs:[{img,t0,t1,b}], lights:{on,ok,ng,red,out}, moons:[{t0,t1,y,red}], fic, ficT}
    // 文の {ok} {ng} は、この動画が始まる時点の記録（29話ぶん）に置き換える。29個の灯りは記録の数だけ暖かく光る
    if (D.roll) {
      const R = D.roll, ov = el("div", { id: "roll" }, root);
      tl.set(ov, { opacity: 0 }, 0);
      tl.fromTo(ov, { opacity: 0 }, { opacity: 1, duration: 0.7, ease: "power1.inOut", immediateRender: false }, R.t);
      (R.bgs || []).forEach((b) => {
        const n = el("div", { class: "rbg", style: `background-image:url(assets/${b.img});filter:brightness(${b.b || 0.6})` }, ov);
        tl.set(n, { opacity: 0 }, 0);
        tl.fromTo(n, { opacity: 0, scale: 1.02 }, { opacity: 1, scale: 1.05, duration: b.d || 1.0, ease: "power1.inOut", immediateRender: false }, b.t0);
        tl.fromTo(n, { scale: 1.05 }, { scale: 1.12, duration: Math.max(0.5, b.t1 - b.t0 - (b.d || 1.0)), ease: "none", immediateRender: false }, b.t0 + (b.d || 1.0));
        tl.fromTo(n, { opacity: 1 }, { opacity: 0, duration: 0.5, ease: "power1.in", immediateRender: false }, b.t1);
      });
      if ((R.bgs || []).length) el("div", { class: "rshade" }, ov);
      const LT = R.lights;
      if (LT) {
        const N29 = R0.ok + R0.ng, per = 10, gap = 60, ds = [];
        for (let i = 0; i < N29; i++) {
          const row = Math.floor(i / per), inRow = Math.min(per, N29 - row * per), x = 540 - ((inRow - 1) * gap) / 2 + (i % per) * gap, y = 1190 + row * 62;
          const d = el("i", { class: "lt", style: `left:${x - 13}px;top:${y - 13}px` }, ov), g = el("i", { class: "ltin" }, d);
          ds.push({ d, g, x, y }); tl.set(d, { opacity: 0 }, 0); tl.set(g, { opacity: 0 }, 0);
          tl.fromTo(d, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(2)", immediateRender: false }, LT.on + i * 0.05);
          if (i < R0.ok) tl.fromTo(g, { opacity: 0 }, { opacity: 1, duration: 0.35, immediateRender: false }, LT.ok + (i / Math.max(1, R0.ok)) * 0.9);
          else tl.fromTo(d, { borderColor: "#7A8094" }, { borderColor: "#3A3E4A", duration: 0.35, immediateRender: false }, LT.ng + ((i - R0.ok) / Math.max(1, R0.ng)) * 0.5);
          if (LT.red !== undefined) {   // 答えA: 29個ぜんぶが赤くなる（答え合わせが、よるの役に立っていた）
            const r = el("i", { class: "ltin ltred" }, d); tl.set(r, { opacity: 0 }, 0);
            tl.fromTo(r, { opacity: 0 }, { opacity: 1, duration: 0.25, immediateRender: false }, LT.red + i * 0.045);
          }
          tl.fromTo(d, { opacity: 1 }, { opacity: 0, duration: 0.5, immediateRender: false }, LT.out + (LT.red === undefined ? i * 0.03 : 0));
        }
      }
      // 月（よるの印）: B＝残った声の青い月。相談を閉じると消え、次の回答者が見つかるとまた出る／A＝あたらしい「よる」の赤い月
      (R.moons || []).forEach((q) => {
        const m = el("div", { class: "rmoon" + (q.red ? " rred" : ""), style: `top:${q.y || 1180}px` }, ov, q.red ? MOON : MOON_Y); tl.set(m, { opacity: 0 }, 0);
        tl.fromTo(m, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.9, ease: "power2.out", immediateRender: false }, q.t0);
        if (q.t1 !== undefined) tl.fromTo(m, { opacity: 1 }, { opacity: 0, duration: 0.7, immediateRender: false }, q.t1);
      });
      if (R.app) {   // アプリの印が縮んで消える（「削除が完了しました」）
        const m = el("div", { class: "rapp", style: `top:${R.app.y || 1180}px` }, ov, `<div class="ric">${MOON}</div><span>たすけてチャット</span>`); tl.set(m, { opacity: 0 }, 0);
        tl.fromTo(m, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out", immediateRender: false }, R.app.t0);
        for (let q = R.app.t0 + 0.4, j = 0; q < R.app.t1 - 0.12; q += 0.14, j++) tl.fromTo(m, { rotation: j % 2 ? 2.2 : -2.2 }, { rotation: j % 2 ? -2.2 : 2.2, duration: 0.14, ease: "sine.inOut", immediateRender: false }, q);
        tl.fromTo(m, { opacity: 1, scale: 1 }, { opacity: 0, scale: 0, duration: 0.45, ease: "back.in(1.8)", immediateRender: false }, R.app.t1);
      }
      const subst = (t) => t.replace(/\{ok\}/g, R0.ok).replace(/\{ng\}/g, R0.ng);
      R.cards.forEach((c, i) => {
        const tx = esc(subst(c.text)).split("|").join("<br>");
        const n = c.form === "bubble"   // 相談と同じ灰色の吹き出し（「自分「…」」の自分は丸の中へ）
          ? el("div", { class: "rcard rbub user gray", "data-inner": "1" }, ov, `<div class="ava">自分</div><div class="bub">${tx.replace(/^自分「/, "").replace(/」$/, "")}</div>`)
          : c.form === "notif"   // 次の人のスマホに届く通知
          ? el("div", { class: "rcard rnotif", "data-inner": "1" }, ov, `<div class="rn1">${MOON}<b>たすけてチャット</b><i>今</i></div><div class="rn2">${tx}</div>`)
          : el("div", { class: "rcard " + (c.color || "white") + (c.small ? " small" : ""), "data-inner": "1", style: c.fs ? `font-size:${c.fs}px` : "" }, ov, tx);
        const y = Math.round((c.y || 860) - n.offsetHeight / 2); n.style.top = y + "px";
        checkSafe(n, y, "エンドロール" + (i + 1));
        if (n.scrollWidth > n.clientWidth + 1) warn.push("エンドロール" + (i + 1) + ": 幅からはみ出し");
        tl.set(n, { opacity: 0 }, 0);
        tl.fromTo(n, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.45, ease: "power2.out", immediateRender: false }, c.t);
        if (!c.keep) tl.fromTo(n, { opacity: 1 }, { opacity: 0, duration: 0.25, ease: "power1.in", immediateRender: false }, c.t1);
      });
      window.__roll = R.cards.map((c) => subst(c.text).split("|").join(""));
      const fic = el("div", { class: "guide fic", style: "top:0;z-index:16" }, root, esc(R.fic || "この物語はフィクションです"));
      const fy = SAFE_BOTTOM - 14 - fic.offsetHeight; tl.set(fic, { y: fy, opacity: 0 }, 0);
      tl.fromTo(fic, { opacity: 0 }, { opacity: 1, duration: 0.5, immediateRender: false }, R.ficT);
      const blk = el("div", { style: "position:absolute;left:0;top:0;width:100%;height:100%;background:#000;z-index:17" }, root); tl.set(blk, { opacity: 0 }, 0);   // 終わりは暗くして閉じる
      tl.fromTo(blk, { opacity: 0 }, { opacity: 1, duration: 0.9, ease: "power1.in", immediateRender: false }, C.END - 0.95);
      checkSafe(fic, fy, "フィクション");
    }

    // ---- 頭の暗転（真っ暗→アプリが開く）----
    const black = el("div", { id: "black" }, root);
    tl.set(black, { opacity: 0 }, 0);   // 頭の暗転はやめた（0秒目から帯と前回の相談が見える）

    // ---- 冷たい頭（12/3 足した。D.hook がある話だけ。無い話は何も変わらない）----
    // 0秒目から、その回で一番怖い一言を暗い画面の真ん中に1つだけ出す（ドンで小さく揺れる）→ t1 で暗転 → H から今までの冒頭
    if (D.hook) {
      const K = D.hook;
      const hd = el("div", { id: "hookdim" }, root);
      const hb = K.who === "yoru"
        ? el("div", { class: "hook hyoru item yoru" + (K.odd ? " odd" : "") }, root, `<div class="band">${MOON_Y}<span>${esc(K.text).split("|").join("<br>")}</span></div>`)
        : el("div", { class: "hook huser" }, root, `<div class="ava">${D.ava}</div><div class="bub">${esc(K.text).split("|").join("<br>")}</div>`);
      // 12/3 問いかけの頭（K.ask がある話だけ）: よるの帯の下に、終わりと同じ二択の札 A・B を並べ、かたまりごと真ん中に置く
      const asks = (K.ask || []).map((c) => {
        const b = el("div", { class: "btn", style: "top:0;z-index:12" }, root, `<div class="k">${c.k}</div><div class="l">${esc(c.label)}</div>`);
        const lb = b.querySelector(".l");
        if (lb.scrollWidth > 640) { lb.innerHTML = esc(c.label).split("、").join("、<br>"); lb.style.fontSize = (D.choiceFont || 50) + "px"; lb.style.lineHeight = "1.25"; lb.style.whiteSpace = "normal"; lb.style.textAlign = "left"; b.style.height = "auto"; b.style.minHeight = "140px"; b.style.padding = "18px 24px"; }
        return b;
      });
      const askH = asks.reduce((s, b) => s + 60 + b.offsetHeight, 0) - (asks.length ? 26 : 0);   // 帯と札の間 60・札と札の間 34
      if (asks.length) {   // 問いかけの帯は、幅を中身に合わせて左右の真ん中に置く（0秒目のコマで左に寄っていたため）
        const bd = hb.querySelector(".band");
        hb.style.width = "auto"; hb.style.textAlign = "left";
        hb.style.left = Math.round((1080 - bd.offsetWidth) / 2) + "px";
      }
      const htop = Math.round(1000 - (hb.offsetHeight + askH) / 2);
      hb.style.top = htop + "px";
      checkSafe(hb, htop, "冷たい頭");
      tl.set([hd, hb], { opacity: 1 }, 0);
      let ay = htop + hb.offsetHeight + 60;
      asks.forEach((b, i) => {
        const by = ay;
        tl.set(b, { opacity: 0, y: by }, 0);
        tl.fromTo(b, { opacity: 0, y: by + 120 }, { opacity: 1, y: by, duration: 0.45, ease: "back.out(1.6)", immediateRender: false }, 0.35 + i * 0.14);
        tl.set(b, { opacity: 0 }, K.t1 + 0.02);
        checkSafe(b, by, "問いかけの札" + (i + 1)); ay += b.offsetHeight + 34;
      });
      if (K.don !== null && K.don !== undefined) {   // ドンに合わせて一瞬だけ大きく → 戻る（0秒目のコマでも字は読める大きさ）
        tl.fromTo(hb, { scale: 1.05, x: 0 }, { scale: 1, duration: 0.3, ease: "power3.out", immediateRender: false }, K.don);
        [[0, -8], [-8, 7], [7, -4], [-4, 0]].forEach(([a, b], i) => tl.fromTo(hb, { x: a }, { x: b, duration: 0.045, ease: "none", immediateRender: false }, K.don + 0.02 + i * 0.045));   // 小さな揺れ
      }
      tl.fromTo(hb, { scale: 1 }, { scale: 1.035, duration: Math.max(0.3, K.t1 - (K.don || 0) - 0.32), ease: "none", immediateRender: false }, (K.don || 0) + 0.32);   // ゆっくり迫る
      tl.set(black, { opacity: 1 }, K.t1);
      tl.set([hd, hb], { opacity: 0 }, K.t1 + 0.02);
      tl.fromTo(black, { opacity: 1 }, { opacity: 0, duration: 0.08, ease: "none", immediateRender: false }, K.H);
    }

    window.__warn = warn;
    if (warn.length) console.warn("安全域:", warn.join(" / "));
    window.__timelines = window.__timelines || {};
    window.__timelines["main"] = tl; window.__items = items;
  };
})();
