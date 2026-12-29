/* ===== 1510_v84_2_the-arcane-laser.js · 7 Elements ===== */ 'use strict';
/* ===== the Mana Beam (Arcane's held left click; the Arcane laser until v2.8) ===== */
/* a lance of fixed reach: k — a hit, × the shots' damage a ½ s at their pace (1.6: 120% of what tapping deals then, its missiles counted —
   a third more); it climbs to 170% (LZC27) */
const LZ85 = { tick: 0.5, mana: 12, range: 40, k: 1.1, w: 0.3, full: 5, fall: 0.6, most: 3, key: 'arcaneBolt', el: 'arcane', scar: 'mana', chip: 1, climb: 1, hsfx: 'ray',
  name: 'Arcane Beam',
  card: 'Hold your left click for 0.5 s to channel a 40 m Arcane Beam while you hold, hitting up to three foes every ½ s (each one behind 40% less). Enhanced by Mana Energy (R): +15% stronger. A mana shield stops it.',
  cost: '12 mana every ½ s, and none comes back while it streams. It stops when you let go or run out of mana.' };
/* its climb: grows smoothly over 4 s (n: the hits it takes) */
const LZC27 = { top: 0.35 / 1.1, n: 8 };
Object.assign(SP.arcaneBolt, { name: 'Arcane Bolt', desc: 'Tap: shoots an Arcane Bolt. Hold 0.5 s: shoots an Arcane Beam' });
const STREAM87 = { arcaneBolt: LZ85 };   /* (Fire's hold joins it: 1730) */
function laser85(m) { return !!m && !m.isMon && !!m.load && !!STREAM87[m.load.basic]; }   /* (a left click whose hold streams: Arcane's, Fire's) */
function lzK85(m) { return (m && m.load && STREAM87[m.load.basic]) || LZ85; }

/* ---------- its numbers: 80% of the orbs' damage a second, a hit every 0.5 s ---------- */
function tapShot85(m) {   /* one orb's damage right now, as castSlotRun and castSlotCore deal it (a tap: no hold) */
  const c0 = m._chg; m._chg = 0;
  try {
    const wand = weaponOf(m) === 'wand', kt = tap51(m, 'basic'), kb = tune23(m, 'basic'), K = wand ? lcK78(m) : 0;
    let bal = m._bal23; if (kt) bal = (bal || 1) * kt; if (kb) bal = (bal || 1) * kb; if (K) bal = (bal || 1) * K;
    return 9 * LV_DMG[((m.lv && m.lv.basic) || 1) - 1] * (wand ? 0.65 : 1) * (bal || 1);
  } finally { m._chg = c0; }
}
function lzDmg85(m) { BEAM89.m = m; BEAM89.t = G.time; const K = lzK85(m), enh = K.el === 'arcane' && m.echo27 > G.time ? 1 + (ARC27.beamBoost || 0.2) : 1; return K.k * tapShot85(m) / (realCd77(m, 'basic') || 0.5) * K.tick * enh; }   /* (Arcane R Mana Energy: +20% stronger beam) */

/* ---------- on and off ---------- */
function laserStart85(m, tg) {
  const K = lzK85(m); if (m.lz85 || m.state !== 'alive' || m.mana < K.mana || m.disarm21 > G.time) return false;
  const o = lzFrom85(m, { x: 0, y: 0, z: 0 });
  m.lz85 = { t: 0, next: 0, n: 0, tg: tg || null, ax: o.x, ay: o.y, az: o.z, x0: o.x, y0: o.y, z0: o.z, x1: o.x, y1: o.y, z1: o.z, hit: null, ref: null, refT: -9, pulse: -9, lastHit9410: G.time,
    carve: 0 };   /* (carve: when it next scars the ground it lands on) */
  m.atk21 = G.time;   /* (no auto-block while it fires: k30) */
  rec862Cast(m, 'H'); recStream9410(m, 'start', m.lz85);   /* (a held left click, for the gameplay data) */
  if (m.isPlayer || see16(m.pos.x, m.pos.z, 140)) sfx(K.sfx || 'comet', m.pos);
  return true;
}
function laserEnd85(m, dry, quiet) {
  if (!m || !m.lz85) return; recStream9410(m, 'end', m.lz85); m.lz85 = null;   /* (how long it ran, for the gameplay data) */
  if (dry && m === G.player && G.hold) G.hold.dry = true;   /* (out of mana: off until you let go) */
  if (dry && m.isPlayer && !quiet) noMana();   /* (not when its last blast was the Mana Bomb) */
}
/* still held? the player's hold, a bot's charge, the preview's script — each full */
function lzHeld85(m) {
  if (m.ai) return !!m.ai.chg && m.chg >= 1;
  if (m === G.player) { const H = G.hold; return !!H && H.slot === 'basic' && H.c >= 1; }
  return false;
}

/* ---------- the player's held left click as Arcane (a step of holdCastCore, e6) ---------- */
function laserHold85(p, H, down) {
  if (down) {
    if (!p.lz85 && H.c >= 1 && !H.dry) { if (laserStart85(p)) H.fired = true; else if (!H.short && p.mana < lzK85(p).mana) { H.short = true; noMana(); } }   /* (short of mana when full: the bar flashes once; it fires as soon as there is enough) */
    return;
  }
  G.hold = null; p.chg = 0;
  if (p.lz85 || H.fired) { laserEnd85(p); return; }   /* let go: it stops */
  tryCast(p, 'basic', true);                         /* let go short of full: an orb, as a tap */
}

/* ---------- a bot's held left click as a stream: Arcane's laser, Fire's flamethrower (a step of botChargeTick, e6) ---------- */
function botLaser85(b, C, T, dt) {
  const ai = b.ai, K = lzK85(b), done = () => { laserEnd85(b); ai.chg = null; b.chg = 0; ai.castWait = rnd(0.2, 0.4); };
  if (b.lz85) {   /* streaming */
    b.chg = Math.min(1, C.t / CHG_FULL.basic);
    const N = b.chg < 1 ? null : streamKeep9410(b, C, T, K);
    if (!N) { done(); return; }
    if (N !== T) { C.tg = N; b.lz85.tg = N; }   /* (the next foe on the line) */
    b.yaw = Math.atan2(N.pos.x - b.pos.x, N.pos.z - b.pos.z);
    return;
  }
  b.yaw = Math.atan2(T.pos.x - b.pos.x, T.pos.z - b.pos.z);
  if (C.fired) { done(); return; }   /* (its stream stopped — its mana ran out: back to its orbs) */
  if (b.cd.basic <= 0) C.t += dt;
  b.chg = Math.min(1, C.t / CHG_FULL.basic); b.chgSlot = 'basic';
  if (b.chg > 0.3 && b.hurtT < 0.3 && low9410(b)) { done(); return; }   /* hurt badly while it charges: it lets go to get away */
  if (b.chg < 1) return;
  const d = hyp3(T.pos.x - b.pos.x, T.pos.y - b.pos.y, T.pos.z - b.pos.z), sees = T.state === 'alive' && hasLOS(b.pos.x, b.pos.y + 1.6, b.pos.z, T.pos.x, T.pos.y + 1.3, T.pos.z);
  if (sees && d <= K.range && laserStart85(b, T)) { C.fired = true; C.dur = (C.mind && C.mind.plan) || (1.5 + 2 * ai.skill); return; }
  if ((C.wait = (C.wait || 0) + dt) < 1 && b.mana >= K.mana) return;   /* (its foe out of sight or reach: it holds the charge a moment) */
  const B = streamBest9410(b, K, T); if (B && B.tg !== T) { C.tg = B.tg; C.wait = 0; return; }   /* then another foe the moment offers */
  if (sees) { const A = botAimAt(b, T, b.load.basic); castSlot(b, 'basic', A.x, A.y, A.z); }   /* or it lets go — an orb */
  done();
}

/* ---------- every frame (update): where it points, what it touches, and every 0.5 s its mana and its hit ---------- */
function tickLaser85(dt) {
  for (const m of G.mages) {
    const L = m.lz85; if (!L) continue;
    if (m.state !== 'alive' || m.disarm21 > G.time || !lzHeld85(m)) { laserEnd85(m); continue; }
    const K = lzK85(m); L.t += dt; (K.ray || lzRay85)(m, L);
    if (L.t >= L.next) {
      const mc = (K.manaOf ? K.manaOf(m, L) : K.mana) * costK25(m);
      if (m.mana < mc) { laserEnd85(m, true); continue; }   /* out of mana: it stops */
      m.mana -= mc; L.next += K.tick; L.n++; L.pulse = G.time;
      const n = (K.hit || lzHit85)(m, L) | 0;   /* (the foes it went through — the gameplay data, and a rival's look at its stream) */
      if (n) L.lastHit9410 = G.time; recStream9410(m, 'tick', L, n);
    }
  }
}
/* where it aims: the player — the crosshair (or the foe Aim Assist holds); a bot — where it judges its foe is now */
function lzAim85(m, L) {
  if (m.ai && L.tg) { if (L.tg.state === 'alive') { const A = lzBotAim85(m, L.tg); L.ax = A.x; L.ay = A.y; L.az = A.z; } return { x: L.ax, y: L.ay, z: L.az }; }
  if (m === G.player) { const S = ASSIST[G.opts.aim | 0], t = G.assist; if (S && t && t.state === 'alive') return { x: t.pos.x, y: t.pos.y + (t.isMon ? t.aimY || t.hitY : 1.15), z: t.pos.z }; return AIM; }
  return { x: m.pos.x + Math.sin(m.yaw) * 30, y: m.pos.y + 1.4, z: m.pos.z + Math.cos(m.yaw) * 30 };
}
/* a bot tracks its foe with the beam */
function lzBotAim85(b, T) {
  const ai = b.ai, d = hyp3(T.pos.x - b.pos.x, T.pos.y - b.pos.y, T.pos.z - b.pos.z), sn = seenState(T, ai.D.tau * (1.25 - 0.4 * ai.skill));
  return { x: sn.x + ai.err.x * d * 0.5, y: sn.y + (T.isMon ? T.aimY : 1.15) + ai.err.y * d * 0.5, z: sn.z + ai.err.z * d * 0.5 };
}
/* where it starts: castOrigin */
const _lo85 = { x: 0, y: 0, z: 0 };
function lzFrom85(m, o) {
  castOrigin(m, o); const cx = m.pos.x, cy = m.pos.y + 1.3, cz = m.pos.z, dx = o.x - cx, dy = o.y - cy, dz = o.z - cz, n = Math.ceil(hyp3(dx, dy, dz) / 0.12);
  for (let i = 1; i <= n; i++) { const t = i / n; if (pointBlocked(cx + dx * t, cy + dy * t, cz + dz * t)) { o.x = cx; o.y = cy; o.z = cz; o.wall = true; return o; } }
  o.wall = false; return o;
}
/* its line: from where it starts toward the aim (the player's: the crosshair) — the Mana Beam's and Fire's beam (K: its table) */
function lzRay85(m, L) {
  const K = lzK85(m), o = lzFrom85(m, _lo85), A = m === G.player ? AIM : lzAim85(m, L);
  let dx = A.x - o.x, dy = A.y - o.y, dz = A.z - o.z; const l = hyp3(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l;
  const len = rayEnd(o, dx, dy, dz, K.range), H = L.hits || (L.hits = []); H.length = 0;
  for (const q of G.mages) {
    if (q === m || q.state !== 'alive' || ally(q, m) || passSummon(q, m)) continue;
    const t = segMage(o.x, o.y, o.z, dx * len, dy * len, dz * len, q, K.w); if (t >= 0) H.push({ s: t * len, q });
  }
  if (H.length > 1) H.sort((a, b) => a.s - b.s);
  let end = len; L.bar = null;
  for (let i = 0; i < H.length && i < K.most; i++) if ((H[i].q.shield || 0) + (H[i].q.jdShield94 || 0) > 0.5) { H.length = i + 1; end = H[i].s; L.bar = H[i].q; break; }   /* (a mana shield stops it: it soaks the beam) */
  if (H.length > K.most) H.length = K.most;
  if (K.stop && H.length && !L.bar) end = H[0].s;   /* (Fire's ends on the first foe it meets) */
  L.x0 = o.x; L.y0 = o.y; L.z0 = o.z; L.dx = dx; L.dy = dy; L.dz = dz; L.x1 = o.x + dx * end; L.y1 = o.y + dy * end; L.z1 = o.z + dz * end;
  L.hit = H.length ? H[0].q : null; L.open = !L.bar && !(K.stop && H.length) && end >= K.range - 0.2;   /* (open: it reached its full length in the air — it fades out there) */
  if (!L.open && !L.bar && G.time >= L.carve && onIsle89()) { L.carve = G.time + 0.12; const g = groundAt(L.x1, L.z1, L.y1 + 0.5);   /* (where it lands on the ground: a groove or a burn, and its state a few seconds: 1990) */
    if (L.y1 - g < 0.5) { if (K.scar !== 'mana') gnd28(L.x1, g, L.z1, 0.9, K.scar, m); if (L.y1 - terrainH(L.x1, L.z1) < 0.5) { if (K.scar !== 'mana') scar48(L.x1, L.z1, 0.8, K.scar, 18); if (K.chip && Math.random() < 0.3) chip48(L.x1, L.z1, 0.45, true); } } }
  const t = m.tip, vis = !o.wall && t && m.pose15 && hyp3(t.x - o.x, t.y - o.y, t.z - o.z) < 2.2;
  L.vx = vis ? t.x : o.x; L.vy = vis ? t.y : o.y; L.vz = vis ? t.z : o.z;
}
/* a hit (every 0.5 s): every foe on its line, the nearest the hardest, each one behind 40% less */
function lzHit85(m, L) {
  const K = lzK85(m), d = lzDmg85(m) * (K.climb ? lzClimb98(L) : 1), seen = m.isPlayer || see16(L.x1, L.z1, 150), H = L.hits || [];   /* (the Mana Beam's: 120% of a shot, climbing to 170%; BEAM89: whose beam hits now, 1970) */
  let k = 1, n = 0;
  for (const h of H) {
    const q = h.q; if (q.state !== 'alive') continue;
    const x = L.x0 + L.dx * h.s, y = L.y0 + L.dy * h.s, z = L.z0 + L.dz * h.s;
    if (!n) L.d9410 = h.s; n++;   /* (how many it went through, and how far the first stood) */
    damage(q, d * k, m, K.key, x, y, z); k *= K.fall || 1;
  }
  if (!L.open && !L.bar) envHit15(L.x1, L.y1, L.z1, 0.6, d * 0.6, K.el, m);   /* (what it lands on: a wall, a rock, a tree — Fire's sets it alight) */
  if (seen) sfx(K.hsfx, m.pos);   /* (no pulse — a hit no longer flashes a light where it lands; the beam is steady) */
  return n;
}

/* how much stronger this hit is than the first: 170% / 120% after 4 s (L.n: this hit's number, from 1) */
function lzClimb98(L) { return 1 + LZC27.top * Math.min(1, Math.max(0, ((L && L.n) || 1) - 1) / LZC27.n); }
/* ---------- its look (fxK17): a white-hot core in a violet glow, a flare at the tip and where it lands, motes ---------- */
const SHOOT85 = 0.1, SPK85 = [[1, 1, 1], [0.86, 0.74, 1]];   /* (its sparks: white-hot, pale violet — cooling to its violet) */
function fxLaser85() {
  for (const m of G.mages) {
    const L = m.lz85; if (!L || !see16(L.x0, L.z0, 200)) continue;
    { const K = lzK85(m); if (K.draw) { K.draw(m, L); continue; } }   /* (Fire's draws itself) */
    const c = ELEM.arcane.col, T = G.time, p = 0, fl = 0.5, g = clamp(L.t / SHOOT85, 0, 1), on = g >= 1;   /* (— it swelled at each hit (p) and flickered 6.5 times a second (fl): now steady) */
    const x0 = L.vx === undefined ? L.x0 : L.vx, y0 = L.vy === undefined ? L.y0 : L.vy, z0 = L.vz === undefined ? L.z0 : L.vz;
    const x1 = x0 + (L.x1 - x0) * g, y1 = y0 + (L.y1 - y0) * g, z1 = z0 + (L.z1 - z0) * g, ln = hyp3(x1 - x0, y1 - y0, z1 - z0);
    const fe = on && L.open ? 0.82 : 1, xf = x0 + (x1 - x0) * fe, yf = y0 + (y1 - y0) * fe, zf = z0 + (z1 - z0) * fe;   /* (at its full reach its last fifth fades out) */
    const rk = clamp(((L.n || 1) - 1) / LZC27.n, 0, 1), en = m.echo27 > T, wk = (1 + 0.62 * rk) * (en ? 1.24 : 1);
    const cOuter = en ? [0.95, 0.66, 1] : c, cEdge = en ? [1, 0.88, 0.48] : [0.46, 0.86, 1];
    beam(x0, y0, z0, xf, yf, zf, 0.44 * wk, cOuter[0], cOuter[1], cOuter[2], 0.42 + 0.14 * rk, 0, 0);        /* outer plasma aura */
    beam(x0, y0, z0, xf, yf, zf, 0.24 * wk, cEdge[0], cEdge[1], cEdge[2], 0.34 + 0.1 * rk, 0, 0);            /* edge harmonic sheen */
    beam(x0, y0, z0, xf, yf, zf, 0.13 * wk, 0.88, 0.76, 1, 0.88, 0, 0);                                      /* luminous violet body */
    beam(x0, y0, z0, xf, yf, zf, 0.042 * (1 + 0.55 * rk) * (en ? 1.18 : 1), 1, 0.99, 1, 1, 0, 0);            /* razor white-hot core */
    if (fe < 1) { beam(xf, yf, zf, x1, y1, z1, 0.38 * wk, cOuter[0], cOuter[1], cOuter[2], 0.4, 0, 1); beam(xf, yf, zf, x1, y1, z1, 0.13 * wk, 0.86, 0.76, 1, 0.85, 0, 1); beam(xf, yf, zf, x1, y1, z1, 0.042, 1, 1, 1, 1, 0, 1); }
    sprite(x0, y0, z0, (0.62 + 0.15 * Math.sin(T * 18)) * (en ? 1.25 : 1), cOuter[0], cOuter[1], cOuter[2], 0.92);
    sprite(x0, y0, z0, 0.26 * (en ? 1.2 : 1), 1, 1, 1, 1);
    if (on && !L.open) { sprite(x1, y1, z1, (0.95 + 0.18 * Math.sin(T * 26)) * (en ? 1.2 : 1), cOuter[0], cOuter[1], cOuter[2], 0.95); sprite(x1, y1, z1, 0.38, 1, 0.98, 1, 1, false, 5); }
    else { sprite(x1, y1, z1, 0.68, cEdge[0], cEdge[1], cEdge[2], 1); sprite(x1, y1, z1, 0.28, 1, 1, 1, 1); }
    if (ln > 0.5) {   /* rotating muzzle sigil, traveling energy pulse rings & twin helical ribbons */
      const ux = (x1 - x0) / ln, uy = (y1 - y0) / ln, uz = (z1 - z0) / ln, Fb = fr79(ux, uy, uz);
      ring79(x0 + ux * 0.18, y0 + uy * 0.18, z0 + uz * 0.18, Fb, (0.52 + 0.12 * rk) * (en ? 1.28 : 1), cEdge, 0.86, false, 12);
      const nr = Math.min(7, Math.max(2, Math.floor(ln / 5.5)));
      for (let i = 0; i < nr; i++) { const u = (T * 1.45 + i / nr) % 1, s = u * ln * fe; ring79(x0 + ux * s, y0 + uy * s, z0 + uz * s, Fb, (0.28 + 0.12 * rk) * (en ? 1.25 : 1), i & 1 ? cEdge : cOuter, 0.65 * Math.sin(u * Math.PI), false, 2); }
      const segs = Math.min(28, Math.ceil(ln / 1.4));
      for (let strand = 0; strand < (en ? 2 : 1); strand++) {
        let px = 0, py = 0, pz = 0; const ph = strand * Math.PI + T * (en ? 14 : 9), cr = strand ? cEdge : [0.9, 0.8, 1];
        for (let i = 0; i <= segs; i++) {
          const u = i / segs, s = u * ln * fe, a = u * ln * 0.72 - ph, r = (0.24 + 0.08 * rk) * (en ? 1.22 : 1) * (0.4 + 0.6 * Math.sin(Math.min(1, u * 5) * Math.PI * 0.5));
          const qx = x0 + ux * s + (Fb[3] * Math.cos(a) + Fb[6] * Math.sin(a)) * r;
          const qy = y0 + uy * s + (Fb[4] * Math.cos(a) + Fb[7] * Math.sin(a)) * r;
          const qz = z0 + uz * s + (Fb[5] * Math.cos(a) + Fb[8] * Math.sin(a)) * r;
          if (i) beam(px, py, pz, qx, qy, qz, en ? 0.075 : 0.055, cr[0], cr[1], cr[2], 0.72 * (1 - 0.35 * u), 0, 0);
          px = qx; py = qy; pz = qz;
        }
      }
      if (en && on) sprite(x0, y0, z0, 0.9, 1, 0.86, 0.48, 0.36, false, 5);
    }
    if (on && L.bar) { const B = L.bar, bx = B.pos.x - L.dx * 0.9, bz = B.pos.z - L.dz * 0.9; sprite(bx, y1, bz, 1.4 + 0.2 * Math.sin(T * 30), 0.7, 0.85, 1, 0.75); for (let i = 0; i < 3; i++) { const a = fxr83(0, TAU); part0(bx, y1, bz, Math.cos(a) * 3 - L.dx, fxr83(-2, 3), Math.sin(a) * 3 - L.dz, fxr83(0.2, 0.4), 0.09, 0.02, 0.75, 0.88, 1, 1, 0, 1.5, true); } }   /* (a mana shield soaks it: a splash over the shield) */
    else if (on && !L.open) { if (L.pulse > 0.5) sprite(x1, y1, z1, 0.88, 1, 0.9, 1, 0.72, false, 5); for (let i = 0; i < 3; i++) part(x1, y1, z1, fxr83(-3, 3), fxr83(1, 5), fxr83(-3, 3), fxr83(0.3, 0.6), 0.1, 0.02, i ? 0.42 : c[0], i ? 0.33 : c[1], i ? 0.26 : c[2], 1, 9, 1.2); }   /* sparks and grit off what it lands on */
    if (on && L.hits) for (const h of L.hits) {   /* where it strikes a foe: a hot flash, and sparks bursting out of that point, streaking back and round */
      if (h.q.state !== 'alive') continue; const hx = L.x0 + L.dx * h.s, hy = L.y0 + L.dy * h.s, hz = L.z0 + L.dz * h.s;
      sprite(hx, hy, hz, 0.62 + 0.12 * Math.sin(T * 41 + h.s), c[0], c[1], c[2], 0.85); sprite(hx, hy, hz, 0.24, 1, 1, 1, 1);
      for (let i = 0; i < 4; i++) { const a = fxr83(0, TAU), sp = fxr83(5, 11), ex = Math.cos(a) - L.dx * 0.9, ey = fxr83(-0.3, 1) - L.dy * 0.9, ez = Math.sin(a) - L.dz * 0.9;
        vp18(hx, hy, hz, ex * sp, ey * sp + 1.5, ez * sp, fxr83(0.18, 0.42), 0.05, 0.015, SPK85[i & 1], c, 1, 9, 0.5, null, false, 0.035, PF_GND); }
    }
  }
}
//# sourceURL=game/7-elements/1510_v84_2_the-arcane-laser.js
