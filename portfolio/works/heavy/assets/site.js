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
    "吊": {
      "w": 912,
      "h": 741,
      "lug": [
        0.2,
        0.8
      ],
      "top": [
        0.02,
        0.02
      ],
      "d": "M571 361H912V587Q912 646 894 676Q876 705 830 716Q784 728 694 728Q645 728 616 727Q614 692 602 642Q590 592 576 560L640 562Q665 562 676 559Q686 556 688 548Q691 541 691 524H571V741H334V524H233V724H0V361H334V331H15V0H891V331H571ZM654 148H252V177H654Z"
    },
    "る": {
      "w": 948,
      "h": 773,
      "lug": [
        0.3,
        0.7
      ],
      "top": [
        0.03,
        0.03
      ],
      "d": "M948 477Q948 580 882 646Q815 712 710 742Q606 773 487 773Q367 773 276 734Q186 694 172 617Q170 603 170 597Q170 555 200 520Q231 485 284 465Q336 445 399 445Q562 445 676 548Q696 528 696 503Q696 455 650 428Q603 400 505 400Q431 400 354 418Q278 435 208 476L35 579Q20 433 0 346Q83 311 166 278Q212 259 273 234Q334 209 413 176H109V0H822L867 141L720 202Q699 211 671 223Q643 235 607 250Q719 250 796 282Q873 315 910 366Q948 418 948 477ZM461 597H468Q452 572 430 561Q409 550 380 549Q349 549 349 567Q349 580 378 588Q408 597 461 597Z"
    },
    "休": {
      "w": 1001,
      "h": 773,
      "lug": [
        0.27,
        0.68
      ],
      "top": [
        0.03,
        0.03
      ],
      "d": "M787 307Q831 366 880 399Q930 432 1001 457Q981 509 971 564Q961 618 950 710Q842 651 767 551V773H552V543Q472 652 362 710Q352 623 342 566Q332 509 312 457Q383 432 432 399Q482 366 526 307H353V95H552V0H767V95H983V307ZM344 13Q340 123 334 194Q328 264 311 321V771H90V553Q74 561 54 566Q47 478 38 423Q28 368 0 303Q62 303 90 277Q99 268 101 263Q110 245 110 157Q110 87 104 12Z"
    },
    "む": {
      "w": 947,
      "h": 758,
      "lug": [],
      "top": [],
      "d": "M903 357Q912 440 912 513Q912 644 840 698Q769 752 652 756Q610 758 562 758Q514 758 472 756Q428 754 372 742Q317 731 284 711Q270 731 236 744Q202 758 162 758Q118 758 81 732Q44 707 22 660Q0 614 0 553Q0 433 57 376Q114 319 202 319Q229 319 252 323V286Q90 286 31 283Q31 215 30 170Q28 124 21 78Q157 84 273 84Q281 37 292 0H536Q522 43 514 79Q566 77 590 75Q646 71 698 62Q750 52 816 36Q882 146 947 302Q862 311 756 334Q823 350 903 357ZM666 440Q666 409 662 378Q658 348 644 298Q668 308 716 324Q682 229 641 157V277L482 282Q476 354 476 416Q476 481 484 512Q493 543 527 547Q555 549 565 549Q575 549 603 547Q639 543 652 526Q666 509 666 473ZM253 522Q253 492 248 478Q243 463 236 460Q228 457 216 457Q204 457 197 476Q190 495 190 521Q190 546 196 564Q203 581 216 581Q233 581 243 569Q253 557 253 522Z"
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
    "会": {
      "w": 981,
      "h": 774,
      "lug": [],
      "top": [],
      "d": "M221 356V301Q119 334 22 338Q21 291 14 229Q8 167 0 120Q10 121 32 121Q90 121 158 112Q225 102 276 84Q321 67 342 48Q362 30 366 0H613Q605 29 593 54Q680 87 779 104Q878 121 981 120Q959 235 951 338Q855 327 755 298V356ZM564 224Q505 194 473 174Q433 204 397 224ZM921 514H779Q846 552 961 578Q957 585 951 599Q924 653 908 692Q892 730 881 774Q831 752 811 742Q362 754 64 769Q58 713 50 668Q42 624 25 568L157 570L191 514H55V377H921ZM552 536 617 514H435L401 570H584Z"
    },
    "う": {
      "w": 902,
      "h": 786,
      "lug": [
        0.3,
        0.66
      ],
      "top": [
        0.02,
        0.05
      ],
      "d": "M796 226Q666 203 540 192Q413 181 271 181Q180 181 131 183L142 0H204Q374 0 524 14Q674 27 839 59ZM74 553Q305 549 423 541Q541 533 588 516Q636 500 636 469Q636 426 598 414Q561 403 492 403Q272 403 43 510L0 280Q175 240 269 226Q363 212 479 212Q686 212 794 272Q902 331 902 466Q902 616 737 695Q572 774 210 786Q182 711 154 656Q125 601 74 553Z"
    },
    "見": {
      "w": 983,
      "h": 758,
      "lug": [],
      "top": [],
      "d": "M983 578Q983 627 980 652Q977 677 966 696Q954 718 934 728Q913 738 893 741Q873 744 833 746Q785 748 752 748L665 747Q656 746 637 746Q575 744 548 725Q522 706 522 662V511H396L486 542Q418 619 346 672Q274 724 191 758Q145 717 103 686Q61 654 0 618Q139 576 229 512H95V0H952V512H736V573Q736 578 758 578Q777 578 777 567Q777 554 771 524Q831 533 948 537L983 539ZM725 148V127H322V148ZM322 242V263H725V242ZM725 382V361H322V382Z"
    },
    "に": {
      "w": 946,
      "h": 730,
      "lug": [],
      "top": [],
      "d": "M353 39Q557 0 756 0Q816 0 891 5Q891 76 893 128Q895 179 903 231Q788 217 692 217Q538 217 365 253ZM35 730Q17 644 8 568Q0 491 0 395Q0 238 25 13H280Q250 263 250 403Q250 495 262 566Q273 638 297 709ZM315 470Q315 433 321 391Q438 381 531 332Q526 375 526 398Q526 437 536 457Q547 477 568 484Q589 491 625 491Q714 491 784 486Q853 480 946 458Q936 495 930 564Q925 634 925 708Q843 719 775 722Q707 726 625 726Q463 726 389 663Q315 600 315 470Z"
    },
    "来": {
      "w": 994,
      "h": 776,
      "lug": [],
      "top": [],
      "d": "M900 775Q834 756 757 718Q680 681 616 632V776H378V633Q315 682 238 719Q161 756 94 775Q77 698 56 644Q35 589 0 543Q97 537 194 516Q292 494 370 465H26V288H145Q137 264 134 252L339 233L355 288H378V220H73V34H378V0H616V34H921V220H616V288H639L655 233L860 252Q857 264 849 288H968V465H624Q702 494 800 516Q897 537 994 543Q959 589 938 644Q917 698 900 775Z"
    },
    "て": {
      "w": 887,
      "h": 745,
      "lug": [],
      "top": [],
      "d": "M710 204Q620 208 557 243Q494 278 462 330Q431 383 431 439Q431 469 444 486Q458 503 500 512Q542 521 626 521Q719 521 835 513Q809 572 802 622Q796 673 795 744Q767 745 714 745Q488 745 368 714Q247 684 206 632Q164 579 164 498Q164 411 200 340Q236 268 301 213L0 259V27Q77 27 262 22L455 17Q558 15 645 12Q732 8 884 0L887 204Z"
    }
  };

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
  var MARU = 0.4;
  var SLACK = 34;
  var SOFT = 11;
  var HAND = 80;
  var COVERS = {
    work: [["吊", "hang"], ["る", "hang"], ["。", "hang"]],
    terms: [["休", "rest"], ["む", "lean"], ["。", "roll"]],
    company: [["千", "place"], ["貫", "place"], ["。", "place"]],
    entry: [["会", "rest"], ["う", "side"], ["。", "side"]],
    end: [["見", "rest"], ["に", "rest"], ["来", "rest"], ["て", "rest"], ["。", "place"]]
  };
  var easeOut = (t) => 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3);
  function splitLine(node) {
    const text = node.textContent.trim();
    const read = document.createElement("span");
    read.className = "sr";
    read.textContent = text;
    const hold = document.createElement("span");
    hold.setAttribute("aria-hidden", "true");
    for (const ch of text.match(/[\s\S][、。）]*/g)) {
      const s = document.createElement("span");
      s.className = "ji";
      s.textContent = ch;
      hold.appendChild(s);
    }
    node.textContent = "";
    node.append(read, hold);
    return [...hold.children];
  }
  function hero(root, still2) {
    const svg = root.querySelector(".stage");
    const head = root.querySelector(".beam");
    const heads = [...head.querySelectorAll("[data-ride]")];
    const ground = root.querySelector(".ground");
    const chars = [];
    for (const n of ground.querySelectorAll("[data-sink]")) {
      if (n.dataset.sink === "ji") chars.push(...splitLine(n));
      else chars.push(n);
    }
    const cover = COVERS[root.dataset.cover];
    const box = root.querySelector(".reading");
    const num = box && box.querySelector("b");
    const fixedNum = box && box.dataset.fixed;
    const btns = [...root.querySelectorAll("[data-hoist]")];
    svg.textContent = "";
    const floorP = el("path", { class: "floor" }, svg);
    const gLoad = el("g", { class: "loads" }, svg);
    const beamP = el("path", { class: "girder" }, svg);
    const gWire = el("g", { class: "wires" }, svg);
    const gLug = el("g", { class: "lugs" }, svg);
    const gMarks = el("g", { class: "marks" }, svg);
    let W, H, beamY, floorY, travel, loads, pos, foot, wide, tall;
    function layout() {
      const r = root.getBoundingClientRect();
      W = r.width;
      H = r.height;
      wide = W > 760;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      beamY = head.offsetHeight;
      floorY = ground.offsetTop;
      const room2 = floorY - beamY;
      const pad = parseFloat(getComputedStyle(ground).paddingLeft);
      const old = loads;
      [gWire, gLoad, gLug, gMarks].forEach((g) => g.textContent = "");
      travel = wide ? Math.min(120, room2 * 0.19) : Math.min(92, room2 * 0.165);
      tall = !wide || W / room2 < 1.35;
      root.classList.toggle("tall", tall && wide);
      const gh = room2 - travel - (wide ? 62 : 42);
      const inner = W - pad * 2;
      if (cover) loads = coverLoads(pad, inner, gh);
      else if (!tall) {
        const gap = inner * 0.022;
        const wo = inner * 0.47;
        const wi = inner * 0.335;
        const slot = inner - wo - wi - gap * 2;
        const d = Math.min(slot, gh * 0.5);
        loads = [
          { kind: "omo", x: pad, w: wo, h: gh, wires: [0.17, 0.83], sim: { stretch: 16, hz: 1.05, sink: 20 } },
          { kind: "i", x: pad + wo + gap, w: wi, h: gh, wires: [0.185, 0.73], sim: { stretch: 11, hz: 1.3, sink: 11 } },
          { kind: "maru", x: W - pad - slot + (slot - d) * (slot - d > 40 ? 0.15 : 1), w: d, h: d, wires: [0.5], sim: { stretch: 5, hz: 2, sink: 5 } }
        ];
      } else {
        const gap = Math.max(8, gh * 0.02);
        const h1 = gh * 0.6;
        const h2 = gh - h1 - gap;
        loads = [
          { kind: "stack", x: pad, w: inner, h: gh, h1, h2, gap, wi: inner * 0.62, d: Math.min(inner * 0.33, h2 * 0.94), wires: [0.17, 0.83], sim: { stretch: 11, hz: 1.05, sink: 13 } }
        ];
      }
      loads.forEach((o, n) => {
        o.dx = 0;
        o.how = o.how || "place";
        o.body = new Load(o.sim);
        if (old && old[n]) Object.assign(o.body, { x: old[n].body.x, v: 0, tension: old[n].body.tension, floor: old[n].body.floor });
        if (!old) start(o);
        else if (old[n]) o.dx = old[n].dx;
        o.path = el("path", { "fill-rule": o.kind === "maru" ? "evenodd" : "nonzero" }, gLoad);
        if (o.kind === "stack") {
          o.p2 = el("path", { d: i(o.wi, o.h2).d }, gLoad);
          o.p3 = el("path", { d: maru(o.d).d, "fill-rule": "evenodd" }, gLoad);
        } else if (o.kind === "i") o.path.setAttribute("d", i(o.w, o.h).d);
        else if (o.kind === "ji") o.path.setAttribute("d", GLYPHS[o.c].d);
        else if (o.kind === "maru") o.path.setAttribute("d", maru(o.w).d);
        o.wp = o.wires.map(() => el("path", {}, gWire));
        o.lp = o.wires.map(() => el("path", {}, gLug));
      });
      foot = feet();
      marks = foot.flatMap((a) => [a[0], a[1]]).map((x) => ({ x, e: el("path", { d: "M0 4V18" }, gMarks) }));
      const pend = root.querySelector(".pend");
      pos = (pend && tall ? [...chars, pend] : chars).map((c) => {
        c.style.transform = "";
        const b = c.getBoundingClientRect();
        return { c, x: b.left - r.left + b.width / 2, k: Math.exp(-(b.top - r.top - floorY) / 150), last: 0 };
      });
      heads.forEach((h) => {
        h.style.transform = "";
        const b = h.getBoundingClientRect();
        h._x = b.left - r.left + b.width / 2;
      });
    }
    let marks = [];
    function coverLoads(pad, inner, gh) {
      if (!wide && cover.length > 3) return twoRows(pad, inner, gh);
      const list0 = cover.slice(0, -1);
      const gap = inner * 0.02;
      let d = Math.min(gh * 0.46, inner * (wide ? 0.6 / (list0.length + 0.6) : 0.17));
      const list = cover.slice(0, -1);
      const nat = list.map(([c]) => GLYPHS[c].w / GLYPHS[c].h);
      const sum = nat.reduce((a, b) => a + b, 0);
      const per = (inner - d - gap * list.length) / sum;
      const h = Math.min(gh, per * (wide ? 1.12 : 1.55));
      const w1 = Math.min(per, h * 1.7);
      d = Math.min(d, h * 0.56);
      let x = pad;
      const out = list.map(([c, how2], n) => {
        const w = nat[n] * w1;
        const o = { kind: "ji", c, how: how2, x, w, h, wires: ["rest", "lean"].includes(how2) ? [] : GLYPHS[c].lug, sim: { stretch: wide ? 13 : 8, hz: 1.15 + n * 0.12, sink: (wide ? 14 : 8) - n * 2 } };
        x += w + gap;
        return o;
      });
      const how = cover[cover.length - 1][1];
      out.push({ kind: "maru", how, x, w: d, h: d, wires: how === "roll" ? [] : [0.5], sim: { stretch: 5, hz: 1.9, sink: wide ? 5 : 3 } });
      return out;
    }
    function twoRows(pad, inner, gh) {
      const g = 8;
      const h = (gh - g) / 2;
      const d = Math.min(inner * 0.27, h);
      const row = (cs, x, w, up) => cs.map((c, k) => ({ kind: "ji", c, how: "rest", x: x + k * ((w + g) / cs.length), w: (w + g) / cs.length - g, h, up, wires: [], sim: { stretch: 8, hz: 1.2, sink: 7 } }));
      return [
        ...row(["来", "て"], pad, inner - d - g, 0),
        ...row(["見", "に"], pad, inner, h + g),
        { kind: "maru", how: "place", x: pad + inner - d, w: d, h: d, short: true, wires: [0.5], sim: { stretch: 5, hz: 1.9, sink: 3 } }
      ];
    }
    function start(o) {
      if (still2 && o.how === "hang") o.body.hang(-travel * 0.55);
      else if (still2 || o.how === "rest" || o.how === "lean" || o.how === "roll") o.body.rest();
      else o.body.hang(-travel);
      if (!still2 && o.how === "roll") o.dx = W * 0.5;
      if (!still2 && o.how === "side") o.dx = W * 0.62;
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
      if (t < 3.2) return NEAR * (1 - ease((t - 2.75) / 0.45));
      return ease((t - 3.2) / 0.9) * SLACK;
    }
    function step() {
      clock += STEP;
      if (mode === "hand") {
        const near = manual < 6 ? Math.min(1, Math.abs(manual) / 34) : 1;
        let v = dir * HAND * (dir > 0 ? 0.14 + 0.86 * near : 1);
        if (dir === 0 && manual > -7 && manual < SLACK) v = 30;
        manual = Math.max(-travel * 0.92, Math.min(SLACK, manual + v * STEP));
      }
      loads.forEach((o, n) => {
        if (o.how === "rest" || o.how === "lean") return;
        if (o.how === "roll") {
          o.dx = W * 0.5 * (1 - easeOut((clock - 0.2) / 2.4));
          return;
        }
        let t = clock - n * 0.14;
        if (o.how === "side") {
          o.dx = W * 0.62 * (1 - ease(t / 1.7));
          t -= 1.5;
        }
        let p = mode === "auto" ? plan(t) : manual;
        if (o.how === "hang") p = -travel * (1 - 0.45 * ease((t - 0.3) / 1.6));
        o.body.step(p - o.body.stretch);
      });
    }
    function sagAt(x) {
      let s = 0;
      for (const o of loads) {
        const each = o.body.tension * o.sim.stretch * 0.66 / o.wires.length;
        for (const w of o.wires) s += each * beamShape(x / W, Math.min(0.98, (o.x + o.dx + o.w * w) / W));
      }
      return s;
    }
    function feet() {
      return loads.filter((o) => !o.up).flatMap((o) => {
        const pen = plus(o.body.x);
        if (o.kind !== "stack") return [[o.x + o.dx, o.x + o.dx + o.w, pen]];
        return [[o.x, o.x + o.wi, pen], [o.x + o.w - o.d, o.x + o.w, pen * MARU]];
      });
    }
    function floorAt(x) {
      const reach = wide ? 70 : 40;
      const end = foot[foot.length - 1];
      if (x <= foot[0][0]) return foot[0][2] * floorShape(x, foot[0][0], foot[0][1], reach);
      for (let k = 0; k < foot.length; k++) {
        const a = foot[k];
        if (x <= a[1]) return a[2];
        const b = foot[k + 1];
        if (b && x < b[0]) {
          const u = (x - a[1]) / (b[0] - a[1]);
          return a[2] + (b[2] - a[2]) * u * u * (3 - 2 * u);
        }
      }
      return end[2] * floorShape(x, end[0], end[1], reach);
    }
    function draw(t) {
      foot = feet();
      let d = `M0 0H${W}V${beamY}`;
      for (let k = 48; k >= 0; k--) d += `L${f2(W * k / 48)} ${f2(beamY + sagAt(W * k / 48))}`;
      beamP.setAttribute("d", d + "Z");
      for (const h of heads) h.style.transform = `translateY(${sagAt(h._x).toFixed(2)}px)`;
      d = `M0 ${H}V${f2(floorY + floorAt(0))}`;
      const n = Math.round(W / 8);
      for (let k = 1; k <= n; k++) d += `L${f2(W * k / n)} ${f2(floorY + floorAt(W * k / n))}`;
      floorP.setAttribute("d", d + `V${H}Z`);
      for (const p of pos) {
        let y = 0;
        for (let q = -3; q <= 3; q++) y += floorAt(p.x + q * SOFT);
        y = Math.round(y / 7 * p.k * 20) / 20;
        if (y !== p.last) {
          p.c.style.transform = `translateY(${y}px)`;
          p.last = y;
        }
      }
      for (const m2 of marks) m2.e.setAttribute("transform", `translate(${f2(m2.x)} ${f2(floorY + floorAt(m2.x))})`);
      for (const o of loads) {
        const b = o.body;
        const base = floorY + b.x;
        const open = b.tension * o.h * 75e-4 - b.floor * o.h * 35e-4;
        const at = (e, x, y) => e.setAttribute("transform", `translate(${f2(x)} ${f2(y)})`);
        let tops;
        if (o.kind === "i") {
          at(o.path, o.x, base - o.h);
          tops = [base - o.h * 0.99, base - o.h * 0.94];
        } else if (o.kind === "ji") {
          const g = GLYPHS[o.c];
          const lean = o.how === "lean" ? `rotate(-7 ${f2(0)} ${g.h}) ` : "";
          o.path.setAttribute("transform", `translate(${f2(o.x + o.dx)} ${f2(base - o.h - (o.up || 0))}) scale(${(o.w / g.w).toFixed(5)} ${(o.h / g.h).toFixed(5)}) ${lean}`);
          tops = g.top.map((t2) => base - o.h * (1 - t2));
        } else if (o.kind === "maru") {
          at(o.path, o.x + o.dx, base - o.h);
          tops = [base - o.h];
        } else {
          const h = o.kind === "stack" ? o.h1 : o.h;
          const foot0 = o.kind === "stack" ? base - o.h2 - o.gap - open * 2 : base;
          const g = omo(o.w, h, open);
          o.path.setAttribute("d", g.d);
          at(o.path, o.x, foot0 - h);
          tops = [foot0 - h + g.top + h * 0.052, foot0 - h + g.top + h * 8e-3];
          if (o.p2) {
            at(o.p2, o.x, base - o.h2);
            at(o.p3, o.x + o.w - o.d, base - o.d - plus(b.x) * (1 - MARU));
          }
        }
        o.wires.forEach((w, k) => {
          const x = o.x + o.dx + o.w * w;
          const y0 = beamY + sagAt(x) - 2;
          const y1 = tops[k] - 14;
          const len = y1 - y0;
          const loose = plus(1 - b.tension) ** 2 * Math.min(12, len * 0.09);
          const bow = loose + Math.sin(t * 74 + k) * Math.min(2, b.pluck);
          o.wp[k].setAttribute("d", `M${f2(x)} ${f2(y0)}C${f2(x - bow * 0.6)} ${f2(y0 + len * 0.36)} ${f2(x + bow * 2)} ${f2(y0 + len * 0.7)} ${f2(x)} ${f2(y1)}`);
          o.lp[k].setAttribute("d", `M${f2(x - 7)} ${f2(tops[k] + 7)}V${f2(tops[k] - 7)}a7 7 0 0 1 14 0V${f2(tops[k] + 7)}M${f2(x - 11)} ${f2(tops[k] + 7)}h22`);
        });
      }
      if (!box) return;
      const m = loads[loads.length - 1];
      const D = m.kind === "stack" ? m.d : m.w;
      const up = m.kind === "stack" ? plus(m.body.x) * (1 - MARU) : 0;
      box.style.transform = `translate(${f2(m.x + m.dx + m.w - D / 2)}px,${f2(floorY + m.body.x - up - D / 2)}px) translate(-50%,-50%)`;
      const left = plus(-loads[0].body.x);
      const v = left < 0.6 ? 0 : left < 7.5 ? 1 : Math.round((left + NEAR) * MM);
      if (fixedNum) {
        box.style.fontSize = f2(D * 0.135) + "px";
        return;
      }
      if (num._v !== v) {
        num._v = v;
        num.textContent = v;
        box.style.fontSize = f2(D * 0.17) + "px";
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
      quiet = calm && dir === 0 && (mode === "hand" || clock > 5) ? quiet + dt : 0;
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
    }
    draw(0);
    new IntersectionObserver((es) => {
      seen = es[0].isIntersecting;
      if (seen) go();
    }, { threshold: root.dataset.cover === "end" ? 0.45 : 0 }).observe(root);
    let rw = innerWidth;
    addEventListener("resize", () => {
      if (innerWidth === rw && matchMedia("(pointer:coarse)").matches) return;
      rw = innerWidth;
      if (num) num._v = -1;
      layout();
      draw(0);
      quiet = 0;
      go();
    });
    document.fonts.ready.then(() => {
      if (num) num._v = -1;
      layout();
      draw(0);
      go();
    });
    root._at = (s) => {
      cancelAnimationFrame(raf);
      mode = "auto";
      clock = 0;
      if (num) num._v = -1;
      loads.forEach(start);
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
    press: { id: "press", art: "press", name: "プレス機", t: 58, size: "幅3.7m　高さ5.6m", men: "10人", time: "3日", note: "この5つの例で、いちばん重い物。床の下の基礎から測って、置く順番を1か月前に決める。" }
  };

  // src/cargo.js
  var f3 = (n) => n.toFixed(1);
  var IDS = Object.keys(CARGO);
  var LUG_H = { mri: 0.93, trans: 0.6 };
  var TOP = 26;
  function cargo(root, still2) {
    const svg = root.querySelector(".cargo-stage");
    const tabs = [...root.querySelectorAll("[role=tab]")];
    const list = root.querySelector("[role=tablist]");
    const out = (n) => root.querySelector(`[data-out=${n}]`);
    const cars = root.querySelector(".cars");
    const go2 = root.querySelector("[data-carry]");
    let wide, W, H, S, floorY, travel;
    let items = [];
    let chosen = CARGO.mri;
    let raf = 0;
    let prev = 0;
    let acc = 0;
    let seen = false;
    let started = still2;
    let floorP, beamP, manG;
    function make(c) {
      const k = c.t / 58;
      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.innerHTML = `<g class="c-wire"><path/><path/></g><g class="c-load">${MACHINES[c.art].art}</g>`;
      const o = { c, m: MACHINES[c.art], g, art: g.children[1], wire: g.children[0].children, t: 9, from: 0, x: 0 };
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
        svg.innerHTML = '<path class="c-floor"/><g class="c-person"></g><g></g><path class="c-beam"/>';
        floorP = svg.children[0];
        manG = svg.children[1];
        beamP = svg.children[3];
        manG.innerHTML = PERSON;
        items = (wide ? IDS.map((i2) => CARGO[i2]) : [chosen]).map(make);
        items.forEach((o) => {
          svg.children[2].appendChild(o.g);
          if (still2 && o.c === chosen) o.body.rest();
          else o.on = false;
        });
        if (still2) items.forEach((o) => o.on = o.c === chosen);
      }
      if (wide) {
        floorY = H - 128 * (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--wk")) || 1);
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
        floorY = H - 40;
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
        for (const o of items) s += o.body.tension * o.body.stretch * (wide ? 0.62 : 1) * beamShape(x / W, o.x / W);
        return s;
      };
      let d = `M0 0H${W}V${TOP - 8}`;
      for (let k = 48; k >= 0; k--) d += `L${f3(W * k / 48)} ${f3(TOP + sag(W * k / 48))}`;
      beamP.setAttribute("d", d + "Z");
      const fl = (x) => {
        let s = 0;
        for (const o of items) {
          const half = o.m.w * S / 2;
          if (o.body.x > 0) s += o.body.x * floorShape(x, o.x - half, o.x + half, 46);
        }
        return s;
      };
      d = `M0 ${H}V${f3(floorY + fl(0))}`;
      const n = Math.round(W / 8);
      for (let k = 1; k <= n; k++) d += `L${f3(W * k / n)} ${f3(floorY + fl(W * k / n))}`;
      floorP.setAttribute("d", d + `V${H}Z`);
      for (const o of items) {
        const b = o.body;
        const base = floorY + b.x;
        o.art.setAttribute("transform", `translate(${f3(o.x)} ${f3(base)}) scale(${S.toFixed(4)})`);
        o.m.lug.forEach((l, k) => {
          const x = o.x + l * S;
          const y0 = TOP + sag(x) - 2;
          const y1 = base - o.m.h * S * (LUG_H[o.c.art] || 0.985);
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
      out("car").textContent = n;
      out("size").textContent = c.size;
      out("men").textContent = c.men;
      out("time").textContent = c.time;
      out("note").textContent = c.note;
      out("name").textContent = c.name;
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
    new IntersectionObserver((es) => {
      seen = es[0].isIntersecting;
      if (still2 || !seen) return;
      if (!started) {
        started = true;
        send();
      }
      run();
    }, { threshold: 0.4 }).observe(svg);
    addEventListener("resize", () => {
      layout();
      if (started && !still2) send();
      draw(0);
      run();
    });
  }

  // src/swing.js
  function hang(root, still2) {
    const items = [...root.querySelectorAll(".tool")].map((e, k) => ({
      e,
      g: e.querySelector(".swing"),
      a: 0,
      v: 0,
      w: 2 * Math.PI * (0.62 - k * 0.03)
    }));
    if (still2) return;
    let raf = 0;
    let prev = 0;
    let seen = false;
    function tick(now) {
      raf = 0;
      const dt = Math.min(0.03, prev ? (now - prev) / 1e3 : 0.016);
      prev = now;
      let busy = false;
      for (const o of items) {
        o.v += (-o.w * o.w * o.a - 0.75 * o.v) * dt;
        o.a += o.v * dt;
        if (Math.abs(o.a) > 0.02 || Math.abs(o.v) > 0.05) busy = true;
        o.g.style.transform = `rotate(${o.a.toFixed(3)}deg)`;
      }
      if (busy && seen) raf = requestAnimationFrame(tick);
      else prev = 0;
    }
    const go = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const push = (o, n) => {
      o.v = Math.max(-34, Math.min(34, o.v + n));
      go();
    };
    items.forEach((o) => {
      o.e.addEventListener("pointermove", (e) => {
        if (e.pointerType === "mouse") push(o, -e.movementX * 0.55);
      });
      o.e.addEventListener("pointerdown", (e) => {
        const b = o.e.getBoundingClientRect();
        push(o, e.clientX < b.left + b.width / 2 ? -20 : 20);
      });
    });
    new IntersectionObserver((es) => {
      seen = es[0].isIntersecting;
      if (seen) items.forEach((o, k) => push(o, (k % 2 ? 1 : -1) * (7 + k)));
    }, { threshold: 0.15 }).observe(root);
  }
  function plumb(root, still2) {
    const svg = root.querySelector(".plumb");
    const line = svg.querySelector("path");
    const bob = svg.querySelector("g");
    const rows = [...root.querySelectorAll(".hour")];
    let raf = 0;
    let a = 0;
    let v = 0;
    let y = 0;
    let lastY = 0;
    let prev = 0;
    let near = null;
    function tick(now) {
      raf = 0;
      const r = root.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) {
        prev = 0;
        return;
      }
      const dt = Math.min(0.03, prev ? (now - prev) / 1e3 : 0.016);
      prev = now;
      const goal = Math.max(60, Math.min(r.height - 90, innerHeight * 0.5 - r.top));
      y += (goal - y) * Math.min(1, dt * 7);
      const sp = (y - lastY) / Math.max(4e-3, dt);
      lastY = y;
      if (!still2) {
        v += (-26 * a - 1.5 * v + Math.max(-900, Math.min(900, sp)) * 0.055) * dt;
        a += v * dt;
      }
      const x = 40 + Math.max(-30, Math.min(30, a * 7));
      line.setAttribute("d", `M40 0Q40 ${(y * 0.5).toFixed(1)} ${x.toFixed(2)} ${y.toFixed(1)}`);
      bob.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(1)}) rotate(${(-(x - 40) * 0.5).toFixed(2)})`);
      let best = null;
      let min = 1e9;
      const at = r.top + y + 40;
      for (const e of rows) {
        const b = e.getBoundingClientRect();
        const d = Math.abs(b.top + 50 - at);
        if (d < min) {
          min = d;
          best = e;
        }
      }
      if (best !== near) {
        if (near) near.classList.remove("now");
        best.classList.add("now");
        near = best;
      }
      if (Math.abs(goal - y) > 0.2 || Math.abs(a) > 4e-3 || Math.abs(v) > 0.01) go();
      else prev = 0;
    }
    const go = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    addEventListener("scroll", go, { passive: true });
    addEventListener("resize", go);
    go();
  }

  // src/pay.js
  var BASE = { lifter: 24e4, crane: 29e4, planner: 28e4 };
  function pay(root) {
    const sum = root.querySelector("[data-sum]");
    const base = root.querySelector("[data-base]");
    const extra = root.querySelector("[data-extra]");
    const go = root.querySelector("[data-carry]");
    const yen = (n) => n.toLocaleString("ja-JP");
    function calc() {
      const job = root.querySelector("[name=job]:checked").value;
      const q = [...root.querySelectorAll("[name=q]:checked")];
      const add = q.reduce((a, b) => a + Number(b.dataset.yen), 0);
      base.textContent = yen(BASE[job]);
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
  all("[data-tool]").forEach((e) => e.innerHTML = TOOLS[e.dataset.tool]);
  if ($(".tools")) hang($(".tools"), still);
  if ($(".day")) plumb($(".day"), still);
  if ($(".pay")) pay($(".pay"));
  if ($(".corner")) corner($(".corner"), still);
  if ($("form.entry")) form($("form.entry"));
  var bar = $(".bar");
  var first = $(".hero");
  new IntersectionObserver((es) => {
    const past = !es[0].isIntersecting && es[0].boundingClientRect.bottom < 100;
    bar.classList.toggle("show", past);
    bar.inert = !past;
  }, { rootMargin: "-90px 0px 0px" }).observe(first);
  var menu = $(".menu");
  var from = null;
  function openMenu(e) {
    from = e.currentTarget;
    menu.showModal();
  }
  all("[data-menu]").forEach((b) => b.addEventListener("click", openMenu));
  menu.querySelector(".close").addEventListener("click", () => menu.close());
  menu.addEventListener("close", () => from && from.focus());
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
