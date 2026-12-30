/* ===== 1080_v76_10_storm-rodzell-s-line.js · 7 Elements ===== */ 'use strict';
/* ===== Electric — reworked: Shock passive, Thunder Strike / Sky Lightning, Energize, 10 s Thunderstorm ===== */
const SHOCK99 = { max: 5, perStack: 0.02, dur: 6, shareR: 6 };
const EN88 = { dur: 6, mana: 0.5, cost: 1.0, run: 0.1, dmg: 0, res: 0 };
const TS88 = { R: 12, R2: 18, dur: 10, aim: 0.75, rnd: 0.5, hit: 4, hit2: 5, hitR: 2.4, warn: 0.35, follow: 6,
  zFirst: 1.2, zEvery: 3, zEvery3: 2.0, zRetry: 0.5, zStrike: 3.5, zStay: 1, zR: 4, zHit: 10.5 };
const SPR88 = { n: 3, nC: 3, gap: 0.09, spd: 75, life: 0.95, dmg: 8, r: 0.35, fan: 0.016 };   /* (75 m/s: you see them fly — 71 m) */
const SKY76 = [0.86, 0.9, 1];   /* (a strike's light) */
const ZEUS88 = [1, 0.96, 0.62], RAIN882T = { wx: 0.04, wz: 0.02, c: [0.74, 0.8, 0.92], w: 0.026, a: 0.42 };   /* (its rain: near-vertical gentle fall, soft blue-grey) */
const NOCHG88 = { overcharge: 1 };   /* a right click that doesn't charge (holdCastCore, botWantsCharge) */
Object.assign(WULT_EL, { tspear88: ['storm'], zeus88: ['storm'] }); Object.assign(WULT_NAME, { tspear88: 'Thunder Spear', zeus88: 'Zeus Bolt' });
SP.overcharge.name = 'Energize'; SP.overcharge.desc = 'For 6 s: +50% mana regen and +10% movement speed (15 s CD)';
Object.assign(SP.spark, { name: 'Thunder Strike', desc: 'Tap: shoots Thunder Strike. Hold 0.5 s: calls down lightning from above on the enemy location' });

/* ---------- left click: Surge and Rapid ---------- */
/* step 4 of damage (lineMul76): Surge's 30% (a Spark or a Thunderbolt) */
function stormMul76() { return 1; }   /* Surge's +30% is in the Spark's own number now */
/* the Spark's hitbox (castSlotCore) and its cooldown (lcd88) */
function sparkR88(m) { return 0.3 + (m && m.load && m.load.basic === 'spark' && line67(m, 'l') ? lineNum76(m, 'l', 'hb') : 0); }
function lcd88(m, id) {   /* a left click's cooldown factor from its line: Rapid (Electric), Wind's steps */
  if (!m || !m.t67 || !m.load || id !== m.load.basic || !line67(m, 'l')) return 1;
  if (id === 'spark') return 1 - Math.min(0.6, lineNum76(m, 'l', 'fast'));
  if (id === 'windBlade') return windCd88(m);
  return 1;
}
function lck88(m, id) { return id === 'windBlade' && m && m.load && id === m.load.basic ? windMana88(m) : 1; }   /* a tap's mana from its line: Wind's Step I blade costs 75% */

/* ---------- the hold: Thunderbolt, or Thunder Spears while Energetic (chargedSpellCore) ---------- */
function sparkHold88(m, o, dx, dy, dz, M, c) {
  sparkSkyStrike99(m, o.x + dx * 28, o.y + dy * 28, o.z + dz * 28, M, c, o, dx, dy, dz);
}
/* Hold L: calls down a thick lightning bolt from high above onto the aimed enemy or ground location */
function sparkSkyStrike99(m, ax, ay, az, M, c, o, dx, dy, dz) {
  const s = groundSpot(m, ax, ay, az, 55);
  let tx = s.x, tz = s.z, ty = groundAt(tx, tz, s.y + 3), bd = 4.5;
  for (const q of G.mages) {
    if (q === m || q.state !== 'alive' || ally(q, m) || passSummon(q, m)) continue;
    const d = hyp(q.pos.x - s.x, q.pos.z - s.z);
    if (d < bd) { bd = d; tx = q.pos.x; tz = q.pos.z; ty = groundAt(tx, tz, q.pos.y + 2); }
  }
  const top = ty + 52, dmg = 11 * M * (1 + 2 * c), rad = 2.8 + 0.6 * c;
  let hit = null, hd = 1e9;
  for (const q of foesIn16(m, tx, ty, tz, rad, 6)) {
    const d = hyp(q.pos.x - tx, q.pos.z - tz);
    if (d < hd) { hd = d; hit = q; }
  }
  if (hit) damage(hit, dmg, m, 'spark', hit.pos.x, hit.pos.y + 1.1, hit.pos.z);
  if (see66(tx, tz, 220)) {
    skyBolt882(tx, ty + 0.05, tz, top, 1.35 + 0.9 * c, 0.34);
    G.bolts.push({ pts: [tx + fxr83(-1.4, 1.4), top * 0.45 + ty * 0.55, tz + fxr83(-1.4, 1.4), tx, ty + 0.1, tz], t: 0, life: 0.24, seed: Math.floor(FXR18() * 1e5), w: 0.9 });
    G.rings.push({ x: tx, y: ty, z: tz, t: 0, life: 0.44, R: rad * 1.75, col: ZEUS88, shock99: true, dbl99: c > 0.5, far99: 220 });
    for (let i = 0; i < 5; i++) {
      const a = FXR18() * TAU, rr = fxr83(rad * 0.8, rad * 1.65), ex = tx + Math.cos(a) * rr, ez = tz + Math.sin(a) * rr;
      G.bolts.push({ pts: [tx, ty + 0.3, tz, tx + Math.cos(a) * rr * 0.5 + fxr83(-0.4, 0.4), ty + fxr83(0.15, 0.7), tz + Math.sin(a) * rr * 0.5 + fxr83(-0.4, 0.4), ex, groundAt(ex, ez, ty + 2) + 0.08, ez], t: 0, life: 0.2, seed: Math.floor(FXR18() * 1e5), w: 0.55 });
    }
    if (onIsle89() && ty > -0.3) scar48(tx, tz, rad * 0.75, 'shock', 10);
    chunks18(tx, ty + 0.2, tz, 0.9, 6, 'rock', C18.dust, C18.dustEnd, 0, 0.26);
    for (let i = 0; i < 4; i++) { const a = FXR18() * TAU; G.streaks.push({ x0: tx, y0: ty + 0.25, z0: tz, x1: tx + Math.cos(a) * rad * 1.45, y1: ty + fxr83(1.4, 3.0), z1: tz + Math.sin(a) * rad * 1.45, t: 0, life: 0.22, col: ZEUS88, w: 0.24 }); }
    flash(tx, ty + 2.4, tz, 14 + 6 * c, ZEUS88, 2.2);
    burst(tx, ty + 0.4, tz, STORM_COL, 18, 7, 0.38, 0.2, -5);
    G.shake = Math.max(G.shake, clamp(1 - hyp(tx - cam.x, tz - cam.z) / 55, 0, 1) * 0.32);
    sfx('lightning', { x: tx, y: ty, z: tz });
  }
}
/* (spears88 / PK.tspear88 removed — unused after sparkSkyStrike99 replaced it) */

/* ---------- right click: Energetic, Hyper, Overload ---------- */
function enStep88(m) { return m && m.load && m.load.combo === 'overcharge' && line67(m, 'r') ? slotT67(m, 'r')[1] : 0; }
/* a cast (lineCast76): what this Energetic gives — read while it runs (moveMage, damage, the mana step) */
function stormCast76(m) {
  if (m.load.combo !== 'overcharge') return;
  const st = enStep88(m), b = boostK9411(m, 'r');
  m.hyp76 = EN88.run * b;
  m.edm88 = 0;
  m.res88 = 0;
}
function enCast88(m) {   /* (cast2Core) */
  m.overT = EN88.dur;
  if (m.dist < 100 || m.isPlayer) {
    burst(m.pos.x, m.pos.y + 1.2, m.pos.z, STORM_COL, 20, 5, 0.4, 0.18);
    G.rings.push({ x: m.pos.x, y: m.pos.y + 0.08, z: m.pos.z, t: 0, life: 0.42, R: 3.6, col: STORM_COL, shock99: true });
    for (let i = 0; i < 3; i++) { const a = i * (TAU / 3) + FXR18() * 0.6; G.bolts.push({ pts: [m.pos.x + Math.cos(a) * 0.65, m.pos.y + 0.25, m.pos.z + Math.sin(a) * 0.65, m.pos.x + Math.cos(a + 0.9) * 0.85, m.pos.y + 1.15, m.pos.z + Math.sin(a + 0.9) * 0.85, m.pos.x + Math.cos(a + 1.8) * 0.55, m.pos.y + 1.9, m.pos.z + Math.sin(a + 1.8) * 0.55], t: 0, life: 0.24, seed: Math.floor(FXR18() * 1e5), w: 0.42 }); }
    flash(m.pos.x, m.pos.y + 1.4, m.pos.z, 9, STORM_COL, 1.4); sfx('lightning', m.pos);
  }
  return true;
}
/* step 3 of damage: Overload's +20% to your Electric hits while Energetic; step 4: half of a foe's hit while it runs */
const SKEY88 = { spark: 1, tspear88: 1, zeus88: 1, u66thunderstorm: 1 };
function enDmg88(s, key) { return s.overT > 0 && s.edm88 > 0 && SKEY88[key] ? 1 + s.edm88 : 1; }
function enRes88(t) { return t.overT > 0 && t.res88 > 0 ? 1 - t.res88 : 1; }

/* ---------- the ultimate: Thunderstorm → Zeus Bolt → Wrath of Zeus ---------- */
const tstormCast76 = (m, A) => {
  const n = ults68(m).length, y = m.pos.y; SkyCast94.start(TS88.dur + 1.2, m);
  for (const E of G.p66) if (E.k === 'tstorm88' && E.m === m) E.end = true;   /* (a new storm takes over) */
  const E = { k: 'tstorm88', m, key: A.key, x: m.pos.x, y, z: m.pos.z, t: 0, n, R: n >= 2 ? TS88.R2 : TS88.R, dur: TS88.dur, aT: 0.6, rT: 0.25, zT: TS88.zFirst, sk: [], dg76: true, L: null, end: false,
    sd: FXR18() * TAU, gy: new Map() };   /* (sd, gy: its rain's look — rainFall882) */
  G.p66.push(E);
  if (see66(E.x, E.z, 220)) { flash(E.x, y + 12, E.z, 18, SKY76, 1.6); G.shake = Math.max(G.shake, clamp(1 - hyp(E.x - cam.x, E.z - cam.z) / 60, 0, 1) * 0.3); }
  sfx('storm', E); sfx('lightning', E);
};
ULT66.u11storm = { id: 'thunderstorm', name: 'Thunderstorm', el: 'storm', range: 45, near: 16, whole76: true, desc: 'Starts a thunderstorm around you for 10 s attacking enemies inside (18 m)', cast: tstormCast76 };
ULT66.u11cell = { id: 'zeusbolt', name: 'Zeus Bolt', el: 'storm', range: 45, desc: 'Strikes foes inside the storm with aimed bolts and Zeus bolts', cast() {} };
ULT66.u11roam = { id: 'zeuswrath', name: 'Storm Wrath', el: 'storm', range: 45, desc: 'A Zeus bolt strikes every 2 s until the 10 s storm ends', cast() {} };
function strike76(E, x, z, yh) { E.sk.push({ x, y: groundAt(x, z, yh + 3), z, at: E.t + TS88.warn, sd: FXR18() }); }
function boltHit76(E, S) {   /* a bolt lands: everyone in 2.4 m */
  const h = E.n >= 2 ? TS88.hit2 : TS88.hit;
  for (const q of foesIn16(E.m, S.x, S.y, S.z, TS88.hitR + 0.4, 4)) damage(q, h, E.m, E.key, q.pos.x, q.pos.y + 1.1, q.pos.z);
  if (see66(S.x, S.z, 200)) {
    skyBolt882(S.x, S.y, S.z, E.y + SKY882.altT, 0.95, 0.24, E);   /* (out of the cloud up top) */
    G.rings.push({ x: S.x, y: S.y, z: S.z, t: 0, life: 0.34, R: TS88.hitR * 1.4, col: SKY76, shock99: true, far99: 200 });
    for (let i = 0; i < 2; i++) { const a = S.sd * TAU + i * Math.PI + fxr83(-0.5, 0.5), rr = fxr83(0.9, 1.6), ex = S.x + Math.cos(a) * rr, ez = S.z + Math.sin(a) * rr, mx = S.x + Math.cos(a) * rr * 0.5 + fxr83(-0.2, 0.2), mz = S.z + Math.sin(a) * rr * 0.5 + fxr83(-0.2, 0.2); G.bolts.push({ pts: [S.x, S.y + 0.16, S.z, mx, groundAt(mx, mz, S.y + 2) + 0.22, mz, ex, groundAt(ex, ez, S.y + 2) + 0.06, ez], t: 0, life: 0.12, seed: Math.floor(FXR18() * 1e5), w: 0.52 }); }
    flash(S.x, S.y + 2, S.z, 10, SKY76, 1.8); burst(S.x, S.y + 0.3, S.z, SKY76, 12, 6, 0.35, 0.18, -6);
    if (FXR18() < 0.45) sfx(FXR18() < 0.5 ? 'lightning' : 'spark', S);
  }
}
FX66.tstorm88 = (E, dt) => {
  const m = E.m, alive = m.state === 'alive';
  if (!alive || E.end) E.dur = Math.min(E.dur, E.t);   /* (it dies with you, or when a new one takes over) */
  const on = E.t < E.dur, seen = see66(E.x, E.z, 220);
  if (alive) { const k = Math.min(1, dt * TS88.follow); E.x += (m.pos.x - E.x) * k; E.z += (m.pos.z - E.z) * k; E.y += (m.pos.y - E.y) * k; }   /* (it moves with you) */
  if (on) {
    if ((E.aT -= dt) <= 0) {   /* the aimed bolt: a foe in the storm, where it will be */
      E.aT += TS88.aim; const F = foesIn16(m, E.x, E.y, E.z, E.R + 0.5, 8);
      if (F.length) { const q = pick(F); strike76(E, q.pos.x + q.vel.x * TS88.warn + rnd(-0.7, 0.7), q.pos.z + q.vel.z * TS88.warn + rnd(-0.7, 0.7), q.pos.y); }
    }
    if ((E.rT -= dt) <= 0) { E.rT += TS88.rnd * (TS88.R / E.R) * (TS88.R / E.R); const a = rnd(0, TAU), r = Math.sqrt(Math.random()) * E.R; strike76(E, E.x + Math.cos(a) * r, E.z + Math.sin(a) * r, E.y + 3); }
    if (E.n >= 2 && (E.zT -= dt) <= 0) E.zT += zeus88(E) ? (E.n >= 3 ? TS88.zEvery3 : TS88.zEvery) : TS88.zRetry;
  }
  for (let i = E.sk.length - 1; i >= 0; i--) if (E.t >= E.sk[i].at) { const S = E.sk[i]; E.sk.splice(i, 1); boltHit76(E, S); }
  const f = Math.min(1, E.t * 2, Math.max(0, E.dur + 0.6 - E.t) * 1.6);
  if (!E.L) G.flashes.push(E.L = { x: E.x, y: E.y + 8, z: E.z, R: 24, col: [0.55, 0.6, 0.85], i: 0, t: 0, life: 1 });
  E.L.t = 0; E.L.x = E.x; E.L.z = E.z; E.L.y = E.y + 8; E.L.R = 10 + E.R * 1.4; E.L.i = (0.25 + (FXR18() < 0.06 ? 1.2 : 0)) * f;   /* (now and then the cloud lights up from inside) */
  if (!on && !E.sk.length && E.t > E.dur + 0.6) { E.L.t = E.L.life; return false; }
};
/* a Zeus bolt: on a foe in the storm (mages first); the lightning stays on the spot 1 s, then explodes */
function zeus88(E) {
  const F = foesIn16(E.m, E.x, E.y, E.z, E.R + 0.5, 8); if (!F.length) return false;
  const M = F.filter(q => !q.isMon), q = pick(M.length ? M : F), x = q.pos.x, z = q.pos.z, y = groundAt(x, z, q.pos.y + 1);
  G.p66.push({ k: 'zeus88', m: E.m, x, y, z, t: 0, boom: false, sd: FXR18(), cy: E.y + SKY882.altT });
  for (const f of foesIn16(E.m, x, y, z, TS88.hitR + 0.4, 4)) damage(f, TS88.zStrike, E.m, 'zeus88', f.pos.x, f.pos.y + 1.1, f.pos.z);
  if (see66(x, z, 240)) {
    for (let i = 0; i < 3; i++) skyBolt882(x, y + 0.05, z, E.y + SKY882.altT, i ? 1.1 : 2.4, 0.32, E);   /* (three out of the cloud at once) */
    G.rings.push({ x, y, z, t: 0, life: 0.52, R: 6.2, col: ZEUS88, shock99: true, dbl99: true, far99: 240 });
    for (let i = 0; i < 4; i++) { const a = FXR18() * TAU, rr = fxr83(1.4, 2.6), ex = x + Math.cos(a) * rr, ez = z + Math.sin(a) * rr, mx = x + Math.cos(a) * rr * 0.5 + fxr83(-0.25, 0.25), mz = z + Math.sin(a) * rr * 0.5 + fxr83(-0.25, 0.25); G.bolts.push({ pts: [x, y + 0.24, z, mx, groundAt(mx, mz, y + 2) + 0.26, mz, ex, groundAt(ex, ez, y + 2) + 0.08, ez], t: 0, life: 0.18, seed: Math.floor(FXR18() * 1e5), w: 0.68 }); }
    flash(x, y + 3, z, 22, ZEUS88, 3); burst(x, y + 0.4, z, ZEUS88, 26, 9, 0.45, 0.22, -6, 'storm');
    G.shake = Math.max(G.shake, clamp(1 - hyp(x - cam.x, z - cam.z) / 70, 0, 1) * 0.35); sfx('lightning', { x, y, z }); 
  }
  return true;
}
FX66.zeus88 = (Z) => {
  if (!Z.boom && Z.t >= TS88.zStay) {   /* the explosion */
    Z.boom = true;
    for (const f of foesIn16(Z.m, Z.x, Z.y, Z.z, TS88.zR, 5)) damage(f, TS88.zHit, Z.m, 'zeus88', f.pos.x, f.pos.y + 1.1, f.pos.z);
    if (see66(Z.x, Z.z, 240)) {
      flash(Z.x, Z.y + 2, Z.z, 26, ZEUS88, 3.4);
      G.rings.push({ x: Z.x, y: Z.y, z: Z.z, t: 0, life: 0.62, R: TS88.zR * 2.15, col: ZEUS88, shock99: true, dbl99: true, far99: 240 });
      for (let i = 0; i < 8; i++) { const a = Z.sd * 19 + i / 8 * TAU, r1 = fxr83(1.8, 3.6); G.streaks.push({ x0: Z.x, y0: Z.y + 0.5, z0: Z.z, x1: Z.x + Math.cos(a) * r1, y1: Z.y + fxr83(1.2, 3.4), z1: Z.z + Math.sin(a) * r1, t: 0, life: 0.24, col: ZEUS88, w: 0.3 }); }
      if (onIsle89() && Z.y > -0.3) scar48(Z.x, Z.z, TS88.zR * 0.9, 'shock', 18);
      burst(Z.x, Z.y + 0.5, Z.z, ZEUS88, 40, 12, 0.55, 0.3, -6, 'storm'); burst(Z.x, Z.y + 0.3, Z.z, STORM_COL, 24, 7, 0.4, 0.2, -4);
      chunks18(Z.x, Z.y + 0.2, Z.z, 1.2, 8, 'rock', C18.dust, C18.dustEnd, 0, 0.3);
      for (let i = 0; i < 6; i++) { const a = Z.sd * 30 + i / 6 * TAU, r = fxr83(2.5, TS88.zR + 0.5), x = Z.x + Math.cos(a) * r, z = Z.z + Math.sin(a) * r; G.bolts.push({ pts: [Z.x, Z.y + 0.6, Z.z, x, groundAt(x, z, Z.y + 2) + 0.1, z], t: 0, life: 0.22, seed: Math.floor(FXR18() * 1e5), w: 0.8 }); }
      G.shake = Math.max(G.shake, clamp(1 - hyp(Z.x - cam.x, Z.z - cam.z) / 60, 0, 1) * 0.45); sfx('bigboom', Z);
    }
  }
  if (Z.t >= TS88.zStay + 0.6) return false;
};
/* ---------- the looks ---------- */
DRAW66.tstorm88 = (E) => {
  if (!see66(E.x, E.z, 220)) return;
  const f = Math.min(1, E.t * 2, Math.max(0, E.dur - E.t) * 1.5);
  for (const S of E.sk) {   /* where a bolt will land: a soft ground shimmer and rising sparks (no stray floating sticks) */
    const w = clamp(1 - (S.at - E.t) / TS88.warn, 0, 1);
    sprite(S.x, S.y + 0.22, S.z, 0.7 + 1.0 * w, 1, 0.95, 0.65, 0.32 + 0.42 * w);
    if (!G.paused && FXR18() < 0.35) part(S.x + fxr83(-0.35, 0.35), S.y + 0.12, S.z + fxr83(-0.35, 0.35), fxr83(-0.6, 0.6), fxr83(0.8, 2.2), fxr83(-0.6, 0.6), 0.18, 0.06, 0.02, 0.85, 0.93, 1, 0.9, 0, 1);
  }
  if (!G.paused && f > 0.1 && FXR18() < 0.38) {   /* soft storm perimeter mist & occasional faint ozone flicker */
    const a = fxr83(0, TAU), px = E.x + Math.cos(a) * E.R * 0.96, pz = E.z + Math.sin(a) * E.R * 0.96, py = groundAt(px, pz, E.y + 3);
    vp18(px, py + 0.25, pz, -Math.sin(a) * 1.4, fxr83(0.35, 0.9), Math.cos(a) * 1.4, 0.7, 0.42, 0.95, C18.mist, C18.mistEnd, 0.22 * f, -0.25, 1.0, 7, true, 0, PF_CURL);
  }
  rainFall882(E, f, RAIN882T); rainShafts882(E, f, E.y + SKY882.altT, [0.3, 0.32, 0.38]);   /* (the rain out of its cloud) */
};
//# sourceURL=game/7-elements/1080_v76_10_storm-rodzell-s-line.js
