/* 図の動き・その場で再生する動画・消える作業の線 */
(function () {
  'use strict';
  var $ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

  /* 図: data-k（元の字）から data-t（行き先）へ字を飛ばす。data-d・data-in は始まる時刻（ミリ秒） */
  function play(sc) {
    var id = sc._id = (sc._id || 0) + 1, last = 0;
    $('.fly', sc).forEach(function (f) { f.remove(); });
    $('.on,.got', sc).forEach(function (e) { e.classList.remove('on', 'got'); });
    sc.classList.add('arm'); sc._busy = true;
    var at = function (ms, fn) { last = Math.max(last, ms); setTimeout(function () { if (sc._id === id) fn(); }, ms); };
    $('[data-in]', sc).forEach(function (e) { at(+e.dataset.in, function () { e.classList.add('on'); }); });
    $('[data-t]', sc).forEach(function (t) {
      at(+t.dataset.d, function () {
        var k = $('[data-k="' + t.dataset.t + '"]', sc).filter(function (e) { return e.offsetWidth; })[0];
        if (!k || !t.offsetWidth) { t.classList.add('on'); return; }
        k.classList.add('got');
        var o = sc.getBoundingClientRect(), a = k.getBoundingClientRect(), b = t.getBoundingClientRect(), f = document.createElement('span');
        f.className = 'fly'; f.setAttribute('aria-hidden', 'true'); f.textContent = t.textContent; f.style.fontSize = getComputedStyle(t).fontSize; f.style.lineHeight = b.height + 'px'; sc.appendChild(f);
        var s = Math.max(.45, Math.min(1.5, a.height / b.height)), x0 = a.left - o.left, y0 = a.top - o.top, x1 = b.left - o.left, y1 = b.top - o.top;
        f.animate([
          { transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(' + s + ')', opacity: .2 },
          { opacity: 1, offset: .18 },
          { transform: 'translate(' + (x0 + x1) / 2 + 'px,' + (Math.min(y0, y1) + Math.abs(y1 - y0) * .35 - o.height * .03) + 'px) scale(' + (s + 1.12) / 2 + ')', offset: .5 },
          { transform: 'translate(' + x1 + 'px,' + y1 + 'px) scale(1)', opacity: 1 }
        ], { duration: 720, easing: 'cubic-bezier(.45,.05,.2,1)', fill: 'both' }).onfinish = function () { t.classList.add('on'); f.remove(); };
      });
    });
    setTimeout(function () { if (sc._id === id) sc._busy = false; }, last + 800);
  }
  if (!calm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { io.unobserve(e.target); play(e.target); } }); }, { threshold: .4 });
    $('.sc').forEach(function (s) { s.classList.add('arm'); io.observe(s); });
    $('a .sc').forEach(function (s) { s.closest('a').addEventListener('mouseenter', function () { if (!s._busy) play(s); }); });
    $('[data-again]').forEach(function (b) { b.hidden = false; b.addEventListener('click', function () { play($('.sc')[0]); }); });
    /* 消える作業: 画面の中ほどまで来た行から、線を引く */
    var cut = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { cut.unobserve(e.target); e.target.classList.add('cut'); } }); }, { rootMargin: '0px 0px -34% 0px' });
    $('.do li').forEach(function (l) { l.closest('.do').classList.add('wait'); cut.observe(l); });
  }

  /* 動画: 押したその場で始まる。一度に1本だけ */
  var I = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; };
  var ic = { stop: I('<path d="M8 5v14M16 5v14"/>'), go: I('<path d="M7 5l12 7-12 7z" fill="currentColor"/>'), full: I('<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>'), x: I('<path d="M6 6l12 12M18 6L6 18"/>') };
  var played = new Map();
  var now = null, fmt = function (s) { s = Math.floor(s || 0); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); };
  // Expanding a poster never starts playback or downloads the film.
  function feature(row, on) {
    row.classList.toggle('featured', on);
    row.querySelector('.size-choice').setAttribute('aria-pressed', String(on));
  }
  function selectRow(row) {
    $('.svs li.featured').forEach(function (other) {
      if (other !== row) feature(other, false);
    });
    feature(row, true);
  }
  function open(pl, trigger) {
    if (now) now(false);
    var a = $('.pl-p', pl)[0], t = a.dataset.name, v = document.createElement('video'), c = document.createElement('div'), e = document.createElement('p');
    var active = true, objectUrl, abort = new AbortController();
    v.muted = true; v.poster = a.querySelector('img')?.src || ''; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'auto'; v.setAttribute('aria-label', t + 'の動画');
    c.className = 'pl-c'; e.className = 'pl-e'; e.textContent = '動画を読み込めませんでした'; e.setAttribute('role', 'status');
    c.innerHTML = '<button type="button" data-a="p"></button><input type="range" min="0" max="1000" value="0" aria-label="再生する位置"><output>0:00</output><button type="button" data-a="f" aria-label="全画面で見る">' + ic.full + '</button><button type="button" data-a="x" aria-label="動画を閉じる">' + ic.x + '閉じる</button>';
    var cueMap = {"meishi": [[0.0, "名刺の写真を名簿に"], [2.88, "名刺６枚を、１枚の写真から読み取ります"], [5.52, "氏名や会社名が、名簿に入っていきます"], [11.8, "黄色い印を押して、原本と見比べます"], [23.6, "名簿をExcelに保存し、内容を確認します"]], "stock": [[0.0, "売上と在庫から発注書を"], [2.88, "売上表と在庫表を、一緒に読み込みます"], [5.2, "入荷予定を引いて、足りない４品を抽出"], [8.76, "発注数を直すと、合計も変わります"], [13.12, "仕入先２社の発注書を、１つのExcelに"]], "invoice": [[0.0, "請求書を注文と照合"], [2.88, "見本の請求書８通と注文表を読み込みます"], [6.16, "注文と照合します（読み込み時間を短縮）"], [12.08, "単価の違いで、税抜２万円の差が出ました"], [17.28, "重複を除き、注文との差額を台帳に保存"]], "orders": [[0.0, "注文メールから納品書を"], [2.88, "届いた注文メールを、まとめて取り込みます"], [5.36, "お客さまごとに、品名と数量を台帳へ"], [15.0, "同じ注文から、納品書ができます"], [20.88, "請求書の内容を見て、受注台帳を保存します"]], "weekly": [[0.0, "売上表をまとめて週報に"], [2.88, "３店舗の売上表をまとめて読み込みます"], [5.04, "週の売上と、先週からの増減がひと目で"], [8.68, "商品別と店舗別に、売上を集計"], [12.76, "店舗別の売上と明細を、週報にまとめて保存"]], "inbox": [[0.0, "問い合わせを担当別に"], [2.88, "問い合わせを７通まとめて読み込みます"], [6.76, "用件を読み、担当者ごとに仕分けます"], [12.8, "急ぎの２件が、台帳のいちばん上に"], [17.36, "担当への連絡と返信の下書きも、台帳に保存"]]}; // 字幕一覧
    var cues = cueMap[a.href.split('/').pop().split('.')[0]] || [];
    var subtitle = document.createElement('div');
    subtitle.className = 'pl-subtitle';
    function updateCue(){
      var row = cues.filter(function(r){return r[0] <= v.currentTime;}).pop();
      if (row && subtitle.textContent !== row[1]) subtitle.textContent = row[1];
    }
    updateCue();
    // Draw the mobile caption with the presented frame. timeupdate can lag by a quarter second.
    if (v.requestVideoFrameCallback) {
      var onFrame = function () {
        if (!active) return;
        updateCue();
        v.requestVideoFrameCallback(onFrame);
      };
      v.requestVideoFrameCallback(onFrame);
    } else {
      v.addEventListener('timeupdate',updateCue);
    }
    v.addEventListener('seeked',updateCue);
    pl.append(v, e, subtitle, c); pl.classList.add('on'); var li = pl.closest('.svs li'); if (li) { selectRow(li); li.classList.add('playing'); }
    var b = {}; $('button', c).forEach(function (x) { b[x.dataset.a] = x; }); var bar = $('input', c)[0], out = $('output', c)[0], drag = false;
    var draw = function () { b.p.innerHTML = (v.paused ? ic.go + '再生' : ic.stop + '停止'); b.p.setAttribute('aria-label', v.paused ? '再生する' : '停止する'); };
    var tog = function () { if (v.paused) { var p = v.play(); if (p) p.catch(function () { draw(); }); } else v.pause(); };
    ['play', 'pause', 'ended'].forEach(function (n) { v.addEventListener(n, draw); });
    v.addEventListener('timeupdate', function () { if (!drag && v.duration) bar.value = v.currentTime / v.duration * 1000; out.textContent = fmt(v.currentTime); });
    v.addEventListener('error', function () { if (!active) return; played.delete(a.href); pl.classList.add('bad'); b.p.disabled = b.f.disabled = bar.disabled = true; });
    v.addEventListener('click', tog); b.p.addEventListener('click', tog);
    bar.addEventListener('input', function () { drag = true; if (v.duration) v.currentTime = bar.value / 1000 * v.duration; }); bar.addEventListener('change', function () { drag = false; });
    b.f.addEventListener('click', function () {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (pl.requestFullscreen) pl.requestFullscreen(); else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
    });
    var shut = function (back) {
      if (document.fullscreenElement === pl) document.exitFullscreen();
      active = false; abort.abort();
      if (objectUrl) URL.revokeObjectURL(objectUrl);
      v.pause(); v.removeAttribute('src'); v.load(); v.remove(); e.remove(); subtitle.remove(); c.remove(); pl.classList.remove('on', 'bad'); if (li) { li.classList.remove('playing'); feature(li, false); } document.removeEventListener('keydown', key); now = null; if (back) (trigger || a).focus({ preventScroll: true });
    };
    var key = function (ev) { if (ev.key === 'Escape' && !document.fullscreenElement) shut(true); };
    document.addEventListener('keydown', key); b.x.addEventListener('click', function () { shut(true); }); now = shut;
    draw(); b.p.disabled = bar.disabled = true; b.p.textContent = '読込中';
    // 分割読み込みに対応しない配信先でも、再生位置を選べるようにする
    function start(url) {
      if (!active) return;
      v.src = url; b.p.disabled = bar.disabled = false; draw(); tog();
    }
    // Only keep films the visitor has already played, until this page closes.
    var film = played.has(a.href) ? Promise.resolve(played.get(a.href)) : fetch(a.href,{signal:abort.signal}).then(function(r){
      if(!r.ok) throw Error('video');
      return r.blob();
    });
    film.then(function(blob){
      if (!active) return;
      played.set(a.href, blob);
      start(objectUrl=URL.createObjectURL(blob.slice(0,blob.size,'video/mp4')));
    }).catch(function(){if(active)start(a.href);});
    /* 列の広がりが終わってから、上の帯や画面の下に隠れていれば、見える所まで寄せる */
    setTimeout(function () { if (pl.contains(v) && !document.fullscreenElement) pl.scrollIntoView({ block: window.innerWidth<800?'center':'nearest', behavior: calm ? 'instant' : 'smooth' }); }, 660);
  }
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !now) {
      $('.svs li.featured').forEach(function (row) { feature(row, false); });
    }
  });
  // The menu and poster all play the same film on this page.
  $('.svs li').forEach(function (row) {
    var pl = row.querySelector('.pl');
    var choice = row.querySelector('.size-choice');
    function swap() {
      if (row.classList.contains('featured')) {
        if (now) now(false);
        feature(row, false);
        return;
      }
      if (now) now(false);
      selectRow(row);
      var box = pl.getBoundingClientRect();
      if (window.innerWidth < 800 || box.top < 140 || box.top + box.width * .84 > innerHeight) {
        pl.scrollIntoView({block:'center', behavior:calm ? 'instant' : 'smooth'});
      }
    }
    choice.addEventListener('click', swap);
    row.querySelector('.sc').addEventListener('click', swap);
    var links = [pl.querySelector('.pl-p'),
                 document.querySelector('.tool-links a[href="#' + row.id + '"]')];
    links.forEach(function (link) {
      if (!link) return;
      link.setAttribute('aria-label', links[0].dataset.name + 'の動画を再生');
      link.addEventListener('click', function (ev) {
        if (ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
        ev.preventDefault();
        var current = pl.querySelector('video');
        if (!current || pl.classList.contains('bad')) open(pl, link);
        else if (current.paused && current.currentSrc) current.play().catch(function () {});
        pl.scrollIntoView({block:'center', behavior:'instant'});
      });
    });
  });
})();
