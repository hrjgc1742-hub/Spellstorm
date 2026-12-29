/* ===== 2000_v89_2_robe.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== A robe with sleeves sewn in, and the cloak over it all ===== */

/* ---------- the sleeve's top: sewn to the shoulder's socket ---------- */
const SLV892 = { y0: -0.15, top: 0.025, w: 0.72, flat: 0.3 };   /* (flat: the sleeve's dome, a low rounded cap over the shoulder) */
/* a sleeve vertex (arm coordinates, y down the arm from the joint) above y0 hangs between the arm (b) and its socket (sb) */
function sleeveW892(y, b, sb) { const t = clamp((y - SLV892.y0) / (SLV892.top - SLV892.y0), 0, 1); return enc855(b, sb, SLV892.w * t * t * (3 - 2 * t)); }
/* ---------- a wide sleeve's cuff hangs (v2.21): a weight on a spring under each forearm; the bell's mouth sags as the arm comes up and swings behind a quick move ---------- */
const CUFF21 = { y0: -0.42, y1: -0.57, in: [0.6, 0.75], at: -0.6, k: 375, c: 38, g: 15, max: 0.5 };   /* critically damped: zero rubber-band oscillation */
const CUFFB21 = [M4.create(), M4.create()];
function hangs21(c) { if (JNT24.on) return false; const K = KIND58[kind58(c || {})];   /* (v2.24: jointed — the cuff goes with the forearm) */ return !!K && K.sl === 'bell' && !setArmOf84(c); }   /* an outfit's own bell sleeve hangs; a fitted one, and a set's own sleeve, stay */
function cuffW21(x, y, z, fb, cb, Rs) {   /* an arm vertex below the elbow of a wide sleeve (Rs: its cuff's width, sleeve855): the cuff bone's share, or 0 */
  const C = CUFF21, a = clamp((C.y0 - y) / (C.y0 - C.y1), 0, 1), b = clamp((Math.hypot(x, z) / Rs - C.in[0]) / (C.in[1] - C.in[0]), 0, 1), w = a * a * (3 - 2 * a) * b * b * (3 - 2 * b);
  return w > 0 ? enc855(fb, cb, w) : 0;
}
function cuffs21(m) {   /* the two cuff bones this frame: each forearm moved by where its weight hangs, square to the arm */
  const P = m.P, C = CUFF21, sl = sleeve855(m.mesh && m.mesh.arm), mx = sl ? C.max * sl[2] : 0, S = m.cuf21 || (m.cuf21 = { t: NaN, s: new Float32Array(12), ok: false }), gap = !(Math.abs(G.time - S.t) < 0.25), once = S.t !== G.time, dt = clamp(m.mo60 ? m.mo60.dt : 1 / 60, 1e-3, 0.05); S.t = G.time;
  for (let q = 0; q < 2; q++) {
    const F = q ? (P.foreR || P.armR) : (P.foreL || P.armL), B = CUFFB21[q], s = S.s, o = q * 6;
    if (!F) { M4.ident(B); continue; }
    xf(F, 0, C.at, 0, _a892);
    if (!S.ok || gap || Math.hypot(_a892.x - s[o], _a892.y - s[o + 1], _a892.z - s[o + 2]) > 0.5) { s[o] = _a892.x; s[o + 1] = _a892.y - C.g / C.k; s[o + 2] = _a892.z; s[o + 3] = s[o + 4] = s[o + 5] = 0; }   /* (hung afresh, at rest under its weight: a blink, a respawn, a mage not drawn for a while) */
    else if (once) {
      s[o + 3] += (C.k * (_a892.x - s[o]) - C.c * s[o + 3]) * dt; s[o + 4] += (C.k * (_a892.y - s[o + 1]) - C.c * s[o + 4] - C.g) * dt; s[o + 5] += (C.k * (_a892.z - s[o + 2]) - C.c * s[o + 5]) * dt;
      s[o] += s[o + 3] * dt; s[o + 1] += s[o + 4] * dt; s[o + 2] += s[o + 5] * dt;
    }
    /* the hang in the forearm's own frame, its part along the arm left out */
    const dx = s[o] - _a892.x, dy = s[o + 1] - _a892.y, dz = s[o + 2] - _a892.z, kx = F[0] * F[0] + F[1] * F[1] + F[2] * F[2] || 1, kz = F[8] * F[8] + F[9] * F[9] + F[10] * F[10] || 1;
    let lx = (dx * F[0] + dy * F[1] + dz * F[2]) / kx, lz = (dx * F[8] + dy * F[9] + dz * F[10]) / kz; const l = Math.hypot(lx, lz); if (l > mx) { const k = mx / l; lx *= k; lz *= k; }
    M4.copy(B, F); M4.translate(B, lx, 0, lz);
  }
  S.ok = true;
}
/* the dome over the joint pressed down to a low cap (built once, on the arm's mesh builder, before it is built) */
function flatTop892(B) {
  const f = B.f, k0 = SLV892.flat;
  for (let k = 0; k < B.n; k += 11) {
    const y = f[k + 1]; if (!(y > 0)) continue;
    f[k + 1] = y * k0;
    const nx = f[k + 3], ny = f[k + 4] / k0, nz = f[k + 5], l = Math.hypot(nx, ny, nz) || 1; f[k + 3] = nx / l; f[k + 4] = ny / l; f[k + 5] = nz / l;
  }
  return B;
}
/* the sockets: the body's frame moved to each shoulder joint, not turned with the arm */
const SOCK892 = [M4.create(), M4.create()];
function sockets892(P) {
  const B = P.body; if (!B) return;
  M4.copy(SOCK892[0], B); M4.translate(SOCK892[0], SHO74, 1.36, 0);
  M4.copy(SOCK892[1], B); M4.translate(SOCK892[1], -SHO74, 1.36, 0);
}

/* ---------- the cloak over the arms (capeStep, asks these each step) ---------- */
const CLK892 = { carry: 0.55, jump: 0.3, kick: [0.85, 1.25, 1.9], kickRow: 1.3, lift: [15, 11], inner: -0.7, margin: 0.028, vmax: 11, top: 0.07, damp: 0.965, air: 0.35, airMax: 0.012, flut: 0.35 };   /* (v89.3 margin: 2.8 cm clear of the sleeve — 1.5 cm let the cloth's flat cells, 10 cm wide, cut into an arm) */   /* (lift: up, out — m/s² at the hem, at a full charge: gravity is 15) */   /* (v2.21 air: the cloth is pushed square to itself by the air it moves through, as (speed across it)² — a run streams a cloak back and ripples it; airMax: the most a step; flut: its ripple) */
const _a892 = { x: 0, y: 0, z: 0 }, _b892 = { x: 0, y: 0, z: 0 };
const SHL892 = { x0: 0.13, y0: 1.37, x1: 0.3, y1: 1.342, r: 0.04, down: 0.055 };   /* (the shoulder's top as the cloth meets it: body frame, metres) */
/* a sleeve's cross-section at four heights down the arm */
function sleeveFit892(A) {
  if (!A || !A.cpu) return null; if (A.sf892) return A.sf892;
  const f = A.cpu, ys = [-0.15, -ELB15, -0.48, -0.6], E = ys.map(() => [0, 0, 0, 0]);
  for (let k = 0; k < f.length; k += 11) { const y = f[k + 1]; for (let i = 0; i < 4; i++) if (Math.abs(y - ys[i]) < 0.06) { const e = E[i]; e[0] = Math.max(e[0], f[k]); e[1] = Math.max(e[1], -f[k]); e[2] = Math.max(e[2], f[k + 2]); e[3] = Math.max(e[3], -f[k + 2]); } }
  return (A.sf892 = E.map((e, i) => { const k = i === 3 ? 0.85 : 1; return [(e[0] - e[1]) / 2, (e[2] - e[3]) / 2, Math.max(0.05, Math.max(e[0] + e[1], e[2] + e[3]) / 2 * k)]; }));
}
function armCaps892(m, C, dt) {
  const P = m.P, X = C.ac892 || (C.ac892 = new Float32Array(48)), Q = C.ap892 || (C.ap892 = new Float32Array(48)), V = C.av892 || (C.av892 = new Float32Array(36));
  const SF = sleeveFit892(m.mesh && m.mesh.arm) || [[0, 0, 0.07], [0, 0, 0.07], [0, 0, 0.085], [0, 0, 0.07]], rS = SHL892.r;
  const mg = CLK892.margin, rU0 = Math.max(0.06, SF[0][2]) + mg, rU1 = Math.max(0.06, SF[1][2]) + mg, rF0 = Math.max(0.06, SF[1][2], SF[2][2]) + mg + 0.005, rF1 = Math.max(0.06, SF[2][2], SF[3][2]) + mg + 0.005, dn = Math.max(SHL892.down, rU0 - 0.005);
  for (let q = 0; q < 2; q++) {
    const U = q ? P.armR : P.armL, Fo = (q ? P.foreR : P.foreL) || U, o = q * 24, sx = q ? -1 : 1;
    xf(P.body, sx * SHL892.x0, SHL892.y0, 0, _a892); xf(P.body, sx * SHL892.x1, SHL892.y1, 0, _b892);
    X[o] = _a892.x; X[o + 1] = _a892.y; X[o + 2] = _a892.z; X[o + 3] = _b892.x; X[o + 4] = _b892.y; X[o + 5] = _b892.z; X[o + 6] = X[o + 7] = rS;   /* the shoulder */
    xf(U, SF[0][0], -dn, SF[0][1], _a892); xf(U, SF[1][0], -ELB15, SF[1][1], _b892);   /* (its round top no higher than the shoulder: no knob under the cloth) */
    X[o + 8] = _a892.x; X[o + 9] = _a892.y; X[o + 10] = _a892.z; X[o + 11] = _b892.x; X[o + 12] = _b892.y; X[o + 13] = _b892.z; X[o + 14] = rU0; X[o + 15] = rU1;    /* the upper arm */
    xf(Fo, SF[3][0], -0.6, SF[3][1], _a892);   /* (one arm mesh for both arms, unmirrored) */
    X[o + 16] = _b892.x; X[o + 17] = _b892.y; X[o + 18] = _b892.z; X[o + 19] = _a892.x; X[o + 20] = _a892.y; X[o + 21] = _a892.z; X[o + 22] = rF0; X[o + 23] = rF1;   /* the forearm, to the cuff */
  }
  /* each arm's box (its three shapes, as wide as they are): a cloth point outside both is not tested against them */
  const AB = C.ab892 || (C.ab892 = new Float32Array(12));
  for (let q = 0; q < 2; q++) { const o = q * 24, a = q * 6; AB[a] = AB[a + 1] = AB[a + 2] = 1e9; AB[a + 3] = AB[a + 4] = AB[a + 5] = -1e9;
    for (let c = 0; c < 3; c++) { const b = o + c * 8, r = Math.max(X[b + 6], X[b + 7]); for (let e = 0; e < 2; e++) for (let i = 0; i < 3; i++) { const v = X[b + e * 3 + i]; if (v - r < AB[a + i]) AB[a + i] = v - r; if (v + r > AB[a + 3 + i]) AB[a + 3 + i] = v + r; } } }
  /* how far each end swung since the last step, the body's own travel taken out (nothing after a jump: a blink, a new pose from nowhere) */
  const fresh = !C.apOk892; C.apOk892 = true;
  const B = C.pb892 || (C.pb892 = new Float32Array(3)), bx = P.body[12] - B[0], by = P.body[13] - B[1], bz = P.body[14] - B[2]; B[0] = P.body[12]; B[1] = P.body[13]; B[2] = P.body[14];   /* (v2.21: the run itself carried every point on an arm — the cloak hung straight at a sprint) */
  for (let c = 0; c < 6; c++) {
    const o = c * 8, v = c * 6;
    for (let e = 0; e < 2; e++) {
      const dx = X[o + e * 3] - Q[o + e * 3] - bx, dy = X[o + e * 3 + 1] - Q[o + e * 3 + 1] - by, dz = X[o + e * 3 + 2] - Q[o + e * 3 + 2] - bz, big = fresh || dx * dx + dy * dy + dz * dz > CLK892.jump * CLK892.jump;
      V[v + e * 3] = big ? 0 : dx; V[v + e * 3 + 1] = big ? 0 : dy; V[v + e * 3 + 2] = big ? 0 : dz;
    }
  }
  Q.set(X);
  return X;
}
function armPush892(m, C, X, p, o, k) {
  const V = C.av892, AB = C.ab892, cx = m.P.body[12], cz = m.P.body[14], wrap = !!(C.Dm && C.Dm.S.wrap), px0 = p[k], py0 = p[k + 1], pz0 = p[k + 2];
  for (let c = 0; c < 6; c++) {
    if (c === 0 || c === 3) { const a = c === 0 ? 0 : 6; if (px0 < AB[a] || py0 < AB[a + 1] || pz0 < AB[a + 2] || px0 > AB[a + 3] || py0 > AB[a + 4] || pz0 > AB[a + 5]) { c += 2; continue; } }   /* (nowhere near this arm) */
    const b = c * 8, ax = X[b], ay = X[b + 1], az = X[b + 2], ux = X[b + 3] - ax, uy = X[b + 4] - ay, uz = X[b + 5] - az, L2 = ux * ux + uy * uy + uz * uz;
    const t = L2 > 1e-8 ? clamp(((p[k] - ax) * ux + (p[k + 1] - ay) * uy + (p[k + 2] - az) * uz) / L2, 0, 1) : 0, r = X[b + 6] + (X[b + 7] - X[b + 6]) * t;   /* (as wide as the sleeve there) */
    const qx = ax + ux * t, qy = ay + uy * t, qz = az + uz * t, dx = p[k] - qx, dy = p[k + 1] - qy, dz = p[k + 2] - qz, d2 = dx * dx + dy * dy + dz * dz;
    if (d2 >= r * r) continue;
    /* the outer side here: from the body's middle out through this point of the arm, and up a little, square to the arm */
    let ox = qx - cx, oz = qz - cz; const ol = Math.hypot(ox, oz) || 1; ox /= ol; oz /= ol; let oy = 0.6;
    if (L2 > 1e-8) { const ul = Math.sqrt(L2), ex = ux / ul, ey = uy / ul, ez = uz / ul, dd = ox * ex + oy * ey + oz * ez; ox -= ex * dd; oy -= ey * dd; oz -= ez * dd; }
    const on = Math.hypot(ox, oy, oz); if (on < 1e-4) { ox = 0; oy = 1; oz = 0; } else { ox /= on; oy /= on; oz /= on; }
    const d = Math.sqrt(d2); let nx, ny, nz, jump = false;
    if (d < 1e-5 || (wrap && (dx * ox + dy * oy + dz * oz) / d < CLK892.inner)) { nx = ox; ny = oy; nz = oz; jump = true; } else { nx = dx / d; ny = dy / d; nz = dz / d; }   /* (a cloak worn over the arms, caught between an arm and the body: out round it; anything else, out the way it is — a…) */
    const px = p[k], py = p[k + 1], pz = p[k + 2];
    p[k] = qx + nx * r; p[k + 1] = qy + ny * r; p[k + 2] = qz + nz * r;
    if (jump) { o[k] += p[k] - px; o[k + 1] += p[k + 1] - py; o[k + 2] += p[k + 2] - pz; }   /* (taken round the arm, not thrown: no speed from the jump) */
    /* carried: the arm's movement here, in part, becomes the cloth's (Verlet: its last place moved back) */
    const v = c * 6, kk = CLK892.carry;
    o[k] -= (V[v] + (V[v + 3] - V[v]) * t) * kk; o[k + 1] -= (V[v + 1] + (V[v + 4] - V[v + 1]) * t) * kk; o[k + 2] -= (V[v + 2] + (V[v + 5] - V[v + 2]) * t) * kk;
  }
}
/* a spell cast (the caster's castT set afresh: 0.22 a left click, 0.4 a right click, 0.6 an ultimate) */
function capeKick892(m, C) {
  const ct = Number.isFinite(m.castT) ? m.castT : -9, was = C.ct892; C.ct892 = ct;
  if (was === undefined || !(ct > was + 0.04) || !(ct > 0.05)) return 0;
  return ct >= 0.55 ? CLK892.kick[2] : ct >= 0.3 ? CLK892.kick[1] : CLK892.kick[0];
}
/* the hem thrown back and out (kick, in m/s at the hem), or lifted by a charge (lift 0-1): more toward the hem */
function capeFling892(m, P, kick, lift, dt, yk) {
  const p = P.p, o = P.o, n = P.n, M = P.m, fx = Math.sin(m.yaw), fz = Math.cos(m.yaw), cx = m.P.body[12], cz = m.P.body[14];
  for (let j = yk || 1; j < M; j++) {
    const fr = Math.pow(j / (M - 1), CLK892.kickRow);
    for (let i = 0; i < n; i++) {
      const k = (j * n + i) * 3; let ox = p[k] - cx, oz = p[k + 2] - cz; const ol = Math.hypot(ox, oz) || 1; ox /= ol; oz /= ol;
      if (kick) { const s = kick * fr * dt; o[k] -= (ox * 0.6 - fx) * s; o[k + 1] -= 0.35 * s; o[k + 2] -= (oz * 0.6 - fz) * s; }
      if (lift > 0) { const a = lift * fr * dt * dt, up = a * CLK892.lift[0], out = a * CLK892.lift[1]; p[k] += ox * out; p[k + 1] += up; p[k + 2] += oz * out; }
    }
  }
}

/* ---------- where a cloak hangs from: the collar round the neck, then over the shoulders ---------- */
const NECK892 = { y: 1.432, drop: 0.064, rx: 0.152, rz: 0.142, top: 1.392, sy: 1.27, w0: 1.15, lift: 0.08 };   /* (the collar; the row over the shoulders' top; the row over their edge; the yoke's lowest; the most the collar rises…) */
const YOKE892 = 3;   /* rows laid on the shoulders and carried with them — the collar, the shoulders' corner, their widest — the rest hangs */
function layout892(pc, Dm, F, i, j, out) {
  const m1 = pc.m - 1, a = pc.a0 + (pc.a1 - pc.a0) * i / Math.max(1, pc.n - 1), sa = Math.sin(a), ca = Math.cos(a), N = NECK892, fr = (1 - ca) / 2, E = F.env892;
  if (j === 0) {   /* the collar: just above whatever lies round the neck */
    out[0] = sa * N.rx; out[2] = -ca * N.rz; out[1] = N.y - N.drop * fr;
    if (E && envPush892(E, out[0], out[1], out[2], _e892, ENV892.yoke, N.lift)) { out[0] = _e892.x; out[1] = _e892.y; out[2] = _e892.z; }   /* (up onto a stole or a capelet, or out round a standing collar's foot: whichever is nearer) */
    return out;
  }
  const R13 = F.R[13], Z13 = F.R[13] * F.D[13];
  if (E && j <= 2) {   /* the yoke, on the robe as built: its widest point below the collar, and the corner between (ENV892) */
    const C = layout892(pc, Dm, F, i, 0, _c892), W = envWide892(E, C, _d892);
    if (j === 2) { out[0] = W[0]; out[1] = W[1]; out[2] = W[2]; } else envCorner892(E, C, W, out);
    return F.hood892 ? envUnder892(F.hood892, E, out) : out;
  }
  if (j === 1) { out[0] = sa * Math.max(0.33, R13 * 1.03); out[1] = N.top - 0.035 * fr; out[2] = -ca * Math.max(Math.max(0.17, F.pz), Z13 * 1.03); return out; }   /* over the shoulders' top */
  let y2 = N.sy - 0.03 * fr, r2 = 0;
  if (E) { const W = envWide892(E, layout892(pc, Dm, F, i, 0, _c892), _d892); y2 = W[1]; r2 = Math.hypot(W[0], W[2]); }   /* (the cloth hangs from the yoke's lowest row, no narrower) */
  const v = (j - 2) / Math.max(1, m1 - 2), yh = F.py - Dm.l, y = y2 + (yh - y2) * v;
  const hi = clamp(Math.round(y * 10), 0, 15), R = F.R[hi] * 1.04, RZ = R * F.D[hi];
  let rx = Math.max(0.36 * (1 + v * Dm.fl), R, j === 2 ? R13 * 1.1 : 0), rz = Math.max(Math.max(0.17, F.pz) * (1 + v * Dm.fl), RZ, j === 2 ? Z13 * 1.1 : 0);   /* (row 2: over the shoulders' edge and the arms) */
  if (pc.back && Dm.S.pleat && i > 0 && i < pc.n - 1) { const f = 1 + (i % 2 ? 1 : -0.4) * Dm.S.pleat * v; rx *= f; rz *= f; }
  out[0] = sa * rx; out[1] = y; out[2] = -ca * rz;
  const d = Math.hypot(out[0], out[2]); if (d > 1e-4 && d < r2) { out[0] *= r2 / d; out[2] *= r2 / d; }
  return out;
}
const _c892 = [0, 0, 0], _d892 = [0, 0, 0];

/* ---------- the robe over the shoulders, measured finely (ENV892) ---------- */
const ENV892 = { k: 32, y0: 1.1, y1: 1.52, dy: 0.01, clear: 0.014, yoke: 0.02, up: 0.08, under: 0.012, hang: 0.12 };   /* (yoke: the rows laid on it, 2 cm clear — the cloth between two of its points sags toward it) */
const ENVN892 = Math.round((ENV892.y1 - ENV892.y0) / ENV892.dy) + 1;
function envSec892(x, z) { const K = ENV892.k; const s = Math.floor((Math.atan2(z, x) / TAU + 0.5) * K); return s >= K ? s - K : s < 0 ? s + K : s; }
/* how far out the robe reaches in sector s at row r */
function envAt892(E, r, s) { const K = ENV892.k, o = r * K; return Math.max(E[o + s], E[o + (s + 1) % K], E[o + (s + K - 1) % K]); }
const ENVC892 = new Map();   /* (env892's answers, by mesh: the last 48) */
function env892(cpu, oy) {
  const ck = meshKey893(cpu) + ':' + (oy || 0) + ':' + ENV892.k, had = ENVC892.get(ck); if (had) return had;   /* (each mesh measured once: 2010) */
  const E = ENV892, K = E.k, NR = ENVN892, R = new Float32Array(K * NR);
  const put = (x, z, r) => { const q = r * K + envSec892(x, z), d = Math.hypot(x, z); if (d > R[q]) R[q] = d; }, Y0 = E.y0 - (oy || 0);   /* (oy: a mesh on a bone that high above the body's, the head's) */
  for (let t = 0; t + 33 <= cpu.length; t += 33) {
    if (cpu[t + 10] === HDB893) continue;   /* (a hood's cape lies over the cloak: not the robe's) */
    const ya = cpu[t + 1], yb = cpu[t + 12], yc = cpu[t + 23], lo = Math.min(ya, yb, yc), hi = Math.max(ya, yb, yc);
    if (hi < Y0 - 0.005 || lo > Y0 + E.y1 - E.y0 + 0.005) continue;
    for (let v = 0; v < 3; v++) { const r = Math.round((cpu[t + v * 11 + 1] - Y0) / E.dy); if (r >= 0 && r < NR) put(cpu[t + v * 11], cpu[t + v * 11 + 2], r); }
    const r0 = Math.max(0, Math.ceil((lo - Y0) / E.dy)), r1 = Math.min(NR - 1, Math.floor((hi - Y0) / E.dy));
    for (let r = r0; r <= r1; r++) {   /* the triangle cut at this height: a segment, walked a centimetre at a time */
      const y = Y0 + r * E.dy; let n = 0, x0 = 0, z0 = 0, x1 = 0, z1 = 0;
      for (let e = 0; e < 3 && n < 2; e++) {
        const a = t + e * 11, b = t + ((e + 1) % 3) * 11, y1 = cpu[a + 1], y2 = cpu[b + 1];
        if ((y1 - y) * (y2 - y) > 0 || y1 === y2) continue;
        const f = (y - y1) / (y2 - y1), x = cpu[a] + (cpu[b] - cpu[a]) * f, z = cpu[a + 2] + (cpu[b + 2] - cpu[a + 2]) * f;
        if (n === 0) { x0 = x; z0 = z; } else { x1 = x; z1 = z; } n++;
      }
      if (n < 2) continue;
      const steps = 1 + Math.ceil(Math.hypot(x1 - x0, z1 - z0) / 0.01);
      for (let q = 0; q <= steps; q++) { const f = q / steps; put(x0 + (x1 - x0) * f, z0 + (z1 - z0) * f, r); }
    }
  }
  ENVC892.set(ck, R); if (ENVC892.size > 200) ENVC892.delete(ENVC892.keys().next().value);
  return R;
}
/* the point between the collar C and the row below D */
function envCorner892(E, C, D, out) {
  const th = Math.atan2(C[2], C[0]), cs = Math.cos(th), sn = Math.sin(th), s = envSec892(C[0], C[2]);
  const rc = Math.hypot(C[0], C[2]), rd = Math.max(rc + 0.02, D[0] * cs + D[2] * sn), yc = C[1], yd = D[1];
  let nx = yc - yd, ny = rd - rc; const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
  let best = -9, br = (rc + rd) / 2, by = (yc + yd) / 2;
  for (let r = 0; r < ENVN892; r++) { const y = ENV892.y0 + r * ENV892.dy; if (y > yc || y < yd) continue; const rr = envAt892(E, r, s), h = nx * rr + ny * y; if (rr > rc && h > best) { best = h; br = rr; by = y; } }
  const hm = nx * (rc + rd) / 2 + ny * (yc + yd) / 2;
  if (best + ENV892.yoke > hm) { br += nx * ENV892.yoke; by += ny * ENV892.yoke; } else { br = (rc + rd) / 2; by = (yc + yd) / 2; }
  out[0] = cs * br; out[1] = by; out[2] = sn * br; return out;
}
/* below the collar C, in its direction round the body */
function envWide892(E, C, out) {
  const th = Math.atan2(C[2], C[0]), s = envSec892(C[0], C[2]), rc = Math.hypot(C[0], C[2]);
  let br = 0, by = NECK892.w0;
  for (let r = 0; r < ENVN892; r++) { const y = ENV892.y0 + r * ENV892.dy; if (y < NECK892.w0 || y > C[1] - 0.02) continue; const rr = envAt892(E, r, s); if (rr > br + 1e-4) { br = rr; by = y; } }
  br = Math.max(br + ENV892.yoke, rc + 0.04);
  out[0] = Math.cos(th) * br; out[1] = by; out[2] = Math.sin(th) * br; return out;
}
/* a point of the yoke under a hood lying on the shoulders */
function envUnder892(H, E, p) {
  const r = Math.round((p[1] - ENV892.y0) / ENV892.dy); if (r < 0 || r >= ENVN892) return p;
  const K = ENV892.k, s = envSec892(p[0], p[2]), o = r * K, h = Math.min(H[o + s], H[o + (s + 1) % K], H[o + (s + K - 1) % K]), d = Math.hypot(p[0], p[2]), lim = h - ENV892.under;
  if (h > 0.1 && d > lim && lim >= envAt892(E, r, s) + ENV892.clear) { p[0] *= lim / d; p[2] *= lim / d; }
  return p;
}
/* the robe as the hanging cloth meets it */
function envHang892(E) {
  const K = ENV892.k, NR = ENVN892, D = new Float32Array(K * NR), n = Math.round(ENV892.hang / ENV892.dy);
  for (let r = 0; r < NR; r++) for (let s = 0; s < K; s++) { let v = 0; for (let q = r; q <= Math.min(NR - 1, r + n); q++) v = Math.max(v, envAt892(E, q, s)); D[r * K + s] = v; }
  return D;
}
/* a hanging cloth point (body frame) inside hang892: out to its side (never up), 1.4 cm clear; false if outside. */
const EY0892 = ENV892.y0, EIY892 = 1 / ENV892.dy, EK892 = ENV892.k, ECL892 = ENV892.clear, EIT892 = ENV892.k / TAU;
function envOut892(D, x, y, z, o) {
  const r = Math.round((y - EY0892) * EIY892); if (r < 0 || r >= ENVN892) return false;
  let s = Math.floor(Math.atan2(z, x) * EIT892 + EK892 * 0.5); if (s >= EK892) s -= EK892; else if (s < 0) s += EK892;
  const lim = D[r * EK892 + s] + ECL892, d2 = x * x + z * z; if (d2 >= lim * lim) return false;
  const d = Math.sqrt(d2); o.y = y; if (d > 1e-4) { const f = lim / d; o.x = x * f; o.z = z * f; } else { o.x = x; o.z = -lim; }
  return true;
}
/* a point (body frame) inside the robe */
const _e892 = { x: 0, y: 0, z: 0 };
function envPush892(E, x, y, z, o, clear, upMax) {
  const P = ENV892, r = Math.round((y - P.y0) / P.dy); if (r < 0 || r >= ENVN892) return false;
  const cl = clear || P.clear, um = upMax === undefined ? P.up : upMax, d = Math.hypot(x, z), s = envSec892(x, z), lim = envAt892(E, r, s) + cl; if (d >= lim) return false;
  let up = 9; for (let q = r + 1; q < ENVN892 && (q - r) * P.dy <= um; q++) if (envAt892(E, q, s) + cl <= d) { up = P.y0 + q * P.dy - y; break; }
  o.x = x; o.y = y; o.z = z;
  if (up < lim - d) o.y = y + up; else if (d > 1e-4) { const f = lim / d; o.x = x * f; o.z = z * f; } else o.z = -lim;
  return true;
}
/* the outline a cloak (and long hair) keeps out of */
let MESH892 = 0;

/* ---------- the clasps: at the collarbones, joined by a chain across the chest ---------- */
const CLA892 = { r: 0.024, stone: 0.012, chain: 0.0055, sag: 0.034, seg: 8 };
const _cq892 = { x: 0, y: 0, z: 0 };
function octa892(f, n, cx, cy, cz, rx, ry, rz, col, e) {
  for (const q of CLT74) { const D = CLV74[q]; f[n++] = cx + D[0] * rx; f[n++] = cy + D[1] * ry; f[n++] = cz + D[2] * rz; f[n++] = D[0]; f[n++] = D[1]; f[n++] = D[2]; f[n++] = col[0]; f[n++] = col[1]; f[n++] = col[2]; f[n++] = e; f[n++] = 0; }
  return n;
}
function clasps892(f, n, m, C, V) {
  const P0 = C.pcs[0], one = C.Dm.k === 'half', metal = gold84(m.col.capeD), ends = []; if (C.Dm.S.sash || P0.pc.arm) return n;   /* (a sheet over one shoulder, a sleeve, has no clasp) */
  const dc = P0.pc.tl90 ? P0.pc.tl90.clasp : null; if (dc === 'none' || P0.cp90) return n;   /* (a design's clasp: none, a brooch at each corner, or a chain between — pinned by hand, none) */
  const B = m.P.body, fx = B[8], fy = B[9], fz = B[10];   /* (the body's forward) */
  for (let sI = 0; sI < (one ? 1 : 2); sI++) {
    const k = sI ? (P0.n - 1) * 3 : 0, cx = P0.p[k], cy = P0.p[k + 1] - 0.012, cz = P0.p[k + 2];
    n = octa892(f, n, cx, cy, cz, CLA892.r, CLA892.r * 0.8, CLA892.r, metal, 0.12);
    n = octa892(f, n, cx + fx * 0.012, cy + fy * 0.012, cz + fz * 0.012, CLA892.stone, CLA892.stone, CLA892.stone, V.clasp, V.ce);
    ends.push([cx, cy, cz]);
  }
  if (ends.length === 2) {
    const [A, Bq] = ends; loc855(B, A[0], A[1], A[2], _cq892); const za = _cq892.z; loc855(B, Bq[0], Bq[1], Bq[2], _cq892); const zb = _cq892.z;
    const d = Math.hypot(Bq[0] - A[0], Bq[1] - A[1], Bq[2] - A[2]);
    if (za > 0.03 && zb > 0.03 && d < 0.42 && d > 0.05 && dc !== 'brooch') {   /* a chain: a thin four-sided tube on a hanging curve */
      const S = CLA892.seg, r = CLA892.chain, pts = [];
      const E = capeFit59(m).env892;
      for (let s = 0; s <= S; s++) { const t = s / S, sag = CLA892.sag * 4 * t * (1 - t), pt = [A[0] + (Bq[0] - A[0]) * t + fx * 0.006, A[1] + (Bq[1] - A[1]) * t - sag, A[2] + (Bq[2] - A[2]) * t + fz * 0.006];
        if (E && s > 0 && s < S) { loc855(B, pt[0], pt[1], pt[2], _cq892); const r = Math.round((_cq892.y - ENV892.y0) / ENV892.dy);   /* (lying on the robe's front, not sunk in it) */
          if (r >= 0 && r < ENVN892) { const d = Math.hypot(_cq892.x, _cq892.z), lim = E[r * ENV892.k + envSec892(_cq892.x, _cq892.z)] + 0.008; if (d > 1e-3 && d < lim) { xf(B, _cq892.x * lim / d, _cq892.y, _cq892.z * lim / d, _cq892); pt[0] = _cq892.x; pt[1] = _cq892.y; pt[2] = _cq892.z; } } }
        pts.push(pt); }
      for (let s = 0; s < S; s++) {
        const p = pts[s], q = pts[s + 1]; let tx = q[0] - p[0], ty = q[1] - p[1], tz = q[2] - p[2]; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
        let ux = ty * fz - tz * fy, uy = tz * fx - tx * fz, uz = tx * fy - ty * fx; const ul = Math.hypot(ux, uy, uz) || 1; ux /= ul; uy /= ul; uz /= ul;
        const vx = uy * tz - uz * ty, vy = uz * tx - ux * tz, vz = ux * ty - uy * tx;
        for (let side = 0; side < 4; side++) {
          const a0 = side * Math.PI / 2, a1 = a0 + Math.PI / 2, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
          const nx = ux * Math.cos(a0 + Math.PI / 4) + vx * Math.sin(a0 + Math.PI / 4), ny = uy * Math.cos(a0 + Math.PI / 4) + vy * Math.sin(a0 + Math.PI / 4), nz = uz * Math.cos(a0 + Math.PI / 4) + vz * Math.sin(a0 + Math.PI / 4);
          const P = [[p, c0, s0], [q, c0, s0], [q, c1, s1], [p, c1, s1]];
          for (const ix of [0, 1, 2, 0, 2, 3]) { const [o, cc, ss] = P[ix]; f[n++] = o[0] + (ux * cc + vx * ss) * r; f[n++] = o[1] + (uy * cc + vy * ss) * r; f[n++] = o[2] + (uz * cc + vz * ss) * r; f[n++] = nx; f[n++] = ny; f[n++] = nz; f[n++] = metal[0]; f[n++] = metal[1]; f[n++] = metal[2]; f[n++] = 0.12; f[n++] = 0; }
        }
      }
    }
  }
  return n;
}
//# sourceURL=game/4-mages/2000_v89_2_robe.js
