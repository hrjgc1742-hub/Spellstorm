/* ===== 0950_ragdolls.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== RAGDOLLS ===== */
/* the points: 0 pelvis 1 chest 2 neck 3 head top 4 shoulder L 5 shoulder R 6 hand L 7 hand R 8 hip L 9 hip R 10 knee L 11… */
const RDT69 = 2.2;   /* (seconds before the body is gone: it shrinks into light over the last 0.45 s) */
const RDL69 = (() => {   /* the links: the torso held rigid, the limbs as chains */
  const T = [0, 1, 2, 4, 5, 8, 9, 14], L = [];
  for (let i = 0; i < T.length; i++) for (let j = i + 1; j < T.length; j++) L.push(T[i], T[j]);
  L.push(2, 3, 3, 4, 3, 5, 3, 1, 4, 6, 5, 7, 8, 10, 10, 12, 9, 11, 11, 13);
  return new Int8Array(L);
})();
function ragInit69(m, D) {
  const P = m.P, pts = [[P.body, 0, 0.9, 0], [P.body, 0, 1.36, 0], [P.body, 0, 1.45, 0], [P.body, 0, 1.8, 0], [P.body, SHO74, 1.36, 0], [P.body, -SHO74, 1.36, 0], [P.foreL || P.armL, 0, -0.66, 0.02], [P.foreR || P.armR, 0, -0.66, 0.02],
    [P.body, HIP74, 0.9, 0], [P.body, -HIP74, 0.9, 0], [P.legL, 0, -LEG60, 0], [P.legR, 0, -LEG60, 0], [P.shinL, 0, -LEG60, 0], [P.shinR, 0, -LEG60, 0], [P.body, 0, 1.12, 0.14]];
  const R = { D, p: new Float32Array(45), o: new Float32Array(45), rest: null, acc: 0 }, ax = D.ax || 0, az = D.az || 0;
  pts.forEach((q, i) => {
    xf(q[0], q[1], q[2], q[3], _a69); const k = i * 3, up = i <= 7 || i === 14 ? 1 : 0.35;   /* (the top is thrown, the feet stay: it topples) */
    R.p[k] = _a69.x; R.p[k + 1] = _a69.y; R.p[k + 2] = _a69.z;
    const vx = (ax * 3.2 * up + (m.vel ? m.vel.x : 0)) / 60, vy = (1.6 * up + Math.max(0, m.vel ? m.vel.y : 0)) / 60, vz = (az * 3.2 * up + (m.vel ? m.vel.z : 0)) / 60;
    R.o[k] = R.p[k] - vx; R.o[k + 1] = R.p[k + 1] - vy; R.o[k + 2] = R.p[k + 2] - vz;
  });
  R.rest = new Float32Array(RDL69.length / 2);
  for (let q = 0; q < R.rest.length; q++) { const a = RDL69[q * 2] * 3, b = RDL69[q * 2 + 1] * 3; R.rest[q] = hyp3(R.p[b] - R.p[a], R.p[b + 1] - R.p[a + 1], R.p[b + 2] - R.p[a + 2]); }
  R.leg = R.rest[RDL69.length / 2 - 4] + R.rest[RDL69.length / 2 - 3];   /* (thigh + shin) */
  m.rd69 = R; return R;
}
const PRV69 = new Float32Array(45);
function rr69(i) { return i === 3 ? 0.16 : 0.08; }   /* (how far a point stays off the ground: the head is round) */
function ragStep69(m, R, dt) {
  const p = R.p, o = R.o; PRV69.set(p);
  integrate69(p, o, 0, 15, dt, 0.985, 20, G.wind.x * 0.05, G.wind.z * 0.05);
  for (let i = 0; i < 15; i++) { const k = i * 3; if (pointBlocked(p[k], p[k + 1], p[k + 2]) && !pointBlocked(PRV69[k], p[k + 1], PRV69[k + 2])) { p[k] = PRV69[k]; p[k + 2] = PRV69[k + 2]; o[k] = p[k] + (p[k] - o[k]) * 0.3; o[k + 2] = p[k + 2]; } }   /* (a wall stops it) */
  for (let it = 0; it < 6; it++) {
    for (let q = 0; q < R.rest.length; q++) link69(p, RDL69[q * 2], RDL69[q * 2 + 1], R.rest[q], 0.5, 0.5);
    for (const [h, f] of [[8, 12], [9, 13]]) { const a = h * 3, b = f * 3, d = hyp3(p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]); if (d < R.leg * 0.45) link69(p, h, f, R.leg * 0.45, 0.5, 0.5); }   /* (a knee folds, never through) */
    for (let i = 0; i < 15; i++) { const k = i * 3, g = groundAt(p[k], p[k + 2], p[k + 1] + 0.6) + rr69(i); if (p[k + 1] < g) p[k + 1] = g; }
  }
  for (let i = 0; i < 15; i++) {   /* on the ground: friction and a small bounce, once a step (it slides a little, then lies still) */
    const k = i * 3, g = groundAt(p[k], p[k + 2], p[k + 1] + 0.6) + rr69(i); if (p[k + 1] > g + 0.004) continue;
    o[k] = p[k] - (p[k] - o[k]) * 0.8; o[k + 2] = p[k + 2] - (p[k + 2] - o[k + 2]) * 0.8;
    if (o[k + 1] > p[k + 1]) o[k + 1] = p[k + 1] - (o[k + 1] - p[k + 1]) * 0.15;
  }
}
/* a bone's matrix: origin O (or Y·off below it), its y axis along (a - b), its x axis as near (hx, hy, hz) as it can be */
function bone69(M, p, a, b, hx, hy, hz, ox, oy, oz, yOff) {
  let yx = p[a * 3] - p[b * 3], yy = p[a * 3 + 1] - p[b * 3 + 1], yz = p[a * 3 + 2] - p[b * 3 + 2]; const yl = hyp3(yx, yy, yz) || 1; yx /= yl; yy /= yl; yz /= yl;
  let zx = hy * yz - hz * yy, zy = hz * yx - hx * yz, zz = hx * yy - hy * yx; const zl = hyp3(zx, zy, zz) || 1; zx /= zl; zy /= zl; zz /= zl;
  const xx = yy * zz - yz * zy, xy = yz * zx - yx * zz, xz = yx * zy - yy * zx;
  M[0] = xx; M[1] = xy; M[2] = xz; M[3] = 0; M[4] = yx; M[5] = yy; M[6] = yz; M[7] = 0; M[8] = zx; M[9] = zy; M[10] = zz; M[11] = 0;
  M[12] = ox - yx * yOff; M[13] = oy - yy * yOff; M[14] = oz - yz * yOff; M[15] = 1;
}
const BN69 = ['body', 'head', 'armL', 'armR', 'foreL', 'foreR', 'legL', 'legR', 'shinL', 'shinR', 'skirtL', 'skirtR', 'skirtF', 'skirtB', 'skirtL2', 'skirtR2', 'skirtF2', 'skirtB2'];
function ragPose69(m, R, s) {
  const P = m.P, p = R.p;
  let sx = p[12] - p[15], sy = p[13] - p[16], sz = p[14] - p[17]; const sl = hyp3(sx, sy, sz) || 1; sx /= sl; sy /= sl; sz /= sl;   /* across the shoulders */
  let ix = p[24] - p[27], iy = p[25] - p[28], iz = p[26] - p[29]; const il = hyp3(ix, iy, iz) || 1; ix /= il; iy /= il; iz /= il;   /* across the hips */
  bone69(P.body, p, 1, 0, sx, sy, sz, p[0], p[1], p[2], 0.9);   /* body: pelvis up to the chest; its origin 0.9 under the pelvis */
  bone69(P.head, p, 3, 2, sx, sy, sz, p[6], p[7], p[8], 0);
  bone69(P.armL, p, 4, 6, sx, sy, sz, p[12], p[13], p[14], 0); bone69(P.armR, p, 5, 7, sx, sy, sz, p[15], p[16], p[17], 0);
  fore15(P.foreL, P.armL, 0.35); fore15(P.foreR, P.armR, 0.35);
  bone69(P.legL, p, 8, 10, ix, iy, iz, p[24], p[25], p[26], 0); bone69(P.legR, p, 9, 11, ix, iy, iz, p[27], p[28], p[29], 0);
  bone69(P.shinL, p, 10, 12, ix, iy, iz, p[30], p[31], p[32], 0); bone69(P.shinR, p, 11, 13, ix, iy, iz, p[33], p[34], p[35], 0);
  skirt855(m);   /* (the robe's skirt goes with the legs — it stood where the mage fell) */
  P.staff.set(ZERO60);
  if (s < 1) for (const k of BN69) {   /* shrinking into light, toward the belly */
    const M = P[k]; if (!M) continue;
    for (const j of [0, 1, 2, 4, 5, 6, 8, 9, 10]) M[j] *= s;
    M[12] = p[42] + (M[12] - p[42]) * s; M[13] = p[43] + (M[13] - p[43]) * s; M[14] = p[44] + (M[14] - p[44]) * s;
  }
}
/* a step of tickFall60: true when the ragdoll took over the pose */
function rag69(m, D, dt) {
  if (m.isMon || !m.P || !m.P.legL || (!m.rd69 && m.dist > 90)) return false;
  const R = m.rd69 && m.rd69.D === D ? m.rd69 : ragInit69(m, D);
  R.acc = Math.min(R.acc + dt, 0.1); while (R.acc >= 1 / 60) { R.acc -= 1 / 60; ragStep69(m, R, 1 / 60); }
  const e = clamp((D.t - (RDT69 - 0.45)) / 0.45, 0, 1), s = 1 - e * e * (3 - 2 * e);
  ragPose69(m, R, s);
  m.pos.x = R.p[0]; m.pos.z = R.p[2];   /* (the cape and the cloth ride with the body; a fallen mage plays no part in the match) */
  m.flash = D.t > RDT69 - 0.7 ? 0.11 * Math.min(1, (D.t - RDT69 + 0.7) * 3) : 0;   /* (drawMage: a soft glow as it goes) */
  return true;
}
//# sourceURL=game/4-mages/0950_ragdolls.js
