/*
 * ゲームのページのストアボタン（App Store / Google Play）用。2026-11-25 作成。
 * 1. 広告など目印つきのリンク（?utm_source=...&utm_campaign=...）で来た人だけ、ストアのリンクに同じ目印を付け足す。
 *    App Store は pt（会社の番号）と ct（目印）、Google Play は referrer に utm を入れる。
 *    これで App Store Connect と Play Console に「どの広告から何件ダウンロードされたか」が出る。
 *    目印はそのタブの中だけ覚えておく（同じサイトの別ページへ移っても付く）。
 * 2. ストアのボタンが押されたら、Google アナリティクスに store_click を送る（目印が無い人も数える）。
 */
(function () {
  var PT = '129217018';
  var KEY = 'aliba_store_utm';
  var SAFE = /^[A-Za-z0-9_.\-]{1,40}$/;

  function readUtm() {
    var utm = null;
    try {
      var q = new URLSearchParams(location.search);
      var src = q.get('utm_source'), med = q.get('utm_medium'), camp = q.get('utm_campaign');
      if (src && camp && SAFE.test(src) && SAFE.test(camp) && (!med || SAFE.test(med))) {
        utm = { source: src, medium: med || '', campaign: camp };
        sessionStorage.setItem(KEY, JSON.stringify(utm));
      } else {
        var saved = JSON.parse(sessionStorage.getItem(KEY) || 'null');
        if (saved && SAFE.test(saved.source || '') && SAFE.test(saved.campaign || '')) utm = saved;
      }
    } catch (e) {}
    return utm;
  }

  function storeOf(u) {
    if (/(^|\.)apps\.apple\.com$/i.test(u.hostname)) return 'ios';
    if (/^play\.google\.com$/i.test(u.hostname)) return 'android';
    return '';
  }

  function gameOf(u) {
    var m = location.pathname.match(/^\/games\/([a-z0-9_-]+)\//i);
    if (m) return m[1].toLowerCase();
    var id = u.searchParams.get('id') || (u.pathname.match(/id(\d+)/) || [])[1] || '';
    return id.slice(0, 40);
  }

  function tag(utm) {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], u;
      try { u = new URL(a.href); } catch (e) { continue; }
      var store = storeOf(u);
      if (!store) continue;
      if (store === 'ios') {
        u.searchParams.set('pt', PT);
        u.searchParams.set('ct', utm.campaign);
        u.searchParams.set('mt', '8');
      } else {
        var ref = 'utm_source=' + utm.source + (utm.medium ? '&utm_medium=' + utm.medium : '') + '&utm_campaign=' + utm.campaign;
        u.searchParams.set('referrer', ref);
      }
      a.href = u.toString();
    }
  }

  var utm = readUtm();

  function onClick(e) {
    if (e.type === 'auxclick' && e.button !== 1) return;
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || typeof gtag !== 'function') return;
    var u;
    try { u = new URL(a.href, location.href); } catch (x) { return; }
    var store = storeOf(u);
    if (!store) return;
    gtag('event', 'store_click', {
      store: store,
      game: gameOf(u),
      ad_campaign: utm ? utm.campaign : '(none)',
      page_path: location.pathname,
      transport_type: 'beacon'
    });
  }

  function start() {
    if (utm) tag(utm);
    document.addEventListener('click', onClick, true);
    document.addEventListener('auxclick', onClick, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
