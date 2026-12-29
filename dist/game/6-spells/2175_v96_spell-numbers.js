/* ===== 2175_v96_spell-numbers.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The spell sheets' numbers — measured, not typed (tests/num96.mjs; written by tools/num96.py) ===== */
const NUM96 = {
  arcane: { hit: [17, 1, 1], miss: [4.25, 1, 1], echo: [4.25, 1, 1], lz: [45.333, 1, 1], lzEnd: [64.222, 1, 1], lzE: [54.4, 1, 1], lzEndE: [77.067, 1, 1], pace: [0.317, 0, 0], bite: [5, 1, 0], biteTot: [30, 1, 0], boom: [90, 1, 0], boomE: [90, 1, 0], utot: [120, 1, 0] },   /* ×BAL991.arcane(1.07) => tap 18.19, echo 4.55 (25%), beam 48.51→68.72 (+20%: 58.21→82.46); BH97: 6×5=30 + 90=120 */
  fire: { hit: [23.526, 1, 1], burn: [1, 1, 0.5], burnT: [4, 1, 0.5], ft: [31.367, 1, 1], pace: [0.317, 0, 0], mini: [16, 1, 0], met: [110, 1, 0], wave: [18, 1, 0], utot: [128, 1, 0] },   /* ×1.07: hit 25.17, ft 33.56; passive 2/s×2s=4; mini 16, giant 110+18=128 */
  frost: { hit: [20, 1, 1], pace: [0.317, 0, 0], crys: [33.6, 1, 1], wave: [30, 1, 0], snow: [2, 1, 0], tap: [28, 1, 0], utot: [126, 1, 0] },   /* ×0.82: hit 16.4, block 27.55; field 30+40+2×28=126 */
  storm: { hit: [19.716, 1, 1], pace: [0.217, 0, 0], bolt: [42.586, 1, 1], spear: [9.53, 1, 0.15], strike: [5, 1, 0], zeus: [10.5, 1, 0], utot: [121, 1, 0] },   /* ×0.90: tap 17.74, sky bolt 38.33; 10 s storm ~121 */
  nature: { hit: [18.688, 1, 1], pace: [0.317, 0, 0], treeHp: [50, 0, 0], treeDmg: [7, 1, 1], spirit: [9, 0, 0], utot: [63, 0, 0] },
  shadow: { hit: [20.72, 1, 1], pace: [0.317, 0, 0], cur0: [0.5, 1, 0.2], cur1: [2.5, 1, 0.8], hold: [44.078, 1, 1], rlhit: [28.72, 1, 1], drain: [0.5, 1, 1], dome: [4, 1, 0], claw: [6, 1, 0], lich: [12, 1, 0], utot: [802.25, 1, 0] },   /* curse 1/s→5/s = 0.5→2.5 per 0.5 s */
  light: { hit: [14.002, 1, 1], pace: [0.317, 0, 0], sb: [2.509, 1, 0], sbT: [27.601, 1, 0], sword: [12, 1, 1], judge: [40, 1, 0], jsword: [40, 1, 0] },
  wind: { hit: [23, 1, 1], pace: [0.383, 0, 0], hold: [26.91, 1, 1], tor: [2, 1, 0], rock: [9, 1, 0], utot: [147, 1, 0] },   /* mini-nado at c>=0.6: 0.7×38.443 = 26.91 */
  water: { hit: [20, 1, 1], pace: [0.317, 0, 0], near: [6, 1, 2.1], far: [28, 1, 2.1], tor: [23.333, 1, 1], rainheal: [18, 0, 0], wave: [40, 1, 0], waveF: [60, 1, 0], drg: [8, 1, 0], utot: [151, 1, 0] },   /* tor ×1.12 = 26.13; wave 40 dry / 60 fed */
  earth: { hit: [23.88, 1, 1], pace: [0.317, 0, 0], ash: [11.94, 1, 1], hold: [49.517, 1, 1], hash: [24.758, 1, 1], aval: [8, 1, 1], qs: [4, 1, 0], sink: [30, 1, 0], worm: [28, 1, 0], utot: [380.756, 1, 0] },
};
//# sourceURL=game/6-spells/2175_v96_spell-numbers.js
