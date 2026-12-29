/* ===== 0340_v15_a-bigger-world-you-can.js · 5 World ===== */ 'use strict';
/* ===== A bigger world you can break ===== */
const SIZE15 = { isle: { HALF: 1200, N: 480, CELL: 5, R: 980 }, castle: { HALF: 704, N: 352, CELL: 4, R: 580 } };
function setSize15(S) { WORLD.HALF = S.HALF; WORLD.N = S.N; WORLD.CELL = S.CELL; WORLD.R = S.R; WORLD.GN = S.HALF * 2 / WORLD.GS; }
/* single handcrafted POI table lives in 0060 (no mutators) */
const TREES15 = [], PIECES15 = [], DEBRIS15 = [], BURN15 = [], TORCH15 = [];

function buildWorld(seed) { for (const S of worldSteps(seed)) S.run(); }   /* all at once (newIsland: the tests' islands) */

/* ---------- trees: each is grown from its own seed so it can be re-grown burnt ---------- */
let treeRegen15 = false;
function tree15(fn, x, y, z, s, R, extra) {
  if (treeRegen15 || !BLD) return fn(x, y, z, s, R, extra);
  const B = chunkB(x, z), seed = (R() * 2147483646 + 1) | 0, rs = mulberry32(seed), r0 = B.rng, U = BLD74.cur; B.rng = rs;
  const n0 = B.n, c0 = WORLD.cols.length;
  BLD74.cur = null;   /* (a tree is cut out of its chunk when it burns: never part of a building's mesh) */
  try { fn(x, y, z, s, rs, extra); } finally { B.rng = r0; BLD74.cur = U; }
  const T = { fn, x, y, z, s, extra, seed, ci: chunkIdx(x, z), start: n0, count: B.n - n0, c: WORLD.cols[c0] || null, st: 0, t: 0, spread: 0, by: null };
  if (T.c) { T.c.tree = T; T.top0 = T.c.top; }
  TREES15.push(T);
}
function propTree(x, y, z, s, R, cols) { return tree15(propTreeBase, x, y, z, s, R, cols); }
function propPine(x, y, z, s, R, snowy) { return tree15(propPineBase, x, y, z, s, R, snowy); }
function propCherry(x, y, z, s, R) { return tree15(propCherryBase, x, y, z, s, R); }
function propDeadTree(x, y, z, s, R, col) { return tree15(propDeadTreeBase, x, y, z, s, R, col); }
const RG15 = new MB(); RG15.round = 1;   /* (a regrown tree: built as at the island's making) */
function noop15() { }
/* re-grow a tree into RG15 (same seed = same shape), with colliders and decals switched off */
function regrow15(T) {
  RG15.n = 0; RG15.st.length = 0; M4.ident(RG15.m); const rs = T.bv ? rep15(T.bv) : mulberry32(T.seed); RG15.rng = rs;   /* (a rock: its own dice, replayed) */
  const sB = BLD, sA = addCol, sS = shadowDecal, sD = decal;
  BLD = {}; BLD[T.ci] = RG15; addCol = noop15; shadowDecal = noop15; decal = noop15; treeRegen15 = true;
  try { T.fn(T.x, T.y, T.z, T.s, T.rv ? rep15(T.rv) : rs, T.extra); } finally { BLD = sB; addCol = sA; shadowDecal = sS; decal = sD; treeRegen15 = false; }
  return RG15.n === T.count;
}
/* ---------- rocks (v2.8): each keeps the dice it was made with (the island's and its chunk's, as they were rolled), so it can be
   made again darker; struck, it cracks at two thirds and one third of its health and at last bursts into stones. A boulder big
   enough to keep a stand-in far away (2.4 m) only chips. ---------- */
const ROCKS15 = [], rep15 = a => { let i = 0; return () => a[i++]; };
function rock15(fn, x, y, z, s, R, extra) {
  if (treeRegen15 || !BLD || BLD74.cur || s >= 2.4) return fn(x, y, z, s, R, extra);
  const B = chunkB(x, z), b0 = B.rng, rv = [], bv = [], n0 = B.n, c0 = WORLD.cols.length;
  B.rng = () => { const v = b0(); bv.push(v); return v; };
  try { fn(x, y, z, s, () => { const v = R(); rv.push(v); return v; }, extra); } finally { B.rng = b0; }
  const c = WORLD.cols[c0]; if (!c || !c.rock || B.n === n0) return;
  ROCKS15.push(c.rockP = { fn, x, y, z, s, extra, rv, bv, ci: chunkIdx(x, z), start: n0, count: B.n - n0, c, top0: c.top, st: 0 });
}
function hurtRock15(P, dmg, hx, hz) {
  if (P.broken || !(dmg > 0)) return;
  if (!P.maxHp) P.hp = P.maxHp = Math.round(40 + 60 * P.s * P.s);   /* (by its size: about 55 to 380) */
  P.hp -= dmg; P.cracked = true;
  if (P.hp <= 0) return breakRock15(P, hx, hz);
  const st = P.hp < P.maxHp / 3 ? 2 : P.hp < P.maxHp * 2 / 3 ? 1 : 0;
  if (st <= P.st) return; P.st = st; rockLook15(P, st > 1 ? 0.6 : 0.8);
  if (see16(P.x, P.z, 90)) look83(() => { for (let i = 0; i < 3; i++) bit15(P.x + rnd(-0.4, 0.4) * P.s, P.y + P.s * 0.75, P.z + rnd(-0.4, 0.4) * P.s, rnd(-1.5, 1.5), rnd(0, 1.5), rnd(-1.5, 1.5), rnd(0.1, 0.2) * P.s, scl(P.c.rock, rnd(0.6, 0.9)), rnd(6, 9)); });   /* (lumps off its top) */
}
function rockLook15(P, k) { if (!regrow15(P)) return; const f = RG15.f; if (k !== 1) for (let i = 0; i < RG15.n; i += 11) { f[i + 6] *= k; f[i + 7] *= k; f[i + 8] *= k; } upload15(P.ci, P.start, f.subarray(0, RG15.n)); }
function breakRock15(P, hx, hz) {
  P.broken = true; P.c.top = P.y - 9;   /* (its collider sunk: bolts, feet and eyes pass, as where a tree fell) */
  if (ZERO15F.length < P.count) ZERO15F = new Float32Array(P.count * 2); upload15(P.ci, P.start, ZERO15F.subarray(0, P.count));
  if (!see16(P.x, P.z, 140)) return;
  look83(() => { for (let i = 0, n = Math.round(clamp(P.s * 8, 5, 16)); i < n; i++) { const a = rnd(0, TAU), r = rnd(0, 0.6) * P.s, x = P.x + Math.cos(a) * r, z = P.z + Math.sin(a) * r, l = hyp(x - hx, z - hz) || 1; bit15(x, P.y + rnd(0.2, 0.9) * P.s, z, (x - hx) / l * rnd(2, 5) + rnd(-1, 1), rnd(1, 4), (z - hz) / l * rnd(2, 5) + rnd(-1, 1), rnd(0.2, 0.45) * P.s, scl(P.c.rock, rnd(0.65, 1)), rnd(12, 18)); } dust89(P.x, P.y + 0.3, P.z, 10, Math.max(1, P.s)); });
  sfx('quake', { x: P.x, y: P.y + 1, z: P.z });
}
function upload15(ci, start, arr) { const ch = WORLD.chunks[ci]; if (!ch || !ch.mesh) return; _bb15(gl.ARRAY_BUFFER, ch.mesh.buf); gl.bufferSubData(gl.ARRAY_BUFFER, (start + (ch.mesh.first || 0) * 11) * 4, arr); lodTree86(ci, start, arr); }   /* (the chunk begins after its stand-ins, and a tree's stand-in is remade with it) */
let ZERO15F = new Float32Array(4096);
/* (zeroing a piece's range: pieceZero76) */
/* a tree's look (f: its n floats): 1 burning (embers in the crown), 2 burnt (bare, charred trunk), 3 withered (Shadow's drain: grey leaves, dark bark) */
function scorchF15(f, n, mode) {
  for (let k = 0; k < n; k += 33) {
    const leaf = f[k + 10] > 0.01 || f[k + 21] > 0.01 || f[k + 32] > 0.01;
    for (let v = 0; v < 33; v += 11) {
      const o = k + v;
      if (mode === 3) { if (leaf) { const g = 0.7 + 0.6 * Math.random(); f[o + 6] = 0.3 * g; f[o + 7] = 0.26 * g; f[o + 8] = 0.21 * g; f[o + 10] *= 0.3; } else { f[o + 6] *= 0.55; f[o + 7] *= 0.5; f[o + 8] *= 0.55; } continue; }
      if (mode === 2 && leaf) { f[o] = f[k]; f[o + 1] = f[k + 1]; f[o + 2] = f[k + 2]; continue; }
      if (leaf) { const g = 0.35 + 0.4 * Math.random(); f[o + 6] = 0.95 * g + 0.2; f[o + 7] = 0.32 * g; f[o + 8] = 0.06; f[o + 9] = 0.55; }
      else { f[o + 6] *= mode === 2 ? 0.28 : 0.55; f[o + 7] *= mode === 2 ? 0.26 : 0.5; f[o + 8] *= mode === 2 ? 0.26 : 0.5; f[o + 9] = 0; }
      if (mode === 2) f[o + 10] = 0;
    }
  }
}
function scorchTree15(T, mode) { if (regrow15(T)) { scorchF15(RG15.f, RG15.n, mode); upload15(T.ci, T.start, RG15.f.subarray(0, RG15.n)); } }
/* v2.6: blows that do not burn a tree wear it down too: at last it falls away from the blow, and lies there till the next match */
function hurtTree15(T, dmg, hx, hz) {
  if (!(dmg > 0) || T.st === 1 || T.st === 4) return;
  if (T.hp === undefined) T.hp = (T.st ? 25 : 70) * T.s;   /* (a burnt or withered one breaks sooner) */
  if ((T.hp -= dmg) > 0) return;
  const was = T.st; T.st = 4; if (T.c) T.c.top = T.y - 9;   /* (bolts, feet and lines of sight pass where it stood) */
  look83(() => fell15(T, hx, hz, was));
}
function fell15(T, hx, hz, was) {
  if (!regrow15(T)) return; if (was > 1) scorchF15(RG15.f, RG15.n, was);
  let dx = T.x - hx, dz = T.z - hz, l = hyp(dx, dz); if (l < 0.05) { dx = 1; dz = 0; l = 1; }
  FALL15.push({ T, v: RG15.f.slice(0, RG15.n), t0: see16(T.x, T.z, 160) ? G.time : -99, D: 1.3, th: 1.45, sink: 0.1, nx: dx / l, nz: dz / l, qx: T.x, qy: T.y, qz: T.z });   /* (out of sight it is simply down) */
}
const BURN_MAX15 = 28;
function ignite15(T, by) {
  if (!T || T.st !== 0 || BURN15.length >= BURN_MAX15) return false;
  T.st = 1; T.t = 0; T.by = by || null; T.tick = 0; BURN15.push(T); scorchTree15(T, 1);
  if (hyp(T.x - cam.x, T.z - cam.z) < 120) sfx('fireball', { x: T.x, y: T.y + 2, z: T.z });
  return true;
}
function douse15(T) {   /* v2.16: water puts a burning tree out — caught at once, it is whole again; later, it stays charred */
  if (!T || T.st !== 1) return false;
  const i = BURN15.indexOf(T); if (i >= 0) BURN15.splice(i, 1);
  if (T.t < 1.5) { T.st = 0; if (regrow15(T)) upload15(T.ci, T.start, RG15.f.subarray(0, RG15.n)); }
  else { T.st = 2; scorchTree15(T, 2); if (T.c) T.c.top = T.y + 2.6 * T.s; }
  if (see16(T.x, T.z, 120)) puff28(T.x, T.y + 2.5 * T.s, T.z, [0.9, 0.92, 0.95]);   /* (steam) */
  return true;
}
function updateBurn15(dt) {
  for (let i = BURN15.length - 1; i >= 0; i--) {
    const T = BURN15[i]; T.t += dt; T.tick += dt;
    if (T.tick >= 0.5) {
      T.tick -= 0.5;
      for (const q of G.mages) if (q.state === 'alive' && q !== T.by && !(T.by && ally(q, T.by)) && hyp(q.pos.x - T.x, q.pos.z - T.z) < 2.6 * T.s + 0.4 && Math.abs(q.pos.y - T.y) < 5) damage(q, 3, T.by && T.by !== q ? T.by : null, 'wildfire', q.pos.x, q.pos.y + 1, q.pos.z);
      if (T.spread < 1 && Math.random() < 0.08) { let best = null, bd = 7.5; forCols(T.x, T.z, 7.5, c => { const U = c.tree; if (U && U.st === 0) { const d = hyp(U.x - T.x, U.z - T.z); if (d < bd) { bd = d; best = U; } } }); if (best && ignite15(best, T.by)) T.spread++; }
    }
    if (T.t >= 6.5) { T.st = 2; scorchTree15(T, 2); BURN15.splice(i, 1); if (T.c) T.c.top = T.y + 2.6 * T.s; ashMark15(T.x, T.y, T.z, 2.2 * T.s); }
  }
}
function ashMark15(x, y, z, R) { fx15(50, (e, k) => instYaw15('ball', x, groundAt(x, z, y + 2) - 0.02, z, R, 0, 0, 0, [0.09, 0.08, 0.08], 0, 1, 0.03 * (k > 0.9 ? (1 - k) / 0.1 : 1), 1), { x, z }); }
function burnFx15() {
  let n = 0;
  for (const T of BURN15) {
    if (hyp(T.x - cam.x, T.z - cam.z) > 150 || n++ > 24) continue;
    const k = Math.min(1, T.t / 1.2) * (T.t > 5.5 ? Math.max(0, (6.5 - T.t)) : 1), top = T.y + 3.6 * T.s;
    for (let j = 0; j < 8; j++) { const a = G.time * 2.2 + j * 0.8 + T.seed, r = (0.4 + 0.9 * ((j * 0.37) % 1)) * T.s, h = ((G.time * 1.6 + j * 0.13 + T.seed * 0.1) % 1); sprite(T.x + Math.cos(a) * r, top - 2.2 * T.s + h * 3.6 * T.s, T.z + Math.sin(a) * r, (1.7 - h * 1.1) * T.s * k, 1, 0.82 - 0.55 * h, 0.4 - 0.34 * h, 0.92 * k * (1 - 0.5 * h * h), true, sh18(6, j * 0.137 + T.seed)); }   /* flame tongues, white-hot low, cooling to red as they rise */
    sprite(T.x, top - 1 * T.s, T.z, 2.6 * T.s * k, 1, 0.5, 0.12, 0.35 * k);
    if (n <= 8) for (let j = 0; j < 2; j++) { const h = ((G.time * 0.35 + j / 2 + T.seed * 0.01) % 1); sprite(T.x + Math.sin(h * 5 + j) * 0.8, top + 0.5 + h * 7 * T.s, T.z + Math.cos(h * 4 + j) * 0.8, (1.2 + h * 1.6) * T.s * k, 0.22, 0.2, 0.19, 0.35 * (1 - h) * k, true, sh18(7, j * 0.5 + T.seed)); }
    if (Math.random() < 0.3 && tick18(T)) part(T.x + rnd(-1, 1) * T.s, top - rnd(0, 2) * T.s, T.z + rnd(-1, 1) * T.s, rnd(-0.5, 0.5), rnd(2, 4), rnd(-0.5, 0.5), rnd(0.8, 1.4), 0.12, 0.04, 1, 0.6, 0.2, 1, -0.5, 0.2);
  }
}

/* ---------- pieces: walls, houses, stalls, crates and barrels with health ---------- */
const MAT15 = { stone: { fire: 0.6, earth: 1.6, storm: 0.8, water: 0.9, wind: 0.7 }, wood: { fire: 2.0, earth: 1.3, storm: 1.2, frost: 0.8 }, barrel: {} };
function matMul15(mat, el) { const T = MAT15[mat] || {}; return (el && T[el]) || (mat === 'barrel' ? 1.5 : mat === 'wood' ? 1.1 : 1); }
/* a piece is a box (or custom geometry via opt.build) baked into its map chunk; we remember where its vertices live */
function piece15(x, y0, z, w, h, d, a, col, mat, hp, opt) {
  opt = opt || {}; const B = chunkB(x, z), n0 = B.n;   /* (in its chunk, never a building's mesh: a broken piece is cut out of the chunk) */
  const build = opt.build || ((b, cm) => { b.push().t(x, y0, z).ry(a).box(w, h, d, cm ? scl(col, cm) : col, { vary: 0.05 }).pop(); if (opt.merlons) { const n = Math.max(1, Math.floor(w / 1.8)); for (let i = 0; i < n; i++) { const lx = -w / 2 + (i + 0.5) * w / n; b.push().t(x, y0 + h, z).ry(a).t(lx, 0, 0).box(Math.min(1.0, w / n * 0.55), 0.95, d * 0.9, cm ? scl(col, cm) : col, { vary: 0.05 }).pop(); } } });
  build(B, 0);
  const P = { x, z, y0, y1: y0 + h, w, h, d, a, col, mat, hp, maxHp: hp, ci: chunkIdx(x, z), start: n0, count: B.n - n0, alive: true, kids: [], build, kind: opt.kind || mat };
  if (!opt.nocol) P.c = addCol({ t: 1, x, z, hw: w / 2, hd: d / 2, cs: Math.cos(a), sn: Math.sin(a), top: y0 + h, bot: y0 - 0.6, dyn: true, piece: P, walk: opt.walk });
  PIECES15.push(P); return P;
}
const PB15 = new MB(mulberry32(15)); PB15.round = 1;   /* (a rebuilt piece: built as at the island's making, on its own dice) */
function rebuild15(P, cm) { PB15.n = 0; PB15.st.length = 0; M4.ident(PB15.m); P.build(PB15, cm); return PB15.n === P.count ? PB15.f.subarray(0, PB15.n) : null; }
/* a hit (v2.6): at two thirds and at one third of its health it darkens and lumps fall off its top; a wall cracks where it is struck */
function hurtPiece15(P, dmg, src, hx, hz, hy) {
  if (!P.alive || dmg <= 0) return;
  P.hp -= dmg; P.lastSrc = src || P.lastSrc; P.cracked = true;   /* (cracked: made whole again next match) */
  if (P.hp <= 0) { breakPiece15(P, hx, hz); return; }
  if (P.berm) return wear48(P);   /* (a bank of dug earth wears down instead: 0640) */
  const st = P.hp < P.maxHp / 3 ? 2 : P.hp < P.maxHp * 2 / 3 ? 1 : 0, near = hyp(P.x - cam.x, P.z - cam.z) < 90;
  if (st > (P.stage | 0)) { P.stage = st; const f = rebuild15(P, st > 1 ? 0.6 : 0.8); if (f) pieceUp76(P, f); if (near) look83(() => crumble15(P)); }
  if (near) look83(() => hitLook15(P, hx, hy, hz, dmg));   /* (the look dice) */
}
/* what a hit shows: dust off it and, on a wall, a crack from where it was struck (drawn below) */
const CRK15 = [];
function hitLook15(P, hx, hy, hz, dmg) {
  for (let i = 0; i < 3; i++) part(P.x + rnd(-P.w / 3, P.w / 3), P.y0 + rnd(0.5, P.h), P.z + rnd(-P.d / 3, P.d / 3), rnd(-1, 1), rnd(0, 1.5), rnd(-1, 1), 0.7, 0.3, 0.9, 0.7, 0.68, 0.62, 0.35, -0.5, 1.5, true);
  if (P.h < 1.5 || hx === undefined || P.kind === 'roof' || P.kind === 'floor') return;   /* (a roof or a floor cracks no upright plane: v2.18) */
  const c = Math.cos(P.a), s = Math.sin(P.a), W = P.w / 2 - 0.1, L = clamp(0.2 + 1.5 * dmg / P.maxHp, 0.2, 0.6), x0 = clamp((hx - P.x) * c - (hz - P.z) * s, -W, W), y0 = clamp(hy === undefined ? P.y0 + P.h / 2 : hy, P.y0 + 0.1, P.y1 - 0.1);
  if (!P.cr) { P.cr = []; CRK15.push(P); }
  for (let j = 0, q0 = rnd(0, TAU); j < 2; j++) {   /* (two arms out of the hit, zigzagging, thinner at the tips) */
    let x = x0, y = y0, q = q0 + j * Math.PI;
    for (let i = 0; i < 3; i++) {
      q += rnd(-0.7, 0.7); const l = L * rnd(0.6, 1), mx = x + Math.cos(q) * l / 2, my = y + Math.sin(q) * l / 2;
      if (Math.abs(mx) > W || my < P.y0 + 0.05 || my > P.y1 - 0.05) break;
      P.cr.push(P.x + mx * c, my, P.z - mx * s, q, l, 0.05 - 0.012 * i); x += Math.cos(q) * l; y += Math.sin(q) * l;
    }
  }
  if (P.cr.length > 96) P.cr.splice(0, P.cr.length - 96);
}
SOLID15.push(far => {   /* (the cracks: dark slivers through the wall) */
  for (let i = CRK15.length - 1; i >= 0; i--) {
    const P = CRK15[i]; if (!P.alive || !P.cr) { P.cr = null; CRK15.splice(i, 1); continue; }
    if (hyp(P.x - cam.x, P.z - cam.z) > Math.min(far, 90)) continue;
    const C = P.cr, k = scl(P.col, 0.22);
    for (let j = 0; j < C.length; j += 6) instYaw15('brick', C[j], C[j + 1], C[j + 2], 1, P.a, 0, C[j + 3], k, 0, C[j + 4], C[j + 5], P.d + 0.04);
  }
});
/* a lump of rubble (DEBRIS15: it tumbles, bounces and settles) */
function bit15(x, y, z, vx, vy, vz, s, col, life, wood) { DEBRIS15.push({ x, y, z, vx, vy, vz, rx: rnd(0, 6), ry: rnd(0, 6), wx: rnd(-6, 6), wy: rnd(-6, 6), s, sx: rnd(0.8, 1.4), sy: rnd(0.5, 0.9), col, t: 0, life, rest: false, wood }); }
function crumble15(P) { const c = Math.cos(P.a), s = Math.sin(P.a); for (let i = 0; i < 4; i++) { const lx = rnd(-0.45, 0.45) * P.w; bit15(P.x + lx * c, P.y1 - 0.1, P.z - lx * s, rnd(-1.5, 1.5), rnd(0, 1.5), rnd(-1.5, 1.5), rnd(0.12, 0.25), scl(P.col, rnd(0.7, 0.95)), rnd(6, 9), P.mat === 'wood'); } }
function breakPiece15(P, hx, hz) {
  if (!P.alive) return; P.alive = false;
  if (P.c) removeCol(P.c); if (P.cs76) for (const c of P.cs76) removeCol(c);   /* (a wall panel has a collider per solid stretch) */
  if (hx === undefined) { hx = P.x; hz = P.z; }
  const near = hyp(P.x - cam.x, P.z - cam.z) < 140, falls = near && look83(() => fall15(P, hx, hz));   /* (only seen: the match is done with it now) */
  if (P.berm) gone48(P, hx, hz); else if (!falls) { pieceZero76(P); debris15(P, hx, hz); }
  for (const k of P.kids) if (k.alive) later(0.06 + Math.random() * 0.15, () => breakPiece15(k));
  if (P.onBreak) P.onBreak(P);
  if (near && !falls) sfx(P.mat === 'stone' ? 'quake' : 'thud', { x: P.x, y: P.y0 + 1, z: P.z });
  if (P.rail88) railGone88(P.rail88);   /* (a railing goes with its piece: 1850) */
}
/* v2.6: a broken wall does not vanish: it topples away from the blow (a thick one slumps where it stands) and breaks up as it lands */
const FALL15 = [], FP15 = [0, 0, 0];
function fall15(P, hx, hz) {
  const f = !P.berm && (P.kind === 'panel' || P.kind === 'roof' || P.kind === 'floor' || P.mat === 'stone') && P.h >= 1.5 && rebuild15(P, P.stage > 1 ? 0.6 : P.stage ? 0.8 : 0); if (!f) return false;   /* (a roof slumps into its house: v2.18; an upper floor too: v2.19) */
  const s = Math.sin(P.a), c = Math.cos(P.a), side = (hx - P.x) * s + (hz - P.z) * c > 0 ? -1 : 1, slump = P.d > 1.2, D = slump ? 0.9 : 0.75;
  FALL15.push({ P, v: f.slice(), t0: G.time, D, th: slump ? 0.3 : 1.35, sink: P.h * (slump ? 0.85 : 0.12) + (P.drop76 || 0), nx: side * s, nz: side * c, qx: P.x + side * s * P.d / 2, qy: P.y0, qz: P.z + side * c * P.d / 2, hx, hz });
  P.fallAt = G.time + D; return true;
}
function fallP15(F, x, y, z, o, i, nrm) {   /* (a point, or with nrm a normal, turned about the fall's hinge) */
  const qx = nrm ? 0 : F.qx, qy = nrm ? 0 : F.qy, qz = nrm ? 0 : F.qz, p1 = (x - qx) * F.nx + (z - qz) * F.nz, p2 = y - qy, d = p1 * F.cs + p2 * F.sn - p1;
  o[i] = x + d * F.nx; o[i + 1] = qy + (nrm ? 0 : F.dy) + p2 * F.cs - p1 * F.sn; o[i + 2] = z + d * F.nz;
}
SOLID15.push(() => {   /* (falling walls and trees, a frame at a time) */
  for (let i = FALL15.length - 1; i >= 0; i--) {
    const F = FALL15[i], P = F.P, T = F.T, v = F.v, o = F.o || (F.o = new Float32Array(v.length)), k = clamp((G.time - F.t0) / F.D, 0, 1), th = F.th * k * k;
    F.cs = Math.cos(th); F.sn = Math.sin(th); F.dy = -F.sink * k * k;
    for (let j = 0; j < v.length; j += 11) { fallP15(F, v[j], v[j + 1], v[j + 2], o, j, 0); fallP15(F, v[j + 3], v[j + 4], v[j + 5], o, j + 3, 1); o[j + 6] = v[j + 6]; o[j + 7] = v[j + 7]; o[j + 8] = v[j + 8]; o[j + 9] = v[j + 9]; o[j + 10] = 0; }
    if (T) upload15(T.ci, T.start, o); else pieceUp76(P, o);
    if (k < 1) continue;
    FALL15.splice(i, 1); const Q = T || P, near = see16(Q.x, Q.z, 140);
    if (T) { if (near) { for (let d = 1; d < 5; d += 1.5) dust89(T.x + F.nx * d * T.s, T.y + 0.3, T.z + F.nz * d * T.s, 4, 1); sfx('thud', { x: T.x, y: T.y, z: T.z }); } continue; }
    pieceZero76(P); if (!near) continue;
    debris15(P, F.hx, F.hz, F); fallP15(F, P.x, P.y0 + P.h / 2, P.z, FP15, 0, 0); dust89(FP15[0], FP15[1], FP15[2], 10, Math.max(1, P.w * 0.6));
    sfx(P.mat === 'stone' ? 'quake' : 'thud', { x: P.x, y: P.y0 + 1, z: P.z });
  }
});
/* rubble: chunks tumble out, bounce and settle; dust rises (F: where a fallen wall lies) */
function debris15(P, hx, hz, F) { return look83(() => debris15_97(P, hx, hz, F)); }   /* (rubble is only seen — the look dice: it used to roll the match's, and its dust only near the camera) */
function debris15_97(P, hx, hz, F) {
  const vol = P.w * P.h * P.d, n = Math.round(clamp(vol / (P.mat === 'stone' ? 2.5 : 1.2), 5, P.mat === 'stone' ? 22 : 12)), c = Math.cos(P.a), s = Math.sin(P.a);
  const col = P.col, near = hyp(P.x - cam.x, P.z - cam.z) < 160;
  for (let i = 0; i < n; i++) {
    const lx = rnd(-0.5, 0.5) * P.w, lz = rnd(-0.5, 0.5) * P.d; let x = P.x + lx * c + lz * s, z = P.z - lx * s + lz * c, y = P.y0 + rnd(0.2, 0.9) * P.h;
    if (F) { fallP15(F, x, y, z, FP15, 0, 0); x = FP15[0]; y = FP15[1]; z = FP15[2]; }
    let vx = x - hx, vz = z - hz; const l = hyp(vx, vz) || 1; vx /= l; vz /= l;
    bit15(x, y, z, vx * rnd(2, 6) + rnd(-1, 1), rnd(1, 5), vz * rnd(2, 6) + rnd(-1, 1), P.mat === 'stone' ? rnd(0.35, 0.8) : rnd(0.2, 0.5), scl(col, rnd(0.75, 1.05)), rnd(14, 22), P.mat !== 'stone');
  }
  while (DEBRIS15.length > 420) DEBRIS15.shift();
  if (near && !F) for (let i = 0; i < 7; i++) part(P.x + rnd(-P.w / 2, P.w / 2), P.y0 + rnd(0, P.h), P.z + rnd(-P.d / 2, P.d / 2), rnd(-2, 2), rnd(0.5, 2.5), rnd(-2, 2), rnd(1.0, 1.8), rnd(0.6, 1.0), rnd(1.6, 2.4), 0.72, 0.68, 0.62, 0.38, -0.4, 1.2, true);
}
function updateDebris15(dt) {
  for (let i = DEBRIS15.length - 1; i >= 0; i--) {
    const D = DEBRIS15[i]; D.t += dt; if (D.t >= D.life) { DEBRIS15.splice(i, 1); continue; }
    if (D.rest || !(dt > 0)) continue;
    /* Verlet — the last position carries the speed */
    if (D.ox === undefined) { D.ox = D.x - D.vx * dt; D.oy = D.y - D.vy * dt; D.oz = D.z - D.vz * dt; D.dt0 = dt; }
    const s = dt / (D.dt0 || dt), vx = (D.x - D.ox) * s, vy = (D.y - D.oy) * s - 22 * dt * dt, vz = (D.z - D.oz) * s, px = D.x, pz = D.z;
    D.dt0 = dt; D.ox = D.x; D.oy = D.y; D.oz = D.z; D.x += vx; D.y += vy; D.z += vz; D.rx += D.wx * dt; D.ry += D.wy * dt;
    if ((vx * vx + vz * vz) > 1e-6 && pointBlocked(D.x, D.y, D.z) && !pointBlocked(px, D.y, pz)) { D.x = px; D.z = pz; D.ox = px + vx * 0.45; D.oz = pz + vz * 0.45; D.wx *= 0.7; D.wy *= 0.7; }
    const g = groundAt(D.x, D.z, D.y + 0.5) + D.s * D.sy * 0.45;
    if (D.y < g) {
      D.y = g;
      if (-vy / dt >= 2.5) { D.oy = g + vy * 0.32; D.ox = D.x - vx * 0.6; D.oz = D.z - vz * 0.6; D.wx *= 0.55; D.wy *= 0.55; }
      else {   /* on the ground a piece slides and tumbles to a stop instead of freezing where it lands */
        D.oy = D.y; const h = hyp(vx, vz) / dt, f = Math.max(0, h - 7 * dt);
        if (f < 0.25) { D.rest = true; D.ox = D.x; D.oz = D.z; } else { D.ox = D.x - vx * f / h; D.oz = D.z - vz * f / h; const k = Math.exp(-3 * dt); D.wx *= k; D.wy *= k; }
      }
    }
  }
}
SOLID15.push(function (far) {
  for (const D of DEBRIS15) {
    if (hyp(D.x - cam.x, D.z - cam.z) > Math.min(far, 170)) continue;
    const k = D.t > D.life - 2 ? (D.life - D.t) / 2 : 1;
    instYaw15(D.mesh || (D.wood ? 'brick' : 'rock'), D.x, D.y - (1 - k) * D.s, D.z, D.s, D.ry, D.rx, 0, D.col, D.e || 0, D.sx, D.sy, 1);   /* (spells throw rocks, ice shards and steel slivers here too) */
  }
});
/* ---------- the world reacts: spells hit structures and trees ---------- */
let HITN15 = 0;   /* (a blast hits each piece once, however many colliders it has: a roof has a dozen — v2.18) */
function envHit15(x, y, z, R, dmg, el, src, ring) {
  if (!PIECES15.length && !TREES15.length) return;
  const hit = [], n = ++HITN15; forCols(x, z, R + 7, c => { if (c.piece || c.tree || c.rockP) hit.push(c); });   /* (gathered first: a piece that breaks takes its collider out of the cell being walked) */
  for (const c of hit) {
    const P = c.piece;
    if (P && P.alive && dmg > 0 && P.hit15 !== n) {
      P.hit15 = n;
      const dx = x - P.x, dz = z - P.z, lx = c.cs * dx - c.sn * dz, lz = c.sn * dx + c.cs * dz;
      const ex = Math.max(0, Math.abs(lx) - P.w / 2), ez = Math.max(0, Math.abs(lz) - P.d / 2), ey = y < P.y0 ? P.y0 - y : y > P.y1 ? y - P.y1 : 0, dist = hyp3(ex, ez, ey);
      if (dist <= R) { const k = dmg * (1 - 0.55 * dist / Math.max(R, 0.5)) * (ring ? 0.6 : 1), mm = matMul15(P.mat, el); hurtPiece15(P, k * mm, src, x, z, y); const S = houseOf76(P); if (S) heat76(S, k, el, src, mm); }   /* (v2.18: a house heats, or is put out: 1040) */
    }
    const K = c.rockP, dk = K ? Math.max(0, hyp(K.x - x, K.z - z) - c.r) : 99;
    if (dk <= R) hurtRock15(K, dmg * (1 - 0.55 * dk / Math.max(R, 0.5)) * matMul15('stone', el) * (ring ? 0.6 : 1), x, z);
    const T = c.tree, d = T ? hyp(T.x - x, T.z - z) : 99;
    if (el === 'water' && d < R + 1.6) douse15(T);
    if (d < R + 1.6 && (el !== 'fire' || !ignite15(T, src))) { leaves48(T, 10); hurtTree15(T, dmg * (1 - 0.5 * d / (R + 1.6)) * matMul15('wood', el) * (ring ? 0.6 : 1), x, z); }   /* (it burns; or it sheds leaves, and falls at last) */
  }
}
/* explosions and area blasts (fireballs, meteors, novas...) */
function keyEl15(key, burn) { const s = SP[key]; if (s && s.el) return s.el; if (WULT_EL[key]) return WULT_EL[key][0]; return burn ? 'fire' : null; }
/* a spell that hits the world damages the prop or tree there, and knocks chips off stone and wood (a step of projWorld) */
function projProps15(p, x, y, z) {
  if (p.defl || !(p.dmg > 0)) return;
  const el = p.el || keyEl15(p.key, p.burn);
  const hit = [], n = ++HITN15; forCols(x, z, 1.4, c => { if (insideCol(c, x, z, 0.9) && y >= c.bot - 0.5 && y <= c.top + 0.8 && !(c.own48 && c.own48 === p.owner)) hit.push(c); });   /* (gathered first, as in envHit15; not your own bank of earth) */
  for (const c of hit) {
    if (c.piece && c.piece.alive && c.piece.hit15 !== n) {
      c.piece.hit15 = n; const P = c.piece, mm = matMul15(P.mat, el); hurtPiece15(P, p.dmg * 0.7 * mm, p.owner, x, z, y); chipFx48(x, y, z, P.mat === 'wood', P.col, el); const S = houseOf76(P); if (S) heat76(S, p.dmg * 0.7, el, p.owner, mm); }
    else if (c.rock) { chipFx48(x, y, z, false, c.rock, el); if (c.rockP) hurtRock15(c.rockP, p.dmg * 0.7 * matMul15('stone', el), x, z); }
    if (c.tree && el === 'water') douse15(c.tree);
    if (c.tree && (el !== 'fire' || !ignite15(c.tree, p.owner))) { leaves48(c.tree, 5); chipFx48(x, y, z, true, [0.36, 0.25, 0.15], el); hurtTree15(c.tree, p.dmg * 0.7 * matMul15('wood', el), x, z); }   /* (bark chips, leaves; it falls at last) */
  }
}
/* fire zones (lava, fire walls, fire storms), burning ground and Meteor's pools light the trees inside them, and heat houses; water (rain, wet ground) puts them out (v2.16, houses v2.18) */
let zoneFireT15 = 0;
function zoneFire15(dt) {
  zoneFireT15 += dt; if (zoneFireT15 < 0.5) return; zoneFireT15 = 0;
  const trees = (x, z, R, f) => forCols(x, z, R, c => { if (c.tree && hyp(c.tree.x - x, c.tree.z - z) < R) f(c.tree); });
  for (const Z of G.zones) {
    const el = (Z.els && Z.els[0]) || keyEl15(Z.key), R = (Z.R || 4) + 1;   /* (Healing Rain carries its element in its spell: keyEl15) */
    if (Z.k === 'lava' || el === 'fire') { trees(Z.x, Z.z, R, T => ignite15(T, Z.owner)); houses76(Z.x, Z.z, R, S => heat76(S, 6, 'fire', Z.owner)); }
    else if (el === 'water') { trees(Z.x, Z.z, R, douse15); houses76(Z.x, Z.z, R, S => heat76(S, 10, 'water', Z.owner)); for (const E of G.p66 || []) if (E.k === 'fpool949' && E.t < E.life && hyp(E.x - Z.x, E.z - Z.z) < Z.R) E.life = E.t; }   /* (rain puts out a Meteor's burning ground too) */
  }
  for (const E of G.p66 || []) {
    if (E.t >= E.life) continue;
    if (E.k === 'fpool949' || (E.k === 'gnd28' && E.g === 'burn')) { trees(E.x, E.z, E.R + 1, T => ignite15(T, E.m || E.by)); houses76(E.x, E.z, E.R, S => heat76(S, 4, 'fire', E.m || E.by)); }
    else if (E.k === 'gnd28' && E.g === 'wet') { trees(E.x, E.z, E.R + 1, douse15); houses76(E.x, E.z, E.R, S => heat76(S, 6, 'water', E.by)); }
  }
}
/* fire here — a fire zone, burning ground, a Meteor's pool, a burning tree or house, a fire bolt, a burning mage? (v2.19: a tornado that touches it catches: a firenado) */
function burning19(x, z, R) {
  for (const Z of G.zones) { const el = (Z.els && Z.els[0]) || keyEl15(Z.key); if ((Z.k === 'lava' || el === 'fire') && hyp(Z.x - x, Z.z - z) < R + (Z.R || 4)) return true; }
  for (const E of G.p66 || []) if ((E.k === 'fpool949' || (E.k === 'gnd28' && E.g === 'burn')) && E.t < E.life && hyp(E.x - x, E.z - z) < R + (E.R || 2)) return true;
  for (const T of BURN15) if (hyp(T.x - x, T.z - z) < R + 1.5 * (T.s || 1)) return true;
  for (const S of BURNH76) if (S.f76.st === 1 && hyp(S.o.x - x, S.o.z - z) < R + S.br * 0.6) return true;
  for (const p of G.proj) if (p && (p.el || keyEl15(p.key, p.burn)) === 'fire' && hyp(p.x - x, p.z - z) < R) return true;
  for (const q of G.mages) if (q.state === 'alive' && q.burnT > 0 && hyp(q.pos.x - x, q.pos.z - z) < R * 0.5) return true;
  return false;
}
/* water here — rain, wet ground, a water bolt? (it puts a firenado out) */
function wet19(x, z, R) {
  for (const Z of G.zones) { const el = (Z.els && Z.els[0]) || keyEl15(Z.key); if (el === 'water' && hyp(Z.x - x, Z.z - z) < R + (Z.R || 4)) return true; }
  for (const E of G.p66 || []) if (E.k === 'gnd28' && E.g === 'wet' && E.t < E.life && hyp(E.x - x, E.z - z) < R + (E.R || 2)) return true;
  for (const p of G.proj) if (p && (p.el || keyEl15(p.key, p.burn)) === 'water' && hyp(p.x - x, p.z - z) < R) return true;
  return false;
}
function lightsM15(add) { let n = 0; for (const T of BURN15) { if (n++ > 6) break; add(T.x, T.y + 3 * T.s, T.z, 9 * T.s, [1, 0.5, 0.15], 1.15 * Math.min(1, T.t)); } for (const t of TORCH15) { const dx = t.x - cam.x, dz = t.z - cam.z; if (dx * dx + dz * dz < 2800) add(t.x, t.y, t.z, 15.5, [1.0, 0.58, 0.22], 1.35 + 0.1 * Math.sin(G.time * 8.5 + t.x)); } if (TOD.st > 0.2 || WX48.k === 'rain' || WX48.k === 'mist') { let n = 0; for (const l of LAMP48) { const dx = l.x - cam.x, dz = l.z - cam.z; if (dx * dx + dz * dz < 2800 && n++ < 5) add(l.x, l.y, l.z, 14.5, [1.0, 0.64, 0.26], 1.5); } } houseLights76(add); lairLights88(add); }

/* ---------- building helpers (local frames like lbox: o = { x, y, z, a }) ---------- */
function wp15(o, lx, lz) { const c = Math.cos(o.a), s = Math.sin(o.a); return [o.x + lx * c + lz * s, o.z - lx * s + lz * c]; }
function crate15(x, z, s, R, barrel, fy) {   /* (fy: on a floor — in a house it was put on the ceiling, found from above) */
  if (PLACE854.gen && !ASM854 && zone854(x, z, s * 0.8)) { PLACE854.skipped = (PLACE854.skipped || 0) + 1; return null; }   /* (not in a door's clear zone: 1590) */
  let y = fy !== undefined ? fy : terrainH(x, z) > -0.5 ? groundAt(x, z, terrainH(x, z) + 3) : 0;
  if (fy === undefined && y > -0.5) { const h = s * 0.55; for (const [dx, dz] of [[h, h], [-h, h], [h, -h], [-h, -h]]) { const g = groundAt(x + dx, z + dz, y + 1); if (y - g < 0.6) y = Math.min(y, g); } }   /* (on a slope its lowest corner on the ground, not its middle — no edge in the air) */
  if (barrel) { const P = piece15(x, y, z, s * 1.1, s * 1.5, s * 1.1, 0, [0.42, 0.3, 0.2], 'barrel', 18, { kind: 'barrel', build: (b, cm) => { b.push().t(x, y, z).cyl(8, s * 0.55, s * 0.55, s * 1.5, cm ? [0.3, 0.2, 0.14] : [0.45, 0.3, 0.19], { cap1: true, vary: 0.06 }).pop(); b.push().t(x, y + s * 0.3, z).cyl(8, s * 0.57, s * 0.57, s * 0.12, [0.3, 0.3, 0.34]).pop(); b.push().t(x, y + s * 1.08, z).cyl(8, s * 0.57, s * 0.57, s * 0.12, [0.3, 0.3, 0.34]).pop(); b.push().t(x, y + s * 1.5, z).cyl(8, s * 0.32, s * 0.32, s * 0.04, MANA_COL, { cap1: true, e: 0.9 }).pop(); } });
    P.onBreak = (Q) => later(0.12, () => { explode(Q.x, Q.y0 + 0.7, Q.z, 4.8, 28, Q.lastSrc || null, 'manaBarrel', 0, MANA_COL); }); return P; }
  return piece15(x, y, z, s, s, s, R() * TAU, [0.55, 0.38, 0.22], 'wood', 14, { kind: 'crate' });
}
/* ---------- biome-matched architectural & landscape palette (single source of truth) ---------- */
function bioStyle98(x, z) {
  const h = terrainH(x, z), bi = biomeAt(x, z, h), war = warAt88(x, z);
  if (war === 2) return {
    bi, war, banner: [0.34, 0.2, 0.44], bunting: [[0.38, 0.24, 0.46], [0.24, 0.2, 0.28], [0.46, 0.32, 0.54]],
    stall: [[0.36, 0.24, 0.4], [0.28, 0.25, 0.3], [0.42, 0.34, 0.32]], flowers: [[0.62, 0.45, 0.78], [0.7, 0.62, 0.8]],
    bush: [0.2, 0.16, 0.22], roadEdge: [0.26, 0.22, 0.28], roadCore: [0.34, 0.29, 0.36], plaza: [0.34, 0.31, 0.36],
    tree: (tx, ty, tz, s, R) => propDeadTree(tx, ty, tz, s, R, [0.16, 0.13, 0.18])
  };
  if (bi === B_FROST) return {
    bi, war, banner: [0.24, 0.38, 0.58], bunting: [[0.34, 0.5, 0.72], [0.78, 0.86, 0.94], [0.46, 0.56, 0.7], [0.84, 0.74, 0.48]],
    stall: [[0.28, 0.44, 0.66], [0.58, 0.66, 0.76], [0.36, 0.52, 0.62], [0.68, 0.54, 0.38]], flowers: [[0.82, 0.9, 0.96], [0.58, 0.74, 0.92]],
    bush: [0.22, 0.36, 0.32], roadEdge: [0.54, 0.6, 0.68], roadCore: [0.68, 0.73, 0.8], plaza: [0.58, 0.62, 0.68],
    tree: (tx, ty, tz, s, R) => propPine(tx, ty, tz, s, R, true)
  };
  if (bi === B_BAD) return {
    bi, war, banner: [0.66, 0.34, 0.2], bunting: [[0.76, 0.42, 0.24], [0.88, 0.72, 0.38], [0.58, 0.32, 0.24], [0.82, 0.62, 0.44]],
    stall: [[0.72, 0.36, 0.24], [0.82, 0.62, 0.32], [0.56, 0.38, 0.28], [0.78, 0.48, 0.3]], flowers: [[0.92, 0.74, 0.36], [0.84, 0.5, 0.38]],
    bush: [0.48, 0.46, 0.24], roadEdge: [0.6, 0.42, 0.29], roadCore: [0.74, 0.54, 0.38], plaza: [0.66, 0.52, 0.4],
    tree: (tx, ty, tz, s, R) => R() < 0.65 ? propCactus(tx, ty, tz, s * 0.95, R) : propDeadTree(tx, ty, tz, s * 0.82, R, [0.48, 0.38, 0.3])
  };
  if (bi === B_AUTUMN) return {
    bi, war, banner: [0.58, 0.24, 0.16], bunting: [[0.76, 0.34, 0.18], [0.88, 0.66, 0.26], [0.54, 0.24, 0.18], [0.72, 0.5, 0.24]],
    stall: [[0.68, 0.28, 0.2], [0.8, 0.56, 0.24], [0.52, 0.38, 0.22], [0.62, 0.22, 0.22]], flowers: [[0.92, 0.62, 0.24], [0.88, 0.78, 0.36], [0.82, 0.4, 0.24]],
    bush: [0.68, 0.42, 0.18], roadEdge: [0.48, 0.36, 0.24], roadCore: [0.6, 0.48, 0.32], plaza: [0.54, 0.48, 0.4],
    tree: (tx, ty, tz, s, R) => propTree(tx, ty, tz, s, R, TREE_AUTUMN)
  };
  if (bi === B_BLOSSOM) return {
    bi, war, banner: [0.72, 0.36, 0.48], bunting: [[0.92, 0.64, 0.76], [0.95, 0.92, 0.86], [0.74, 0.44, 0.58], [0.86, 0.76, 0.48]],
    stall: [[0.82, 0.52, 0.64], [0.88, 0.84, 0.78], [0.42, 0.6, 0.46], [0.74, 0.44, 0.56]], flowers: [[0.96, 0.72, 0.82], [0.96, 0.95, 0.93], [0.88, 0.58, 0.72]],
    bush: [0.34, 0.58, 0.28], roadEdge: [0.54, 0.5, 0.44], roadCore: [0.68, 0.63, 0.55], plaza: [0.62, 0.59, 0.54],
    tree: (tx, ty, tz, s, R) => R() < 0.6 ? propCherry(tx, ty, tz, s, R) : propTree(tx, ty, tz, s, R, [[0.34, 0.6, 0.28], [0.42, 0.66, 0.32]])
  };
  return {
    bi, war, banner: [0.62, 0.14, 0.16], bunting: [[0.78, 0.24, 0.22], [0.9, 0.74, 0.3], [0.28, 0.48, 0.72], [0.34, 0.58, 0.36]],
    stall: [[0.74, 0.28, 0.24], [0.28, 0.44, 0.68], [0.82, 0.66, 0.28], [0.32, 0.54, 0.34]], flowers: FLOWERS[0],
    bush: [0.24, 0.48, 0.2], roadEdge: [0.46, 0.39, 0.3], roadCore: [0.58, 0.5, 0.38], plaza: [0.54, 0.5, 0.44],
    tree: (tx, ty, tz, s, R) => propTree(tx, ty, tz, s, R, TREE_MEADOW)
  };
}
/* ---------- towns ---------- */
const FOUNTAINS97 = [];
function brazier97(x, y, z, big) {
  const b = bAt(x, z), s = big ? 1.25 : 0.85, iron = [0.16, 0.15, 0.17];
  b.push().t(x, y - 0.1, z).cyl(6, 0.44 * s, 0.34 * s, 0.68 * s, PAL.stone, { cap1: true }).pop();
  b.push().t(x, y + 0.62 * s, z).cyl(7, 0.32 * s, 0.52 * s, 0.3 * s, iron, { cap1: true, capCol: [0.95, 0.42, 0.1] }).pop();
  addCol({ t: 0, x, z, r: 0.46 * s, top: y + 0.95 * s });
  FIRES16.push({ x, y: y + 0.82 * s, z, small: !big });
  TORCH15.push({ x, y: y + 1.35 * s, z });
}
function bench97(x, y, z, ang) {
  const b = bAt(x, z), wd = [0.46, 0.31, 0.18], ir = [0.2, 0.2, 0.22];
  b.push().t(x, y, z).ry(ang);
  b.push().t(0, 0.44, 0).box(1.9, 0.1, 0.48, wd, { vary: 0.05 }).pop();
  b.push().t(0, 0.72, -0.22).box(1.9, 0.46, 0.08, wd, { vary: 0.05 }).pop();
  for (const sx of [-0.75, 0.75]) b.push().t(sx, 0, 0).box(0.14, 0.44, 0.4, ir).pop();
  b.pop();
  addCol({ t: 1, x, z, hw: 0.95, hd: 0.25, cs: Math.cos(ang), sn: Math.sin(ang), top: y + 0.55 });
}
function planter97(x, y, z, R, colSet, bushCol) {
  const b = bAt(x, z), wd = [0.42, 0.29, 0.17];
  b.push().t(x, y - 0.05, z).box(1.35, 0.52, 1.35, wd, { vary: 0.05 }).pop();
  b.push().t(x, y + 0.44, z).box(1.15, 0.08, 1.15, [0.26, 0.19, 0.12]).pop();
  b.push().t(x, y + 0.62, z).ico(0.46, bushCol || [0.24, 0.48, 0.2], { jit: 0.2, sy: 0.6 }).pop();
  const cs = colSet || FLOWERS[0];
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + R() * 0.5, fx = x + Math.cos(a) * 0.36, fz = z + Math.sin(a) * 0.36; b.push().t(fx, y + 0.78, fz).ico(0.13, cs[Math.floor(R() * cs.length)], { e: 0.12 }).pop(); }
  addCol({ t: 1, x, z, hw: 0.68, hd: 0.68, top: y + 0.55 });
}
function bunting97(x0, y0, z0, x1, y1, z1, R, colSet) {
  const b = bAt((x0 + x1) / 2, (z0 + z1) / 2), n = 7, cols = colSet || [[0.78, 0.24, 0.22], [0.9, 0.74, 0.3], [0.28, 0.48, 0.72], [0.34, 0.58, 0.36]];
  for (let i = 0; i < n; i++) {
    const t0 = i / n, t1 = (i + 1) / n, tm = (t0 + t1) / 2;
    const sag0 = Math.sin(t0 * Math.PI) * 0.5, sag1 = Math.sin(t1 * Math.PI) * 0.5, sagm = Math.sin(tm * Math.PI) * 0.5;
    const ax = lerp(x0, x1, t0), ay = lerp(y0, y1, t0) - sag0, az = lerp(z0, z1, t0);
    const bx = lerp(x0, x1, t1), by = lerp(y0, y1, t1) - sag1, bz = lerp(z0, z1, t1);
    const mx = lerp(x0, x1, tm), my = lerp(y0, y1, tm) - sagm - 0.5, mz = lerp(z0, z1, tm);
    b.triW(ax, ay, az, bx, by, bz, mx, my, mz, cols[i % cols.length], 0, 0.2, 0.2, 0.3);
  }
}
function buildTown15(p, R) {
  const y = p.h, cx = p.x, cz = p.z, RW = 52, nG = 3, a0 = R() * TAU, gates = [], st = bioStyle98(cx, cz);
  for (let i = 0; i < nG; i++) gates.push(a0 + i / nG * TAU + (R() - 0.5) * 0.16);
  const gHalf = 6.4 / RW;
  /* planned radial-wheel paving: continuous cobble ribbons (zero stamp overlap seams) */
  decal(DEC_B, cx, cz, 15.5, st.plaza[0], st.plaza[1], st.plaza[2], 0.62, 0, 3, 0.05);
  decal(DEC_B, cx, cz, 17.2, st.plaza[0] * 0.78, st.plaza[1] * 0.78, st.plaza[2] * 0.78, 0.3, 0, 3, 0.05);
  for (const rRoad of [18.5, 32.5]) {
    const nSeg = Math.round(TAU * rRoad / 5.0), pts = [];
    for (let i = 0; i < nSeg; i++) { const a = i / nSeg * TAU; pts.push([cx + Math.cos(a) * rRoad, cz + Math.sin(a) * rRoad]); }
    decalRibbon99(DEC_B, pts, 2.5, st.plaza, 0.56, 0.052, rRoad | 0, true);
  }
  for (let gi = 0; gi < gates.length; gi++) {
    const g = gates[gi], pts = [];
    for (let r = 6; r <= RW + 8; r += 4) pts.push([cx + Math.cos(g) * r, cz + Math.sin(g) * r]);
    decalRibbon99(DEC_B, pts, 3.2, st.plaza, 0.62, 0.055, gi + 11);
  }
  /* the ring wall, 6.5 m high with a walkable top */
  ring854(p, R, { RW, N: 48, gates, gHalf, wallH: 6.5, thick: 1.8, hp: 260, towers: gates.map(g => g + (gHalf + 7 / RW)) });
  /* stone steps up to the wall-walk beside each gate + biome-matched banners, braziers & street lamps */
  for (const g of gates) {
    const sa = g - (gHalf + 9 / RW), dirx = -Math.sin(sa), dirz = Math.cos(sa);
    let n = 0;
    for (let k = 0; k < 14; k++) { const r = RW - 2.4, x = cx + Math.cos(sa) * r - dirx * k * 0.72, z = cz + Math.sin(sa) * r - dirz * k * 0.72; const hgt = 6.5 - k * 0.5; if (hgt < 0.3) break; lbox({ x, y, z, a: Math.atan2(-dirz, dirx) }, -0.4, 0.4, -0.5, hgt, -1.3, 1.3, STONE_D, { vary: 0.05 }); n++; }
    WORLD.stairs88.push({ x: cx + Math.cos(sa) * (RW - 2.4), y, z: cz + Math.sin(sa) * (RW - 2.4), a: Math.atan2(-dirz, dirx), n, rise: 0.5, run: 0.72, top: 6.5, town: p.name });
    const gx = Math.cos(g), gz = Math.sin(g), tx = -gz, tz = gx;
    for (const s of [-1, 1]) {
      const fx = cx + gx * (RW + 4.4) + tx * s * 6.8, fz = cz + gz * (RW + 4.4) + tz * s * 6.8;
      addFlag69(fx, terrainH(fx, fz), fz, 5.4, 2.0, 1.25, st.banner, 0.08, true);
      const bx = cx + gx * (RW + 2.6) + tx * s * 5.2, bz = cz + gz * (RW + 2.6) + tz * s * 5.2;
      brazier97(bx, terrainH(bx, bz), bz, false);
    }
    for (const r of [20, 35]) {
      const lx = cx + gx * r + tx * 4.4, lz = cz + gz * r + tz * 4.4;
      if (lampFree48(lx, lz)) lamp48(lx, lz);
    }
  }
  /* organized residential wards: exact tangent frontage facing inner ring (25.5 m) & outer lane (40 m), ZERO random tree swaps */
  let mill = p.name === 'Old Mill';
  for (const [rr, n, hw, hd] of [[25.5, 9, 8.0, 6.5], [40.0, 12, 8.4, 6.8]]) {
    for (let i = 0; i < n; i++) {
      const a = a0 + (i + 0.5) / n * TAU;
      if (gates.some(g => Math.abs(angWrap(a - g)) < 10.5 / rr)) continue;
      const x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr, gy = terrainH(x, z);
      if (blockedNear(x, z, Math.max(hw, hd) * 0.5 + 1.0)) continue;
      if (mill) { mill = false; propMill(x, gy, z, Math.atan2(cx - x, cz - z)); continue; }
      house72(x, gy, z, Math.atan2(cx - x, cz - z), hw, hd, R);
    }
  }
  /* dedicated corner pocket gardens (3 symmetric plots tucked cleanly between gates & outer ward) */
  for (let i = 0; i < nG; i++) {
    const ga = gates[i] + Math.PI / nG, gx = cx + Math.cos(ga) * 45.2, gz = cz + Math.sin(ga) * 45.2;
    if (!blockedNear(gx, gz, 2.8)) {
      st.tree(gx, terrainH(gx, gz), gz, 0.9 + R() * 0.2, R);
      const px = cx + Math.cos(ga + 0.08) * 43.2, pz = cz + Math.sin(ga + 0.08) * 43.2;
      if (!blockedNear(px, pz, 1.0)) planter97(px, terrainH(px, pz), pz, R, st.flowers, st.bush);
    }
  }
  /* the square: a well, 6 aligned market stalls, continuous bunting, benches, planters & tidy supply crates behind stalls */
  const wy = y, b = bAt(cx, cz);
  b.push().t(cx, wy - 0.2, cz).cyl(12, 1.6, 1.6, 1.1, PAL.stone, { vary: 0.05 }).pop();
  b.push().t(cx, wy + 0.6, cz).cyl(12, 1.3, 1.3, 0.02, [0.15, 0.35, 0.5], { cap1: true, e: 0.3 }).pop();
  for (const sx of [-1.4, 1.4]) b.push().t(cx + sx, wy, cz).box(0.2, 2.7, 0.2, PAL.wood).pop();
  b.push().t(cx, wy + 2.6, cz).cyl(4, 2.1, 0, 1.1, st.banner, { rot: Math.PI / 4, cap0: true }).pop();
  addCol({ t: 0, x: cx, z: cz, r: 1.65, top: wy + 0.9 });
  const stalls = [];
  for (let i = 0; i < 6; i++) {
    const a = a0 + Math.PI / nG + i / 6 * TAU, x = cx + Math.cos(a) * 11, z = cz + Math.sin(a) * 11, sa = Math.atan2(cx - x, cz - z), cl = st.stall[i % st.stall.length];
    stalls.push([x, z]);
    piece15(x, y, z, 3.2, 1.0, 1.6, sa, PAL.wood, 'wood', 30, { kind: 'stall', build: (bb, cm) => { const c = cm ? scl(cl, cm) : cl; bb.push().t(x, y, z).ry(sa).box(3.2, 1.0, 1.6, cm ? scl(PAL.wood, cm) : PAL.wood, { vary: 0.06 }).pop(); for (const sx of [-1.45, 1.45]) bb.push().t(x, y, z).ry(sa).t(sx, 0, -0.6).box(0.14, 2.6, 0.14, PAL.wood).pop(); bb.push().t(x, y + 2.6, z).ry(sa).t(0, 0, -0.2).rx(0.25).box(3.6, 0.08, 2.2, c).pop(); } });
    if (i % 2 === 0) { const q = wp15({ x, z, a: sa }, 0.9, -1.7); crate15(q[0], q[1], 0.8, R, i === 0); }
  }
  for (let i = 0; i < stalls.length; i++) { const s0 = stalls[i], s1 = stalls[(i + 1) % stalls.length]; bunting97(s0[0], y + 2.75, s0[1], s1[0], y + 2.75, s1[1], R, st.bunting); }
  for (let i = 0; i < 3; i++) {
    const ba = a0 + i / 3 * TAU, bx = cx + Math.cos(ba) * 5.2, bz = cz + Math.sin(ba) * 5.2;
    bench97(bx, y, bz, Math.atan2(cx - bx, cz - bz) + Math.PI);
    const pa = ba + 0.36, px = cx + Math.cos(pa) * 6.5, pz = cz + Math.sin(pa) * 6.5;
    planter97(px, y, pz, R, st.flowers, st.bush);
  }
  p.r = RW + 6;
}
/* ---------- Stormwatch Castle ---------- */
/* a new match on the same island: every wall stands again and every tree is green */
function restoreWorld15() {
  FALL15.length = 0; CRK15.length = 0;
  for (const P of PIECES15) {
    if (P.out854 || (P.alive && !P.cracked)) continue;   /* (out854: taken out of a doorway by the checks, 1600) */
    const f = rebuild15(P, 0); if (f) pieceUp76(P, f);
    if (!P.alive && P.c) { P.c.gone = false; addCol(P.c); }
    if (!P.alive && P.cs76) for (const c of P.cs76) { c.gone = false; addCol(c); }
    P.alive = true; P.cracked = false; P.hp = P.maxHp; P.lastSrc = null; P.stage = 0; P.cr = null; P.fallAt = 0;
  }
  for (const P of ROCKS15) { if (!P.cracked) continue; rockLook15(P, 1); P.c.top = P.top0; P.cracked = P.broken = false; P.st = 0; P.hp = P.maxHp; }
  for (const T of TREES15) { T.hp = undefined; if (T.st === 0) continue; if (regrow15(T)) upload15(T.ci, T.start, RG15.f.subarray(0, RG15.n)); T.st = 0; T.spread = 0; T.t = 0; if (T.c && T.top0 !== undefined) T.c.top = T.top0; }
  BURN15.length = 0; DEBRIS15.length = 0; RUB76.length = 0; FX15.length = 0; FXS15.length = 0;
  for (const part of RAIL88.parts) { if (part.alive) continue; part.alive = true; if (part.f) upload15(part.ci, part.start, part.f); for (const c of part.cols) { c.gone = false; addCol(c); } }   /* (the railings stand again: 1850) */
  resetHouses76();   /* (no house burns, none is charred: 1040) */
}
//# sourceURL=game/5-world/0340_v15_a-bigger-world-you-can.js
