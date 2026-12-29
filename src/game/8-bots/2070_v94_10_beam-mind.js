/* ===== 2070_v94_10_beam-mind.js · 8 Bots & Monsters ===== */ 'use strict';
/* ===== A rival that knows its stream: Arcane's beam, Fire's flamethrower ===== */

const MIND9410 = {
  every: 0.4,   /* seconds between two looks at the moment */
  cands: 5,     /* the foes tried as the aim: the nearest in reach it can see */
  pad: 0.45,    /* how far off the beam's line a foe may stand and still be on it (a step it may take) */
  near: 6,      /* a foe this close while it is being hit: no standing still to charge the beam */
  habit: 0.06,  /* a moment's pull with no reason but habit, at an average player's H */
  gain: 2,      /* how hard a stream's worth (orb hits a second over its orbs) pulls */
  edge: 0.05,   /* the worth it must clear first (a near thing is not worth 2 s standing still) */
  reserve: 10,  /* mana kept back while it streams */
  hitB: 0.92,   /* a rival's beam on a moving foe: how often a hit lands (measured 0.9-1.0: tests/mind9410.mjs) */
  w: { low: 1.35, mon: 0.45, boss: 0.9 },   /* a foe on the line: nearly down, a monster, a boss */
  flee: 0.3, range: 0.1, low: 0.3   /* (spent, risk and bounce — the Reflect's — are gone with it) */
};

/* what a foe on the line is worth */
function w9410(q) {
  const W = MIND9410.w; let w = q.isBoss ? W.boss : q.isMon ? W.mon : 1;
  if (eff(q) < 0.35 * ((q.maxHp || 1) + (q.shieldMax || 0))) w *= W.low;
  return w;
}
const low9410 = m => eff(m) < MIND9410.low * (m.maxHp + (m.shieldMax || 0));
/* how likely a foe is to raise Reflect while the stream runs */

/* the line (the beam) or the cone */
function streamLine9410(b, f, K) {
  const ox = b.pos.x, oy = b.pos.y + 1.6, oz = b.pos.z, fy = f.pos.y + (f.isMon ? f.aimY || f.hitY || 1 : 1.15);   /* (from about where its weapon's tip will be) */
  let dx = f.pos.x - ox, dy = fy - oy, dz = f.pos.z - oz; const d = hyp3(dx, dy, dz) || 1;
  if (d > K.range) return null;
  dx /= d; dy /= d; dz /= d;
  const cone = !!K.cone, on = [];
  for (const q of G.mages) {
    if (q === b || q.state !== 'alive' || ally(q, b) || passSummon(q, b)) continue;
    const qy = q.pos.y + (q.isMon ? q.hitY || 1 : 1.1), ex = q.pos.x - ox, ey = qy - oy, ez = q.pos.z - oz, s = ex * dx + ey * dy + ez * dz;
    if (s < 0.5 || s > K.range) continue;
    const off = hyp3(ex - dx * s, ey - dy * s, ez - dz * s), R = q.isMon ? (q.hitR || 1) * 0.8 : 0.4;
    const cAng = K.coneOf ? K.coneOf(d) : K.cone;
    if (off > (cone ? 0.35 + s * Math.tan(cAng) + R : (K.w || 0.3) + R + MIND9410.pad)) continue;
    if (q !== f && !hasLOS(ox, oy, oz, q.pos.x, qy, q.pos.z)) continue;
    on.push({ q, s });
  }
  if (!on.length) return null;
  on.sort((a, c) => a.s - c.s);
  let v = 0, k = 1, n = 0;
  for (const h of on) {
    v += k * w9410(h.q); n++;
    if (!cone) { k *= K.fall || 1; if (n >= (K.most || 3)) break; }
  }
  return { n, v, front: on[0].q, d: on[0].s };
}
/* the hold a rival plans (its player's, then the moment's), before the dice of how long exactly */
function plan9410(b, L, P) {
  let T = P.lzT || CAL862.prior.lzT;
  if (L.n >= 2) T *= 1.3;
  if (L.front.isBoss) T *= 1.4;
  return T;
}
/* what streaming at L (a line from streamLine9410) is worth to b, a second, over its orbs (in orb hits): e — and its parts */
function streamGain9410(b, L, K) {
  const M = MIND9410, ai = b.ai, P = ai.P || {}, f = L.front, d = L.d, sp = hyp(f.vel.x, f.vel.z);
  const held = f.rootT > 0 || f.stun88 > G.time || (b.ultAt9410 && G.time - b.ultAt9410 < 3.5 && bookOf38(b) === 'arcane'), still = held || sp < 1.5 || f.slowT > 0 || f.chillT76 > 0;
  const busy = f.ai ? !!f.ai.target && f.ai.target !== b : !!f.lastHit && f.lastHit !== b && f.hurtT < 1.5;
  const A = CAL862.aim, hitO = clamp((A[0] + A[1] * clamp(ai.skill, 0, 1.15) + A[2] * d) * (held ? 1.6 : still ? 1.35 : 1) * (busy ? 1.15 : 1) * (f.isBoss ? 1.6 : 1), 0.05, 0.92);   /* (a gold fairy or shield soaks orbs and streams alike) */
  const hitB = still || f.isBoss || K.cone ? 1 : M.hitB;   /* (the flamethrower's cone is wide: what is in reach burns) */
  const mc = K.manaOf ? K.manaOf(b, { ftU: clamp((d - 4) / 26, 0, 1) }) : K.mana;
  const keep = M.reserve, T = clamp(Math.min(plan9410(b, L, P), (b.mana - keep - mc) / (mc / K.tick) + K.tick), 0, 9);   /* (the reserve is a blink's) */
  const nT = Math.max(1, Math.floor(T / K.tick) + 1), climb = K === LZ85 ? lzClimb98({ n: 1 + (nT - 1) / 2 }) : 1;   /* (its climb's mean over the hold) */
  const taste = 0.6 + 2 * (P.lzLine === undefined ? CAL862.prior.lzLine : P.lzLine), V = L.v > 1 ? 1 + (L.v - 1) * taste : L.v;   /* (a line, as much as its player liked them) */
  const beam = K.k * V * hitB * climb * T, orbs = hitO * (CHG_FULL.basic + T);
  let e = (beam - orbs) / (CHG_FULL.basic + T);
  if (low9410(f) && f.vel.x * (f.pos.x - b.pos.x) + f.vel.z * (f.pos.z - b.pos.z) > 0) e += M.flee;   /* nearly down and running: finish it */
  e += M.range * (1 - Math.min(1, Math.abs(hyp(f.pos.x - b.pos.x, f.pos.z - b.pos.z) / K.range - (P.lzR || CAL862.prior.lzR)) * 2.5));   /* the distance its player likes */
  return { e, T, hitO, hitB };
}
/* the best aim for b's stream now: its line's worth with how easy its front is (no dice) — or null */
function streamBest9410(b, K, t) {
  const C = [];
  for (const q of G.mages) {
    if (q === b || q.state !== 'alive' || ally(q, b) || passSummon(q, b)) continue;
    const dq = hyp3(q.pos.x - b.pos.x, q.pos.y - b.pos.y, q.pos.z - b.pos.z); if (dq <= K.range) C.push([dq, q]);
  }
  C.sort((a, c) => a[0] - c[0]);
  let best = null;
  for (let i = 0; i < C.length && i < MIND9410.cands; i++) {
    const q = C[i][1];
    if (!(q === t && b.ai.los) && !hasLOS(b.pos.x, b.pos.y + 1.6, b.pos.z, q.pos.x, q.pos.y + 1.3, q.pos.z)) continue;
    const L = streamLine9410(b, q, K); if (!L || L.n < 1) continue;
    const W = streamGain9410(b, L, K);
    if (!best || W.e > best.e) best = { e: W.e, tg: q, n: L.n, v: L.v, L, T: W.T };
  }
  return best;
}
/* how much b wants its stream now */
function streamOdds9410(b, t) {
  const ai = b.ai, M = MIND9410, K = lzK85(b), P = ai.P || {}, no = { p: 0, B: null };
  if (ai.outside || b.disarm21 > G.time) return no;
  const keep = M.reserve, dT = t && t.state === 'alive' ? hyp3(t.pos.x - b.pos.x, t.pos.y - b.pos.y, t.pos.z - b.pos.z) : 0, nD = K.nearD || 4, fD = K.farD || 30, mc = K.manaOf ? K.manaOf(b, { ftU: clamp((dT - nD) / (fD - nD), 0, 1) }) : K.mana;
  if (b.mana < mc * 2 + keep) return no;                       /* a second of beam at current range, and a blink kept back */
  if (low9410(b) && b.hurtT < 1) return no;                         /* 2 s standing still, hurt and low: no */
  const B = streamBest9410(b, K, t); if (!B) return no;
  if (!K.cone && b.hurtT < 1.5) for (const q of G.mages) {         /* the beam: not with a foe at its throat while it is being hit */
    if (q !== b && q.state === 'alive' && !q.isMon && !ally(q, b) && hyp(q.pos.x - b.pos.x, q.pos.z - b.pos.z) < M.near) return no;
  }
  const H = P.H || 1, judge = clamp(0.4 + 0.6 * (ai.skill - 0.2) / 0.75, 0.3, 1.1), hf = 0.5 + 0.5 * Math.min(2, H);
  return { p: clamp(M.habit * H + judge * M.gain * Math.max(0, B.e - M.edge) * hf, 0, 0.85), B };   /* (habit: its player's, with no reason; judgement: what the stream is worth, readier the more its player held) */
}
/* should b start its stream now (botCastBase: about to cast its left click at t)? */
function streamWant9410(b, t) {
  const ai = b.ai, P = ai.P || {};
  if ((ai.look9410 || 0) > G.time) return null;
  ai.look9410 = G.time + MIND9410.every;
  const O = streamOdds9410(b, t), B = O.B;
  if (!B || Math.random() >= O.p) return null;
  const plan = plan9410(b, B.L, P) * (0.85 + 0.3 * Math.random());   /* (its player's hold, the moment's, and a little either way) */
  return { tg: B.tg, n: B.n, v: B.v, plan: clamp(plan, 1, 9) };
}
/* while b streams at T: go on (T), turn to the next foe on the line (another), or stop (null) */
function streamKeep9410(b, C, T, K) {
  const L = b.lz85, keep = MIND9410.reserve, dT = T && T.state === 'alive' ? hyp3(T.pos.x - b.pos.x, T.pos.y - b.pos.y, T.pos.z - b.pos.z) : 0, nD = K.nearD || 4, fD = K.farD || 30, mc = K.manaOf ? K.manaOf(b, { ftU: L.ftU !== undefined ? L.ftU : clamp((dT - nD) / (fD - nD), 0, 1) }) : K.mana;
  if (L.t >= (C.dur || 3) || b.mana < mc + keep) return null;
  if (low9410(b) && b.hurtT < 0.5) return null;                     /* hurt badly: it lets go to get away */
  const H = L.hits || [];
  if ((C.losT || 0) <= G.time) { C.losT = G.time + 0.2; C.los = T.state === 'alive' && hasLOS(b.pos.x, b.pos.y + 1.6, b.pos.z, T.pos.x, T.pos.y + 1.3, T.pos.z); }
  const d = hyp3(T.pos.x - b.pos.x, T.pos.y - b.pos.y, T.pos.z - b.pos.z);
  if (T.state !== 'alive' || !C.los || d > K.range) {   /* down, unseen or out of reach: the next on the line */
    for (const h of H) if (h.q !== T && h.q.state === 'alive') { C.losT = 0; return h.q; }
    return null;
  }
  if (L.t > 1.5 && G.time - (L.lastHit9410 || 0) > 1) return null;   /* nothing on it for a second (counted from its start) */
  return T;
}
//# sourceURL=game/8-bots/2070_v94_10_beam-mind.js
