/* ===== 0780_v60_movement-animation-and-physics.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Movement, animation and physics ===== */

const VR60 = mulberry32(6060);
const LEG60 = 0.45;                                        /* thigh, and shin to the sole: hip to ground 0.9 m */
const REACH60 = 0.896;                                     /* how far a planted foot may be from its hip (keeps standing shoes flat on the ground) */
const KB60 = { ground: 2.6, air: 1.1, fly: 1.2, turn: 0.9 };   /* steering while staggered (normally 14, 5.5, 4, 2.4) */

/* ---------- knockback ---------- */
/* add (vx, vy, vz) to q's velocity */
function knock60(q, vx, vy, vz, hold) {
  if (!q || !q.vel) return;
  const kk = knockK25(q); vx = (vx || 0) * kk; vz = (vz || 0) * kk; vy = (vy || 0) * kk;   /* (Stoneskin, Anchored boots: 0395) */
  q.vel.x += vx; q.vel.z += vz;
  if (vy > 0) { q.vel.y = Math.max(q.vel.y, vy); q.onGround = false; }
  if (q.isMon || q.state !== 'alive' || hold < 0) return;   /* (monsters steer themselves: e5) */
  const h = hyp(vx, vz), s = h + 0.45 * Math.max(0, vy);
  const T = Math.max(hold || 0, s < 1.2 ? 0 : Math.min(0.6, 0.14 + s * 0.032));
  if (T <= 0) return;
  q.kbT60 = Math.max(q.kbT60 || 0, T);
  const M = mo60(q); if (h > 0.3) { M.kx = vx / h; M.kz = vz / h; } M.kb = Math.max(M.kb, Math.min(1, s / 10));
}

/* ---------- slopes ---------- */
const SLP60 = { f: 1, grip: 1, sx: 0, sz: 0 };
function slope60(m, wx, wz) {
  const R = SLP60; R.f = 1; R.grip = 1; R.sx = 0; R.sz = 0;
  if (m.pos.y < -0.5) return R;                              /* the sea floor and the shallows are flat */
  const x = m.pos.x, z = m.pos.z, h = terrainH(x, z);
  if (m.groundY > h + 0.25) return R;                        /* a floor, a bridge, a roof, a rock */
  const gx = (terrainH(x + 0.6, z) - terrainH(x - 0.6, z)) / 1.2, gz = (terrainH(x, z + 0.6) - terrainH(x, z - 0.6)) / 1.2, g = hyp(gx, gz);
  if (g < 0.2) return R;
  const up = gx * wx + gz * wz;                              /* metres of rise per metre, the way you push */
  if (up > 0.25) R.f = Math.max(0.42, 1 - (up - 0.25) * 0.8);
  else if (up < -0.2) R.f = Math.min(1.16, 1 + (-up - 0.2) * 0.4);
  if (g > 1.19) {                                            /* past 50°: the feet slip; stop pushing up and you slide */
    R.grip = clamp(1.9 - g, 0.3, 1);
    if (up < 0.3) { const a = 9 * Math.min(1, (g - 1.19) * 2); R.sx = -gx / g * a; R.sz = -gz / g * a; }
  }
  return R;
}

/* ---------- bodies don't overlap: mages push apart, monsters stand firm ---------- */
const SEP60 = [];
function rad60(m) { return m.isMon ? (m.hitR || 1) * 0.8 : 0.34; }
function fixed60(m) { return m.isMon || m.rootT > 0; }
function separate60() {
  const L = SEP60; L.length = 0;
  for (const m of G.mages) if (m.state === 'alive' && (!m.isMon || m.hitR)) L.push(m);
  if (L.length < 2) return;
  L.sort((a, b) => a.pos.x - b.pos.x);
  let maxR = 0; for (const m of L) maxR = Math.max(maxR, rad60(m));
  for (let i = 0; i < L.length; i++) {
    const a = L[i], ra = rad60(a);
    for (let j = i + 1; j < L.length; j++) {
      const b = L[j], dx = b.pos.x - a.pos.x; if (dx > ra + maxR) break;
      if (a.isMon && b.isMon) continue;
      if ((a.isMon && a.owner === b) || (b.isMon && b.owner === a)) continue;   /* (your own summons let you through) */
      const R = ra + rad60(b), dz = b.pos.z - a.pos.z; if (dx >= R || dz >= R || dz <= -R) continue;
      if (Math.abs(b.pos.y - a.pos.y) > (a.isMon || b.isMon ? 3.5 : 1.7)) continue;
      const d2 = dx * dx + dz * dz; if (d2 >= R * R) continue;
      const fa = fixed60(a), fb = fixed60(b); if (fa && fb) continue;
      let d = Math.sqrt(d2), nx, nz;
      if (d < 1e-4) { const k = ((i * 7 + j * 3) % 8) * TAU / 8;   /* (by place in the list: monster ids are words) */ nx = Math.cos(k); nz = Math.sin(k); d = 0; } else { nx = dx / d; nz = dz / d; }
      const o = (R - d) * 0.5, wa = fa ? 0 : fb ? 1 : 0.5;  /* half the overlap a frame: soft, without jitter */
      if (wa > 0) { a.pos.x -= nx * o * wa; a.pos.z -= nz * o * wa; a.sep60 = true; }
      if (wa < 1) { b.pos.x += nx * o * (1 - wa); b.pos.z += nz * o * (1 - wa); b.sep60 = true; }
    }
  }
  for (const m of L) if (m.sep60) { m.sep60 = false; if (!m.isMon) collideMage(m); }   /* (never into a wall) */
}

/* ---------- the motion state of one mage ---------- */
function mo60(m) {
  return m.mo60 || (m.mo60 = {
    ph: 0, sp: 0, df: 1, dl: 0, st: 0, lf: 0, cad: 0, beta: 0.6, lean: 0, roll: 0, tw: 0, sq: 0, sqV: 0, fp: 0, fpV: 0, fr: 0, frV: 0,
    tw2: 0, tw2V: 0, ct: 0, ults: m.ults || 0, hy: 0, hp: 0, hr: 0, yawP: m.yaw || 0, yr: 0, pvx: 0, pvz: 0, af: 0, al: 0, bank: 0, hd: null, wet: 0, kx: 0, kz: 0, kb: 0, jl: 0, dt: 1 / 60, g: [0, 0], drop: 0,
    th: 0, ps: 0, bk: 0, cr: 0, gt: 1,
    ft: [[0.12, 0.02, 0], [-0.12, 0.02, 0]], air: [[0, 0, 0], [0, 0, 0]], legs: [[0, 0, 0.06], [0, 0, 0.06]], plant: [true, true], dead: null,
    lk: [[0, 0, 0, 0], [0, 0, 0, 0]],   /* a planted foot's spot on the ground: x, z, set, the body's yaw then */
    so: [[0, 0], [0, 0]], sw: [0, 0], dv: [0, 0]   /* a lifted foot's start offset; how far into its swing; how far a planted foot is from its spot */
  });
}
/* how much room an outfit leaves the legs: long robes take shorter, quicker steps (0 a gown … 1 a tunic) */
function room60(m) { const K = KIND58[kind58(m.col || {})]; return K ? clamp((K.leg - 0.3) / 0.3, 0, 1) : 1; }
/* a closed skirt to the ground */
const SK60 = Object.create(null), SKN60 = { reach: 9, knee: 9 };
function skirt60(m) {
  const k = kind58(m.col || {}); if (SK60[k]) return SK60[k];
  const K = KIND58[k], S = SKIRT58[k]; if (!K || K.open || !S || S[0][1] >= 0.05) return (SK60[k] = SKN60);
  const P = S.concat(TORSO58); let f = 9;   /* (a nearly straight leg, hip to foot; the knee bent 0.3 juts 7 cm) */
  for (let y = 0.02; y <= 0.62; y += 0.04) f = Math.min(f, (R58(P, y) * BODYK74 * dep58(y) - (y < 0.3 ? 0.072 : 0.085) * LIMBK74 - 0.067 * Math.max(0, 1 - Math.abs(y - 0.44) / 0.44)) / (1 - y / 0.88));
  return (SK60[k] = { reach: Math.max(0.16, f), knee: 0.3 });
}

/* ---------- each frame (animate15): the targets for the body, the head, the feet; the free arms' swing ---------- */
function motion60(m, dt, A, tgt, busy) {
  const M = mo60(m), t = G.time, id = m.id || 0, D = Math.max(dt, 1e-3), S89 = sty89(m); M.dt = dt;   /* (S89 — how this mage's element and set carry it) */
  const sy = Math.sin(m.yaw), cy = Math.cos(m.yaw), vx = m.vel.x, vz = m.vel.z, hs = hyp(vx, vz);
  const vf = vx * sy + vz * cy, vl = vx * cy - vz * sy;      /* forward and left, in the body's own frame */
  const k6 = 1 - Math.exp(-6 * dt), k8 = 1 - Math.exp(-8 * dt), k12 = 1 - Math.exp(-12 * dt);
  const ax = clamp((vx - M.pvx) / D, -60, 60), az = clamp((vz - M.pvz) / D, -60, 60); M.pvx = vx; M.pvz = vz;
  M.af += (ax * sy + az * cy - M.af) * k8; M.al += (ax * cy - az * sy - M.al) * k8;
  M.yr += (clamp(angWrap(m.yaw - M.yawP) / D, -14, 14) - M.yr) * k12; M.yawP = m.yaw;
  const drop = m.state === 'drop', glide = m.gliding || drop, ground = m.onGround && !glide && m.state === 'alive';
  M.wet += ((ground && m.pos.y < -0.55 ? 1 : 0) - M.wet) * k8;
  M.sp += ((ground ? hs : 0) - M.sp) * k12;
  const sp = M.sp, room = room60(m);
  if (!(m.kbT60 > 0)) M.kb *= Math.exp(-4 * dt);
  const stag = m.kbT60 > 0 ? Math.min(1, m.kbT60 * 3) * Math.max(0.35, M.kb) : 0;
  /* springs: the landing squash, the flinch */
  M.sqV += (-170 * M.sq - 18 * M.sqV) * dt; M.sq = clamp(M.sq + M.sqV * dt, -0.05, 0.16);
  M.fpV += (-160 * M.fp - 15 * M.fpV) * dt; M.fp = clamp(M.fp + M.fpV * dt, -0.4, 0.4);
  M.frV += (-160 * M.fr - 15 * M.frV) * dt; M.fr = clamp(M.fr + M.frV * dt, -0.4, 0.4);
  M.tw2V += (-150 * M.tw2 - 16 * M.tw2V) * dt; M.tw2 = clamp(M.tw2 + M.tw2V * dt, -0.35, 0.35);
  /* a cast throws the casting shoulder forward and rocks the body back; an ultimate, with the whole body */
  const ct = m.castT || 0;
  if ((m.ults || 0) > M.ults) { M.ults = m.ults; M.tw2V += 2.6; M.fpV -= 2.2; M.sqV += 1.2; }
  else if (ct > M.ct + 0.05 && ct >= 0.2) { const k = ct >= 0.35 ? 1 : 0.6; M.tw2V += 2.2 * k; M.fpV -= 1.1 * k; }
  M.ct = ct;
  let leanT = 0, rollT = 0, twT = 0, bob = 0;
  if (ground) {
    M.gt = Math.min(1, M.gt + dt);
    /* the way you travel (smoothed, so a sudden change of direction doesn't snap the legs) */
    if (hs > 0.3) { const kf = 1 - Math.exp(-10 * dt); M.df += (vf / hs - M.df) * kf; M.dl += (vl / hs - M.dl) * kf; }
    if (hyp(M.df, M.dl) > 0.3) M.th = Math.atan2(M.dl, M.df);   /* (from straight ahead; +: to the left) */
    /* the hips turn the legs toward where you run while the chest keeps facing your aim */
    const ath = Math.abs(M.th); if (M.bk) { if (ath < 1.75) M.bk = 0; } else if (ath > 2.0) M.bk = 1;
    const mv = clamp((sp - 0.35) / 1.2, 0, 1);
    const pm = (M.bk ? 0.7 : 1.05) * (0.45 + 0.55 * room);   /* (a long skirt leaves the legs less room to turn) */
    M.ps += (clamp(M.bk ? angWrap(M.th - Math.PI) : M.th, -pm, pm) * mv - M.ps) * (1 - Math.exp(-8 * dt));
    const tp = M.th - M.ps, dL = Math.sin(tp), dF = Math.cos(tp), back = Math.max(0, -dF);   /* the stride's way, in the hips' frame */
    const SK = skirt60(m);
    let cad = 0, st = 0, lift = 0.06, beta = 0.6;
    if (sp > 0.35) {
      beta = clamp(0.64 - 0.058 * sp, 0.2, 0.62);                              /* how much of a stride each foot is down: less, the faster you go */
      const SMAX = Math.min(0.4 - 0.1 * (1 - room), SK.reach - 0.02) * (1 - 0.2 * back);   /* the longest half-step the legs (and the outfit) allow */
      if (SK.reach < 9) beta = Math.max(0.12, Math.min(beta, 6.8 * SMAX / sp));   /* (in a narrow skirt: quick little steps, but never a blur) */
      cad = Math.max((1.15 + 0.15 * sp) * (1 + 0.24 * (1 - room)) * (1 - 0.15 * M.wet) * S89.cad, sp * beta / (2 * SMAX));   /* strides a second */
      st = sp * beta / cad / 2;                                                 /* half a step: exactly what the ground moves under a planted foot */
      const rk = 0.3 + 0.7 * room;   /* (a long skirt: low, shuffling steps that keep the knees inside it) */
      lift = (0.06 + 0.03 * sp) * rk * rk * (1 - 0.35 * back) + 0.14 * M.wet;
    } else if (!M.plant[0] || !M.plant[1] || M.dv[0] > 0.08 || M.dv[1] > 0.08 || Math.abs(angWrap(m.yaw - M.lk[0][3])) > 0.6 || Math.abs(angWrap(m.yaw - M.lk[1][3])) > 0.6) cad = 1.9;
    /* (standing: a foot left out of place — you stopped mid-stride, turned, or were bumped — steps back under you) */
    const settle = sp <= 0.35 && cad > 0;
    M.cad = cad; M.beta += (beta - M.beta) * k8;
    M.st += (st - M.st) * (1 - Math.exp(-(st > M.st ? 10 : 6) * dt));
    M.lf += (lift - M.lf) * (1 - Math.exp(-10 * dt));
    /* running, the knees stay bent: the hips ride low enough to reach both ends of the stride (reach60 does the rest) */
    M.cr += ((Math.sqrt(Math.max(0, REACH60 * REACH60 - M.st * M.st)) - REACH60) * (0.45 + 0.55 * clamp((sp - 2) / 4, 0, 1)) * (SK.reach < 9 ? 0 : 1) - M.cr) * k8;
    M.ph += TAU * cad * dt;
    const B = M.beta, cp = Math.cos(M.ps), sn = Math.sin(M.ps), cz = SK.reach < 9 ? 0 : 0.4 * Math.sin(M.lean), stand = clamp(1 - sp / 0.6, 0, 1), heel = 0.03 * Math.min(1, sp / 3);
    let wL = 0, wR = 0, uL = 0, uR = 0;
    for (let i = 0; i < 2; i++) {
      let f = (M.ph + i * Math.PI) % TAU; if (f < 0) f += TAU;
      const down = f < TAU * B, side = i ? -1 : 1, F = M.ft[i], L = M.lk[i], O = M.so[i];
      let u, h, e = 1;
      if (down) { const s = f / (TAU * B); u = 1 - 2 * s; h = heel * u * u * u * u; if (i) wR = Math.sin(Math.PI * s); else wL = Math.sin(Math.PI * s); M.sw[i] = 1; }   /* (heel strike, toe off: the sole lifts at the ends) */
      else { const s = (f - TAU * B) / (TAU * (1 - B)); e = s * s * (3 - 2 * s); u = -1 + 2 * e; h = heel + Math.sin(Math.PI * s) * M.lf; M.sw[i] = s; }
      if (i) uR = u; else uL = u;
      /* the step path's spot for this foot */
      const qx = side * (0.12 + 0.02 * room + S89.wide * room) + dL * M.st * u, qz = 0.02 + dF * M.st * u + side * 0.035 * stand;
      const px = qx * cp + qz * sn, pz = cz - qx * sn + qz * cp;
      if (down) {
        /* a planted foot stays where it landed and the body moves over it */
        if (!M.plant[i] || !L[2]) { L[0] = m.pos.x + px * cy + pz * sy; L[1] = m.pos.z - px * sy + pz * cy; L[2] = 1; L[3] = m.yaw; if (sp > 1.5 || settle) step60(m, i, sp); }
        const ox = L[0] - m.pos.x, oz = L[1] - m.pos.z; let lx = ox * cy - oz * sy, lz = ox * sy + oz * cy;
        const rr = hyp(lx, lz - cz);
        if (rr > 0.52) { const k = 0.52 / rr; lx *= k; lz = cz + (lz - cz) * k; L[0] = m.pos.x + lx * cy + lz * sy; L[1] = m.pos.z - lx * sy + lz * cy; }
        M.dv[i] = hyp(lx - px, lz - pz); F[0] = lx; F[1] = lz;
      } else {
        /* a lifted foot swings from where it left the ground to its next spot */
        if (M.plant[i] && L[2]) { const ox = L[0] - m.pos.x, oz = L[1] - m.pos.z; O[0] = ox * cy - oz * sy - px; O[1] = ox * sy + oz * cy - pz; }
        L[2] = 0; M.dv[i] = 0; F[0] = px + O[0] * (1 - e); F[1] = pz + O[1] * (1 - e);
      }
      F[2] = h; M.plant[i] = down;
      /* the ground under this foot (slopes, steps): the leg reaches it */
      if (m.dist < 45) M.g[i] = clamp(groundAt(m.pos.x + F[0] * cy + F[1] * sy, m.pos.z - F[0] * sy + F[1] * cy, m.pos.y + 0.6) - m.pos.y, -0.4, 0.4);
      else M.g[i] = 0;
    }
    const sw = Math.min(1, sp / 1.5);
    if (!busy) {   /* the arms swing against the legs */
      const Aa = clamp(0.1 + 0.075 * sp, 0, 0.78) * (1 - 0.4 * M.wet) * sw * S89.arm;
      const run = Math.min(1, sp / 6) * sw;   /* running, the elbows bend (a sprint carries the forearms high) and flex more as each arm comes forward */
      if (A.freeL) { tgt[3] += uL * Aa; tgt[12] = Math.max(tgt[12], 0.3 + 1.05 * run + 0.3 * Math.max(0, -uL) * sw); }
      tgt[6] += uR * Aa * (A.att === 'floatR' ? 0.8 : 0.25); tgt[13] = Math.max(tgt[13], 0.3 + (A.att === 'floatR' ? 1.05 : 0.6) * run + 0.3 * Math.max(0, -uR) * sw);
      if (M.wet > 0.3) { tgt[5] += 0.3 * M.wet; tgt[8] -= 0.3 * M.wet; }   /* (arms up out of the water) */
    }
    const Ab = SK.reach < 9 ? 0 : (0.012 + 0.003 * sp) * sw;   /* (the stride's own rise and fall comes from the legs' reach: reach60) */
    bob = Ab * S89.bob * (0.5 - Math.max(wL, wR)) - 0.03 * M.wet;
    leanT = (clamp(vf * 0.02, -0.1, 0.22) + clamp(M.af * 0.01, -0.12, 0.12) + (m.in && m.in.sprint && sp > 8 ? 0.05 : 0)) * (SK.reach < 9 ? 0.3 : 1) + 0.08 * M.wet;   /* (a long skirt runs upright) */
    rollT = clamp(-vl * 0.018, -0.13, 0.13) + clamp(-M.al * 0.008, -0.08, 0.08) + clamp(-M.yr * hs * 0.01, -0.18, 0.18) - (wL - wR) * 0.03 * S89.sway * (1 - 0.5 * Math.min(1, sp / 7));
    twT = busy ? 0 : uL * clamp(0.04 + 0.012 * sp, 0, 0.14) * sw;
    if (sp < 0.35) {   /* standing: graceful slow breathing, gentle hip weight-shift & relaxed elbow bend (alive, never stiff!) */
      const shK = S89.shift || 1, br = Math.sin(t * 1.55 + id), combat = (m.hurtT < 2.2 || t - (m.atk21 || -9) < 2.4) ? 1 : 0;
      const ws = Math.sin(t * 0.65 + id * 1.3), drift = Math.sin(t * 0.45 + id * 2.1);
      bob = 0.011 * br * S89.br - 0.008 * combat;
      leanT += 0.022 * br * S89.br + 0.035 * combat;
      rollT += 0.038 * S89.sway * shK * ws;
      twT += 0.048 * shK * drift;
      if (!busy) {
        tgt[5] += 0.055 + 0.032 * br + 0.03 * combat;
        tgt[8] -= 0.055 + 0.032 * br + 0.03 * combat;
        tgt[3] += 0.04 * drift;
        tgt[12] = Math.max(tgt[12], 0.34 + 0.08 * br);
        tgt[13] = Math.max(tgt[13], 0.28 + 0.05 * br);
      }
    }
  } else {
    M.st *= Math.exp(-6 * dt); M.lf = 0; M.plant[0] = M.plant[1] = false; M.g[0] = M.g[1] = 0; M.gt = 0; M.ps *= Math.exp(-6 * dt); M.cr *= Math.exp(-10 * dt);
    for (let i = 0; i < 2; i++) { M.lk[i][2] = 0; M.so[i][0] = M.so[i][1] = 0; M.sw[i] = 0; }
    const vy = m.vel.y, Lg = M.air;
    if (glide) {   /* arms spread, the body along the glide, banking into its turns, legs trailing */
      const head = Math.atan2(vx, vz), tr = hs > 1 && M.hd !== null ? angWrap(head - M.hd) / D : 0; M.hd = head;
      M.bank += (clamp(-tr * 0.5, -0.6, 0.6) - M.bank) * (1 - Math.exp(-4 * dt));
      leanT = drop ? (m.in && m.in.dive ? 1.25 : 0.85) : clamp(0.42 + hs * 0.025, 0.4, 0.82);
      rollT = M.bank; twT = busy ? 0 : clamp(angWrap(head - m.yaw), -0.5, 0.5) * Math.min(1, hs / 6);
      if (!busy) { tgt[5] = 1.32 + M.bank * 0.3; tgt[8] = -1.32 + M.bank * 0.3; tgt[3] = tgt[6] = 0.22; tgt[4] = tgt[7] = 0; tgt[12] = tgt[13] = 0.12 + 0.05 * Math.sin(t * 5 + id); }
      const fl = Math.sin(t * 8 + id) * 0.07, p = M.lean;
      Lg[0][0] = 0.1; Lg[0][1] = p + 0.12 + fl; Lg[0][2] = 0.42 + fl;
      Lg[1][0] = -0.1; Lg[1][1] = p + 0.12 - fl; Lg[1][2] = 0.42 - fl;
    } else if (m.flying) {   /* lifted by your magic: legs together, palms down */
      M.hd = null; leanT = 0.08; rollT = clamp(-vl * 0.02, -0.15, 0.15); bob = 0.04 * Math.sin(t * 3 + id);
      if (!busy) { tgt[5] += 0.4; tgt[8] -= 0.4; tgt[3] -= 0.25; tgt[6] -= 0.25; tgt[12] = tgt[13] = 0.45; }
      Lg[0][0] = 0.03; Lg[0][1] = -0.1; Lg[0][2] = 0.45; Lg[1][0] = -0.03; Lg[1][1] = -0.06; Lg[1][2] = 0.4;
    } else {       /* a jump: the leading knee tucks; a fall reaches for the ground */
      M.hd = null; const a = M.jl, b = 1 - a;
      if (vy > 1.5) {
        leanT = 0.06;
        Lg[a][0] = 0.04 * (a ? -1 : 1); Lg[a][1] = -0.95; Lg[a][2] = 1.55;
        Lg[b][0] = 0.04 * (b ? -1 : 1); Lg[b][1] = 0.3; Lg[b][2] = 0.55;
        if (!busy) { tgt[5] += 0.3; tgt[8] -= 0.3; tgt[3] -= 0.3; tgt[12] = 0.9; tgt[13] = 0.8; }
      } else if (vy > -9) {
        leanT = 0;
        for (let i = 0; i < 2; i++) { Lg[i][0] = 0.05 * (i ? -1 : 1); Lg[i][1] = -0.35; Lg[i][2] = 0.75; }
        if (!busy) { tgt[5] += 0.45; tgt[8] -= 0.45; tgt[12] = tgt[13] = 0.5; }
      } else {
        leanT = -0.06;
        for (let i = 0; i < 2; i++) { Lg[i][0] = 0.06 * (i ? -1 : 1); Lg[i][1] = -0.15; Lg[i][2] = 0.3; }
        if (!busy) { tgt[5] += 0.8; tgt[8] -= 0.8; tgt[3] -= 0.2; tgt[6] -= 0.2; tgt[12] = tgt[13] = 0.25; }
      }
      rollT = clamp(-vl * 0.015, -0.12, 0.12);
    }
  }
  if (stag > 0.05) {   /* staggered: thrown the way the push went, arms out for balance */
    const kf = M.kx * sy + M.kz * cy, kl = M.kx * cy - M.kz * sy;
    leanT += kf * 0.22 * stag; rollT -= kl * 0.2 * stag;
    if (!busy) { tgt[5] += 0.55 * stag; tgt[8] -= 0.55 * stag; tgt[3] -= 0.35 * stag; tgt[6] -= 0.35 * stag; tgt[12] += 0.4 * stag; tgt[13] += 0.4 * stag; }
  }
  /* charge anticipation coil (steady, no jitter); grapple pull brace */
  if (m.chg > 0.2) {
    const ck = clamp((m.chg - 0.2) / 0.8, 0, 1); leanT -= 0.08 * ck;
    if (ck > 0.6 && m.dist < 70 && FXR18() < dt * 12) { const tc = spCol(m.load && m.load[m.chgSlot || 'basic']) || [1, 0.9, 0.6]; part(m.tip.x, m.tip.y, m.tip.z, fr18(-0.8, 0.8), fr18(0.2, 1.2), fr18(-0.8, 0.8), 0.25, 0.12, 0.02, tc[0], tc[1], tc[2], 0.9, 0, 0.2, true); }
  }
  if (m.rope25) { leanT = 0.55; if (!busy) { tgt[3] = -2.25; tgt[12] = 0.35; tgt[6] = -0.3; } }
  if (ground && sp < 0.35 && !busy && typeof WX48 !== 'undefined' && WX48.k === 'snow') {
    tgt[5] -= 0.03; tgt[8] += 0.03;   /* calm braced shoulders in snow without shaking */
  }
  M.lean += (leanT - M.lean) * (glide ? 1 - Math.exp(-3.5 * dt) : k6);
  M.roll += (rollT - M.roll) * k6;
  M.tw += (twT - M.tw) * k12;
  m.tw60 = M.tw + M.tw2;
  m.bob = bob; m.walkPh = M.ph;
  /* the head: where you aim (a rival: its target); menu hero glance; otherwise a natural look around + personality tilt */
  let hyT = 0, hpT = 0, hrT = 0;
  if (m.isPlayer && G.state === 'play') { hyT = clamp(angWrap(cam.yaw - m.yaw), -1.05, 1.05); hpT = clamp(-cam.pitch * 0.5, -0.4, 0.5); }
  else if (m.isPlayer && G.state === 'menu') {
    const toCam = angWrap(Math.atan2(cam.x - m.pos.x, cam.z - m.pos.z) - m.yaw);
    hyT = clamp(toCam * 0.65, -0.55, 0.55) + 0.14 * Math.sin(t * 0.45);
    hpT = 0.04 * Math.sin(t * 0.62 + 0.8);
    hrT = (S89.tilt || 0.03) * Math.sin(t * 0.52 + 0.4);
  }
  else if (m.ai && m.ai.target && m.ai.target.state === 'alive' && m.ai.target.pos) {
    const q = m.ai.target, dx = q.pos.x - m.pos.x, dz = q.pos.z - m.pos.z, d = hyp(dx, dz);
    if (d < 45) { hyT = clamp(angWrap(Math.atan2(dx, dz) - m.yaw), -1.1, 1.1); hpT = clamp(-Math.atan2(q.pos.y - m.pos.y, d) * 0.6, -0.4, 0.4); hrT = (S89.tilt || 0) * 0.6; }
  } else if (ground && sp < 0.35) { hyT = 0.5 * Math.sin(t * 0.31 + id * 2.1) * Math.sin(t * 0.17 + id * 0.7); hpT = 0.06 * Math.sin(t * 0.43 + id); hrT = (S89.tilt || 0.025) * Math.sin(t * 0.38 + id * 1.4); }
  if (glide) hpT = -0.45 * Math.min(1, M.lean);
  if (busy) { hyT *= 0.25; hrT *= 0.3; }
  const kh = 1 - Math.exp(-7 * dt);
  M.hy += (hyT + M.fr * 0.6 - M.hy) * kh; M.hp += (hpT + M.fp * 0.6 - M.hp) * kh; M.hr += (hrT + clamp(-M.yr * 0.015, -0.1, 0.1) - M.hr) * kh;
  styMotion89(m, dt, A, tgt, busy);   /* (each element's stance and flourish: 1930) */
}

/* ---------- the hips and legs (pose15): the hips sit low enough for each planted foot to reach the ground, then two-bone IK ---------- */
const _hm60 = M4.create(), _hip60 = [{ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }];
function hips60(M, tw, lean, roll) {   /* the hip joints in the root's frame; they turn a little with the legs (M.ps: the skirt doesn't) */
  M4.ident(_hm60); M4.rotY(_hm60, tw); M4.rotX(_hm60, lean); if (roll) M4.rotZ(_hm60, roll);
  const a = 0.35 * M.ps - tw, c = HIP74 * Math.cos(a), s = HIP74 * Math.sin(a);
  xf(_hm60, c, 0.9, -s, _hip60[0]); xf(_hm60, -c, 0.9, s, _hip60[1]);
}
/* how far the hips drop below ry0 */
function reach60(m, ry0, tw, lean, roll) {
  const M = mo60(m); hips60(M, tw, lean, roll);
  if (!(m.onGround && m.state === 'alive' && !m.gliding)) { M.drop *= Math.exp(-10 * M.dt); return M.drop; }
  const near = m.dist < 45; let need = 0;
  for (let i = 0; i < 2; i++) {
    const s = M.sw[i]; if (!M.plant[i] && s < 0.5) continue;
    const w = M.plant[i] ? 1 : (s - 0.5) * 2, H = _hip60[i], F = M.ft[i], dx = F[0] - H.x, dz = F[1] - H.z;
    const rMax = M.sp <= 0.35 && M.plant[0] && M.plant[1] ? 0.9 : REACH60;
    const v = Math.sqrt(Math.max(0.01, rMax * rMax - dx * dx - dz * dz));
    need = Math.min(need, ((near ? M.g[i] : 0) + F[2] + v - H.y - ry0) * w);
  }
  need = Math.max(need, -0.4);
  M.drop = need < M.drop ? need : M.drop + (need - M.drop) * (1 - Math.exp(-12 * M.dt));
  return M.drop;
}
function legs60(m, ry) {   /* (after reach60, which placed the hip joints) */
  const P = m.P, M = mo60(m); if (!P.legL) return;
  const air = !(m.onGround && m.state === 'alive' && !m.gliding), near = !air && m.dist < 45;
  const k = air ? 1 - Math.exp(-9 * M.dt) : M.gt < 0.15 ? 1 - Math.exp(-30 * M.dt) : 1;   /* (planted feet exactly; a landing blends in) */
  const cp = Math.cos(M.ps), sn = Math.sin(M.ps), kc = air ? 9 : skirt60(m).knee;
  for (let i = 0; i < 2; i++) {
    const Lg = M.legs[i], H = _hip60[i];
    let az, ax, kn;
    if (air) { const A2 = M.air[i]; az = A2[0]; ax = A2[1]; kn = A2[2]; }
    else {
      const F = M.ft[i], rx = F[0] - H.x, dy = (near ? M.g[i] : 0) - ry + F[2] - H.y, rz = F[1] - H.z;
      const dx = rx * cp - rz * sn, dz = rx * sn + rz * cp;   /* (into the turned hips' frame) */
      const d0 = hyp3(dx, dy, dz) || 1e-3, d = clamp(d0, 0.3, 0.895);
      kn = 2 * Math.acos(d / (2 * LEG60));
      if (!M.plant[i]) kn = Math.min(kn, kc);   /* (in a long skirt the swinging foot brushes the ground instead; the hem hides it) */
      ax = -Math.asin(clamp(dz / d0, -1, 1)) - kn / 2; az = Math.atan2(dx, -dy);
    }
    Lg[0] += (az - Lg[0]) * k; Lg[1] += (ax - Lg[1]) * k; Lg[2] += (kn - Lg[2]) * k;
    const T = i ? P.legR : P.legL, S = i ? P.shinR : P.shinL;
    M4.copy(T, P.root); M4.translate(T, H.x, H.y, H.z); if (M.ps) M4.rotY(T, M.ps); M4.rotZ(T, Lg[0]); M4.rotX(T, Lg[1]);
    if (S) { M4.copy(S, T); M4.translate(S, 0, -LEG60, 0); M4.rotX(S, Lg[2]); }
  }
}

/* ---------- moments: a jump, a landing, a footstep, a hit ---------- */
function jump60(m) { const M = mo60(m); M.jl = M.ft[0][1] > M.ft[1][1] ? 0 : 1; M.legs.forEach(L => { L[2] = Math.max(L[2], 0.3); }); }   /* the foot in front leads */
function land60(m, v) {
  const M = mo60(m);
  if (v > 3) M.sqV += Math.min(3.4, (v - 3) * 0.15);
  if (m.isPlayer && v > 6) G.dip60V = (G.dip60V || 0) - Math.min(2.6, (v - 6) * 0.12);   /* the camera dips with you */
  if (m.pos.y < -0.3 && v > 3 && m.dist < 60) splash60(m.pos.x, m.pos.z, Math.min(1.6, v / 8));
  if (v > 16 && (m.isPlayer || m.dist < 25)) sfx('thud', m.pos);
  landEarth89(m, v);   /* (1930) */
}
function step60(m, i, sp) {
  if (m.dist > 32) { stepFx89(m, i, sp); return; }   /* (its magic's trace: 1930) */
  const M = m.mo60, F = M.ft[i], sy = Math.sin(m.yaw), cy = Math.cos(m.yaw), x = m.pos.x + F[0] * cy + F[1] * sy, z = m.pos.z - F[0] * sy + F[1] * cy;
  if (M.wet > 0.5) splash60(x, z, 0.35 + sp * 0.04);
  else if (sp > 7.5 && m.dist < 26) for (let k = 0; k < 2; k++) { const a = VR60() * TAU, v = 0.6 + VR60() * 0.8; part(x, m.pos.y + 0.06, z, Math.cos(a) * v - m.vel.x * 0.08, 0.3 + VR60() * 0.5, Math.sin(a) * v - m.vel.z * 0.08, 0.45 + VR60() * 0.3, 0.18, 0.55, 0.62, 0.57, 0.48, 0.35, 0, 2.5, true); }
  if (m.isPlayer) sfx(M.wet > 0.5 ? 'splash60' : 'step60', m.pos);
  stepFx89(m, i, sp);
}
function splash60(x, z, s) {
  const dx = x - cam.x, dz = z - cam.z; if (dx * dx + dz * dz > 3600) return;
  const n = Math.round(4 + 6 * s);
  for (let k = 0; k < n; k++) { const a = VR60() * TAU, v = (0.6 + VR60() * 1.6) * s; part(x + Math.cos(a) * 0.15, 0.05, z + Math.sin(a) * 0.15, Math.cos(a) * v, (2 + VR60() * 2.5) * s, Math.sin(a) * v, 0.5 + VR60() * 0.3, 0.12, 0.05, 0.82, 0.92, 1, 0.75, 9, 0.5, true); }
  if (s > 0.6) G.rings.push({ x, y: 0.04, z, t: 0, life: 0.55, R: 1.4 * s, col: [0.75, 0.9, 1] });
}
/* a blink: you arrive mid-stride, leaning into it, your legs catching up */
function blink60(m, dx, dz) {
  const M = mo60(m), sy = Math.sin(m.yaw), cy = Math.cos(m.yaw);
  M.fpV += 2.6 * (dx * sy + dz * cy); M.frV -= 1.6 * (dx * cy - dz * sy); M.sqV += 0.8; M.st = Math.max(M.st, 0.4);
  M.lk[0][2] = M.lk[1][2] = 0;   /* (the feet land where you arrive) */
}
/* a hit that reaches you: mages flinch away from where it came from; monsters recoil visibly */
function flinch60(t, amt, x, z) {
  if (!t || !(amt > 0) || t.state !== 'alive') return;
  if (t.isMon) { const k = Math.min(1, amt / Math.max(40, (t.maxHp || 120) * 0.06)); t.flinch97 = Math.min(1, (t.flinch97 || 0) + k * 0.75); return; }
  if (x === undefined) return;
  let dx = t.pos.x - x, dz = t.pos.z - z; const d = hyp(dx, dz); if (d < 0.05) return;   /* (a burn from inside: no direction) */
  dx /= d; dz /= d;
  const M = mo60(t), k = Math.min(1, amt / Math.max(40, t.maxHp || 120) * 4.5), sy = Math.sin(t.yaw), cy = Math.cos(t.yaw);
  M.fpV += (dx * sy + dz * cy) * k * 5.5; M.frV -= (dx * cy - dz * sy) * k * 5.5;
}

/* ---------- the fallen: knees buckle, the body topples, then it dissolves into light (about 1.5 s) ---------- */
function fall60(m, src) {
  if (!m || m.isMon || !m.P || !m.P.legL || !G.fall60) return;
  const M = mo60(m), sx = src && src.pos && src !== m ? src.pos.x : m.pos.x - Math.sin(m.yaw), sz = src && src.pos && src !== m ? src.pos.z : m.pos.z - Math.cos(m.yaw);
  const away = angWrap(Math.atan2(m.pos.x - sx, m.pos.z - sz) - m.yaw);
  const al = hyp(m.pos.x - sx, m.pos.z - sz) || 1;
  M.dead = { t: 0, dir: Math.abs(away) > Math.PI / 2 ? -1 : 1, side: clamp(Math.sin(away), -1, 1) * 0.3, fx: false, ax: (m.pos.x - sx) / al, az: (m.pos.z - sz) / al };   /* (ax, az: away from the hit, for the ragdoll: v69) */
  m.fall60 = true; m.hideWpn15 = true; G.fall60.push(m);
}
function tickFall60(dt) {
  const L = G.fall60; if (!L || !L.length) return;
  for (let i = L.length - 1; i >= 0; i--) {
    const m = L[i], D = m.mo60 && m.mo60.dead;
    if (!D || m.state === 'alive') { m.fall60 = false; m.flash = 0; m.rd69 = null; L.splice(i, 1); continue; }
    D.t += dt;
    const rag = !!(m.rd69 && m.rd69.D === D), end = rag ? RDT69 : 1.5;   /* a ragdoll lies a little longer */
    if (D.t >= end) { m.fall60 = false; m.flash = 0; m.rd69 = null; L.splice(i, 1); motes60(m, 14); continue; }
    if (D.t > end - 0.5 && Math.round(D.t * 30) % 2 === 0) motes60(m, 2);
    if (!rag69(m, D, dt)) deadPose60(m, D);   /* the Verlet ragdoll, or the old fall far away */
  }
}
function motes60(m, n) {
  if (m.dist > 60) return;   /* (closer than 70 m, so part() never draws from the game's dice) */ const c = mixc(m.col.orb || [0.8, 0.7, 1], [1, 1, 1], 0.35);
  for (let k = 0; k < n; k++) { const a = VR60() * TAU, r = VR60() * 0.5; part(m.pos.x + Math.cos(a) * r, m.pos.y + 0.1 + VR60() * 0.9, m.pos.z + Math.sin(a) * r, Math.cos(a) * 0.4, 1.2 + VR60() * 1.8, Math.sin(a) * 0.4, 0.8 + VR60() * 0.6, 0.16, 0.02, c[0], c[1], c[2], 1, -1.2, 0.6); }
}
const ZERO60 = new Float32Array(16);
function deadPose60(m, D) {
  const P = m.P, t = D.t, e = x => x * x * (3 - 2 * x);
  const a = e(clamp(t / 0.38, 0, 1)), b = clamp((t - 0.22) / 0.62, 0, 1), bb = b * b, s = 1 - e(clamp((t - 1.0) / 0.5, 0, 1));
  const pitch = D.dir * (0.25 * a + 1.15 * bb), drop = -0.42 * a - 0.12 * bb;
  m.flash = t > 0.95 ? 0.11 * Math.min(1, (t - 0.95) * 3) : 0;   /* (drawMage: a soft glow as it goes) */
  M4.ident(P.root); M4.translate(P.root, m.pos.x, m.pos.y + drop * s + (1 - s) * 0.7, m.pos.z); M4.rotY(P.root, m.yaw); if (s < 1) M4.scale(P.root, s, s, s);
  M4.copy(P.body, P.root); M4.translate(P.body, 0, 0.45, 0.12 * D.dir); M4.rotX(P.body, pitch); M4.rotZ(P.body, D.side * bb); M4.translate(P.body, 0, -0.45, -0.12 * D.dir);   /* (it pivots on the knees) */
  M4.copy(P.head, P.body); M4.translate(P.head, 0, 1.45, 0); M4.rotX(P.head, 0.45 * a * D.dir + 0.2 * bb); M4.rotZ(P.head, D.side * 0.6 * a);
  M4.copy(P.armL, P.body); M4.translate(P.armL, SHO74, 1.36, 0); M4.rotZ(P.armL, 0.2 + 0.7 * bb); M4.rotX(P.armL, -0.25 * a - 0.5 * bb * D.dir);
  M4.copy(P.armR, P.body); M4.translate(P.armR, -SHO74, 1.36, 0); M4.rotZ(P.armR, -0.2 - 0.7 * bb); M4.rotX(P.armR, -0.15 * a - 0.5 * bb * D.dir);
  fore15(P.foreL, P.armL, 0.3 + 0.5 * a); fore15(P.foreR, P.armR, 0.3 + 0.6 * a);   /* (the elbows give) */
  P.staff.set(ZERO60);
  if (!P.legL) { skirt855(m); return; }   /* (the skirt kneels with the legs: 1620) */
  for (let i = 0; i < 2; i++) {   /* kneeling: thighs forward, shins folded back */
    const T = i ? P.legR : P.legL, S = i ? P.shinR : P.shinL;
    M4.copy(T, P.body); M4.translate(T, (i ? -1 : 1) * HIP74, 0.9, 0); M4.rotZ(T, (i ? -1 : 1) * 0.08); M4.rotX(T, -0.25 - 0.55 * a);
    if (S) { M4.copy(S, T); M4.translate(S, 0, -LEG60, 0); M4.rotX(S, 0.3 + 1.6 * a); }
  }
  skirt855(m);
}
//# sourceURL=game/4-mages/0780_v60_movement-animation-and-physics.js
