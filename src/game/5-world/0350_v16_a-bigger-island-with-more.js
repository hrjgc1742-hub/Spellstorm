/* ===== 0350_v16_a-bigger-island-with-more.js · 5 World ===== */ 'use strict';
/* ===== Realm camps, shrines, vaults, shipwrecks & campfires (POI table lives in 0060) ===== */
VEGK = 1.2;

/* two shipwrecks on the coast, away from the other landmarks */

const FIRES16 = [];
function gy16(x, z) { return groundAt(x, z, terrainH(x, z) + 3); }
function buildCamp16(p, R) {
  const tents = [[0.62, 0.3, 0.22], [0.3, 0.42, 0.6], [0.46, 0.5, 0.3]];
  for (let i = 0; i < 3; i++) {
    const a = i / 3 * TAU + R() * 0.5, d = 7 + R() * 2, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, y = gy16(x, z), c = tents[i];
    bAt(x, z).push().t(x, y - 0.1, z).ry(-a + Math.PI / 4).cyl(4, 2.4, 0.06, 3.3, c, { vary: 0.06 }).pop();
    bAt(x, z).push().t(x, y + 3.1, z).cyl(5, 0.06, 0.04, 0.9, [0.45, 0.32, 0.2]).pop();
    addCol({ t: 0, x, z, r: 1.7, top: y + 3, walk: false });
  }
  const y = gy16(p.x, p.z);
  for (let k = 0; k < 8; k++) { const a = k / 8 * TAU, x = p.x + Math.cos(a) * 1.1, z = p.z + Math.sin(a) * 1.1; bAt(x, z).push().t(x, y + 0.1, z).ico(0.3, [0.42, 0.4, 0.38], { jit: 0.3 }).pop(); }
  for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI; bAt(p.x, p.z).push().t(p.x, y + 0.25, p.z).ry(a).rz(Math.PI / 2).t(0, -0.7, 0).cyl(6, 0.13, 0.11, 1.4, [0.35, 0.24, 0.15]).pop(); }
  /* wooden cooking tripod & hanging iron kettle above the embers */
  for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + 0.2; bAt(p.x, p.z).push().t(p.x + Math.cos(a) * 1.15, y, p.z + Math.sin(a) * 1.15).ry(-a).rz(0.42).cyl(5, 0.055, 0.04, 2.55, [0.34, 0.24, 0.15]).pop(); }
  bAt(p.x, p.z).push().t(p.x, y + 1.05, p.z).ico(0.32, [0.14, 0.14, 0.16], { jit: 0.05, sy: 0.8 }).pop();
  /* 3 log benches encircling the campfire */
  for (let k = 0; k < 3; k++) { const a = k / 3 * TAU + 0.85, lx = p.x + Math.cos(a) * 3.1, lz = p.z + Math.sin(a) * 3.1, ly = gy16(lx, lz); bAt(lx, lz).push().t(lx, ly + 0.22, lz).ry(-a).rz(Math.PI / 2).t(0, -1.0, 0).cyl(7, 0.22, 0.2, 2.0, [0.38, 0.26, 0.17], { cap0: true, cap1: true }).pop(); addCol({ t: 1, x: lx, z: lz, hw: 0.25, hd: 1.0, cs: Math.cos(-a), sn: Math.sin(-a), top: ly + 0.45 }); }
  FIRES16.push({ x: p.x, y: y + 0.3, z: p.z }); TORCH15.push({ x: p.x, y: y + 1.2, z: p.z });
  for (let k = 0; k < 3; k++) { const a = R() * TAU, d = 4 + R() * 3; crate15(p.x + Math.cos(a) * d, p.z + Math.sin(a) * d, 0.8 + R() * 0.3, R, k === 2); }
  const bx = p.x + 3.2, bz = p.z - 3.2, by = gy16(bx, bz), cst = bioStyle98(p.x, p.z);
  addFlag69(bx, by, bz, 4.2, 1.4, 0.9, cst.banner, 0.1, true);
  addFlag69(p.x - 4.2, gy16(p.x - 4.2, p.z + 3.2), p.z + 3.2, 3.8, 1.2, 0.8, cst.bunting[1 % cst.bunting.length], 0.08, true);
}
function buildShrine16(p, R) {
  const y = gy16(p.x, p.z), stone = [0.7, 0.68, 0.66], cols = [[0.45, 0.8, 1], [0.85, 0.5, 1], [0.5, 1, 0.6], [1, 0.8, 0.4]], cc = cols[Math.floor(R() * 4)];
  decal(DEC_A, p.x, p.z, 6.8, cc[0], cc[1], cc[2], 0.34, 0, 3);
  bAt(p.x, p.z).push().t(p.x, y - 0.3, p.z).box(6.4, 0.5, 6.4, stone, { vary: 0.05 }).pop();
  for (const [dx, dz] of [[-2.4, -2.4], [2.4, -2.4], [-2.4, 2.4], [2.4, 2.4]]) { bAt(p.x + dx, p.z + dz).push().t(p.x + dx, y + 0.2, p.z + dz).cyl(8, 0.32, 0.28, 3.6, stone, { vary: 0.05 }).pop(); addCol({ t: 0, x: p.x + dx, z: p.z + dz, r: 0.4, top: y + 3.8, walk: false }); brazier97(p.x + dx * 1.48, y, p.z + dz * 1.48, false); }
  bAt(p.x, p.z).push().t(p.x, y + 3.8, p.z).box(6.0, 0.45, 6.0, stone, { vary: 0.05 }).pop(); addCol({ t: 1, x: p.x, z: p.z, hw: 3, hd: 3, cs: 1, sn: 0, top: y + 4.25, bot: y + 3.8, walk: true });
  bAt(p.x, p.z).push().t(p.x, y + 0.2, p.z).box(1.2, 0.9, 1.2, stone).pop(); bAt(p.x, p.z).push().t(p.x, y + 1.1, p.z).crystal(6, 0.35, 1.5, cc, { e: 0.8, hb: 0.3 }).pop();
  TORCH15.push({ x: p.x, y: y + 2, z: p.z });
}
function buildVault16(p, R) {
  const y = gy16(p.x, p.z), a = R() * TAU, W = 9, D = 7, H = 4.2, wall = [0.5, 0.48, 0.46], o = { x: p.x, z: p.z, a };
  const at = (lx, lz) => wp15(o, lx, lz);
  /* (each wall's foot at the lowest ground along it, its top where it was — the pad is not quite flat at the vault's…) */
  const foot = (q, w, d, aa) => Math.min(y, ground854({ x: q[0], z: q[1], a: aa }, [-w / 2, w / 2, -d / 2, d / 2], 0.5).lo - 0.1);
  for (const [lx, lz, w, d, aa] of [[0, -D / 2, W, 0.8, a], [-W / 2, 0, D, 0.8, a + Math.PI / 2], [W / 2, 0, D, 0.8, a + Math.PI / 2]]) { const q = at(lx, lz), yb = foot(q, w, d, aa); piece15(q[0], yb, q[1], w, H + y - yb, d, aa, wall, 'stone', 220); }
  for (const s of [-1, 1]) { const q = at(s * (W / 4 + 0.6), D / 2), yb = foot(q, W / 2 - 1.2, 0.8, a); piece15(q[0], yb, q[1], W / 2 - 1.2, H + y - yb, 0.8, a, wall, 'stone', 220); }
  const lt = at(0, D / 2); bAt(lt[0], lt[1]).push().t(lt[0], y + H - 0.4, lt[1]).ry(a).box(2.6, 0.5, 0.9, [0.85, 0.68, 0.3], { e: 0.3 }).pop();
  /* gilded flanking columns, threshold steps & floor rune seal */
  for (const s of [-1, 1]) { const qp = at(s * 1.45, D / 2 + 0.55); bAt(qp[0], qp[1]).push().t(qp[0], y - 0.1, qp[1]).cyl(8, 0.32, 0.28, H - 0.2, [0.78, 0.68, 0.42], { cap1: true }).pop(); addCol({ t: 0, x: qp[0], z: qp[1], r: 0.34, top: y + H - 0.2 }); }
  const st = at(0, D / 2 + 1.0); bAt(st[0], st[1]).push().t(st[0], y - 0.1, st[1]).ry(a).box(3.4, 0.28, 1.4, [0.58, 0.55, 0.5]).pop();
  decal(DEC_A, p.x, p.z, 3.6, 0.96, 0.78, 0.3, 0.34, 0, 3);
  bAt(p.x, p.z).push().t(p.x, y + H, p.z).ry(a).box(W + 0.6, 0.5, D + 0.6, [0.42, 0.4, 0.38], { vary: 0.04 }).pop(); addCol({ t: 1, x: p.x, z: p.z, hw: (W + 0.6) / 2, hd: (D + 0.6) / 2, cs: Math.cos(a), sn: Math.sin(a), top: y + H + 0.5, bot: y + H, walk: true });
  for (const s of [-1, 1]) { const q = at(s * 2.3, D / 2 + 1.4); brazier97(q[0], y, q[1], false); }
}
function buildWreck16(p, R) {
  const a = p.a || 0, y = Math.max(gy16(p.x, p.z), 0.2), wood = [0.36, 0.26, 0.18], o = { x: p.x, z: p.z, a: a + Math.PI / 2 };
  const at = (lx, lz) => wp15(o, lx, lz);
  for (const [lx, lz, w, h, d, roll] of [[0, -2.1, 12, 2.6, 0.5, 0.25], [0, 2.1, 10, 2.2, 0.5, -0.35], [0, 0, 11, 0.5, 4.4, 0.12]]) { const q = at(lx, lz); bAt(q[0], q[1]).push().t(q[0], y - 0.4, q[1]).ry(a + Math.PI / 2).rx(roll).box(w, h, d, wood, { vary: 0.08 }).pop(); }
  const bow = at(6.4, 0); bAt(bow[0], bow[1]).push().t(bow[0], y - 0.3, bow[1]).ry(a + Math.PI / 2).rz(0.5).box(2.6, 2.4, 3.6, wood, { vary: 0.08 }).pop();
  const ms = at(-1, 0); bAt(ms[0], ms[1]).push().t(ms[0], y, ms[1]).rz(0.45).cyl(6, 0.22, 0.16, 8, [0.42, 0.3, 0.2]).pop();
  const c = at(0, 0); addCol({ t: 1, x: c[0], z: c[1], hw: 6, hd: 2.4, cs: Math.cos(a + Math.PI / 2), sn: Math.sin(a + Math.PI / 2), top: y + 1.2, walk: true });
  for (let k = 0; k < 3; k++) { const q = at(rnd(-5, 5), rnd(4, 7)); crate15(q[0], q[1], 0.8, R, k === 0); }
}
/* campfires */
function fxFires16() {
  for (const f of FIRES16) { if (hyp(f.x - cam.x, f.z - cam.z) > 110) continue; const s = f.small ? 0.45 : 1; sprite(f.x, f.y + 0.5 * s, f.z, 1.3 * s + 0.15 * Math.sin(G.time * 13 + f.x), 1, 0.55, 0.15, 0.85); sprite(f.x, f.y + 0.9 * s, f.z, 0.7 * s, 1, 0.85, 0.4, 0.9); if (FXR18() < 0.4) part(f.x + (FXR18() - 0.5) * 0.6, f.y + 0.6 * s, f.z + (FXR18() - 0.5) * 0.6, (FXR18() - 0.5) * 0.6, 1.5 + FXR18() * 1.5, (FXR18() - 0.5) * 0.6, 0.5 + FXR18() * 0.5, 0.08, 0.02, 1, 0.6, 0.2, 1, -1, 0.2); }
  for (const fn of FOUNTAINS97) {
    if (hyp(fn.x - cam.x, fn.z - cam.z) > 95) continue;
    sprite(fn.x, fn.y + 0.35, fn.z, 0.65 + 0.12 * Math.sin(G.time * 9 + fn.x), 0.75, 0.92, 1, 0.55);
    if (FXR18() < 0.85) { const a = FXR18() * TAU, sp = 0.7 + FXR18() * 1.1; part(fn.x, fn.y + 0.2, fn.z, Math.cos(a) * sp, 1.6 + FXR18() * 1.2, Math.sin(a) * sp, 0.45 + FXR18() * 0.35, 0.11, 0.05, 0.72, 0.92, 1, 0.65, 5.5, 0.1, true); }
  }
  if (LAIR88.list.length) lairFx88();
}
//# sourceURL=game/5-world/0350_v16_a-bigger-island-with-more.js
