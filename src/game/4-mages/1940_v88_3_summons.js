/* ===== 1940_v88_3_summons.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== The summons and the monsters, in their materials ===== */
/* a palette's colours → materials */
function pal89(list, def, glowMat) {
  const L = list.map(([c, m]) => { const l = Math.hypot(c[0], c[1], c[2]) || 1; return [c[0] / l, c[1] / l, c[2] / l, l, m]; });
  return { fn: (c, e) => {
    if (e >= 0.55) return glowMat || MAT89.glow;
    const l = Math.hypot(c[0], c[1], c[2]) || 1, x = c[0] / l, y = c[1] / l, z = c[2] / l; let best = def, bd = 0.05;
    for (const p of L) { const d = (x - p[0]) ** 2 + (y - p[1]) ** 2 + (z - p[2]) ** 2 + 0.06 * Math.log(l / p[3]) ** 2; if (d < bd) { bd = d; best = p[4]; } }
    return best; } };
}
/* a monster's build in its materials, with its own dice and rounder shapes: its builder calls this first, and puts back what it returns
   in its finally (Object.assign(MB89, back)). v2.15: the five builders were wrapped from here; each now sets its own, in its own piece */
function setMat89(seed, list, def, glowMat) {
  const back = Object.assign({}, MB89); Object.assign(MB89, { mat: 0, auto: pal89(list, def, glowMat), rng: mulberry32(seed), det: 0, seg: 1.5, smooth: 1 });
  return back;
}
//# sourceURL=game/4-mages/1940_v88_3_summons.js
