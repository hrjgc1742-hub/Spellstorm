/* ===== 1530_v84_4_the-right-click-s-turn.js · 6 Spell Engine ===== */ 'use strict';
/* ===== the right click: no mana, and its cooldown starts when it ends ===== */
const RCD844 = { p6echo: 9, p6orbit: 6, p6frost: 30, overcharge: 9, regrowth: 10, p6dorb: 7, holyShield: 9 /* Radiance (was Holy Shield's 13) */, tailwind: 9, healingRain: 9 /* the rain lasts 12 s — up 57% of the time, under the 60% the right clicks keep to (was 8) */, stoneWall: 10 };
const LK844 = { arcane: 1.16, fire: 1.25, frost: 1.18, storm: 1.20, nature: 1.16, shadow: 1.16, light: 1.11, wind: 1.11, water: 1.20, earth: 1.16 };   /* balanced tap mana scaling */
for (const el in BOOK38) {
  const r = SP[BOOK38[el].r], l = SP[BOOK38[el].l];
  if (r && RCD844[BOOK38[el].r] > 0) { r.cost = 0; r.cd = RCD844[BOOK38[el].r] / (isP66(BOOK38[el].r) ? 1 : 0.8); }   /* (a classic right click recharges 20% faster — the Wand rule, castSlotRun: this is the real one) */
  if (l && LK844[el]) l.cost *= LK844[el];
}
/* the seconds a mage's right click spell still runs (0: it is over, or it is over at once) */
function rLeft844(m) {
  const id = m && m.load && m.load.combo; if (!id || m.state !== 'alive') return 0;
  switch (id) {
    case 'p6orbit': return m.fskinT > G.time ? m.fskinT - G.time : 0;   /* (Fireskin burning around you) */
    case 'p6echo': return m.echo27 > G.time ? m.echo27 - G.time : 0;   /* (Echo running: 2120) */
    case 'p6dorb': { const O = m.dorb76; return O && !O.done && O.t < O.life ? O.life - O.t : 0; }
    case 'overcharge': return m.overT > 0 ? m.overT : 0;   /* (Energize running) */
    case 'regrowth': return m.seedRegenT > G.time ? m.seedRegenT - G.time : 0;   /* (Seed regen running) */
    case 'holyShield': return m.rad88 > G.time ? m.rad88 - G.time : 0;   /* (Radiance shining) */
    case 'tailwind': return m.dash78 && m.dashT > 0 ? m.dashT : 0;   /* (the dash; the barrier is a passive) */
    case 'healingRain': { let t = 0; for (const Z of G.zones) if (Z.k === 'wrain88' && Z.owner === m && Z.t < Z.life && !Z.gone) t = Math.max(t, Z.life - Z.t); return t; }   /* (the rain, 12 s) */
    case 'stoneWall': return skinOn78(m) ? m.skin78.end - G.time : 0;
  }
  return 0;
}
/* the cooldown waits while the spell runs (updateStatus) */
function rHeld844(m) { return m.cd.combo > 0 && rLeft844(m) > 0; }
/* the right click's button while its spell runs */
let RMX844 = 0;   /* (the longest the running spell has had left since it began: the ring's full length — kept off the mage: the HUD's own) */
function rRing844(p, x, y, S) {
  const t = rHeld844(p) ? rLeft844(p) : 0; if (!(t > 0)) { RMX844 = 0; return false; }
  const mx = RMX844 = Math.max(RMX844, t), f = clamp(t / mx, 0, 1), col = ELEM[bookOf38(p)].col, cx = x + S / 2, cy = y + S / 2;   /* (v2.14: on a box — its colour inside, a line along its foot draining) */
  hx.save(); rrPath9410(hx, x, y, S, S, S * 0.09); hx.clip(); const g = hx.createRadialGradient(cx, cy, S * 0.12, cx, cy, S * 0.78); g.addColorStop(0, cssCol(col, 0)); g.addColorStop(1, cssCol(col, 0.34)); hx.fillStyle = g; hx.fillRect(x, y, S, S);
  hx.fillStyle = cssCol(mixc(col, [1, 1, 1], 0.3), 0.95); hx.fillRect(x, y + S - 3, S * f, 3); hx.restore();
  return true;
}
/* the right click's card on the equipment page (tipTxt54) */
function rCard844(p) {
  const id = p.load.combo, g = RCD844[id], cd = realCd77(p, 'combo'), sec = v => (Math.round(v * 10) / 10) + ' s';   /* (as tipTxt54 writes seconds) */
  if (id === 'p6frost') return 'Passive always on · tap: no mana, 30 s cooldown';
  if (PAS87[id] || pasR88(p)) return 'Always on · no mana, no cooldown';   /* (and Wind's barrier at Step I) */
  return !(g > 0) ? `${Math.round(SP[id].cost)} mana · ready every ${sec(cd)}` : `No mana · ready ${sec(cd)} after it ends`;
}
//# sourceURL=game/6-spells/1530_v84_4_the-right-click-s-turn.js
