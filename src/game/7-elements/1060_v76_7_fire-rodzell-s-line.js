/* ===== 1060_v76_7_fire-rodzell-s-line.js · 7 Elements ===== */ 'use strict';
/* ===== Fire — reworked: Ignition passive, Fireskin (R), Sky Meteor (Q) ===== */
const FB76 = { rate: 3, dur: 2, max: 10, hellCap: 5 };
function fireLine76(s) { return !!(s && !s.isMon && s.t67 && s.load && s.load.basic === 'fireBolt' && line67(s, 'l')); }

/* ---------- the passive burn: 2 damage/s (1 per 0.5 s) for 2 s (4 total, skipping bubbles) ---------- */
function fireBurn76(q, s) {
  if (!q || q.state !== 'alive') return;
  if (!fireLine76(s) && bookOf38(s) !== 'fire') { ignite(q, FB76.rate, s, 1); return; }
  const on = q.burnT > 0, r = FB76.rate;
  if (!on) { q.burnAb76 = false; q.burnEm76 = true; q.burnDps = r; q.burnAcc = 0; }
  else { q.burnDps = Math.max(q.burnDps, r); q.burnEm76 = true; }
  const fDur = FB76.dur * (hasPerk25(q, 'cape', 'ember') ? PK25.ember : 1);
  q.burnT = Math.max(on ? q.burnT : 0, fDur); q.burnBy = s;
}
function fireHit76(s, t) {
  if (t && t.state === 'alive') fireBurn76(t, s);
}

/* ---------- the right click: Fireskin — wraps the player in flame, -15% damage received, 4% rebound ---------- */
Object.assign(SP, { p6orbit: { el: 'fire', name: 'Fireskin', cost: 0, cd: 6, range: 999, spd: 0, desc: 'Wraps you in flame for 6 s: take 15% less damage and rebound 4% to attackers' } });
SELF16.p6orbit = 1;
const ORB76 = { n: 5, R: 1.3, h: 1.2, spin: 2.6, ring: 6, wait: 0.4, gap: 0.7, reach: 9, spd: 24, turn: 8, fly: 1.3, dmg: 6, hitR: 0.8, guardR: 1.9, seek: 4 };
const FSKIN76 = { dur: 6, dr: 0.15, rebound: 0.04 };
let GUARD76 = 0;
function orbit76(m) {
  m.orb9411 = null;
  m.fskinT = G.time + FSKIN76.dur;
  for (const E of G.p66) if ((E.k === 'fskin76' || E.k === 'orbit76') && E.m === m) E.done = true;
  G.p66.push({ k: 'fskin76', m, x: m.pos.x, y: m.pos.y, z: m.pos.z, t: 0, dur: FSKIN76.dur, sd: rnd(0, TAU), done: false });
  if (m.isPlayer || m.dist < 90) {
    burst(m.pos.x, m.pos.y + 1.0, m.pos.z, FIR66, 22, 4.4, 0.45, 0.22, -3.5);
    G.rings.push({ x: m.pos.x, y: m.pos.y + 0.06, z: m.pos.z, t: 0, life: 0.42, R: 3.4, col: [1, 0.52, 0.12], shock99: true });
    flash(m.pos.x, m.pos.y + 1.1, m.pos.z, 5.5, FIR66, 1.3); sfx('fireball', m.pos);
  }
  return true;
}
FX66.fskin76 = (E, dt) => {
  const m = E.m;
  if (!m || m.state !== 'alive' || E.done || G.time >= m.fskinT || E.t >= E.dur) return false;
  E.x = m.pos.x; E.y = m.pos.y; E.z = m.pos.z;
  if (see66(E.x, E.z, 110) && FXR18() < dt * 26) {
    const a = fxr83(0, TAU), r = fxr83(0.22, 0.56);
    part(E.x + Math.cos(a) * r, E.y + fxr83(0.15, 1.45), E.z + Math.sin(a) * r, fxr83(-0.35, 0.35), fxr83(1.6, 3.2), fxr83(-0.35, 0.35), fxr83(0.28, 0.48), fxr83(0.26, 0.42), 0.06, 1, fxr83(0.35, 0.72), 0.08, 0.85, -1.6, 0.8);
  }
};
DRAW66.fskin76 = (E) => {
  const m = E.m; if (!m || m.state !== 'alive' || !see66(m.pos.x, m.pos.z, 120)) return;
  const T = G.time, rem = clamp((m.fskinT - T) / 0.5, 0, 1), rise = clamp(E.t / 0.22, 0, 1), k = rem * rise;
  if (!(k > 0.02)) return;
  const cx = m.pos.x, cy = m.pos.y, cz = m.pos.z;
  sprite(cx, cy + 1.05, cz, 1.45, 1, 0.38, 0.06, 0.2 * k);
  for (let r0 = 0; r0 < 2; r0++) {   /* twin curving flame ribbons wrapping the cloak */
    let px = 0, py = 0, pz = 0;
    for (let j = 0; j <= 5; j++) {
      const f = j / 5, ang = E.sd + r0 * Math.PI + T * 4.4 + f * 3.1, rad = 0.56 + 0.06 * Math.sin(T * 10 + j);
      const qx = cx + Math.cos(ang) * rad, qy = cy + 0.38 + f * 1.25, qz = cz + Math.sin(ang) * rad;
      if (j) beam(px, py, pz, qx, qy, qz, (0.075 - 0.03 * f) * k, 1, 0.45 + 0.35 * f, 0.08, 0.62 * k * Math.sin(f * Math.PI), 0, 1);
      px = qx; py = qy; pz = qz;
    }
  }
  for (let i = 0; i < 6; i++) {
    const a = E.sd + T * 3.8 + i * (TAU / 6), r = 0.42 + 0.08 * Math.sin(T * 11 + i * 2.1);
    const hy = 0.45 + ((i * 0.29 + T * 0.9) % 1) * 1.15;
    sprite0(cx + Math.cos(a) * r, cy + hy, cz + Math.sin(a) * r, 0.34 + 0.1 * Math.sin(T * 17 + i), 1, 0.46, 0.06, 0.52 * k, true, sh18(6, E.sd + i * 0.19));
  }
};
function guard76() { return false; }
BOTR66.p6orbit = (b, t, d) => d < 14 || b.hurtT < 0.8;

/* ---------- the ultimate: Sky Meteor — red sky, fast mini meteors fall first, massive slow giant meteor follows ---------- */
const FULT76 = {
  warn: 2.0, R1: 10.5, hit1: 110, W1: 18, wHit1: 18, kb1: 11, wave: 0.45,
  n: 7, sR: 3.2, sHit: 16, r0: 2.5, spread: 11, apart: 3.0, t0: 0.15, gap: 0.16, jit: 0.06, fall: 0.72,
  rock: 4.2, sRock: 0.95, h: 120, skyFade: 1.8
};
const FST949 = { R: [0, 0, 0], dur: [0, 0, 0], every: [0, 0, 0], at: 0, foeCd: 0, cloudR: [0, 0, 0], pool: { R: 2.4, life: 0, tick: 0.5, dmg: 2 } };
const MDIR76 = [18, 128, -10].map(v => v / hyp3(18, 128, -10));
const CRUST76 = [0.22, 0.11, 0.07], MOLT76 = [0.98, 0.28, 0.04];
Object.assign(WULT_EL, { fpool949: ['fire'], fskin28: ['fire'] });
Object.assign(WULT_NAME, { fpool949: 'Burning Ground', fskin28: 'Fireskin' });
function landY76(x, z, y0) { const g = groundAt(x, z, y0 + 2); return roofTop(x, g, z) || g; }
/* mini meteors fall first (faster, smaller, lower damage) before the giant slow meteor hits */
function miniSpots87(E, F) {
  const out = [];
  for (let i = 0, tries = 0; i < F.n && tries < F.n * 16; tries++) {
    const a = rnd(0, TAU), r = Math.sqrt(rnd(F.r0 * F.r0, F.spread * F.spread)), x = E.x + Math.cos(a) * r, z = E.z + Math.sin(a) * r;
    if (out.some(S => hyp(S.x - x, S.z - z) < F.apart)) continue;
    const launch = F.t0 + i * F.gap + rnd(0, F.jit);
    out.push({ x, y: landY76(x, z, E.y), z, at: launch + F.fall, hit: false, s: rnd(0.85, 1.15), sd: rnd(0, TAU) }); i++;
  }
  return out;
}
const fultCast76 = (m, A) => {
  const s = groundSpot(m, A.ax, A.ay, A.az, 55), F = FULT76, n = ults68(m).length;
  const E = { k: 'fireUlt76', m, key: A.key, x: s.x, y: landY76(s.x, s.z, s.y), z: s.z, t: 0, n, b1: false, w: [], sm: [], sr: [], sd: rnd(0, TAU), L: null,
    st: null, R: F.R1, dg76: true, skyEnd: F.warn + F.skyFade };
  E.sm = miniSpots87(E, F);
  G.p66.push(E); sfx('chargeUp', s);
};
ULT66.u9meteor = { id: 'meteor', name: 'Meteor', el: 'fire', range: 55, whole76: true, desc: 'The sky turns red as seven fast mini meteors fall first, followed by a massive slow giant meteor from high in the sky', cast: fultCast76 };
ULT66.u9wave = { id: 'mstorm', name: 'Meteor Shower', el: 'fire', range: 55, desc: 'Seven fast mini meteors crash down before the giant meteor lands', cast() {} };
ULT66.u9shower = { id: 'armageddon', name: 'Skyfall', el: 'fire', range: 55, desc: 'The sky turns crimson as meteors plunge straight out of it with no lingering cloud', cast() {} };
/* turns the sky dome and sunlight crimson red while a Meteor ultimate is falling */
function meteorSky99() {
  if ((!inGame() && !PV57.k) || !G.p66) return;
  let rk = 0;
  for (const E of G.p66) {
    if (E.k !== 'fireUlt76') continue;
    const d = hyp(E.x - cam.x, E.z - cam.z), dw = clamp(1 - (d - 70) / 160, 0.4, 1);
    const rise = clamp(E.t / 0.45, 0, 1);
    const hold = E.t <= FULT76.warn + 0.25 ? 1 : clamp(1 - (E.t - (FULT76.warn + 0.25)) / Math.max(0.2, FULT76.skyFade - 0.25), 0, 1);
    const k = rise * hold * hold * (3 - 2 * hold) * dw;
    if (k > rk) rk = k;
  }
  if (!(rk > 0.01)) return;
  TOD.top = mixc(TOD.top, [0.42, 0.03, 0.02], 0.9 * rk);
  TOD.fog = mixc(TOD.fog, [0.68, 0.14, 0.08], 0.78 * rk);
  TOD.glow = mixc(TOD.glow, [1.0, 0.22, 0.06], 0.9 * rk);
  TOD.sc = mixc(TOD.sc, [1.0, 0.36, 0.2], 0.7 * rk);
  TOD.sk = mixc(TOD.sk, [0.65, 0.18, 0.12], 0.65 * rk);
  TOD.gn = mixc(TOD.gn, [0.32, 0.09, 0.07], 0.45 * rk);
}
function meteorHit76(E, x, y, z, R, hit) {
  const m = E.m, A = FULT76;
  for (const q of foesIn16(m, x, y, z, R + 0.6, 8)) {
    const ex = q.pos.x - x, ez = q.pos.z - z, d = hyp(ex, ez) || 1, k = 1 - 0.5 * clamp(d / R, 0, 1);
    damage(q, hit * k, m, E.key, q.pos.x, q.pos.y + 1.1, q.pos.z);
    if (q.state === 'alive') { fireBurn76(q, m); knock60(q, ex / d * 7 * k, 7.5 * k, ez / d * 7 * k); }
  }
  envHit15(x, y + 1, z, R * 0.75, 55, 'fire', m); areaScar48(x, y, z, R, 'fireBolt', 1, m);
  if (onIsle89() && y > -0.3) G.p66.push({ k: 'fpool949', m, x, y, z, R: R * 0.92, t: 0, life: 6.5, sd: FXR18(), visualOnly99: true });
  if (see66(x, z, 240)) {
    flash(x, y + 2.8, z, 26, [1, 0.72, 0.26], 2.7);
    G.rings.push({ x, y, z, t: 0, life: 0.74, R: A.W1 * 1.08, col: [1, 0.52, 0.1], shock99: true, dbl99: true, far99: 240, hy99: 0.18 });
    G.rings.push({ x, y, z, t: 0, life: 0.34, R: R * 0.96, col: [1, 0.92, 0.58], shock99: true, far99: 240, hy99: 0.24 });
    for (let i = 0; i < 12; i++) {
      const a = E.sd + i / 12 * TAU + fxr83(-0.14, 0.14), r0 = fxr83(0.8, 2.2), r1 = fxr83(7.5, 14.5);
      G.streaks.push({ x0: x + Math.cos(a) * r0, y0: y + 0.5, z0: z + Math.sin(a) * r0, x1: x + Math.cos(a) * r1, y1: y + fxr83(2.2, 7.5), z1: z + Math.sin(a) * r1, t: 0, life: fxr83(0.24, 0.42), col: i % 3 ? [1, 0.5, 0.12] : [1, 0.9, 0.48], w: fxr83(0.32, 0.58) });
    }
    chunks18(x, y + 1.4, z, 2.6, 16, 'rock', CRUST76, [0.85, 0.32, 0.08], 0.72, 0.24);
    burst(x, y + 0.8, z, FIR66, 28, 12, 0.75, 0.38, -2, 'fire');
    burst(x, y + 0.5, z, [0.4, 0.32, 0.26], 18, 9, 0.7, 0.45, 10);
    sfx('bigboom', { x, y, z }); G.shake = Math.max(G.shake, clamp(1 - hyp(x - cam.x, z - cam.z) / 75, 0, 1) * 0.95);
  }
}
function miniHit76(E, S) {
  const A = FULT76, m = E.m;
  for (const q of foesIn16(m, S.x, S.y, S.z, A.sR + 0.5, 5)) { damage(q, A.sHit, m, E.key, q.pos.x, q.pos.y + 1.1, q.pos.z); if (q.state === 'alive') fireBurn76(q, m); }
  envHit15(S.x, S.y + 1, S.z, A.sR * 0.6, 20, 'fire', m); areaScar48(S.x, S.y, S.z, A.sR, 'fireBolt', 1, m);
  if (see66(S.x, S.z, 220)) {
    flash(S.x, S.y + 1.2, S.z, 7.5, [1, 0.66, 0.22], 1.65);
    G.rings.push({ x: S.x, y: S.y, z: S.z, t: 0, life: 0.38, R: A.sR * 1.45, col: [1, 0.5, 0.12], shock99: true, far99: 220 });
    for (let i = 0; i < 4; i++) {
      const a = S.sd + i * (TAU / 4) + fxr83(-0.25, 0.25), r1 = fxr83(2.4, 4.4);
      G.streaks.push({ x0: S.x, y0: S.y + 0.4, z0: S.z, x1: S.x + Math.cos(a) * r1, y1: S.y + fxr83(1.2, 3.2), z1: S.z + Math.sin(a) * r1, t: 0, life: 0.24, col: [1, 0.62, 0.18], w: 0.24 });
    }
    burst(S.x, S.y + 0.4, S.z, FIR66, 10, 6.5, 0.45, 0.22, -2, 'fire');
    chunks18(S.x, S.y + 0.5, S.z, 1.0, 5, 'rock', CRUST76, [0.55, 0.2, 0.06], 0.55, 0.24);
    sfx('boom', S); G.shake = Math.max(G.shake, clamp(1 - hyp(S.x - cam.x, S.z - cam.z) / 50, 0, 1) * 0.25);
  }
}
FX66.fireUlt76 = (E) => {
  const A = FULT76, m = E.m;
  for (const S of E.sm) if (!S.hit && E.t >= S.at) { S.hit = true; miniHit76(E, S); }
  if (!E.b1) {
    const f = E.t / A.warn, [x, y, z] = meteorAt76(E.x, E.y, E.z, f);
    if (!E.L) G.flashes.push(E.L = { x, y, z, R: 28, col: FIR66, i: 0, t: 0, life: 1.5 });
    E.L.x = x; E.L.y = y; E.L.z = z; E.L.t = 0; E.L.i = 0.4 + 0.9 * clamp(f, 0, 1);
    if (E.t >= A.warn) { E.b1 = true; E.dg76 = false; E.L.t = E.L.life; meteorHit76(E, E.x, E.y, E.z, A.R1, A.hit1); E.w.push({ t0: E.t, R: A.W1, hit: A.wHit1, kb: A.kb1, done: new Set() }); }
  }
  for (const W of E.w) {
    const f = (E.t - W.t0) / A.wave; if (f > 1.05) continue;
    const r = W.R * Math.min(1, f);
    for (const q of foesIn16(m, E.x, E.y, E.z, r + 0.6, 6)) {
      if (W.done.has(q)) continue; W.done.add(q);
      const ex = q.pos.x - E.x, ez = q.pos.z - E.z, d = hyp(ex, ez) || 1;
      damage(q, W.hit, m, E.key, q.pos.x, q.pos.y + 1.1, q.pos.z);
      if (q.state === 'alive') { fireBurn76(q, m); if (!q.isBoss) knock60(q, ex / d * W.kb, 5, ez / d * W.kb); }
    }
  }
  if (E.t >= E.skyEnd) { if (E.L) E.L.t = E.L.life; return false; }
};
FX66.fpool949 = () => { /* visual-only crater burn & embers: rain/water still steams it out via 0340 & 1990 */ };
function meteorAt76(x, y, z, f) { const k = 1 - clamp(f, 0, 1), h = FULT76.h; return [x + 18 / 128 * h * k, y + 0.6 + h * k, z - 10 / 128 * h * k]; }
/* solid craggy basalt meteor with glowing magma tucked inside its crevices (no bloated billboard cloud VFX) */
function rock76(x, y, z, s, a) {
  instYaw15('rock', x, y, z, s, a, a * 1.1 + 0.5, a * 0.6, CRUST76, 0.14);
  instYaw15('rock', x, y, z, s * 0.94, a + 1.05, a * 0.9 - 0.8, a * 0.5 + 0.9, [0.16, 0.08, 0.05], 0.1);
  instYaw15('rock', x, y, z, s * 0.84, 2.2 - a * 0.85, 1.3 - a * 0.55, 0.45, MOLT76, 0.88);
}
SOLID15.push(far => {
  if (!G.p66) return;
  const A = FULT76;
  for (const E of G.p66) {
    if (E.k !== 'fireUlt76' || hyp(E.x - cam.x, E.z - cam.z) > far + 140) continue;
    if (!E.b1) { const [x, y, z] = meteorAt76(E.x, E.y, E.z, E.t / A.warn); rock76(x, y, z, A.rock, E.sd + E.t * 1.4); }
    for (const S of E.sm) if (!S.hit && E.t >= S.at - A.fall) { const [x, y, z] = meteorAt76(S.x, S.y, S.z, 1 - (S.at - E.t) / A.fall); rock76(x, y, z, A.sRock * S.s, S.sd + E.t * 3.2); }
  }
});
DRAW66.boom19 = () => {};
DRAW66.fpool949 = (E) => {
  if (!see66(E.x, E.z, 210)) return;
  const f = Math.min(1, E.t / 0.18, Math.max(0, E.life - E.t) / 1.8); if (!(f > 0.02)) return;
  const heat = Math.max(0, 1 - E.t / Math.max(1, E.life)), pulse = 0.88 + 0.12 * Math.sin(G.time * 9 + E.sd * 20);
  if (typeof groundDisc89 === 'function') {
    groundDisc89(E, E.x, E.y, E.z, E.R * 1.18, 0.08, 0.025, 0.015, 0.62 * f, 'fpRim');
    groundDisc89(E, E.x, E.y, E.z, E.R * 0.86, 1.0, 0.28 + 0.22 * heat, 0.04, (0.34 + 0.28 * heat) * f * pulse, 'fpGlow');
  }
  for (let i = 0; i < 7; i++) {
    const a = E.sd * 19 + i * (TAU / 7) + 0.22 * Math.sin(G.time * 2 + i);
    const r = E.R * (i === 0 ? 0.08 : 0.28 + 0.5 * ((i * 0.618 + E.sd) % 1));
    const px = E.x + Math.cos(a) * r, pz = E.z + Math.sin(a) * r, gy = groundAt(px, pz, E.y + 2.5);
    const sc = (0.7 + 0.55 * heat + 0.18 * Math.sin(G.time * 11 + i * 2.1)) * Math.min(1.35, E.R * 0.22);
    sprite0(px, gy + 0.35 + sc * 0.35, pz, sc, 1, 0.38 + 0.28 * heat, 0.05, (0.48 + 0.24 * heat) * f, true, sh18(6, E.sd + i * 0.17));
  }
  if (!G.paused && FXR18() < 0.72 * f) {
    const a = fxr83(0, TAU), r = E.R * Math.sqrt(FXR18()) * 0.92, px = E.x + Math.cos(a) * r, pz = E.z + Math.sin(a) * r, gy = groundAt(px, pz, E.y + 2.5);
    part(px, gy + 0.15, pz, fxr83(-0.7, 0.7), fxr83(1.8, 4.2), fxr83(-0.7, 0.7), fxr83(0.55, 1.05), fxr83(0.11, 0.2), 0.03, 1, fxr83(0.35, 0.8), 0.08, 0.9 * f, -0.8, 0.6);
    if (FXR18() < 0.28) part(px, gy + 0.3, pz, fxr83(-0.5, 0.5), fxr83(1.1, 2.5), fxr83(-0.5, 0.5), fxr83(0.9, 1.6), fxr83(0.45, 0.85), fxr83(1.1, 1.8), 0.18, 0.13, 0.11, 0.3 * f, -0.2, 0.4, true);
  }
};
DRAW66.fireUlt76 = (E) => {
  if (!see66(E.x, E.z, 240)) return;
  const A = FULT76, [ux, uy, uz] = MDIR76;
  if (!E.b1) {
    const f = clamp(E.t / A.warn, 0, 1), [mx, my, mz] = meteorAt76(E.x, E.y, E.z, f);
    /* crisp ground warning sigil + shrinking lock-on ring while the giant meteor descends */
    if (typeof RINGQ15 !== 'undefined' && RINGQ15.length < 390) {
      RINGQ15.push(E.x, E.y + 0.14, E.z, A.R1, 1.0, 0.32, 0.08, 0.42 + 0.45 * f);
      RINGQ15.push(E.x, E.y + 0.18, E.z, Math.max(0.9, A.R1 * (1 - 0.86 * f)), 1.0, 0.72, 0.22, 0.55 + 0.4 * f);
    }
    if (typeof groundDisc89 === 'function') groundDisc89(E, E.x, E.y, E.z, A.R1 * 0.96, 1.0, 0.22, 0.04, (0.1 + 0.2 * f * f), 'mwWarn');
    /* blazing plasma coma + diagonal fire tail behind the giant meteor */
    beam(mx, my, mz, mx + ux * 16, my + uy * 16, mz + uz * 16, 4.1, 1, 0.42, 0.06, 0.38 + 0.35 * f, 0, 1);
    beam(mx, my, mz, mx + ux * 10, my + uy * 10, mz + uz * 10, 1.9, 1, 0.86, 0.42, 0.52 + 0.35 * f, 0, 1);
    sprite(mx, my, mz, 6.2 + 2.0 * f, 1, 0.45, 0.08, 0.42 + 0.2 * f);
    if (!G.paused && FXR18() < 0.85) {
      part(mx + ux * A.rock * 0.45, my + uy * A.rock * 0.45, mz + uz * A.rock * 0.45, ux * 12 + fxr83(-3.5, 3.5), uy * 12 + fxr83(-2, 2.5), uz * 12 + fxr83(-3.5, 3.5), 0.42, 0.44, 0.08, 1, fxr83(0.32, 0.72), 0.08, 0.92, -1, 1);
    }
  }
  /* blazing comet tails + small target rings on the seven fast mini meteors */
  for (const S of E.sm) if (!S.hit && E.t >= S.at - A.fall) {
    const sf = clamp(1 - (S.at - E.t) / A.fall, 0, 1), [sx, sy, sz] = meteorAt76(S.x, S.y, S.z, sf);
    if (typeof RINGQ15 !== 'undefined' && RINGQ15.length < 394) RINGQ15.push(S.x, S.y + 0.14, S.z, A.sR * (1 - 0.55 * sf), 1.0, 0.48, 0.12, 0.35 + 0.5 * sf);
    beam(sx, sy, sz, sx + ux * 8.5, sy + uy * 8.5, sz + uz * 8.5, 1.15 * S.s, 1, 0.45, 0.08, 0.48, 0, 1);
    beam(sx, sy, sz, sx + ux * 5.0, sy + uy * 5.0, sz + uz * 5.0, 0.45 * S.s, 1, 0.88, 0.45, 0.65, 0, 1);
    if (!G.paused && FXR18() < 0.55) part(sx, sy, sz, ux * 6 + fxr83(-1.5, 1.5), uy * 6, uz * 6 + fxr83(-1.5, 1.5), 0.25, 0.22, 0.04, 1, 0.52, 0.1, 0.85, 0, 1);
  }
  for (const W of E.w) {
    const f = (E.t - W.t0) / A.wave; if (f < 0 || f > 1 || G.paused) continue;
    const r = W.R * f;
    for (let i = 0; i < 8; i++) {
      const a = fxr83(0, TAU), x = E.x + Math.cos(a) * r, z = E.z + Math.sin(a) * r, gy = groundAt(x, z, E.y + 2), c = gcol89(x, gy, z), v = fxr83(4.5, 9) * (1 - 0.55 * f);
      sprite0(x, gy + 0.45 + 0.5 * (1 - f), z, (1.1 + 0.65 * (1 - f)), 1, 0.46 + 0.22 * (1 - f), 0.06, 0.58 * (1 - f * 0.72), true, sh18(6, (i * 0.19 + E.sd) % 1));
      part(x, gy + fxr83(0.1, 0.45), z, Math.cos(a) * v, fxr83(0.4, 1.8), Math.sin(a) * v, fxr83(0.32, 0.58), fxr83(0.26, 0.5), fxr83(0.75, 1.15), c[0] * 0.9, c[1] * 0.85, c[2] * 0.8, 0.36 * (1 - f * 0.6), -0.1, 1.5, true);
      if (i % 2 === 0) part(x, gy + 0.25, z, Math.cos(a) * v * 1.1, fxr83(1.2, 3.2), Math.sin(a) * v * 1.1, 0.36, 0.16, 0.04, 1, 0.65, 0.12, 0.9, 1.5, 0.8);
    }
  }
};
//# sourceURL=game/7-elements/1060_v76_7_fire-rodzell-s-line.js
