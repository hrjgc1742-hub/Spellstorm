/* ===== 1100_v76_12_shadow-rodzell-s-line.js · 7 Elements ===== */ 'use strict';
/* ===== Shadow — Rodzell's line ===== */
const SHD76 = { dark: 1.13, cur: { dur: 4, r0: 1, tick: 0.5 }, blink: 1.5,
  orb: { n: 3, add: 8, life: 8, R: 1.05, h: 1.45 }, sac: { pay: 0.05, floor: 20 }, drn: { R: 8, land: 1 / 3, tick: 0.25, tree: 1.2, scar: 1 },
  dome: { R: 12, life: 12, life2: 15, r0: 3 /* was 2 */, grow: 1, max: 8 /* was 6 */, tick: 0.5, fade: 0.8, follow: 5 },
  und: { n: [4, 5, 6], mages: 0, risen: 0, back: 3 /* restored from 1 s */, out: 6 /* how far past the darkness they chase */, first: 0.45, gap: 0.16, rise: 0.9, hp: 20, claw: 4 /* was 2 */, clawCd: 1.5, reach: 1.45, wind: 0.35, think: 0.4, near: 0.35 },
  wig: { hp: 24, bolt: 8 /* was 4 */, every: 1.5, far: 18, keep: 7, spd: 46 } };
const BONE76 = [0.86, 0.83, 0.74], RAG76 = [0.17, 0.12, 0.2], BLOOD76 = [0.75, 0.08, 0.2], VOID76 = [0.07, 0.02, 0.1];
Object.assign(WULT_EL, { curse76: ['shadow'], decay76: ['shadow'], drain76: ['shadow'], dome76: ['shadow'], undead76: ['shadow'], wight76: ['shadow'] });
Object.assign(WULT_NAME, { curse76: 'Curse', decay76: 'Decay', drain76: 'Drain', dome76: 'Darkness', undead76: 'Undead', wight76: 'Undead Mage' });
Object.assign(SCOL48, { dark76: [0.03, 0.012, 0.05, 0.62], wither76: [0.2, 0.17, 0.12, 0.55] });   /* (ground scars) */
Object.assign(SP.shadowBolt, { name: 'Shadow Bolt', desc: 'A bolt of darkness that curses foes. Hold to charge' });
Object.assign(SP, { p6dorb: { el: 'shadow', name: 'Orb', cost: 14, cd: 8, range: 999, spd: 0, desc: 'Three dark orbs circle you for 8 s: each makes one of your next 3 left clicks hit 8 harder, hit or miss' } });
SELF16.p6dorb = 1;

/* ---------- left click: Dark ---------- */
TAP34.shadowBolt = function (m, id, o, dx, dy, dz, ax, ay, az, lv, M, col) {   /* (a tap and a hold alike: the hold is a bigger bolt) */
  const c = m._chg || 0, O = orbTake76(m), add = O ? SHD76.orb.add : 0;   /* (the orb's 8 is its own: not scaled by the tap tuning) */
  const p = spawnProj(m, 'dark76', id, o, dx, dy, dz, c > 0 ? 64 : 70, 1.7, 8 * SHD76.dark * (1 + 1.6 * c) * M + add, 0.22 + 0.06 * c + (O ? 0.1 : 0), col);
  p.mul = M; if (O) { p.orb76 = add; p.blood76 = O.blood; p.big = true; }
  sfx('shadow', o); return true;
};
BOLT18.dark76 = 1;   /* (a bolt's trail; its look is v79's) */
PK.dark76 = {
  hit(p, m, x, y, z) { damage(m, p.dmg, p.owner, p.key, x, y, z); burst(x, y, z, SHD_COL, 10, 4, 0.35, 0.18, 0, 'shadow'); burst(x, y, z, DARK, 6, 2, 0.5, 0.3, 0, 'shadow'); if (p.big || p.orb76) { const col = p.blood76 ? BLOOD76 : SHD_COL; burst(x, y, z, p.blood76 ? BLOOD76 : VOID76, 14, 5, 0.5, 0.25, 0, 'shadow'); if (see66(x, z, 140)) { G.rings.push({ x, y: groundAt(x, z, y + 1.5) + 0.08, z, t: 0, life: 0.36, R: p.big ? 2.6 : 2.1, col, shock99: true }); flash(x, y, z, 4.2, col, 1.0); } } return 'consume'; }
};
SOLID15.push(far => {   /* an orb riding a bolt: a black sphere at its heart */
  if (!G.proj) return;
  for (const p of G.proj) {
    if (p.k !== 'dark76' || !p.orb76 || p.wait > 0 || p.defl) continue;
    const dx = p.x - cam.x, dz = p.z - cam.z; if (dx * dx + dz * dz > far * far * 0.25) continue;
    instYaw15('ball', p.x, p.y, p.z, 0.2, 0, 0, 0, p.blood76 ? [0.3, 0.02, 0.08] : VOID76, 0.15);
  }
});

/* ---------- Curse and Decay (lineHit76: a Dark hit reached the bubble or health) ---------- */
function shdHit76(s, t, a) {
  sacHeal76(s, t, a);
  const cap = lineNum76(s, 'l', 'curse') + lineNum76(s, 'l', 'decay'); if (!(cap > 0) || t === s || t.state !== 'alive') return;
  let C = t.curse76;
  if (!C || C.done || C.s !== s) {
    if (C && !C.done) C.done = true;   /* (one curse a foe: the newest caster's) */
    C = { k: 'curse76', s, q: t, x: t.pos.x, z: t.pos.z, t: 0, left: 0, rate: SHD76.cur.r0, acc: 0, sd: rnd(0, TAU), done: false };
    t.curse76 = C; G.p66.push(C);
  }
  C.left = SHD76.cur.dur; C.cap = cap; C.grow = lineNum76(s, 'l', 'grow'); C.dec = lineNum76(s, 'l', 'decay') > 0;
  if (seen76(t)) burst(t.pos.x, t.pos.y + 1.1, t.pos.z, VOID76, 6, 2, 0.4, 0.2, 1);
}
FX66.curse76 = (E, dt) => {
  const q = E.q; E.x = q.pos.x; E.z = q.pos.z;
  if (E.done || q.state !== 'alive' || q.curse76 !== E) { E.done = true; if (q.curse76 === E) q.curse76 = null; return false; }
  if ((E.left -= dt) <= 0) { E.done = true; q.curse76 = null; return false; }   /* lapsed: the next curse starts over */
  E.rate = Math.min(E.cap, E.rate + E.grow * dt);
  if (q.dist < 70 || q.isPlayer) {   /* dark smoke rising off the body, thicker as it deepens; violet sparks in it */
    const k = clamp(E.rate / 5, 0.2, 1), h = q.isMon ? q.hitY * 1.6 : 1.6, w = q.isMon ? q.hitR : 0.35;
    if (FXR18() < dt * (8 + 22 * k)) part(q.pos.x + fxr83(-w, w), q.pos.y + fxr83(0.15, h), q.pos.z + fxr83(-w, w), fxr83(-0.25, 0.25), fxr83(0.7, 1.5), fxr83(-0.25, 0.25), fxr83(0.6, 1.0), 0.22 + 0.12 * k, 0.5 + 0.3 * k, 0.06, 0.02, 0.09, 0.75, -0.2, 0.5, true);
    if (FXR18() < dt * (3 + 8 * k)) part(q.pos.x + fxr83(-w, w), q.pos.y + fxr83(0.3, h), q.pos.z + fxr83(-w, w), 0, fxr83(0.8, 1.8), 0, fxr83(0.4, 0.7), 0.09, 0.02, SHD_COL[0], SHD_COL[1], SHD_COL[2], 1, -0.5, 0.3);
  }
  if ((E.acc += dt) >= SHD76.cur.tick) { E.acc -= SHD76.cur.tick; damage(q, E.rate * SHD76.cur.tick, E.s, 'curse76', q.pos.x, q.pos.y + 1.1, q.pos.z); }
};
DRAW66.curse76 = (E) => {   /* spiraling dark tendrils and wisps hugging the cursed body, thicker as it deepens */
  const q = E.q; if (E.done || q.state !== 'alive' || q.dist > 70) return;
  const k = clamp(E.rate / 5, 0.2, 1), h = q.isMon ? q.hitY * 2 : 1.9, R = q.isMon ? q.hitR + 0.15 : 0.52;
  for (let s = 0; s < 2; s++) {
    let px = 0, py = 0, pz = 0;
    for (let j = 0; j <= 5; j++) {
      const f = j / 5, a = E.sd + s * Math.PI + f * 3.4 + G.time * 2.6, r = R * (1 - 0.3 * f);
      const qx = q.pos.x + Math.cos(a) * r, qy = q.pos.y + 0.2 + f * h, qz = q.pos.z + Math.sin(a) * r;
      if (j) beam(px, py, pz, qx, qy, qz, (0.045 + 0.03 * k) * (1 - 0.45 * f), SHD_COL[0], SHD_COL[1], SHD_COL[2], (0.38 + 0.38 * k) * Math.sin(f * Math.PI), 0, 0);
      px = qx; py = qy; pz = qz;
    }
  }
  const n = 2 + Math.round(3 * k);
  for (let i = 0; i < n; i++) { const f = ((G.time * 0.55 + i / n + E.sd) % 1), a = E.sd + i * 2.4 + G.time * 2.2, r = R * (1 - 0.35 * f); sprite0(q.pos.x + Math.cos(a) * r, q.pos.y + 0.15 + f * h, q.pos.z + Math.sin(a) * r, 0.3 + 0.18 * k, 0.05, 0.01, 0.08, (0.34 + 0.42 * k) * Math.sin(f * Math.PI), true, sh18(7, E.sd + i * 0.19)); }
};
/* Decay: a blink tears the curse loose — the rest of it at once */
function blinkDecay76(m, sx, sy, sz) {   /* Decay: a cursed mage who blinks takes what the curse had left, at once (blinkMage, y41) */
  if (!(m.curse76 && !m.curse76.done && m.curse76.dec)) return;
  const C = m.curse76, D = C.rate * Math.max(0, C.left) * SHD76.blink; C.done = true; m.curse76 = null;
  if (D > 0.5) damage(m, D, C.s, 'decay76', m.pos.x, m.pos.y + 1.1, m.pos.z);
  if (seen76(m)) {
    for (const [x, y, z] of [[sx, sy, sz], [m.pos.x, m.pos.y, m.pos.z]]) {
      burst(x, y + 1, z, VOID76, 22, 6, 0.6, 0.3, -2); burst(x, y + 1, z, SHD_COL, 14, 5, 0.5, 0.2);
      G.rings.push({ x, y: y + 0.12, z, t: 0, life: 0.44, R: 3.2, col: SHD_COL, shock99: true });
    }
    for (let i = 0; i < 5; i++) { const a = FXR18() * TAU, rr = fxr83(1.6, 3.0); G.streaks.push({ x0: m.pos.x, y0: m.pos.y + 1.1, z0: m.pos.z, x1: m.pos.x + Math.cos(a) * rr, y1: m.pos.y + fxr83(0.4, 2.5), z1: m.pos.z + Math.sin(a) * rr, t: 0, life: 0.28, col: SHD_COL, w: 0.22 }); }
    flash(m.pos.x, m.pos.y + 1.2, m.pos.z, 5, SHD_COL, 1.4); sfx('shadow', m.pos);
  }
}
/* (curse ticks skip the bubble: applyHit; Absorb and a weapon block let them through like a burn) */
function dot76(key) { return key === 'gburn28' || key === 'gzap28' || key === 'grot28' || key === 'burn' || key === 'curse76' || key === 'decay76' || key === 'slip87' || key === 'snow949' || key === 'fpool949'; }   /* (and Ice's black ice) */

/* ---------- right click: Orb → Sacrifice → Drain ---------- */
function orbsCast76(m) {
  for (const e of G.p66) if (e.k === 'dorb76' && e.m === m) e.done = true;   /* (a new cast takes over) */
  const sac = lineNum76(m, 'r', 'sac'), drn = lineNum76(m, 'r', 'drain');
  let blood = false, paid = 0;
  if (sac > 0) { paid = Math.min(SHD76.sac.pay * m.maxHp, m.hp - SHD76.sac.floor); if (paid > 0.5) { m.hp -= paid; blood = true; } else paid = 0; }
  const F = []; for (let i = 0; i < SHD76.orb.n; i++) F.push({ a: i / SHD76.orb.n * TAU, st: 0, x: m.pos.x, y: m.pos.y + SHD76.orb.h, z: m.pos.z, tg: null });
  const O = { k: 'dorb76', m, x: m.pos.x, z: m.pos.z, t: 0, life: SHD76.orb.life, F, blood, sac, drn, acc: 0, num: 0, nt: 0, scT: 0, trT: SHD76.drn.tree * 0.5, done: false };
  G.p66.push(O); m.dorb76 = O;
  if (m.dist < 100 || m.isPlayer) {
    burst(m.pos.x, m.pos.y + 1.2, m.pos.z, VOID76, 24, 4, 0.6, 0.3, -2); burst(m.pos.x, m.pos.y + 1.2, m.pos.z, SHD_COL, 16, 4, 0.5, 0.2);
    G.rings.push({ x: m.pos.x, y: m.pos.y + 0.1, z: m.pos.z, t: 0, life: 0.44, R: 3.2, col: blood ? BLOOD76 : SHD_COL, shock99: true });
    sfx('shadow', m.pos);
    if (blood) { for (let i = 0; i < 14; i++) { const T = fxr83(0.35, 0.6), a = fxr83(0, TAU), ox = m.pos.x, oy = m.pos.y + fxr83(0.6, 1.5), oz = m.pos.z, f = F[i % 3]; part(ox, oy, oz, (m.pos.x + Math.cos(f.a + a * 0.1) * SHD76.orb.R - ox) / T + fxr83(-1, 1), (m.pos.y + SHD76.orb.h - oy) / T, (m.pos.z + Math.sin(f.a) * SHD76.orb.R - oz) / T + fxr83(-1, 1), T, 0.12, 0.03, BLOOD76[0], BLOOD76[1], BLOOD76[2], 1, 0, 0); } if (m.isPlayer || m.dist < 40) G.dnums.push({ x: m.pos.x + 0.3, y: m.pos.y + 2.3, z: m.pos.z, v: '-' + Math.round(paid), col: '#ff5a7a', t: 0 }); }
  }
  return true;
}
function orbTake76(m) {   /* a left click takes the next orb, hit or miss */
  const O = m.dorb76; if (!O || O.done || O.t >= O.life || m.state !== 'alive') return null;
  const f = O.F.find(g => g.st === 0); if (!f) return null;
  f.st = 1; if (!O.F.some(g => g.st === 0)) O.done = true;
  return O;
}
function sacHeal76(s, t, a) {   /* Sacrifice: an orb that hit heals you what it dealt (the bubble counts, as with Bud) */
  const p = CURP76; if (!p || p.owner !== s || !p.blood76 || !(p.orb76 > 0) || !(a > 0) || s.state !== 'alive') return;
  const v = lineNum76(s, 'r', 'sac'); if (!(v > 0)) return;
  const h = heal9(s, Math.min(a, p.dmg) * (p.orb76 / Math.max(p.dmg, 1e-3)) * v);
  if (h > 0.5 && seen76(t)) for (let i = 0; i < 6; i++) { const ox = t.pos.x + fxr83(-0.3, 0.3), oy = t.pos.y + fxr83(0.8, 1.4), oz = t.pos.z + fxr83(-0.3, 0.3), T = fxr83(0.4, 0.6); part(ox, oy, oz, (s.pos.x - ox) / T, (s.pos.y + 1.2 - oy) / T, (s.pos.z - oz) / T, T, 0.12, 0.03, BLOOD76[0], BLOOD76[1], BLOOD76[2], 1, 0, 0); }
}
function orbPos76(O, f, i) { const m = O.m, a = f.a + O.t * 2.4, r = SHD76.orb.R + 0.08 * Math.sin(O.t * 3 + i * 2); f.x = m.pos.x + Math.cos(a) * r; f.y = m.pos.y + SHD76.orb.h + 0.15 * Math.sin(O.t * 2.5 + i * 2.1); f.z = m.pos.z + Math.sin(a) * r; }
FX66.dorb76 = (O, dt) => {
  const m = O.m; O.x = m.pos.x; O.z = m.pos.z;
  if (O.done || m.state !== 'alive' || O.t >= O.life) { if (m.dorb76 === O) m.dorb76 = null; return false; }
  O.F.forEach((f, i) => { if (f.st === 0) orbPos76(O, f, i); });
  if (O.drn > 0 && (O.acc += dt) >= SHD76.drn.tick) { O.acc -= SHD76.drn.tick; drainTick76(O); }
  if ((O.nt += dt) >= 1) { O.nt -= 1; if (O.num >= 1 && (m.isPlayer || m.dist < 40)) G.dnums.push({ x: m.pos.x - 0.3, y: m.pos.y + 2.3, z: m.pos.z, v: '+' + Math.round(O.num), col: '#7dff9a', t: 0 }); O.num = 0; }
};
function drainTick76(O) {   /* Drain: each orb still circling pulls life from the nearest foe within 8 m, or from the land */
  const m = O.m, T = SHD76.drn.tick, R = SHD76.drn.R, seen = see66(m.pos.x, m.pos.z, 100);
  let land = 0;
  for (const f of O.F) {
    if (f.st !== 0) continue;
    const q = natFoe76(m, m.pos.x, m.pos.y + 1.2, m.pos.z, R, null);
    if (q) {
      const pre = q.hp + (q.shield || 0) + (q.jdShield94 || 0); damage(q, O.drn * T, m, 'drain76', q.pos.x, q.pos.y + 1, q.pos.z);
      const took = Math.max(0, pre - (q.state === 'alive' ? q.hp + (q.shield || 0) + (q.jdShield94 || 0) : 0)), h = heal9q76(m, took); O.num += h;
      if (seen) G.streaks.push({ x0: q.pos.x, y0: q.pos.y + (q.isMon ? q.hitY : 1.1), z0: q.pos.z, x1: f.x, y1: f.y, z1: f.z, t: 0, life: 0.2, col: O.blood ? BLOOD76 : SHD_COL, w: 0.22 });
    } else land++;
  }
  if (!land) return;
  O.num += heal9q76(m, land * O.drn * SHD76.drn.land * T);
  if ((O.scT -= T) <= 0) { O.scT = SHD76.drn.scar; const gy = groundAt(m.pos.x, m.pos.z, m.pos.y + 1); if (m.pos.y - gy < 1.5) scar48(m.pos.x, m.pos.z, 3.2, 'wither76', 45); }   /* the grass withers where you stand */
  if ((O.trT -= T) <= 0) {   /* a tree near you dies */
    O.trT = SHD76.drn.tree; let best = null, bd = SHD76.drn.R + 2;
    forCols(m.pos.x, m.pos.z, bd, c => { const Tr = c.tree; if (Tr && Tr.st === 0) { const d = hyp(Tr.x - m.pos.x, Tr.z - m.pos.z); if (d < bd) { bd = d; best = Tr; } } });
    if (best && witherTree76(best) && seen) look83(() => { { const f = O.F.find(g => g.st === 0) || O.F[0]; for (let i = 0; i < 3; i++) G.streaks.push({ x0: best.x + rnd(-0.6, 0.6), y0: best.y + rnd(1.5, 3.5) * best.s, z0: best.z + rnd(-0.6, 0.6), x1: f.x, y1: f.y, z1: f.z, t: 0, life: 0.45, col: [0.4, 0.75, 0.3], w: 0.2 }); burst(best.x, best.y + 2.5 * best.s, best.z, [0.35, 0.3, 0.2], 24, 3, 1.2, 0.3, 3); sfx('fizz', { x: best.x, y: best.y + 2, z: best.z }); } });
  }
  if (seen) look83(() => { if (Math.random() < 0.7) { const a = rnd(0, TAU), d = rnd(1.5, 5), x = m.pos.x + Math.cos(a) * d, z = m.pos.z + Math.sin(a) * d, gy = groundAt(x, z, m.pos.y + 1), f = O.F.find(g => g.st === 0); if (f) G.streaks.push({ x0: x, y0: gy + 0.1, z0: z, x1: f.x, y1: f.y, z1: f.z, t: 0, life: 0.3, col: [0.35, 0.6, 0.25], w: 0.12 }); } });
}
function heal9q76(m, x) { if (!m || m.state !== 'alive' || !(x > 0)) return 0; const h = Math.min(m.maxHp - m.hp, x); if (h > 0) m.hp += h; return Math.max(0, h); }   /* (a quiet heal: the numbers come once a second) */
/* a drained tree: its leaves go grey and dead, its bark dark (it grows back next match) */
function witherTree76(T) {
  if (!T || T.st !== 0 || !regrow15(T)) return false;
  scorchF15(RG15.f, RG15.n, 3); upload15(T.ci, T.start, RG15.f.subarray(0, RG15.n)); T.st = 3; return true;
}
DRAW66.dorb76 = (O) => {   /* the orbs' glow + dark trailing shadow smoke wisps (no rigid 18-box cage ring) */
  const a = Math.min(1, O.t * 5, (O.life - O.t) * 3), c = O.blood ? BLOOD76 : SHD_COL;
  for (let idx = 0; idx < O.F.length; idx++) {
    const f = O.F[idx]; if (f.st !== 0) continue;
    sprite(f.x, f.y, f.z, 0.52, c[0], c[1], c[2], 0.45 * a);
    sprite(f.x, f.y, f.z, 0.38, 0.03, 0.01, 0.05, 0.82 * a, true, sh18(7, (O.t * 0.2 + idx * 0.31) % 0.92));
    const wa = f.a + O.t * 2.4 - 0.38, r = SHD76.orb.R + 0.08 * Math.sin(O.t * 3 + idx * 2);
    sprite0(O.m.pos.x + Math.cos(wa) * r, f.y - 0.04, O.m.pos.z + Math.sin(wa) * r, 0.28, c[0] * 0.65, c[1] * 0.45, c[2] * 0.8, 0.38 * a, true, sh18(7, (idx * 0.41 + 0.17) % 0.92));
  }
};
SOLID15.push(far => {
  if (!G.p66) return;
  for (const O of G.p66) {
    if (O.k !== 'dorb76' || O.done || hyp(O.x - cam.x, O.z - cam.z) > 80) continue;
    for (const f of O.F) if (f.st === 0) instYaw15('ball', f.x, f.y, f.z, 0.17, O.t * 3, 0, 0, O.blood ? [0.28, 0.02, 0.07] : VOID76, 0.1);
  }
});
BOTR66.p6dorb = (b, t, d) => !(b.dorb76 && !b.dorb76.done) && (lineNum76(b, 'r', 'sac') > 0 ? d < 20 && b.hp > 0.45 * b.maxHp : d < 32);   /* (paying health, a bot waits until the foe is close enough to hit) */

/* ---------- the ultimate: Darkness → Summon → Resurrect ---------- */
const shdUltCast76 = (m, A) => {   /* (round you, moving with you — FX66.dome76) */
  const n = ults68(m).length, D = SHD76.dome;
  for (const e of G.p66) if (e.k === 'dome76' && e.m === m && !e.end) e.end = Math.max(e.t, 1e-3);   /* (one darkness a mage) */
  const y = groundAt(m.pos.x, m.pos.z, m.pos.y + 3);
  const E = { k: 'dome76', m, x: m.pos.x, y, z: m.pos.z, R: D.R, t: 0, dg76: true, n, life: n >= 2 ? D.life2 : D.life, dep: new Map(), acc: 0, und: [], due: [], risen: 0, sd: rnd(0, TAU), end: 0, lich: null };
  for (let i = 0; i < SHD76.und.n[Math.min(3, n) - 1]; i++) E.due.push({ at: SHD76.und.first + i * SHD76.und.gap, mage: false });
  G.p66.push(E);
  if (see66(m.pos.x, m.pos.z, 220)) {
    flash(m.pos.x, y + 3, m.pos.z, 26, [0.45, 0.2, 0.7], 1.6);
    G.rings.push({ x: m.pos.x, y, z: m.pos.z, t: 0, life: (SHD76.dome.wave || 0.7) + 0.16, R: D.R * 1.12, col: SHD_COL, shock99: true, dbl99: true, far99: 220 });
    for (let i = 0; i < 8; i++) { const a = E.sd + i * (TAU / 8), rr = D.R * 0.75; G.streaks.push({ x0: m.pos.x + Math.cos(a) * 1.2, y0: y + 0.45, z0: m.pos.z + Math.sin(a) * 1.2, x1: m.pos.x + Math.cos(a) * rr, y1: y + fxr83(0.8, 3.2), z1: m.pos.z + Math.sin(a) * rr, t: 0, life: 0.42, col: i % 2 ? SHD_COL : [0.3, 0.08, 0.48], w: 0.34 }); }
    burst(m.pos.x, y + 0.5, m.pos.z, VOID76, 40, 8, 0.9, 0.4, -1); sfx('summon', { x: m.pos.x, y, z: m.pos.z }); sfx('gravity', { x: m.pos.x, y, z: m.pos.z }); G.shake = Math.max(G.shake, clamp(1 - hyp(m.pos.x - cam.x, m.pos.z - cam.z) / 60, 0, 1) * 0.25);
  }
};
ULT66.u13dark = { id: 'darkness', name: 'Darkness', el: 'shadow', range: 45, near: 14, whole76: true, desc: 'Darkness 24 m across round you for 12 s, moving with you: foes in it take damage that deepens; four undead rise and fight for you, rising again 3 s after they fall', cast: shdUltCast76 };
ULT66.u13summon = { id: 'legion', name: 'Legion', el: 'shadow', range: 45, desc: 'Up to six undead, and the darkness lasts 15 s', cast() {} };
ULT66.u13raise = { id: 'lichking', name: 'Lich King', el: 'shadow', range: 45, desc: 'The Lich King rises behind you: while he stands your undead are soldiers, half again as tough and as hard-hitting', cast() {} };
function inDome76(E, q, pad) { return hyp(q.pos.x - E.x, q.pos.z - E.z) < (E.k === 'dome76' && E.t < SHD76.dome.wave && !(pad > 0) ? wave89(E) : E.R + (pad || 0)) && Math.abs(q.pos.y - E.y) < 9; }   /* (while the darkness rolls out, only as far as it has reached: 1950) */
FX66.dome76 = (E, dt) => {
  G.dome89 = E;   /* (the dome being run: foesIn16 reaches only as far as its wave, 1950) */
  try {
    const D = SHD76.dome, m = E.m;
    if (!E.end && (E.t >= E.life || m.state !== 'alive')) E.end = Math.max(E.t, 1e-3);   /* its time is up, or its caster fell: it fades */
    if (E.end) { if (E.und.length) { for (const u of E.und) if (u.state === 'alive') { u.state = 'dead'; shdGone76(u); } E.und.length = 0; } if (E.lich && E.lich.state === 'alive') { E.lich.state = 'dead'; shdGone76(E.lich); } return E.t - E.end < D.fade; }
    { const k = Math.min(1, dt * D.follow); E.x += (m.pos.x - E.x) * k; E.z += (m.pos.z - E.z) * k; E.y += (groundAt(E.x, E.z, m.pos.y + 3) - E.y) * k; }   /* (it moves with you) */
    if (E.n >= 3 && !E.lich && E.t >= LCH88.at) lich88(E);   /* the Lich King */
    { const L = !!(E.lich && E.lich.state === 'alive'); for (const u of E.und) if (u.state === 'alive') soldier88(u, L); }
    /* the darkness: deeper the longer you stay; leaving starts it over */
    if ((E.acc += dt) >= D.tick) {
      E.acc -= D.tick;
      const inside = new Set();
      for (const q of foesIn16(m, E.x, E.y, E.z, E.R, 9)) {
        if (q.shd76 && q.owner === m) continue;
        inside.add(q); const d = E.dep.get(q) || 0, r = Math.min(D.max, D.r0 + D.grow * d); E.dep.set(q, d + D.tick);
        damage(q, r * D.tick, m, 'dome76', q.pos.x, q.pos.y + 1, q.pos.z);
      }
      for (const q of E.dep.keys()) if (!inside.has(q)) E.dep.delete(q);
    }
    /* Summon: the undead rise, and rise again 3 s after one falls */
    if (E.due.length) for (let i = E.due.length - 1; i >= 0; i--) if (E.t >= E.due[i].at) { const d = E.due[i]; E.due.splice(i, 1); undead76(E, d.mage ? 'wight76' : 'undead76', null); }
    for (let i = E.und.length - 1; i >= 0; i--) { const u = E.und[i]; if (u.state !== 'alive') { E.und.splice(i, 1); if (!u.risen76 && E.t + SHD76.und.back < E.life) E.due.push({ at: E.t + SHD76.und.back, mage: u.kind === 'wight76' }); } }
  } finally { G.dome89 = null; }
};
/* (Resurrect is gone — the dead no longer rise as undead mages; eliminate still asks) */

/* ---------- the undead ---------- */
MON.undead76 = { name: 'Undead', hp: SHD76.und.hp, r: 0.5, hitY: 1.0, aimY: 1.1, speed: 4.8 /* was 3.8 — they keep up with you */, aggro: 0 };
MON.wight76 = { name: 'Undead Mage', hp: SHD76.wig.hp, r: 0.5, hitY: 1.05, aimY: 1.2, speed: 3.6, aggro: 0 };
function undead76(E, kind, R0) {
  const m = E.m; let x, z;
  if (R0) { x = R0.x; z = R0.z; }
  else {
    const F = foesIn16(m, E.x, E.y, E.z, E.R, 9).filter(q => !q.isMon), q = F.length && Math.random() < SHD76.und.near ? pick(F) : null;
    for (let t = 0; t < 12; t++) {
      const a = rnd(0, TAU), d = q ? rnd(3.5, 6) : Math.sqrt(Math.random()) * E.R * 0.85;
      x = (q ? q.pos.x : E.x) + Math.cos(a) * d; z = (q ? q.pos.z : E.z) + Math.sin(a) * d;
      if (hyp(x - E.x, z - E.z) > E.R - 0.8) continue;
      const gy = groundAt(x, z, E.y + 3); if (Math.abs(gy - E.y) < 6 && !pointBlocked(x, gy + 1, z)) break;
    }
  }
  const U = makeMonster(kind, x, z, { x, z });
  Object.assign(U, { owner: m, shd76: true, dome76: E, noPlate76: true, foe: null, th76: 0, act: null, atk: 0.4 + rnd(0, 0.5), boltT: 1 + rnd(0, 0.6), yaw: Math.atan2(E.x - x, E.z - z), off76: rnd(0, TAU), name: m.isPlayer ? 'Your undead' : `${m.name}'s undead` });
  if (kind === 'wight76') U.name = m.isPlayer ? 'Your undead mage' : `${m.name}'s undead mage`;
  if (R0) { U.risen76 = true; U.col76 = R0.col; U.name = `Risen ${R0.name}`; }
  E.und.push(U);
  if (see66(x, z, 160)) {
    burst(x, U.pos.y + 0.2, z, [0.3, 0.24, 0.18], 18, 4, 0.7, 0.25, 6); burst(x, U.pos.y + 0.4, z, VOID76, 14, 3, 0.8, 0.35, -1);
    G.rings.push({ x, y: U.pos.y + 0.08, z, t: 0, life: 0.45, R: 1.85, col: SHD_COL, shock99: true, far99: 160 });
    if (R0) { flash(x, U.pos.y + 1.2, z, 6, SHD_COL, 1.4); sfx('summon', U.pos); } else if (FXR18() < 0.4) sfx('thud', U.pos);
  }
  return U;
}
function shdGone76(q) {   /* it crumbles: bones, rags and a little darkness */
  if (!see66(q.pos.x, q.pos.z, 150)) return;
  burst(q.pos.x, q.pos.y + 0.9, q.pos.z, BONE76, 18, 4, 0.7, 0.18, 9); burst(q.pos.x, q.pos.y + 0.8, q.pos.z, VOID76, 12, 3, 0.8, 0.35, -1);
  if (q.kind === 'wight76') burst(q.pos.x, q.pos.y + 0.8, q.pos.z, q.col76 ? q.col76.robe : [0.25, 0.16, 0.32], 10, 3, 0.8, 0.2, 3);
}
function undFoe76(U, E) {   /* the nearest foe of the dome's caster inside the dome (mages first), in sight */
  const o = U.owner; let best = null, bd = 1e9;
  for (const q of G.mages) {
    if (q === o || q.state !== 'alive' || ally(q, o) || !inDome76(E, q, SHD76.und.out)) continue;
    let d = hyp(q.pos.x - U.pos.x, q.pos.z - U.pos.z); if (q.isMon) d += 6;
    if (d < bd) { bd = d; best = q; }
  }
  return best;
}
function keepIn76(U, E) { const dx = U.pos.x - E.x, dz = U.pos.z - E.z, d = hyp(dx, dz), L = E.R + SHD76.und.out;   /* (they may step out after a foe at the edge — foes fight from about 20 m, outside the 12 m of darkness: in a match the…) */ if (d > L) { U.pos.x = E.x + dx / d * L; U.pos.z = E.z + dz / d * L; } }
function aiUndead76(U, dt, sp) {   /* (monAI) */
  const E = U.dome76, o = U.owner, S = SHD76.und;
  if (!E || E.end || !o || o.state !== 'alive') { U.state = 'dead'; shdGone76(U); return; }
  if (U.kind === 'lich88') { U.target = o; aiLich88(U, dt, sp, E); return; }   /* the Lich King */
  U.target = o;   /* (so the storm-edge rule never walks it out of the dome) */
  if (U.t < S.rise) { if (see66(U.pos.x, U.pos.z, 120) && FXR18() < 0.5) part(U.pos.x + fxr83(-0.5, 0.5), U.pos.y + 0.1, U.pos.z + fxr83(-0.5, 0.5), fxr83(-1.5, 1.5), fxr83(1.5, 3.5), fxr83(-1.5, 1.5), 0.6, 0.12, 0.3, 0.3, 0.24, 0.18, 0.9, 6, 0.5); return; }   /* clawing out of the ground */
  if (U.act) {
    const a = U.act; a.t += dt;
    if (a.f && a.f.state === 'alive') monFace(U, a.f, dt, 8);
    if (!a.done && a.t >= a.wind) { a.done = true; if (U.kind === 'wight76') wBolt76(U, a.f); else if (a.f && a.f.state === 'alive' && hyp(a.f.pos.x - U.pos.x, a.f.pos.z - U.pos.z) < S.reach + (a.f.hitR || 0.5) + 0.6) clawHit76(U, a.f); }
    if (a.t >= a.wind + 0.35) U.act = null;
    return;
  }
  if ((U.th76 -= dt) <= 0) { U.th76 = S.think; U.foe = undFoe76(U, E); }
  const f = U.foe && U.foe.state === 'alive' && inDome76(E, U.foe, SHD76.und.out) ? U.foe : null;
  if (!f) {   /* nobody inside: drift round the dome's heart (or round you, if you are in it) */
    const c = inDome76(E, o) ? o.pos : E, an = U.off76 + U.t * 0.25, gx = c.x + Math.sin(an) * 3.5, gz = c.z + Math.cos(an) * 3.5;
    if (hyp(gx - U.pos.x, gz - U.pos.z) > 1.2) monMove(U, gx, gz, sp * 0.5, dt); keepIn76(U, E); return;
  }
  const d = hyp(f.pos.x - U.pos.x, f.pos.z - U.pos.z), fr = f.hitR || 0.5;
  if (U.kind === 'wight76') {   /* an undead mage keeps its distance and throws dark bolts */
    if (U.boltT > 0) U.boltT -= dt;
    if (d < SHD76.wig.far && U.boltT <= 0 && sp > 0 && hasLOS(U.pos.x, U.pos.y + 1.5, U.pos.z, f.pos.x, f.pos.y + 1.1, f.pos.z)) { U.boltT = SHD76.wig.every; U.act = { t: 0, wind: 0.4, f, done: false }; return; }
    if (d > SHD76.wig.keep + 3) monMove(U, f.pos.x, f.pos.z, sp, dt); else if (d < SHD76.wig.keep - 2) monMove(U, U.pos.x - (f.pos.x - U.pos.x), U.pos.z - (f.pos.z - U.pos.z), sp * 0.7, dt); else monFace(U, f, dt, 6);
    keepIn76(U, E); return;
  }
  if (d < S.reach + fr && U.atk <= 0 && sp > 0) { U.atk = S.clawCd; U.act = { t: 0, wind: S.wind, f, done: false }; return; }
  monMove(U, f.pos.x, f.pos.z, sp, dt); keepIn76(U, E);
}
function clawHit76(U, f) {
  damage(f, SHD76.und.claw * (U.sol88 ? LCH88.sol.claw : 1), U, 'undead76', f.pos.x, f.pos.y + 1.1, f.pos.z);   /* (a soldier hits half again as hard) */
  if (see66(f.pos.x, f.pos.z, 100)) { burst(f.pos.x, f.pos.y + 1.1, f.pos.z, [0.75, 0.72, 0.65], 6, 3, 0.25, 0.1); if (FXR18() < 0.5) sfx('swing', U.pos); }
}
function wBolt76(U, f) {
  if (!f || f.state !== 'alive') return;
  const ox = U.pos.x + Math.sin(U.yaw) * 0.5 + Math.cos(U.yaw) * 0.35, oy = U.pos.y + 1.9, oz = U.pos.z + Math.cos(U.yaw) * 0.5 - Math.sin(U.yaw) * 0.35;
  const T = hyp(f.pos.x - ox, f.pos.z - oz) / SHD76.wig.spd, tx = f.pos.x + (f.vel.x || 0) * T * 0.6, ty = f.pos.y + (f.isMon ? f.hitY : 1.1), tz = f.pos.z + (f.vel.z || 0) * T * 0.6;
  let dx = tx - ox, dy = ty - oy, dz = tz - oz; const L = hyp3(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
  spawnProj(U, 'wbolt76', 'wight76', { x: ox, y: oy, z: oz }, dx, dy, dz, SHD76.wig.spd, 0.8, SHD76.wig.bolt, 0.22, SHD_COL);
  if (see66(ox, oz, 110)) { burst(ox, oy, oz, SHD_COL, 6, 2, 0.3, 0.12); sfx('shadow', U.pos); }
}
BOLT18.wbolt76 = 1;
PK.wbolt76 = { hit(p, m, x, y, z) { damage(m, p.dmg, p.owner, p.key, x, y, z); burst(x, y, z, SHD_COL, 8, 3, 0.3, 0.16); return 'consume'; } };
function drawShd76(m, u) {   /* (drawMonster) */
  if (m.kind === 'lich88') { drawLich88(m, u); return; }   
  if (!LM.sk76) buildShd76();
  const a = m.anim, rise = clamp(m.t / SHD76.und.rise, 0, 1), sink = (1 - rise) * (1 - rise) * 1.9;
  monBase(m, 1); if (sink > 0) M4.translate(MTM, 0, -sink, 0);
  const A = m.act, mv = clamp(hyp(m.kv.x, m.kv.z) / 2.5, 0, 1), w = Math.sin(a * 6.5) * 0.55 * mv, bob = Math.abs(Math.sin(a * 6.5)) * 0.04 * mv, lean = Math.sin(a * 1.7 + m.off76) * 0.05;
  if (m.kind === 'wight76') {
    const c = m.col76 ? m.col76 : null, rb = c ? mixc(c.robe, [0.1, 0.08, 0.12], 0.35) : [0.24, 0.15, 0.3], hd = c ? mixc(c.hat || c.robe, [0.1, 0.08, 0.12], 0.35) : [0.18, 0.11, 0.23];
    const up = A ? (A.done ? -1.2 : -2.2 * clamp(A.t / A.wind, 0, 1)) : -0.3 + 0.08 * Math.sin(a * 2);
    gl.uniform3f(u.uTint, rb[0], rb[1], rb[2]); part2(u, LM.wRobe76, 0, bob, 0, lean * 0.5, 0, 0);
    gl.uniform3f(u.uTint, hd[0], hd[1], hd[2]); part2(u, LM.wHood76, 0, bob, 0, lean, 0, 0);
    gl.uniform3f(u.uTint, 1, 1, 1);
    part2(u, LM.wBody76, 0, bob, 0, lean, 0, 0);
    gl.uniform3f(u.uTint, rb[0], rb[1], rb[2]); part2(u, LM.wArm76, -0.24, 1.42 + bob, 0, -0.2 + w * 0.4, 0, 0.15); part2(u, LM.wArmS76, 0.24, 1.42 + bob, 0, up, 0, -0.12);
    gl.uniform3f(u.uTint, 1, 1, 1);
    return;
  }
  let ra = -0.45 - w * 0.5, la = -0.35 + w * 0.5;
  if (A) { const f = clamp(A.t / A.wind, 0, 1); ra = A.done ? -0.15 : -0.45 - 2.1 * f; }   /* the sword goes up, then comes down */
  part2(u, LM.skLeg76, -0.12, 0.95 + bob, 0, w, 0, 0); part2(u, LM.skLeg76, 0.12, 0.95 + bob, 0, -w, 0, 0);
  const sol = !!m.sol88;   /* (bare bones — or, while the Lich King stands, a soldier: helmet, breastplate, shield) */
  part2(u, sol ? LM.sk76 : LM.sk88, 0, bob, 0, lean, 0, 0); if (sol) part2(u, LM.cuir88, 0, bob, 0, lean, 0, 0);
  part2(u, sol ? LM.skArmL76 : LM.skArmL88, -0.22, 1.46 + bob, 0, la, 0, 0.12); part2(u, LM.skArmR76, 0.22, 1.46 + bob, 0, ra, 0, -0.1);
}
/* the bodies: built the first time one is drawn */
function buildShd76() {
  const back = setMat89(7601, [[BONE76, MAT89.bone], [[0.7, 0.66, 0.56], MAT89.bone], [[0.92, 0.9, 0.82], MAT89.bone], [[0.06, 0.04, 0.05], MAT89.bone], [RAG76, MAT89.cloth], [[0.44, 0.41, 0.38], MAT89.metal], [[0.48, 0.32, 0.2], MAT89.metal], [[0.4, 0.28, 0.17], MAT89.wood], [[0.33, 0.23, 0.14], MAT89.wood], [[0.28, 0.17, 0.12], MAT89.leather], [[0.92, 0.92, 0.92], MAT89.cloth], [[0.3, 0.22, 0.15], MAT89.wood], [[0.25, 0.16, 0.1], MAT89.leather], [[0.05, 0.03, 0.06], MAT89.cloth]], MAT89.bone);   /* (its colours → materials, its own dice: setMat89, 1940) */
  try {
    const bone = BONE76, bone2 = [0.7, 0.66, 0.56], dk = [0.06, 0.04, 0.05], eye = [0.95, 0.5, 1], rag = RAG76, iron = [0.44, 0.41, 0.38], rust = [0.48, 0.32, 0.2], wood = [0.4, 0.28, 0.17], wood2 = [0.33, 0.23, 0.14];
    const skull = (b, y, helm) => {   /* a skull: cranium, cheekbones, a jaw; dark sockets with a violet spark in each */
      b.push().t(0, y, 0).ico(0.125, bone, { sx: 0.88, sy: 1, sz: 1.08, detail: 1 }).pop();
      b.push().t(0, y - 0.1, 0.035).box(0.13, 0.05, 0.11, bone2).pop();
      for (const s of [-1, 1]) { b.push().t(s * 0.045, y + 0.005, 0.107).box(0.045, 0.04, 0.02, dk).pop(); b.push().t(s * 0.045, y + 0.005, 0.116).box(0.016, 0.016, 0.01, eye, { e: 1 }).pop(); }
      b.push().t(0, y - 0.04, 0.118).box(0.022, 0.03, 0.01, dk).pop();
      for (let i = 0; i < 5; i++) b.push().t(-0.04 + i * 0.02, y - 0.075, 0.105).box(0.012, 0.018, 0.008, [0.92, 0.9, 0.82]).pop();   /* teeth */
      if (helm) {   /* a Norman nasal helmet: a conical iron cap with a nose guard */
        b.push().t(0, y + 0.02, 0).cyl(10, 0.135, 0.02, 0.17, iron, { vary: 0.05 }).pop();
        b.push().t(0, y + 0.02, 0).cyl(10, 0.137, 0.135, 0.03, rust).pop();
        b.push().t(0, y - 0.02, 0.128).box(0.025, 0.09, 0.012, iron).pop();
      }
    };
    /* the skeleton warrior: pelvis, spine, ribs, skull (and its helmet: a soldier's), rags */
    const body88 = (helm) => { const b = new MB();
    b.push().t(0, 0.97, 0).ico(0.1, bone, { sx: 1.5, sy: 0.75, sz: 0.9 }).pop();
    for (let i = 0; i < 7; i++) b.push().t(0, 1.03 + i * 0.065, -0.05).box(0.055, 0.04, 0.05, i % 2 ? bone2 : bone).pop();   /* the spine */
    for (let lv = 0; lv < 5; lv++) {   /* ribs curving round from the spine to the breastbone */
      const y = 1.22 + lv * 0.055, rx = 0.15 - 0.012 * Math.abs(lv - 2), rz = 0.1;
      for (const s of [-1, 1]) { const P = []; for (let k = 0; k <= 6; k++) { const an = -Math.PI / 2 + k / 6 * (Math.PI - 0.45); P.push([s * Math.cos(an) * rx, y - 0.02 * Math.sin(k / 6 * Math.PI), Math.sin(an) * rz - 0.01, 0.013]); } b.tube(P, bone, { seg: 4 }); }
    }
    b.push().t(0, 1.31, 0.095).box(0.035, 0.2, 0.02, bone2).pop();   /* the breastbone */
    for (const s of [-1, 1]) b.push().t(s * 0.11, 1.48, 0.0).rz(s * 1.45).cyl(5, 0.018, 0.018, 0.13, bone2).pop();   /* collarbones */
    b.push().t(0, 1.5, -0.03).cyl(6, 0.03, 0.03, 0.06, bone).pop();
    skull(b, 1.63, helm);
    b.push().t(0, 0.86, 0.06).box(0.26, 0.24, 0.03, rag, { vary: 0.1 }).pop(); b.push().t(0, 0.86, -0.07).box(0.27, 0.26, 0.03, rag, { vary: 0.1 }).pop();   /* a torn loincloth */
    for (let i = 0; i < 4; i++) b.push().t(-0.09 + i * 0.06, 0.72, 0.06).rx(Math.PI).crystal(3, 0.03, 0.12 + 0.05 * (i % 2), rag, { e: 0 }).pop();
    b.push().t(0.02, 1.02, 0.0).rz(0.35).box(0.34, 0.05, 0.2, [0.28, 0.17, 0.12], { vary: 0.1 }).pop();   /* a rotten belt */
    return b.build(); };
    LM.sk76 = body88(true); LM.sk88 = body88(false);
    { const cu = new MB(); cu.push().t(0, 1.31, 0.01).ico(0.2, iron, { sx: 1.05, sy: 1.2, sz: 0.72, detail: 1 }).pop(); cu.push().t(0, 1.12, 0.01).box(0.3, 0.07, 0.2, rust).pop(); for (const sd of [-1, 1]) cu.push().t(sd * 0.2, 1.47, 0).ico(0.08, iron, { sy: 0.6 }).pop(); LM.cuir88 = cu.build(); }   /* (a soldier's iron breastplate and shoulder pieces) */
    const leg = new MB();   /* hip to toe: thigh bone, knee, shin, a bony foot */
    leg.push().t(0, -0.45, 0).cyl(5, 0.03, 0.04, 0.45, bone).pop(); leg.push().t(0, -0.46, 0.01).ico(0.045, bone2).pop();
    leg.push().t(0, -0.9, 0).cyl(5, 0.026, 0.032, 0.43, bone).pop(); leg.push().t(0, -0.93, 0.05).box(0.08, 0.035, 0.19, bone2).pop();
    LM.skLeg76 = leg.build();
    const arm = (b2) => { b2.push().t(0, -0.31, 0).cyl(5, 0.024, 0.03, 0.31, bone).pop(); b2.push().t(0, -0.32, 0).ico(0.035, bone2).pop(); b2.push().t(0, -0.6, 0).cyl(5, 0.02, 0.024, 0.27, bone).pop(); b2.push().t(0, -0.65, 0.01).box(0.06, 0.08, 0.04, bone2).pop(); };
    const ar = new MB(); arm(ar);   /* the right arm and its arming sword (straight, double-edged, a cross guard, a round pommel) */
    ar.push().t(0, -0.67, 0.0).rx(Math.PI / 2).push().t(0, -0.06, 0).cyl(6, 0.016, 0.016, 0.13, [0.25, 0.16, 0.1]).pop()
      .push().t(0, 0.075, 0).box(0.17, 0.022, 0.03, iron).pop().push().t(0, -0.075, 0).ico(0.028, iron).pop()
      .push().t(0, 0.09, 0).box(0.045, 0.66, 0.008, mixc(iron, rust, 0.35), { vary: 0.06 }).pop().push().t(0, 0.09, 0.005).box(0.01, 0.6, 0.002, [0.3, 0.27, 0.25]).pop()
      .push().t(0, 0.75, 0).crystal(4, 0.026, 0.08, iron, { e: 0 }).pop().pop();
    LM.skArmR76 = ar.build();
    const al = new MB(); arm(al);   /* the left arm and its round shield: planks round an iron boss, an iron rim */
    al.push().t(0, -0.52, 0.09).rx(Math.PI / 2).push().t(0, 0, 0).cyl(14, 0.29, 0.29, 0.035, wood, { cap1: true, vary: 0.08 }).pop()
      .push().t(0, -0.005, 0).cyl(14, 0.305, 0.305, 0.045, iron).pop()
      .push().t(0, 0.035, 0).ico(0.065, iron, { sy: 0.6 }).pop();
    for (let i = -2; i <= 2; i++) al.push().t(i * 0.11, 0.037, 0).box(0.008, 0.002, 0.5 - Math.abs(i) * 0.07, wood2).pop();
    al.pop();
    LM.skArmL76 = al.build();
    { const al2 = new MB(); arm(al2); LM.skArmL88 = al2.build(); }   /* (a bare left arm — no shield until the Lich King comes) */
    /* the undead mage: a skull in a hood, a ragged robe (both tinted with the mage's own colours), bony hands, a gnarled staff */
    const W = [0.92, 0.92, 0.92];
    const rb = new MB(); rb.lathe([[0.44, 0.02], [0.41, 0.3], [0.34, 0.7], [0.27, 1.05], [0.24, 1.3], [0.2, 1.45], [0.1, 1.52]], (i) => scl(W, 0.82 + 0.03 * i), { seg: 14, rf: (an, y) => 1 + (y < 0.4 ? 0.07 * Math.sin(an * 7) : 0), dy: (an, y, i) => i === 0 ? 0.08 * Math.sin(an * 9) : 0 });
    LM.wRobe76 = rb.build();
    const hd = new MB(); hd.lathe([[0.16, 1.44], [0.19, 1.58], [0.17, 1.74], [0.09, 1.86], [0.0, 1.9]], (i) => scl(W, 0.8 + 0.04 * i), { seg: 12, a0: Math.PI / 2 + 0.75, a1: Math.PI / 2 + TAU - 0.75 });
    LM.wHood76 = hd.build();
    const wb = new MB(); skull(wb, 1.62, false); wb.push().t(0, 1.62, -0.02).ico(0.15, [0.05, 0.03, 0.06], { sz: 0.8 }).pop();   /* the hood's shadow behind the face */
    LM.wBody76 = wb.build();
    const sv = new MB(); sv.push().t(0, -0.55, 0).cyl(6, 0.07, 0.05, 0.55, scl(W, 0.85)).pop(); LM.wArm76 = sv.build();
    const ss = new MB(); ss.push().t(0, -0.55, 0).cyl(6, 0.07, 0.05, 0.55, scl(W, 0.85)).pop();
    ss.push().t(0, -0.6, 0.02).box(0.06, 0.08, 0.05, bone).pop();
    ss.push().t(0, -0.62, 0.05).lathe([[0.022, -0.5], [0.028, -0.2], [0.024, 0.3], [0.03, 0.8], [0.045, 0.9]], (i) => scl([0.3, 0.22, 0.15], 0.8 + 0.05 * i), { seg: 6, rf: (an, y) => 1 + 0.15 * Math.sin(y * 11 + an * 2) }).push().t(0, 0.97, 0).crystal(5, 0.06, 0.2, SHD_COL, { e: 1 }).pop().pop();
    LM.wArmS76 = ss.build();
  } finally { Object.assign(MB89, back); }
}
//# sourceURL=game/7-elements/1100_v76_12_shadow-rodzell-s-line.js
