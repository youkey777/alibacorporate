(() => {
  // src/rig.js
  var STEP = 1 / 240;
  var Load = class {
    /**
     * stretch: 荷の重さで線が伸びる量(px)   hz: 上下の揺れの速さ
     * sink:    荷の重さで床が沈む量(px)
     */
    constructor({ stretch, hz, sink }) {
      this.stretch = stretch;
      this.sink = sink;
      this.g = Math.pow(2 * Math.PI * hz, 2) * stretch;
      this.wireC = 2 * 0.085 * 2 * Math.PI * hz;
      this.floorHz = Math.sqrt(this.g / sink);
      this.floorC = 2 * 0.62 * this.floorHz;
      this.x = 0;
      this.v = 0;
      this.tension = 1;
      this.floor = 0;
      this.pluck = 0;
    }
    /** 線の先が L にあるとき、荷を dt 秒進める */
    step(L2) {
      const tw = Math.max(0, (this.x - L2) / this.stretch);
      const pen = Math.max(0, this.x);
      const fl = pen / this.sink;
      let a = this.g * (1 - tw - fl);
      if (tw > 0) a -= this.wireC * this.v;
      if (pen > 0) a -= this.floorC * this.v;
      this.v += a * STEP;
      this.x += this.v * STEP;
      this.pluck += Math.abs(tw - this.tension) * 2.2;
      this.pluck *= 0.992;
      this.tension = tw;
      this.floor = fl;
    }
    /** 吊られて静止した状態から始める */
    hang(x) {
      this.x = x;
      this.v = 0;
      this.tension = 1;
      this.floor = 0;
    }
    /** 置かれて静止した状態にする */
    rest() {
      this.x = this.sink;
      this.v = 0;
      this.tension = 0;
      this.floor = 1;
    }
    /** 線の先が L のとき、荷が落ち着く場所 */
    settled(L2) {
      return L2 + this.stretch;
    }
  };
  function beamShape(u, a) {
    const b = 1 - a;
    const s = (x, bb) => bb * x * (1 - bb * bb - x * x);
    const val = u <= a ? s(u, b) : s(1 - u, a);
    return val / 0.0625;
  }
  function floorShape(x, x0, x1, reach) {
    const d = x < x0 ? x0 - x : x > x1 ? x - x1 : 0;
    if (d === 0) return 1;
    const b = d / reach;
    return Math.exp(-b) * (Math.cos(b) + Math.sin(b));
  }
  var ease = (t) => t < 0 ? 0 : t > 1 ? 1 : t * t * t * (t * (6 * t - 15) + 10);

  // src/glyph.js
  var f = (n) => n.toFixed(1);
  var slab = (p) => "M" + p.map((q) => f(q[0]) + " " + f(q[1])).join("L") + "Z";
  var rect = (x, y, w, h) => slab([[x, y], [x + w, y], [x + w, y + h], [x, y + h]]);
  function omo(W, H, open) {
    const gap = Math.max(5, H * 0.034);
    const unit = (H - gap * 6) / 100;
    const t = [13.5, 14.5, 13, 11.5, 13, 13.5, 21].map((v) => v * unit);
    const inset = [0.1, 5e-3, 0.085, 0.085, 0.085, 0.05, 0];
    const last = 6;
    const stem = W * 0.165;
    let y = H;
    let d = "";
    const ys = [];
    for (let n = last; n >= 0; n--) {
      y -= t[n];
      ys[n] = y;
      y -= gap + open;
    }
    const x0 = W * inset[0];
    d += slab([
      [x0 - W * 0.02, ys[0] + t[0] * 0.42],
      [W * 0.885, ys[0]],
      [W * 0.915, ys[0] + t[0] * 0.86],
      [x0, ys[0] + t[0]]
    ]);
    for (let n = 1; n <= last; n++) {
      const a = W * inset[n];
      d += rect(a, ys[n], W - a * 2, t[n]);
    }
    d += rect((W - stem) / 2, ys[0] + t[0] * 0.5, stem, H - ys[0] - t[0] * 0.5);
    const side = W * 0.13;
    const s0 = W * inset[2];
    d += rect(s0, ys[2], side, ys[4] + t[4] - ys[2]);
    d += rect(W - s0 - side, ys[2], side, ys[4] + t[4] - ys[2]);
    return { d, top: ys[0] };
  }
  function i(W, H) {
    const p = (a, b) => f(a / 100 * W) + " " + f(b / 100 * H);
    const left = "M" + p(0, 2) + "L" + p(37, 0) + "C" + [p(36.5, 24), p(38, 44), p(44.5, 59)].join(" ") + "L" + p(52.5, 46) + "L" + p(66, 58) + "C" + [p(61.5, 82), p(54, 100), p(41, 100)].join(" ") + "L" + p(31, 100) + "C" + [p(9, 100), p(-1.5, 52), p(0, 2)].join(" ") + "Z";
    const right = "M" + p(56, 9) + "L" + p(88, 3) + "C" + [p(97, 30), p(100, 62), p(100, 100)].join(" ") + "L" + p(71, 100) + "C" + [p(73, 64), p(68, 34), p(56, 9)].join(" ") + "Z";
    return { d: left + right };
  }
  function maru(D) {
    const r = D / 2;
    const ring = (R) => `M${f(r - R)} ${f(r)}A${f(R)} ${f(R)} 0 1 0 ${f(r + R)} ${f(r)}A${f(R)} ${f(R)} 0 1 0 ${f(r - R)} ${f(r)}Z`;
    return { d: ring(r) + ring(D * 0.245) };
  }

  // src/words.js
  var GLYPHS = {
    "職": {
      "w": 973,
      "h": 776,
      "lug": [
        0.2,
        0.8
      ],
      "top": [
        0.02,
        0.02
      ],
      "d": "M973 566Q973 618 967 662Q959 727 942 750Q924 773 889 773Q858 773 824 752Q790 730 758 681Q738 709 716 731Q695 753 665 774L647 749H486V759H346V377H654V579Q670 568 698 544Q672 460 658 359H332V776H184V746L23 775Q17 678 0 598L34 595V168H13V24H343V168H332V229H368L365 180H353V33H417V3H568V33H626V180H604L600 229H646Q642 169 642 83Q642 29 643 0H801Q800 17 800 49Q842 27 868 7Q887 31 908 66Q930 102 950 135L971 171Q934 182 891 209H957V359H889L905 379L895 407Q928 437 970 452Q973 527 973 566ZM800 209H840L799 142Q799 188 800 209ZM200 218V168H173V218ZM504 180H474L477 229H501ZM200 348H173V399H200ZM812 359Q811 351 819 403Q829 387 843 359ZM880 534Q880 524 876 462Q865 494 857 513Q870 545 878 548Q880 548 880 534ZM522 513V475H486V513ZM200 528H173V583L200 581ZM486 595V635H522V595Z"
    },
    "種": {
      "w": 960,
      "h": 761,
      "lug": [
        0.22,
        0.8
      ],
      "top": [
        0.02,
        0.02
      ],
      "d": "M731 625H960V754H326V625H546V608H341V535H546V518H358V276H546V259H341V393H273Q289 405 330 440Q348 455 347 454Q334 507 325 561Q316 615 305 695Q287 649 267 606V761H90V591Q64 678 27 728Q19 591 0 466Q45 444 80 393H8V224H90V203H29Q27 145 22 102Q18 59 6 21Q98 22 174 17Q250 12 335 0Q333 21 333 66Q333 118 336 171H546V153L352 154L344 19L444 18Q611 17 722 14Q833 12 945 4L947 149Q873 149 731 151V171H952V259H731V276H929V518H731V535H944V608H731ZM267 197V224H314V194ZM555 352H507V369H555ZM722 369H770V352H722ZM555 422H507V439H555ZM722 422V439H770V422Z"
    },
    "給": {
      "w": 996,
      "h": 786,
      "lug": [
        0.22,
        0.74
      ],
      "top": [
        0.02,
        0.02
      ],
      "d": "M948 420H488V329L464 338Q459 230 445 123Q403 176 380 207L424 201Q445 293 455 345Q465 397 471 446H968V784H796V774H638V784H468V460L348 475L346 453L327 456V786H148V476Q83 483 15 488Q15 398 7 341L78 339L111 305Q85 278 54 250Q22 223 0 207L67 70Q72 74 78 80Q85 85 93 91Q121 51 145 0L302 36Q230 135 193 180L207 194Q275 107 335 12L496 58L456 109Q536 105 590 68Q598 62 602 50Q606 37 606 9H820Q819 16 816 32Q814 49 810 63Q850 85 893 96Q936 106 996 110Q982 203 976 338L948 330ZM788 257Q752 233 714 201Q669 236 635 257ZM319 284 278 334Q314 332 328 332ZM448 485Q448 565 452 621Q455 677 466 743L407 749L351 755Q345 600 345 490ZM91 497 132 496Q132 585 130 638Q127 690 114 761Q108 760 77 756Q46 753 3 753Q19 687 24 634Q28 581 28 499Q47 499 91 497ZM796 625V588H638V625Z"
    },
    "与": {
      "w": 967,
      "h": 767,
      "lug": [
        0.2,
        0.8
      ],
      "top": [
        0.1,
        0.1
      ],
      "d": "M967 379V542H884Q861 619 818 665Q775 711 707 730Q634 750 517 758Q400 767 159 767Q149 711 137 675Q125 639 94 568Q189 575 301 575Q392 575 470 570Q547 566 582 560Q611 555 624 542H0V379H233L27 352Q66 185 75 0H305L302 40H940V193H288L285 214H919Q919 304 913 379ZM667 352H263L257 379H664Z"
    },
    "見": {
      "w": 983,
      "h": 758,
      "lug": [
        0.2,
        0.8
      ],
      "top": [
        0.02,
        0.02
      ],
      "d": "M983 578Q983 627 980 652Q977 677 966 696Q954 718 934 728Q913 738 893 741Q873 744 833 746Q785 748 752 748L665 747Q656 746 637 746Q575 744 548 725Q522 706 522 662V511H396L486 542Q418 619 346 672Q274 724 191 758Q145 717 103 686Q61 654 0 618Q139 576 229 512H95V0H952V512H736V573Q736 578 758 578Q777 578 777 567Q777 554 771 524Q831 533 948 537L983 539ZM725 148V127H322V148ZM322 242V263H725V242ZM725 382V361H322V382Z"
    },
    "学": {
      "w": 962,
      "h": 780,
      "lug": [
        0.2,
        0.8
      ],
      "top": [
        0.05,
        0.05
      ],
      "d": "M962 419V587H724Q748 612 748 639Q748 679 711 711Q674 743 603 762Q532 780 434 780Q391 780 334 776Q277 771 177 760Q177 706 169 666Q161 626 144 587H0V419H505Q528 411 551 397H146V367H27V96H119L101 36L309 20L329 96H381L361 16L569 0L591 96H631L651 20L859 36L841 96H935V367H817L821 385L781 393Q751 402 697 419ZM226 257H736V239H226ZM181 587Q316 612 404 612Q491 612 504 587Z"
    },
    "千": {
      "w": 936,
      "h": 764,
      "lug": [
        0.3,
        0.8
      ],
      "top": [
        0.16,
        0.03
      ],
      "d": "M936 293V500H590V764H346V500H0V293H346V221Q249 222 58 222Q58 158 52 112Q47 66 25 18Q131 21 234 21Q517 21 902 0Q895 37 893 85Q891 133 891 210Q695 216 590 218V293Z"
    },
    "貫": {
      "w": 1014,
      "h": 772,
      "lug": [
        0.2,
        0.8
      ],
      "top": [
        0.02,
        0.02
      ],
      "d": "M925 264H85L91 202H47V72H103L110 0H949L942 72H983L984 202H931ZM421 104 422 90H313L312 104ZM609 104H727L728 90H610ZM417 170H304L303 184H416ZM604 170 603 184H718L719 170ZM705 621Q873 638 1014 657Q951 711 892 772Q686 725 511 692Q300 745 131 769Q76 710 0 647Q179 645 336 621H80V281H940V621ZM713 377V360H307V377ZM307 459H713V442H307ZM713 522H307V539H713ZM429 621 510 673Q557 641 595 621Z"
    },
    "ご": {
      "w": 882,
      "h": 718,
      "lug": [
        0.45
      ],
      "top": [
        0.04
      ],
      "d": "M740 245Q611 232 481 232Q271 232 41 272Q48 194 48 113L47 33Q283 0 497 0Q691 0 864 26Q866 137 870 259L767 247Q809 315 830 384L736 408Q714 336 670 263ZM641 270Q684 339 708 415L615 438Q593 366 549 294ZM882 439Q850 521 842 575Q834 629 834 701Q647 718 450 718Q226 718 113 650Q0 581 0 441Q0 416 3 391Q119 380 245 354Q243 363 243 379Q243 437 296 458Q349 480 450 480Q541 480 640 471Q739 462 882 439Z"
    },
    "安": {
      "w": 1007,
      "h": 780,
      "lug": [
        0.5
      ],
      "top": [
        0
      ],
      "d": "M907 745 891 776Q747 722 620 678Q534 716 414 740Q293 765 125 780Q87 674 0 585Q85 589 180 589Q268 589 322 584Q199 550 117 535Q156 487 210 414H57V285H34V35H391V0H620V35H977V285H955V414H757L854 433Q814 508 796 535Q912 559 1007 581Q980 613 958 652Q935 690 907 745ZM260 259H314Q331 233 351 194H260ZM752 259V194H450L591 222L570 259ZM465 414 430 460 560 487Q584 455 597 414Z"
    },
    "全": {
      "w": 981,
      "h": 766,
      "lug": [
        0.5
      ],
      "top": [
        0
      ],
      "d": "M902 390H601V416H888V566H601V589H945V766H31V589H375V566H88V416H375V390H74V314Q58 316 22 318Q21 273 14 211Q8 149 0 107L31 108Q90 108 158 100Q225 92 276 75Q322 60 342 44Q362 28 366 0H613Q605 27 594 49Q772 111 981 107Q972 151 964 211Q955 271 951 318Q916 314 902 311ZM346 237H626Q536 201 473 164Q414 206 346 237Z"
    },
    "に": {
      "w": 946,
      "h": 730,
      "lug": [
        0.55
      ],
      "top": [
        0.04
      ],
      "d": "M353 39Q557 0 756 0Q816 0 891 5Q891 76 893 128Q895 179 903 231Q788 217 692 217Q538 217 365 253ZM35 730Q17 644 8 568Q0 491 0 395Q0 238 25 13H280Q250 263 250 403Q250 495 262 566Q273 638 297 709ZM315 470Q315 433 321 391Q438 381 531 332Q526 375 526 398Q526 437 536 457Q547 477 568 484Q589 491 625 491Q714 491 784 486Q853 480 946 458Q936 495 930 564Q925 634 925 708Q843 719 775 722Q707 726 625 726Q463 726 389 663Q315 600 315 470Z"
    }
  };

  // src/hari.js
  var IMG = {};
  var base = document.currentScript ? document.currentScript.src.replace(/[^/]*$/, "") : "assets/";
  var wait = [];
  for (const k of ["beam", "bolt-w"]) {
    IMG[k] = new Image();
    IMG[k].onload = () => wait.forEach((f4) => f4());
    IMG[k].src = base + k + ".webp";
  }
  var onBeam = (f4) => wait.push(f4);
  function beam(cv) {
    const c = cv.getContext("2d");
    let W = 0;
    let H = 0;
    let D = 1;
    return {
      /** 幅と、梁の高さ。下に影とたわみの余地をとる */
      size(w, h, room2) {
        D = Math.min(2, devicePixelRatio || 1);
        W = w;
        H = h;
        cv.width = Math.round(w * D);
        cv.height = Math.round((h + room2) * D);
        cv.style.width = w + "px";
        cv.style.height = h + room2 + "px";
      },
      /** sag: 横の場所→下がる量  ribs: 縦の補強の場所  top: 上に空けておく量 */
      draw(sag, ribs = []) {
        c.setTransform(D, 0, 0, D, 0, 0);
        c.clearRect(0, 0, W, cv.height);
        const im = IMG.beam;
        const step = W > 2e3 ? 10 : 6;
        for (let x = 0; x < W; x += step) {
          const y = sag(x + step / 2);
          c.fillStyle = "rgba(70,6,2,.42)";
          c.fillRect(x, y + H - 2, step, H * 0.12);
          c.fillStyle = "rgba(70,6,2,.2)";
          c.fillRect(x, y + H - 2, step, H * 0.24);
        }
        const k = im.complete && im.naturalWidth ? im.naturalHeight / H : 0;
        for (let x = 0; x < W; x += step) {
          const y = sag(x + step / 2);
          if (k) {
            const tw = im.naturalWidth;
            const sx = x * k % (tw - step * k - 2);
            c.drawImage(im, sx, 0, step * k, im.naturalHeight, x, y, step + 0.6, H);
          } else {
            c.fillStyle = "#efede7";
            c.fillRect(x, y, step + 0.6, H);
          }
        }
        const t = H * 0.108;
        for (const x of ribs) {
          const y = sag(x);
          const w = Math.max(5, H * 0.07);
          c.fillStyle = "rgba(40,30,24,.28)";
          c.fillRect(x + w / 2, y + t, w * 0.7, H - t * 2.15);
          c.fillStyle = "#fbfaf6";
          c.fillRect(x - w / 2, y + t, w, H - t * 2.15);
          c.fillStyle = "rgba(40,30,24,.35)";
          c.fillRect(x + w / 2 - 1, y + t, 1, H - t * 2.15);
          const b = IMG["bolt-w"];
          const s = H * 0.17;
          if (W > 760 && b.complete && b.naturalWidth) for (const q of [0.3, 0.7]) for (const e of [-1, 1]) c.drawImage(b, x + e * w * 2.3 - s / 2, y + H * q - s / 2, s, s);
        }
      }
    };
  }

  // src/hero.js
  var NS = "http://www.w3.org/2000/svg";
  var el = (n, a, p) => {
    const e = document.createElementNS(NS, n);
    for (const k in a) e.setAttribute(k, a[k]);
    if (p) p.appendChild(e);
    return e;
  };
  var f2 = (n) => n.toFixed(1);
  var plus = (n) => n > 0 ? n : 0;
  var NEAR = -5;
  var MM = 4;
  var SLACK = 34;
  var HAND = 80;
  var REST = 0.2;
  var COVERS = {
    work: ["職", "種"],
    terms: ["給", "与"],
    entry: ["見", "学"],
    company: ["千", "貫"],
    end: ["ご", "安", "全", "に"]
  };
  function hero(root, still2) {
    const svg = root.querySelector(".stage");
    const nav = root.querySelector(".beam");
    const links = [...nav.children];
    const hari = beam(root.querySelector(".hari"));
    const cover = COVERS[root.dataset.cover];
    const box = root.querySelector(".reading");
    const num = box && box.querySelector("b");
    const btns = [...root.querySelectorAll("[data-hoist]")];
    svg.textContent = "";
    const id = "kon-" + (root.dataset.cover || "top");
    const defs = el("defs", {}, svg);
    const pat = el("pattern", { id, width: 800, height: 800, patternUnits: "userSpaceOnUse" }, defs);
    const im = el("image", { width: 800, height: 800 }, pat);
    im.setAttribute("href", svg.dataset.kon);
    const gShade = el("g", { class: "kage" }, svg);
    const gSide = el("g", { class: "atsumi" }, svg);
    const gLoad = el("g", { class: "loads", fill: `url(#${id})` }, svg);
    const gWire = el("g", { class: "wires" }, svg);
    const gLug = el("g", { class: "lugs" }, svg);
    let W, floorY, travel, loads, wide, tall, S, bh, ribs;
    let lv = 1;
    function layout() {
      const r = root.getBoundingClientRect();
      W = r.width;
      const H = r.height;
      wide = W > 760;
      S = Math.max(0.62, Math.min(1.9, W / 1440));
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      floorY = nav.offsetTop;
      bh = nav.offsetHeight;
      hari.size(W, bh, 90 * S);
      ribs = links.slice(1).map((a) => a.offsetLeft);
      const pad = parseFloat(getComputedStyle(root).getPropertyValue("--pad")) || W * 0.03;
      const old = loads;
      [gWire, gLoad, gSide, gShade, gLug].forEach((g) => g.textContent = "");
      travel = wide ? Math.min(118 * S, floorY * 0.17) : Math.min(78, floorY * 0.14);
      tall = !wide || W / floorY < 1.2;
      root.classList.toggle("tall", tall);
      const gh = floorY - travel - (wide ? 26 * S : 20);
      const inner = W - pad * 2;
      const wf = [0.17, 0.83];
      if (cover) loads = coverLoads(pad, inner, gh);
      else if (!tall) {
        const gap = inner * 0.02;
        const wo = inner * 0.472;
        const wi = inner * 0.33;
        const slot = inner - wo - wi - gap * 2;
        const d = Math.min(slot, gh * 0.52);
        loads = [
          { kind: "omo", x: pad, w: wo, h: gh, wires: wf, sim: { stretch: 16 * S, hz: 1.05, sink: 26 * S } },
          { kind: "i", x: pad + wo + gap, w: wi, h: gh, wires: [0.185, 0.73], sim: { stretch: 11 * S, hz: 1.3, sink: 14 * S } },
          { kind: "maru", x: W - pad - d, w: d, h: d, wires: [0.5], sim: { stretch: 5, hz: 2, sink: 5 } }
        ];
      } else {
        const gap = Math.max(8, gh * 0.02);
        const h1 = gh * 0.6;
        const h2 = gh - h1 - gap;
        loads = [{ kind: "stack", x: pad, w: inner, h: gh, h1, h2, gap, wi: inner * 0.63, d: Math.min(inner * 0.33, h2 * 0.94), wires: wf, sim: { stretch: 11, hz: 1.05, sink: 17 } }];
      }
      loads.forEach((o, n) => {
        o.body = new Load(o.sim);
        if (old && old[n]) Object.assign(o.body, { x: old[n].body.x, v: 0, tension: old[n].body.tension, floor: old[n].body.floor });
        else start(o);
        const rule = o.kind === "maru" ? "evenodd" : "nonzero";
        const three = (d, fr) => [gShade, gSide, gLoad].map((g) => el("path", { "fill-rule": fr, d }, g));
        if (o.kind === "omo") o.p = three("", rule);
        else if (o.kind === "i") o.p = three(i(o.w, o.h).d, rule);
        else if (o.kind === "maru") o.p = three(maru(o.w).d, rule);
        else if (o.kind === "ji") o.p = three(GLYPHS[o.c].d, rule);
        else {
          o.p = three("", "nonzero");
          o.p2 = three(i(o.wi, o.h2).d, "nonzero");
          o.p3 = three(maru(o.d).d, "evenodd");
        }
        o.wp = o.wires.map(() => [el("path", {}, gWire), el("path", { class: "yori" }, gWire)]);
        o.lp = o.wires.map(() => el("path", {}, gLug));
      });
    }
    function coverLoads(pad, inner, gh) {
      const two = tall && cover.length > 2;
      const rows = two ? [cover.slice(2), cover.slice(0, 2)] : [cover];
      const gap = inner * 0.022;
      const h = two ? (gh - gap) / 2 : Math.min(gh, inner / cover.length * (wide ? 1 : 1.22));
      return rows.flatMap((cs, r) => {
        const nat = cs.map((c) => GLYPHS[c].w / GLYPHS[c].h);
        const per = (inner - gap * (cs.length - 1)) / nat.reduce((a, b) => a + b, 0);
        let x = pad;
        return cs.map((c, n) => {
          const w = nat[n] * per;
          const lug = two ? r ? [0.5] : [] : GLYPHS[c].lug;
          const o = { kind: "ji", c, x, w, h, up: r * (h + gap), wires: lug, sim: { stretch: 12 * S, hz: 1.15 + (two ? 0 : n * 0.08), sink: (cover.length > 2 ? 12 : 22) * S } };
          x += w + gap;
          return o;
        });
      });
    }
    function start(o) {
      if (still2) o.body.rest();
      else o.body.hang(-travel);
    }
    let clock = 0;
    let mode = "auto";
    let manual = 0;
    let dir = 0;
    let live = false;
    function plan(t) {
      if (t < 0.2) return -travel;
      if (t < 2.2) return -travel + (travel + NEAR) * ease((t - 0.2) / 2);
      if (t < 2.75) return NEAR;
      if (t < 3.15) return NEAR * (1 - ease((t - 2.75) / 0.4));
      return ease((t - 3.15) / 0.7) * SLACK;
    }
    let hold = 0;
    function step() {
      clock += STEP;
      if (mode === "hand") {
        const near = manual < 6 ? Math.min(1, Math.abs(manual) / 34) : 1;
        let v = dir * HAND * S * (dir > 0 ? 0.14 + 0.86 * near : 1);
        if (dir === 0 && manual > -7 && manual < SLACK) v = 30;
        manual = Math.max(-travel * 0.92, Math.min(SLACK, manual + v * STEP));
      }
      loads.forEach((o, n) => {
        const p = mode === "auto" ? plan(clock - (o.up ? 0 : n * 0.12)) : manual;
        o.body.step(p - o.body.stretch);
      });
      const on = loads.every((o) => o.body.floor > 0.9 && Math.abs(o.body.v) < 60);
      if (loads.every((o) => o.body.floor < 0.02)) lv = 1;
      hold = on ? hold + STEP : 0;
      if (hold > 0.35) lv += (REST - lv) * 2.1 * STEP;
    }
    function sagAt(x) {
      let s = 0;
      for (const o of loads) if (!o.up && o.body.x > 0) s += o.body.x * beamShape(x / W, (o.x + o.w / 2) / W);
      return s * lv * (cover && cover.length > 2 ? 0.42 : 0.62);
    }
    function seat(o) {
      const k = o.body.x > 0 ? 1 : ease(1 + o.body.x / (28 * S));
      const a = sagAt(o.x + 4);
      const b = sagAt(o.x + o.w - 4);
      const m = sagAt(o.x + o.w / 2);
      const flat = o.kind === "stack" || o.up;
      return { y: Math.min(0, o.body.x) + (flat ? m : (a + b) / 2 + (m - (a + b) / 2) * 0.9) * k + 1, r: flat ? 0 : (b - a) / o.w * k };
    }
    const deg = 180 / Math.PI;
    function put(ps, x, y, r, w, more = "") {
      const q = Math.max(3, 6 * S) * (more ? 0.6 : 1);
      const off = [[q * 2.6, q * 3.1], [q * 0.75, q * 0.9], [0, 0]];
      ps.forEach((e, k) => e.setAttribute("transform", `translate(${f2(x + off[k][0])} ${f2(y + off[k][1])}) rotate(${(r * deg).toFixed(3)} ${f2(w / 2)} 0)${more}`));
    }
    function draw(t) {
      hari.draw(sagAt, ribs);
      links.forEach((a) => {
        const x = a.offsetLeft + a.offsetWidth / 2;
        const s = (sagAt(x + 20) - sagAt(x - 20)) / 40;
        a.style.transform = `translateY(${sagAt(x).toFixed(2)}px) rotate(${(s * deg).toFixed(3)}deg)`;
      });
      for (const o of loads) {
        const b = o.body;
        const at = seat(o);
        const base2 = floorY + at.y - (o.up || 0);
        const open = b.tension * o.h * 85e-4 - b.floor * o.h * 3e-3;
        let tops;
        let shift = 0;
        if (o.kind === "i") {
          put(o.p, o.x, base2 - o.h, at.r, o.w);
          tops = [base2 - o.h * 0.99, base2 - o.h * 0.94];
        } else if (o.kind === "ji") {
          const g = GLYPHS[o.c];
          put(o.p, o.x, base2 - o.h, at.r, o.w, ` scale(${(o.w / g.w).toFixed(5)} ${(o.h / g.h).toFixed(5)})`);
          tops = g.top.map((v2) => base2 - o.h * (1 - v2));
        } else if (o.kind === "maru") {
          put(o.p, o.x, base2 - o.h, at.r, o.w);
          tops = [base2 - o.h];
          shift = 0;
        } else {
          const st = o.kind === "stack";
          const h = st ? o.h1 : o.h;
          const foot0 = st ? base2 - o.h2 - o.gap - open * 2 : base2;
          const g = omo(o.w, h, open);
          o.p.forEach((e) => e.setAttribute("d", g.d));
          put(o.p, o.x, foot0 - h, at.r, o.w);
          tops = [foot0 - h + g.top + h * 0.052, foot0 - h + g.top + h * 8e-3];
          if (st) {
            put(o.p2, o.x, base2 - o.h2, 0, o.wi);
            put(o.p3, o.x + o.w - o.d, base2 - o.d, 0, o.d);
          }
        }
        o.wires.forEach((w, k) => {
          const x = o.x + o.w * w + shift;
          const y0 = -20;
          const y1 = tops[k] + at.r * o.w * (w - 0.5) - 14;
          const len = y1 - y0;
          const loose = plus(1 - b.tension) ** 2 * Math.min(12, len * 0.09);
          const bow = loose + Math.sin(t * 74 + k) * Math.min(2, b.pluck);
          const d = `M${f2(x)} ${f2(y0)}C${f2(x - bow * 0.6)} ${f2(y0 + len * 0.36)} ${f2(x + bow * 2)} ${f2(y0 + len * 0.7)} ${f2(x)} ${f2(y1)}`;
          o.wp[k].forEach((e) => e.setAttribute("d", d));
          const ty = y1 + 14;
          o.lp[k].setAttribute("d", `M${f2(x - 8)} ${f2(ty + 8)}V${f2(ty - 6)}a8 8 0 0 1 16 0V${f2(ty + 8)}M${f2(x - 13)} ${f2(ty + 8)}h26`);
        });
      }
      if (!box) return;
      const m = loads[loads.length - 1];
      const D = m.kind === "stack" ? m.d : m.w;
      box.style.transform = `translate(${f2(m.x + m.w - D / 2)}px,${f2(floorY + seat(m).y - D / 2)}px) translate(-50%,-50%)`;
      const left = plus(-loads[0].body.x);
      const v = left < 0.6 ? 0 : left < 7.5 ? 1 : Math.round((left + NEAR) * MM);
      if (num._v !== v) {
        num._v = v;
        num.textContent = v;
        box.style.fontSize = f2(D * 0.235) + "px";
      }
    }
    let raf = 0;
    let prev = 0;
    let acc = 0;
    let quiet = 0;
    let seen = false;
    function frame(now) {
      raf = 0;
      const dt = Math.min(0.05, prev ? (now - prev) / 1e3 : 0);
      prev = now;
      acc += dt;
      for (; acc >= STEP; acc -= STEP) step();
      draw(now / 1e3);
      const calm = loads.every((o) => Math.abs(o.body.v) < 0.05 && o.body.pluck < 0.02);
      quiet = calm && dir === 0 && (mode === "hand" || clock > 6) && (hold === 0 || lv < REST + 0.01) ? quiet + dt : 0;
      if (quiet < 0.5 && seen) go();
      else prev = 0;
    }
    function go() {
      if (!raf) raf = requestAnimationFrame(frame);
    }
    function take(d) {
      if (d === dir) return;
      if (mode === "auto") {
        mode = "hand";
        const b = loads[0].body;
        manual = b.tension > 0.05 ? Math.min(0, b.x) : clock > 3 ? SLACK : 0;
      }
      if (d < 0 && manual > 2) manual = 2;
      dir = d;
      live = true;
      quiet = 0;
      go();
    }
    btns.forEach((b) => {
      const d = b.dataset.hoist === "up" ? -1 : 1;
      const press = () => {
        b.classList.add("on");
        take(d);
      };
      const free = () => {
        b.classList.remove("on");
        if (live) take(0);
      };
      b.addEventListener("pointerdown", (e) => {
        b.setPointerCapture(e.pointerId);
        press();
      });
      ["pointerup", "pointercancel", "lostpointercapture", "blur", "keyup"].forEach((n) => b.addEventListener(n, free));
      b.addEventListener("keydown", (e) => {
        if (e.key !== " " && e.key !== "Enter") return;
        e.preventDefault();
        if (!e.repeat) press();
      });
      b.addEventListener("contextmenu", (e) => e.preventDefault());
    });
    layout();
    if (still2) {
      mode = "hand";
      manual = SLACK;
      lv = REST;
    }
    draw(0);
    onBeam(() => draw(0));
    new IntersectionObserver((es) => {
      seen = es[0].isIntersecting;
      if (seen) go();
    }, { threshold: root.dataset.cover === "end" ? 0.45 : 0 }).observe(root);
    const again = () => {
      if (num) num._v = -1;
      layout();
      draw(0);
      quiet = 0;
      go();
    };
    let rw = innerWidth;
    addEventListener("resize", () => {
      if (innerWidth === rw && matchMedia("(pointer:coarse)").matches) return;
      rw = innerWidth;
      again();
    });
    document.fonts.ready.then(again);
    root._at = (s) => {
      cancelAnimationFrame(raf);
      mode = "auto";
      clock = 0;
      lv = 1;
      hold = 0;
      if (num) num._v = -1;
      loads.forEach((o) => still2 ? o.body.rest() : o.body.hang(-travel));
      for (let k = 0; k < s * 240; k++) step();
      draw(s);
      raf = 1;
    };
  }

  // src/art.js
  var L = (d, w = 3) => `<path d="${d}" class="ln" stroke-width="${w}"/>`;
  var range = (n) => [...Array(n).keys()];
  var bushing = (x, y, h) => `<path d="M${x - 4} ${y}h8V${y - h}h-8z"/>` + range(6).map((k) => `<path d="M${x - 15 + k} ${y - 12 - k * ((h - 26) / 6)}h${30 - k * 2}l-5 -7h${-20 + k * 2}z"/>`).join("") + `<path d="M${x - 2.5} ${y - h}h5v-14h-5z"/>`;
  var MACHINES = {
    cubicle: {
      w: 230,
      h: 240,
      lug: [-88, 88],
      art: `<path d="M-115 -12H115V-226H-115z"/><path d="M-119 -226H119V-238H-119z"/><path d="M-108 0H108V-14H-108z"/>` + L("M-57 -222V-16M0 -222V-16M57 -222V-16") + [-86, -28, 29, 86].map((x) => L(`M${x - 17} -200h34M${x - 17} -192h34M${x - 17} -184h34M${x - 17} -44h34M${x - 17} -36h34`, 2.5)).join("") + [-66, -8, 49, 106].map((x) => L(`M${x} -124v22`, 5)).join("")
    },
    mri: {
      w: 230,
      h: 236,
      lug: [-70, 70],
      art: `<path d="M-115 -58C-115 -196 -84 -236 0 -236S115 -196 115 -58V-22C115 -8 108 0 96 0H-96C-108 0 -115 -8 -115 -22z"/><circle cx="0" cy="-128" r="55" class="hole"/><circle cx="0" cy="-128" r="66" class="ln" stroke-width="2.5"/><path d="M-37 -98H37V-88H-37z"/><path d="M-27 -88H27V0H-27z"/>` + L("M-37 -87H37M-28 -80V-4M28 -80V-4", 2.5) + L("M-98 -120v26M98 -120v26", 5)
    },
    press1: {
      w: 250,
      h: 225,
      lug: [-78, 78],
      art: `<path d="M-125 0V-120L-98 -152V-206H-60V-225H72V-206H104V-152L125 -120V0H70V-26H-70V0z"/><circle cx="-34" cy="-66" r="31" class="ln" stroke-width="3"/><circle cx="36" cy="-76" r="31" class="ln" stroke-width="3"/><circle cx="0" cy="-128" r="31" class="ln" stroke-width="3"/><circle cx="-34" cy="-66" r="5" class="hole"/><circle cx="36" cy="-76" r="5" class="hole"/><circle cx="0" cy="-128" r="5" class="hole"/>` + range(5).map((k) => `<circle cx="${-46 + k * 23}" cy="${-184 + k % 2 * 13}" r="9.5" class="ln" stroke-width="2.5"/>`).join("") + L("M88 -112h26M88 -96h26M88 -80h26M-114 -108v66", 3)
    },
    trans: {
      w: 520,
      h: 400,
      lug: [-126, 126],
      art: (
        // 本体
        `<path d="M-132 -20H132V-232H-132z"/><path d="M-142 -232H142V-246H-142z"/><path d="M-160 0H160V-22H-160z"/>` + // 左右の放熱板
        range(7).map((k) => `<path d="M${-258 + k * 17} -34h11V-226h-11zM${142 + k * 17 - 3} -34h11V-226h-11z"/>`).join("") + `<path d="M-260 -206H-132V-192H-260zM132 -206H258V-192H132zM-260 -66H-132V-52H-260zM132 -66H258V-52H132z"/><path d="M86 -352H222C236 -352 242 -340 242 -324S236 -296 222 -296H86C72 -296 66 -308 66 -324S72 -352 86 -352z"/><path d="M92 -298h12v56h-12zM196 -298h12v94h-12z"/>` + bushing(-104, -244, 124) + bushing(-44, -244, 124) + bushing(16, -244, 124) + L("M-88 -224V-28M-44 -224V-28M0 -224V-28M44 -224V-28M88 -224V-28", 2.5) + L("M84 -324h140", 2.5)
      )
    },
    press: {
      w: 370,
      h: 560,
      lug: [-120, 120],
      art: `<path fill-rule="evenodd" d="M-185 0V-64H-168V-404H-185V-536H-150V-560H150V-536H185V-404H168V-64H185V0zM-104 -92V-404H104V-92z"/><path d="M-96 -404H96V-262H-96z"/><path d="M-108 -262H108V-240H-108z"/><path d="M-80 -92H80V-122H-80z"/><circle cx="62" cy="-474" r="46" class="ln" stroke-width="4"/><circle cx="62" cy="-474" r="9" class="hole"/>` + L("M62 -520V-428M16 -474H108", 3) + L("M-160 -508H-24M-160 -486H-24M-160 -464H-24M-160 -442H-24", 3) + L("M-56 -396V-270M56 -396V-270M-136 -380V-96M136 -380V-96M-164 -36H164", 3)
    }
  };
  var PERSON = (
    // ヘルメットの人（170センチ）。荷を見上げずに、足もとのすき間を見ている
    `<path d="M-15 -152C-15 -166 -8 -173 2 -173S18 -166 18 -154L25 -151V-147H-15z"/><path d="M-10 -145H15C16 -136 12 -129 4 -128S-9 -134 -10 -145z"/><path d="M-22 -112C-22 -122 -14 -126 0 -126S22 -121 23 -110L25 -66H15L13 -96V0H2L0 -58L-3 0H-14V-96L-17 -66H-27z"/>`
  );
  var KEI = "M4 26V15L7 5C7.6 3 9 2 11 2H31C33 2 34 3 35 5L38.5 14L44 16C46 16.8 47 18 47 20V26H42A5 5 0 0 0 32 26H17A5 5 0 0 0 7 26zM12 27A3.2 3.2 0 1 1 12 27.1M37 27A3.2 3.2 0 1 1 37 27.1M11 5L9 13H20V5zM23 5V13H34L31 5z";
  var TOOLS = {
    shackle: `<path class="st" stroke-width="27" d="M-46 -4V0" style="display:none"/><path class="st" stroke-width="27" d="M-44 150V74C-44 40 -26 18 0 18S44 40 44 74V150"/><path d="M-74 136H60V164H-74z" class="w"/><circle cx="-80" cy="150" r="20" class="w"/><circle cx="-80" cy="150" r="7" class="cut"/><path d="M58 128H84V172H58z" class="w"/>`,
    lever: `<path class="st w-st" stroke-width="13" d="M0 0V8M0 44C-22 44 -30 28 -24 14S0 -2 14 10"/><path d="M-42 58H42L52 84V132L36 156H-36L-52 132V84z"/><circle cx="0" cy="107" r="27" class="cutln"/><circle cx="0" cy="107" r="8" class="cut"/><path d="M40 92L128 60L136 80L46 122z" class="w"/>` + range(4).map((k) => `<ellipse cx="0" cy="${170 + k * 19}" rx="${k % 2 ? 3.5 : 8}" ry="12" class="st" stroke-width="6"/>`).join("") + `<path class="st w-st" stroke-width="13" d="M0 240V252C20 254 28 268 24 282S0 300 -16 290"/>`,
    jack: `<path class="st w-st" stroke-width="9" d="M0 0V26"/><path d="M-34 24H34V52H-34z"/><path d="M-46 52H46V196H-46z"/><path d="M-70 196H70V222H-70z"/><path d="M46 150H98V172H46z" class="w"/><path d="M-46 100L-62 92L-128 40L-138 54L-66 112L-46 122z" class="w"/><path class="cutln" d="M-22 70V180M0 70V180M22 70V180"/>`,
    roller: `<path class="st w-st" stroke-width="9" d="M0 0L-58 52M0 0L58 52"/><path d="M-110 52H110V92H-110z"/><path d="M-92 92H92V104H-92z" class="w"/>` + [-76, -25, 26, 77].map((x) => `<circle cx="${x}" cy="118" r="23"/><circle cx="${x}" cy="118" r="7" class="cut"/>`).join(""),
    level: `<path class="st w-st" stroke-width="9" d="M0 0L-84 58M0 0L84 58"/><path d="M-124 58H124V104H112V96H-112V104H-124z"/><rect x="-46" y="65" width="92" height="22" rx="11" class="w"/><ellipse cx="0" cy="76" rx="15" ry="7" class="cut"/><path d="M-19 65V87M19 65V87" stroke="var(--kon)" stroke-width="3"/>`,
    plumb: `<path class="st w-st" stroke-width="5" d="M0 0V96"/><path d="M-12 92H12V110H-12z" class="w"/><path d="M-34 110H34V168C34 190 10 226 0 252C-10 226 -34 190 -34 168z"/><path class="cutln" d="M-34 128H34M-34 160H34"/>`
  };

  // src/data.js
  var CARGO = {
    cubicle: { id: "cubicle", art: "cubicle", name: "受電の箱", t: 3, size: "幅2.3m　高さ2.4m", men: "4人", time: "半日", note: "ビルの屋上へ上げる。止められるのは停電の間だけなので、朝の4時に吊る日もある。" },
    mri: { id: "mri", art: "mri", name: "MRI", t: 7, size: "幅2.3m　高さ2.4m", men: "5人", time: "1日", note: "病院の壁を一枚外して入れる。中は強い磁石なので、近づく人は鉄の物を全部置いていく。" },
    press1: { id: "press1", art: "press1", name: "印刷機の胴", t: 11, size: "幅2.5m　高さ2.3m", men: "5人", time: "1胴で1日", note: "4色刷りなら、同じ胴を4つ並べる。となりとのずれは、髪の毛一本より細かく直していく。" },
    trans: { id: "trans", art: "trans", name: "変圧器", t: 32, size: "幅5.2m　高さ4.0m", men: "8人", time: "2日", note: "夜の道を、時速30キロで運ぶ。着いたら油を入れる前に、据付線へぴたりと置く。" },
    press: { id: "press", art: "press", name: "プレス機", t: 58, size: "幅3.7m　高さ5.6m", men: "10人", time: "3日", note: "この5つの例で、いちばん重い物。床の下の基礎から測って、置く順番をひと月前に決める。" }
  };

  // src/cargo.js
  var f3 = (n) => n.toFixed(1);
  var IDS = Object.keys(CARGO);
  var LUG_H = { mri: 0.93, trans: 0.6 };
  var TOP = 58;
  function cargo(root, still2) {
    const svg = root.querySelector(".cargo-stage");
    const hari = beam(root.querySelector(".hari"));
    const tabs = [...root.querySelectorAll("[role=tab]")];
    const list = root.querySelector("[role=tablist]");
    const out = (n) => root.querySelector(`[data-out=${n}]`);
    const cars = root.querySelector(".cars");
    const go2 = root.querySelector("[data-carry]");
    let wide, W, H, S, floorY, travel;
    let items = [];
    let chosen = CARGO.press;
    let raf = 0;
    let prev = 0;
    let acc = 0;
    let seen = false;
    let started = still2;
    let floorP, manG;
    function make(c) {
      const k = c.t / 58;
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.innerHTML = `<g class="c-kage">${MACHINES[c.art].art}</g><g class="c-wire"><path/><path/></g><g class="c-load">${MACHINES[c.art].art}</g>`;
      const o = { c, m: MACHINES[c.art], g, kage: g.children[0], art: g.children[2], wire: g.children[1].children, t: 9, from: 0, x: 0 };
      o.body = new Load({ stretch: 4 + 15 * k, hz: 1.9 - 0.75 * Math.sqrt(k), sink: 3 + 13 * k });
      return o;
    }
    function layout() {
      W = svg.clientWidth;
      H = svg.clientHeight;
      const was = wide;
      wide = innerWidth > 1e3;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      if (was !== wide || !items.length) {
        svg.innerHTML = '<path class="c-floor"/><g class="c-person"></g><g></g>';
        floorP = svg.children[0];
        manG = svg.children[1];
        manG.innerHTML = PERSON;
        items = (wide ? IDS.map((i2) => CARGO[i2]) : [chosen]).map(make);
        items.forEach((o) => {
          svg.children[2].appendChild(o.g);
          if (still2 && o.c === chosen) o.body.rest();
          else o.on = false;
        });
        if (still2) items.forEach((o) => o.on = o.c === chosen);
      }
      TOP = wide ? Math.max(58, W * 0.045) : 44;
      hari.size(W, TOP, TOP * 0.5 + 60 * Math.max(1, W / 1440));
      if (wide) {
        floorY = H - 118 * (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--wk")) || 1);
        travel = 64;
        const side = parseFloat(getComputedStyle(root).paddingLeft) + 6;
        const sum = items.reduce((a, o) => a + o.m.w, 0);
        const man = 70;
        S = Math.min((W - side * 2) / (sum + man + 78 * items.length), (floorY - TOP - travel - 52) / 560);
        const gap = (W - side * 2 - (sum + man) * S) / items.length;
        let x = side + man * S;
        items.forEach((o) => {
          x += gap;
          o.x = x + o.m.w * S / 2;
          x += o.m.w * S;
        });
        tabs.forEach((b, k) => {
          b.style.left = f3(items[k].x) + "px";
        });
        o_man = side + 30 * S;
      } else {
        floorY = H - 16;
        travel = floorY + 40;
        S = Math.min((floorY - TOP - 74) / 560, (W - 20) / 640);
        items[0].x = W * 0.5 - S * 46;
      }
      items.forEach((o) => {
        if (!o.on && !still2) o.body.hang(-travel);
        if (still2 && !o.on) o.body.hang(-travel);
      });
    }
    let o_man = 0;
    function goal(o) {
      const t = o.t;
      if (o.on) {
        const a = wide ? 1.15 : 1.5;
        if (t < a) return -travel + (travel - 4) * ease(t / a);
        if (t < a + 0.35) return -4;
        if (t < a + 0.7) return -4 * (1 - ease((t - a - 0.35) / 0.35));
        return ease((t - a - 0.7) / 0.6) * 28;
      }
      return o.from * (1 - ease(t / 0.4)) - travel * ease((t - 0.12) / (wide ? 1.2 : 0.7));
    }
    function draw(time) {
      const sag = (x) => {
        let s = 0;
        for (const o of items) s += o.body.tension * o.body.stretch * (wide ? 0.95 * Math.max(1, W / 1440) : 1) * beamShape(x / W, o.x / W);
        return s;
      };
      hari.draw(sag, [0.2, 0.4, 0.6, 0.8].map((q) => q * W));
      const fl = (x) => {
        let s = 0;
        for (const o of items) {
          const half = o.m.w * S / 2;
          if (o.body.x > 0) s += o.body.x * floorShape(x, o.x - half, o.x + half, 46);
        }
        return s;
      };
      let d = `M0 ${f3(floorY + fl(0))}`;
      const n = Math.round(W / 8);
      for (let k = 1; k <= n; k++) d += `L${f3(W * k / n)} ${f3(floorY + fl(W * k / n))}`;
      floorP.setAttribute("d", d);
      for (const o of items) {
        const b = o.body;
        const base2 = floorY + b.x;
        o.kage.setAttribute("transform", `translate(${f3(o.x + 26 * S)} ${f3(base2 + 9 * S)}) scale(${S.toFixed(4)})`);
        o.art.setAttribute("transform", `translate(${f3(o.x)} ${f3(base2)}) scale(${S.toFixed(4)})`);
        o.m.lug.forEach((l, k) => {
          const x = o.x + l * S;
          const y0 = TOP + sag(x) - 2;
          const y1 = base2 - o.m.h * S * (LUG_H[o.c.art] || 0.985);
          const bow = Math.max(0, 1 - b.tension) ** 2 * Math.min(9, (y1 - y0) * 0.08) + Math.sin(time * 74 + k) * Math.min(1.6, b.pluck);
          o.wire[k].setAttribute("d", `M${f3(x)} ${f3(y0)}C${f3(x - bow)} ${f3(y0 + (y1 - y0) * 0.36)} ${f3(x + bow * 2)} ${f3(y0 + (y1 - y0) * 0.7)} ${f3(x)} ${f3(y1)}`);
        });
      }
      const mx = wide ? o_man : Math.min(W - 26 * S - 4, items[0].x + (items[0].c.art === "trans" ? 300 : 260) * S);
      manG.setAttribute("transform", `translate(${f3(mx)} ${f3(floorY + fl(mx))}) scale(${S.toFixed(4)})`);
      if (wide) tabs.forEach((b, k) => b.style.translate = `-50% ${f3(fl(items[k].x))}px`);
    }
    function tick(time) {
      raf = 0;
      const dt = Math.min(0.05, prev ? (time - prev) / 1e3 : 0);
      prev = time;
      acc += dt;
      let busy = false;
      for (; acc >= STEP; acc -= STEP) {
        for (const o of items) {
          o.t += STEP;
          o.body.step(goal(o) - o.body.stretch);
        }
        if (!wide && !items[0].on && items[0].t > 0.8 && items[0].c !== chosen) {
          items[0].g.remove();
          items = [make(chosen)];
          items[0].x = W * 0.5 - S * 46;
          svg.children[2].appendChild(items[0].g);
          items[0].body.hang(-travel);
          items[0].on = true;
          items[0].t = 0;
        }
      }
      draw(time / 1e3);
      for (const o of items) if (o.t < 3.6 || Math.abs(o.body.v) > 0.05 || !wide && o.c !== chosen) busy = true;
      if (seen && busy) raf = requestAnimationFrame(tick);
      else prev = 0;
    }
    const run = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    function text(c) {
      const n = Math.round(c.t / 0.9);
      out("t").textContent = c.t;
      root.style.setProperty("--omosa", Math.sqrt(c.t / 58).toFixed(4));
      out("car").textContent = n;
      out("size").textContent = c.size;
      out("men").textContent = c.men;
      out("time").textContent = c.time;
      out("note").textContent = c.note;
      root.querySelectorAll("[data-out=name]").forEach((e) => e.textContent = c.name);
      cars.innerHTML = `<svg viewBox="0 0 650 164" aria-hidden="true">${[...Array(n).keys()].map((k) => `<path fill-rule="evenodd" transform="translate(${k % 13 * 50} ${(k / 13 | 0) * 34})" d="${KEI}"/>`).join("")}</svg>`;
      go2.href = go2.dataset.carry + "?m=" + c.id;
    }
    function send() {
      items.forEach((o) => {
        const on = o.c === chosen;
        if (on === o.on) return;
        if (!on) o.from = o.body.floor > 0.5 ? 3 : o.body.x;
        o.on = on;
        o.t = 0;
      });
    }
    function choose(c, focus) {
      chosen = c;
      tabs.forEach((b) => {
        const on = b.dataset.id === c.id;
        b.setAttribute("aria-selected", on);
        b.tabIndex = on ? 0 : -1;
        if (on && focus) b.focus();
      });
      text(c);
      if (still2) {
        if (!wide) {
          items = [];
          layout();
        }
        items.forEach((o) => {
          o.on = o.c === c;
          if (o.on) o.body.rest();
          else o.body.hang(-travel);
        });
        draw(0);
      } else if (started) {
        send();
        run();
      }
    }
    tabs.forEach((b, k) => {
      b.addEventListener("click", () => choose(CARGO[b.dataset.id]));
      b.addEventListener("keydown", (e) => {
        const go = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (!go) return;
        e.preventDefault();
        choose(CARGO[tabs[(k + go + tabs.length) % tabs.length].dataset.id], true);
      });
    });
    layout();
    choose(chosen);
    draw(0);
    onBeam(() => draw(0));
    new IntersectionObserver((es) => {
      seen = es[0].isIntersecting;
      if (still2 || !seen) return;
      if (!started) {
        started = true;
        send();
      }
      run();
    }, { threshold: 0.2 }).observe(svg);
    addEventListener("resize", () => {
      layout();
      if (started && !still2) send();
      draw(0);
      run();
    });
  }

  // src/pay.js
  var BASE = { lifter: 24e4, crane: 29e4, planner: 28e4 };
  function pay(root) {
    const sum = root.querySelector("[data-sum]");
    const base2 = root.querySelector("[data-base]");
    const extra = root.querySelector("[data-extra]");
    const go = root.querySelector("[data-carry]");
    const yen = (n) => n.toLocaleString("ja-JP");
    function calc() {
      const job = root.querySelector("[name=job]:checked").value;
      const q = [...root.querySelectorAll("[name=q]:checked")];
      const add = q.reduce((a, b) => a + Number(b.dataset.yen), 0);
      base2.textContent = yen(BASE[job]);
      extra.textContent = yen(add);
      sum.textContent = yen(BASE[job] + add);
      const p = new URLSearchParams({ do: "join", job });
      if (q.length) p.set("q", q.map((b) => b.value).join("."));
      go.href = go.dataset.carry + "?" + p;
      root.dataset.level = Math.min(4, q.length);
    }
    root.addEventListener("change", calc);
    calc();
  }

  // src/corner.js
  var A = 3;
  var B = 2.9;
  var MW = 2.3;
  var MD = 1.7;
  var easeIO = (t) => t * t * (3 - 2 * t);
  function pose(s) {
    const k = Math.min(1, Math.max(0, (s - 0.3) / 0.4));
    const th = Math.PI / 2 * (1 - easeIO(k));
    let x = A / 2;
    let y = B / 2;
    if (s < 0.3) y = 5.6 - (5.6 - 2.15) * (s / 0.3);
    else if (s > 0.7) {
      x = 2.25 + (6.6 - 2.25) * ((s - 0.7) / 0.3);
    } else {
      const u = easeIO(k);
      x = A / 2 + (2.25 - A / 2) * u * u;
      y = 2.15 + (B / 2 - 2.15) * (1 - (1 - u) * (1 - u));
    }
    return { x, y, th };
  }
  function corners({ x, y, th }) {
    const c = Math.cos(th);
    const s = Math.sin(th);
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
      const u = a * MW / 2;
      const v = b * MD / 2;
      return [x + u * c - v * s, y + u * s + v * c];
    });
  }
  function room(p) {
    let best = { d: 9 };
    const test = (d2, a, b) => {
      if (d2 < best.d) best = { d: d2, a, b };
    };
    for (const [x, y] of corners(p)) {
      test(x, [x, y], [0, y]);
      test(y, [x, y], [x, 0]);
      if (y > B) test(A - x, [x, y], [A, y]);
      if (x > A) test(B - y, [x, y], [x, B]);
    }
    const c = Math.cos(p.th);
    const s = Math.sin(p.th);
    const u = (A - p.x) * c + (B - p.y) * s;
    const v = -(A - p.x) * s + (B - p.y) * c;
    const cu = Math.max(-MW / 2, Math.min(MW / 2, u));
    const cv = Math.max(-MD / 2, Math.min(MD / 2, v));
    const d = Math.hypot(u - cu, v - cv);
    test(d, [A, B], [p.x + cu * c - cv * s, p.y + cu * s + cv * c]);
    return best;
  }
  function corner(root, still2) {
    const svg = root.querySelector("svg");
    const range2 = root.querySelector("input");
    const out = root.querySelector("b");
    const K = 100;
    const pt = (q) => q.map((p) => (p[0] * K).toFixed(1) + " " + (p[1] * K).toFixed(1)).join("L");
    svg.innerHTML = `<path class="wall" fill-rule="evenodd" d="M-40 -40H800V${B * K + 40}H${A * K + 40}V660H-40zM0 0V660H${A * K}V${B * K}H800V0z"/><g class="ghost">${[0.02, 0.2, 0.36, 0.44, 0.52, 0.6, 0.8, 0.98].map((s) => `<path d="M${pt(corners(pose(s)))}Z"/>`).join("")}</g><path class="mac"/><path class="gap"/>`;
    const mac = svg.querySelector(".mac");
    const gap = svg.querySelector(".gap");
    let tight = 9;
    for (let s = 0; s <= 1; s += 2e-3) tight = Math.min(tight, room(pose(s)).d);
    root.querySelector("[data-tight]").textContent = Math.floor(tight * 100 + 1e-6);
    function draw() {
      const p = pose(range2.value / 1e3);
      const r = room(p);
      mac.setAttribute("d", `M${pt(corners(p))}Z`);
      gap.setAttribute("d", `M${pt([r.a, r.b])}`);
      out.textContent = Math.floor(r.d * 100 + 1e-6);
    }
    let auto = !still2;
    range2.addEventListener("input", () => {
      auto = false;
      draw();
    });
    if (still2) range2.value = 480;
    draw();
    let t0 = 0;
    let raf = 0;
    function tick(now) {
      raf = 0;
      if (!auto) return;
      if (!t0) t0 = now;
      const u = Math.min(1, (now - t0) / 6500);
      range2.value = 1e3 * easeIO(u) * 0.52;
      draw();
      if (u < 1) raf = requestAnimationFrame(tick);
      else auto = false;
    }
    new IntersectionObserver((es) => {
      if (es[0].isIntersecting && auto && !raf) raf = requestAnimationFrame(tick);
    }, { threshold: 0.5 }).observe(svg);
  }

  // src/form.js
  function form(el2) {
    const box = document.querySelector(".entry-box");
    const check = document.querySelector(".check");
    const done = document.querySelector(".done");
    const p = new URLSearchParams(location.search);
    const pick = (name, v) => {
      const i2 = el2.querySelector(`[name="${name}"][value="${CSS.escape(v)}"]`);
      if (i2) i2.checked = true;
      return i2;
    };
    const told = [];
    if (p.get("m") && pick("site", p.get("m"))) told.push("見たい現場");
    if (p.get("job") && pick("job", p.get("job"))) told.push("職種");
    if (p.get("q")) {
      p.get("q").split(".").forEach((v) => pick("q", v));
      told.push("持っている資格");
    }
    if (p.get("do")) pick("do", p.get("do"));
    const note = document.querySelector(".told");
    if (told.length) {
      note.textContent = `前のページで選んだ「${told.join("」「")}」を、下に入れてあります。`;
      note.hidden = false;
    }
    const err = (i2, text) => {
      const e = document.getElementById(i2.id + "-e");
      e.textContent = text;
      e.hidden = !text;
      i2.setAttribute("aria-invalid", text ? "true" : "false");
      return !text;
    };
    const rule = {
      name: (v) => v.trim() ? "" : "お名前を入れてください。",
      tel: (v) => /^(0\d{1,4}-?\d{1,4}-?\d{3,4}|\S+@\S+\.\S+)$/.test(v.trim()) ? "" : "電話番号か、メールアドレスを入れてください。"
    };
    for (const k in rule) {
      const i2 = el2.elements[k];
      i2.addEventListener("blur", () => i2.value && err(i2, rule[k](i2.value)));
      i2.addEventListener("input", () => i2.getAttribute("aria-invalid") === "true" && err(i2, rule[k](i2.value)));
    }
    const words = (name) => [...el2.querySelectorAll(`[name="${name}"]:checked`)].map((i2) => i2.dataset.word || i2.parentElement.textContent.trim()).join("、") || "なし";
    function show(which) {
      [box, check, done].forEach((e) => e.hidden = e !== which);
      const h = which.querySelector("h2");
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
      which.scrollIntoView({ block: "start" });
    }
    el2.addEventListener("submit", (e) => {
      e.preventDefault();
      let bad = null;
      for (const k in rule) if (!err(el2.elements[k], rule[k](el2.elements[k].value))) bad = bad || el2.elements[k];
      if (bad) {
        bad.focus();
        return;
      }
      const list = [
        ["申し込み", words("do")],
        ["職種", words("job")],
        ["見たい現場", words("site")],
        ["持っている資格", words("q")],
        ["来られる曜日", words("day")],
        ["お名前", el2.elements.name.value.trim()],
        ["連絡先", el2.elements.tel.value.trim()],
        ["聞きたいこと", el2.elements.ask.value.trim() || "なし"]
      ];
      const dl = check.querySelector("dl");
      dl.textContent = "";
      for (const [a, b] of list) {
        const r = document.createElement("div");
        const t = document.createElement("dt");
        const d = document.createElement("dd");
        t.textContent = a;
        d.textContent = b;
        r.append(t, d);
        dl.append(r);
      }
      show(check);
    });
    check.querySelector(".back").addEventListener("click", () => show(box));
    check.querySelector(".send").addEventListener("click", () => show(done));
  }

  // src/site.js
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = (q) => document.querySelector(q);
  var all = (q) => [...document.querySelectorAll(q)];
  all(".hero").forEach((h) => hero(h, still));
  if ($(".cargo")) cargo($(".cargo"), still);
  if ($(".pay")) pay($(".pay"));
  if ($(".corner")) corner($(".corner"), still);
  if ($("form.entry")) form($("form.entry"));
  if (!still) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("kita");
        io.unobserve(e.target);
      }
    }), { threshold: 0.6 });
    all(".ji-ni").forEach((e) => io.observe(e));
  } else all(".ji-ni").forEach((e) => e.classList.add("kita"));
  var plate = $(".plate");
  function leave(e) {
    const a = e.currentTarget;
    if (still || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const to = new URL(a.href);
    if (to.pathname === location.pathname) return;
    e.preventDefault();
    try {
      sessionStorage.setItem("sengan", "1");
    } catch (_) {
    }
    plate.classList.add("down");
    setTimeout(() => location.href = a.href, 560);
  }
  all("a[data-go]").forEach((a) => a.addEventListener("click", leave));
  plate.addEventListener("animationend", () => document.documentElement.classList.remove("arrive"));
  addEventListener("pageshow", (e) => {
    if (e.persisted) plate.classList.remove("down");
  });
})();
