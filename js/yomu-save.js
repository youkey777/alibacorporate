// 進み具合の記録（2本のゲームで共通・2026-12-31）。目的は「混ざらない・消えない」
//   ・書くときは毎回、いま保存されている物を読み直してから足す（2つの画面を開いていても、片方の分が消えない）
//   ・同じ中身を控え（.bak）にも書く。本体が壊れていたら控えから戻す。壊れた物は .broken に残す
//   ・大きく変える前（ここから戻る・はじめからやり直す）は、直前の姿を .old に残す
//   ・iPhone の Safari は、7日ほど触らないサイトの記録を消す（WebKit の決まり）。サーバーから渡すクッキーは消されないので、
//     縮めた控えを /games/keep に送り、クッキーで持つ。本体も控えも無くなっていたら、そこから戻す
//   ・保存できない時（使えない設定・一杯）は画面の中で覚えて遊び続けられるようにし、1回だけ知らせる
// 使い方: const ST = YOMU_SAVE("名前", 形を整える関数, { g: 印, pack: 縮める, unpack: 戻す })。整える関数は、使えない物なら null を返す
(function () {
  "use strict";
  window.YOMU_SAVE = function (key, norm, far) {
    var ls = null, mem = null, dirty = false, told = false, posMem, api;
    try { ls = window.localStorage; ls.getItem(key); } catch (e) { ls = null; }
    function raw(k) { try { return ls ? ls.getItem(k) : null; } catch (e) { return null; } }
    function put(k, v) { if (!ls) return false; try { ls.setItem(k, v); return ls.getItem(k) === v; } catch (e) { return false; } }
    function del(k) { try { if (ls) ls.removeItem(k); } catch (e) {} }
    function parse(t) { if (t == null) return null; try { return norm(JSON.parse(t)); } catch (e) { return null; } }
    function fail() { dirty = true; if (!told) { told = true; setTimeout(function () { if (api.onfail) api.onfail(); }, 0); } }
    // ---- クッキーの控え ----
    var farT = 0, farLast = null;
    function farGet() { if (!far) return null; try { var m = document.cookie.match(new RegExp("(?:^|; )yomu_" + far.g + "=([^;]+)")); return m ? norm(far.unpack(m[1])) : null; } catch (e) { return null; } }
    function farSend() {
      clearTimeout(farT); farT = 0; if (!far || !mem) return;
      var d; try { d = far.pack(mem); } catch (e) { return; }
      if (d === farLast) return; farLast = d;
      try { fetch("/games/keep", { method: "POST", keepalive: true, credentials: "same-origin", headers: { "content-type": "text/plain" }, body: JSON.stringify({ g: far.g, d: d }) }).then(function (r) { if (!r.ok) farLast = null; }).catch(function () { farLast = null; }); } catch (e) { farLast = null; }
    }
    if (far) document.addEventListener("visibilitychange", function () { if (document.hidden && farT) farSend(); });
    function read() {
      var t = raw(key), o = parse(t);
      if (dirty && mem) {   // 保存できていない分は、画面の中の物が新しい。ただし、別の画面でやり直し・戻るをしていたら、そちらが新しい
        if (o && ((o.era || 0) > (mem.era || 0) || ((o.era || 0) === (mem.era || 0) && (o.run || 0) > (mem.run || 0)))) { dirty = false; mem = o; return o; }
        return norm(JSON.parse(JSON.stringify(mem)));
      }
      if (!o) {
        var b = parse(raw(key + ".bak"));
        if (t != null) put(key + ".broken", t);
        if (!b && !mem) b = farGet();
        if (b) { o = b; put(key, JSON.stringify(b)); }
      }
      if (!o) o = mem ? norm(JSON.parse(JSON.stringify(mem))) : norm({});
      return o;
    }
    function write(o) {
      mem = o; if (far) { clearTimeout(farT); farT = setTimeout(farSend, 1500); }
      var s = JSON.stringify(o), ok = put(key, s);
      if (!ok && ls) { del(key + ".broken"); del(key + ".old"); ok = put(key, s); }
      if (!ok && ls) { del(key + ".bak"); ok = put(key, s); }   // 一杯のときは控えより本体を優先する
      if (!ok) return fail();
      dirty = false; put(key + ".bak", s);
    }
    api = {
      read: read,
      update: function (fn) { var o = read(); fn(o); o = norm(o); write(o); return o; },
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
})();
