/* ===== 0520_charms.js · 6 Spell Engine ===== */ 'use strict';
/* ===== charms (hold, then let go) ===== */
/* (the Wand's icicles over your head while it charges are gone — Ice's charge grows its own giant crystal over your head,…) */
/* (the pebbles and rocks a charm shows while it charges) */
SOLID15.push(function () {
  for (const m of G.mages) {
    if (m.state !== 'alive' || m.dist > 80 || !(m.chg > 0) || m.hold15 !== 'charm' || weaponOf(m) !== 'wand') continue;
    const f = HOLDS34[cid34(m)]; if (f) f(m, m.chg);
  }
});
HOLDS34.stoneBullet = function (m, c) { const t = tip34(m), s = 0.08 + 0.32 * c; instYaw15('rock', t.x, t.y, t.z, s, G.time * 2, G.time * 1.3, 0, [0.5, 0.44, 0.37], 0); };
/* (and the particles: earth gathering at the wand) */
HOLD34.stoneBullet = function (m, c) { const t = tip34(m); for (let i = 0; i < 2; i++) { const a = rnd(0, TAU), r = rnd(1.5, 2.6), x = m.pos.x + Math.cos(a) * r, z = m.pos.z + Math.sin(a) * r, y = gy19(x, z, m.pos.y) + 0.2, T = rnd(0.35, 0.5); vp18(x, y, z, (t.x - x) / T, (t.y - y) / T, (t.z - z) / T, T, 0.14, 0.06, C18.rock, C18.rockEnd, 1, 0, 0, 13, true); } };
function fxHold34() {
  for (const m of G.mages) {
    if (m.state !== 'alive' || m.dist > VFX_D18 || !(m.chg > 0) || m.hold15 !== 'charm' || weaponOf(m) !== 'wand' || !tick18(m, 'tkH34')) continue;
    const f = HOLD34[cid34(m)]; if (f) f(m, m.chg);
  }
}

/* Lumos Maxima: light blasts every foe within 11 m */

/* the spells' own words (the Forge tiles and tooltips) */
Object.assign(SP.lightBolt, { desc: 'Light is instant: it strikes the moment you cast — no dodging, a little less damage', spd: 999 });
//# sourceURL=game/6-spells/0520_charms.js
