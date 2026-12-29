/* ===== 1620_v85_5_body.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== The body as the clothes and the weapon see it ===== */
const SKP855 = 0.84;   /* the belt: where the skirt's halves hinge */
const BODY855 = new Map();
/* aSway-1 = b1 + 32·b2 + 1024·q: two bones and the second's weight q/64 (the shader: SKIN855) */
function enc855(b1, b2, w) { const q = Math.round(clamp(w, 0, 1) * 64); return q <= 0 ? -(b1 + 1) : q >= 64 ? -(b2 + 1) : -(b1 + 32 * b2 + 1024 * q + 1); }
function elbow855(y, b, fb) { const t = clamp((-ELB15 + 0.065 - y) / 0.13, 0, 1); return enc855(b, fb, t * t * (3 - 2 * t)); }
/* an outfit's outline (its kind of dress): the ellipse's half-widths across (rx) and front to back (rz) every 1 cm */
function body855(c) {
  const k = kind58(c || {}); let F = BODY855.get(k);
  if (F) return F;
  const P = prof58(c || {}), K = KIND58[k] || {}, n = 143, rx = new Float32Array(n), rz = new Float32Array(n);
  for (let i = 0; i < n; i++) { const y = i / 100; rx[i] = R58(P, y) * BODYK74; rz[i] = rx[i] * dep58(y); }
  F = { k, P, hem: P[0][1], open: K.open || 0, fold: K.fold || 0, rx, rz, sl: K.sl === 'bell' ? 0.108 : 0.066 };
  BODY855.set(k, F); return F;
}
/* a world point into the body's frame (B: the body's matrix, a rotation and a move) */
function loc855(B, x, y, z, o) { const dx = x - B[12], dy = y - B[13], dz = z - B[14]; o.x = B[0] * dx + B[1] * dy + B[2] * dz; o.y = B[4] * dx + B[5] * dy + B[6] * dz; o.z = B[8] * dx + B[9] * dy + B[10] * dz; return o; }
/* how deep a body-frame point */
function inBody855(F, x, y, z, r) {
  if (y < F.hem || y > 1.41) return -1;
  const i = Math.round(y * 100), rx = F.rx[i] + r, rz = F.rz[i] + r, e = Math.sqrt((x / rx) * (x / rx) + (z / rz) * (z / rz));
  if (F.open && y < 0.82 && Math.abs(angWrap(Math.atan2(z / rz, x / rx) - FRONT58)) < F.open) return -1;
  return (1 - e) * Math.min(rx, rz);
}

/* a world point into the frame of the outfit as posed */
const _M855 = new Float64Array(16);
function locSk855(m, x, y, z, o) {
  const P = m.P, sk = m.sk855; loc855(P.body, x, y, z, o);
  if (!sk || o.y >= SKP855 || !(sk[0] + sk[1] + sk[2] + sk[3] > 0)) return o;
  let a = Math.atan2(o.z, o.x); if (a < 0) a += TAU;
  const i0 = Math.floor(a / (Math.PI / 2)) % 4, i1 = (i0 + 1) % 4, t0 = clamp(a / (Math.PI / 2) - Math.floor(a / (Math.PI / 2)), 0, 1), w = Math.round(t0 * t0 * (3 - 2 * t0) * 64) / 64;
  const A = P[SKK855[i0]], C = P[SKK855[i1]], M = _M855; for (let i = 0; i < 16; i++) M[i] = A[i] * (1 - w) + C[i] * w;
  const a00 = M[0], a10 = M[1], a20 = M[2], a01 = M[4], a11 = M[5], a21 = M[6], a02 = M[8], a12 = M[9], a22 = M[10], dx = x - M[12], dy = y - M[13], dz = z - M[14];
  const det = a00 * (a11 * a22 - a12 * a21) - a01 * (a10 * a22 - a12 * a20) + a02 * (a10 * a21 - a11 * a20) || 1e-9;
  o.x = ((a11 * a22 - a12 * a21) * dx - (a01 * a22 - a02 * a21) * dy + (a01 * a12 - a02 * a11) * dz) / det;
  o.y = (-(a10 * a22 - a12 * a20) * dx + (a00 * a22 - a02 * a20) * dy - (a00 * a12 - a02 * a10) * dz) / det;
  o.z = ((a10 * a21 - a11 * a20) * dx - (a00 * a21 - a01 * a20) * dy + (a00 * a11 - a01 * a10) * dz) / det;
  return o;
}
/* ---------- the skirt: four panels round the belt, each pushed out only as far as a leg would come through it ---------- */
const SKA855 = [0, Math.PI / 2, Math.PI, Math.PI * 1.5], SKB855 = [13, 12, 15, 14], SKK855 = ['skirtL', 'skirtF', 'skirtR', 'skirtB'];
const SKB24 = [24, 23, 26, 25], SKK24 = ['skirtL2', 'skirtF2', 'skirtR2', 'skirtB2'], _l24 = [0, 0, 0, 0];   /* (each panel's section below the knee: JNT24) */
const SKS855 = { k: 250, c: 11, acc: 0.012, run: 0.003, fall: 0.02, turn: 0.02 };   /* the panels' swing: a spring (k, c), and how far out the hem is thrown (rad) a m/s² of the body's change of speed, a (m/s)² of a run (the back), a m/s of a fall, a rad/s of a turn */
function skirtW855(x, y, z) {
  if (y >= SKP855) return -1;
  let a = Math.atan2(z, x); if (a < 0) a += TAU;
  const i0 = Math.floor(a / (Math.PI / 2)) % 4, i1 = (i0 + 1) % 4, t = clamp(a / (Math.PI / 2) - Math.floor(a / (Math.PI / 2)), 0, 1);
  const Bk = JNT24.on && y < JNT24.knee ? SKB24 : SKB855;   /* (below the knee line, the panels' lower sections) */
  return enc855(Bk[i0], Bk[i1], t * t * (3 - 2 * t));
}
function skw855(a, i) {   /* a panel's weight at an angle round the body (as skirtW855 blends) */
  let d = Math.abs(angWrap(a - SKA855[i])) / (Math.PI / 2); if (d >= 1) return 0; d = 1 - d; return d * d * (3 - 2 * d);
}
/* the points of a leg that touch a skirt from inside (thigh 0 or shin 1, x, y, z in its frame, radius) */
const SKPT855 = [[0, 0, -0.22, 0.01, 0.07], [0, 0, -KNEE59, 0, 0.062], [1, 0, -0.18, 0.01, 0.056], [1, 0, -0.36, 0.0, 0.05], [1, 0, -0.41, 0.15, 0.042], [1, 0, -0.42, -0.06, 0.042]];
const _s855 = { x: 0, y: 0, z: 0 }, _t855 = { x: 0, y: 0, z: 0 }, _n855 = [0, 0, 0, 0];
function skirt855(m) {
  const P = m.P; if (!P || !P.skirtL) return;
  const B = P.body, need = _n855; need[0] = need[1] = need[2] = need[3] = 0;
  const low = _l24, kn = JNT24.knee, sk0 = m.sk855, Oc = JNT24.on && m.cape && m.cape.init ? m.cape.ol24 : null; low[0] = low[1] = low[2] = low[3] = 0;
  if (P.legL && P.shinL && m.col) {
    const F = body855(m.col), boot = (m.col.bootT || m.col.shoeD) ? 0.012 : 0;
    for (let side = 0; side < 2; side++) {
      const T = side ? P.legR : P.legL, S = side ? P.shinR : P.shinL;
      for (const q of SKPT855) {
        xf(q[0] ? S : T, q[1], q[2], q[3], _s855); loc855(B, _s855.x, _s855.y, _s855.z, _t855);
        const y = _t855.y; if (y > SKP855 + 0.04) continue;   /* (a knee driven up to the belt still lifts a short skirt's front) */
        let dx, dz, a, ga = 9;
        if (y >= F.hem + 0.02) {   /* the robe: an ellipse every cm */
          const i = Math.min(Math.round(y * 100), 84), r = q[4] + (q[0] ? boot : 0) + 0.015, rx = Math.max(0.05, F.rx[i] - r), rz = Math.max(0.05, F.rz[i] - r);
          const ex = _t855.x / rx, ez = _t855.z / rz, e = Math.sqrt(ex * ex + ez * ez); if (e <= 1) continue;
          a = Math.atan2(_t855.z, _t855.x);
          /* an open front: a leg through the gap touches nothing; one at the gap's edge pushes the edge aside, not forward */
          ga = F.open && y < 0.82 && _t855.z > 0 ? Math.abs(angWrap(Math.atan2(ez, ex) - FRONT58)) : 9; if (ga < F.open) continue;
          const k = 1 - 1 / e; dx = _t855.x * k; dz = ga < F.open + 0.4 ? 0 : _t855.z * k;
        } else if (Oc) {   /* below the robe's hem: a cloak's own outline as laid (v2.24) */
          a = Math.atan2(_t855.z, _t855.x); const Rc = olAt24(Oc, a, y), d = Math.hypot(_t855.x, _t855.z), r = q[4] + (q[0] ? boot : 0) + 0.02;
          if (!(Rc > 0) || d + r <= Rc) continue; const k = (d + r - Rc) / Math.max(d, 1e-3); dx = _t855.x * k; dz = _t855.z * k;
        } else continue;
        /* each panel takes its share: the part of the push toward it, over how much it moves the skirt there */
        const sh = [dx > 0 ? dx : 0, dz > 0 ? dz : 0, dx < 0 ? -dx : 0, dz < 0 ? -dz : 0];
        if (JNT24.on && y < kn) { for (let j = 0; j < 4; j++) if (sh[j] > 0) { const w = Math.max(ga < 9 ? 0.3 : 0.5, skw855(a, j)), h = (SKP855 - kn) * Math.sin(sk0 ? sk0[j] : 0), ang = Math.asin(clamp((sh[j] / w - h) / Math.max(0.05, kn - y), 0, 1)); if (ang > low[j]) low[j] = ang; } }   /* (below the knee: the lower section's own tilt, from where the upper one has its hinge) */
        else for (let j = 0; j < 4; j++) if (sh[j] > 0) { const lev = Math.max(0.05, SKP855 - y), w = Math.max(ga < 9 ? 0.3 : 0.5, skw855(a, j)), ang = Math.asin(Math.min(1, sh[j] / w / lev)); if (ang > need[j]) need[j] = ang; }
      }
    }
  }
  const sk = m.sk855 || (m.sk855 = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), Mo = m.mo60, dt = Mo ? clamp(Mo.dt, 1e-3, 0.05) : 0, once = sk.t !== G.time;   /* (4-7: each panel's swing, rad/s; 8-11: where its sway has it, without a leg; once: the sway moves once a frame however often the pose is fitted) */
  if (once) sk.t = G.time;
  for (let j = 0; j < 4; j++) {
    /* v2.21: a panel is cloth on a hinge, not a plate — it trails the run, swings out when you stop or turn, lifts as you fall, and falls back with a sway; a leg still pushes it at once */
    if (!Mo || !dt || m.fall60) { sk[j + 4] = sk[j + 8] = 0; }
    else if (once) {
      const ux = j === 0 ? 1 : j === 2 ? -1 : 0, uz = j === 1 ? 1 : j === 3 ? -1 : 0, S = SKS855;   /* (the panel's way out, in the body's frame: L +x, F +z, R -x, B -z) */
      const T = -S.acc * (Mo.al * ux + Mo.af * uz) + S.run * Mo.sp * Mo.sp * Math.max(0, -uz) + S.fall * Math.max(0, -(m.vel ? m.vel.y : 0)) + S.turn * Math.abs(Mo.yr);
      const a0 = Math.max(sk[j + 8], sk[j]);   /* (from where it was drawn: a leg's push throws it) */
      sk[j + 4] += (S.k * (T - a0) - S.c * sk[j + 4]) * dt; let a = a0 + sk[j + 4] * dt;
      if (a < 0) { a = 0; sk[j + 4] *= -0.3; }
      sk[j + 8] = a;
    }
    const M = P[SKK855[j]] || (P[SKK855[j]] = M4.create()), th = Math.min(j === 1 || j === 3 ? 0.75 : 0.6, Math.max(need[j], sk[j + 8])); sk[j] = th;   /* (further, a stiff panel stands out like a plate: a sprinter's knee may show at the top of its drive) */
    M4.copy(M, B); if (th) { M4.translate(M, 0, SKP855, 0); M4.rotY(M, SKA855[j] === 0 ? Math.PI / 2 : SKA855[j] === Math.PI ? -Math.PI / 2 : SKA855[j] === Math.PI / 2 ? 0 : Math.PI); M4.rotX(M, -th); M4.rotY(M, -(SKA855[j] === 0 ? Math.PI / 2 : SKA855[j] === Math.PI ? -Math.PI / 2 : SKA855[j] === Math.PI / 2 ? 0 : Math.PI)); M4.translate(M, 0, -SKP855, 0); }
  }
  if (JNT24.on) {   /* each panel's section below the knee: hinged on the robe's surface there; it keeps part of the upper section's tilt unless a shin pushes it further */
    const Fo = m.col ? body855(m.col) : null, ik = Math.round(JNT24.knee * 100), Oc2 = m.cape && m.cape.init ? m.cape.ol24 : null;
    for (let j = 0; j < 4; j++) {
      const Mu = P[SKK855[j]], M = P[SKK24[j]] || (P[SKK24[j]] = M4.create()), th = sk[j], tl = Math.min(JNT24.lowMax, Math.max(low[j], JNT24.soft * th)), rel = tl - th;
      M4.copy(M, Mu); if (Math.abs(rel) < 1e-4) continue;
      const Rk = Math.max(Fo ? (j === 0 || j === 2 ? Fo.rx[ik] : Fo.rz[ik]) : 0, Oc2 ? olAt24(Oc2, SKA855[j], JNT24.knee) : 0, 0.12), phi = j === 0 ? Math.PI / 2 : j === 2 ? -Math.PI / 2 : j === 1 ? 0 : Math.PI;
      M4.translate(M, 0, JNT24.knee, 0); M4.rotY(M, phi); M4.translate(M, 0, 0, Rk); M4.rotX(M, -rel); M4.translate(M, 0, 0, -Rk); M4.rotY(M, -phi); M4.translate(M, 0, -JNT24.knee, 0);
    }
  }
}
/* a cloak's outline as laid (outline24): its widest at height y toward angle a, between the panels' ways */
function olAt24(O, a, y) {
  const b = Math.round(y / 0.05); if (b < 0 || b >= 32) return 0;
  let t = a / (Math.PI / 2); t -= Math.floor(t / 4) * 4; const i0 = Math.floor(t) % 4, i1 = (i0 + 1) % 4, f = t - Math.floor(t), r0 = O[i0 * 32 + b], r1 = O[i1 * 32 + b];
  return r0 > 0 && r1 > 0 ? r0 + (r1 - r0) * f : f < 0.5 ? r0 : r1;
}

/* ---------- the fit pass: what the pose built, kept out of the body (pose15 calls these as it goes) ---------- */
const _a855 = { x: 0, y: 0, z: 0 }, _b855 = { x: 0, y: 0, z: 0 }, _ik855 = [0, 0, 0, 0], ARMPT855 = [[-ELB15, 0.072], [-0.48, 0.09], [-0.66, 0.06]];
function sleeve855(A) {   /* the arm mesh's own width at the elbow, the forearm and the cuff (a set's sleeve may hang 0.2 m wide) */
  if (!A || !A.cpu) return null; if (A.sl855) return A.sl855;
  const f = A.cpu, r = [0, 0, 0], ys = [-ELB15, -0.48, -0.6];
  for (let k = 0; k < f.length; k += 11) { const y = f[k + 1], d = Math.hypot(f[k], f[k + 2]); for (let i = 0; i < 3; i++) if (Math.abs(y - ys[i]) < 0.06 && d > r[i]) r[i] = d; }
  return (A.sl855 = [Math.max(0.05, r[0]), Math.max(0.05, r[1]), Math.max(0.04, r[2] * 0.85)]);
}
function outward855(F, q, o) {   /* the outline's outward normal (in the horizontal plane) at a body-frame point */
  const i = clamp(Math.round(q.y * 100), 0, 142), rx = F.rx[i] || 0.2, rz = F.rz[i] || 0.15; let nx = q.x / (rx * rx), nz = q.z / (rz * rz); const l = Math.hypot(nx, nz) || 1; o.x = nx / l; o.z = nz / l; return o;
}
function armsFit855(m, A, a) {
  const P = m.P, B = P.body; if (!m.col) return;
  if (m.st843 && m.st843.w > 0.05) {   /* (the stance's hands are on the weapon: they stay, the elbows turn out until the arms are clear) */
    const K = ST843[A.att]; if (!K) return;
    for (let side = 0; side < 2; side++) { const h = side ? m.handR : m.handL; loc855(B, h.x, h.y, h.z, _b855); swivel855(m, side, _b855.x, _b855.y, _b855.z, side ? K.oR : K.oL, 1, a); }
    return;
  }
  const F = body855(m.col), SL = sleeve855(m.mesh && m.mesh.arm) || [0.072, 0.09, 0.06];
  for (let side = 0; side < 2; side++) {
    const sx = side ? -SHO74 : SHO74, Fo = side ? P.foreR : P.foreL, h = side ? m.handR : m.handL, ip = side ? 6 : 3;
    let deep = 0;
    for (let j = 0; j < 3; j++) { xf(Fo, 0, ARMPT855[j][0], 0.01, _a855); locSk855(m, _a855.x, _a855.y, _a855.z, _b855); const d = inBody855(F, _b855.x, _b855.y, _b855.z, SL[j] + 0.008); if (d > deep) deep = d; }
    if (deep <= 0.004) continue;
    deep = Math.min(deep, 0.14);   /* (a sleeve wider than that hangs against the body: the arm is not flung out to clear it) */
    /* the hand pushed straight out of the outline by the depth, and the arm solved onto it */
    loc855(B, h.x, h.y, h.z, _b855); const n = outward855(F, _b855, _a855), tx = _b855.x + n.x * (deep + 0.012), ty = _b855.y, tz = _b855.z + n.z * (deep + 0.012);
    armIK843(sx, tx, ty, tz, a[ip + 2], _ik855);
    const U = side ? P.armR : P.armL;
    M4.copy(U, B); M4.translate(U, sx, 1.36, 0); M4.rotY(U, _ik855[1]); M4.rotZ(U, _ik855[2]); M4.rotX(U, _ik855[0]);
    fore15(Fo, U, _ik855[3]); xf(Fo, 0, -0.66, 0.02, h);
    (m.fix855 || (m.fix855 = { arm: 0, orb: 0, staff: 0 })).arm++;
  }
}
/* the held orb's reach round its middle */
function orbRh866(m) {
  const W = m.mesh && m.mesh.staff; if (!W || !W.cpu) return 0.2;
  if (W.rh866 === undefined) { let r = 0; for (let k = 0; k < W.cpu.length; k += 11) r = Math.max(r, Math.hypot(W.cpu[k], W.cpu[k + 2])); W.rh866 = r; }
  return W.rh866;
}
function orbStance866(m, w) { return orbRh866(m) * (1 + Math.min(1, m.chg || 0) * lerp(0.6, ORB843, w)); }
function orbFit855(m, O) {
  const P = m.P, B = P.body; if (!m.col || !O) return;
  const W = m.mesh && m.mesh.staff, F = body855(m.col);
  if (W && W.cpu && W.r855 === undefined) { let r = 0; for (let k = 0; k < W.cpu.length; k += 11) r = Math.max(r, Math.hypot(W.cpu[k], W.cpu[k + 1], W.cpu[k + 2])); W.r855 = r; }   /* (its own size: a ringed orb is 0.24 m round) */
  const R = (W && W.r855 ? W.r855 : 0.12) * (1 + 0.6 * Math.min(1, m.chg || 0));
  if (m.st843 && m.st843.w > 0.05) {   /* the stance holds it before the chest */
    const Rs = orbStance866(m, m.st843.w);
    for (let it = 0; it < 2; it++) { locSk855(m, O.x, O.y, O.z, _b855); const d = inBody855(F, _b855.x, _b855.y, _b855.z, Rs + 0.01); if (!(d > 0)) break; O.x += B[8] * d; O.y += B[9] * d; O.z += B[10] * d; (m.fix855 || (m.fix855 = { arm: 0, orb: 0, staff: 0 })).orb++; }
    return;
  }   /* (its own size, a ring included: running, a ringed orb floats a little wider of the palm rather than its ring cutting…) */
  locSk855(m, O.x, O.y, O.z, _b855);
  let d = inBody855(F, _b855.x, _b855.y, _b855.z, R + 0.01);
  if (d > 0) { const n = outward855(F, _b855, _a855), wx = B[0] * n.x + B[8] * n.z, wy = B[1] * n.x + B[9] * n.z, wz = B[2] * n.x + B[10] * n.z;
    O.x += wx * d; O.y += wy * d; O.z += wz * d; const vn = O.vx * wx + O.vy * wy + O.vz * wz; if (vn < 0) { O.vx -= vn * wx; O.vy -= vn * wy; O.vz -= vn * wz; } (m.fix855 || (m.fix855 = { arm: 0, orb: 0, staff: 0 })).orb++; }
  xf(P.head, 0, 0.168, 0, _a855); const dx = O.x - _a855.x, dy = O.y - _a855.y, dz = O.z - _a855.z, l = Math.hypot(dx, dy, dz) || 1e-4, rr = 0.175 + R;
  if (l < rr) { const k = (rr - l) / l; O.x += dx * k; O.y += dy * k; O.z += dz * k; }
}
/* a point at the body's very middle has no outward: out toward the hand that holds the staff */
function hand855(m, B) { const h = m.handR, dx = h.x - B[12], dz = h.z - B[14], x = B[0] * dx + B[2] * dz, z = B[8] * dx + B[10] * dz, l = Math.hypot(x, z) || 1; return { x: x / l, z: z / l }; }
/* the staff as it is drawn (staff coordinates) */
const STP855 = [-0.74, -0.6, -0.45, -0.3, -0.15, 0.15, 0.3, 0.45, 0.6, 0.75, 0.9, 1.05, 1.17];
function shape855(W) {
  if (!W || !W.cpu) return null; if (W.sh855) return W.sh855;
  const f = W.cpu, band = new Map(); let lo = 0;
  for (let k = 0; k < f.length; k += 11) { const x = f[k], y = f[k + 1], z = f[k + 2], r = Math.hypot(x, z), b = Math.round(y * 10); if (y < lo) lo = y; const q = band.get(b); if (!q || r > q[3]) band.set(b, [x, y, z, r]); }
  const pts = []; for (const q of band.values()) if (q[3] > 0.05) pts.push(q);
  return (W.sh855 = { pts, lo });
}
function staffFit855(m, S) {
  const P = m.P, B = P.body; if (!m.col) return;
  const F = body855(m.col), gx = S[12], gy = S[13], gz = S[14], planted = m.an855 && m.an855.plant > 0.5, gr = planted ? -1e9 : groundAt(gx, gz, gy), Sh = shape855(m.mesh && m.mesh.staff);
  xf(P.head, 0, 0.168, 0, _b855); const hx = _b855.x, hy = _b855.y, hz = _b855.z;
  for (let it = 0; it < 4; it++) {
    let best = 0, bx = 0, by = 0, bz = 0, nx = 0, ny = 0, nz = 0;
    for (const y of STP855) {
      xf(S, 0, y, 0, _a855); const px = _a855.x, py = _a855.y, pz = _a855.z;
      locSk855(m, px, py, pz, _b855);
      const d = inBody855(F, _b855.x, _b855.y, _b855.z, 0.04);
      if (d > best) { const n = Math.hypot(_b855.x, _b855.z) < 0.07 ? hand855(m, B) : outward855(F, _b855, { x: 0, z: 0 }); best = d; bx = px; by = py; bz = pz; nx = B[0] * n.x + B[8] * n.z; ny = B[1] * n.x + B[9] * n.z; nz = B[2] * n.x + B[10] * n.z; }
      const hd = 0.2 - Math.hypot(px - hx, py - hy, pz - hz); if (hd > best) { const l = Math.hypot(px - hx, py - hy, pz - hz) || 1; best = hd; bx = px; by = py; bz = pz; nx = (px - hx) / l; ny = (py - hy) / l; nz = (pz - hz) / l; }
      const g = gr + 0.03 - py; if (y < 0 && g > best) { best = g; bx = px; by = py; bz = pz; nx = 0; ny = 1; nz = 0; }
    }
    if (Sh) for (const q of Sh.pts) {   /* the head's own shape (and a foot's) */
      xf(S, q[0], q[1], q[2], _a855); const px = _a855.x, py = _a855.y, pz = _a855.z; locSk855(m, px, py, pz, _b855);
      const d = inBody855(F, _b855.x, _b855.y, _b855.z, 0.015);
      if (d > best) { const n = outward855(F, _b855, { x: 0, z: 0 }); best = d; bx = px; by = py; bz = pz; nx = B[0] * n.x + B[8] * n.z; ny = B[1] * n.x + B[9] * n.z; nz = B[2] * n.x + B[10] * n.z; }
      const l = Math.hypot(px - hx, py - hy, pz - hz) || 1, hd = 0.19 - l; if (hd > best) { best = hd; bx = px; by = py; bz = pz; nx = (px - hx) / l; ny = (py - hy) / l; nz = (pz - hz) / l; }
    }
    if (best <= 0.005) break;
    /* turn the staff about the hand: the deepest point moves out along its normal */
    const rx = bx - gx, ry = by - gy, rz = bz - gz, L = Math.hypot(rx, ry, rz); if (L < 0.08) break;
    let ax = ry * nz - rz * ny, ay = rz * nx - rx * nz, az = rx * ny - ry * nx; const al = Math.hypot(ax, ay, az); if (al < 1e-6) break;
    ax /= al; ay /= al; az /= al; const ang = Math.min(0.6, (best + 0.01) / L), c = Math.cos(ang), s = Math.sin(ang), t = 1 - c;
    const R = [t * ax * ax + c, t * ax * ay + s * az, t * ax * az - s * ay, t * ax * ay - s * az, t * ay * ay + c, t * ay * az + s * ax, t * ax * az + s * ay, t * ay * az - s * ax, t * az * az + c];
    for (let col = 0; col < 3; col++) { const x = S[col * 4], y = S[col * 4 + 1], z = S[col * 4 + 2]; S[col * 4] = R[0] * x + R[3] * y + R[6] * z; S[col * 4 + 1] = R[1] * x + R[4] * y + R[7] * z; S[col * 4 + 2] = R[2] * x + R[5] * y + R[8] * z; }
    (m.fix855 || (m.fix855 = { arm: 0, orb: 0, staff: 0 })).staff++;
  }
}
/* the limbs as capsules for the cloak (thigh, shin each side; the staff's shaft): [ax, ay, az, bx, by, bz, r] */
const CAPS855 = new Float32Array(7 * 5);
function caps855(m) {
  const P = m.P; let n = 0;
  const put = (M, y0, y1, r) => { xf(M, 0, y0, 0, _a855); xf(M, 0, y1, 0, _b855); const o = n * 7; CAPS855[o] = _a855.x; CAPS855[o + 1] = _a855.y; CAPS855[o + 2] = _a855.z; CAPS855[o + 3] = _b855.x; CAPS855[o + 4] = _b855.y; CAPS855[o + 5] = _b855.z; CAPS855[o + 6] = r; n++; };
  if (P.legL && P.shinL) { put(P.legL, -0.04, -KNEE59, 0.075); put(P.legR, -0.04, -KNEE59, 0.075); put(P.shinL, 0, -0.38, 0.065); put(P.shinR, 0, -0.38, 0.065); }
  if ((m.look66 || m.wpn) === 'staff' && !m.hideWpn15 && P.staff && P.staff[15] === 1 && P.staff[0] + P.staff[5] + P.staff[10] !== 0) put(P.staff, -0.74, 0.8, 0.05);
  return n;
}
//# sourceURL=game/4-mages/1620_v85_5_body.js
