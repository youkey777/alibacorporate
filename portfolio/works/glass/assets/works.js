/* 作品の形・色・値段。器の形は「高さの割合→半径（1=10cm）」で書く */
(function (root) {
  'use strict';
  var W = {
    minawa: {
      name: '水輪', kana: 'みなわ', kind: '鉢', price: 28600, stock: 2, weeks: 6,
      size: '径 27cm・高さ 9.5cm', weight: '1.4kg', use: '果物、そうめん、水を張って花を一輪',
      shadow: '石を落とした水面のような、輪の影', best: '昼の南窓', time: 11.2, view: 3.5, look: 34,
      H: 0.95, R: [[0, .5], [.12, .66], [.35, .94], [.65, 1.19], [1, 1.35]], wall: .075, base: .07, yb: .13, kr: .07,
      fl: [9, .016, .006, 1.6, 0, 0], ring: [5, .02], wob: .008,
      c0: [.62, .17, .16], c1: [.30, .06, .07]
    },
    hanakage: {
      name: '花影', kana: 'はなかげ', kind: '花器', price: 48400, stock: 1, weeks: 8,
      size: '口径 17cm・高さ 19cm', weight: '1.8kg', use: '枝もの、芍薬など重い花',
      shadow: '開いた花びらのように、広がる影', best: '朝の東窓', time: 8.4, view: 3.1, look: 24,
      H: 1.9, R: [[0, .47], [.14, .52], [.34, .46], [.55, .47], [.78, .62], [1, .86]], wall: .085, base: .16, yb: .24, kr: .075,
      fl: [10, .072, .05, .9, .7, 0], ring: [0, 0], wob: .006,
      c0: [.06, .20, .14], c1: [.05, .78, .42]
    },
    komore: {
      name: '木漏れ', kana: 'こもれ', kind: '杯', price: 9900, stock: 14, weeks: 4,
      size: '口径 8.6cm・高さ 10cm', weight: '290g', use: '麦茶、冷酒、ロックの一杯',
      shadow: '葉のすきまからこぼれる、粒の影', best: '夕方の西窓', time: 16.1, view: 1.75, look: 27,
      H: 1.02, R: [[0, .355], [.15, .375], [.5, .405], [1, .435]], wall: .045, base: .075, yb: .13, kr: .042,
      fl: [12, .075, 0, 7.5, .8, 1], ring: [0, 0], wob: .004,
      c0: [1.5, .28, .85], c1: [.42, .06, .22]
    },
    yunagi: {
      name: '夕凪', kana: 'ゆうなぎ', kind: '花器', price: 63800, stock: 1, weeks: 10,
      size: '胴径 12cm・高さ 26cm', weight: '2.3kg', use: '床の間、玄関。何も挿さなくても',
      shadow: '帯がほどけるように、ねじれて伸びる影', best: '夕方の西窓', time: 16.6, view: 3.7, look: 20,
      H: 2.6, R: [[0, .45], [.12, .54], [.34, .62], [.6, .50], [.82, .37], [1, .43]], wall: .08, base: .2, yb: .28, kr: .07,
      fl: [7, .085, .06, 5.6, .2, 0], ring: [0, 0], wob: .006,
      c0: [.10, .85, 2.4], c1: [.05, .30, 1.0]
    },
    hitotsubu: {
      name: 'ひと粒', kana: 'ひとつぶ', kind: '文鎮', price: 13200, stock: 8, weeks: 3,
      size: '径 9cm・高さ 7.5cm', weight: '980g', use: '手紙の重し、窓辺の置きもの',
      shadow: '光が一点に集まる、しずくの影', best: '夜の灯り', time: 19.8, view: 1.65, look: 26,
      H: .76, ball: .45, R: null, wall: .1, base: 0, yb: 1.6, kr: .03,
      fl: [5, .02, 0, 3.0, 0, 0], ring: [0, 0], wob: .014,
      c0: [.75, .18, .05], c1: [.30, .10, .03]
    },
    sasame: {
      name: '細雨', kana: 'ささめ', kind: '一輪挿し', price: 17600, stock: 5, weeks: 5,
      size: '胴径 9cm・高さ 21cm', weight: '520g', use: '庭の花を一本だけ',
      shadow: '細い線が何本も走る、雨の影', best: '夜の灯り', time: 19.4, view: 3.0, look: 22,
      H: 2.1, R: [[0, .35], [.1, .43], [.26, .455], [.42, .31], [.56, .17], [.72, .135], [.9, .15], [1, .2]], wall: .05, base: .13, yb: .2, kr: .045,
      fl: [22, .03, .024, .5, .4, 0], ring: [0, 0], wob: .005,
      c0: [.42, .62, .18], c1: [.18, .30, .08]
    }
  };
  root.KAGE_COLORS = {
    mizu: ['みず', [.62, .17, .16], [.30, .06, .07], '#8fcfd0'], sakura: ['さくら', [.06, .20, .14], [.05, .78, .42], '#e9aeb9'],
    wakaba: ['若葉', [1.5, .28, .85], [.42, .06, .22], '#6fbf96'], kohaku: ['琥珀', [.10, .85, 2.4], [.05, .30, 1.0], '#e39a3b'],
    sumire: ['すみれ', [.42, .62, .18], [.18, .30, .08], '#a893cf'], suki: ['透き', [.09, .05, .06], [.05, .03, .04], '#e3ebea']
  };
  var C = { yunagi: ['kohaku', 'sumire', 'suki'], minawa: ['mizu', 'wakaba', 'suki'], hanakage: ['sakura', 'mizu', 'suki'], komore: ['wakaba', 'kohaku', 'suki'], sasame: ['sumire', 'sakura', 'suki'], hitotsubu: ['mizu', 'kohaku', 'suki'] };
  for (var k in C) W[k].colors = C[k];
  root.KAGE_WORKS = W;
  root.KAGE_ORDER = ['yunagi', 'minawa', 'hanakage', 'komore', 'sasame', 'hitotsubu'];
  /* 溶けた玉が器になるまで */
  root.KAGE_MAKING = [
    { view: 3.0, H: .92, ball: .5, R: null, wall: .1, base: 0, yb: 1.9, kr: .03, fl: [5, .01, 0, 1, 0, 0], ring: [0, 0], wob: .02, c0: [.1, .5, .9], c1: [.1, .5, .9], hot: 1 },
    { view: 3.0, H: 1.35, ball: .62, R: null, wall: .13, base: .06, yb: .2, yt: 1.2, kr: .1, fl: [10, .02, 0, .9, .3, 0], ring: [0, 0], wob: .014, c0: [.1, .4, .7], c1: [.1, .4, .7], hot: .72 },
    { view: 3.0, H: 1.8, R: [[0, .46], [.15, .54], [.4, .55], [.65, .52], [.85, .45], [1, .40]], wall: .1, base: .14, yb: .24, kr: .08, fl: [10, .07, .03, .9, .6, 0], ring: [0, 0], wob: .008, c0: [.1, .3, .4], c1: [.1, .35, .4], hot: .34 },
    null
  ];
  root.KAGE_MAKING[3] = Object.assign({}, W.hanakage, { view: 3.0 });
})(typeof window !== 'undefined' ? window : globalThis);
