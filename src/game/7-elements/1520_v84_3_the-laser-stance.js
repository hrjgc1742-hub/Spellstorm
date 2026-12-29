/* ===== 1520_v84_3_the-laser-stance.js · 7 Elements ===== */ 'use strict';
/* ===== the laser's stance ===== */
const ST843 = {
  /* per way of holding (A.att) */
  hand: { tw: [-0.42, -0.34], cr: [0.09, 0.07], le: [0.03, 0.08], oL: 0.35, oR: -0.4 },   /* the staff */
  arm: { tw: [-0.26, 0.38], cr: [0.04, 0.06], le: [0, 0.07], oL: 0.3, oR: -0.35, pre: 0.9 },   /* the wand (it strikes at 90% of the charge, so it points at the foe when the beam leaves it) */
  floatR: { tw: [0, 0], cr: [0.04, 0.05], le: [0.02, 0.08], oL: 0.35, oR: -0.35 },     /* the orb, bare hands, a book */
  slide: 0.2   /* the staff is held 0.2 m lower on the shaft: more of it before you */
};
const ORB843 = 0.35;   /* how much the orb swells in the stance as it charges (a charm hold: 0.6) — your hands stay round it */
const IKI843 = [3, 4, 5, 6, 7, 8, 12, 13];   /* (the pose's arm entries: the left arm, the right arm, the elbows) */
const _va843 = new Array(NP15).fill(0), _ik843 = [0, 0, 0, 0], _sh843 = { x: 0, y: 0, z: 0 }, _d843 = { x: 0, y: 0, z: 1 };
/* the thrust as it fires (0 → 1 in 0.07 s, then easing off) and a hit's kick (1, easing off in about 0.2 s) */
function jab843(Z) { const t = G.time - Z.jab; return t < 0 || t > 0.7 ? 0 : t < 0.07 ? t / 0.07 : Math.exp(-(t - 0.07) * 7); }
function kick843(Z) { const t = G.time - Z.rec; return t < 0 || t > 0.4 ? 0 : Math.exp(-t * 14); }
/* where the stance points (the world): where the beam lands once it fires; before, the crosshair (you), a rival's foe */
function aimPt843(m) {
  const L = m.lz85;
  if (L && hyp3(L.x1 - L.x0, L.y1 - L.y0, L.z1 - L.z0) > 0.4) return [L.x1, L.y1, L.z1];
  if (m === G.player && !m.ai) return [AIM.x, AIM.y, AIM.z];   /* (the preview's too: demoFace17 aims it at the rival) */
  const C = m.ai && m.ai.chg, T = C && C.tg;
  if (T && T.state === 'alive') return [T.pos.x, T.pos.y + (T.isMon ? T.aimY || 1.15 : 1.15), T.pos.z];
  return [m.pos.x + Math.sin(m.yaw) * 30, m.pos.y + 1.3, m.pos.z + Math.cos(m.yaw) * 30];
}

/* ---------- animate15's step: the stance's weights, where it points, the body's targets ---------- */
function stance843(m, A, tgt, dt) {
  const K = ST843[A.att], on = !!K && stanceOn843(m); let Z = m.st843;
  if (!Z) { if (!on) return false; Z = m.st843 = { w: 0, f: 0, jab: -9, rec: -9, lz: false, p: null, ik: null, wdw: { x: 0, y: 0, z: 1 }, ow: null }; }
  Z.w += ((on ? 1 : 0) - Z.w) * (1 - Math.exp(-(on ? 7 : 9) * dt));
  if (!on && Z.w < 0.01) { m.st843 = null; return false; }
  const L = m.lz85, fire = !!L || (!!K && K.pre !== undefined && (m.chg || 0) >= K.pre && laser85(m));   /* (every charge takes the stance; only the laser strikes before you let go) */ if (L && !Z.lz) Z.jab = G.time; Z.lz = !!L;   /* (: a hit no longer kicks the weapon back; the thrust as it fires stays) */
  Z.f += ((fire ? 1 : 0) - Z.f) * (1 - Math.exp(-16 * dt));
  const P = aimPt843(m); if (!Z.p) Z.p = P; else { const k = 1 - Math.exp(-18 * dt); for (let i = 0; i < 3; i++) Z.p[i] += (P[i] - Z.p[i]) * k; }
  if (!K) return false;
  const f = Z.f, w = Z.w;
  tgt[1] += (lerp(K.tw[0], K.tw[1], f) - tgt[1]) * w;
  tgt[2] += (lerp(K.cr[0], K.cr[1], f) - tgt[2]) * w;
  tgt[0] += (lerp(K.le[0], K.le[1], f) + 0.05 * jab843(Z) - tgt[0]) * w;
  if (Z.ik) for (const i of IKI843) tgt[i] += angWrap(Z.ik[i] - tgt[i]) * w;   /* (the springs follow last frame's solve; pose15 puts the hands exactly) */
  return on && f > 0.04 && f < 0.96;   /* (the strike: the joints move fast) */
}

/* ---------- one arm, solved: the pose's angles (pitch, yaw, out, elbow) that put its hand at (tx, ty, tz) in the body's ---------- */
function armIK843(sx, tx, ty, tz, out, o) {
  const a = ELB15, b = 0.66 - ELB15, c = 0.02;
  let vx = tx - sx, vy = ty - 1.36, vz = tz; const d0 = hyp3(vx, vy, vz) || 1e-4, d = clamp(d0, 0.1, Math.hypot(a + b, c) * 0.998);
  const K = (d * d - a * a - b * b - c * c) / (2 * a), e = Math.max(0, Math.acos(clamp(K / Math.hypot(b, c), -1, 1)) - Math.atan2(c, b));
  const hy = -a - b * Math.cos(e) + c * Math.sin(e), hz = b * Math.sin(e) + c * Math.cos(e), hl = Math.hypot(hy, hz), k = hl / d0;
  vx *= k; vy *= k; vz *= k;
  const lim = Math.acos(clamp(Math.abs(vy) / hl, 0, 1)) * 0.999; if (Math.abs(out) > lim) out = Math.sign(out) * lim;   /* (a hand far above or below its shoulder: the elbow turns in as far as it must) */
  const co = Math.cos(out), so = Math.sin(out), uy = clamp(vy / co, -hl, hl), uz = Math.sqrt(Math.max(0, hl * hl - uy * uy)), xp = -uy * so, a0 = Math.atan2(vx, vz);
  const y1 = angWrap(a0 - Math.atan2(xp, uz)), y2 = angWrap(a0 - Math.atan2(xp, -uz)), bk = Math.abs(y2) < Math.abs(y1);   /* (the arm turned the least) */
  o[0] = angWrap(Math.atan2(bk ? -uz : uz, uy) - Math.atan2(hz, hy)); o[1] = bk ? y2 : y1; o[2] = out; o[3] = e;
  return o;
}

/* ---------- pose15's step: the grips (the body's frame), each arm solved onto its grip and blended by the stance's weight ---------- */
function arms843(m, A, v, B) {
  const Z = m.st843, K = ST843[A.att]; if (!K || !Z.p) return v;
  const T = G.time, id = m.id | 0, f = Z.f, e = f * f * (3 - 2 * f), j = jab843(Z), kk = kick843(Z), L = m.lz85;
  /* the aim from the right shoulder, its turn and tilt held to what the arms can follow, into the body's frame */
  const s = xf(B, -SHO74, 1.36, 0, _sh843), px = Z.p[0] - s.x, py = Z.p[1] - s.y, pz = Z.p[2] - s.z;
  const ya = m.yaw + clamp(angWrap(Math.atan2(px, pz) - m.yaw), -0.9, 0.9), pi = clamp(Math.atan2(py, hyp(px, pz)), -0.55, 0.9);
  const wx = Math.sin(ya) * Math.cos(pi), wy = Math.sin(pi), wz = Math.cos(ya) * Math.cos(pi);
  const d = _d843; d.x = B[0] * wx + B[1] * wy + B[2] * wz; d.y = B[4] * wx + B[5] * wy + B[6] * wz; d.z = B[8] * wx + B[9] * wy + B[10] * wz;
  /* the shake while it fires (a fixed wave): the wand's grows with each hit */
  const sh = f * (A.att === 'arm' ? 0.006 + 0.003 * Math.min(L ? L.n : 0, 6) : 0.003), qx = Math.sin(T * 43 + id) * sh, qy = Math.sin(T * 57 + 1.7 + id) * sh;
  let Lx, Ly, Lz, Rx, Ry, Rz, gx = d.x, gy = d.y, gz = d.z;
  if (A.att === 'hand') {   /* the staff, a spear: the rear hand at the hip, the front hand on the shaft */
    const c = clamp(m.chg || 0, 0, 1), base = -0.1 * c * (1 - f) + 0.05 * f - 0.05 * kk;
    const hx = -0.22 + d.x * base + qx, hy = 1.08 + d.y * base + qy, hz = 0.2 + d.z * base;   /* (10 cm further out: the front arm crossed the belly) */
    const sx = SHO74 - hx, sy = 1.36 - hy, sz = -hz, s0 = sx * d.x + sy * d.y + sz * d.z, hw = Math.sqrt(Math.max(0, 0.36 - (sx * sx + sy * sy + sz * sz - s0 * s0)));
    const sl = Math.max(0.22, clamp(0.46 - 0.2 * j, s0 - hw, s0 + hw));   /* (the front hand slides along the shaft as it thrusts, and stays in reach) */
    Lx = hx + d.x * sl; Ly = hy + d.y * sl; Lz = hz + d.z * sl; Rx = hx + d.x * 0.2 * j; Ry = hy + d.y * 0.2 * j; Rz = hz + d.z * 0.2 * j;
  } else if (A.att === 'arm') {   /* the wand: cocked by the ear, the free hand on the foe → the arm straight out, the free arm back */
    const c = clamp(m.chg || 0, 0, 1), r = 0.6 + 0.045 * j;
    let cx = 0.1, cy = 0.88, cz = -0.38 - 0.3 * c; const cl = hyp3(cx, cy, cz); cx /= cl; cy /= cl; cz /= cl;
    Rx = lerp(-0.25, -SHO74 + d.x * r, e) + qx; Ry = lerp(1.64 + 0.02 * c, 1.36 + d.y * r, e) + qy; Rz = lerp(-0.03 - 0.06 * c, d.z * r, e);
    Lx = lerp(SHO74 + d.x * 0.58, 0.5, e); Ly = lerp(1.32 + d.y * 0.58, 0.95, e); Lz = lerp(d.z * 0.58, -0.2, e);
    gx = lerp(cx, d.x, e) + qx * 4; gy = lerp(cy, d.y, e) + qy * 4; gz = lerp(cz, d.z, e); const gl = hyp3(gx, gy, gz) || 1; gx /= gl; gy /= gl; gz /= gl;
  } else {   /* the orb: before the chest between both hands (at its sides) → pushed out by both palms (behind it) */
    const r = 0.2 * (1 + ORB843 * clamp(m.chg || 0, 0, 1)) + 0.05, o = 0.4 + 0.16 * f + 0.07 * j - 0.04 * kk, hh = hyp(d.x, d.z) || 1, sx = d.z / hh, sz = -d.x / hh;
    let Ox = d.x * o + qx, Oy = 1.22 + d.y * o + qy, Oz = 0.04 + d.z * o; const sd = r * lerp(1, 0.72, e), bk = r * lerp(0.1, 0.72, e);   /* (r: the orb as it has swelled, and a palm's gap) */
    /* clear of your chest by its own level reach */
    { const F = body855(m.col), Rs = orbStance866(m, 1) + 0.01; for (let it = 0; it < 2; it++) { const dd = inBody855(F, Ox, Oy, Oz, Rs); if (!(dd > 0)) break; Oz += dd; } }
    Lx = Ox + sx * sd - d.x * bk; Ly = Oy - 0.03 - d.y * bk; Lz = Oz + sz * sd - d.z * bk; Rx = Ox - sx * sd - d.x * bk; Ry = Oy - 0.03 - d.y * bk; Rz = Oz - sz * sd - d.z * bk;
    xf(B, Ox, Oy, Oz, Z.ow || (Z.ow = { x: 0, y: 0, z: 0 }));
  }
  /* each arm onto its grip; blended in and out by the stance's weight */
  const ik = Z.ik || (Z.ik = new Array(NP15).fill(0)), va = _va843, w = Z.w;
  armIK843(SHO74, Lx, Ly, Lz, K.oL, _ik843); ik[3] = _ik843[0]; ik[4] = _ik843[1]; ik[5] = _ik843[2]; ik[12] = _ik843[3];
  armIK843(-SHO74, Rx, Ry, Rz, K.oR, _ik843); ik[6] = _ik843[0]; ik[7] = _ik843[1]; ik[8] = _ik843[2]; ik[13] = _ik843[3];
  for (let i = 0; i < NP15; i++) va[i] = v[i];
  for (const i of IKI843) va[i] = v[i] + angWrap(ik[i] - v[i]) * w;
  const W = Z.wdw; W.x = B[0] * gx + B[4] * gy + B[8] * gz; W.y = B[1] * gx + B[5] * gy + B[9] * gz; W.z = B[2] * gx + B[6] * gy + B[10] * gz;
  return va;
}
/* the wand from your hand along the beam, blended with how it sits along your forearm (S: pose15's matrix for it) */
function wand843(S, h, d, w) {
  const l = hyp3(S[4], S[5], S[6]) || 1; let x = S[4] / l, y = S[5] / l, z = S[6] / l;
  x += (d.x - x) * w; y += (d.y - y) * w; z += (d.z - z) * w; const n = hyp3(x, y, z) || 1; x /= n; y /= n; z /= n;
  const px = S[12] + (h.x - S[12]) * w, py = S[13] + (h.y - S[13]) * w, pz = S[14] + (h.z - S[14]) * w;
  M4.ident(S); M4.translate(S, px, py, pz); M4.rotY(S, Math.atan2(x, z)); M4.rotX(S, Math.acos(clamp(y, -1, 1))); M4.scale(S, WSC15, WSC15, WSC15);
}
//# sourceURL=game/7-elements/1520_v84_3_the-laser-stance.js
