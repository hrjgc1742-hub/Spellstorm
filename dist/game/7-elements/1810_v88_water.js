/* ===== 1810_v88_water.js · 7 Elements ===== */ 'use strict';
/* ===== Water — the hold, the rain and the ultimate ===== */
const WTR88 = {
  jet: { w: 0.45, k: 0.92, push: 3.2, lift: 1.2, soak: 3, range: 25 },
  rain: { range: 40, R: [12, 18, 24], life: 12, dmg: 1.15, heal: 18, every: 2, tick: 0.5, H: 10, bot: 30 },   /* (H: how far over or under it you can stand and be under it) */
  wave: { spd: 16, len: [30, 36, 36], W: [18, 24, 24], H: [3.0, 4.0, 4.0], dmg: [30, 40, 40], soak: 4, carry: 8, lift: 3, fedDmg: 0.5, fedW: 0.3, rise: 0.35, fall: 0.6, climb: 5 },
  drg: { life: 15, hp: 260, sc: 0.42, hover: 3.2, far: 26, leash: 16, breath: { R: 11, cone: 0.42, dmg: 8, tick: 0.4, dur: 1.6, cd: 3.4, inhale: 0.65 }, bite: { R: 3.6, dmg: 18, cd: 1.6, wind: 0.35 } }
};
const WDT88 = [0.3, 1.4, 2.4], WDE88 = [0.08, 0.26, 0.45];   /* (the water dragon: the Elder Dragon's reds tinted and lit blue) */
Object.assign(WULT_EL, { wave88: ['water'], wdrg88: ['water'] });
Object.assign(WULT_NAME, { wave88: 'Tidal Wave', wdrg88: 'Water Dragon' });
Object.assign(SP.healingRain, { name: 'Healing Rain', desc: 'A 24 m rain cloud for 12 s: allies hit 15% harder and heal 18 HP; foes are soaked' });
function wet88(x, z) { return terrainH(x, z) < -0.35; }   /* (a lake, a river or the sea: all lie at the sea's level) */

/* ---------- the hold: a water jet (a stream, STREAM87) ---------- */
const WJ88 = { tick: 0.5, mana: 10, range: WTR88.jet.range, k: WTR88.jet.k, sfx: 'steam',
  name: 'Water Jet', line: 'hold 0.5 s: a jet of water for as long as you hold, 10 mana a ½ s',
  card: 'Hold your left click: it charges for 0.5 s (five dots under the crosshair). Full, a jet of water streams from your weapon to the first foe in its way, 25 m, for as long as you hold: every ½ s it hits, shoves them back and soaks them. Let go sooner: a water bolt.',
  cost: '10 mana every ½ s, and none comes back while it pours. It stops when you let go or run out of mana.' };
STREAM87.waterJet = WJ88;
Object.assign(SP.waterJet, { desc: 'Jets of water that soak foes. Hold 0.5 s: a water jet that shoves them back' });
const _wo88 = { x: 0, y: 0, z: 0 };
WJ88.ray = function (m, L) {   /* (lzRay85, with its own reach and width) */
  const o = lzFrom85(m, _wo88), A = lzAim85(m, L);
  let dx = A.x - o.x, dy = A.y - o.y, dz = A.z - o.z; const l = hyp3(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l;
  const len = o.wall ? 0.6 : rayEnd(o, dx, dy, dz, WJ88.range); let best = len, hit = null;
  for (const q of G.mages) {
    if (q === m || q.state !== 'alive' || ally(q, m) || passSummon(q, m)) continue;
    const t = segMage(o.x, o.y, o.z, dx * len, dy * len, dz * len, q, WTR88.jet.w); if (t >= 0 && t * len < best) { best = t * len; hit = q; }
  }
  L.x0 = o.x; L.y0 = o.y; L.z0 = o.z; L.dx = dx; L.dy = dy; L.dz = dz; L.len = best; L.hit = hit; L.end = !hit && len < WJ88.range - 0.2;
  L.x1 = o.x + dx * best; L.y1 = o.y + dy * best; L.z1 = o.z + dz * best;
  const t = m.tip, vis = !o.wall && t && m.pose15 && hyp3(t.x - o.x, t.y - o.y, t.z - o.z) < 2.2;
  L.vx = vis ? t.x : o.x; L.vy = vis ? t.y : o.y; L.vz = vis ? t.z : o.z;
};
WJ88.hit = function (m, L) {
  const q = L.hit, J = WTR88.jet, seen = m.isPlayer || see16(L.x1, L.z1, 150), live = !!q && q.state === 'alive';
  if (live) {
    damage(q, lzDmg85(m), m, 'waterJet', L.x1, L.y1, L.z1);
    if (q.state === 'alive') { q.soakT = Math.max(q.soakT || 0, J.soak); if (!q.isBoss && !q.isMon) knock60(q, L.dx * J.push, J.lift, L.dz * J.push); }   /* Water's edge: a shove back, soaked */
  }
  if (seen) {
    sfx('steam', m.pos);
    if (live) G.rings.push({ x: L.x1, y: groundAt(L.x1, L.z1, L.y1 + 1.5), z: L.z1, t: 0, life: 0.28, R: 1.9, col: [0.56, 0.86, 1], shock99: true });
    if (onIsle89() && (live || L.end)) gnd28(L.x1, groundAt(L.x1, L.z1, L.y1 + 1.5), L.z1, 1.4, 'wet', m);
  }
  return live ? 1 : 0;   /* (the foes it hit: the gameplay data, and a rival's patience with its jet) */
};
/* its look: a rope of water from your weapon */
WJ88.draw = function (m, L) {
  const T = G.time, g = clamp(L.t / 0.12, 0, 1), len = Math.max(0.6, L.len || 0.6) * g;
  const x0 = L.vx === undefined ? L.x0 : L.vx, y0 = L.vy === undefined ? L.y0 : L.vy, z0 = L.vz === undefined ? L.z0 : L.vz;
  const ex = L.x0 + L.dx * len, ey = L.y0 + L.dy * len, ez = L.z0 + L.dz * len;
  let ux = ex - x0, uy = ey - y0, uz = ez - z0; const ln = hyp3(ux, uy, uz) || 1; ux /= ln; uy /= ln; uz /= ln;
  beam(x0, y0, z0, ex, ey, ez, 0.66, 0.28, 0.58, 0.95, 0.17, 0, 1, true);    /* pressurized water stream with helical churning spray */
  beam(x0, y0, z0, ex, ey, ez, 0.26, 0.36, 0.72, 1, 0.64, 0, 1, true);
  beam(x0, y0, z0, ex, ey, ez, 0.08, 0.88, 0.98, 1, 0.9, 0, 1);
  if (ln > 0.5) {
    const Fb = fr79(ux, uy, uz);
    ring79(x0 + ux * 0.2, y0 + uy * 0.2, z0 + uz * 0.2, Fb, 0.44, [0.72, 0.94, 1], 0.72, false, 14);
    const segs = Math.min(20, Math.ceil(ln / 1.4));
    for (let st = 0; st < 2; st++) {
      let px = 0, py = 0, pz = 0; const ph = st * Math.PI + T * 13;
      for (let i = 0; i <= segs; i++) {
        const u = i / segs, s = u * ln, a = u * ln * 0.85 - ph, r = 0.18 + 0.14 * Math.sin(u * Math.PI);
        const qx = x0 + ux * s + (Fb[3] * Math.cos(a) + Fb[6] * Math.sin(a)) * r, qy = y0 + uy * s + (Fb[4] * Math.cos(a) + Fb[7] * Math.sin(a)) * r, qz = z0 + uz * s + (Fb[5] * Math.cos(a) + Fb[8] * Math.sin(a)) * r;
        if (i) beam(px, py, pz, qx, qy, qz, 0.055, st ? 0.88 : 0.42, st ? 0.98 : 0.78, 1, 0.58 * (1 - 0.3 * u), 0, 1);
        px = qx; py = qy; pz = qz;
      }
    }
  }
  const n = 10, ph = ((m.id | 0) * 0.137) % 1;
  for (let i = 0; i < n; i++) { const u = (T * 2.6 + i / n + ph) % 1, s = u * ln; sprite0(x0 + ux * s, y0 + uy * s, z0 + uz * s, 0.44 + 0.12 * Math.sin(i * 2.1), 0.5, 0.8, 1, 0.5 * Math.min(1, u * 8) * (1 - u * u), true, 3); }
  sprite(x0, y0, z0, 0.42, 0.55, 0.85, 1, 0.7); sprite(x0, y0, z0, 0.16, 0.95, 1, 1, 1);
  for (let k = 0; k < 2; k++) if (g >= 1 && FXR18() < 0.85) { const s = fxr83(0.15, 1) * ln; part(x0 + ux * s, y0 + uy * s, z0 + uz * s, ux * 2 + fxr83(-0.8, 0.8), fxr83(-0.2, 0.8), uz * 2 + fxr83(-0.8, 0.8), fxr83(0.35, 0.6), 0.07, 0.03, 0.55, 0.8, 1, 0.9, 9, 0.2); }
  if (g >= 1 && (L.hit || L.end)) {   /* splash crown rays & mist */
    sprite0(ex, ey, ez, 1.65 + 0.2 * Math.sin(T * 13), 0.75, 0.9, 1, 0.52, true, 3);
    for (let i = 0; i < 4; i++) { const a = T * 9 + i * (TAU / 4); ori18(ex, ey, ez, ex + Math.cos(a) * 1.1 - ux * 0.6, ey + 0.75 + Math.sin(a * 2) * 0.25, ez + Math.sin(a) * 1.1 - uz * 0.6, 0.14, 0.85, 0.97, 1, 0.72, false, 1); }
    for (let k = 0; k < 3; k++) if (FXR18() < 0.8) part(ex, ey, ez, -ux * 2.5 + fxr83(-2.5, 2.5), fxr83(1, 3.5), -uz * 2.5 + fxr83(-2.5, 2.5), fxr83(0.3, 0.55), 0.09, 0.03, 0.8, 0.92, 1, 1, 9, 0.3);
  }
};

/* ---------- the right click: Rain → Downpour → Monsoon ---------- */
function rainR88(m) { const st = m.t67 && line67(m, 'r') ? clamp(slotT67(m, 'r')[1] | 0, 1, 3) : 1; return WTR88.rain.R[st - 1]; }   /* (a size — the scroll no longer widens the rain; its heal and its +25% stay) */
function rain88(m, ax, ay, az) {   /* (cast2WaterEarth10) */
  const W = WTR88.rain, s = m.isPlayer ? groundSpot(m, ax, ay, az, W.range) : { x: m.pos.x, y: m.pos.y, z: m.pos.z };   /* (a rival rains on where it fights) */
  for (const Z of G.zones) if (Z.k === 'wrain88' && Z.owner === m && Z.life - Z.t > 1) { Z.life = Z.t + 1; Z.gone = true; }   /* (one rain a mage: the old one thins out) */
  const Z = { k: 'wrain88', key: 'healingRain', x: s.x, y: s.y, z: s.z, R: rainR88(m), t: 0, life: W.life, owner: m, tick: 0, hacc: 0, sd: rnd(0, TAU), gy: new Map() };
  G.zones.push(Z);
  if (see66(s.x, s.z, 220)) sfx('storm', s);
  return true;
}
ZK.wrain88 = (Z, dt) => {
  const o = Z.owner, W = WTR88.rain, live = o && o.state === 'alive' && !Z.gone;
  if (!live && Z.life - Z.t > 1) Z.life = Z.t + 1;   /* (its caster falls: it thins out) */
  if (!live || Z.tick > 0) return;
  Z.tick = W.tick; Z.hacc += W.tick;
  const heal = Z.hacc >= W.every; if (heal) Z.hacc -= W.every;
  for (const q of G.mages) {   /* you (and allies) under it: hit harder, and heal */
    if (q.state !== 'alive' || q.isMon || !(q === o || ally(q, o))) continue;
    if (hyp(q.pos.x - Z.x, q.pos.z - Z.z) > Z.R || Math.abs(q.pos.y - Z.y) > W.H) continue;
    q.rain88 = G.time + W.tick + 0.2;
    if (heal) heal9(q, W.heal * W.every / W.life * K99(o, 'r'));   /* (the caster's scroll) */
  }
  for (const q of foesIn16(o, Z.x, Z.y, Z.z, Z.R, W.H, true)) q.soakT = Math.max(q.soakT || 0, 1.5);   /* foes under it are soaked */
};
/* its look (v88.2, his "up top, striking below") */
function rainHash88(i, j, s) { let h = Math.imul(i * 374761393 + j * 668265263 + (s * 1e4 | 0), 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
const RAIN882W = { wx: 0.1, wz: 0.06, c: [0.66, 0.94, 0.98], w: 0.052, a: 0.8 };   /* (a crisp aqua-tinted healing rain) */
DRAW66.wrain88 = (Z) => {
  const f = clamp(Math.min(Z.t * 1.5, (Z.life - Z.t) * 1.2), 0, 1); if (f <= 0) return;
  rainFall882(Z, f, RAIN882W); rainShafts882(Z, f, Z.y + SKY882.altR, [0.42, 0.46, 0.53]);
  if (!G.paused && see66(Z.x, Z.z, 130)) {   /* mint-aqua healing motes around buffed allies + soft perimeter ripples */
    for (const q of G.mages) {
      if (q.state !== 'alive' || q.isMon || !(q === Z.owner || ally(q, Z.owner)) || hyp(q.pos.x - Z.x, q.pos.z - Z.z) > Z.R) continue;
      if (FXR18() < 0.45) { const a = fxr83(0, TAU), r = fxr83(0.3, 0.95); part(q.pos.x + Math.cos(a) * r, q.pos.y + fxr83(0.2, 1.2), q.pos.z + Math.sin(a) * r, 0, fxr83(0.8, 1.8), 0, fxr83(0.55, 0.9), 0.14, 0.03, 0.42, 1, 0.78, 0.82 * f, -0.4, 0); }
    }
    if (FXR18() < 0.35 * f) { const a = fxr83(0, TAU), px = Z.x + Math.cos(a) * Z.R * 0.95, pz = Z.z + Math.sin(a) * Z.R * 0.95; G.rings.push({ x: px, y: groundAt(px, pz, Z.y + 3) + 0.06, z: pz, t: 0, life: 0.46, R: 1.8, col: [0.48, 0.98, 0.84], shock99: true }); }
  }
};

/* ---------- the ultimate: Tidal Wave → Riptide → Water Dragon ---------- */
function waveH88(E) { const P = WTR88.wave, k = Math.min(1, E.t / P.rise), f = E.tEnd !== undefined ? Math.max(0, 1 - (E.t - E.tEnd) / P.fall) : 1; return E.H * (1 + P.fedW * E.fed) * k * f; }
function waveW88(E) { return E.W * (1 + WTR88.wave.fedW * E.fed); }
const wave88 = (m, A) => {
  const n = clamp(ults68(m).length, 1, 3), P = WTR88.wave, i = n - 1;
  let dx = (A && A.ax !== undefined ? A.ax : m.pos.x + Math.sin(m.yaw)) - m.pos.x, dz = (A && A.az !== undefined ? A.az : m.pos.z + Math.cos(m.yaw)) - m.pos.z, l = hyp(dx, dz);
  if (l < 0.5) { dx = Math.sin(m.yaw); dz = Math.cos(m.yaw); l = 1; } dx /= l; dz /= l;
  const x0 = m.pos.x + dx * 2, z0 = m.pos.z + dz * 2, y0 = groundAt(x0, z0, m.pos.y + 2);
  const E = { k: 'wave88', m, n, x0, z0, dx, dz, x: x0, z: z0, y: y0, yS: y0, d: 0, L: P.len[i], W: P.W[i], H: P.H[i], dmg: P.dmg[i] * boostK9411(m, 'x'), fed: 0, t: 0, hit: new Set(), tEnd: undefined, sd: rnd(0, TAU), life: P.len[i] / P.spd + P.fall + 1 };
  G.p66.push(E);
  if (n >= 3) wdrg88(m, E);
  if (see66(x0, z0, 220)) {
    sfx('avalanche', { x: x0, y: y0, z: z0 }); sfx('steam', m.pos);
    G.rings.push({ x: x0, y: y0, z: z0, t: 0, life: 0.48, R: 5.5, col: [0.68, 0.9, 1], shock99: true, far99: 220 });
    burst(x0, y0 + 0.5, z0, SEA78, 30, 6, 0.8, 0.3, 6, 'water');
  }
  return true;
};
Object.assign(ULT66.u16wave, { name: 'Tidal Wave', whole76: true, desc: 'A wall of water rolls 30 m the way you aim: it sweeps up every foe in its way', cast: (m, A) => wave88(m, A) });
Object.assign(ULT66.u16pool, { name: 'Riptide', desc: 'Stronger and wider; where it rolls over a lake, a river or the sea, the water joins it' });
Object.assign(ULT66.u16levi, { name: 'Water Dragon', desc: 'A dragon of water rides the wave, then fights for you for 15 s' });
FX66.wave88 = (E, dt) => {
  const m = E.m, P = WTR88.wave;
  if (E.tEnd !== undefined) return E.t < E.tEnd + P.fall;
  E.d = Math.min(E.L, E.d + P.spd * dt);
  E.x = E.x0 + E.dx * E.d; E.z = E.z0 + E.dz * E.d; const gy = groundAt(E.x, E.z, E.y + 3); E.y += (gy - E.y) * Math.min(1, dt * 10);
  if (E.n >= 2) {   /* Riptide: a lake, a river or the sea it rolls over joins it */
    let w = 0; for (let k = -2; k <= 2; k++) { const s = k / 4 * E.W * 0.5; if (wet88(E.x + E.dz * s, E.z - E.dx * s)) w++; }
    if (w) {
      const f0 = E.fed; E.fed = Math.min(1, E.fed + w / 5 * dt * 2.5);
      if (f0 < 0.04 && E.fed >= 0.04 && see66(E.x, E.z, 220)) {
        G.rings.push({ x: E.x, y: E.y, z: E.z, t: 0, life: 0.56, R: E.W * 0.55, col: [0.78, 0.95, 1], shock99: true, dbl99: true, far99: 220 });
        burst(E.x, E.y + 1, E.z, SEA78, 40, 8, 0.9, 0.35, 6, 'water'); sfx('splash60', { x: E.x, y: E.y, z: E.z });
      }
    }
  }
  const W = waveW88(E), H = waveH88(E), dmg = E.dmg * (1 + P.fedDmg * E.fed);
  if (!(hyp(E.x - E.wx16, E.z - E.wz16) < W / 2)) { E.wx16 = E.x; E.wz16 = E.z; envHit15(E.x, E.y + 1, E.z, W / 2, dmg, 'water', m); if (onIsle89() && E.y > -0.25) gnd28(E.x, E.y, E.z, Math.min(4, W * 0.25), 'wet', m); }   /* (v2.16: breaks what stands in its way + leaves soaked ground in its wake) */
  for (const q of foesIn16(m, E.x, E.y, E.z, W / 2 + 3, H + 1)) {   /* the sweep */
    const rx = q.pos.x - E.x, rz = q.pos.z - E.z, along = rx * E.dx + rz * E.dz, side = rx * E.dz - rz * E.dx;
    if (along > 1.4 || along < -3 || Math.abs(side) > W / 2 + (q.isMon ? q.hitR || 0.5 : 0.4) || E.hit.has(q)) continue;
    E.hit.add(q); damage(q, dmg, m, 'wave88', q.pos.x, q.pos.y + 1, q.pos.z); q.soakT = Math.max(q.soakT || 0, P.soak);
    if (q.state === 'alive' && !q.isBoss && !q.isMon) knock60(q, E.dx * P.carry, P.lift, E.dz * P.carry);   /* carried with it */
    EnvironmentFX18.impact({ element: 'water', x: q.pos.x, y: q.pos.y + 1.1, z: q.pos.z, radius: 1.2, count: 16, range: 140 });
  }
  if (see66(E.x, E.z, 160)) for (let k = 0; k < 3; k++) { const s = fxr83(-0.5, 0.5) * W, h = H * fxr83(0.85, 1); part(E.x + E.dz * s, E.y + h, E.z - E.dx * s, E.dx * fxr83(3, 7), fxr83(1, 4), E.dz * fxr83(3, 7), fxr83(0.5, 0.9), 0.14, 0.05, 0.85, 0.95, 1, 1, 9, 0.2); }   /* spray off its crest */
  const blocked = pointBlocked(E.x + E.dx * 1.5, E.y + 1.2, E.z + E.dz * 1.5) || gy - E.yS > P.climb;   /* (it breaks on a wall or a cliff) */
  if (E.d >= E.L || blocked) {
    E.tEnd = E.t;
    if (see66(E.x, E.z, 220)) {
      G.rings.push({ x: E.x, y: E.y, z: E.z, t: 0, life: 0.65, R: Math.max(6, W * 0.48), col: [0.76, 0.94, 1], shock99: true, dbl99: true, far99: 220 });
      for (let i = 0; i < 8; i++) { const a = E.sd + i * (TAU / 8), rr = fxr83(3.5, Math.max(5.5, W * 0.35)); G.streaks.push({ x0: E.x, y0: E.y + H * 0.35, z0: E.z, x1: E.x + Math.cos(a) * rr, y1: E.y + fxr83(2.5, H + 2.8), z1: E.z + Math.sin(a) * rr, t: 0, life: 0.32, col: i % 2 ? [0.85, 0.96, 1] : SEA78, w: 0.3 }); }
      for (let k = -3; k <= 3; k++) { const s = k / 6 * W; burst(E.x + E.dz * s, E.y + H * 0.6, E.z - E.dx * s, SEA78, 14, 7, 0.9, 0.3, 7, 'water'); } sfx('splash60', { x: E.x, y: E.y, z: E.z }); G.shake = Math.max(G.shake, clamp(1 - hyp(E.x - cam.x, E.z - cam.z) / 50, 0, 1) * 0.3);
    }
  }
};
DRAW66.wave88 = (E) => {   /* foam along its crest, spray thrown off it as it rolls; a wash of water behind it */
  const H = waveH88(E), W = waveW88(E); if (H < 0.05) return;
  const F = WAVE9414.foam, C0 = WAVE9414.crest;
  for (let k = 0; k < 20; k++) { const c = waveCol9414(E, k / 19, H, W), p = wavePt9414(E, c, C0[0], C0[1]); sprite0(p[0], p[1] + 0.06 * c.h, p[2], 1.15 + 0.55 * c.h / Math.max(1, H) + 0.3 * Math.sin(E.t * 7 + k), F[0], F[1], F[2], 0.68, true, sh18(7, (k * 0.17 + E.sd) % 1));   /* turbulent frothy crest foam */
    if (k % 2 === 0) {
      const b = wavePt9414(E, c, -0.25, 0.86); sprite0(b[0], b[1], b[2], 0.75 + 0.25 * Math.sin(E.t * 5 + k * 1.3), F[0], F[1], F[2], 0.32, true, sh18(7, (k * 0.23 + E.sd) % 1));
      const g0 = wavePt9414(E, c, 0.36, 0.08); sprite0(g0[0], g0[1] + 0.18, g0[2], 1.25 + 0.3 * Math.sin(E.t * 9 + k), F[0], F[1], F[2], 0.56, true, sh18(7, (k * 0.31 + E.sd) % 1));   /* churning ground-edge wake foam */
    } }
  for (let k = 0; k < 6; k++) { const s = (k / 5 - 0.5) * W * 0.8, b = 1.5 + 1.2 * (k % 2); sprite0(E.x + E.dz * s - E.dx * b * H * 0.6, E.y + 0.25, E.z - E.dx * s - E.dz * b * H * 0.6, 2.6, 0.35, 0.62, 0.9, 0.35 * Math.min(1, H), true, 3); }
  if (E.tEnd === undefined) for (let n = 0; n < 3; n++) {   /* spray off the crest, flung forward (the effects' dice: FXR18) */
    if (FXR18() > 0.8) continue; const c = waveCol9414(E, FXR18(), H, W), p = wavePt9414(E, c, C0[0], C0[1]), v = fxr83(3, 7), up = fxr83(2, 5), sd = fxr83(-1.5, 1.5);
    part(p[0], p[1], p[2], E.dx * v + E.dz * sd, up, E.dz * v - E.dx * sd, fxr83(0.5, 0.9), 0.28, 0.07, F[0], F[1], F[2], 0.75, 8, 0.6, 1);
  }
};
/* the wave was seven pieces of this mesh side by side */
const WAVE9414 = { cols: 18,
  P: [[-1.5, 0], [-1.2, 0.1], [-0.92, 0.23], [-0.65, 0.4], [-0.42, 0.58], [-0.22, 0.75], [-0.04, 0.89], [0.12, 0.98], [0.27, 1.0], [0.4, 0.95], [0.49, 0.84], [0.5, 0.71], [0.44, 0.61], [0.35, 0.56], [0.3, 0.46], [0.28, 0.32], [0.3, 0.16], [0.35, 0]],
  crest: [0.27, 1.0], mid: [-0.25, 0.45], deep: [0.07, 0.3, 0.55], blue: [0.16, 0.5, 0.82], light: [0.5, 0.8, 0.97], foam: [0.92, 0.97, 1], face: [0.12, 0.44, 0.7], faceDeep: [0.08, 0.32, 0.56] };
/* column u (0-1 across the wave): its base on the ground, its height and how far its crest leads */
function waveCol9414(E, u, H, W) {
  const e = 2 * u - 1, s = (u - 0.5) * W, bx = E.x + E.dz * s, bz = E.z - E.dx * s;
  const h = H * (1 - 0.4 * e * e) * (1 + 0.06 * Math.sin(E.t * 5 + s * 0.5)), fo = 0.2 * H * Math.sin(E.t * 2.2 + s * 0.3) * (1 - 0.5 * e * e);
  return { bx, bz, gy: groundAt(bx, bz, E.y + 4), h, fo };
}
/* a point of the profile (pz forward, py up, unit height) on column c, in the world */
function wavePt9414(E, c, pz, py) { const f = pz * c.h * 0.95 + c.fo; return [c.bx + E.dx * f, c.gy - 0.15 + py * c.h, c.bz + E.dz * f]; }
function waveSegCol9414(i, y, cU, t) {   /* smooth animated sea-color blend per column & height (no flat stair-stepped stripes) */
  const W = WAVE9414, rip = 0.5 + 0.5 * Math.sin(cU * 14.0 + t * 4.2 + y * 5.0), crest = smoothstep(0.76, 1.0, y);
  if (i >= 12) return [mixc(mixc(W.faceDeep, W.face, clamp(y / 0.85, 0, 1)), W.light, rip * 0.28 * y + crest * 0.3), 0.1 + 0.08 * rip];
  const deepToMid = mixc(W.deep, W.blue, smoothstep(0.0, 0.55, y));
  const midToTop = mixc(deepToMid, mixc(W.light, W.foam, 0.32 + 0.32 * rip), smoothstep(0.45, 0.96, y));
  return [mixc(midToTop, W.foam, crest * (0.55 + 0.4 * rip)), 0.12 + 0.2 * crest + 0.06 * rip];
}
function waveSurf9414(E, H, W) {
  const S = WAVE9414, P = S.P, K = S.cols, n = P.length, cols = [];
  for (let c = 0; c < K; c++) { const C = waveCol9414(E, c / (K - 1), H, W); C.u = c / (K - 1); C.p = P.map(q => wavePt9414(E, C, q[0], q[1])); cols.push(C); }
  const B = DYNT15, both = (a, b, c, col, e) => { dtri15(B, a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2], col, e); dtri15(B, a[0], a[1], a[2], c[0], c[1], c[2], b[0], b[1], b[2], col, e); };
  for (let i = 0; i + 1 < n; i++) {
    const ym = (P[i][1] + P[i + 1][1]) / 2;
    for (let c = 0; c + 1 < K; c++) {
      const [col, e] = waveSegCol9414(i, ym, (cols[c].u + cols[c + 1].u) * 0.5, E.t);
      const A = cols[c].p[i], Bq = cols[c + 1].p[i], Cq = cols[c + 1].p[i + 1], D = cols[c].p[i + 1];
      both(A, Bq, Cq, col, e); both(A, Cq, D, col, e);
    }
  }
  for (const c of [cols[0], cols[K - 1]]) {
    const M = wavePt9414(E, c, S.mid[0], S.mid[1]);
    for (let i = 0; i + 1 < n; i++) { const [col, e] = waveSegCol9414(i, (P[i][1] + P[i + 1][1]) / 2, c.u, E.t); both(M, c.p[i], c.p[i + 1], col, e); }
  }
}
SOLID15.push(far => {   /* the wave: one smooth surface (v94.14; it was seven pieces side by side) */
  if (!G.p66) return;
  for (const E of G.p66) {
    if (E.k !== 'wave88' || hyp(E.x - cam.x, E.z - cam.z) > far + 40) continue;
    const H = waveH88(E), W = waveW88(E); if (H < 0.05) continue;
    waveSurf9414(E, H, W);
  }
});

/* ---------- Water Dragon ---------- */
MON.wdrg88 = { name: 'Water Dragon', hp: WTR88.drg.hp, r: 1.5, hitY: 0, aimY: 0, speed: 11, hover: WTR88.drg.hover, aggro: 0, fly: true };
function wdrgGone88(D) { if (see66(D.pos.x, D.pos.z, 200)) { burst(D.pos.x, D.pos.y, D.pos.z, SEA78, 40, 7, 0.9, 0.3, 8, 'water'); sfx('splash60', D.pos); } }
function wdrgMouth88(D) { const s = D.sc || 1, br = D.phase === 'breath', f = br ? 2.4 : 2.05, u = br ? 0.6 : 1.26; return { x: D.pos.x + Math.sin(D.yaw) * f * s / 0.42, y: D.pos.y + u * s / 0.42, z: D.pos.z + Math.cos(D.yaw) * f * s / 0.42 }; }
function aiWdrg88(D, dt, sp) {   /* (monAI) */
  const o = D.owner, P = WTR88.drg;
  if (D.t < P.rise) { const k = D.t / P.rise; D.pos.y = D.y0 - 2.5 + (2.5 + P.hover) * (1 - (1 - k) * (1 - k)); if (see66(D.pos.x, D.pos.z, 140) && FXR18() < 0.8) part(D.pos.x + fxr83(-1.2, 1.2), D.y0 + 0.2, D.pos.z + fxr83(-1.2, 1.2), fxr83(-1.5, 1.5), fxr83(3, 7), fxr83(-1.5, 1.5), 0.8, 0.12, 0.05, 0.6, 0.85, 1, 0.9, 9, 0.2); return; }   /* (it rises out of the ground water, then it is its own: 1950) */
  if (D.t > D.life || !o || o.state !== 'alive') { D.state = 'dead'; wdrgGone88(D); return; }
  if (D.atk > 0) D.atk -= dt; if (D.brT > 0) D.brT -= dt;
  const low = D.phase === 'breath' || D.phase === 'inhale';
  D.pos.y += (D.groundY + P.hover * (low ? 0.75 : 1) - D.pos.y) * Math.min(1, dt * 3);
  if ((D.th -= dt) <= 0) { D.th = 0.4; const t = natFoe76(o, D.pos.x, D.pos.y, D.pos.z, P.far, o.ai ? o.ai.target : null); D.foe = t && hyp(t.pos.x - o.pos.x, t.pos.z - o.pos.z) < P.leash + P.far ? t : null; }
  const f = D.foe && D.foe.state === 'alive' ? D.foe : null;
  if (D.phase === 'inhale') { if (f) monFace(D, f, dt, 5); if ((D.phT -= dt) <= 0) { D.phase = 'breath'; D.phT = P.breath.dur; D.brTick = 0; } return; }
  if (D.phase === 'breath') { if (f) monFace(D, f, dt, 2.5); D.phT -= dt; if ((D.brTick -= dt) <= 0) { D.brTick = P.breath.tick; wdrgBreath88(D); } if (D.phT <= 0) { D.phase = 'fly'; D.brT = P.breath.cd; } return; }
  if (D.act) {   /* a bite: it lunges, its jaws snap */
    const A = D.act; A.t += dt; if (A.f && A.f.state === 'alive') monFace(D, A.f, dt, 8);
    if (!A.done && A.t >= P.bite.wind) { A.done = true; const q = A.f; if (q && q.state === 'alive' && hyp(q.pos.x - D.pos.x, q.pos.z - D.pos.z) < P.bite.R + (q.hitR || 0.5) + 0.6) { damage(q, P.bite.dmg * boostK9411(o, 'x'), D, 'wdrg88', q.pos.x, q.pos.y + 1, q.pos.z); q.soakT = Math.max(q.soakT || 0, 2); EnvironmentFX18.impact({ element: 'water', x: q.pos.x, y: q.pos.y + 1.1, z: q.pos.z, radius: 1, count: 12, range: 140, sound: 'bash', soundAt: q.pos }); if (see66(q.pos.x, q.pos.z, 140)) { G.rings.push({ x: q.pos.x, y: q.pos.y + 0.1, z: q.pos.z, t: 0, life: 0.34, R: 2.8, col: [0.68, 0.92, 1], shock99: true }); G.streaks.push({ x0: D.pos.x, y0: D.pos.y, z0: D.pos.z, x1: q.pos.x, y1: q.pos.y + 1.0, z1: q.pos.z, t: 0, life: 0.2, col: [0.82, 0.96, 1], w: 0.28 }); } } }
    if (A.t >= P.bite.wind + 0.35) D.act = null; return;
  }
  if (!f) { const an = D.off + o.yaw + Math.sin(D.t * 0.4) * 0.6, gx = o.pos.x + Math.sin(an) * 5, gz = o.pos.z + Math.cos(an) * 5, d = hyp(gx - D.pos.x, gz - D.pos.z); if (d > 1.5) monMove(D, gx, gz, sp * (d > 8 ? 1 : 0.5), dt); return; }
  const d = hyp(f.pos.x - D.pos.x, f.pos.z - D.pos.z);
  if (d < P.bite.R + (f.hitR || 0.5) && D.atk <= 0 && sp > 0) { D.atk = P.bite.cd; D.act = { t: 0, f, done: false }; return; }
  if (d < P.breath.R - 1.5 && D.brT <= 0 && sp > 0 && hasLOS(D.pos.x, D.pos.y, D.pos.z, f.pos.x, f.pos.y + 1.1, f.pos.z)) { D.phase = 'inhale'; D.phT = P.breath.inhale; if (see66(D.pos.x, D.pos.z, 160)) { burst(D.pos.x, D.pos.y + 0.6, D.pos.z, SEA78, 12, 4, 0.55, 0.2, 5, 'water'); sfx('splash60', D.pos); } return; }
  const ux = (f.pos.x - D.pos.x) / (d || 1), uz = (f.pos.z - D.pos.z) / (d || 1), keep = 5.5, gx = f.pos.x - ux * keep, gz = f.pos.z - uz * keep;
  if (hyp(gx - o.pos.x, gz - o.pos.z) < P.leash + P.far) monMove(D, gx, gz, sp, dt); monFace(D, f, dt, 6);
}
function wdrgBreath88(D) {   /* a cone of water from its jaws: 8 to each foe in it, soaked, pushed a little */
  const o = D.owner, B = WTR88.drg.breath, M = wdrgMouth88(D), f = D.foe;
  let dx = Math.sin(D.yaw), dz = Math.cos(D.yaw), dy = -0.35; if (f && f.state === 'alive') { dx = f.pos.x - M.x; dy = f.pos.y + 0.9 - M.y; dz = f.pos.z - M.z; }
  const l = hyp3(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l; D.bd88 = [dx, dy, dz];
  for (const q of foesIn16(o, M.x, M.y, M.z, B.R + 1.5, 8)) {
    const hy = q.isMon ? (q.hitY || 1) : 1.1, ex = q.pos.x - M.x, ey = q.pos.y + hy - M.y, ez = q.pos.z - M.z, s = ex * dx + ey * dy + ez * dz;
    if (s < 0 || s > B.R + 0.5) continue;
    const px = ex - dx * s, py = ey - dy * s, pz = ez - dz * s; if (hyp3(px, py, pz) > 0.5 + s * Math.tan(B.cone) + (q.isMon ? (q.hitR || 0.5) * 0.8 : 0.4)) continue;
    if (!hasLOS(M.x, M.y, M.z, q.pos.x, q.pos.y + hy, q.pos.z)) continue;
    damage(q, B.dmg * boostK9411(o, 'x'), D, 'wdrg88', q.pos.x, q.pos.y + hy, q.pos.z); q.soakT = Math.max(q.soakT || 0, 3);
    if (q.state === 'alive' && !q.isBoss && !q.isMon) knock60(q, dx * 1.6, 0.4, dz * 1.6);
  }
}
FX66.wdrgE88 = (E) => {   /* it drips as it flies; its breath pours */
  const D = E.D; if (D.state !== 'alive') return false; E.x = D.pos.x; E.y = D.pos.y; E.z = D.pos.z;
  if (!see66(E.x, E.z, 140)) return;
  if (FXR18() < 0.7) part(E.x + fxr83(-1, 1), E.y + fxr83(-0.3, 0.6), E.z + fxr83(-1, 1), fxr83(-0.4, 0.4), fxr83(-1, 0), fxr83(-0.4, 0.4), fxr83(0.5, 0.9), 0.1, 0.04, 0.55, 0.82, 1, 0.9, 9, 0.2);
  if (D.phase === 'breath' && D.bd88) { const M = wdrgMouth88(D), b = D.bd88; for (let k = 0; k < 3; k++) { const v = fxr83(10, 15); part(M.x, M.y, M.z, b[0] * v + fxr83(-1.8, 1.8), b[1] * v + fxr83(-1, 1.5), b[2] * v + fxr83(-1.8, 1.8), fxr83(0.45, 0.75), 0.2, 0.55, 0.6, 0.85, 1, 0.8, 5, 0.6); } }
};
DRAW66.wdrgE88 = (E) => {   /* the light of the water in it; a stream from its jaws as it breathes */
  const D = E.D; sprite(E.x, E.y + 0.4, E.z, 3.2, 0.35, 0.7, 1, 0.22);
  if (D.phase === 'breath' && D.bd88) { const M = wdrgMouth88(D), b = D.bd88, T = G.time; beam(M.x, M.y, M.z, M.x + b[0] * 9, M.y + b[1] * 9, M.z + b[2] * 9, 0.9, 0.4, 0.7, 1, 0.3, 0, 1, true); for (let i = 0; i < 3; i++) { const a = T * 7 + i * (TAU / 3), ox = Math.cos(a) * 0.45, oz = Math.sin(a) * 0.45; ori18(M.x, M.y, M.z, M.x + b[0] * 7.5 + ox, M.y + b[1] * 7.5 + ox * 0.4, M.z + b[2] * 7.5 + oz, 0.16, 0.85, 0.97, 1, 0.55, false, 1); } for (let i = 0; i < 9; i++) { const u = (T * 2.4 + i / 9) % 1, s = u * 10, w = 0.3 + s * Math.tan(WTR88.drg.breath.cone) * 0.8; sprite0(M.x + b[0] * s, M.y + b[1] * s, M.z + b[2] * s, w * 1.6, 0.55, 0.82, 1, 0.45 * (1 - u), true, 3); } sprite(M.x, M.y, M.z, 0.8, 0.6, 0.9, 1, 0.8); }
  else if (D.phase === 'inhale') { const M = wdrgMouth88(D); sprite(M.x, M.y, M.z, 0.5 + 0.6 * (1 - D.phT / WTR88.drg.breath.inhale), 0.55, 0.85, 1, 0.7); }
};
function drawWdrg88(m, u) {   /* (drawMonster): the Elder Dragon's body (drawDragon62), made of water */
  if (u.uMat) gl.uniform1f(u.uMat, MAT89.water);   /* (every surface of it water: 1940) */
  try {
    buildLM62();
    const f = Math.max(0, m.flash) / 0.12, A = m.act, life = m.life - m.t, k = Math.max(0.05, Math.min(1, m.t / 0.4, life / 0.5));
    gl.uniform3f(u.uEmit, WDE88[0] + f * 0.6, WDE88[1] + f * 0.6, WDE88[2] + f * 0.5);
    m.phase62 = m.phase; if (A && !A.done) { m.phase = 'inhale'; m.phT = 0.65 * (1 - clamp(A.t / WTR88.drg.bite.wind, 0, 1)); }   /* (a bite: the jaws open as for a breath) */
    drawDragon62(m, u, k, WDT88, 6.5);
    m.phase = m.phase62;
  } finally { if (u.uMat) gl.uniform1f(u.uMat, 0); }
}

//# sourceURL=game/7-elements/1810_v88_water.js
