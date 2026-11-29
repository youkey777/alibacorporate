// しごとの下の階層・トップのしごと欄: 画面に入った部分を静かに出す（動きを減らす設定の端末ではそのまま見せる）
(function () {
  if (!('IntersectionObserver' in window)) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var els = document.querySelectorAll('.rv');
  if (!els.length) return;
  var vh = window.innerHeight;
  els.forEach(function (el) { if (el.getBoundingClientRect().top < vh * 0.92) el.classList.add('is-in'); });
  document.documentElement.classList.add('rv-on');
  var io = new IntersectionObserver(function (ents) {
    ents.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(function (el) { if (!el.classList.contains('is-in')) io.observe(el); });
})();
