/* ===== 0630_the-island-caves-farmland-a.js · 5 World ===== */ 'use strict';
/* ===== the island: caves, farmland, a warning before a calamity ===== */

/* ---------- caves (registered in 0060 POI_DEFS) ---------- */

/* ---------- farmland (burnt fields) ---------- */
const FARM47 = [];
const CROP47 = [[0.86, 0.72, 0.33], [0.36, 0.62, 0.27], [0.58, 0.46, 0.78], [0.78, 0.6, 0.28]], SOIL47 = [0.36, 0.26, 0.17];
function farms47(R) {
  FARM47.length = 0;
  const taken = (x, z, r) => WORLD.pois.some(p => p.kind !== 'sky' && hyp(p.x - x, p.z - z) < p.r + r + 4) || WORLD.sites.some(s => hyp(s.x - x, s.z - z) < s.r + r + 2) || FARM47.some(f => hyp(f.x - x, f.z - z) < f.r + r + 3)
    || LAMP48.some(l => hyp(l.x - x, l.z - z) < r + 1.5) || ROADPTS48.some(q => hyp(q[0] - x, q[1] - z) < r + 2.5);   /* (never over a street lamp or a road) */
  for (const p of WORLD.pois) {
    if (p.kind !== 'town' && p.kind !== 'castle') continue;
    const want = p.kind === 'castle' ? 7 : 4;
    for (let n = 0, t = 0; n < want && t < 40; t++) {
      const ang = R() * TAU, L = 14 + R() * 10, W = 9 + R() * 6, r = hyp(L, W) / 2, d = p.r + r + 6 + R() * 26;
      const x = p.x + Math.cos(ang) * d, z = p.z + Math.sin(ang) * d, h = terrainH(x, z);
      if (h < 1.5 || taken(x, z, r)) continue;
      const fa = ang + Math.PI / 2 + (R() - 0.5) * 0.3, ca = Math.cos(fa), sa = Math.sin(fa);
      let lo = 1e9, hi = -1e9; for (const [u, v] of [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 0]]) { const hh = terrainH(x + (u * L / 2) * ca + (v * W / 2) * sa, z - (u * L / 2) * sa + (v * W / 2) * ca); lo = Math.min(lo, hh); hi = Math.max(hi, hh); }
      if (hi - lo > 3.5 || blockedNear(x, z, r * 0.8)) continue;
      FARM47.push({ x, z, r, L, W, a: fa }); field47(x, z, L, W, fa, R); n++;
    }
  }
  for (const p of WORLD.pois) if (p.camp88) palisade88(p, rng88(4 + Math.round(p.x)));   /* the war's camps, ruins, wrecks and bones, before the trees (1860) */
  placeWar88();
}
function field47(x, z, L, W, a, R) {   /* living golden wheat & herb farms in peaceful biomes; scorched strictly inside warAt88 war zones */
  const ca = Math.cos(a), sa = Math.sin(a), at = (u, v) => [x + u * ca + v * sa, z - u * sa + v * ca], war = warAt88(x, z), ash = [0.09, 0.075, 0.065];
  const fenceCol = war ? mixc(PAL.wood, ash, 0.55) : PAL.wood, crop = war ? CROP47[0] : R() < 0.55 ? CROP47[0] : R() < 0.5 ? CROP47[1] : CROP47[3], tall = 0.78, SEG = 3;
  for (let v = -W / 2 + 0.7; v <= W / 2 - 0.6; v += 1.5) for (let u = -L / 2 + SEG / 2; u <= L / 2 - SEG / 2 + 0.01; u += SEG) {
    const [px, pz] = at(u, v), gy = terrainH(px, pz), b = bAt(px, pz), patch = !war || R() < 0.14;
    b.push().t(px, gy - 0.06, pz).ry(a).box(SEG, 0.14, 1.35, war ? mixc(SOIL47, ash, 0.5 + R() * 0.3) : SOIL47, { vary: 0.08 }).pop();
    for (let k = -SEG / 2 + 0.4; k < SEG / 2 - 0.1; k += 0.8) {
      if (war && !patch && R() < 0.35) continue;
      const tx = px + k * ca, tz = pz - k * sa, th = tall * (patch ? 0.78 + R() * 0.36 : 0.18 + R() * 0.2), yaw = R() * TAU, wc = patch ? scl(crop, 0.8 + R() * 0.2) : mixc(crop, ash, 0.8), tip = patch ? scl(wc, 1.18) : wc;
      /* crossed swaying wheat sheaves instead of solid cubes */
      for (let b2 = 0; b2 < 2; b2++) {
        const ba = yaw + b2 * Math.PI * 0.5, bx = Math.cos(ba) * 0.24, bz = Math.sin(ba) * 0.24;
        b.triW(tx - bx, gy + 0.01, tz - bz, tx + bx, gy + 0.01, tz + bz, tx + (R() - 0.5) * 0.18, gy + th, tz + (R() - 0.5) * 0.18, b2 ? tip : wc, 0, 0, 0, patch ? 0.36 : 0.08);
      }
    }
  }
  const post = (u, v) => { const [px, pz] = at(u, v), gy = terrainH(px, pz), h = war && R() < 0.3 ? 0.5 + R() * 0.5 : 1.3; bAt(px, pz).push().t(px, gy - 0.2, pz).ry(a).rz(war && R() < 0.2 ? (R() - 0.5) * 0.7 : 0).box(0.16, h, 0.16, fenceCol).pop(); return [px, gy, pz, h]; };
  const rail = (p0, p1) => { if (p0[3] < 1.15 || p1[3] < 1.15 || (war && R() < 0.4)) return; const mx = (p0[0] + p1[0]) / 2, mz = (p0[2] + p1[2]) / 2, my = (p0[1] + p1[1]) / 2, len = hyp(p1[0] - p0[0], p1[2] - p0[2]), ry = Math.atan2(p1[0] - p0[0], p1[2] - p0[2]); for (const hy of [0.55, 0.95]) if (!war || R() < 0.7) bAt(mx, mz).push().t(mx, my + hy, mz).ry(ry).box(0.07, 0.09, len, scl(fenceCol, 0.88)).pop(); };
  const edge = (u0, v0, u1, v1, gate) => { const n = Math.max(1, Math.round(hyp(u1 - u0, v1 - v0) / 3)); let prev = post(u0, v0); for (let i = 1; i <= n; i++) { const k = i / n, cur = post(u0 + (u1 - u0) * k, v0 + (v1 - v0) * k); if (!(gate && i === Math.ceil(n / 2))) rail(prev, cur); prev = cur; } };
  const hl = L / 2 + 0.6, hw = W / 2 + 0.6;
  edge(-hl, -hw, hl, -hw, true); edge(hl, -hw, hl, hw); edge(hl, hw, -hl, hw); edge(-hl, hw, -hl, -hw);
  { const [px, pz] = at(-L / 4, -hw - 1.4), gy = terrainH(px, pz); bAt(px, pz).push().t(px, gy + 0.4, pz).ry(a).rz(Math.PI / 2).cyl(10, 0.6, 0.5, 1.2, war ? [0.15, 0.11, 0.08] : [0.82, 0.68, 0.34], { cap0: true, cap1: true, vary: 0.1 }).pop(); }
  if (war && R() < 0.35) smoke88(x, z, undefined, 0.55);
}

function placeVegetation(R) {
  let res;
  try {
    placeLamps48(); farms47(R);
    lodMark86();   /* each chunk's trees, rocks and bushes start here (far away they are stand-ins) */
    const bn = blockedNear;
    blockedNear = function (x, z, r) { return FARM47.some(f => hyp(f.x - x, f.z - z) < f.r + r) || bn(x, z, r); };
    try { res = placeVegetationBase(R); } finally { blockedNear = bn; }
  } finally { lairReal88(); }   /* (then the lairs' own colliders: 1870) */
  if (!FF88.off) { try { buildFF88(); } catch (e) { console.error('[v88 frostfang] ' + (e && e.stack || e)); } }   /* (and the Frostfang: 1880) */
  return res;
}

/* ---------- a calamity gives warning ---------- */
function tickOmen47(dt) {   /* the sky darkens while a portal is open (its banner is the warning) */
  if (!inGame()) return;
  const open = (G.port62 || []).some(P => !P.down);
  if (open) G.omen47 = 1;
  if (G.omen47 > 0) {
    if (!open) G.omen47 = Math.max(0, G.omen47 - dt / 6);
    G.omenK47 = Math.min(1, (G.omenK47 || 0) + dt / 3);   /* (it fades back over 4 s below once the omen is over) */
    if (Math.random() < dt * 0.6) G.shake = Math.max(G.shake || 0, 0.06 + 0.1 * G.omen47);
  } else G.omenK47 = Math.max(0, (G.omenK47 || 0) - dt / 4);
}

//# sourceURL=game/5-world/0630_the-island-caves-farmland-a.js
