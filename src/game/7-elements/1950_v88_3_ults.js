/* ===== 1950_v88_3_ults.js · 7 Elements ===== */ 'use strict';
/* ===== Four ultimates reworked ===== */
/* ---------- WATER: the dragon on its own ---------- */
WTR88.drg.rise = 0.7;
function wdrg88(m, E) {
  for (const q of G.mons) if (q.kind === 'wdrg88' && q.owner === m && q.state === 'alive') { q.state = 'dead'; wdrgGone88(q); }
  const P = WTR88.drg, s = Math.sin(m.yaw), c = Math.cos(m.yaw), x = m.pos.x + c * 3.2 + s * 1.5, z = m.pos.z - s * 3.2 + c * 1.5;   /* (at your right shoulder, a step ahead) */
  const D = makeMonster('wdrg88', x, z, { x, z });
  Object.assign(D, { owner: m, wtr88: true, sc: P.sc, hitR: 1.5, life: P.life, foe: null, th: 0, atk: 0.6, brT: 0.8, act: null, phase: 'fly', phT: 0, brTick: 0, yaw: m.yaw, off: (m.id || 0) * 1.7, name: m.isPlayer ? 'Your water dragon' : `${m.name}'s water dragon` });
  D.hp = D.maxHp = P.hp * boostK9411(m, 'x');
  D.y0 = groundAt(D.pos.x, D.pos.z, m.pos.y + 3); D.pos.y = D.y0 - 2.5;
  G.p66.push({ k: 'wdrgE88', D, x: D.pos.x, y: D.pos.y, z: D.pos.z, t: 0 });
  if (see66(D.pos.x, D.pos.z, 220)) {
    G.rings.push({ x: D.pos.x, y: D.y0, z: D.pos.z, t: 0, life: 0.58, R: 5.8, col: [0.62, 0.88, 1], shock99: true, dbl99: true, far99: 220 });
    for (let i = 0; i < 6; i++) { const a = i * (TAU / 6) + FXR18() * 0.3; G.streaks.push({ x0: D.pos.x + Math.cos(a) * 0.9, y0: D.y0 + 0.3, z0: D.pos.z + Math.sin(a) * 0.9, x1: D.pos.x + Math.cos(a) * 2.6, y1: D.y0 + fxr83(4.2, 7.2), z1: D.pos.z + Math.sin(a) * 2.6, t: 0, life: 0.34, col: [0.76, 0.94, 1], w: 0.28 }); }
    burst(D.pos.x, D.y0 + 0.3, D.pos.z, SEA78, 46, 9, 0.9, 0.3, 8, 'water'); sfx('splash60', { x: D.pos.x, y: D.y0, z: D.pos.z });
  }
  return D;
}
Object.assign(ULT66.u16levi, { desc: 'A dragon of water bursts up beside you as the wave rises and fights on its own for 15 s' });

/* ---------- ICE: the field round you ---------- */
Object.assign(WULT_EL, { snow949: ['frost'] }); Object.assign(WULT_NAME, { snow949: 'Snowfield' });
SKY882.snow = [0.6, 0.64, 0.72];
const iceField89 = (m, A) => {
  const U = ICE87.ult, y = groundAt(m.pos.x, m.pos.z, m.pos.y + 3);
  for (const e of G.p66) if (e.k === 'iceF89' && e.m === m && !e.end) e.end = e.t;
  const g = groundSpot(m, A.ax, A.ay, A.az, 45);
  G.p66.push({ k: 'iceF89', m, key: A.key, x: m.pos.x, y, z: m.pos.z, x0: m.pos.x, y0: y, z0: m.pos.z, R: U.R, t: 0, n: ults68(m).length, sp: [], pulseCd: 0.25, pvTap: false, sd: FXR18(), end: 0, gs: [], hitW: new Set(), acc: 0 });
  if (see66(m.pos.x, m.pos.z, 220)) {
    G.rings.push({ x: m.pos.x, y, z: m.pos.z, t: 0, life: U.wave + 0.14, R: U.R * 1.05, col: FRW76, shock99: true, dbl99: true, far99: 220 });
    sfx('blizzard', m.pos); sfx('frost', m.pos); G.shake = Math.max(G.shake, clamp(1 - hyp(m.pos.x - cam.x, m.pos.z - cam.z) / 50, 0, 1) * 0.3);
  }
};
/* Q re-tap while Snow Field is active: ice spike attack on every nearby foe (5 s cooldown per tap) */
function iceFieldTap99(m, E) {
  const U = ICE87.ult;
  if (!E || E.end || m.state !== 'alive') return false;
  if (E.pulseCd > 0) { if (m.isPlayer) { shake78('ult'); sfx('denied'); } return false; }
  E.pulseCd = U.tapCd;
  m.castT = 0.35;
  pushNoise97(m.pos.x, m.pos.z, 1.0, m);
  const foes = foesIn16(m, E.x, E.y, E.z, E.R + 2, 8);
  if (foes.length) {
    for (const q of foes) {
      const sy = groundAt(q.pos.x, q.pos.z, q.pos.y + 2);
      chill76(q, m);
      damage(q, U.tapDmg, m, E.key, q.pos.x, q.pos.y + 1.0, q.pos.z);
      if (q.state === 'alive' && !q.isBoss) knock60(q, 0, U.tapToss, 0);
      G.spikes.push({ x: q.pos.x, y: sy, z: q.pos.z, t: 0, life: 1.5, yaw: FXR18() * TAU, s: 1.9 });
      if (see66(q.pos.x, q.pos.z, 180)) EnvironmentFX18.visual(() => {
        G.rings.push({ x: q.pos.x, y: sy, z: q.pos.z, t: 0, life: 0.42, R: U.tapR * 1.4, col: FRW76, shock99: true, far99: 180 });
        for (let i = 0; i < 4; i++) { const a = FXR18() * TAU; G.streaks.push({ x0: q.pos.x, y0: sy + 0.3, z0: q.pos.z, x1: q.pos.x + Math.cos(a) * 2.2, y1: sy + fxr83(2.2, 4.2), z1: q.pos.z + Math.sin(a) * 2.2, t: 0, life: 0.28, col: FRW76, w: 0.22 }); }
        chunks18(q.pos.x, sy + 0.6, q.pos.z, 1.0, 7, 'shard', FRC76, FRW76, 0.55, 0.24);
        snowPuff949(q.pos.x, sy + 0.2, q.pos.z, 14, 3.2, 3.2, 1.1);
      });
    }
  } else {
    /* visible frost-spike ring with snow puffs & ice shards even when no foe is inside */
    for (let i = 0; i < 6; i++) {
      const a = E.sd * 7 + i / 6 * TAU, r = 5.2, x = E.x + Math.cos(a) * r, z = E.z + Math.sin(a) * r, sy = groundAt(x, z, E.y + 3);
      G.spikes.push({ x, y: sy, z, t: 0, life: 1.2, yaw: a, s: 1.65 });
      if (see66(x, z, 170)) { chunks18(x, sy + 0.5, z, 0.65, 4, 'shard', FRC76, FRW76, 0.45, 0.2); snowPuff949(x, sy + 0.15, z, 7, 2.2, 2.0, 0.8); }
    }
  }
  if (see66(E.x, E.z, 220)) {
    G.rings.push({ x: E.x, y: E.y, z: E.z, t: 0, life: 0.54, R: E.R * 0.72, col: FRC76, shock99: true, dbl99: true, far99: 220 });
    flash(E.x, E.y + 2.5, E.z, 16, FRC76, 1.6);
    sfx('avalanche', E); sfx('frost', E);
    G.shake = Math.max(G.shake, clamp(1 - hyp(E.x - cam.x, E.z - cam.z) / 55, 0, 1) * 0.45);
  }
  return true;
}
function inField949(E, q) { const dy = q.pos.y - E.y; return hyp(q.pos.x - E.x, q.pos.z - E.z) <= E.R && dy <= 1.6 && dy >= -2.0; }
FX66.iceF89 = (E, dt) => {
  const U = ICE87.ult, m = E.m;
  if (!E.end && (E.t >= U.life || m.state !== 'alive')) E.end = E.t;
  if (E.pulseCd > 0) E.pulseCd = Math.max(0, E.pulseCd - dt);
  if (E.t <= U.wave + dt) {
    const w = U.R * Math.min(1, E.t / U.wave);
    for (const q of foesIn16(m, E.x0, E.y0, E.z0, w + 0.6, 6)) {
      if (E.hitW.has(q)) continue; E.hitW.add(q);
      const k = 1 - 0.5 * clamp(hyp(q.pos.x - E.x0, q.pos.z - E.z0) / U.R, 0, 1);
      chill76(q, m);
      damage(q, U.hit * k, m, E.key, q.pos.x, q.pos.y + 1.1, q.pos.z);
    }
  } else if (!E.end) { const k = Math.min(1, dt * U.follow); E.x += (m.pos.x - E.x) * k; E.z += (m.pos.z - E.z) * k; E.y += (groundAt(E.x, E.z, m.pos.y + 3) - E.y) * k; }
  if (!E.end && E.t > U.wave * 0.5 && (E.acc += dt) >= U.tick) {
    E.acc -= U.tick;
    for (const q of G.mages) { if (q === m || q.state !== 'alive' || ally(q, m) || !inField949(E, q)) continue; chill76(q, m); damage(q, U.dmg, m, 'snow949', q.pos.x, q.pos.y + 0.3, q.pos.z); }
  }
  /* bot re-tap & Play-menu preview showcase */
  if (!E.end && E.pulseCd <= 0) {
    if (m.isBot && m.state === 'alive' && foesIn16(m, E.x, E.y, E.z, E.R + 1.5, 8).length) iceFieldTap99(m, E);
    else if (!inGame() && typeof PV57 === 'object' && PV57.k === 'q' && !E.pvTap && E.t >= 1.5) { E.pvTap = true; iceFieldTap99(m, E); }
  }
  if (E.end) return E.t < E.end + 1.6;
};
Object.assign(ULT66.u10iceage, { range: 45, near: 12, desc: 'Creates a snow field (12 m) for 10 s that slows nearby foes by 20% and deals 4/s (2 every ½ s). Tap Q again to strike all nearby foes with ice spikes (5 s CD per tap)', cast: iceField89 });
Object.assign(ULT66.u10winter, { desc: 'Re-tapping Q unleashes ice spikes on every nearby foe for 28 damage and a toss (5 s CD per tap)' });
Object.assign(ULT66.u10yeti, { desc: 'Repeat Q ice bursts until the 10 s snow field ends' });
DRAW66.iceF89 = (E) => {
  if (!see66(E.x, E.z, 200)) return;
  const U = ICE87.ult, out = E.end ? clamp(1 - (E.t - E.end) / 1.6, 0, 1) : 1, w = U.R * Math.min(1, E.t / U.wave), th = 0.72 + 0.24 * clamp((E.t - U.wave) / U.gather, 0, 1);
  snowCover949(E, E.x, E.y, E.z, Math.max(0.6, w * 1.04), th * out, 'hs', E.sd);
  if (E.t < U.wave + 0.2) {
    const k = Math.min(1, (U.wave + 0.2 - E.t) / 0.35), v = U.R / U.wave * 0.6, n = G.paused ? 0 : 28;
    for (let i = 0; i < n; i++) {
      if (FXR18() > 0.85 * k) continue;
      const a = fxr83(0, TAU), x = E.x0 + Math.cos(a) * w, z = E.z0 + Math.sin(a) * w, gy = groundAt(x, z, E.y0 + 3), sp = fxr83(0.6, 1);
      vp89(x, gy + fxr83(0.1, 1.1), z, Math.cos(a) * v * sp, fxr83(0.3, 1.6), Math.sin(a) * v * sp, fxr83(0.5, 0.9), fxr83(0.1, 0.18), 0.08, FLAKE949, null, 0.95, 1.8, 1.8, 8, false, 0, PF_FLUT | PF_GND);
    }
  }
  snowFall89(E, E.end ? out : Math.min(1, E.t * 1.5));
  if (!G.paused && out > 0.15 && E.t > U.wave * 0.6) {   /* rim mist & frost gusts so the 12 m field boundary reads on bright terrain */
    for (let i = 0; i < 2; i++) if (FXR18() < 0.7) {
      const a = fxr83(0, TAU), x = E.x + Math.cos(a) * E.R * 0.96, z = E.z + Math.sin(a) * E.R * 0.96, gy = groundAt(x, z, E.y + 3);
      vp18(x, gy + 0.28, z, -Math.sin(a) * 1.8, fxr83(0.18, 0.6), Math.cos(a) * 1.8, 0.75, 0.48, 1.05, C18.mist, C18.mistEnd, 0.26 * out, -0.15, 0.9, 7, true, 0, PF_CURL);
    }
  }
};
function snowFall89(E, f) {
  if (f < 0.02) return;
  const T = G.time, top = E.y + 12, dc = hyp(cam.x - E.x, cam.z - E.z), kk = dc > E.R - 4 ? (E.R - 4) / (dc || 1) : 1, cx = E.x + (cam.x - E.x) * Math.max(0, kk), cz = E.z + (cam.z - E.z) * Math.max(0, kk);
  const RR = Math.min(E.R + 2, VISUAL_PROFILE.snowRadius), g = 1.6, i0 = Math.floor((cx - RR) / g), i1 = Math.floor((cx + RR) / g), j0 = Math.floor((cz - RR) / g), j1 = Math.floor((cz + RR) / g), sd = E.sd * 97;
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (let q = 0; q < 2; q++) {
    const h1 = rainHash88(i + 29 * q, j, sd); if (h1 > f * 0.95) continue;
    const x0 = (i + rainHash88(j, i + 29 * q, sd)) * g, z0 = (j + rainHash88(i + 13 + 29 * q, j - 7, sd)) * g;
    if (hyp(x0 - cx, z0 - cz) > (q ? RR * 0.6 : RR) || hyp(x0 - E.x, z0 - E.z) > E.R + 2) continue;
    const fall = 12 / (1.6 + 0.8 * h1), ph = (T / fall + h1 * 5.1) % 1, y = top - ph * 12.4;
    const sw = Math.sin(T * 1.3 + h1 * 20) * 0.5, x = x0 + sw, z = z0 + Math.cos(T * 1.1 + h1 * 17) * 0.4;
    if (y > E.y - 0.3) sprite0(x, y, z, 0.07 + 0.05 * h1, 0.95, 0.97, 1, 0.85, true, 8);
  }
}

/* ---------- DARK: the wave of darkness, fading, then the dead ---------- */
Object.assign(SHD76.dome, { wave: 0.7, fade: 1.4, pool: 0.22 });
Object.assign(SHD76.und, { first: 0.5, gap: 0.16 });
function wave89(E) { return SHD76.dome.R * Math.min(1, E.t / SHD76.dome.wave); }   /* how far the darkness has rolled */
const DSTAIN89 = [0.05, 0.02, 0.08];
function groundDisc89(E, x, y, z, R, r, g, b, a, key) {   /* a soft dark disc on the ground (the effects' blended layer), its heights kept */
  const n = 8, st = 2 * R / n, F = FXB; let o = fxBn;
  if (a < 0.01 || o + 60 * n * n > F.length) return;
  let H = E[key]; if (!H || H.R !== R || Math.abs(H.x - x) + Math.abs(H.z - z) > 0.4) { H = E[key] = { R, x, z, h: new Float32Array((n + 1) * (n + 1)) }; for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { const px = x - R + i * st, pz = z - R + j * st; H.h[j * (n + 1) + i] = Math.max(groundAt(px, pz, y + 2), terrainH(px, pz)) + 0.12; } }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const xa = x - R + i * st, za = z - R + j * st, xb = xa + st, zb = za + st, h = H.h, ya = h[j * (n + 1) + i], yb = h[j * (n + 1) + i + 1], yc = h[(j + 1) * (n + 1) + i + 1], yd = h[(j + 1) * (n + 1) + i];
    const u0 = (xa - x) / R, v0 = (za - z) / R, u1 = (xb - x) / R, v1 = (zb - z) / R;
    fxV(F, o, xa, ya, za, r, g, b, a, u0, v0, 3); fxV(F, o + 10, xb, yb, za, r, g, b, a, u1, v0, 3); fxV(F, o + 20, xb, yc, zb, r, g, b, a, u1, v1, 3);
    fxV(F, o + 30, xa, ya, za, r, g, b, a, u0, v0, 3); fxV(F, o + 40, xb, yc, zb, r, g, b, a, u1, v1, 3); fxV(F, o + 50, xa, yd, zb, r, g, b, a, u0, v1, 3); o += 60;
  }
  fxBn = o;
}
DRAW66.dome76 = (E) => {   /* the wave rolling out, its darkness on the ground thinning to a faint pool round you; motes rising */
  if (!see66(E.x, E.z, 160)) return;
  const D = SHD76.dome, end = E.end ? clamp(1 - (E.t - E.end) / D.fade, 0, 1) : 1, w = wave89(E), rolled = Math.min(1, E.t / D.wave);
  const deep = E.t < D.wave ? 0.7 : lerp(0.7, D.pool, clamp((E.t - D.wave) / D.fade, 0, 1));
  if (w > 0.5) groundDisc89(E, E.x, E.y, E.z, w * 1.12, DSTAIN89[0], DSTAIN89[1], DSTAIN89[2], deep * end, 'gh');
  if (E.t < D.wave + 0.35) {   /* the wave's crest: a low wall of black smoke rolling out, thinning as it slows */
    const k = clamp(1 - (E.t - D.wave) / 0.35, 0, 1) * Math.min(1, E.t * 6), n = 28;
    for (let i = 0; i < n; i++) { const a = i / n * TAU + E.sd, x = E.x + Math.cos(a) * w, z = E.z + Math.sin(a) * w, y = groundAt(x, z, E.y + 3), s = 1.2 + 0.6 * Math.sin(i * 2.3 + E.t * 7);
      sprite0(x, y + 0.45 + 0.2 * Math.sin(i * 1.7), z, s, 0.05, 0.02, 0.08, 0.72 * k, true, sh18(7, (i * 0.13 + E.sd) % 1)); sprite0(x, y + 0.24, z, s * 0.75, 0.4, 0.14, 0.65, 0.28 * k, false, 0); }
  }
  if (!G.paused && E.t < D.wave + 0.2) {   /* the wave's front: black smoke rolling out low along the ground */
    const n = 14; for (let i = 0; i < n; i++) if (FXR18() < 0.75) {
      const a = i / n * TAU + fxr83(-0.2, 0.2), x = E.x + Math.cos(a) * w, z = E.z + Math.sin(a) * w, y = groundAt(x, z, E.y + 3);
      part(x, y + fxr83(0.1, 0.6), z, Math.cos(a) * fxr83(5, 9) * (1 - rolled * 0.6), fxr83(0.2, 1.4), Math.sin(a) * fxr83(5, 9) * (1 - rolled * 0.6), fxr83(0.6, 1.1), fxr83(0.6, 1), fxr83(1.4, 2.2), 0.06, 0.02, 0.1, 0.85, -0.2, 1.6, false);
    }
  }
  if (!G.paused && FXR18() < 0.5 * end * (E.t > D.wave ? 1 : 0)) { const a = fxr83(0, TAU), r = Math.sqrt(FXR18()) * E.R * 0.95, x = E.x + Math.cos(a) * r, z = E.z + Math.sin(a) * r; part(x, groundAt(x, z, E.y + 3) + 0.1, z, 0, fxr83(0.5, 1.2), 0, fxr83(1.5, 2.4), 0.35, 0.8, 0.08, 0.03, 0.12, 0.55, -0.15, 0.2, true); }
  if (!G.paused && end > 0.1 && E.t > D.wave * 0.7) {   /* perimeter void smoke wisps so the 24 m zone remains readable after initial wave */
    for (let i = 0; i < 6; i++) {
      const a = E.sd + E.t * 0.28 + i * (TAU / 6), px = E.x + Math.cos(a) * E.R * 0.96, pz = E.z + Math.sin(a) * E.R * 0.96, gy = groundAt(px, pz, E.y + 3);
      sprite0(px, gy + 0.42 + 0.14 * Math.sin(E.t * 2.1 + i), pz, 1.45, 0.06, 0.02, 0.11, 0.44 * end, true, sh18(7, (E.sd + i * 0.17) % 1));
    }
  }
};
Object.assign(ULT66.u13dark, { desc: 'Darkness follows you for 15 s: deepening damage, up to 6 undead rising 3 s after falling, and the Void Lich King' });

/* ---------- LIGHT: Judgement at every step ---------- */
Object.assign(WULT_EL, { jsword89: ['light'] }); Object.assign(WULT_NAME, { jsword89: 'Sword of Light' });
function lightTargets94(m, n) { const J = LG88.jd, k = J.max[clamp(n | 0, 1, 3) - 1]; return G.mages.filter(q => q !== m && q.state === 'alive' && !q.isMon && !ally(q, m) && !(q.jdGrace88 > G.time) && hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z) <= J.range).sort((a, b) => hyp(a.pos.x - m.pos.x, a.pos.z - m.pos.z) - hyp(b.pos.x - m.pos.x, b.pos.z - m.pos.z)).slice(0, k); }
function judge89(m, A) {
  const n = ults68(m).length, J = LG88.jd;
  if (m.jd88 > G.time) return false;
  judgeStart88(m);   /* (3 s rooted and silent under the column; every screen warned) */
  const E = G.p66[G.p66.length - 1]; if (E && E.k === 'judge88' && E.m === m) { E.n89 = n; E.suns = new Map(); E.targets94 = lightTargets94(m, n); E.shield94 = 0; }
  m.jdShield94 = 0; if (m.dist < 120 || m.isPlayer) { burst(m.pos.x, m.pos.y + 1.2, m.pos.z, SUN88, 30, 4, 0.6, 0.25, -2, 'light'); sfx('holy', m.pos); }
  return true;
}
FX66.judge88 = (E) => {
  const m = E.m, J = LG88.jd;
  if (m.state !== 'alive') { m.jd88 = 0; m.jdShield94 = 0; if (see66(E.x, E.z, 200)) burst(E.x, E.y + 2, E.z, SUN88, 30, 6, 0.6, 0.2, 2); return false; }   /* (fallen: it fails) */
  E.x = m.pos.x; E.y = m.pos.y; E.z = m.pos.z;
  if (E.t < J.cast) { const cap = J.aegis[clamp((E.n89 || 1) | 0, 1, 3) - 1] || 0; if (cap > 0) { const target = cap * clamp(E.t / J.cast, 0, 1), add = target - (E.cap94 || 0); if (add > 0) { m.jdShield94 += add; E.cap94 = target; } } E.shield94 = m.jdShield94; return; }   /* (Phase I: no shield) */
  m.jd88 = 0; m.jdShield94 = 0; const n = E.n89 || 3;
  for (const q of (E.targets94 || [])) {
    if (q === m || q.state !== 'alive' || q.isMon || ally(q, m) || q.jdGrace88 > G.time || hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z) > J.range) continue;
    q.jdGrace88 = G.time + J.grace; damage(q, J.dmg, m, 'judge88', q.pos.x, q.pos.y + 1.2, q.pos.z); if (q === G.player) G.judgeFx88 = G.time;   /* (a white flash on your screen) */
    if (see66(q.pos.x, q.pos.z, 220)) {
      G.p66.push({ k: 'judgeHit88', x: q.pos.x, y: q.pos.y, z: q.pos.z, t: 0, life: 0.9 });
      G.rings.push({ x: q.pos.x, y: q.pos.y + 0.1, z: q.pos.z, t: 0, life: 0.48, R: 4.6, col: WHITE88, shock99: true, far99: 220 });
      for (let i = 0; i < 6; i++) { const a = i * (TAU / 6) + FXR18() * 0.3; G.streaks.push({ x0: q.pos.x + Math.cos(a) * 0.4, y0: q.pos.y + 0.4, z0: q.pos.z + Math.sin(a) * 0.4, x1: q.pos.x + Math.cos(a) * 3.0, y1: q.pos.y + fxr83(5, 11), z1: q.pos.z + Math.sin(a) * 3.0, t: 0, life: 0.38, col: i % 2 ? WHITE88 : SUN88, w: 0.28 }); }
      burst(q.pos.x, q.pos.y + 1, q.pos.z, SUN88, 20, 6, 0.5, 0.2, 2);
    }
    if (n >= 2) G.p66.push({ k: 'jsword89', m, q, x: q.pos.x, y: q.pos.y + J.swH, z: q.pos.z, gy: q.pos.y, t: -J.gap, hit: false, yaw: FXR18() * TAU });
  }
  sfx('bigboom', E); sfx('holy', E);
  return false;
};
FX66.jsword89 = (E) => {   /* the sword of light falls on its foe and stands a moment */
  const J = LG88.jd, q = E.q; if (E.t < 0) return;
  if (!E.hit) {
    if (q && q.state === 'alive') { E.x = q.pos.x; E.z = q.pos.z; E.gy = q.pos.y; }
    const f = clamp(E.t / J.fall, 0, 1); E.y = E.gy + J.swH * (1 - f * f) + 2.2 * f * f;
    if (f >= 1) { E.hit = true; E.t0 = E.t; if (q && q.state === 'alive') damage(q, J.sword, E.m, 'jsword89', q.pos.x, q.pos.y + 1.2, q.pos.z);
      if (see66(E.x, E.z, 220)) {
        flash(E.x, E.gy + 3, E.z, 26, WHITE88, 3); burst(E.x, E.gy + 0.4, E.z, SUN88, 40, 10, 0.6, 0.3, 4);
        G.rings.push({ x: E.x, y: E.gy, z: E.z, t: 0, life: 0.56, R: 6.4, col: SUN88, shock99: true, dbl99: true, far99: 220 });
        chunks18(E.x, E.gy + 0.2, E.z, 1.4, 8, 'rock', C18.dust, C18.dustEnd, 0, 0.32);
        if (onIsle89() && E.gy > -0.3) scar48(E.x, E.z, 3.2, 'sun', 14);
        for (let i = 0; i < 8; i++) { const a = E.yaw + i * (TAU / 8); G.streaks.push({ x0: E.x, y0: E.gy + 0.8, z0: E.z, x1: E.x + Math.cos(a) * fxr83(4.2, 7.2), y1: E.gy + fxr83(3.0, 6.8), z1: E.z + Math.sin(a) * fxr83(4.2, 7.2), t: 0, life: 0.36, col: i % 2 ? WHITE88 : SUN88, w: 0.32 }); }
        G.shake = Math.max(G.shake, clamp(1 - hyp(E.x - cam.x, E.z - cam.z) / 70, 0, 1) * 0.5); sfx('holy', E);
      } }
    return;
  }
  return E.t - E.t0 < 1.4;
};
DRAW66.jsword89 = (E) => { if (E.t < 0 || !see66(E.x, E.z, 220)) return; const k = E.hit ? clamp(1 - (E.t - E.t0) / 1.4, 0, 1) : 1; sprite(E.x, E.y + 3, E.z, 5, 1, 0.9, 0.55, 0.3 * k); if (!E.hit) pillar88(E.x, E.y + 4, E.z, E.y + 20, 1.2, 0.5); };
SOLID15.push(far => { if (!G.p66) return; for (const E of G.p66) { if (E.k !== 'jsword89' || E.t < 0 || hyp(E.x - cam.x, E.z - cam.z) > far) continue; const k = E.hit ? clamp(1 - (E.t - E.t0) / 1.4, 0, 1) : 1; instYaw15('lsword88', E.x, E.y, E.z, LG88.jd.swS * (0.4 + 0.6 * k), E.yaw, 0, 0, [1, 0.95, 0.82], 0.85 * k + 0.15, 1, 1, 1); } });
Object.assign(ULT66.u14holy, { name: 'Judgement', near: 0, desc: 'Call Judgement for 3 s (110 Aegis shield): pillars hit up to 6 foes within 180 m (40) plus falling swords (40)', cast: judge89 });
Object.assign(ULT66.u14wings, { name: 'Sword of Light', desc: 'The 5 nearest are marked and a sword of light falls on each too: 40 more. A shield rises round you to 80 while you call it' });
Object.assign(ULT66.u14angel, { name: 'Aegis', desc: 'The 6 nearest are marked; the shield rises to 110 while you call it' });
//# sourceURL=game/7-elements/1950_v88_3_ults.js
