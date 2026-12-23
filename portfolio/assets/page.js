/* 制作見本のページの動き */
(function () {
  'use strict';
  var $ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, play = function (v) { var p = v.play(); if (p) p.catch(function () {}); };

  /* 動く絵: 見えたら1回だけ動いて、最後の場面で止まる */
  var seen = new Map();
  function sync(v) {
    if (calm) return;
    if (seen.get(v) && !v.closest('[data-off]')) { if (!v.src) v.src = v.dataset.src; if (!v.ended) play(v); } else if (v.src) v.pause();
  }
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { seen.set(e.target, e.intersectionRatio >= .35); sync(e.target); }); }, { threshold: [0, .35] });
  $('video[data-src]').forEach(function (v) { v.muted = true; v.addEventListener('playing', function () { v.classList.add('on'); }); io.observe(v); });

  /* 入口の切り替え */
  var stage = $('.stage')[0], stop = function () {};
  if (stage) {
    var trk = $('.trk', stage)[0], sl = $('li', trk), dots = $('.dots button', stage), caps = $('.cap > div', stage), ar = $('.ar', stage), n = sl.length, now = 0, aim = -1, timer = 0, auto = !calm;
    var mark = function (k) {
      if (k === now) return; now = k; $('.num b', stage)[0].textContent = k + 1;
      sl.forEach(function (e, j) {
        var on = j === k, v = $('video', e)[0]; e.toggleAttribute('data-off', !on); caps[j].hidden = !on; if (on) dots[j].setAttribute('aria-current', 'true'); else dots[j].removeAttribute('aria-current');
        if (on && v.ended) v.currentTime = 0; sync(v);
      });
    };
    var go = function (k) { k = (k + n) % n; aim = k; mark(k); trk.scrollTo({ left: k * trk.clientWidth, behavior: calm ? 'instant' : 'smooth' }); };
    stop = function () { auto = false; clearTimeout(timer); };
    // 自動で送るのは1周だけ。触ったら、すぐやめる
    var arm = function () { timer = setTimeout(function () { if (!auto) return; if (!document.hidden && scrollY < trk.offsetHeight) { go(now + 1); if (!now) return stop(); } arm(); }, 5600); };
    ar[0].addEventListener('click', function () { stop(); go(now - 1); }); ar[1].addEventListener('click', function () { stop(); go(now + 1); });
    dots.forEach(function (d, j) { d.addEventListener('click', function () { stop(); go(j); }); });
    trk.addEventListener('pointerdown', function () { stop(); aim = -1; }); trk.addEventListener('wheel', function (e) { if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) { stop(); aim = -1; } }, { passive: true });
    stage.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) stop(); });
    stage.addEventListener('keydown', function (e) { var d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); stop(); go(now + d); } });
    trk.addEventListener('scroll', function () { var x = trk.scrollLeft / trk.clientWidth; if (aim >= 0) { if (Math.abs(x - aim) < .01) aim = -1; return; } mark(Math.max(0, Math.min(n - 1, Math.round(x)))); }, { passive: true });
    addEventListener('resize', function () { trk.scrollTo({ left: now * trk.clientWidth, behavior: 'instant' }); });
    if (auto) arm();
  }

  /* 動画のページの切り替え2つ。#名前 で開いたら、その動画のある方を出す */
  var tabs = $('[role=tab]');
  if (tabs.length) {
    // キーボード操作で、固定メニューの下に隠れたリンクを画面に戻す。
    var menu = document.querySelector('.kinds');
    document.querySelector('main').addEventListener('focusin', function (e) {
      if (!e.target.matches(':focus-visible')) return;
      var gap = e.target.getBoundingClientRect().top - menu.getBoundingClientRect().bottom;
      if (gap < 8) window.scrollBy({top:gap - 12,behavior:'instant'});
    });
    var pick = function (t) { tabs.forEach(function (b) { var on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; document.getElementById(b.getAttribute('aria-controls')).hidden = !on; }); };
    // 下の方で切り替えたら、もう片方の動画の先頭から見せる
    var turn = function (b) { pick(b); var e = document.getElementById(b.getAttribute('aria-controls')); if (e.getBoundingClientRect().top < b.getBoundingClientRect().bottom) e.scrollIntoView({ block: 'start', behavior: 'instant' }); };
    tabs.forEach(function (b, i) { b.addEventListener('click', function () { turn(b); }); b.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); var t = tabs[(i + 1) % tabs.length]; turn(t); t.focus({ preventScroll: true }); } }); });
    var jump = function () { var e = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))), p = e && e.closest('[role=tabpanel]'); pick(p ? document.getElementById(p.getAttribute('aria-labelledby')) : tabs[0]); if (p) e.scrollIntoView({ block: 'start', behavior: 'instant' }); };
    jump(); addEventListener('hashchange', jump);
  }

  /* 大きく見る画面。動画は押したらすぐ音つきで始まる。閉じる・Esc・外を押す・戻る操作で閉じる */
  var box = document.createElement('dialog'); box.className = 'vw';
  box.innerHTML = '<div class="vw-b"><p></p><button type="button" class="z">拡大する</button><button type="button" class="x">閉じる ×</button></div><div class="vw-s"></div>'; document.body.appendChild(box);
  var area = $('.vw-s', box)[0], zb = $('.z', box)[0], from, el;
  var shut = function () { if (box.open) { if (history.state && history.state.vw) history.back(); else hide(); } };
  var hide = function () { if (el && el.pause) { el.pause(); el.removeAttribute('src'); el.load(); } area.textContent = ''; area.classList.remove('big'); el = null; box.close(); if (from) from.focus({ preventScroll: true }); };
  var zoom = function (on, fx, fy) { area.classList.toggle('big', on); zb.textContent = on ? '全体を見る' : '拡大する'; if (on) { area.scrollLeft = area.scrollWidth * fx - area.clientWidth / 2; area.scrollTop = area.scrollHeight * fy - area.clientHeight / 2; } };
  $('[data-v],[data-i]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); stop(); from = a; var d = a.dataset, vid = 'v' in d;
      el = document.createElement(vid ? 'video' : 'img'); $('p', box)[0].textContent = d.t; box.setAttribute('aria-label', d.t); zb.hidden = vid; zoom(false);
      if (vid) { el.controls = true; el.playsInline = true; el.style.setProperty('--r', d.r); el.poster = $('img', a)[0].currentSrc; }
      else { el.alt = $('img', a)[0].alt; el.draggable = false; el.style.setProperty('--r', d.w / d.h); el.style.setProperty('--z', Math.round(d.w * (innerWidth < 700 ? .6 : 1)) + 'px'); }
      el.src = a.href; area.appendChild(el); box.showModal(); history.pushState({ vw: 1 }, ''); if (vid) play(el); $('.x', box)[0].focus({ preventScroll: true });
    });
  });
  $('.x', box)[0].addEventListener('click', shut); zb.addEventListener('click', function () { zoom(!area.classList.contains('big'), .5, 0); });
  box.addEventListener('cancel', function (e) { e.preventDefault(); shut(); });
  addEventListener('popstate', function () { if (box.open) hide(); });
  // 拡大した絵は、つかんで動かせる。動かさずに離したら、押したと見なす
  var grab = null;
  area.addEventListener('pointerdown', function (e) { grab = { x: e.clientX, y: e.clientY, l: area.scrollLeft, t: area.scrollTop, m: false }; });
  area.addEventListener('pointermove', function (e) { if (!grab || !e.buttons || e.pointerType !== 'mouse') return; var x = e.clientX - grab.x, y = e.clientY - grab.y; if (Math.abs(x) + Math.abs(y) > 5) grab.m = true; if (area.classList.contains('big')) { area.scrollLeft = grab.l - x; area.scrollTop = grab.t - y; } });
  box.addEventListener('click', function (e) {
    var moved = grab && grab.m; grab = null; if (moved) return;
    if (e.target === area || e.target.classList.contains('vw-b')) return shut();
    if (e.target === el && el.tagName === 'IMG') { var r = el.getBoundingClientRect(); zoom(!area.classList.contains('big'), (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); }
  });
})();
