// 遊ばれ方の計測（2026-12-31）。名前・メール・返信の文などは送らない。送るのは番号だけの印と、どこから来て・どの話まで進み・何分遊んだか
(function () {
  "use strict";
  var API = "https://aliba-yomu.h-free-sence-y.workers.dev/e", GAME = window.YOMU_GAME, VER = "1231i";
  var q = new URLSearchParams(location.search), ua = navigator.userAgent, ls = null; try { ls = localStorage; ls.getItem("x"); } catch (e) { ls = null; }
  var get = function (k) { try { return ls && ls.getItem(k); } catch (e) { return null; } }, put = function (k, v) { try { ls && ls.setItem(k, v); } catch (e) {} };
  var rnd = function () { try { return crypto.randomUUID(); } catch (e) { return Date.now().toString(36) + Math.random().toString(36).slice(2, 12); } };
  if (q.get("internal") === "1") put("aliba_internal", "1"); if (q.get("internal") === "0") try { ls && ls.removeItem("aliba_internal"); } catch (e) {}
  var app = /Instagram/i.test(ua) ? "instagram" : /musical_ly|Bytedance|TikTok|trill/i.test(ua) ? "tiktok" : /Line\//i.test(ua) ? "line" : /FBA[NV]/i.test(ua) ? "facebook" : /Twitter/i.test(ua) ? "x" : "";
  var host = ""; try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\.|^m\./, "") : ""; } catch (e) {}
  var byRef = /youtu/.test(host) ? "youtube" : /tiktok/.test(host) ? "tiktok" : /instagram/.test(host) ? "instagram" : /^(t\.co|x\.com|twitter\.com)$/.test(host) ? "x" : /google\.|bing\.|yahoo\./.test(host) ? "search" : /aliba\.online$/.test(host) ? "aliba_site" : host;
  var src = q.get("utm_source") || app || byRef || "direct", med = q.get("utm_medium") || (q.get("utm_source") ? "" : app ? "inapp" : host ? "referral" : "none");
  var uid = get("yomu_uid"); if (!uid) { uid = rnd(); put("yomu_uid", uid); }
  var visit = (+get("yomu_visit_" + GAME) || 0) + 1; put("yomu_visit_" + GAME, visit);
  var S = { sid: rnd(), uid: uid, game: GAME, ver: VER, src: src.toLowerCase(), med: med, camp: q.get("utm_campaign") || "", ref: host, land: location.pathname + location.search, app: app || "browser",
    os: /iPhone|iPad|iPod/.test(ua) || (/Mac/.test(ua) && navigator.maxTouchPoints > 1) ? "iOS" : /Android/.test(ua) ? "Android" : /Windows/.test(ua) ? "Windows" : /Mac/.test(ua) ? "Mac" : "other",
    dev: /Mobi|iPhone|Android/.test(ua) ? "スマホ" : navigator.maxTouchPoints > 1 && !/Windows/.test(ua) ? "タブレット" : "パソコン", lang: navigator.language, scr: innerWidth + "x" + innerHeight, internal: get("aliba_internal") === "1" ? 1 : 0, visit: visit };
  var buf = [], n = 0, act = 0, tick = Date.now(), started = 0, pos = "", taps = 0, lastInput = Date.now(), lastSent = -1, playing = function () { return true; };
  function clock() { var t = Date.now(), d = t - tick; tick = t; if (!document.hidden && d < 5000 && t - lastInput < 180000) act += d; }   // 3分さわらず放置した時間は数えない
  setInterval(function () { clock(); var a = Math.round(act / 1000); if (started && a - lastSent >= 30) flush(); }, 1000);
  ["pointerdown", "keydown"].forEach(function (e) { addEventListener(e, function () { taps++; lastInput = Date.now(); }, true); });
  function flush() {
    clock(); lastSent = Math.round(act / 1000);
    var b = JSON.stringify({ s: S, act: lastSent, started: started, pos: pos || null, taps: taps, ev: buf.splice(0, 60) });
    var ok = false; try { ok = navigator.sendBeacon && navigator.sendBeacon(API, b); } catch (e) {}
    if (!ok) try { fetch(API, { method: "POST", body: b, keepalive: true, headers: { "content-type": "text/plain" } }).catch(function () {}); } catch (e) {}
  }
  var timer = 0;
  window.YOMU = {
    at: function (p) { pos = p; },   // いまいる場所（「3|相談|40」＝第3話の相談の40%）
    src: S.src,
    alive: function () { lastInput = Date.now(); },   // 声が流れている間は、さわらなくても遊んでいる扱い
    ev: function (e, ep, k, v) {
      clock(); if (e === "start") started = 1; if (ep != null) pos = ep + "|" + e;
      buf.push({ n: n++, act: Math.round(act / 1000), e: e, ep: ep, k: k, v: v }); clearTimeout(timer); timer = setTimeout(flush, 1200);
      try { if (window.gtag && /^(start|choice|ending|ep_end|follow)$/.test(e)) gtag("event", "yomu_" + e, { game: GAME, episode: ep, choice: k || "", source_code: S.src }); } catch (x) {}
    }
  };
  document.addEventListener("visibilitychange", function () { if (document.hidden) flush(); else tick = Date.now(); }); addEventListener("pagehide", flush);
  addEventListener("error", function (e) { if (e.message) window.YOMU.ev("error", null, null, String(e.message).slice(0, 150)); });
  window.YOMU.ev("view", null, S.src, S.med);
})();
