// 進み具合の記録（2本のゲームで共通・2026-12-31）。目的は「混ざらない・消えない」
//   ・書くときは毎回、いま保存されている物を読み直してから足す（2つの画面を開いていても、片方の分が消えない）
//   ・同じ中身を控え（.bak）にも書く。本体が壊れていたら 控え → クッキーの控え → 壊れた物から読める分、の順に戻す。壊れた物は .broken に残す
//   ・大きく変える前（ここから戻る・はじめからやり直す）は、直前の姿を .old に残す
//   ・iPhone の Safari は、7日ほど触らないサイトの記録を消す（WebKit の決まり）。サーバーから渡すクッキーは消されないので、
//     縮めた控えを /games/keep に送り、クッキーでも持つ
//   ・どれが新しいかは era（やり直した回数）→ n（書くたびに増える番号）で決める。古い返事が後から届いても、新しい方を送り直す
//   ・保存できない時（使えない設定・一杯）は画面の中で覚えて遊び続けられるようにし、知らせる
// 使い方: const ST = YOMU_SAVE("名前", 形を整える関数, { g: 印, pack: 縮める(記録, 位置), unpack: 戻す → {o, pos}, empty: 空の記録 })
//   整える関数(記録, ゆるく) は、壊れている物なら null を返す（ゆるく＝true なら、読める分だけで作る）
(function () {
  "use strict";
  window.YOMU_SAVE = function (key, norm, far) {
    var ls = null, mem = null, dirty = false, told = false, posMem, api, tab = Math.random().toString(36).slice(2, 9);
    try { ls = window.localStorage; ls.getItem(key); } catch (e) { ls = null; }
    function raw(k) { try { return ls ? ls.getItem(k) : null; } catch (e) { return null; } }
    function put(k, v) { if (!ls) return false; try { ls.setItem(k, v); return ls.getItem(k) === v; } catch (e) { return false; } }
    function del(k) { try { if (ls) ls.removeItem(k); } catch (e) {} }
    function num(x) { x = Math.floor(Number(x)); return x > 0 && x < 1e9 ? x : 0; }
    function fix(x, loose) { var o; try { o = norm(x, loose); } catch (e) { return null; } if (!o) return null; o.era = num(x.era); o.run = num(x.run); o.n = num(x.n); return o; }
    function parse(t, loose) { if (t == null) return null; try { var x = JSON.parse(t); return x && typeof x === "object" && !Array.isArray(x) ? fix(x, loose) : null; } catch (e) { return null; } }
    function copy(o) { return fix(JSON.parse(JSON.stringify(o))); }
    function newer(a, b) { return a.era !== b.era ? a.era > b.era : a.n > b.n; }
    function fail() { dirty = true; if (!told) { told = true; setTimeout(function () { if (api.onfail) api.onfail(); }, 0); } }
    // ---- クッキーの控え ----
    var farT = 0, tries = 0, sentPos = "";
    function farGet() { try { var m = document.cookie.match(new RegExp("(?:^|; )yomu_" + far.g + "=([^;]+)")); if (!m) return null; var u = far.unpack(m[1]), o = u && fix(u.o); return o ? { o: o, pos: u.pos } : null; } catch (e) { return null; } }
    function latest() { return dirty && mem ? mem : parse(raw(key)) || mem; }
    function farSync(force) {   // クッキーが今の記録より古い（または無い）なら送る。返事のあとにも、もう一度見る
      clearTimeout(farT); farT = 0; var o = latest() || fix(far.empty); if (!o.n && !api.pos()) return;
      var c = farGet(), p = JSON.stringify(api.pos() || 0);
      if (c && c.o.n >= o.n && c.o.era >= o.era && (!force || p === sentPos)) { tries = 0; return; }
      if (tries++ > 4) return;
      var d; try { d = far.pack(o, api.pos()); } catch (e) { return; }
      var again = function (ms) { clearTimeout(farT); farT = setTimeout(farSync, ms); };
      try {
        fetch("/games/keep", { method: "POST", keepalive: true, credentials: "same-origin", headers: { "content-type": "text/plain" }, body: JSON.stringify({ g: far.g, d: d }) })
          .then(function (r) { if (r.ok) sentPos = p; again(r.ok ? 50 : 8000 * tries); }).catch(function () { again(8000 * tries); });
      } catch (e) {}
    }
    document.addEventListener("visibilitychange", function () { tries = 0; farSync(document.hidden); });
    addEventListener("pagehide", function () { tries = 0; farSync(true); });
    addEventListener("online", function () { tries = 0; farSync(); });
    setTimeout(farSync, 2500);
    // ---- 読む・書く ----
    function rescue() {   // 本体が読めない時
      var t = raw(key), b = parse(raw(key + ".bak")), c = farGet(), o = null;
      if (t != null) put(key + ".broken", t);
      if (b && !(c && newer(c.o, b))) o = b; else if (c) { o = c.o; if (c.pos && !api.pos()) api.setPos(c.pos); }
      o = o || parse(t, true) || parse(raw(key + ".bak"), true);
      if (o && !put(key, JSON.stringify(o))) { mem = o; fail(); }
      return o;
    }
    var first = true;
    function read() {
      var o = parse(raw(key));
      if (dirty && mem) {   // 保存できていない分は、画面の中の物が新しい。ただし、別の画面でやり直し・戻るをしていたら、そちらが新しい
        if (o && (o.era > mem.era || (o.era === mem.era && o.run > mem.run))) { dirty = false; mem = o; return o; }
        return copy(mem);
      }
      if (!o) o = mem ? copy(mem) : rescue();
      else if (first) {   // 開いた時に1回だけ: 保存が一杯で本体に書けず、クッキーの方が新しいことがある
        var c = farGet();
        if (c && newer(c.o, o)) { if (far.merge && c.o.era === o.era) far.merge(c.o, o); o = c.o; if (!put(key, JSON.stringify(o))) { mem = o; fail(); } if (c.pos) api.setPos(c.pos); else api.setPos(null); }
      }
      first = false;
      return o || fix(far.empty);
    }
    function write(o) {
      var d = parse(raw(key)); o.n = Math.max(o.n || 0, d ? d.n : 0) + 1;
      mem = o; clearTimeout(farT); tries = 0; farT = setTimeout(farSync, 1200);
      var s = JSON.stringify(o), ok = put(key, s);
      if (!ok && ls) { del(key + ".broken"); del(key + ".old"); ok = put(key, s); }
      if (!ok && ls) { del(key + ".bak"); ok = put(key, s); }   // 一杯のときは控えより本体を優先する
      if (!ok) return fail();
      dirty = false; put(key + ".bak", s);
    }
    api = {
      tab: tab,
      read: read,
      update: function (fn) { var o = read(), e = o.era, r = o.run, n = o.n; fn(o); if (!(o.era >= e)) o.era = e; if (!(o.run >= r)) o.run = r; o.n = n; o = fix(o); write(o); return o; },
      keep: function () { var t = raw(key); if (t != null) put(key + ".old", t); },
      // いま読んでいる場所（細かく書くので、本体とは別の入れ物にする）
      pos: function () { if (posMem !== undefined) return posMem; try { var p = JSON.parse(raw(key + ".pos") || "null"); return p && typeof p === "object" && !Array.isArray(p) ? p : null; } catch (e) { return null; } },
      setPos: function (p) { if (p ? put(key + ".pos", JSON.stringify(p)) : (del(key + ".pos"), !!ls)) posMem = undefined; else { posMem = p; if (p) fail(); } },
      // ほかの画面で書かれたら知らせる
      watch: function (fn) {
        addEventListener("storage", function (e) { if (e.key === key || e.key === null) fn(); });
        addEventListener("pageshow", function (e) { if (e.persisted) fn(); });   // 「戻る」で帰ってきたとき
      },
      ok: function () { return !!ls && !dirty; },
      onfail: null
    };
    // まだ一度も書いていない端末で、本当に保存できるかだけ先に見る
    if (!put(key + ".t", "1")) fail(); del(key + ".t");
    return api;
  };
  // 端末がいっぱいの時に、この記録が先に消されにくくなるよう頼む（聞いてくれないブラウザもある）
  window.YOMU_PERSIST = function () { try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {} };
  // 連打と、選ぶつもりの押し直しを見分ける。shown＝選択肢が出た時刻。出る前から続いている連打の間は選ばせない（1秒空けば選べる）
  var st = 0, la = 0;
  window.YOMU_TAP = function () { var n = Date.now(); if (n - la > 1000) st = n; la = n; };
  addEventListener("pointerdown", window.YOMU_TAP, true);
  // 結果・結末の画面: 出てすぐと、前から続く連打の間は押せない（読む前に次へ飛ばさない）
  window.YOMU_GUARD = function (el, ms) { var t = Date.now(); el.addEventListener("click", function (e) { if (Date.now() - t < ms || window.YOMU_MASH(t)) { e.stopPropagation(); e.preventDefault(); } }, true); };
  window.YOMU_MASH = function (shown) { var n = Date.now(); return st < shown + 350 && n - la < 1000; };
})();
