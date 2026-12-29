/* ===== 0070_props-landmarks-sky-isles-mana.js · 5 World ===== */ 'use strict';
/* ===== Props, landmarks, sky isles, mana springs ===== */
const PAL = {
  trunk: [0.42, 0.29, 0.18], trunkD: [0.33, 0.23, 0.15], pine: [0.15, 0.4, 0.23], pine2: [0.2, 0.48, 0.26], leaf: [0.3, 0.58, 0.23], leaf2: [0.43, 0.64, 0.25],
  autumn: [[0.93, 0.52, 0.16], [0.86, 0.3, 0.13], [0.96, 0.76, 0.22], [0.78, 0.22, 0.12]],
  cherry: [[1.0, 0.68, 0.82], [0.99, 0.8, 0.9], [0.94, 0.55, 0.72]], cherryTrunk: [0.33, 0.2, 0.19],
  cactus: [0.3, 0.56, 0.3], rock: [0.53, 0.51, 0.49], rockD: [0.25, 0.2, 0.21], redRock: [0.74, 0.42, 0.28], stone: [0.73, 0.71, 0.66], stoneB: [0.55, 0.58, 0.64],
  plaster: [0.88, 0.8, 0.64], wood: [0.45, 0.3, 0.18], roof: [0.64, 0.27, 0.2], snow: [0.94, 0.96, 1.0], ice: [0.72, 0.92, 1.0]
};
const TREE_MEADOW = [PAL.leaf, PAL.leaf2, [0.36, 0.6, 0.22]];
const TREE_AUTUMN = PAL.autumn.concat([[0.62, 0.56, 0.2]]);
const TREE_DARK = [[0.22, 0.48, 0.3], [0.18, 0.42, 0.28]];
const FLOWERS = [
  [[0.96, 0.84, 0.36], [0.95, 0.94, 0.88], [0.56, 0.68, 0.92], [0.92, 0.56, 0.64], [0.94, 0.68, 0.36]],
  [[0.92, 0.62, 0.24], [0.84, 0.38, 0.2], [0.94, 0.8, 0.36]],
  [[0.96, 0.72, 0.82], [0.96, 0.95, 0.93], [0.89, 0.58, 0.72]],
  [[0.92, 0.78, 0.36], [0.86, 0.52, 0.44]],
  [[0.82, 0.9, 0.96]]
];
const TUFTS = [[[0.44, 0.39, 0.23], [0.32, 0.35, 0.23]], [[0.58, 0.42, 0.21], [0.44, 0.31, 0.18]], [[0.41, 0.41, 0.27], [0.3, 0.37, 0.26]], [[0.62, 0.45, 0.26], [0.48, 0.34, 0.21]], [[0.62, 0.71, 0.82], [0.5, 0.6, 0.72]]];   /* golden-olive grass tufts that ignite amber near streetlamps */

/* ---------- vegetation & rocks ---------- */
/* v2.20: trees grown, not stacked (after stylised low-poly trees): a flared root, a bole that leans, boughs into clumps shaded darker below;
   leaves keep their sway (> 0) and wood none — the fire (scorchF15) and the far stand-ins (leaves86) tell them apart by it */
function star20(b, k, y0, r, h, n, col, rot, sw0, sw1, under, droop) {   /* a pine's tier: a star of n drooping points round a cone, its underside darker */
  const P = [], dr = droop !== undefined ? droop : 0.28 + 0.06 * k;
  for (let i = 0; i < 2 * n; i++) { const a = rot + i * Math.PI / n, long = !(i & 1), rr = r * (long ? 1 : 0.7); P.push([Math.cos(a) * rr, y0 - (long ? dr : 0), Math.sin(a) * rr]); }
  const top = [0, y0 + h, 0], mid = [0, y0 + h * 0.16, 0], up = 1.06 + 0.02 * k;
  for (let i = 0; i < 2 * n; i++) { const A = P[i], B = P[(i + 1) % (2 * n)], c = b.vc(col, 0.1), s0 = sw0 + (i & 1 ? 0 : 0.08);
    b.tri(A, B, top, [c[0] * up, c[1] * up, c[2] * up], 0, [s0, sw0 + ((i + 1) & 1 ? 0 : 0.08), sw1]);
    if (under) b.tri(B, A, mid, [c[0] * 0.58, c[1] * 0.6, c[2] * 0.6], 0, [sw0, s0, sw0 * 0.6]); }
}
function propPineBase(x, y, z, s, R, snowy) {
  const b = bAt(x, z); b.push().t(x, y, z).s(s).ry(R() * TAU);
  const bark = b.vc(PAL.trunk, 0.1); b.cyl(5, 0.42, 0.3, 0.35, bark); b.cyl(5, 0.3, 0.1, 5.7, bark);
  const col = snowy ? [0.15, 0.35, 0.3] : R() < 0.5 ? PAL.pine : PAL.pine2;
  const tiers = [[1.3, 2.2, 2.2], [2.3, 1.85, 2.0], [3.25, 1.5, 1.85], [4.15, 1.12, 1.7], [5.0, 0.72, 1.6]];
  for (let k = 0; k < 5; k++) {
    const t = tiers[k], rot = R() * TAU, r = t[1] * (0.9 + R() * 0.2), dk = 1 - 0.07 * (4 - k);
    star20(b, k, t[0], r, t[2], 5, [col[0] * dk, col[1] * dk, col[2] * dk], rot, 0.15 + k * 0.12, 0.3 + k * 0.15, k < 2);   /* (an underside only on the two lowest: the rest are never seen from below) */
    if (snowy) star20(b, k, t[0] + t[2] * 0.46, r * 0.6, t[2] * 0.6, 5, PAL.snow, rot, 0.2 + k * 0.12, 0.3 + k * 0.15, false, 0.08);   /* (snow on the tier's top, just proud of it) */
  }
  b.pop();
  addCol({ t: 0, x, z, r: 0.4 * s + 0.1, top: y + 3.3 * s, walk: false });
  shadowDecal(x, z, 2.3 * s, 0.3);
}
function propTreeBase(x, y, z, s, R, cols) {
  const b = bAt(x, z); b.push().t(x, y, z).s(s).ry(R() * TAU);
  const col = cols[Math.floor(R() * cols.length)], bark = b.vc(PAL.trunkD, 0.12), lean = (R() - 0.5) * 0.18, h1 = 2.1 + R() * 0.5, G = { jit: 0.2, vary: 0.1, sw: 0.32, grad: 0.24 };
  b.cyl(6, 0.52, 0.34, 0.45, bark);   /* the root flare */
  b.push().t(0, 0.4, 0).rz(lean).cyl(6, 0.34, 0.25, h1, bark);   /* the bole */
  b.push().t(0, h1, 0).rz(-lean * 1.5).cyl(5, 0.25, 0.12, 1.5, bark).pop();   /* the leader */
  const a0 = R() * TAU;
  for (let i = 0; i < 3; i++) {   /* three boughs, a clump at each end */
    const a = a0 + i * TAU / 3 + (R() - 0.5) * 0.7, t = 0.8 + R() * 0.35, L = 1.2 + R() * 0.5, hb = h1 - 0.25 - i * 0.22, sx = Math.sin(t) * L;
    b.push().t(0, hb, 0).ry(a).rz(-t).cyl(4, 0.13, 0.06, L, bark).pop();
    b.push().t(sx * Math.cos(a) * 1.08, hb + Math.cos(t) * L + 0.35, -sx * Math.sin(a) * 1.08).ico(1.05 + R() * 0.3, col, Object.assign({ sy: 0.78 }, G)).pop();
  }
  b.push().t((R() - 0.5) * 0.8, h1 + 0.45, (R() - 0.5) * 0.8).ico(1.35, col, Object.assign({ sy: 0.8 }, G)).pop();   /* the heart (it hides the forks) */
  b.push().t(0, h1 + 1.25, 0).ico(1.5, col, Object.assign({}, G, { sy: 0.82, sw: 0.42 })).pop();   /* the top */
  b.pop(); b.pop();
  addCol({ t: 0, x, z, r: 0.42 * s + 0.1, top: y + 3.3 * s, walk: false });
  shadowDecal(x, z, 2.6 * s, 0.32);
  if (cols === TREE_AUTUMN && DECAL_Y === undefined && terrainH(x, z) > 0.3) decal(DEC_B, x, z, 3 * s, 0.86, 0.42, 0.12, 0.26, 3, 2);
}
function propCherryBase(x, y, z, s, R) {
  const b = bAt(x, z); b.push().t(x, y, z).s(s).ry(R() * TAU);
  const bark = b.vc(PAL.cherryTrunk, 0.1), c = PAL.cherry, G = { jit: 0.2, vary: 0.08, sw: 0.3, grad: 0.2 };
  b.cyl(6, 0.42, 0.3, 0.35, bark); b.push().t(0, 0.3, 0).rz(0.12).cyl(6, 0.3, 0.2, 1.8, bark);
  const a0 = R() * TAU;
  for (let i = 0; i < 4; i++) {   /* four crooked limbs, blossom on each */
    const a = a0 + i * TAU / 4 + (R() - 0.5) * 0.5, t = 0.75 + R() * 0.4, L = 1.3 + R() * 0.5, hb = 1.55 + (i & 1) * 0.25, sx = Math.sin(t) * L;
    b.push().t(0, hb, 0).ry(a).rz(-t).cyl(4, 0.12, 0.05, L, bark).pop();
    b.push().t(sx * Math.cos(a), hb + Math.cos(t) * L + 0.25, -sx * Math.sin(a)).ico(0.95 + R() * 0.25, c[i % 3], Object.assign({ sy: 0.72 }, G)).pop();
  }
  b.push().t(0, 2.6, 0).ico(1.45, c[0], Object.assign({ sy: 0.7 }, G)).pop(); b.push().t(0.3, 3.4, -0.3).ico(0.95, c[1], Object.assign({}, G, { sw: 0.4 })).pop();
  b.pop(); b.pop();
  addCol({ t: 0, x, z, r: 0.36 * s + 0.1, top: y + 3 * s, walk: false });
  shadowDecal(x, z, 2.4 * s, 0.24);
  if (DECAL_Y === undefined && terrainH(x, z) > 0.3) decal(DEC_B, x, z, 3.3 * s, 1.0, 0.68, 0.82, 0.36, 3, 2);
}
function propCactus(x, y, z, s, R) {
  const b = bAt(x, z), col = b.vc(PAL.cactus, 0.12), h = 2.2 + R() * 1.2;
  b.push().t(x, y - 0.1, z).s(s).ry(R() * TAU);
  b.cyl(7, 0.34, 0.3, h, col, { cap1: true });
  const arms = R() < 0.6 ? 2 : 1;
  for (let k = 0; k < arms; k++) {
    const sd = k === 0 ? 1 : -1, ay = 0.9 + R() * 0.8, al = 0.45 + R() * 0.3, au = 0.6 + R() * 0.7;
    b.push().t(sd * 0.22, ay, 0).rz(-sd * Math.PI / 2).cyl(6, 0.17, 0.17, al, col).pop();
    b.push().t(sd * (0.22 + al), ay - 0.17, 0).cyl(6, 0.17, 0.14, au + 0.17, col, { cap1: true }).pop();
  }
  if (R() < 0.5) b.push().t(0, h, 0).ico(0.15, [1, 0.5, 0.66], { e: 0.3 }).pop();
  b.pop();
  addCol({ t: 0, x, z, r: 0.42 * s, top: y + h * s, walk: false });
  shadowDecal(x, z, 1.1 * s, 0.25);
}
function propDeadTreeBase(x, y, z, s, R, col) {   /* v2.20: a bent bole snapped short, four limbs, each forked */
  const c = col || [0.24, 0.19, 0.17], b = bAt(x, z), lean = (R() - 0.5) * 0.3; b.push().t(x, y, z).s(s).ry(R() * TAU);
  b.cyl(5, 0.46, 0.33, 0.35, c); b.push().t(0, 0.3, 0).rz(lean).cyl(5, 0.33, 0.24, 2.3, c);
  b.push().t(0, 2.3, 0).rz(-lean * 1.8).cyl(5, 0.24, 0.12, 1.7, c).pop();
  for (let k = 0; k < 4; k++) {
    const a = k * 1.7 + R() * 0.6, t = 0.7 + R() * 0.5, L = 1.2 + R() * 0.9, hb = 1.4 + k * 0.55;
    b.push().t(0, hb, 0).ry(a).rz(-t).cyl(4, 0.12, 0.04, L, c);
    b.push().t(0, L * 0.6, 0).rz(0.7 + R() * 0.4).cyl(3, 0.05, 0.015, L * 0.6, c).pop();   /* the fork */
    b.pop();
  }
  b.pop(); b.pop();
  addCol({ t: 0, x, z, r: 0.4 * s, top: y + 4 * s, walk: false });
  shadowDecal(x, z, 1.3 * s, 0.22);
}
function propRock(x, y, z, s, R, col) { return rock15(propRockB, x, y, z, s, R, col); }
function propRockB(x, y, z, s, R, col) {
  lodRock86(x, y, z, s, col || PAL.rock);   /* (a big one keeps a stand-in far away) */
  bAt(x, z).push().t(x, y + s * 0.2, z).ry(R() * TAU).ico(s, col || PAL.rock, { jit: 0.22, vary: 0.12, sy: 0.7 }).pop();
  addCol({ t: 0, x, z, r: s * 0.85, top: y + s * 0.8, rock: col || PAL.rock });   /* (rock: its colour — chips fly off it, chipFx48) */
  if (!treeRegen15 && s >= 1.2 && DECAL_Y === undefined && terrainH(x, z) > 0.3) {
    decal(DEC_B, x, z, s * 1.45, 0.32, 0.28, 0.22, 0.38, 3, 2, 0.05);
    for (let k = 0; k < 2; k++) { const a = R() * TAU; propTuft(x + Math.cos(a) * s * 0.92, terrainH(x + Math.cos(a) * s * 0.92, z + Math.sin(a) * s * 0.92), z + Math.sin(a) * s * 0.92, R, [0.34, 0.52, 0.24]); }
  }
  if (s > 1.4) shadowDecal(x, z, s * 1.3, 0.22);
}
function propSnowRock(x, y, z, s, R) { return rock15(propSnowRockB, x, y, z, s, R); }
function propSnowRockB(x, y, z, s, R) {
  lodRock86(x, y, z, s, [0.72, 0.76, 0.84]);
  const b = bAt(x, z), a = R() * TAU;
  b.push().t(x, y + s * 0.2, z).ry(a).ico(s, [0.55, 0.6, 0.7], { jit: 0.22, vary: 0.1, sy: 0.7 }).pop();
  b.push().t(x, y + s * 0.62, z).ry(a).ico(s * 0.8, PAL.snow, { jit: 0.18, vary: 0.04, sy: 0.38 }).pop();
  if (s >= 1.2 && DECAL_Y === undefined && terrainH(x, z) > 0.3) decal(DEC_B, x, z, s * 1.4, 0.78, 0.84, 0.92, 0.36, 3, 2, 0.05);
  addCol({ t: 0, x, z, r: s * 0.85, top: y + s * 0.85, rock: [0.55, 0.6, 0.7] });
}
function propShrub(x, y, z, s, col) {
  const b = bAt(x, z), cB = [col[0] * 0.78, col[1] * 0.82, col[2] * 0.78], cT = [Math.min(1, col[0] * 1.14 + 0.02), Math.min(1, col[1] * 1.12 + 0.02), Math.min(1, col[2] * 1.04 + 0.01)];
  b.push().t(x, y + 0.04, z);
  b.push().t(0, s * 0.16, 0).ico(s * 0.86, cB, { jit: 0.2, vary: 0.1, sy: 0.56, sw: 0.1 }).pop();
  b.push().t(s * 0.36, s * 0.28, s * 0.22).ico(s * 0.62, col, { jit: 0.18, vary: 0.1, sy: 0.66, sw: 0.15 }).pop();
  b.push().t(-s * 0.32, s * 0.34, -s * 0.18).ico(s * 0.56, cT, { jit: 0.18, vary: 0.08, sy: 0.72, sw: 0.18 }).pop();
  b.pop();
}
function propTuft(x, y, z, R, col) {
  const b = bAt88(x, z); if (!b) return;
  const c0 = b.vc(col, 0.14);
  const cB = [c0[0] * 0.84, c0[1] * 0.86, c0[2] * 0.84];
  const cT = [Math.min(1, c0[0] * 1.18 + 0.03), Math.min(1, c0[1] * 1.14 + 0.03), Math.min(1, c0[2] * 0.98 + 0.02)];
  for (let k = 0; k < 4; k++) {
    const a = k * 1.57 + R() * 0.5, ca = Math.cos(a), sa = Math.sin(a), fx = -sa, fz = ca;
    const hw0 = 0.038 + R() * 0.012, hw1 = hw0 * 0.6;
    const ht = (0.24 + R() * 0.2) * (k === 3 ? 0.72 : 1.0), lean = ht * (0.55 + R() * 0.35);
    const rad = 0.04 + (k % 2) * 0.04, px = x + fx * rad, pz = z + fz * rad;
    const mx = px + fx * lean * 0.34, mz = pz + fz * lean * 0.34, my = y + ht * 0.56;
    const tx = px + fx * lean, tz = pz + fz * lean, ty = y + ht * (k === 3 ? 0.78 : 0.92);
    const blx = px - ca * hw0, blz = pz - sa * hw0, brx = px + ca * hw0, brz = pz + sa * hw0;
    const mlx = mx - ca * hw1, mlz = mz - sa * hw1, mrx = mx + ca * hw1, mrz = mz + sa * hw1;
    b.triW(blx, y - 0.04, blz, brx, y - 0.04, brz, mrx, my, mrz, cB, 0, 0, 0, 0.35);
    b.triW(blx, y - 0.04, blz, mrx, my, mrz, mlx, my, mlz, cB, 0, 0, 0.35, 0.35);
    b.triW(mlx, my, mlz, mrx, my, mrz, tx, ty, tz, cT, 0, 0.35, 0.35, 1.0);
  }
}
function propFlower(x, y, z, R, set) {
  const b = bAt88(x, z), col = set[Math.floor(R() * set.length)], cP = b.vc(col, 0.12), cD = [cP[0] * 0.82, cP[1] * 0.82, cP[2] * 0.82];
  const h = 0.28 + R() * 0.24, lean = 0.05 + R() * 0.07, la = R() * TAU, lx = Math.cos(la), lz = Math.sin(la), px = -lz, pz = lx;
  const mx = x + lx * lean * 0.45, mz = z + lz * lean * 0.45, my = y + h * 0.55;
  const tx = x + lx * lean, tz = z + lz * lean, ty = y + h;
  const stemC = [0.24, 0.46, 0.17], leafC = [0.28, 0.54, 0.21];
  b.triW(x - px * 0.022, y - 0.02, z - pz * 0.022, x + px * 0.022, y - 0.02, z + pz * 0.022, mx + px * 0.016, my, mz + pz * 0.016, stemC, 0, 0, 0, 0.28);
  b.triW(x - px * 0.022, y - 0.02, z - pz * 0.022, mx + px * 0.016, my, mz + pz * 0.016, mx - px * 0.016, my, mz - pz * 0.016, stemC, 0, 0, 0.28, 0.28);
  b.triW(mx - px * 0.016, my, mz - pz * 0.016, mx + px * 0.016, my, mz + pz * 0.016, tx, ty, tz, stemC, 0, 0.28, 0.28, 0.58);
  /* double-sided stem ribbon so slender blooms read cleanly from any angle */
  b.triW(x - lx * 0.022, y - 0.02, z - lz * 0.022, x + lx * 0.022, y - 0.02, z + lz * 0.022, mx + lx * 0.016, my, mz + lz * 0.016, stemC, 0, 0, 0, 0.28);
  b.triW(x - lx * 0.022, y - 0.02, z - lz * 0.022, mx + lx * 0.016, my, mz + lz * 0.016, mx - lx * 0.016, my, mz - lz * 0.016, stemC, 0, 0, 0.28, 0.28);
  b.triW(mx - lx * 0.016, my, mz - lz * 0.016, mx + lx * 0.016, my, mz + lz * 0.016, tx, ty, tz, stemC, 0, 0.28, 0.28, 0.58);
  for (const sd of [-1, 1]) {
    const ba = la + sd * 1.1, bx = Math.cos(ba), bz = Math.sin(ba), sx = -bz, sz = bx;
    b.triW(x - sx * 0.02, y + 0.01, z - sz * 0.02, x + sx * 0.02, y + 0.01, z + sz * 0.02, x + bx * 0.13, y + 0.09, z + bz * 0.13, leafC, 0, 0.05, 0.05, 0.22);
  }
  const pr = 0.09 + R() * 0.035, cup = pr * 0.36;
  for (let i = 0; i < 5; i++) {
    const a = la + i * (TAU / 5), ca = Math.cos(a), sa = Math.sin(a), rx = -sa * pr * 0.42, rz = ca * pr * 0.42;
    const ax = tx + ca * pr * 0.24, az = tz + sa * pr * 0.24, bx = tx + ca * pr, bz = tz + sa * pr;
    b.triW(ax - rx * 0.5, ty + 0.005, az - rz * 0.5, ax + rx * 0.5, ty + 0.005, az + rz * 0.5, bx, ty + cup, bz, i % 2 ? cP : cD, 0.06, 0.58, 0.58, 0.72);
    b.triW(ax - rx * 0.5, ty + 0.005, az - rz * 0.5, bx + rx * 0.35, ty + cup * 0.75, bz + rz * 0.35, bx - rx * 0.35, ty + cup * 0.75, bz - rz * 0.35, cP, 0.06, 0.58, 0.72, 0.72);
  }
  b.push().t(tx, ty + 0.012, tz).ico(pr * 0.26, [0.98, 0.78, 0.2], { sy: 0.55, e: 0.12, sw: 0.62 }).pop();
}
function propMush(x, y, z, s, col, e) {
  const b = bAt88(x, z), em = e || 0, cD = [col[0] * 0.82, col[1] * 0.82, col[2] * 0.84], gill = [0.84, 0.79, 0.68];
  b.push().t(x, y - 0.03, z).s(s);
  b.cyl(6, 0.12, 0.085, 0.16, [0.88, 0.85, 0.76]);
  b.push().t(0, 0.16, 0).cyl(6, 0.085, 0.072, 0.27, [0.92, 0.9, 0.82]).pop();
  b.push().t(0, 0.4, 0).cyl(8, 0.34, 0.3, 0.08, cD, { cap0: true, capCol: gill, e: em * 0.7 }).pop();
  b.push().t(0, 0.48, 0).cyl(8, 0.3, 0.19, 0.11, col, { e: em }).pop();
  b.push().t(0, 0.59, 0).cyl(8, 0.19, 0.0, 0.07, [Math.min(1, col[0] * 1.12), Math.min(1, col[1] * 1.12), Math.min(1, col[2] * 1.12)], { e: em }).pop();
  for (let i = 0; i < 3; i++) { const a = i * 2.1 + 0.4; b.push().t(Math.cos(a) * 0.19, 0.54, Math.sin(a) * 0.19).ico(0.035, [0.96, 0.94, 0.9], { sy: 0.45, e: em * 0.4 }).pop(); }
  b.pop();
}
function crystalShard99(b, r, h, cBase, cMid, cTip, eBase, eTip, seg) {
  seg = seg || 6;
  const h0 = -r * 0.65, hS = h * 0.66, rS = r * 0.82, tx = r * 0.08, tz = -r * 0.06;
  const mix3 = (a, c, t) => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t, a[2] + (c[2] - a[2]) * t];
  const fn = (A, B, C) => {
    const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, l = hyp3(nx, ny, nz) || 1;
    return [nx / l, ny / l, nz / l];
  };
  for (let i = 0; i < seg; i++) {
    const a0 = i / seg * TAU, a1 = (i + 1) / seg * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
    const rk0 = 1 + ((i % 2) ? 0.06 : -0.04), rk1 = 1 + (((i + 1) % 2) ? 0.06 : -0.04);
    const A = [c0 * r * rk0, h0, s0 * r * rk0], B = [c1 * r * rk1, h0, s1 * r * rk1];
    const C = [c1 * rS * rk1, hS, s1 * rS * rk1], D = [c0 * rS * rk0, hS, s0 * rS * rk0];
    const T = [tx, h, tz], shad = (i % 2) ? 1.07 : 0.88;
    const fB = cBase.map(v => Math.min(1, v * shad)), fM = cMid.map(v => Math.min(1, v * shad)), fT = mix3(cMid, cTip, (i % 2) ? 0.96 : 0.72);
    const n1 = fn(A, B, C), n2 = fn(D, C, T);
    b.triN(A, B, C, n1, n1, n1, [fB, fB, fM], eBase);
    b.triN(A, C, D, n1, n1, n1, [fB, fM, fM], eBase);
    b.triN(D, C, T, n2, n2, n2, [fM, fM, fT], eTip);
  }
}
function propCrystals(x, y, z, s, col, R, n, e) {
  const b = bAt(x, z), em = e === undefined ? 0.55 : e;
  const isIce = col === PAL.ice || (em <= 0.45 && col[2] > 0.78 && col[0] > 0.42);
  const cBase = isIce ? [0.16, 0.42, 0.74] : [col[0] * 0.42, col[1] * 0.42, col[2] * 0.48];
  const cMid = isIce ? [0.48, 0.8, 0.97] : [Math.min(1, col[0] * 0.96), Math.min(1, col[1] * 0.96), Math.min(1, col[2] * 0.96)];
  const cTip = isIce ? [0.92, 0.98, 1.0] : [Math.min(1, col[0] * 0.5 + 0.5), Math.min(1, col[1] * 0.5 + 0.5), Math.min(1, col[2] * 0.5 + 0.5)];
  const eBase = isIce ? 0.14 : em * 0.35, eTip = isIce ? 0.42 : Math.min(1, em * 0.95);
  const rockCol = isIce ? [0.48, 0.56, 0.66] : [0.22, 0.21, 0.24], capCol = isIce ? [0.9, 0.95, 1.0] : [0.34, 0.32, 0.35];
  b.push().t(x, y - 0.08 * s, z);
  /* grounded mineral / snow base collar so crystals erupt out of rock rather than hovering/poking bare grass */
  for (let i = 0; i < 3; i++) {
    const ba = i * (TAU / 3) + R() * 0.7, bd = (0.28 + R() * 0.22) * s, br = (0.42 + R() * 0.2) * s;
    b.push().t(Math.cos(ba) * bd, 0.04 * s, Math.sin(ba) * bd).ry(R() * TAU).ico(br, i === 0 && isIce ? capCol : rockCol, { jit: 0.24, vary: 0.08, sy: 0.36 }).pop();
  }
  /* hero tall faceted hexagonal prism */
  const ha = R() * TAU;
  b.push().ry(ha).rz((R() - 0.5) * 0.18).rx((R() - 0.5) * 0.16);
  crystalShard99(b, (0.29 + R() * 0.06) * s, (1.95 + R() * 0.3) * s, cBase, cMid, cTip, eBase, eTip, 6);
  b.pop();
  /* fanned secondary crystal prisms */
  const cnt = Math.max(2, n || 3);
  for (let k = 0; k < cnt; k++) {
    const a = ha + (k + 0.5 + (R() - 0.5) * 0.35) * (TAU / cnt), d = (0.28 + R() * 0.32) * s;
    const tilt = 0.22 + R() * 0.34, cr = (0.15 + R() * 0.09) * s, ch = (0.78 + R() * 0.78) * s;
    b.push().t(Math.cos(a) * d, -0.02 * s, Math.sin(a) * d).ry(-a).rz(-tilt);
    crystalShard99(b, cr, ch, cBase, cMid, cTip, eBase, eTip, 6);
    b.pop();
  }
  /* tiny base splinter chips for natural silhouette */
  for (let k = 0; k < 3; k++) {
    const a = R() * TAU, d = (0.48 + R() * 0.24) * s;
    b.push().t(Math.cos(a) * d, -0.02 * s, Math.sin(a) * d).ry(-a).rz(-(0.48 + R() * 0.35));
    crystalShard99(b, (0.07 + R() * 0.04) * s, (0.34 + R() * 0.24) * s, cBase, cMid, cTip, eBase, eTip, 5);
    b.pop();
  }
  b.pop();
  addCol({ t: 0, x, z, r: 0.6 * s, top: y + 1.5 * s, walk: false });
}
function propRuneStone(x, y, z, R) {
  const a = R() * TAU, b = bAt(x, z), st = PAL.stoneB, dk = [st[0] * 0.76, st[1] * 0.78, st[2] * 0.82], rc = [0.42, 0.9, 1.0];
  b.push().t(x, y - 0.16, z).ry(a).rz((R() - 0.5) * 0.09);
  /* grounded stepped stone plinth + mossy chip */
  b.box(1.24, 0.26, 0.74, dk, { vary: 0.06 });
  b.push().t(-0.46, 0.14, 0.24).ico(0.22, [0.3, 0.44, 0.24], { jit: 0.2, sy: 0.55 }).pop();
  /* tapered chamfered monolith shaft + angled apex */
  b.push().t(0, 0.22, 0).cyl(4, 0.58, 0.44, 1.52, st, { rot: Math.PI / 4, vary: 0.07, cap1: true }).pop();
  b.push().t(0, 1.72, 0).cyl(4, 0.44, 0.14, 0.36, dk, { rot: Math.PI / 4, vary: 0.06, cap1: true }).pop();
  /* recessed rune glyph bars seated flush on both tapered faces (face depth 0.410 at y=0.22 → 0.311 at y=1.74) */
  for (const sd of [-1, 1]) {
    b.push().t(0, 0.58, sd * 0.398).rx(sd * -0.065).box(0.08, 0.96, 0.03, rc, { e: 0.92 }).pop();
    b.push().t(0, 1.24, sd * 0.356).rx(sd * -0.065).box(0.32, 0.08, 0.03, rc, { e: 0.92 }).pop();
    b.push().t(0, 0.94, sd * 0.375).rx(sd * -0.065).box(0.24, 0.07, 0.03, rc, { e: 0.92 }).pop();
  }
  b.pop();
  addCol({ t: 1, x, z, hw: 0.48, hd: 0.28, cs: Math.cos(a), sn: Math.sin(a), top: y + 1.88 });
}
function propPillar(x, y, z, h, R, broken) {
  const b = bAt(x, z); b.push().t(x, y, z).ry(R() * TAU);
  b.box(1.5, 0.5, 1.5, PAL.stone, { vary: 0.06 });
  b.push().t(0, 0.5, 0).cyl(8, 0.55, 0.5, h, PAL.stone, { vary: 0.05, cap1: true }).pop();
  if (!broken) b.push().t(0, 0.5 + h, 0).box(1.4, 0.45, 1.4, PAL.stone, { vary: 0.06 }).pop();
  b.pop();
  const top = y + 0.5 + h + (broken ? 0 : 0.45);
  addCol({ t: 0, x, z, r: 0.72, top });
  return top;
}
function propHut(x, y, z, a) {
  const b = bAt(x, z); b.push().t(x, y - 0.3, z).ry(a);
  b.push().t(0, -2.6, 0).box(4.62, 2.7, 4.62, PAL.stone, { vary: 0.05 }).pop();   /* a stone plinth, so a hut on a slope never floats (up to 2 m seen) */
  b.box(4.4, 3.3, 4.4, PAL.plaster, { vary: 0.05 });
  for (const q of [[-2.2, -2.2], [2.2, -2.2], [2.2, 2.2], [-2.2, 2.2]]) b.push().t(q[0], 0, q[1]).box(0.34, 3.4, 0.34, PAL.wood).pop();
  b.push().t(0, 3.2, 0).cyl(4, 3.65, 0, 2.7, PAL.roof, { rot: Math.PI / 4, cap0: true, vary: 0.08 }).pop();
  b.push().t(0, 0, 2.21).box(1.0, 2.0, 0.08, [0.3, 0.2, 0.12]).pop();
  b.push().t(1.3, 1.5, 2.21).box(0.7, 0.7, 0.06, [1.0, 0.8, 0.4], { e: 0.75 }).pop();
  b.push().t(-2.21, 1.5, 0).box(0.06, 0.7, 0.7, [1.0, 0.8, 0.4], { e: 0.75 }).pop();
  b.push().t(1.2, 3.6, -1.0).box(0.5, 1.6, 0.5, PAL.stone).pop();
  b.pop();
  addCol({ t: 1, x, z, hw: 2.25, hd: 2.25, cs: Math.cos(a), sn: Math.sin(a), top: y + 5.6, walk: false });
  shadowDecal(x, z, 4.2, 0.3);
}
function propMill(x, y, z, a) {
  const b = bAt(x, z); b.push().t(x, y - 0.3, z).ry(a);
  b.cyl(8, 3.0, 2.1, 11.5, [0.82, 0.76, 0.62], { vary: 0.04 });
  b.push().t(0, 11.5, 0).cyl(8, 2.6, 0, 3.0, PAL.roof, { cap0: true }).pop();
  b.push().t(0, 0, 2.86).box(1.2, 2.2, 0.3, [0.3, 0.2, 0.12]).pop();
  b.push().t(0, 6, 2.5).box(0.8, 0.9, 0.2, [1.0, 0.8, 0.4], { e: 0.7 }).pop();
  b.pop();
  addCol({ t: 0, x, z, r: 3.0, top: y + 11.5, walk: false });
  WORLD.mills.push({ x: x + Math.sin(a) * 2.55, y: y + 9.2, z: z + Math.cos(a) * 2.55, a });
  shadowDecal(x, z, 5, 0.3);
}
function strataCyl(b, x, y, z, r0, r1, h, R, seg) {
  const bands = Math.max(2, Math.round(h / 1.15)), cols = [[0.78, 0.44, 0.28], [0.9, 0.64, 0.43], [0.7, 0.36, 0.24], [0.85, 0.55, 0.35]], off = Math.floor(R() * 4);
  let yy = y;
  for (let k = 0; k < bands; k++) {
    const ra = lerp(r0, r1, k / bands), rb = lerp(r0, r1, (k + 1) / bands), hh = h / bands;
    b.push().t(x, yy, z).cyl(seg || 10, ra, rb, hh, cols[(k + off) % 4], { vary: 0.05, cap1: k === bands - 1, capCol: [0.88, 0.6, 0.38], rot: 0.3 }).pop();
    yy += hh;
  }
}
function propHoodoo(x, y, z, s, R) {
  const b = bAt(x, z), n = 2 + Math.floor(R() * 3);
  let yy = y - 0.4, r = (0.9 + R() * 0.4) * s;
  for (let k = 0; k < n; k++) { const h = (1.4 + R() * 1.4) * s, r1 = r * (0.75 + R() * 0.2); b.push().t(x, yy, z).cyl(7, r, r1, h, k % 2 ? [0.88, 0.62, 0.42] : [0.74, 0.4, 0.26], { vary: 0.08 }).pop(); yy += h; r = r1 * (0.92 + R() * 0.25); }
  b.push().t(x, yy + 0.2 * s, z).ico(r * 1.7, [0.62, 0.36, 0.25], { jit: 0.2, sy: 0.42 }).pop();
  addCol({ t: 0, x, z, r: 1.0 * s, top: yy + 0.45 * s });
  shadowDecal(x, z, 1.9 * s, 0.25);
}
function propArch(x, y, z, a, s, R) {
  const b = bAt(x, z), span = 6.5 * s, H = (5 + R() * 2) * s, ca = Math.cos(a), sa = Math.sin(a);
  for (const sd of [-1, 1]) {
    const px = x + ca * sd * span / 2, pz = z - sa * sd * span / 2, py = terrainH(px, pz);
    strataCyl(b, px, py - 0.6, pz, 1.35 * s, 1.05 * s, H + (y - py) + 0.6, R, 7);
    addCol({ t: 0, x: px, z: pz, r: 1.2 * s, top: y + H });
  }
  b.push().t(x, y + H - 0.25, z).ry(a).box(span + 2.6 * s, 1.5 * s, 2.0 * s, [0.8, 0.5, 0.32], { vary: 0.06, top: [0.88, 0.6, 0.4] }).pop();
  addCol({ t: 1, x, z, hw: (span + 2.6 * s) / 2, hd: 1.0 * s, cs: ca, sn: sa, top: y + H - 0.25 + 1.5 * s, bot: y + H - 0.4 });
}

/* ---------- landmarks ---------- */
function buildPOICore(p, R) {   /* (the other kinds are dispatched in buildPOI) */
  const y = p.h || 0;
  if (p.kind === 'spire') {
    buildRift88(p);   /* the Crystal Spire is the Rift — the Dark Mage's citadel */
  } else if (p.kind === 'ruins') {
    bAt(p.x, p.z).push().t(p.x, y - 0.6, p.z).cyl(14, 17, 17, 0.85, [0.62, 0.6, 0.55], { cap1: true, vary: 0.05 }).pop();
    addCol({ t: 0, x: p.x, z: p.z, r: 17, top: y + 0.25 });
    const N = 12, rr = 13.5, tops = [];
    for (let k = 0; k < N; k++) {
      const a = k / N * TAU, x = p.x + Math.cos(a) * rr, z = p.z + Math.sin(a) * rr, broken = R() < 0.33;
      const t = propPillar(x, y + 0.25, z, broken ? 1 + R() * 2.5 : 5.5, R, broken); tops.push(broken ? null : t);
    }
    for (let k = 0; k < N; k++) {
      const k2 = (k + 1) % N; if (!tops[k] || !tops[k2] || R() > 0.75) continue;
      const a0 = k / N * TAU, a1 = k2 / N * TAU, x0 = p.x + Math.cos(a0) * rr, z0 = p.z + Math.sin(a0) * rr, x1 = p.x + Math.cos(a1) * rr, z1 = p.z + Math.sin(a1) * rr;
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, len = hyp(x1 - x0, z1 - z0) + 1.2, ang = Math.atan2(x1 - x0, z1 - z0);
      bAt(mx, mz).push().t(mx, tops[k], mz).ry(ang).box(1.2, 0.7, len, PAL.stone, { vary: 0.05 }).pop();
      addCol({ t: 1, x: mx, z: mz, hw: 0.6, hd: len / 2, cs: Math.cos(ang), sn: Math.sin(ang), top: tops[k] + 0.7, bot: tops[k] - 0.1 });
    }
    for (let k = 0; k < 3; k++) {
      const a = R() * TAU, d = 4 + R() * 7, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, ang = R() * TAU;
      bAt(x, z).push().t(x, y + 0.75, z).ry(ang).rz(Math.PI / 2).t(0, -2.4, 0).cyl(8, 0.5, 0.5, 4.8, PAL.stone, { cap0: true, cap1: true, vary: 0.05 }).pop();
      addCol({ t: 1, x, z, hw: 2.4, hd: 0.5, cs: Math.cos(ang), sn: Math.sin(ang), top: y + 1.25 });
    }
    bAt(p.x, p.z).push().t(p.x, y + 0.25, p.z).box(3.2, 1.1, 2.0, [0.5, 0.48, 0.46]).pop();
    addCol({ t: 1, x: p.x, z: p.z, hw: 1.6, hd: 1.0, top: y + 1.35 });
    bAt(p.x, p.z).push().t(p.x, y + 1.32, p.z).cyl(6, 0.88, 0.66, 0.62, [0.36, 0.35, 0.38], { cap1: true }).pop();
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; bAt(p.x, p.z).push().t(p.x + Math.cos(a) * 0.62, y + 1.75, p.z + Math.sin(a) * 0.62).ry(-a).rz(-0.28).box(0.14, 0.72, 0.14, [0.24, 0.24, 0.28]).pop(); }
    bAt(p.x, p.z).push().t(p.x, y + 2.02, p.z); crystalShard99(bAt(p.x, p.z), 0.56, 1.9, [0.14, 0.48, 0.72], [0.42, 0.9, 1.0], [0.9, 1.0, 1.0], 0.4, 0.95, 6); bAt(p.x, p.z).pop();
    decal(DEC_A, p.x, p.z, 9.5, 0.35, 0.82, 0.95, 0.36, 0, 3);
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.4; brazier97(p.x + Math.cos(a) * 6.8, y + 0.25, p.z + Math.sin(a) * 6.8, false); }
    for (let k = 0; k < 8; k++) { const a = R() * TAU, d = 3.5 + R() * 11, rx = p.x + Math.cos(a) * d, rz = p.z + Math.sin(a) * d; bAt(rx, rz).push().t(rx, y + 0.35, rz).ry(R() * TAU).ico(0.45 + R() * 0.4, mixc(PAL.stone, [0.28, 0.44, 0.22], R() * 0.45), { jit: 0.25, sy: 0.55 }).pop(); }
    addFlag69(p.x + 8.6, y + 0.25, p.z - 6.0, 4.2, 1.7, 1.0, [0.36, 0.56, 0.68], 0.12, true);
  } else if (p.kind === 'henge') {
    const N = 10, rr = 10.5, tops = [];
    for (let k = 0; k < N; k++) {
      const a = k / N * TAU, x = p.x + Math.cos(a) * rr, z = p.z + Math.sin(a) * rr, gy = terrainH(x, z), ang = Math.atan2(Math.cos(a), Math.sin(a));
      if (R() < 0.15) { bAt(x, z).push().t(x, gy - 0.2, z).ry(ang + 1.2).box(4.4, 0.9, 1.7, PAL.stoneB, { vary: 0.08 }).pop(); addCol({ t: 1, x, z, hw: 2.2, hd: 0.85, cs: Math.cos(ang + 1.2), sn: Math.sin(ang + 1.2), top: gy + 0.7 }); tops.push(null); continue; }
      const h = 4.3 + R() * 0.8;
      bAt(x, z).push().t(x, gy - 0.4, z).ry(ang).rz((R() - 0.5) * 0.08).box(1.7, h, 0.9, PAL.stoneB, { vary: 0.08 }).pop();
      addCol({ t: 1, x, z, hw: 0.85, hd: 0.45, cs: Math.cos(ang), sn: Math.sin(ang), top: gy - 0.4 + h });
      tops.push(gy - 0.4 + h);
    }
    for (let k = 0; k < N; k += 2) {
      const k2 = (k + 1) % N; if (!tops[k] || !tops[k2]) continue;
      const a0 = k / N * TAU, a1 = k2 / N * TAU, x0 = p.x + Math.cos(a0) * rr, z0 = p.z + Math.sin(a0) * rr, x1 = p.x + Math.cos(a1) * rr, z1 = p.z + Math.sin(a1) * rr;
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, len = hyp(x1 - x0, z1 - z0) + 1.6, ang = Math.atan2(x1 - x0, z1 - z0), ty = Math.max(tops[k], tops[k2]);
      bAt(mx, mz).push().t(mx, ty, mz).ry(ang).box(1.0, 0.9, len, PAL.stoneB, { vary: 0.06 }).pop();
      addCol({ t: 1, x: mx, z: mz, hw: 0.5, hd: len / 2, cs: Math.cos(ang), sn: Math.sin(ang), top: ty + 0.9, bot: ty - 0.1 });
    }
    const gy = terrainH(p.x, p.z);
    bAt(p.x, p.z).push().t(p.x, gy - 0.1, p.z).box(2.8, 0.7, 1.6, PAL.stoneB).pop();
    bAt(p.x, p.z).push().t(p.x, gy + 0.62, p.z).box(1.2, 0.04, 0.6, [0.5, 0.95, 1.0], { e: 1 }).pop();
    addCol({ t: 1, x: p.x, z: p.z, hw: 1.4, hd: 0.8, top: gy + 0.6 });
    decal(DEC_A, p.x, p.z, 7, 0.2, 0.55, 0.8, 0.3, 0, 3);
    decal(DEC_A, p.x, p.z, 11.5, 0.32, 0.72, 0.95, 0.18, 0, 3);
    for (const s of [-1, 1]) brazier97(p.x + s * 3.4, gy, p.z, false);
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU, mx = p.x + Math.cos(a) * (rr + 0.6), mz = p.z + Math.sin(a) * (rr + 0.6), my = terrainH(mx, mz); bAt(mx, mz).push().t(mx, my + 0.12, mz).ico(0.45 + R() * 0.25, [0.28, 0.44, 0.2], { jit: 0.22, sy: 0.45 }).pop(); }
  } else if (p.kind === 'tower') {
    const b = bAt(p.x, p.z), rt = yy => 4.3 - 0.4 * (yy / 26.5);
    b.push().t(p.x, y - 0.5, p.z);
    b.cyl(12, 4.3, 3.9, 26.5, [0.6, 0.58, 0.64], { vary: 0.05, cap1: true, capCol: [0.5, 0.48, 0.52] });
    b.push().t(0, 9, 0).cyl(12, rt(9) + 0.15, rt(9.6) + 0.15, 0.6, [0.47, 0.45, 0.52]).pop();
    b.push().t(0, 18, 0).cyl(12, rt(18) + 0.15, rt(18.6) + 0.15, 0.6, [0.47, 0.45, 0.52]).pop();
    for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; b.push().ry(a).t(0, 26.5, 3.6).box(1.0, 1.3, 0.7, [0.6, 0.58, 0.64]).pop(); }
    for (const wy of [5, 12.5, 15.5, 22]) for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + wy; b.push().ry(a).t(0, wy, rt(wy) - 0.05).box(0.75, 1.4, 0.3, [0.62, 0.4, 1.0], { e: 0.85 }).pop(); }
    b.push().t(0, 0.5, 4.2).box(1.6, 2.8, 0.3, [0.25, 0.16, 0.1]).pop();
    b.push().t(0, 26.5, 0).cyl(8, 2.3, 1.15, 2.2, [0.44, 0.42, 0.48], { cap1: true }).pop();
    b.push().t(0, 28.65, 0).cyl(8, 1.28, 1.0, 0.55, [0.26, 0.24, 0.32], { cap1: true }).pop();
    b.push().t(0, 29.22, 0); crystalShard99(b, 0.86, 3.0, [0.34, 0.16, 0.58], [0.68, 0.45, 0.98], [0.95, 0.85, 1.0], 0.45, 0.98, 6); b.pop();
    for (let k = 0; k < 4; k++) {
      const ha = k * Math.PI / 2, px = Math.cos(ha) * 2.55, pz = Math.sin(ha) * 2.55;
      b.push().t(px, 26.5, pz).cyl(6, 0.42, 0.28, 2.15, [0.42, 0.4, 0.47], { cap1: true }).pop();
      b.push().t(px, 28.72, pz); crystalShard99(b, 0.26, 1.1, [0.16, 0.44, 0.72], [0.52, 0.86, 1.0], [0.92, 0.98, 1.0], 0.4, 0.92, 6); b.pop();
    }
    b.pop();
    addCol({ t: 0, x: p.x, z: p.z, r: 4.3, top: y + 26 });
    shadowDecal(p.x, p.z, 7, 0.32);
    decal(DEC_B, p.x, p.z, 8.2, 0.5, 0.48, 0.52, 0.5, 0, 3, 0.05);
    decal(DEC_A, p.x, p.z, 6.2, 0.65, 0.42, 1.0, 0.26, 0, 3);
    for (const s of [-1, 1]) brazier97(p.x + s * 2.2, y, p.z + 6.4, false);
    for (const d of [9.0, 12.2]) if (lampFree48(p.x + 2.2, p.z + d)) lamp48(p.x + 2.2, p.z + d);
    const a = R() * TAU; addUpdraft(p.x + Math.sin(a) * 8.5, p.z + Math.cos(a) * 8.5, y + 26 + 9);
    for (let k = 0; k < 6; k++) { const q = randIn(p, R, 0.9); if (hyp(q[0] - p.x, q[1] - p.z) < 6) continue; propRock(q[0], terrainH(q[0], q[1]), q[1], 0.5 + R() * 0.8, R, [0.6, 0.58, 0.64]); }
  } else if (p.kind === 'ember') {
    for (let k = 0; k < 11; k++) { const q = randIn(p, R, 0.9); propCrystals(q[0], terrainH(q[0], q[1]), q[1], 1.1 + R() * 0.9, [1.0, 0.45, 0.12], R, 4); }
    for (let k = 0; k < 9; k++) { const q = randIn(p, R, 0.95); if (blockedNear(q[0], q[1], 1.5)) continue; propDeadTree(q[0], terrainH(q[0], q[1]), q[1], 0.9 + R() * 0.5, R); }
    for (let k = 0; k < 14; k++) { const q = randIn(p, R, 1); if (blockedNear(q[0], q[1], 1)) continue; propRock(q[0], terrainH(q[0], q[1]), q[1], 0.6 + R() * 1.6, R, PAL.rockD); }
    const b = bAt(p.x, p.z);
    b.push().t(p.x, y - 0.3, p.z).ry(R() * TAU).box(2.2, 9, 2.2, [0.14, 0.11, 0.13]);
    for (let k = 0; k < 4; k++) b.push().ry(k * Math.PI / 2).t(0, 1.5 + k * 1.6, 1.11).box(0.18, 2.4, 0.04, [1.0, 0.5, 0.15], { e: 1 }).pop();
    b.push().t(0, 8.65, 0).cyl(6, 1.25, 0.92, 0.55, [0.22, 0.17, 0.16], { cap1: true }).pop();
    for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2; b.push().t(Math.cos(a) * 0.88, 9.0, Math.sin(a) * 0.88).ry(-a).rz(-0.25).box(0.18, 0.8, 0.18, [0.18, 0.14, 0.15]).pop(); }
    b.push().t(0, 9.28, 0); crystalShard99(b, 0.76, 2.45, [0.65, 0.16, 0.05], [1.0, 0.48, 0.14], [1.0, 0.92, 0.65], 0.55, 1.0, 6); b.pop();
    b.pop();
    addCol({ t: 0, x: p.x, z: p.z, r: 1.5, top: y + 8.7 });
    decal(DEC_A, p.x, p.z, 14, 0.6, 0.22, 0.05, 0.4, 0, 4);
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + R() * 0.25, fx = p.x + Math.cos(a) * (4.5 + R() * 5), fz = p.z + Math.sin(a) * (4.5 + R() * 5); decal(DEC_A, fx, fz, 2.4 + R() * 1.4, 1.0, 0.38, 0.08, 0.34, 0, 3); if (k % 2 === 0) FIRES16.push({ x: fx, y: terrainH(fx, fz) + 0.1, z: fz, small: true }); }
    for (let k = 0; k < 9; k++) { const a = k / 9 * TAU, ox = p.x + Math.cos(a) * 7.5, oz = p.z + Math.sin(a) * 7.5, oy = terrainH(ox, oz); bAt(ox, oz).push().t(ox, oy - 0.15, oz).ry(-a).rx(0.28).crystal(5, 0.35 + R() * 0.2, 1.4 + R() * 1.0, [0.14, 0.11, 0.13], { vary: 0.06 }).pop(); }
  } else if (p.kind === 'peak') {
    const old = oldPeakFF88(), sy = terrainH(p.x, p.z);   /* (its look gives way to the Frostfang's: 1880) */
    bAt(p.x, p.z).push().t(p.x, sy - 0.6, p.z).crystal(6, 1.7, 7.5, [0.55, 0.85, 1.0], { e: 0.65 }).pop();
    addCol({ t: 0, x: p.x, z: p.z, r: 1.5, top: sy + 5, walk: false });
    for (let k = 0; k < 16; k++) { const q = randIn(p, R, 0.8); if (hyp(q[0] - p.x, q[1] - p.z) < 4) continue; propSnowRock(q[0], terrainH(q[0], q[1]), q[1], 0.7 + R() * 1.5, R); }
    for (let k = 0; k < 8; k++) { const q = randIn(p, R, 1.0); if (blockedNear(q[0], q[1], 1)) continue; propCrystals(q[0], terrainH(q[0], q[1]), q[1], 0.9 + R() * 0.8, PAL.ice, R, 4, 0.35); }
    const a = Math.atan2(-p.z, -p.x); addUpdraft(p.x + Math.cos(a) * 44, p.z + Math.sin(a) * 44);
    if (old) oldPeakOutFF88(old);
  } else if (p.kind === 'lake') {
    let sx = p.x, sz = p.z + p.r * 1.2;
    for (let t = 0; t < 40; t++) { const a = R() * TAU, d = p.r * 1.05 + R() * 8, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, h = terrainH(x, z); if (h > 1.4 && h < 9) { sx = x; sz = z; break; } }
    const sy = terrainH(sx, sz), b = bAt(sx, sz); p.ruin88 = { x: sx, z: sz };   /* (where its ruin stands: the tests and the pictures) */
    const ws = [0.8, 0.78, 0.74];   /* its columns broken, one fallen, its roof down in the reeds */
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * TAU, x = sx + Math.cos(a) * 3.2, z = sz + Math.sin(a) * 3.2, h = k % 3 === 1 ? 4.6 : 1.1 + R() * 2.2;
      if (k === 4) { b.push().t(x, sy + 0.32, z).ry(a + 1.1).rx(Math.PI / 2).t(0, -2.3, 0).cyl(6, 0.28, 0.28, 4.6, ws).pop(); continue; }
      b.push().t(x, sy - 0.3, z).cyl(6, 0.28, 0.28, h, mixc(ws, [0.16, 0.15, 0.14], 0.18)).pop(); addCol({ t: 0, x, z, r: 0.35, top: sy - 0.3 + h });
    }
    b.push().t(sx, sy - 0.4, sz).cyl(6, 3.9, 3.9, 0.5, [0.74, 0.72, 0.68], { cap1: true }).pop();
    { const ra = Math.atan2(sz - p.z, sx - p.x) + (R() < 0.5 ? 0.7 : -0.7), rx = sx + Math.cos(ra) * 9, rz = sz + Math.sin(ra) * 9, ry = terrainH(rx, rz), rc = [0.2, 0.28, 0.3];   /* (its roof broke as it fell: the lower ring lies away from the lake, its tip beside it) */
      if (ry > 0.3) { b.push().t(rx, ry - 0.25, rz).ry(-ra).rz(0.28).cyl(6, 4.4, 1.7, 1.5, rc, { cap0: true, cap1: true, vary: 0.08 }).pop(); addCol({ t: 0, x: rx, z: rz, r: 3.6, top: ry + 1.2 }); }
      const tx = sx + Math.cos(ra - 1.3) * 5.2, tz = sz + Math.sin(ra - 1.3) * 5.2, ty = terrainH(tx, tz); if (ty > 0.3) b.push().t(tx, ty + 0.6, tz).ry(R() * TAU).rz(1.75).t(0, -0.45, 0).cyl(6, 1.7, 0, 0.9, rc, { cap0: true }).pop(); }
    b.push().t(sx, sy + 0.08, sz).cyl(6, 0.78, 0.56, 1.18, [0.62, 0.61, 0.58], { cap1: true }).pop();
    b.push().t(sx, sy + 1.32, sz); crystalShard99(b, 0.44, 1.55, [0.16, 0.56, 0.58], [0.54, 0.96, 0.92], [0.92, 1.0, 0.98], 0.42, 0.96, 6); b.pop();
    for (let k = 0; k < 160; k++) { const a = R() * TAU, d = p.r * (0.6 + R() * 0.55), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, h = terrainH(x, z); if (h > -0.6 && h < 1.4) propTuft(x, h, z, R, [0.35, 0.55, 0.22]); }
    for (let k = 0; k < 9; k++) { const a = R() * TAU, d = p.r * (0.35 + R() * 0.25), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d; if (terrainH(x, z) > -1.2) continue; bAt(x, z).push().t(x, 0.1, z).cyl(8, 0.5 + R() * 0.35, 0.5, 0.03, [0.3, 0.62, 0.3], { cap1: true }).pop(); }
    const ix = p.x + 1.2, iz = p.z - 0.8; propTree(ix, terrainH(ix, iz), iz, 1.0, R, TREE_MEADOW);
  } else if (p.kind === 'forest') {
    const ex = p.x, ez = p.z, ey = terrainH(ex, ez), b = bAt(ex, ez);
    b.push().t(ex, ey - 0.3, ez);
    b.cyl(8, 1.7, 1.1, 9, [0.36, 0.25, 0.17], { vary: 0.06 });
    for (let k = 0; k < 5; k++) b.push().ry(k * TAU / 5).t(0, 1.7, 1.0).rx(Math.PI - 0.9).cyl(5, 0.55, 0.15, 2.4, [0.36, 0.25, 0.17]).pop();
    b.push().t(0, 10.5, 0).ico(5.5, [0.25, 0.55, 0.38], { jit: 0.15, vary: 0.1, sy: 0.75, sw: 0.25 }).pop();
    b.push().t(3.5, 8.8, 1.5).ico(3.2, [0.3, 0.62, 0.42], { jit: 0.2, vary: 0.1, sw: 0.3 }).pop();
    b.push().t(-3.2, 9.4, -1.8).ico(3.4, [0.22, 0.5, 0.36], { jit: 0.2, vary: 0.1, sw: 0.3 }).pop();
    b.pop();
    addCol({ t: 0, x: ex, z: ez, r: 1.8, top: ey + 8.5, walk: false });
    shadowDecal(ex, ez, 8, 0.38);
    for (let k = 0; k < 14; k++) { const a = k / 14 * TAU, x = p.x + Math.cos(a) * 6.5, z = p.z + Math.sin(a) * 6.5; propMush(x, terrainH(x, z), z, 1.1, [0.95, 0.32, 0.42], 0.55); }
    for (let k = 0; k < 50; k++) { const q = randIn(p, R, 1); if (hyp(q[0] - p.x, q[1] - p.z) < 9) continue; propMush(q[0], terrainH(q[0], q[1]), q[1], 0.7 + R() * 1.5, R() < 0.5 ? [0.3, 0.8, 1.0] : [0.62, 0.42, 1.0], 0.85); }
  } else if (p.kind === 'mesa') {
    const b = bAt(p.x, p.z); let yy = y - 0.6;
    for (const [r0, r1, h] of [[9.5, 8.6, 6.5], [7.4, 6.6, 5.4], [5.3, 4.6, 4.3]]) { strataCyl(b, p.x, yy, p.z, r0, r1, h, R, 11); addCol({ t: 0, x: p.x, z: p.z, r: (r0 + r1) / 2, top: yy + h }); yy += h; }
    shadowDecal(p.x, p.z, 12, 0.3);
    const ua = R() * TAU; addUpdraft(p.x + Math.cos(ua) * 12.5, p.z + Math.sin(ua) * 12.5, yy + 8);
    for (let k = 0; k < 2; k++) { const a = ua + Math.PI * (0.6 + k * 0.8) + (R() - 0.5) * 0.4, d = 20 + R() * 5, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d; propArch(x, terrainH(x, z), z, a + Math.PI / 2, 0.9 + R() * 0.3, R); }
    for (let k = 0; k < 7; k++) { const q = randIn(p, R, 1.05); if (hyp(q[0] - p.x, q[1] - p.z) < 13 || blockedNear(q[0], q[1], 2.5)) continue; propHoodoo(q[0], terrainH(q[0], q[1]), q[1], 0.8 + R() * 0.5, R); }
    for (let k = 0; k < 9; k++) { const q = randIn(p, R, 1.0); if (hyp(q[0] - p.x, q[1] - p.z) < 11 || blockedNear(q[0], q[1], 1.2)) continue; propCactus(q[0], terrainH(q[0], q[1]), q[1], 0.8 + R() * 0.5, R); }
    for (let k = 0; k < 10; k++) { const q = randIn(p, R, 1.1); if (hyp(q[0] - p.x, q[1] - p.z) < 11 || blockedNear(q[0], q[1], 1)) continue; propRock(q[0], terrainH(q[0], q[1]), q[1], 0.5 + R() * 1.3, R, PAL.redRock); }
  } else if (p.kind === 'crater') {
    const cy = terrainH(p.x, p.z), b = bAt(p.x, p.z);
    b.push().t(p.x, cy - 0.8, p.z).ico(3.3, [0.17, 0.14, 0.2], { jit: 0.25, vary: 0.1, sy: 0.8 }).pop();
    for (let k = 0; k < 8; k++) { const a = R() * TAU; b.push().t(p.x + Math.cos(a) * 2.3, cy + R() * 1.5 - 0.3, p.z + Math.sin(a) * 2.3).rz((R() - 0.5) * 1.3).rx((R() - 0.5) * 1.3).crystal(5, 0.35 + R() * 0.3, 1.6 + R() * 1.6, k % 2 ? MANA_COL : [0.78, 0.52, 1.0], { e: 0.95 }).pop(); }
    addCol({ t: 0, x: p.x, z: p.z, r: 3.1, top: cy + 2.0 });
    decal(DEC_A, p.x, p.z, 13, 0.3, 0.42, 0.95, 0.5, 0, 4);
    for (let k = 0; k < 15; k++) {
      const a = k / 15 * TAU + R() * 0.25, d = p.r * (0.96 + R() * 0.14), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, y = terrainH(x, z), bb = bAt(x, z);
      if (k % 3 === 0) bb.push().t(x, y - 0.4, z).ry(Math.PI / 2 - a).rx(0.25 + R() * 0.3).crystal(5, 0.45 + R() * 0.25, 2.2 + R() * 1.4, [0.78, 0.52, 1.0], { e: 0.7 }).pop();
      else bb.push().t(x, y - 0.5, z).ry(Math.PI / 2 - a).rx(0.25 + R() * 0.3).cyl(5, 0.6 + R() * 0.45, 0, 2.2 + R() * 2, [0.5, 0.44, 0.56], { vary: 0.12 }).pop();
      addCol({ t: 0, x, z, r: 0.7, top: y + 1.8, walk: false });
    }
    for (let k = 0; k < 12; k++) { const q = randIn(p, R, 0.78); if (hyp(q[0] - p.x, q[1] - p.z) < 6.5 || blockedNear(q[0], q[1], 1.2)) continue; propCrystals(q[0], terrainH(q[0], q[1]), q[1], 0.8 + R() * 0.8, R() < 0.5 ? MANA_COL : [0.78, 0.52, 1.0], R, 3, 0.8); }
    for (let k = 0; k < 10; k++) { const q = randIn(p, R, 0.9); if (blockedNear(q[0], q[1], 1)) continue; propRock(q[0], terrainH(q[0], q[1]), q[1], 0.5 + R() * 1.2, R, PAL.rockD); }
  } else if (p.kind === 'fen') {
    for (let k = 0; k < 18; k++) { const q = randIn(p, R, 0.95), h = terrainH(q[0], q[1]); if (h < 0.3 || blockedNear(q[0], q[1], 1.5)) continue; propDeadTree(q[0], h, q[1], 0.9 + R() * 0.5, R, [0.22, 0.2, 0.16]); }
    for (let k = 0; k < 44; k++) { const q = randIn(p, R, 1), h = terrainH(q[0], q[1]); if (h < 0.2) continue; propMush(q[0], h, q[1], 0.6 + R() * 1.2, R() < 0.5 ? [0.45, 1.0, 0.6] : [0.3, 0.8, 1.0], 0.9); }
    for (let k = 0; k < 280; k++) { const q = randIn(p, R, 1.05), h = terrainH(q[0], q[1]); if (h > -0.5 && h < 2.6) propTuft(q[0], h, q[1], R, R() < 0.5 ? [0.3, 0.45, 0.2] : [0.44, 0.5, 0.24]); }
    for (let k = 0; k < 28; k++) { const q = randIn(p, R, 0.95); if (terrainH(q[0], q[1]) > -0.4) continue; bAt(q[0], q[1]).push().t(q[0], 0.12, q[1]).cyl(8, 0.4 + R() * 0.35, 0.4, 0.03, [0.3, 0.55, 0.28], { cap1: true }).pop(); }
    let hx = p.x, hz = p.z;
    for (let t = 0; t < 30; t++) { const q = randIn(p, R, 0.6); if (terrainH(q[0], q[1]) > 0.6 && !blockedNear(q[0], q[1], 3)) { hx = q[0]; hz = q[1]; break; } }
    const hy = terrainH(hx, hz), b = bAt(hx, hz);
    for (const [sx, sz] of [[-1.6, -1.6], [1.6, -1.6], [1.6, 1.6], [-1.6, 1.6]]) b.push().t(hx + sx, hy - 0.5, hz + sz).box(0.25, 2.3, 0.25, PAL.wood).pop();
    b.push().t(hx, hy + 1.6, hz).box(3.9, 0.25, 3.9, PAL.wood).pop();
    b.push().t(hx, hy + 1.85, hz).box(3.2, 2.4, 3.2, [0.36, 0.3, 0.24]).pop();
    b.push().t(hx, hy + 4.2, hz).cyl(4, 3.0, 0, 2.2, [0.25, 0.3, 0.2], { rot: Math.PI / 4, cap0: true }).pop();
    b.push().t(hx + 1.61, hy + 2.8, hz).box(0.05, 0.6, 0.6, [0.6, 1.0, 0.5], { e: 0.85 }).pop();
    addCol({ t: 1, x: hx, z: hz, hw: 1.95, hd: 1.95, top: hy + 4.4, walk: false });
    decal(DEC_A, p.x, p.z, 20, 0.08, 0.3, 0.16, 0.25, 0, 4);
  } else if (p.kind === 'harbor') {
    const ox = Math.cos(p.a), oz = Math.sin(p.a), px = -oz, pz = ox, deck = 1.75, ang = Math.atan2(ox, oz);
    for (let k = -1; k <= 1; k++) {
      const L = k === 0 ? 32 : 20 + R() * 6, sx = p.x + px * k * 12, sz = p.z + pz * k * 12;
      let s0 = -4; for (let t = -14; t < 24; t += 0.5) { if (terrainH(sx + ox * t, sz + oz * t) < deck - 0.45) { s0 = t - 2.5; break; } }
      const cx = sx + ox * (s0 + L / 2), cz = sz + oz * (s0 + L / 2);
      bAt(cx, cz).push().t(cx, deck - 0.25, cz).ry(ang).box(2.6, 0.25, L, [0.52, 0.37, 0.24], { vary: 0.06 }).pop();
      for (let t = 0; t <= L; t += 4) for (const sd of [-1, 1]) { const qx = sx + ox * (s0 + t) + px * sd * 1.2, qz = sz + oz * (s0 + t) + pz * sd * 1.2; bAt(qx, qz).push().t(qx, -3, qz).cyl(5, 0.16, 0.16, deck + 3.4, PAL.trunkD).pop(); if (t > 0 && t % 8 === 0) bAt(qx, qz).push().t(qx, deck, qz).cyl(6, 0.19, 0.17, 0.58, [0.28, 0.2, 0.14], { cap1: true }).pop(); }
      addCol({ t: 1, x: cx, z: cz, hw: 1.3, hd: L / 2, cs: Math.cos(ang), sn: Math.sin(ang), top: deck, bot: deck - 0.6 });
      const ex = sx + ox * (s0 + L - 0.7), ez = sz + oz * (s0 + L - 0.7);
      bAt(ex, ez).push().t(ex, deck, ez).box(0.18, 1.6, 0.18, PAL.wood).t(0, 1.6, 0).box(0.45, 0.45, 0.45, [1, 0.8, 0.45], { e: 0.9 }).pop();
      TORCH15.push({ x: ex, y: deck + 1.85, z: ez });
      if (k === 0) { const mx = sx + ox * (s0 + L * 0.45) + px * 0.95, mz = sz + oz * (s0 + L * 0.45) + pz * 0.95; bAt(mx, mz).push().t(mx, deck, mz).cyl(6, 0.42, 0.38, 0.22, [0.68, 0.56, 0.36], { cap1: true }).pop(); }
      if (R() < 0.85) { const t = s0 + L * (0.45 + R() * 0.3), sd = R() < 0.5 ? -1 : 1, bx = sx + ox * t + px * sd * 3.1, bz = sz + oz * t + pz * sd * 3.1; boat(bx, bz, ang + (R() - 0.5) * 0.3, R); }
    }
    const lx = p.x - ox * 12 + px * 24, lz = p.z - oz * 12 + pz * 24, ly = terrainH(lx, lz), b = bAt(lx, lz); p.ruin88 = { x: lx, z: lz };
    const lst = [0.58, 0.56, 0.53], lsoot = [0.12, 0.11, 0.1];   /* broken in half, its stripes burnt to soot, its lamp room down on the shore */
    for (let k = 0; k < 3; k++) b.push().t(lx, ly - 0.5 + k * 2.6, lz).cyl(10, 2.3 - k * 0.17, 2.3 - (k + 1) * 0.17, 2.6, k % 2 ? lst : mixc([0.45, 0.2, 0.17], lsoot, 0.45), { vary: 0.05 }).pop();
    for (let k = 0; k < 7; k++) { const a = k / 7 * TAU + 0.2, r = 2.3 - 3 * 0.17 - 0.22, h = 0.5 + R() * 2.8; b.push().t(lx + Math.cos(a) * r, ly - 0.5 + 7.8, lz + Math.sin(a) * r).ry(-a).box(0.55, h, 1.55, mixc(lst, lsoot, 0.2 + 0.4 * (h / 3.3))).pop(); }   /* (its broken rim) */
    FIRES16.push({ x: lx, y: ly + 7.6, z: lz }); TORCH15.push({ x: lx, y: ly + 8.6, z: lz });
    { const fa = p.a + 0.9, fx = lx + Math.cos(fa) * 9, fz = lz + Math.sin(fa) * 9, fy = terrainH(fx, fz); if (fy > 0.2) { b.push().t(fx, fy + 1.0, fz).ry(-fa).rz(1.35).t(0, -1.6, 0).cyl(10, 1.6, 1.6, 0.3, [0.2, 0.2, 0.22], { cap0: true, cap1: true }).t(0, 0.3, 0).cyl(8, 1.0, 1.0, 1.4, [0.3, 0.27, 0.22]).t(0, 1.4, 0).cyl(8, 1.4, 0, 1.6, [0.2, 0.2, 0.22], { cap0: true }).pop(); addCol({ t: 0, x: fx, z: fz, r: 1.7, top: fy + 1.9 }); } }
    addCol({ t: 0, x: lx, z: lz, r: 2.3, top: ly + 9.5, walk: false });
    shadowDecal(lx, lz, 4, 0.3);
    for (let k = 0; k < 2; k++) { const hx = p.x - ox * (11 + k * 2) + px * (k ? -13 : -1), hz = p.z - oz * (11 + k * 2) + pz * (k ? -13 : -1); if (!blockedNear(hx, hz, 2.5)) propHut(hx, terrainH(hx, hz), hz, ang + Math.PI); }
    for (let k = 0; k < 9; k++) { const t = R() * 10 - 6, sd = (R() - 0.5) * 30, x = p.x + ox * t + px * sd, z = p.z + oz * t + pz * sd, y = terrainH(x, z); if (y < 0.4 || blockedNear(x, z, 0.9)) continue; if (R() < 0.5) { const a = R() * TAU; bAt(x, z).push().t(x, y - 0.05, z).ry(a).box(1.0, 1.0, 1.0, [0.6, 0.45, 0.28], { vary: 0.08 }).pop(); addCol({ t: 1, x, z, hw: 0.5, hd: 0.5, cs: Math.cos(a), sn: Math.sin(a), top: y + 0.95 }); } else { bAt(x, z).push().t(x, y - 0.05, z).cyl(8, 0.4, 0.4, 1.0, [0.45, 0.3, 0.18], { cap1: true, vary: 0.06 }).pop(); addCol({ t: 0, x, z, r: 0.42, top: y + 0.95 }); } }
  } else if (p.kind === 'shrine') {
    const b = bAt(p.x, p.z), stone = [0.72, 0.7, 0.66];
    b.push().t(p.x, y - 0.45, p.z).box(11, 0.75, 11, stone, { vary: 0.04 }).pop();
    addCol({ t: 1, x: p.x, z: p.z, hw: 5.5, hd: 5.5, top: y + 0.3 });
    /* the Fallen Temple — the pagoda burnt out */
    const yy = y + 0.3, pw = 5.2, ph = 2.6, ash = [0.34, 0.31, 0.29], chr = [0.14, 0.1, 0.08], to = { x: p.x, y: yy, z: p.z, a: 0 };
    for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) b.push().t(p.x + sx * pw * 0.5, yy, p.z + sz * pw * 0.5).box(0.32, ph * (0.55 + 0.45 * (((sx + sz + 2) / 2) % 2)), 0.32, chr).pop();
    for (let k = 0; k < 4; k++) for (let s = 0; s < 4; s++) {
      if ((k === 0 || k === 2) && s === 1) continue;   /* (two doorways) */
      const hh = ph * (0.3 + R() * 0.65); to.a = k * Math.PI / 2;
      lbox(to, -pw * 0.5 + s * pw * 0.25 + 0.02, -pw * 0.5 + (s + 1) * pw * 0.25 - 0.02, 0, hh, pw * 0.5 - 0.32, pw * 0.5 - 0.02, mixc([0.86, 0.82, 0.74], ash, 0.4 + R() * 0.35), { vary: 0.04 });
    }
    for (const [d, ang, w] of [[8.6, 0.8, 4.0], [9.4, 2.9, 2.9]]) { const rx = p.x + Math.cos(ang) * d, rz = p.z + Math.sin(ang) * d, ry = terrainH(rx, rz); const rw = w * 0.5 + 1.25; b.push().t(rx, ry + 0.4, rz).ry(ang).rz(0.5).cyl(4, rw * 1.414, w * 0.32, 0.95, [0.3, 0.12, 0.1], { rot: Math.PI / 4, cap0: true, vary: 0.06 }).pop(); addCol({ t: 0, x: rx, z: rz, r: rw * 0.9, top: ry + 1.4 }); }   /* (its roofs, fallen) */
    for (let k = 0; k < 16; k++) { const a = R() * TAU, d = 2 + R() * 5, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, s = 0.3 + R() * 0.4; b.push().t(x, (d < 5.5 ? yy : terrainH(x, z)) + s * 0.2, z).ry(R() * TAU).box(s * 1.5, s * 0.6, s, mixc([0.6, 0.18, 0.14], chr, R())).pop(); }   /* (fallen tiles and timbers) */
    shadowDecal(p.x, p.z, 8, 0.3);
    const pd = p.pond, ga = Math.atan2(pd.z - p.z, pd.x - p.x) + Math.PI, gx = p.x + Math.cos(ga) * 13, gz = p.z + Math.sin(ga) * 13, gy = terrainH(gx, gz);
    b.push().t(gx, gy + 2.6, gz).ry(Math.atan2(Math.cos(ga), Math.sin(ga)));
    for (let k = 0; k < 14; k++) { if (k === 4 || k === 5 || k === 9) continue; b.push().rz(k / 14 * TAU).t(0, 2.35, 0).box(0.62, 1.15, 0.62, mixc(stone, [0.2, 0.19, 0.18], 0.25), { vary: 0.05 }).pop(); }   /* (stones gone from the moon gate) */
    b.pop();
    for (const sd of [-1, 1]) addCol({ t: 0, x: gx - Math.sin(ga) * sd * 3.0, z: gz + Math.cos(ga) * sd * 3.0, r: 0.7, top: gy + 4.5 });
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * TAU + 0.3, x = p.x + Math.cos(a) * 7.8, z = p.z + Math.sin(a) * 7.8, ly = terrainH(x, z);
      if (hyp(x - pd.x, z - pd.z) < pd.r + 1) continue;
      b.push().t(x, ly - 0.1, z).box(0.6, 0.4, 0.6, stone).t(0, 0.4, 0).box(0.26, 0.9, 0.26, stone).t(0, 0.9, 0).box(0.56, 0.46, 0.56, [1.0, 0.78, 0.42], { e: 0.9 }).t(0, 0.46, 0).cyl(4, 0.58, 0.06, 0.36, stone, { rot: Math.PI / 4, cap0: true }).pop();
      FIRES16.push({ x, y: ly + 1.38, z, small: true }); TORCH15.push({ x, y: ly + 1.75, z });
      addCol({ t: 0, x, z, r: 0.4, top: ly + 2 });
    }
    /* flat stone stepping path leading toward the pond */
    { const pa = Math.atan2(pd.z - p.z, pd.x - p.x), dist = hyp(pd.x - p.x, pd.z - p.z) - pd.r - 0.4;
      for (let s = 6.3; s < dist; s += 1.45) { const sx = p.x + Math.cos(pa) * s, sz = p.z + Math.sin(pa) * s; bAt(sx, sz).push().t(sx, terrainH(sx, sz) + 0.02, sz).ry(pa + (R() - 0.5) * 0.4).cyl(6, 0.55, 0.52, 0.12, [0.76, 0.74, 0.68], { cap1: true }).pop(); } }
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + R() * 0.28, d = 14 + R() * 4.5, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d; if (hyp(x - pd.x, z - pd.z) < pd.r + 2.5 || hyp(x - gx, z - gz) < 4.5 || blockedNear(x, z, 1.5)) continue; if (k % 2 === 0) propCherry(x, terrainH(x, z), z, 1.0 + R() * 0.3, R); else propTree(x, terrainH(x, z), z, 0.9 + R() * 0.25, R, [[0.34, 0.6, 0.28], [0.42, 0.66, 0.32]]); }
    for (let k = 0; k < 7; k++) { const a = R() * TAU, d = R() * pd.r * 0.6, x = pd.x + Math.cos(a) * d, z = pd.z + Math.sin(a) * d; bAt(x, z).push().t(x, 0.12, z).cyl(8, 0.45 + R() * 0.3, 0.45, 0.03, [0.32, 0.64, 0.3], { cap1: true }).pop(); if (R() < 0.5) bAt(x, z).push().t(x, 0.2, z).ico(0.16, [1, 0.72, 0.86], { e: 0.25 }).pop(); }
  }
}

function boat(x, z, ang, R) {
  const b = bAt(x, z), hull = [0.5, 0.33, 0.2];
  b.push().t(x, -0.35, z).ry(ang);
  b.box(1.7, 0.75, 4.2, hull, { vary: 0.05 });
  b.push().t(0, 0, 2.1).ry(Math.PI / 4).box(1.2, 0.75, 1.2, hull).pop();
  b.push().t(0, 0.62, 0).box(1.4, 0.06, 3.9, [0.62, 0.45, 0.28]).pop();
  if (R() < 0.6) { b.push().t(0, 0.6, 0.4).box(0.1, 3.2, 0.1, PAL.wood).pop(); b.push().t(0.06, 1.3, 0.4).box(0.03, 2.2, 1.6, [0.92, 0.9, 0.84]).pop(); }
  b.pop();
  addCol({ t: 1, x, z, hw: 0.85, hd: 2.4, cs: Math.cos(ang), sn: Math.sin(ang), top: 0.3 });
}
/* ---------- broken ancient walled city (Oldwall Ruins) ---------- */
function buildRuinedCity99(p, R) {
  const cx = p.x, cz = p.z, y = p.h || terrainH(cx, cz), RW = 46, a0 = 0.42;
  /* fragmented inner plaza paving + mossy soil patches */
  decal(DEC_B, cx, cz, 12.5, 0.48, 0.45, 0.39, 0.56, 3, 3, 0.055);
  /* broken cobblestone cross-streets with missing gaps */
  for (let k = 0; k < 4; k++) {
    const a = a0 + k * Math.PI / 2, ux = Math.cos(a), uz = Math.sin(a);
    for (let s = 11; s < RW + 8; s += 11) {
      if (s === 22 && k % 2 === 1) continue;
      const pts = [[cx + ux * s, cz + uz * s], [cx + ux * Math.min(s + 7.5, RW + 8), cz + uz * Math.min(s + 7.5, RW + 8)]];
      decalRibbon99(DEC_B, pts, 2.4, [0.49, 0.46, 0.4], 0.52, 0.055, k * 13 + s);
    }
  }
  /* collapsed outer curtain wall arcs (Conzenian siege ruins with breaches & jagged battlements) */
  const N = 26;
  for (let i = 0; i < N; i++) {
    const a = a0 + i / N * TAU;
    if ([0, 6, 7, 13, 19, 20].includes(i)) continue;
    const x = cx + Math.cos(a) * RW, z = cz + Math.sin(a) * RW;
    const O = { x, y: terrainH(x, z) - 0.3, z, a: Math.atan2(Math.cos(a), Math.sin(a)) };
    const h = i % 3 === 0 ? 1.8 + R() * 1.4 : 3.8 + R() * 3.2;
    lbox(O, -4.6, 4.6, -0.4, h, -0.95, 0.95, mixc(STONE88, [0.24, 0.25, 0.22], R() * 0.28), { vary: 0.07 });
    if (h > 4.5) lbox(O, -2.2, 2.2, h, h + 0.85, -0.9, 0.9, STONE88, { vary: 0.06 });
    if (R() < 0.65) rubble88(x, z, 3.8, 7, STONE88, R);
  }
  /* 4 broken bastion towers flanking the ancient gates */
  for (let k = 0; k < 4; k++) {
    const a = a0 + k * Math.PI / 2 + 0.24;
    ruinTower88(cx + Math.cos(a) * (RW - 1), cz + Math.sin(a) * (RW - 1), R);
  }
  /* ruined noble halls & collapsed townhouses inside the broken walls */
  for (let k = 0; k < 6; k++) {
    const a = a0 + Math.PI / 4 + k * TAU / 6, d = 22 + (k % 2) * 8;
    const hx = cx + Math.cos(a) * d, hz = cz + Math.sin(a) * d;
    if (!blockedNear(hx, hz, 3.5)) ruinCottage88(hx, hz, -a + Math.PI * 0.5, R);
  }
  /* toppled archmage statue & broken pillars in the ruined square */
  statue88(cx - 2, cz - 2, a0 + 0.6, R);
  for (let k = 0; k < 6; k++) {
    const a = k / 6 * TAU + 0.2, px = cx + Math.cos(a) * 11.5, pz = cz + Math.sin(a) * 11.5;
    if (!blockedNear(px, pz, 1.2)) propPillar(px, terrainH(px, pz), pz, 1.4 + R() * 3.8, R, true);
  }
  /* nature reclaiming the ruins */
  for (let k = 0; k < 8; k++) {
    const a = R() * TAU, d = 14 + R() * 26, tx = cx + Math.cos(a) * d, tz = cz + Math.sin(a) * d;
    if (blockedNear(tx, tz, 1.8)) continue;
    if (k % 2 === 0) propDeadTree(tx, terrainH(tx, tz), tz, 0.72 + R() * 0.28, R, [0.3, 0.25, 0.2]);
    else propShrub(tx, terrainH(tx, tz), tz, 0.6 + R() * 0.4, [0.28, 0.46, 0.2]);
  }
  brazier97(cx + 8, y, cz + 4, false);
  brazier97(cx - 8, y, cz - 4, false);
  if (typeof lamp48 === 'function') {
    lamp48(cx + 6.5, cz - 9.5);
    lamp48(cx - 6.5, cz + 9.5);
  }
  p.r = RW + 10;
}
//# sourceURL=game/5-world/0070_props-landmarks-sky-isles-mana.js
