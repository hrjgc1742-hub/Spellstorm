/* ===== 0490_v20_calmer-more-physical-effects.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Calmer, more physical effects ===== */

/* (the wrappers that thinned sprites, ground shapes, particles, bursts, flashes, debris and spikes are folded into those…) */
function fqKeep20(x, y, z, R, r, g, b, a, shape) { flatQuad0(x, y, z, R, r, g, b, a, shape); }

/* an explosion: a quick fireball of the element's colour, a few sparks and a little smoke */
function fxExplosion(x, y, z, R, col, col2) {
  if (hyp(x - cam.x, z - cam.z) > 190) return;
  const n = Math.round(6 + R * 2.5);
  look83(() => {   /* (only seen: the look dice) */
  for (let i = 0; i < n; i++) { const c = col2 && i % 3 === 0 ? col2 : col, u = rnd(-1, 1), th = rnd(0, TAU), s = Math.sqrt(1 - u * u), v = rnd(2, 5) * R / 3; part0(x, y, z, Math.cos(th) * s * v, Math.abs(u) * v * 0.8 + 1, Math.sin(th) * s * v, rnd(0.3, 0.6), rnd(0.4, 0.8) * R / 3.5, 0.08, c[0], c[1], c[2], 0.8, 0, 2); }
  for (let i = 0; i < 3 + R; i++) part0(x + rnd(-1, 1) * R * 0.3, y + rnd(0, 1), z + rnd(-1, 1) * R * 0.3, rnd(-1.5, 1.5), rnd(1, 3), rnd(-1.5, 1.5), rnd(1.2, 2), R * 0.25, R * 0.6, 0.26, 0.23, 0.22, 0.4, -0.4, 1.2, true);
  });
  part0(x, y, z, 0, 0, 0, 0.18, R * 0.7, R * 1.1, mixc(col, [1, 1, 1], 0.4)[0], mixc(col, [1, 1, 1], 0.4)[1], mixc(col, [1, 1, 1], 0.4)[2], 0.55, 0, 0);
  G.rings.push({ x, y: y + 0.25, z, t: 0, life: 0.35, R: R * 0.9, col });
}
/* (the calm Arcane, Fire and Frost effects now live in the VFX18 table) */

/* ---------- a charge is a light at the weapon, nothing more ---------- */
const ElementCharge94 = {
  draw(m) {
    const c = clamp(m.chg || 0, 0, 1); if (!(c > 0) || m.state !== 'alive' || m.isMon || m.dist > 75 || !m.tip) return;
    if (iceChg87(m)) return; const sp = SP[m.load && m.load[m.chgSlot || 'basic']], el = sp && sp.el || 'arcane', t = m.tip, col = ELEM[el].col, hot = mixc(col, [1, 1, 1], 0.55), pulse = m.lz85 ? 1 : 0.9 + 0.1 * Math.sin(G.time * 8), s = (0.12 + 0.24 * c) * pulse;
    sprite0(t.x, t.y, t.z, s, hot[0], hot[1], hot[2], 0.45 + 0.45 * c);
    if (!tick18(m, 'chg94')) return;
    const h = m.handR || t, dir = { x: t.x - h.x, y: t.y - h.y, z: t.z - h.z }, dl = hyp3(dir.x, dir.y, dir.z) || 1; dir.x /= dl; dir.y /= dl; dir.z /= dl;
    if (el === 'fire') EnvironmentFX18.trail({ element: 'fire', x: t.x, y: t.y, z: t.z, range: 75, args: [t.x, t.y, t.z, 0.55 + c] });
    else if (el === 'storm') { const a = m.prong89 && m.prong89[0] || h, b = m.prong89 && m.prong89[1] || t; beam(a.x, a.y, a.z, b.x, b.y, b.z, 0.012 + 0.025 * c, 0.72, 0.9, 1, 0.8 + 0.2 * c, 0, 1, true); }
    else if (el === 'nature') vp18(t.x, t.y, t.z, fxr83(-0.25, 0.25), fxr83(0.25, 0.8), fxr83(-0.25, 0.25), 0.8, 0.08 + 0.05 * c, 0.04, C18.leaf, C18.leafEnd, 0.9, 1, 1, 10, true, 0, PF_FLUT);
    else if (el === 'shadow') vp18(t.x + fxr83(-0.2, 0.2), t.y, t.z + fxr83(-0.2, 0.2), (t.x - h.x) * 2, 0.25, (t.z - h.z) * 2, 0.8, 0.12, 0.35, C18.dark, C18.darkEnd, 0.65, 0, 1, 7, true, 0, PF_CURL);
    else if (el === 'light') beam(h.x, h.y, h.z, t.x + dir.x * (0.3 + c), t.y + dir.y * (0.3 + c), t.z + dir.z * (0.3 + c), 0.018 + 0.02 * c, 1, 0.94, 0.65, 0.65, 0, 1);
    else if (el === 'wind') EnvironmentFX18.trail({ element: 'wind', x: t.x, y: t.y, z: t.z, range: 75, args: [t.x, t.y, t.z, 0.55 + c, dir.x, dir.y, dir.z] });
    else if (el === 'water') EnvironmentFX18.trail({ element: 'water', x: t.x, y: t.y, z: t.z, range: 75, args: [t.x, t.y, t.z, 0.55 + c, dir.x, dir.y, dir.z] });
    else if (el === 'earth') { const a = fxr83(0, TAU), r = 0.35 + 0.25 * c; vp18(t.x + Math.cos(a) * r, t.y - 0.2, t.z + Math.sin(a) * r, -Math.cos(a) * 0.7, 0.6, -Math.sin(a) * 0.7, 0.65, 0.07, 0.03, C18.rock, C18.rockEnd, 1, 5, 0.5, 13, true, 0, PF_GND); for (let i = 0; i < 2; i++) { const o = G.time * 5.2 + i * Math.PI, rr = 0.28 + 0.18 * (1 - c); sprite0(t.x + Math.cos(o) * rr, t.y + 0.08 * Math.sin(o * 2), t.z + Math.sin(o) * rr, 0.09 + 0.05 * c, C18.rock[0], C18.rock[1], C18.rock[2], 0.85, false, 13); } }
    else { const a = G.time * (8 + 16 * c), r = 0.18 + 0.16 * c; sprite0(t.x + Math.cos(a) * r, t.y + Math.sin(a * 1.3) * r, t.z + Math.sin(a) * r, 0.06, hot[0], hot[1], hot[2], 0.9); }
  },
  release(m, slot, c) { if (!m || slot !== 'basic' || !(c > 0) || !m.load) return; const el = SP[m.load.basic] && SP[m.load.basic].el; if (!el) return; m.relKick94 = G.time + 0.45; pulse949(m, el, 1.6); }   /* (— no burst at the tip: the weapon opens wide a moment and its head swells: pulse949) */
};
function chargeGlow20(m) { return ElementCharge94.draw(m); }   /* (each element's own charge look; the old white glow is gone) */
//# sourceURL=game/6-spells/0490_v20_calmer-more-physical-effects.js
