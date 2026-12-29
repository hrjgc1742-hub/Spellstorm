/* ===== 1010_v74_cloaks-of-five-kinds-an.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Cloaks of five kinds, an emblem on the back, a little element flair ===== */
const CAPE74 = {
  back: { pcs: [{ n: 13, m: 8, back: true, a0: -2.25, a1: 2.25 }], l: 1.08, fl: 0.3, arms: true, pleat: 0.07, wrap: true },   /* (it wraps the shoulders and falls in folds — it was a flat sheet of 5 columns that stood off the back like a board) */
  long: { pcs: [{ n: 13, m: 9, back: true, a0: -2.3, a1: 2.3 }], l: 1.3, fl: 0.32, arms: true, pleat: 0.08, wrap: true },   /* (— both now run from the front of one shoulder round to the other, over the arms: wrap) */
  half: { pcs: [{ n: 5, m: 6, a0: -0.45, a1: 2.05 }], l: 0.62, fl: 0.2, arms: true },
  cloak: { pcs: [{ n: 9, m: 7, a0: -2.55, a1: 2.55 }], l: 1.05, fl: 0.25, arms: true, hood: true },
  mantle: { pcs: [{ n: 11, m: 8, a0: -2.98, a1: 2.98 }], l: 1.28, fl: 0.18, arms: true, fur: true },
  scarf: { pcs: [{ n: 2, m: 5, a0: 2.6, a1: 2.85 }, { n: 2, m: 5, a0: -2.85, a1: -2.6 }], l: 0.6, fl: 0, band: true }
};   /* (every cloak but the scarf a row longer — its top three rows lie on the shoulders, a yoke: YOKE892) */
const CAPEV74 = 2600 * 11;   /* floats one cloak may take in the frame's buffer */
function capeStyle74(c) { const D = c && c.capeD; return D && CAPE74[D.style] ? D.style : 'back'; }
/* a design's own measurements: its style, a little longer and fuller as the tiers climb */
function dims74(c) {
  const k = capeStyle74(c), S = CAPE74[k], t = c && c.capeD ? c.capeD.tier : 2;
  if (S && S.d90) return { k, S, l: S.l, fl: S.fl };   /* (one of your designs: its cloak's own length, 2030) */
  return { k, S, l: Math.min(1.3, S.l * (0.95 + 0.01 * t)), fl: S.fl * (0.9 + 0.03 * t) };   /* (never longer than the pins are high: it would pile on the ground) */
}
function makeCape() { return { init: false, key: '', pcs: [] }; }
/* where a piece's points hang */
function layout74(pc, Dm, F, i, j, out) {   /* (the flat back sheet is gone — every piece runs round the neck) */
  if (pc.arm) return armLayout893(pc, F, i, j, out);   /* a great sleeve hanging from the arm */
  if (!Dm.S.band) return layout893(pc, Dm, F, i, j, out);   /* hanging on the body as it stands — the shoulders, the arms — its fullness in folds */   /* from a collar round the neck, over the shoulders */
  const m1 = pc.m - 1, v = j / m1;
  const a = pc.a0 + (pc.a1 - pc.a0) * i / Math.max(1, pc.n - 1), sa = Math.sin(a), ca = Math.cos(a);
  const y = 1.34 - v * Dm.l, hi = clamp(Math.round(y * 10), 0, 15), R = F.R[hi] * 1.02, RZ = R * F.D[hi];
  const rx = lerp(0.184, Math.max(0.2, R), v), rz = lerp(0.172, Math.max(0.175, RZ), v);
  out[0] = sa * rx; out[1] = y; out[2] = -ca * rz; return out;
}
const _l74c = [0, 0, 0], _w74c = { x: 0, y: 0, z: 0 };
function capeReset74(m) {
  const C = m.cape, Dm = dims74(m.col), F = capeFit59(m);
  C.d = m.col.capeD || null; C.fk = F.fk892 || F.key; C.Dm = Dm; C.pcs = []; C.lk = null;
  for (const pc of Dm.S.pcs) {
    const N = pc.n * pc.m, P = { pc, n: pc.n, m: pc.m, p: new Float32Array(N * 3), o: new Float32Array(N * 3), L: new Float32Array(N * 3), rh: new Float32Array(N), rv: new Float32Array(N), rd: new Float32Array(N * 2) };
    for (let j = 0; j < pc.m; j++) for (let i = 0; i < pc.n; i++) { const k = (j * pc.n + i) * 3; layout74(pc, Dm, F, i, j, _l74c); P.L[k] = _l74c[0]; P.L[k + 1] = _l74c[1]; P.L[k + 2] = _l74c[2]; if (pc.arm) armXf893(m.P, pc, _l74c[0], _l74c[1], _l74c[2], _w74c); else xf(m.P.body, _l74c[0], _l74c[1], _l74c[2], _w74c); P.p[k] = P.o[k] = _w74c.x; P.p[k + 1] = P.o[k + 1] = _w74c.y; P.p[k + 2] = P.o[k + 2] = _w74c.z; }
    const d = (a, b) => hyp3(P.L[a * 3] - P.L[b * 3], P.L[a * 3 + 1] - P.L[b * 3 + 1], P.L[a * 3 + 2] - P.L[b * 3 + 2]);   /* (rest lengths: the layout's own) */
    for (let j = 0; j < pc.m; j++) for (let i = 0; i < pc.n; i++) { const a = j * pc.n + i; if (i < pc.n - 1) P.rh[a] = d(a, a + 1); if (j < pc.m - 1) P.rv[a] = d(a, a + pc.n); if (i < pc.n - 1 && j < pc.m - 1) { P.rd[a * 2] = d(a, a + pc.n + 1); P.rd[a * 2 + 1] = d(a + 1, a + pc.n); } }
    C.pcs.push(pc.arm ? P : foldRest893(P));   /* (its folds as laid, kept — a sleeve hanging from an arm has none) */
  }
  C.init = true; C.y60 = m.pos.y; C.x60 = m.pos.x; C.z60 = m.pos.z; C.ol24 = JNT24.on ? outline24(C) : null;
  let cp = false; for (const P of C.pcs) { setup90(m, P); if (P.cp90) cp = true; }   /* (a design's pieces: 2040; one pinned to a point is draped once) */
  if (cp && !C.dr90) { C.dr90 = true; try { drape90(m, 45); } finally { C.dr90 = false; } }
}
/* a jointed cloak (v2.24): the yoke on the shoulders as pinned, the rest carried by the body's joints as the robe is — the body to the belt, then the skirt's panels above the knee line and below it */
function capeJoint24(m, P, yk, S) {
  const p = P.p, o = P.o, L = P.L, n = P.n, N = n * P.m, Q = m.P;
  for (let idx = 0; idx < N; idx++) {
    const k = idx * 3, x = L[k], y = L[k + 1], z = L[k + 2];
    if (P.pc.arm) armXf893(Q, P.pc, x, y, z, _w74c); else if (S.band) xf(Q.body, x, y, z, _w74c); else if (idx < yk * n) yokeXf893(Q, x, y, z, _w74c); else joint24(Q, x, y, z, _w74c);
    const g = terrainH(_w74c.x, _w74c.z) + 0.04;
    p[k] = o[k] = _w74c.x; p[k + 1] = o[k + 1] = Math.max(g, _w74c.y); p[k + 2] = o[k + 2] = _w74c.z;
  }
}
/* a point of the body's frame carried by the joints: the body above the belt, the four panels below it, their lower sections below the knee (blended across each line) */
const _j24 = { x: 0, y: 0, z: 0 }, J24 = { x: 0, y: 0, z: 0 };
function sm24(t) { return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); }
function jadd24(M, w, x, y, z) { if (!(w > 0)) return; xf(M, x, y, z, _j24); J24.x += _j24.x * w; J24.y += _j24.y * w; J24.z += _j24.z * w; }
function joint24(Q, x, y, z, out) {
  const bd = JNT24.band, wb = sm24((y - (SKP855 - bd)) / (2 * bd));   /* (the body's share, across the belt) */
  if (wb >= 1 || !Q.skirtL) return armJ24(Q, x, y, z, out);
  let a = Math.atan2(z, x); if (a < 0) a += TAU;
  const q = a / (Math.PI / 2), i0 = Math.floor(q) % 4, i1 = (i0 + 1) % 4, t = sm24(q - Math.floor(q)), u = sm24((y - (JNT24.knee - bd)) / (2 * bd));
  J24.x = J24.y = J24.z = 0; jadd24(Q.body, wb, x, y, z);
  const w0 = (1 - wb) * (1 - t), w1 = (1 - wb) * t, U0 = Q[SKK855[i0]], U1 = Q[SKK855[i1]];
  jadd24(U0, w0 * u, x, y, z); jadd24(Q[SKK24[i0]] || U0, w0 * (1 - u), x, y, z); jadd24(U1, w1 * u, x, y, z); jadd24(Q[SKK24[i1]] || U1, w1 * (1 - u), x, y, z);
  out.x = J24.x; out.y = J24.y; out.z = J24.z; return out;
}
/* above the belt: the body, and over the arms down to the elbow the arm too (as the yoke: a raised arm takes the cloak's side up with it, not through it) */
function armJ24(Q, x, y, z, out) {
  const q = Math.round(sm24((Math.abs(x) - 0.235) / 0.1) * sm24((y - JNT24.elbow) / (JNT24.sh - JNT24.elbow)) * sm24((z + 0.14) / 0.14) * 64) / 64;   /* (at the side, not behind: a back cape stays on the back) */
  if (q <= 0) return xf(Q.body, x, y, z, out);
  const A = Q.body, Bm = ARM893[x > 0 ? 0 : 1], M = _yk893; for (let i = 0; i < 16; i++) M[i] = A[i] * (1 - q) + Bm[i] * q;
  return xf(M, x, y, z, out);
}
/* a cloak's outline as laid, its widest every 5 cm toward each panel (the legs push the panels below a short robe's hem by it: skirt855) */
function outline24(C) {
  const O = new Float32Array(4 * 32); let any = false;
  for (const P of C.pcs) { if (P.pc.arm) continue; const L = P.L;
    for (let k = 0; k < L.length; k += 3) { const b = Math.round(L[k + 1] / 0.05); if (b < 0 || b >= 32) continue; const a = Math.atan2(L[k + 2], L[k]), r = Math.hypot(L[k], L[k + 2]);
      for (let j = 0; j < 4; j++) if (Math.abs(angWrap(a - SKA855[j])) < Math.PI / 4 + 0.1 && r > O[j * 32 + b]) { O[j * 32 + b] = r; any = true; } } }
  for (let j = 0; j < 4; j++) { let last = -1;   /* (between its rows, the heights in between) */
    for (let b = 0; b < 32; b++) { const v = O[j * 32 + b]; if (!(v > 0)) continue; if (last >= 0 && b - last > 1) for (let c = last + 1; c < b; c++) O[j * 32 + c] = O[j * 32 + last] + (v - O[j * 32 + last]) * (c - last) / (b - last); last = b; } }
  return any ? O : null;
}
/* since v89.2 the back and long cloaks wrap round from the front of one shoulder to the other */
const HOLD9414 = { slack: 1.0, step: 0.3, side: Math.PI / 2 - 0.05 };   /* (step: the most a pass turns a point back round the body, rad — four passes a frame) */
function hold9414(P) {
  if (P.hold9414 !== undefined) return P.hold9414;
  const pc = P.pc; if (!(typeof pc.a0 === 'number' && typeof pc.a1 === 'number') || P.n < 2) return (P.hold9414 = null);
  const A = new Float32Array(P.n); for (let i = 0; i < P.n; i++) { const a = Math.abs(pc.a0 + (pc.a1 - pc.a0) * i / (P.n - 1)); A[i] = Math.min(a < HOLD9414.side ? HOLD9414.side : Math.PI, a + HOLD9414.slack); }   /* (a column laid behind the body stops at its side — a faster run swung a half cape's hem in front) */
  return (P.hold9414 = A);
}
/* one step of every piece: the pins follow the shoulders */
const ClothCollision94 = {
  /* the established cloak and robe solvers already own body/limb/weapon projection. */
  mode: 'adaptive-substeps-only',
  substeps(m, dt) {
    const v = m && m.vel ? hyp3(m.vel.x || 0, m.vel.y || 0, m.vel.z || 0) : 0;
    const near = m && (m.isPlayer || m.dist < 24);
    return near && (v * dt > 0.13 || m.gliding || m.state === 'drop' || m.kbT60 > 0) ? VISUAL_PROFILE.clothFast : near ? VISUAL_PROFILE.clothIdle : 1;
  },
  selfTest() {
    const slow = { isPlayer: true, dist: 0, vel: { x: 0, y: 0, z: 0 }, gliding: false, state: 'alive', kbT60: 0 };
    const fast = { isPlayer: true, dist: 0, vel: { x: 20, y: 0, z: 0 }, gliding: false, state: 'alive', kbT60: 0 };
    return this.mode === 'adaptive-substeps-only' && this.substeps(slow, 1 / 60) >= 1 && this.substeps(fast, 1 / 30) > 1;
  }
};
function capeStep(m, dt) {
  const _jtFast99 = JNT24.on && !(m.gliding || m.state === 'drop') && !(m.cape && m.cape.pcs && m.cape.pcs.some(P => P.cp90));
  if (!m._clothSub94 && !_jtFast99) { const n94 = ClothCollision94.substeps(m, dt); if (n94 > 1) { m._clothSub94 = 1; try { for (let i94 = 0; i94 < n94; i94++) capeStep(m, dt / n94); } finally { m._clothSub94 = 0; } return; } }
  const C = m.cape, F = capeFit59(m);
  if (!C.init || C.d !== (m.col.capeD || null) || C.fk !== (F.fk892 || F.key)) capeReset74(m);   /* (a new design or outfit: laid out afresh) */
  const glide = m.gliding || m.state === 'drop', Dm = C.Dm, S = Dm.S;
  const jy = C.y60 === undefined ? 0 : m.pos.y - C.y60, jx = C.x60 === undefined ? 0 : m.pos.x - C.x60, jz = C.z60 === undefined ? 0 : m.pos.z - C.z60, tp = jx * jx + jy * jy + jz * jz > 4;   /* (tp: moved 2 m in one step — put somewhere: the cloth goes with you) */
  const dY = jy * (tp ? 1 : 0.88); C.y60 = m.pos.y;   /* (the cloth rides with the body's rise and fall) */
  const hv = hyp(m.vel.x, m.vel.z), hk = tp ? 1 : hv <= CLK892.vmax ? 0 : 1 - CLK892.vmax / hv, dX = hk * jx, dZ = hk * jz; C.x60 = m.pos.x; C.z60 = m.pos.z;   /* (faster than a sprint — a dash, a blow — the cloth is carried: it was whipped up over the head) */
  const still = CAPE90.still, gy = -15 * dt * dt, wx = still ? 0 : G.wind.x * dt * dt, wz = still ? 0 : G.wind.z * dt * dt, damp = CLK892.damp;   /* (the Tailor's design view drapes it still: no wind, no flutter, no fling) */
  const c = Math.cos(m.yaw), s = Math.sin(m.yaw), cl = Math.cos(m.lean), sl = Math.sin(m.lean), by = m.pos.y + (Number.isFinite(m.ry60) ? m.ry60 : m.bob);
  const near = m.isPlayer || m.dist < 30, its = near ? 4 : 2;   /* (past 30 m, two passes of the constraints, not four, and no limb capsules: it is a few pixels tall) */
  const jt = JNT24.on && !glide;   /* (jointed: carried by the body's joints — free cloth only while gliding, its corners in the hands) */
  let arms = null; const nc = near && !jt ? caps855(m) : 0;   /* (the legs and the staff as capsules too) */
  if (near && !jt && m.P.armL && m.P.foreL) arms = armCaps892(m, C, dt);   /* every cloak over the sleeves — the shoulder, the upper arm, the forearm, as wide as the sleeve */
  let kick = capeKick892(m, C), lift = Math.min(1, Math.max(0, (m.chg || 0) - 0.15) / 0.85);   /* (a spell cast throws the hem; a charge lifts it) */
  if (still || jt) kick = lift = 0;
  for (const P of C.pcs) {
    const p = P.p, o = P.o, n = P.n, M = P.m, back = P.pc.back, behind = back && !S.wrap, N = n * M;   /* (a wrapping cloak is not held behind the body) */
    const cp = P.cp90, i0 = cp ? 0 : n, dp = P.dmp90 || damp, kw = P.kw90 === undefined ? 1 : P.kw90;   /* (a design's piece pinned by hand — no yoke, every point free but its pins; its weight) */
    if (dY || dX || dZ) for (let idx = i0; idx < N; idx++) { if (cp && cp.mask[idx]) continue; const k = idx * 3; p[k] += dX; o[k] += dX; p[k + 1] += dY; o[k + 1] += dY; p[k + 2] += dZ; o[k + 2] += dZ; }
    const yk = cp ? 0 : S.band || P.pc.arm ? 1 : S.yk || YOKE892, nY = n * yk;   /* (a short cape a row more: S.yk; a sleeve hangs from its top row) */   /* (the collar and the yoke on the shoulders are laid, not thrown) */
    if (!S.band) arms893(m.P);
    const pk = !S.band && !P.pc.arm && !S.sash && yk > 2 ? pins893(P, yk) : null;   /* (of the yoke, what lies on the shoulders' top is laid; down the side of the arm it drapes: drapeYoke893) */
    for (let i = 0; i < nY; i++) { if (pk && !pk[i]) continue; const k = i * 3; if (P.pc.arm) armXf893(m.P, P.pc, P.L[k], P.L[k + 1], P.L[k + 2], _w74c); else if (S.band) xf(m.P.body, P.L[k], P.L[k + 1], P.L[k + 2], _w74c); else yokeXf893(m.P, P.L[k], P.L[k + 1], P.L[k + 2], _w74c);   /* (over the shoulders it moves with the arms as a stole under it does) */ p[k] = o[k] = _w74c.x; p[k + 1] = o[k + 1] = _w74c.y; p[k + 2] = o[k + 2] = _w74c.z; if (arms && (i >= n || S.sash)) armPush892(m, C, arms, p, o, k); }   /* (the yoke lifts where an arm comes up under it) */
    if (kick || lift > 0) capeFling892(m, P, kick, lift, dt, yk);   /* (a cast throws the hem back and out, a charge lifts it) */
    if (cp) pinCp90(m, P, cp);   /* (the pins, where they were put, following their bones) */
    if (jt && !cp) { capeJoint24(m, P, yk, S); continue; }
    const AN = !still && near ? airN74(p, n, M, false) : null, ka = CLK892.air * kw, am = CLK892.airMax;   /* (the air: square to the cloth where it is now) */
    for (let idx = pk ? n : nY; idx < N; idx++) {
      if ((pk && idx < nY && pk[idx]) || (cp && cp.mask[idx])) continue; const j = (idx / n) | 0, i = idx - j * n;
      const k = idx * 3, vx = (p[k] - o[k]) * dp, vy = (p[k + 1] - o[k + 1]) * dp, vz = (p[k + 2] - o[k + 2]) * dp, fl = (1 + Math.sin(G.time * 9 + j * 0.9 + i * 0.6 + m.id) * 0.5) * kw;
      o[k] = p[k]; o[k + 1] = p[k + 1]; o[k + 2] = p[k + 2];
      p[k] += vx + wx * fl; p[k + 1] += vy + gy + (glide && !still ? Math.sin(G.time * 17 + i * 1.3 + j) * 0.0015 * j : 0); p[k + 2] += vz + wz * fl;
      if (AN) { const nx = AN[k], ny = AN[k + 1], nz = AN[k + 2], vn = nx * vx + ny * vy + nz * vz, d = clamp(-ka * vn * Math.abs(vn) * (1 + CLK892.flut * Math.sin(G.time * 11 - j * 0.9 + i * 0.55 + m.id)), -am, am); p[k] += nx * d; p[k + 1] += ny * d; p[k + 2] += nz * d; }
    }
    const wing = glide && back && M > yk && !cp, pinA = yk * n, pinB = yk * n + n - 1;   /* gliding: the back cloak's corners go to the wrists (clear of the right-hand staff shaft) */
    if (wing) {
      const stClear = hold89(m) === 'staff' ? 0.08 : 0, rx0 = m.P.body[0], ry0 = m.P.body[1], rz0 = m.P.body[2], fx0 = m.P.body[8], fy0 = m.P.body[9], fz0 = m.P.body[10];
      p[pinA * 3] = m.handR.x - rx0 * stClear - fx0 * stClear * 0.7; p[pinA * 3 + 1] = m.handR.y - ry0 * stClear - fy0 * stClear * 0.7; p[pinA * 3 + 2] = m.handR.z - rz0 * stClear - fz0 * stClear * 0.7;
      p[pinB * 3] = m.handL.x; p[pinB * 3 + 1] = m.handL.y; p[pinB * 3 + 2] = m.handL.z;
    }
    const pinned = cp ? idx => cp.mask[idx] === 1 : idx => (idx < nY && (!pk || pk[idx] === 1)) || (wing && (idx === pinA || idx === pinB));
    const sl893 = !!P.pc.arm;   /* (a great sleeve is a curtain on the arm: it gathers where the elbow bends and hangs from it, as cloth does — no…) */
    const solve = (a, b, rest, soft) => {
      const pa = pinned(a), pb = pinned(b); if (pa && pb) return;
      const ka = a * 3, kb = b * 3, dx = p[kb] - p[ka], dy = p[kb + 1] - p[ka + 1], dz = p[kb + 2] - p[ka + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6;
      if (soft && d < rest) return; const df = (d - rest) / d;
      const wa = pa ? 0 : pb ? 1 : 0.5, wb = pb ? 0 : pa ? 1 : 0.5;
      p[ka] += dx * df * wa; p[ka + 1] += dy * df * wa; p[ka + 2] += dz * df * wa; p[kb] -= dx * df * wb; p[kb + 1] -= dy * df * wb; p[kb + 2] -= dz * df * wb;
    };
    const fk = !S.band && !P.pc.arm && !cp ? FLD893.it(its) * (P.fk90 || 1) : 0, rb = P.rb90, kb = P.kb90;
    const lr = P.pc.tl90 && !cp, U97 = P.pc.tl90 && P.pc.tl90.role === 'scarf' ? under97(m, C, P, c, s, cl, sl, by) : null;   /* (a design's cloth never longer than its cut; a scarf over the cloaks) */
    const hold = !S.band && !P.pc.arm && !cp && !glide && !still ? hold9414(P) : null;   /* (each column kept round its own side of the body — a cloak no longer swings in front: below) */
    for (let it = 0; it < its; it++) {
      for (let j = 0; j < M; j++) for (let i = 0; i < n; i++) {
        const a = j * n + i;
        if (i < n - 1) solve(a, a + 1, P.rh[a], sl893 || !!cp);   /* (a piece pinned by hand is its flat cut: across, it only resists stretching — it gathers into folds) */
        if (j < M - 1) solve(a, a + n, P.rv[a]);
        if (i < n - 1 && j < M - 1 && !sl893) { solve(a, a + n + 1, P.rd[a * 2], !!cp); solve(a + 1, a + n, P.rd[a * 2 + 1], !!cp); }
        if (rb && j < M - 2) bend90(p, a, a + 2 * n, rb[a], kb, pinned);   /* (a design's stiffness: it bends less) */
      }
      if (lr) lra97(P);
      if (fk) fold893(m, P, nY, fk);   /* (the folds come back, a little each pass) */
      if (!cp) ftl98(P, pinned);   /* no column hangs longer than its cut (follow-the-leader, top down) */
      if (m.fall60) continue;   /* (a fallen mage's cloak just drapes) */
      for (let idx = i0; idx < N; idx++) {
        if (pinned(idx)) continue;
        const k = idx * 3, dx = p[k] - m.pos.x, dz = p[k + 2] - m.pos.z, dy = p[k + 1] - by, lz0 = s * dx + c * dz;
        let lx = c * dx - s * dz, ly = cl * dy + sl * lz0, lz = -sl * dy + cl * lz0;
        if (near && F.hang892 && ly >= ENV892.y0) { if (envOut892(F.hang892, lx, ly, lz, _e892)) { lx = _e892.x; ly = _e892.y; lz = _e892.z; } }   /* over the shoulders, on the robe as built, measured to the centimetre; past 30 m, the outline as before */
        else {
        const hi = Math.max(0, Math.min(15, Math.round(ly * 10))), R = F.R[hi] * (m.cl65on && hi < 9 ? 1.1 : 1), RZ = R * F.D[hi];   /* (round a moving skirt) */
        const ex = lx / R, ez = lz / RZ, r2 = ex * ex + ez * ez;
        if (r2 < 1) { const r = Math.sqrt(r2) || 1e-4; let nx = ex / r, nz = ez / r; if (behind && !glide && nz > -0.2) { nz = -0.6; const l = hyp(nx, nz); nx /= l; nz /= l; } lx = nx * R; lz = nz * RZ; }
        }
        if (behind && lz > -0.05 && ly > 0.2) lz = -0.05;
        if (hold && ly > 0.15) { const amax = hold[idx % n]; if (amax < Math.PI) { const r = Math.sqrt(lx * lx + lz * lz), th = Math.atan2(lx, -lz); if (r > 1e-4 && Math.abs(th) > amax) { const d = Math.min(Math.abs(th) - amax, HOLD9414.step), t2 = th > 0 ? th - d : th + d; lx = Math.sin(t2) * r; lz = -Math.cos(t2) * r; } } }   /* (; a cloak far round — after a glide — swings back over a few frames, it doesn't jump) */
        if (U97 && ly < U97.top) { const r = Math.sqrt(lx * lx + lz * lz), R = underAt97(U97, Math.atan2(lx, -lz), ly); if (R > 0 && r > 1e-4 && r < R + UND97.gap) { const f = (R + UND97.gap) / r; lx *= f; lz *= f; } }   /* (a scarf lies over a cloak, never under it) */
        if (!glide && ly > F.py + CLK892.top) ly = F.py + CLK892.top;   /* (never up over the head: thrown, it streams out at the shoulders — the camera behind you sees past it) */
        const wy = cl * ly - sl * lz, wz0 = sl * ly + cl * lz;
        p[k] = m.pos.x + c * lx + s * wz0; p[k + 1] = by + wy; p[k + 2] = m.pos.z - s * lx + c * wz0;
        if (arms) { armPush892(m, C, arms, p, o, k);   /* over the arms (on their outer side, carried with them as they move) */
          if (F.hang892) envAgain893(m, F, p, k, c, s, cl, sl, by); }   /* (and still on the robe — the arm's push at the shoulder had taken a point back under the robe's shoulder) */
        for (let c = 0; c < nc; c++) {   /* out of the legs and the staff (a leg swinging back went through a long cloak) */
          const o = c * 7, ax = CAPS855[o], ay = CAPS855[o + 1], az = CAPS855[o + 2], ux = CAPS855[o + 3] - ax, uy = CAPS855[o + 4] - ay, uz = CAPS855[o + 5] - az, rr = CAPS855[o + 6];
          const L2 = ux * ux + uy * uy + uz * uz || 1e-6, t = clamp(((p[k] - ax) * ux + (p[k + 1] - ay) * uy + (p[k + 2] - az) * uz) / L2, 0, 1);
          const qx = p[k] - ax - ux * t, qy = p[k + 1] - ay - uy * t, qz = p[k + 2] - az - uz * t, q = Math.sqrt(qx * qx + qy * qy + qz * qz);
          if (q < rr && q > 1e-5) { const f = rr / q; p[k] = ax + ux * t + qx * f; p[k + 1] = ay + uy * t + qy * f; p[k + 2] = az + uz * t + qz * f; }
        }
      }
    }
    if (!cp) for (let r = 0; r < 2; r++) { if (!wing) hold98(P, pinned); ftl98(P, pinned); }   /* (twice: across, then down — measured, t/cloth98.mjs: the Nomad's mantle fanned 2-3.7 x across at its hem with one…) */   /* (and once more after the last collision pass — what is drawn is never longer than its cut, nor fanned out much wider) */
    for (let idx = i0; idx < N; idx++) { const k = idx * 3, g = terrainH(p[k], p[k + 2]) + 0.04; if (p[k + 1] < g) p[k + 1] = g; }
  }
}

/* each point's normal (unit; either side) from its neighbours across and down: the air pushes square to it (closed: the columns go round — a skirt) */
let AN74 = new Float32Array(3 * 256);
function airN74(p, n, M, closed) {
  if (AN74.length < n * M * 3) AN74 = new Float32Array(n * M * 3);
  const A = AN74;
  for (let j = 0; j < M; j++) for (let i = 0; i < n; i++) {
    const k = (j * n + i) * 3, l = (j * n + (closed ? (i + n - 1) % n : Math.max(0, i - 1))) * 3, r = (j * n + (closed ? (i + 1) % n : Math.min(n - 1, i + 1))) * 3, u = (Math.max(0, j - 1) * n + i) * 3, d = (Math.min(M - 1, j + 1) * n + i) * 3;
    const ax = p[r] - p[l], ay = p[r + 1] - p[l + 1], az = p[r + 2] - p[l + 2], bx = p[d] - p[u], by = p[d + 1] - p[u + 1], bz = p[d + 2] - p[u + 2];
    const cx = ay * bz - az * by, cy = az * bx - ax * bz, cz = ax * by - ay * bx, L = Math.sqrt(cx * cx + cy * cy + cz * cz);
    if (L > 1e-9) { A[k] = cx / L; A[k + 1] = cy / L; A[k + 2] = cz / L; } else { A[k] = A[k + 1] = A[k + 2] = 0; }
  }
  return A;
}

/* follow-the-leader (Müller et al.) */
const FTL98 = { s: 1.02, h: 1.15 };
function ftl98(P, pinned) {
  const p = P.p, n = P.n, M = P.m, rv = P.rv, s = FTL98.s;
  for (let j = 1; j < M; j++) for (let i = 0; i < n; i++) {
    const b = j * n + i, a = b - n, L = rv[a] * s; if (!(L > 0) || pinned(b)) continue;
    const ka = a * 3, kb = b * 3, dx = p[kb] - p[ka], dy = p[kb + 1] - p[ka + 1], dz = p[kb + 2] - p[ka + 2], d2 = dx * dx + dy * dy + dz * dz;
    if (d2 <= L * L) continue;
    const f = L / Math.sqrt(d2), nx = p[ka] + dx * f, ny = p[ka + 1] + dy * f, nz = p[ka + 2] + dz * f, o = P.o;
    o[kb] += nx - p[kb]; o[kb + 1] += ny - p[kb + 1]; o[kb + 2] += nz - p[kb + 2];   /* (where it was moves with it: the clamp adds no speed) */
    p[kb] = nx; p[kb + 1] = ny; p[kb + 2] = nz;
  }
}

/* ... and across: two neighbours in a row never more than 15% further apart than their cut */
function hold98(P, pinned) {
  const p = P.p, n = P.n, M = P.m, rh = P.rh, s = FTL98.h;
  for (let j = 1; j < M; j++) for (let i = 0; i < n - 1; i++) {
    const a = j * n + i, b = a + 1, L = rh[a] * s; if (!(L > 0)) continue;
    const pa = pinned(a), pb = pinned(b); if (pa && pb) continue;
    const ka = a * 3, kb = b * 3, dx = p[kb] - p[ka], dy = p[kb + 1] - p[ka + 1], dz = p[kb + 2] - p[ka + 2], d2 = dx * dx + dy * dy + dz * dz;
    if (d2 <= L * L) continue;
    const d = Math.sqrt(d2), f = (d - L) / d, wa = pa ? 0 : pb ? 1 : 0.5, wb = pb ? 0 : pa ? 1 : 0.5, o = P.o;
    p[ka] += dx * f * wa; p[ka + 1] += dy * f * wa; p[ka + 2] += dz * f * wa; p[kb] -= dx * f * wb; p[kb + 1] -= dy * f * wb; p[kb + 2] -= dz * f * wb;
    o[ka] += dx * f * wa; o[ka + 1] += dy * f * wa; o[ka + 2] += dz * f * wa; o[kb] -= dx * f * wb; o[kb + 1] -= dy * f * wb; o[kb + 2] -= dz * f * wb;   /* (no speed added: as ftl98) */
  }
}

/* ---------- drawing ---------- */
/* the element's emblem: polygons in a unit square (each fanned from its own middle) */
const EMB74 = (() => {
  const circ = (r, n, cx, cy) => { const o = []; for (let i = 0; i < n; i++) { const a = i / n * TAU; o.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return o; };
  const bar = (a, w, l) => { const c = Math.cos(a), s = Math.sin(a), px = -s * w / 2, py = c * w / 2; return [[c * l + px, s * l + py], [-c * l + px, -s * l + py], [-c * l - px, -s * l - py], [c * l - px, s * l - py]]; };
  const moon = []; for (let i = 0; i < 8; i++) { const t0 = Math.PI * (0.55 + 0.9 * i / 8), t1 = Math.PI * (0.55 + 0.9 * (i + 1) / 8); moon.push([[0.9 * Math.cos(t0), 0.9 * Math.sin(t0)], [0.9 * Math.cos(t1), 0.9 * Math.sin(t1)], [0.3 + 0.62 * Math.cos(t1), 0.62 * Math.sin(t1)], [0.3 + 0.62 * Math.cos(t0), 0.62 * Math.sin(t0)]]); }
  const rays = []; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, d = 0.17; rays.push([[Math.cos(a - d) * 0.55, Math.sin(a - d) * 0.55], [Math.cos(a) * 1, Math.sin(a) * 1], [Math.cos(a + d) * 0.55, Math.sin(a + d) * 0.55]]); }
  return {
    fire: [[[0, 1], [0.32, 0.4], [0.5, -0.2], [0.32, -0.72], [0, -0.92], [-0.32, -0.72], [-0.5, -0.2], [-0.2, 0.15], [-0.12, 0.55]]],
    frost: [bar(Math.PI / 2, 0.16, 1), bar(Math.PI / 6, 0.16, 1), bar(-Math.PI / 6, 0.16, 1)],
    storm: [[[0.12, 1], [0.5, 1], [0.12, 0.05], [-0.28, 0.05]], [[-0.05, 0.2], [0.35, 0.2], [-0.25, -1], [-0.42, -1]]],
    nature: [[[0, 1], [0.42, 0.45], [0.5, -0.1], [0.22, -0.6], [0, -0.72], [-0.22, -0.6], [-0.5, -0.1], [-0.42, 0.45]], bar(-Math.PI / 2, 0.1, 0.95).map(([x, y]) => [x, y - 0.0])],
    shadow: moon,
    light: [circ(0.42, 12, 0, 0)].concat(rays),
    wind: [bar(0, 0.16, 0.85).map(([x, y]) => [x + 0.1, y + 0.5]), bar(0, 0.16, 0.65).map(([x, y]) => [x - 0.15, y]), bar(0, 0.16, 0.75).map(([x, y]) => [x + 0.05, y - 0.5])],
    water: [[[0, 1], [0.3, 0.3], [0.5, -0.25], [0.35, -0.7], [0, -0.9], [-0.35, -0.7], [-0.5, -0.25], [-0.3, 0.3]]],
    earth: [[[-1, -0.75], [-0.2, 0.8], [0.55, -0.75]], [[0, -0.75], [0.55, 0.25], [1, -0.75]]],
    arcane: [[[0, 1], [0.2, 0.2], [1, 0], [0.2, -0.2], [0, -1], [-0.2, -0.2], [-1, 0], [-0.2, 0.2]]]
  };
})();
/* the tier's flair: the emblem from tier III */
function flair74(D) {
  if (!D || D.tl90) return null;   /* (no element's emblem on a design's cloak: 2030) */
  const t = D.tier, P = D.pal;
  const ec = t >= 8 ? gold84(D) : t >= 5 ? mixc(P.metal, gold84(D), 0.4) : P.acc;
  return { t, el: D.el, emb: t >= 2 ? { s: 0.1 + 0.012 * t, colE: ec.concat(t >= 8 ? 0.55 : t >= 5 ? 0.12 + 0.03 * t : 0) } : null, rate: 0.25 + 0.35 * t };
}
const FX74 = { fire: [[1, 0.55, 0.15], -0.6, 0.7], frost: [[0.75, 0.9, 1], 0.4, 0.8], storm: [[0.7, 0.8, 1], 0, 0.25], nature: [[0.45, 0.85, 0.35], 0.5, 1.2], shadow: [[0.42, 0.25, 0.6], -0.4, 1.0],
  light: [[1, 0.95, 0.6], -0.3, 1.2], wind: [[0.8, 0.95, 0.9], 0, 0.6], water: [[0.4, 0.7, 1], 3, 0.6], earth: [[0.62, 0.5, 0.35], 1, 0.8], arcane: [[0.75, 0.55, 1], -0.35, 1.0] };
/* drawing writes no garbage */
const GOLD74F = GOLD74.concat(0.1);   /* (the fur collar's gold edge) */
const TV74 = new Float32Array(18), QP74 = new Float32Array(12), QN74 = new Float32Array(12), FR74 = new Float32Array(12), PT74 = new Float32Array(9), CC74 = [0, 0, 0, 0];
function triQ74(E, i0, i1, i2, s, col) {   /* a triangle of the current quad's corners, normals times s */
  const I = [i0, i1, i2];
  for (let v = 0; v < 3; v++) { const q = I[v] * 3; TV74[v * 3] = QP74[q]; TV74[v * 3 + 1] = QP74[q + 1]; TV74[v * 3 + 2] = QP74[q + 2]; TV74[9 + v * 3] = QN74[q] * s; TV74[10 + v * 3] = QN74[q + 1] * s; TV74[11 + v * 3] = QN74[q + 2] * s; }
  E.out(col);
}
/* the part of a cell (corners a b c d, as point offsets) from k0 to k1 of its height: outside, then the lining */
function quadSide74(E, P, N, a, b, c, d, k0, k1, col, lin, sgn) {
  for (let v = 0; v < 4; v++) {
    const x = v === 0 || v === 3 ? a : b, y = v === 0 || v === 3 ? d : c, kk = v < 2 ? k0 : k1;
    for (let i = 0; i < 3; i++) { QP74[v * 3 + i] = P[x + i] + (P[y + i] - P[x + i]) * kk; QN74[v * 3 + i] = (N[x + i] + (N[y + i] - N[x + i]) * kk) * sgn; }
  }
  if (sgn > 0) { triQ74(E, 0, 1, 2, 1, col); triQ74(E, 0, 2, 3, 1, col); if (E.lin) { triQ74(E, 0, 2, 1, -1, lin); triQ74(E, 0, 3, 2, -1, lin); } }
  else { triQ74(E, 0, 2, 1, 1, col); triQ74(E, 0, 3, 2, 1, col); if (E.lin) { triQ74(E, 0, 1, 2, -1, lin); triQ74(E, 0, 2, 3, -1, lin); } }
}
/* a frame on the main piece's cloth at column ci, row cj: FR74 = centre, right, up, out */
function cframe74(P, ci, cj) {
  const p = P.p, N = P.N, n = P.n, at = (i, j) => (j * n + i) * 3, k = at(ci, cj), kr = at(Math.min(n - 1, ci + 1), cj), kl = at(Math.max(0, ci - 1), cj), ku = at(ci, Math.max(0, cj - 1)), kd = at(ci, Math.min(P.m - 1, cj + 1));
  const set = (o, x, y, z) => { const l = hyp3(x, y, z) || 1; FR74[o] = x / l; FR74[o + 1] = y / l; FR74[o + 2] = z / l; };
  FR74[0] = p[k]; FR74[1] = p[k + 1]; FR74[2] = p[k + 2];
  set(3, p[kr] - p[kl], p[kr + 1] - p[kl + 1], p[kr + 2] - p[kl + 2]); set(6, p[ku] - p[kd], p[ku + 1] - p[kd + 1], p[ku + 2] - p[kd + 2]); set(9, N[k] * P.sgn, N[k + 1] * P.sgn, N[k + 2] * P.sgn);
}
function pt74(out, o, x, y, z) { for (let i = 0; i < 3; i++) out[o + i] = FR74[i] + FR74[3 + i] * x + FR74[6 + i] * y + FR74[9 + i] * z; }
/* a flat triangle facing the frame's out, from three points (array, offset) */
function face74(E, A, ia, B, ib, C, ic, col) {
  const ux = B[ib] - A[ia], uy = B[ib + 1] - A[ia + 1], uz = B[ib + 2] - A[ia + 2], vx = C[ic] - A[ia], vy = C[ic + 1] - A[ia + 1], vz = C[ic + 2] - A[ia + 2];
  const flip = (uy * vz - uz * vy) * FR74[9] + (uz * vx - ux * vz) * FR74[10] + (ux * vy - uy * vx) * FR74[11] < 0;
  const S = [A, ia, flip ? C : B, flip ? ic : ib, flip ? B : C, flip ? ib : ic];
  for (let v = 0; v < 3; v++) { const X = S[v * 2], o = S[v * 2 + 1]; TV74[v * 3] = X[o]; TV74[v * 3 + 1] = X[o + 1]; TV74[v * 3 + 2] = X[o + 2]; TV74[9 + v * 3] = FR74[9]; TV74[10 + v * 3] = FR74[10]; TV74[11 + v * 3] = FR74[11]; }
  E.out(col);
}
function capeGeom74(C, look0, fl, E, sideways) {
  if (!C.pcs || !C.pcs.length) return;
  const look = look0;
  for (const P of C.pcs) { const mi = ((P.m >> 1) * P.n + (P.n >> 1)) * 3, ax = C.ax; P.sgn = (P.N[mi] * (P.p[mi] - ax[0]) + P.N[mi + 2] * (P.p[mi + 2] - ax[2])) >= 0 ? 1 : -1; }   /* (which way is out: the middle point's normal against the way from the body's axis) */
  if (!capeSmooth893(C, look, E)) for (const P of C.pcs) {   /* (up close, drawn as smooth cloth) */
    const p = P.p, n = P.n, M = P.m, N = P.N, look = lookOf90(P, look0);   /* (a design's piece in its own cloth, lining and trim) */
    /* which way is out: the middle point's normal against the way from the body's axis */
    const mi = ((M >> 1) * n + (n >> 1)) * 3, ax = C.ax, sgn = (N[mi] * (p[mi] - ax[0]) + N[mi + 2] * (p[mi + 2] - ax[2])) >= 0 ? 1 : -1;
    P.sgn = sgn;
    for (let j = 0; j < M - 1; j++) {
      const sh = 1 - j * 0.045;
      for (let i = 0; i < n - 1; i++) {
        const cc = look.col(i, j, sh), a = (j * n + i) * 3, b = a + 3, c = a + n * 3 + 3, d = a + n * 3;
        if (j === M - 2 && look.hem) { quadSide74(E, p, N, a, b, c, d, 0, 0.82, cc, look.lin, sgn); quadSide74(E, p, N, a, b, c, d, 0.82, 1, look.hem, look.lin, sgn); }   /* a thin band at the hem */
        else if (j === 0 && look.fur) { quadSide74(E, p, N, a, b, c, d, 0, 0.8, cc, look.lin, sgn); quadSide74(E, p, N, a, b, c, d, 0.8, 1, GOLD74F, look.lin, sgn); }   /* the fur collar's gold edge */
        else quadSide74(E, p, N, a, b, c, d, 0, 1, cc, look.lin, sgn);
      }
    }
  }
  const main = C.pcs[0], S = C.Dm.S, ci = sideways ? 1 : S.sash ? Math.round(-main.pc.a0 / (main.pc.a1 - main.pc.a0) * (main.n - 1)) : (main.n - 1) >> 1;   /* (on a sheet over one shoulder, the middle of the back) */
  /* the hood, lying on the back below the collar */
  if (S.hood && !C.noHood) hoodOn893(C, main, ci, look, E);   /* (laid on the cloak's back, not square to the collar) */
  /* the emblem on the back */
  if (fl && fl.emb && main.m >= 5 && !main.pc.arm) {
    cframe74(main, ci, sideways ? 2 : Math.max(2, Math.round((main.m - 1) * (S.hood || C.noHood ? 0.62 : 0.42))));   /* (below the hood: the cloak's own, or the cape of the hood on the head, laid on the back: hoodFit893) */
    const s = fl.emb.s, col = fl.emb.colE;
    for (const poly of EMB74[fl.el] || []) {
      let mx = 0, my = 0; for (const q of poly) { mx += q[0]; my += q[1]; } mx /= poly.length; my /= poly.length;
      pt74(PT74, 0, mx * s, my * s, 0.014);
      for (let k = 0; k < poly.length; k++) { const A = poly[k], B = poly[(k + 1) % poly.length]; pt74(PT74, 3, A[0] * s, A[1] * s, 0.014); pt74(PT74, 6, B[0] * s, B[1] * s, 0.014); face74(E, PT74, 0, PT74, 3, PT74, 6, col); }
    }
  }
}
let capeArr = new Float32Array(30 * CAPEV74 + 4 * 150000), capeBuf = null;   /* (room for four smooth cloaks) */
const _ax74 = { x: 0, y: 0, z: 0 }, FL74 = { t: 0 };
/* a cloak's colours, lining, hem, clasp and flair, worked out once for each design and found cape (C.lk) */
function capeLookOf74(m, C) {
  const g = m.gear16 && m.gear16.cape, key = (m.col.capeD ? m.col.capeD.id : 'x') + '|' + m.col.cape + '|' + g;
  if (C.lk !== key) {
    const D = m.col.capeD ? fit59(m.col.capeD, m.col) : null, L = setLining84(D, capeLook74(D, m.col)), col = m.col.cape, S = dims74(m.col).S;
    const fur = !!(S.fur && D && D.tier >= 7), hemE = D ? Math.min(0.5, (L.hem && L.hem[3]) || 0) + 0.02 * D.tier : 0, base = D ? D.cloth : col;
    const SC = setCapeCol84(D);   /* (a set's cloak may have its own pattern) */
    const look = { col: SC ? (i, j, sh) => SC(D, base, i, j, sh, CC74, S) : (i, j, sh) => { if (j === 0 && fur) { CC74[0] = 0.95 * sh; CC74[1] = 0.92 * sh; CC74[2] = 0.85 * sh; } else { CC74[0] = base[0] * sh; CC74[1] = base[1] * sh; CC74[2] = base[2] * sh; } CC74[3] = 0; return CC74; },
      lin: L.lining.concat(0), hem: L.hem ? L.hem.slice(0, 3).concat(hemE) : null, fur };
    C.lk = key; C.lkv = { fl: flair74(D), look, clasp: g ? TIER16[g].col : L.clasp, ce: g ? 0.5 : 0.15 };
  }
  const T = m.col.capeD; if (T && T.tl90) { C.lkv.clasp = T.gold || GOLD74; C.lkv.ce = 0.12; }   /* (a design's cloak: clasped in its trim's metal, 2030) */
  return C.lkv;
}
const CLV74 = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], CLT74 = [0, 2, 4, 2, 1, 4, 1, 3, 4, 3, 0, 4, 2, 0, 5, 1, 2, 5, 3, 1, 5, 0, 3, 5];   /* (the clasp: an octahedron) */
const CE74 = { n: 0, lin: true, out(col) { const f = capeArr; let n = this.n; for (let v = 0; v < 3; v++) { f[n++] = TV74[v * 3]; f[n++] = TV74[v * 3 + 1]; f[n++] = TV74[v * 3 + 2]; f[n++] = TV74[9 + v * 3]; f[n++] = TV74[10 + v * 3]; f[n++] = TV74[11 + v * 3]; f[n++] = col[0]; f[n++] = col[1]; f[n++] = col[2]; f[n++] = col[3] || 0; f[n++] = 0; } this.n = n; } };
function drawCapes(list) {
  list = list.filter(m => m.gear16 && m.gear16.cape > 0 && !m.dummy);
  if (!capeBuf) capeBuf = gl.createBuffer();
  const f = capeArr, dt = clamp(G.time - FL74.t, 0, 0.1); FL74.t = G.time; CE74.n = 0;
  let sm = 0;
  for (const m of list) {
    const C = m.cape; if (!C.init || !C.pcs.length) continue;
    if (CE74.n + CAPEV74 > f.length) break;
    C.sm893 = sm < SM893.max && (m.isPlayer || m.dist < SM893.near) && CE74.n + smNeed893(C) + CAPEV74 <= f.length; if (C.sm893) sm++;   /* (the nearest drawn as smooth cloth, if the frame's buffer has room) */
    for (const P of C.pcs) { P.N = P.N || new Float32Array(P.p.length); normals65(P.p, P.n, P.m, false, P.N); }
    xf(m.P.body, 0, 1.1, 0, _ax74); C.ax = C.ax || [0, 0, 0]; C.ax[0] = _ax74.x; C.ax[1] = _ax74.y; C.ax[2] = _ax74.z; C.noHood = hood59(m.col);
    const V = capeLookOf74(m, C);
    capeGeom74(C, V.look, V.fl, CE74, C.Dm.k === 'half');
    if (C.Dm.S.band) CE74.n = band74(f, CE74.n, m, V.look);
    /* the clasp: a small stone at the throat */
    CE74.n = clasps892(f, CE74.n, m, C, V);   /* (the clasps at the collarbones and a chain between them) */
    if (V.fl && m.dist < 35) flairFx74(m, C, V.fl, dt);
  }
  const n = CE74.n;
  if (!n) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, capeBuf); gl.bufferData(gl.ARRAY_BUFFER, f.subarray(0, n), gl.DYNAMIC_DRAW);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 44, 12);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 44, 24); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 44, 40);
  gl.enable(gl.CULL_FACE); gl.drawArrays(gl.TRIANGLES, 0, n / 11); gl.disable(gl.CULL_FACE);   /* (each side shows once: the cloth outside, the lining inside) */
}
/* the scarf's folded band round the neck: two layers, the upper one turned over */
const BR74 = [[0.155, 1.3], [0.17, 1.36], [0.15, 1.42], [0.125, 1.45]], BS74 = 14, BP74 = new Float32Array(4 * 15 * 3);
function band74(f, n, m, look) {
  for (let j = 0; j < 4; j++) { const [r, y] = BR74[j]; for (let i = 0; i <= BS74; i++) { const a = i / BS74 * TAU, k = (j * 15 + i) * 3; xf(m.P.body, Math.sin(a) * r, y, Math.cos(a) * r * 0.9, _ax74); BP74[k] = _ax74.x; BP74[k + 1] = _ax74.y; BP74[k + 2] = _ax74.z; } }
  const c = m.cape.ax, lin = look.lin;
  for (let j = 0; j < 3; j++) for (let i = 0; i < BS74; i++) {
    const col = look.col(0, j === 1 ? 1 : 0, j === 1 ? 0.86 : 1), q0 = (j * 15 + i) * 3, Q = [q0, q0 + 3, q0 + 48, q0 + 45];
    let nx = BP74[q0] - c[0], nz = BP74[q0 + 2] - c[2]; const l = hyp(nx, nz) || 1; nx /= l; nz /= l;
    for (const k of [0, 1, 2, 0, 2, 3]) { const o = Q[k]; f[n++] = BP74[o]; f[n++] = BP74[o + 1]; f[n++] = BP74[o + 2]; f[n++] = nx; f[n++] = 0; f[n++] = nz; f[n++] = col[0]; f[n++] = col[1]; f[n++] = col[2]; f[n++] = 0; f[n++] = 0; }
    for (const k of [0, 2, 1, 0, 3, 2]) { const o = Q[k]; f[n++] = BP74[o]; f[n++] = BP74[o + 1]; f[n++] = BP74[o + 2]; f[n++] = -nx; f[n++] = 0; f[n++] = -nz; f[n++] = lin[0]; f[n++] = lin[1]; f[n++] = lin[2]; f[n++] = 0; f[n++] = 0; }
  }
  return n;
}
/* a little of the element about the cloth */
function flairFx74(m, C, fl, dt) {
  const X = FX74[fl.el]; if (!X || Math.random() > fl.rate * dt) return;
  const P = C.pcs[Math.floor(Math.random() * C.pcs.length)], i = Math.floor(Math.random() * P.n), j = Math.max(1, P.m - 1 - Math.floor(Math.random() * Math.max(1, P.m >> 1))), k = (j * P.n + i) * 3;
  const [col, fall, life] = X, wind = fl.el === 'wind', spark = fl.el === 'storm';
  part0(P.p[k], P.p[k + 1], P.p[k + 2], wind ? G.wind.x * 0.3 + rnd(-0.3, 0.3) : rnd(-0.25, 0.25) * (spark ? 3 : 1), fall < 0 ? rnd(0.3, 0.7) : rnd(-0.2, 0.1), wind ? G.wind.z * 0.3 + rnd(-0.3, 0.3) : rnd(-0.25, 0.25) * (spark ? 3 : 1),
    life, 0.035 + 0.003 * fl.t, 0.005, col[0], col[1], col[2], 0.55 + 0.03 * fl.t, fall, 1.2, fl.el === 'shadow');
}
/* the cloak alone, hanging as it would on a mage */
function cloakMesh56(d, col, who) {   /* (who — a doll with its meshes: the cloak laid on that body, as it is worn) */
  const b = new MB(() => 0.5), c = { capeD: d, cape: col }, Dm = dims74(c), F = capeFit59(who && who.mesh ? who : { col: {} }), C = { Dm, pcs: [], ax: [0, -0.3, 0] };
  if (!Dm.S.pcs || !Dm.S.pcs.length) return b;
  for (const pc of Dm.S.pcs) {
    const N = pc.n * pc.m, P = { pc, n: pc.n, m: pc.m, p: new Float32Array(N * 3), N: new Float32Array(N * 3) };
    const U = pc.arm ? (() => { const M = M4.create(), sx = pc.arm; M4.translate(M, sx * SHO74, 1.36, 0); M4.rotZ(M, sx * 0.16); M4.rotX(M, sx > 0 ? -0.1 : -0.3); return M; })() : null;   /* (a sleeve hanging from the arm: the doll's arm) */
    for (let j = 0; j < pc.m; j++) for (let i = 0; i < pc.n; i++) { const k = (j * pc.n + i) * 3; layout74(pc, Dm, F, i, j, _l74c); if (U) { xf(U, _l74c[0], _l74c[1], _l74c[2], _w74c); _l74c[0] = _w74c.x; _l74c[1] = _w74c.y; _l74c[2] = _w74c.z; } P.p[k] = _l74c[0]; P.p[k + 1] = _l74c[1] - 1.42; P.p[k + 2] = _l74c[2] + 0.2; }
    normals65(P.p, P.n, P.m, false, P.N); C.pcs.push(P);
  }
  C.ax = [0, -0.3, 0.2];
  const L = setLining84(d, capeLook74(d, { cape: col })), fur = !!(Dm.S.fur && d && d.tier >= 7);
  const SC = setCapeCol84(d), base = d ? d.cloth : col;   /* (a set's cloak pattern shows in the Wardrobe too) */
  const look = { col: SC ? (i, j, sh) => SC(d, base, i, j, sh, [0, 0, 0, 0], Dm.S).slice(0, 4) : (i, j, sh) => (j === 0 && fur ? [0.95 * sh, 0.92 * sh, 0.85 * sh, 0] : d ? capeCol56(d, i, j, sh) : [col[0] * sh, col[1] * sh, col[2] * sh, 0]), lin: L.lining.concat(0), hem: L.hem, fur };
  capeGeom74(C, look, flair74(d), { lin: false, out(cc) { const T = TV74; b.triW(T[0], T[1], T[2], T[3], T[4], T[5], T[6], T[7], T[8], cc.slice(0, 3), cc[3] || 0, 0, 0, 0); } }, Dm.k === 'half');   /* (one layer: this mesh shows both faces) */
  if (Dm.S.band) for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; b.push().t(Math.sin(a) * 0.16, -0.06, Math.cos(a) * 0.15 + 0.2).sphere(0.05, look.col(0, 0, 1), { lat: 3, lon: 5 }).pop(); }
  if (!Dm.S.sash && !Dm.S.pcs[0].arm) { const P0 = C.pcs[0], ends = [0, (P0.n - 1) * 3];   /* (the clasps where the game has them — at the collar's two corners when they meet in front) */
    if (Dm.k === 'half' || P0.p[ends[1] + 2] < 0.23) b.push().t(0, 0.02, 0.0).sphere(0.045, L.clasp, { e: 0.3, lat: 3, lon: 6 }).pop();
    else for (const k of ends) b.push().t(P0.p[k], P0.p[k + 1] - 0.012, P0.p[k + 2]).sphere(0.024, L.clasp, { e: 0.3, lat: 3, lon: 6 }).pop(); }
  return b;
}
//# sourceURL=game/4-mages/1010_v74_cloaks-of-five-kinds-an.js
