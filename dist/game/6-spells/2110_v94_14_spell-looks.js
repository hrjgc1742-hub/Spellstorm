/* ===== 2110_v94_14_spell-looks.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Every spell shows what it is called ===== */

/* ---------- Lifeseed: the seed and its sprout ---------- */
const SEED9414 = { grow: 0.9, wither: 0.6, seed: [0.62, 1, 0.66], dry: [0.78, 0.64, 0.36], mote: [0.55, 1, 0.66], reach: 14 };
/* where the sprout stands: beside you */
function seedSpot9414(E) {
  if (E.sx9414 === undefined) { const m = E.m, a = (m ? m.yaw : 0) - 0.75;   /* (facing +z, a mage's right is -x) */ E.sx9414 = E.x + Math.sin(a) * 0.95; E.sz9414 = E.z + Math.cos(a) * 0.95; }
  return E;
}
function seedGrow9414(E) {   /* 0-1: how far the sprout has grown (it withers over the heal's last 0.6 s) */
  const L = NAT76.dur, g = clamp(E.t / SEED9414.grow, 0, 1), w = clamp((E.t - (L - SEED9414.wither)) / SEED9414.wither, 0, 1);
  return { g: (1 - (1 - g) * (1 - g) * (1 - g)) * (1 - 0.8 * w), w };
}
SOLID15.push(far => {
  if (!G.p66) return;
  for (const E of G.p66) {
    if (E.k !== 'seed76' || E.t >= NAT76.dur || hyp(E.x - cam.x, E.z - cam.z) > Math.min(far, 80)) continue;
    const S = seedGrow9414(E); if (S.g <= 0.01) continue;
    seedSpot9414(E); const x = E.sx9414, z = E.sz9414, gy = groundAt(x, z, E.y + 2), sw = Math.sin(G.time * 2.1 + E.sd) * 0.07 * (1 - S.w);
    instYaw15('ball', x, gy + 0.02 - 0.05 * Math.min(1, E.t * 3), z, 0.08, E.sd, 0, 0, SEED9414.seed, 0.9 * (1 - S.w));   /* the seed, sinking in */
    const tint = S.w > 0 ? mixc([1, 1, 1], SEED9414.dry, S.w) : [1, 1, 1], e = 0.12 * (1 - S.w);
    instYaw15('vine21', x, gy - 0.03, z, 0.46 * S.g, E.sd, sw - 0.25 * S.w, sw * 0.6, tint, e);   /* the sprout curling up (about 0.8 m) */
    instYaw15('vine21', x, gy - 0.03, z, 0.3 * S.g, E.sd + 2.3, -sw * 0.8 - 0.2 * S.w, -sw * 0.5, tint, e);   /* and a second, smaller shoot */
  }
});
function seedDraw9414(far) {
  if (!G.p66) return;
  const C = SEED9414.mote;
  for (const E of G.p66) {
    if (E.k !== 'seed76' || E.t >= NAT76.dur || !E.m || E.m.state !== 'alive' || hyp(E.x - cam.x, E.z - cam.z) > Math.min(far, 80)) continue;
    const S = seedGrow9414(E), f = clamp(Math.min(E.t * 3, (NAT76.dur - E.t) / SEED9414.wither), 0, 1); if (f <= 0) continue;
    seedSpot9414(E); const x = E.sx9414, z = E.sz9414, gy = groundAt(x, z, E.y + 2), m = E.m;
    sprite0(x, gy + 0.12, z, 0.5, C[0], C[1], C[2], 0.32 * f * (0.8 + 0.2 * Math.sin(G.time * 4 + E.sd)), false, 0);   /* its glow */
    const top = gy + 0.5 * S.g, dx = m.pos.x - x, dz = m.pos.z - z, d = hyp(dx, dz); if (d > SEED9414.reach) continue;
    const ty = m.pos.y + 1.0;
    for (let i = 0; i < 6; i++) {   /* life flowing from the seed to you: motes along an arc */
      const u = (G.time * 0.85 + i / 6 + E.sd) % 1, arc = Math.sin(u * Math.PI);
      sprite0(x + dx * u, top + (ty - top) * u + arc * (0.35 + 0.08 * d), z + dz * u, 0.1 + 0.03 * arc, C[0], C[1], C[2], 0.8 * f * arc, false, 0);
    }
  }
}

/* ---------- Spotlight's pool of light (it was a ring at the feet: 1110) ---------- */
function spotPool9414(far) {
  for (const q of G.mages) {
    if (!lit77(q) || hyp(q.pos.x - cam.x, q.pos.z - cam.z) > far) continue;
    const k = Math.max(0.05, Math.min(1, (G.time - (q.spotT077 || 0)) * 4, (q.spot77 - G.time) * 2)), gy = q.isMon ? q.pos.y : groundAt(q.pos.x, q.pos.z, q.pos.y + 1), R = 1.25 * k;
    quad79(q.pos.x, gy + 0.06, q.pos.z, R, 0, 0, 0, 0, R, GOLD77[0], GOLD77[1], GOLD77[2], 0.55 * k, false, 0);   /* soft, no edge */
  }
}

//# sourceURL=game/6-spells/2110_v94_14_spell-looks.js
