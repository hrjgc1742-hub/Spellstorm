/* ===== 0230_v10_monsters-bosses.js · 8 Bots & Monsters ===== */ 'use strict';
/* ===== Monsters & bosses ===== */
const MON = {
  imp: { name: 'Imp', hp: 45, r: 0.8, hitY: 0, aimY: 0, speed: 8.5, hover: 1.8, aggro: 32, fly: true },
  golem: { name: 'Stone Golem', hp: 160, r: 1.3, hitY: 1.5, aimY: 1.5, speed: 4.2, aggro: 28 },
  demon: { name: 'Demon King', boss: true, hp: 4200, r: 2.4, hitY: 2.9, aimY: 2.9, speed: 4.8, aggro: 90, sc: 2.2 },
  dragon: { name: 'Elder Dragon', boss: true, hp: 4600, r: 3.2, hitY: 0, aimY: 0, speed: 12, alt: 24, aggro: 110, fly: true, sc: 1.8 },
  tree99: { name: 'Treant', hp: 50, r: 0.9, hitY: 1.5, aimY: 1.6, speed: 0, aggro: 26 }
};
const MON_COL = [1, 0.32, 0.25];   /* (bosses come through portals) */
function monsOf(f) { return G.mons.filter(m => m.state === 'alive' && (!f || f(m))); }

function makeMonster(kind, x, z, home) {
  const D = MON[kind], gy = groundAt(x, z, terrainH(x, z) + 4);
  const aliveK = D.boss && G.mt > 240 && G.alive < 25 ? lerp(0.72, 1, clamp((G.alive - 4) / 21, 0, 1)) : 1;
  const k = D.boss ? (0.45 + 0.55 * clamp(G.startN / 100, 0.25, 1)) * aliveK : 1;
  const m = {
    id: 'mon' + (G.monId = (G.monId || 0) + 1), isMon: true, isBoss: !!D.boss, kind, D, name: D.name, state: 'alive',
    pos: { x, y: D.fly ? gy + (D.hover || D.alt) : gy, z }, vel: { x: 0, y: 0, z: 0 }, kv: { x: 0, z: 0 }, yaw: rnd(0, TAU), groundY: gy, onGround: !D.fly,
    hp: D.hp * k, maxHp: D.hp * k, shield: 0, shieldMax: 0, mana: 0, maxMana: 0, cd: {}, in: { x: 0, z: 0, jump: false }, hist: [], histT: 0,
    slowT: 0, burnT: 0, burnDps: 0, burnBy: null, burnAcc: 0, flash: 0, hurtT: 9, castT: 0, rootT: 0, unboundT: 0, statT: 0, wardT: 0, wardHit: 0,
    dist: 999, kills: 0, dmgDealt: 0, deflected: 0, contrib: new Map(), hitR: D.r, hitY: D.hitY, aimY: D.aimY,
    t: 0, anim: rnd(0, 10), think: 0, target: null, atk: rnd(1.5, 3), rockT: rnd(2, 4), sumT: 18, act: null, strafe: Math.random() < 0.5 ? 1 : -1, home: home || { x, z }, outT: 0, phase: 'circle', phT: rnd(5, 7), orbit: rnd(0, TAU)
  };
  G.mages.push(m); G.mons.push(m);
  if (D.sc) { m.sc = D.sc; m.hitR = D.r * D.sc; m.hitY = D.hitY * D.sc; m.aimY = D.aimY * D.sc; }
  return m;
}
function landSpot(cx, cz, R, tries) {
  for (let t = 0; t < (tries || 40); t++) { const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * R, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, h = terrainH(x, z); if (h > 1 && h < 70 && !pointBlocked(x, h + 1, z) && !pointBlocked(x, h + 3, z)) return { x, z }; }
  return null;
}
function nearestPoi(x, z) { let b = null, bd = 1e9; for (const p of WORLD.pois) { const d = hyp(p.x - x, p.z - z); if (d < bd) { bd = d; b = p; } } return b; }

/* ---------- the director: packs of minions, then bosses on a schedule ---------- */
function director(dt) {
  if (G.over || !G.storm) return;
  if (!G.startN) G.startN = G.mages.filter(m => !m.isMon).length;
  const S = G.storm; G.monT -= dt;
  if (G.mt > 50 && G.monT <= 0) {
    G.monT = rnd(28, 38);
    const cap = 4 + Math.round(G.alive / 8), n = monsOf(m => !m.isBoss && !m.owner).length;
    if (n < cap) {
      const pl = G.player, cand = WORLD.pois.filter(p => p.kind !== 'sky' && hyp(p.x - S.cur.x, p.z - S.cur.z) < S.cur.r - 20 && (!pl || pl.state !== 'alive' || hyp(p.x - pl.pos.x, p.z - pl.pos.z) > 45));
      const p = cand.length ? pick(cand) : null, c = p ? { x: p.x, z: p.z } : landSpot(S.cur.x, S.cur.z, S.cur.r * 0.7);
      if (c) { const kinds = Math.random() < 0.5 ? ['imp', 'imp', 'imp'] : ['golem', 'golem', 'imp']; for (const k of kinds) { const s = landSpot(c.x, c.z, 10); if (s) makeMonster(k, s.x, s.z, c); } }
    }
  }
}
/* ---------- AI ---------- */
/* a boss's threat. RECORD Each boss keeps its own record, m.thr97: attacker → { v, t }. */
const THR97 = { half: 10, commit: 5, margin: 1.15, plus: 4, leash: 150, far: 1.6, out: 1, lost: 3, rival: 40, near: 0.6 };
function thrV97(e) { return e.v * Math.pow(0.5, (G.mt - e.t) / THR97.half); }
function thrOf97(b, q) { const e = b.thr97 && b.thr97.get(q); return e ? thrV97(e) : 0; }
function thrAdd97(b, s, a) {   /* (damage, step 7) */
  if (!b.isBoss || !s || s === b || !(a > 0)) return;
  const M = b.thr97 || (b.thr97 = new Map()), e = M.get(s);
  if (e) { e.v = thrV97(e) + a; e.t = G.mt; } else M.set(s, { v: a, t: G.mt });
  b.dmgBy97 = (b.dmgBy97 || 0) + a;
}
/* can boss b fight q at all: a mage on the island, or a rival boss */
function thrOk97(b, q) { return !!q && q !== b && q.state === 'alive' && (!q.isMon || (q.isBoss && !q.desc62 && !!q.fac62 && q.fac62 !== b.fac62)); }
function thrScore97(b, q) { return thrOf97(b, q) + (q.isBoss ? THR97.rival : 0); }
/* q is outside b's ground: too far from where it came down, or too far from it */
function thrFar97(b, q) { return hyp(q.pos.x - b.home.x, q.pos.z - b.home.z) > THR97.leash || hyp(q.pos.x - b.pos.x, q.pos.z - b.pos.z) > b.D.aggro * THR97.far; }
function thrSet97(b, q, why) { if (q && q !== b.target) { b.tgtT97 = G.mt; b.lost97 = 0; b.out97 = 0; b.sw97 = (b.sw97 || 0) + 1; if (b.log97s) b.log97s.push([+G.mt.toFixed(2), q.name, why || '']); } return q; }   /* (log97s: a test's record — when, whom, why) */
function bossTarget97(b) {
  const now = G.mt, dt = Math.min(1, now - (b.thk97 === undefined ? now : b.thk97)); b.thk97 = now;
  const cur = b.target;
  /* how long the target has been out of the boss's ground, or out of its reach (bossReach97, kept by the brain) */
  if (cur && thrOk97(b, cur)) { b.out97 = thrFar97(b, cur) ? (b.out97 || 0) + dt : 0; b.lost97 = b.reach97 === false ? (b.lost97 || 0) + dt : Math.max(0, (b.lost97 || 0) - dt * 2); }
  const keep = !!cur && thrOk97(b, cur) && !(b.out97 > THR97.out) && !(b.lost97 > THR97.lost) && !(thrFar97(b, cur) && hyp(cur.pos.x - b.pos.x, cur.pos.z - b.pos.z) > b.D.aggro * THR97.far * 1.25);
  if (keep && now - (b.tgtT97 === undefined ? -99 : b.tgtT97) < THR97.commit) return cur;   /* the five seconds */
  let best = null, bs = 0;
  if (b.thr97) for (const [q, e] of b.thr97) {
    const v = thrV97(e); if (v < 0.25 || q.state !== 'alive') { if (v < 0.25 || q.state === 'dead') b.thr97.delete(q); continue; }
    if (!thrOk97(b, q) || thrFar97(b, q) || (q === cur && !keep)) continue;
    const s = v + (q.isBoss ? THR97.rival : 0); if (s > bs) { bs = s; best = q; }
  }
  const r = rival62(b); if (r && thrOk97(b, r) && r !== cur) { const s = thrScore97(b, r); if (s > bs) { bs = s; best = r; } }
  const why = !cur ? 'first' : cur.state !== 'alive' ? 'fell' : !thrOk97(b, cur) ? 'not a foe' : b.out97 > THR97.out || thrFar97(b, cur) ? 'left its ground' : b.lost97 > THR97.lost ? 'out of reach' : 'threat';
  if (keep) {
    const cs = thrScore97(b, cur);
    if (best && best !== cur && bs > cs * THR97.margin + THR97.plus) return thrSet97(b, best, 'threat');
    if (!(cs > 0) && !best) { const n = monNearest97(b), dc = hyp(cur.pos.x - b.pos.x, cur.pos.z - b.pos.z); if (n && n !== cur && hyp(n.pos.x - b.pos.x, n.pos.z - b.pos.z) < dc * THR97.near) return thrSet97(b, n, 'nearer'); }
    return cur;
  }
  if (best) return thrSet97(b, best, why);
  return thrSet97(b, monNearest97(b), why);
}
/* the nearest mage a monster notices (bosses see past walls: they are huge) */
function monNearest97(m) {
  const D = m.D; let best = null, bs = 1e9;
  for (const q of G.mages) {
    if (q.isMon || q.state !== 'alive') continue;
    const d = hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z); if (d > D.aggro || d >= bs) continue;
    if (m.isBoss && thrFar97(m, q)) continue;
    if (!m.isBoss && !hasLOS(m.pos.x, m.pos.y + (m.D.fly ? 0 : 1.5), m.pos.z, q.pos.x, q.pos.y + 1.2, q.pos.z)) continue;
    bs = d; best = q;
  }
  return best;
}
function monTarget(m) {
  if (m.isBoss) return bossTarget97(m);   /* bosses by threat (above) */
  const lh = m.lastHit; if (lh && !lh.isMon && lh.state === 'alive' && m.hurtT < 4 && hyp(lh.pos.x - m.pos.x, lh.pos.z - m.pos.z) < m.D.aggro * 1.4) return lh;
  return monNearest97(m);
}
function monMove(m, gx, gz, speed, dt) {
  let dx = gx - m.pos.x, dz = gz - m.pos.z; const d = hyp(dx, dz);
  if (d > 0.3) { dx /= d; dz /= d; const st = Math.min(d, speed * dt); m.pos.x += dx * st; m.pos.z += dz * st; m.yaw = approachAng(m.yaw, Math.atan2(dx, dz), 6 * dt); }
}
function monFace(m, t, dt, k) { m.yaw = approachAng(m.yaw, Math.atan2(t.pos.x - m.pos.x, t.pos.z - m.pos.z), (k || 6) * dt); }
function updateMonsters(dt) {
  director(dt);
  for (const m of G.mons) if (m.state === 'alive') monAI(m, dt);
  for (let i = G.mons.length - 1; i >= 0; i--) { const m = G.mons[i]; if (m.state !== 'alive') { G.mons.splice(i, 1); const j = G.mages.indexOf(m); if (j >= 0) G.mages.splice(j, 1); } }
  for (let i = G.slams.length - 1; i >= 0; i--) { const s = G.slams[i]; s.t += dt; if (s.t >= s.delay) G.slams.splice(i, 1); }
}
function monAI(m, dt) {
  const D = m.D, S = G.storm, x0 = m.pos.x, y0 = m.pos.y, z0 = m.pos.z; m.vel.x = m.kv.x; m.vel.z = m.kv.z;
  m.t += dt; m.anim += dt; m.think -= dt; m.atk -= dt; m.rockT -= dt; m.sumT -= dt;
  const outside = hyp(m.pos.x - S.cur.x, m.pos.z - S.cur.z) > S.cur.r; m.outT = outside ? m.outT + dt : 0;
  if (m.desc62) { desc62(m, dt); m.vel.x = m.vel.z = m.kv.x = m.kv.z = 0; return; }   /* still falling out of its portal */
  if (m.flinch97 > 0) m.flinch97 = Math.max(0, m.flinch97 - dt * 4.2);
  if (m.isBoss) {
    tickRage62(m, dt);                    /* (enraged below 40%) */
    if (m.hpLag97 === undefined) m.hpLag97 = m.hp; else if (m.hpLag97 > m.hp) m.hpLag97 = Math.max(m.hp, m.hpLag97 - m.maxHp * 0.28 * dt); else m.hpLag97 = m.hp;
    if (m.stag97 > G.time) {
      if (m.dist < 140 && FXR18() < dt * 10) part(m.pos.x + fr18(-1, 1) * m.hitR * 0.6, m.pos.y + m.hitY + fr18(0, 1.5), m.pos.z + fr18(-1, 1) * m.hitR * 0.6, fr18(-1.5, 1.5), fr18(1.5, 4), fr18(-1.5, 1.5), 0.45, 0.28, 0.04, 1, 0.9, 0.35, 0.9, 8, 0.3, true);
      m.kv.x *= 0.85; m.kv.z *= 0.85; m.vel.x = m.kv.x; m.vel.z = m.kv.z;
      return;
    }
  }
  if (!m.isBoss && m.outT > 15) { m.state = 'dead'; if (m.tree99 && m.owner) treeSyncMana99(m.owner); return; }
  if (m.think <= 0) { m.think = rnd(0.3, 0.5); m.target = monTarget(m); }
  const t = m.target && m.target.state === 'alive' ? m.target : null, held = m.rootT > 0, sp = D.speed * (m.slowT > 0 ? 0.6 : m.chillT76 > 0 ? chillMul99(m) : 1) * (m.soakT > 0 ? PAS28.undertow : 1) * (m.gs28 > G.time ? m.gk28 : 1) * (held ? 0 : 1);
  if (m.tree99) aiTree99(m, dt); else if (m.shd76) aiUndead76(m, dt, sp); else if (m.wtr88) aiWdrg88(m, dt, sp); else if (m.ert88) aiWorm88(m, dt, sp); else if (m.kind === 'imp' || m.kind === 'drake') aiImp(m, t, dt, sp); else if (m.kind === 'golem') aiGolem(m, t, dt, sp); else if (m.kind === 'beast') aiBeast97(m, t, dt, sp); else if (m.kind === 'demon') aiDemon97(m, t, dt, sp); else if (m.kind === 'yule') aiYule25(m, t, dt, sp); else aiDragon(m, t, dt, sp);   /* (the Behemoth's and the Demon King's minds, 0790) */
  if (outside && !t && !m.act) monMove(m, S.cur.x, S.cur.z, sp, dt);
  /* monsters shrug off knockback; vel only reports how they move, for aiming */
  m.groundY = groundAt(m.pos.x, m.pos.z, (D.fly ? m.groundY : m.pos.y) + 2.5);
  if (!D.fly && !m.fly97) { m.pos.y = m.groundY; collideMage(m); }   /* (a leaping Behemoth, a diving Demon King: fly97) */
  else if (m.kind === 'imp') collideMage(m);   /* low-hovering imps must not phase through walls */
  m.kv.x = lerp(m.kv.x, (m.pos.x - x0) / Math.max(dt, 1e-4), 0.3); m.kv.z = lerp(m.kv.z, (m.pos.z - z0) / Math.max(dt, 1e-4), 0.3);
  m.vel.x = m.kv.x; m.vel.z = m.kv.z; m.vel.y = 0;
  if (D.fly && m.pos.y !== y0) m.onGround = false;
}
/* Imp: keeps its distance, banks on strafes, darts aside after spitting fire */
function aiImp(m, t, dt, sp) {
  m.pos.y = lerp(m.pos.y, m.groundY + D_imp(m), Math.min(1, dt * 4));
  if (!t) { m.bank97 = lerp(m.bank97 || 0, 0, Math.min(1, dt * 5)); if (m.t % 6 < dt * 2 || !m.wp) m.wp = { x: m.home.x + rnd(-14, 14), z: m.home.z + rnd(-14, 14) }; monMove(m, m.wp.x, m.wp.z, sp * 0.5, dt); return; }
  const dx = t.pos.x - m.pos.x, dz = t.pos.z - m.pos.z, d = hyp(dx, dz) || 1;
  if (m.t % 3 < dt) m.strafe = -m.strafe;
  const ux = dx / d, uz = dz / d; let gx = m.pos.x, gz = m.pos.z;
  if (d > 16) { gx += ux * 5; gz += uz * 5; } else if (d < 9) { gx -= ux * 5; gz -= uz * 5; } else { gx += uz * m.strafe * 5; gz -= ux * m.strafe * 5; }
  m.bank97 = lerp(m.bank97 || 0, (d >= 9 && d <= 16 ? m.strafe * 0.35 : 0), Math.min(1, dt * 6));
  monMove(m, gx, gz, sp, dt); monFace(m, t, dt, 8);
  if (m.atk <= 0 && d < 27 && sp > 0 && hasLOS(m.pos.x, m.pos.y, m.pos.z, t.pos.x, t.pos.y + 1.2, t.pos.z)) {
    m.atk = rnd(1.8, 2.6); m.strafe = -m.strafe; const lead = d / 38, tx = t.pos.x + t.vel.x * lead + rnd(-1, 1), ty = t.pos.y + 1.1, tz = t.pos.z + t.vel.z * lead + rnd(-1, 1);
    const o = { x: m.pos.x + Math.sin(m.yaw) * 0.6, y: m.pos.y + 0.15, z: m.pos.z + Math.cos(m.yaw) * 0.6 }, L = hyp3(tx - o.x, ty - o.y, tz - o.z) || 1;
    const p = spawnProj(m, 'firebolt', 'impFire', o, (tx - o.x) / L, (ty - o.y) / L, (tz - o.z) / L, 38, 1.3, 7, 0.26, FIRE_COL); p.burn = 1.2; p.mul = 1;
    if (m.dist < 60) sfx('imp', o);
  }
}
function D_imp(m) { return (m.D.hover || 1.8) + Math.sin(m.anim * 3) * 0.3; }
/* Stone Golem: lumbers in with dust steps, slams the ground; throws rocks from range */
function aiGolem(m, t, dt, sp) {
  if (m.act) {
    const a = m.act; a.t += dt;
    if (a.t >= a.wind && !a.done) { a.done = true; slamHit(m, m.pos.x, m.pos.y, m.pos.z, 4.8, 18, 'golemSlam', 7); }
    if (a.t >= a.wind + 0.55) m.act = null; return;
  }
  if (!t) { if (!m.wp || m.t % 7 < dt * 2) m.wp = { x: m.home.x + rnd(-12, 12), z: m.home.z + rnd(-12, 12) }; monMove(m, m.wp.x, m.wp.z, sp * 0.5, dt); return; }
  const d = hyp(t.pos.x - m.pos.x, t.pos.z - m.pos.z);
  if (d < 4.6 && m.atk <= 0 && sp > 0) { m.atk = rnd(2.4, 3.2); m.act = { k: 'slam', t: 0, wind: 0.9 }; G.slams.push({ x: m.pos.x, y: m.pos.y, z: m.pos.z, R: 4.8, t: 0, delay: m.act.wind, owner: m, col: [1, 0.7, 0.35] }); if (m.dist < 65) sfx('wall', m.pos); return; }
  if (d > 9 && d < 30 && m.rockT <= 0 && sp > 0) { m.rockT = rnd(3.5, 4.8); throwRock(m, t); }
  if (d > 2.8) {
    monMove(m, t.pos.x, t.pos.z, sp, dt);
    const st = Math.sin(m.anim * 5);
    if (m.dist < 55 && st * (m.gStep97 || 0) < 0) part(m.pos.x + fr18(-0.6, 0.6), m.pos.y + 0.15, m.pos.z + fr18(-0.6, 0.6), fr18(-0.8, 0.8), fr18(0.4, 1.2), fr18(-0.8, 0.8), 0.55, 0.45, 1.1, 0.55, 0.5, 0.44, 0.45, -0.2, 0.8, true);
    m.gStep97 = st;
  } else monFace(m, t, dt);
}
function throwRock(m, t) {
  const o = { x: m.pos.x, y: m.pos.y + 3.2 * (m.sc || 1), z: m.pos.z }, lead = 0.9, tx = t.pos.x + t.vel.x * lead, tz = t.pos.z + t.vel.z * lead, ty = t.pos.y;
  const hx = tx - o.x, hz = tz - o.z, hd = hyp(hx, hz) || 1, g = 22, vy = Math.sqrt(2 * g * Math.max(2, ty - o.y + 3)), T = (vy + Math.sqrt(Math.max(0, vy * vy - 2 * g * (ty - o.y)))) / g;
  const p = spawnProj(m, 'rock', 'golemRock', o, hx / hd, 0, hz / hd, hd / T, 4, 14, 0.5, [0.55, 0.5, 0.45]); p.vy = vy; p.grav = g; p.R = 2.6 * (m.isBoss ? 1.6 : 1); p.land62 = { x: tx, y: groundAt(tx, tz, ty + 2), z: tz };   /* (where it will land is shown) */
  if (m.dist < 70) sfx('wall', o);
}
/* a telegraphed ground slam that hurts every mage in the ring */
function slamHit(m, x, y, z, R, dmg, key, up) {
  for (const q of G.mages) {
    if (!foe62(m, q)) continue;   /* (mages; and a rival boss's side) */
    const dx = q.pos.x - x, dz = q.pos.z - z, d = hyp(dx, dz); if (d > R + (q.isMon ? q.hitR : 0) || Math.abs(q.pos.y - y) > 3 + (q.isMon ? q.hitY : 0)) continue;
    const k = 1 - 0.4 * d / R; damage(q, dmg * k, m, key, q.pos.x, q.pos.y + 0.6, q.pos.z);
    knock60(q, dx / (d || 1) * 8 * k, up * k, dz / (d || 1) * 8 * k);   
  }
  if (hyp(x - cam.x, z - cam.z) < 160) look83(() => {   /* (only seen — the look dice) */
    for (let k = 0; k < 30; k++) { const a = k / 30 * TAU; part(x + Math.cos(a) * 1.5, y + 0.3, z + Math.sin(a) * 1.5, Math.cos(a) * rnd(8, 14), rnd(2, 6), Math.sin(a) * rnd(8, 14), rnd(0.5, 0.9), 0.5, 0.3, 0.55, 0.48, 0.4, 1, 14, 0.6, true); }
    G.rings.push({ x, y: y + 0.2, z, t: 0, life: 0.5, R, col: [1, 0.6, 0.3] }); flash(x, y + 1, z, R * 2, [1, 0.5, 0.2], 1.4);
    G.shake = Math.max(G.shake, clamp(1 - hyp(x - cam.x, z - cam.z) / (R * 6), 0, 1) * 0.8); sfx('quake', { x, y, z });
  });
  if (m && m.isBoss && G.state === 'play') scar48(x, z, Math.min(R * 0.7, 11), 'crack', 1e9);
  pushNoise97(x, z, 1.35, m);
}
/* (the Demon King's mind is aiDemon97, with the Behemoth's, in 0790) */
/* Dragon: threat-based airborne calamity with banking flight, fire rain, sweeping capped breath, wing buffet, tail swipe, and sky roar */
function aiDragon(m, t, dt, sp) {
  const fly = sp > 0 ? 1 : 0.18, rage = m.rage62 ? 1.35 : 1, K = m.sc || 1, y0 = m.pos.y, yaw0 = m.yaw;
  if (m.isBoss) { home97(m); if (t) reach97(m, t, hyp(t.pos.x - m.pos.x, t.pos.z - m.pos.z), dt, false); }
  m.phT -= dt * rage; m.wBuf97 = (m.wBuf97 || 0) - dt * rage; m.tSwp97 = (m.tSwp97 || 0) - dt * rage; m.skyR97 = (m.skyR97 || 0) - dt * rage;
  const cx = t ? t.pos.x : m.home.x, cz = t ? t.pos.z : m.home.z;
  const updAtt = () => {
    const dYaw = angWrap(m.yaw - yaw0) / Math.max(dt, 1e-3), dVy = (m.pos.y - y0) / Math.max(dt, 1e-3);
    m.bank97 = lerp(m.bank97 || 0, clamp(-dYaw * 0.48, -0.58, 0.58), Math.min(1, dt * 4.5));
    m.pitch97 = lerp(m.pitch97 || 0, clamp(-dVy * 0.045, -0.45, 0.5), Math.min(1, dt * 4));
  };
  if (m.phase === 'circle') {
    m.orbit += dt * (m.rage62 ? 0.62 : 0.48) * fly; const R = (m.isBoss ? 22 : 16) * K, gx = cx + Math.cos(m.orbit) * R, gz = cz + Math.sin(m.orbit) * R;
    monMove(m, gx, gz, m.D.speed * (m.rage62 ? 1.15 : 1) * fly, dt);
    m.pos.y = lerp(m.pos.y, m.groundY + m.D.alt + Math.sin(m.anim * 0.85) * 1.8, Math.min(1, dt * 1.6));
    updAtt();
    if (m.atk <= 0 && t) {
      m.atk = m.rage62 ? rnd(1.0, 1.45) : rnd(1.35, 1.9);
      const vic = G.mages.filter(q => foe62(m, q) && (!q.isMon || q.isBoss) && hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z) < 42 + (q.isMon ? q.hitR : 0)).slice(0, m.rage62 ? 4 : 3);
      vic.forEach((q, k) => addMini(q.pos.x + q.vel.x * 0.75 + rnd(-1.4, 1.4), q.pos.z + q.vel.z * 0.75 + rnd(-1.4, 1.4), q.pos.y, { owner: m, key: 'dragonFire', dmg: 16, R: 3.4, col: [1, 0.45, 0.1], col2: [1, 0.8, 0.3], burn: 1.5, wait: k * 0.14, fall: 0.78, size: 0.95, from: mouthOf(m) }));
      if (vic.length && m.dist < 150) sfx('fireball', m.pos);
    }
    if (t && m.isBoss && m.skyR97 <= 0 && (m.rage62 || foesNear97(m, m.pos.x, m.pos.z, 26) >= 2)) {
      m.skyR97 = 14; m.phase = 'roar'; m.phT = 1.25; m.gust = false; warn97(m, m.pos.x, m.pos.z, 24, 0.75); if (m.dist < 170) sfx('roar', m.pos); return;
    }
    if (m.phT <= 0 && t) { m.phase = 'dive'; m.phT = 2.1; m.bt = t; m.bGot97 = new Map(); }
    return;
  }
  const bt = m.bt && m.bt.state === 'alive' ? m.bt : t;
  if (!bt) { m.phase = 'circle'; m.phT = rnd(4.5, 6.5); return; }
  const dx = bt.pos.x - m.pos.x, dz = bt.pos.z - m.pos.z, d = hyp(dx, dz) || 1;
  if (m.phase === 'roar') {
    monFace(m, bt, dt, 2.5); m.pos.y = lerp(m.pos.y, m.groundY + m.D.alt * 0.75, Math.min(1, dt * 1.8)); updAtt();
    if (!m.gust && m.phT < 0.55) {
      m.gust = true;
      boom97(m, m.pos.x, m.groundY, m.pos.z, 24, 10, 5, 'dragonWing', 14, 5, { slow: 1.4, h: 28 });
      roarFx97(m, 24, [1, 0.55, 0.2]);
    }
    if (m.phT <= 0) { m.phase = 'circle'; m.phT = rnd(4, 6); }
    return;
  }
  if (m.phase === 'tail') {
    m.pos.y = lerp(m.pos.y, m.groundY + 4.8 * K, Math.min(1, dt * 2.5)); updAtt();
    if (!m.gust && m.phT < 0.55) {
      m.gust = true;
      const bx = m.pos.x - Math.sin(m.yaw) * 4 * K, bz = m.pos.z - Math.cos(m.yaw) * 4 * K;
      boom97(m, bx, m.groundY, bz, 11 * K, 22, 10, 'dragonTail', 15, 7, { h: 8 });
      if (m.dist < 160) quakeFx97(m, bx, m.groundY, bz, 9 * K, 0.85);
    }
    if (m.phT <= 0) { m.phase = 'rise'; m.phT = 1.2; }
    return;
  }
  if (m.phase === 'dive') {
    const gx = bt.pos.x - dx / d * 11 * K, gz = bt.pos.z - dz / d * 11 * K;
    monMove(m, gx, gz, m.D.speed * 1.28 * fly, dt); monFace(m, bt, dt, 4.2);
    m.pos.y = lerp(m.pos.y, m.groundY + 5 * K, Math.min(1, dt * 2.4)); updAtt();
    if (m.phT <= 0 || (d < 14 * K && m.pos.y - m.groundY < 6.5 * K)) { m.phase = 'inhale'; m.phT = 0.7; m.bGot97 = new Map(); m.bFire97 = 0; if (m.dist < 160) sfx('roar', m.pos); }
  } else if (m.phase === 'inhale') {
    monFace(m, bt, dt, 3.2); updAtt(); if (m.phT <= 0) { m.phase = 'breath'; m.phT = 2.0; m.tick = 0; m.gust = false; }
  } else if (m.phase === 'breath') {
    monFace(m, bt, dt, 0.95); m.tick -= dt; updAtt();
    const mo = mouthOf(m), fx = Math.sin(m.yaw), fz = Math.cos(m.yaw);
    if (m.dist < 160) for (let k = 0; k < 6; k++) { const s = fxr83(0.2, 1), spr = fxr83(-0.35, 0.35) * s; part(mo.x, mo.y, mo.z, (fx * Math.cos(spr) + fz * Math.sin(spr)) * 22 * s + fxr83(-1, 1), -4 * s + fxr83(-1, 1), (fz * Math.cos(spr) - fx * Math.sin(spr)) * 22 * s + fxr83(-1, 1), fxr83(0.5, 0.85), fxr83(0.5, 0.9), fxr83(1.4, 2.4), 1, fxr83(0.35, 0.6), 0.08, 1, -3, 0.6); }
    if (m.tick <= 0) {
      m.tick = 0.15;
      const got = m.bGot97 || (m.bGot97 = new Map());
      for (const q of G.mages) {
        if (!foe62(m, q)) continue;
        const rx = q.pos.x - mo.x, rz = q.pos.z - mo.z, dist = hyp(rx, rz), rd = dist - (q.isMon ? q.hitR : 0); if (rd > 21 * K || rd < 0.1 || dist < 0.01) continue;
        if ((rx * fx + rz * fz) / dist < Math.cos(0.42) || q.pos.y - (mo.y - 9 * K) < -2 || q.pos.y > mo.y + 3) continue;
        if (!hasLOS(mo.x, mo.y, mo.z, q.pos.x, q.pos.y + 1, q.pos.z)) continue;
        const prev = got.get(q) || 0; if (prev >= 42) continue;
        const a = Math.min(4.5, (42 - prev) / BOSS_HIT39); got.set(q, prev + a * BOSS_HIT39);
        if (damage(q, a, m, 'dragonBreath', q.pos.x, q.pos.y + 1, q.pos.z) > 0) ignite(q, 1.5, m);
      }
      if ((m.bFire97 || 0) < 6 && typeof fire97 === 'function' && FXR18() < 0.45) {
        const fd = fr18(6, 16) * K;
        if (fire97(m, mo.x + fx * fd + fr18(-1.5, 1.5), mo.z + fz * fd + fr18(-1.5, 1.5))) m.bFire97 = (m.bFire97 || 0) + 1;
      }
      if (!m.gust && m.wBuf97 <= 0) for (const q of G.mages) if (foe62(m, q) && hyp3(q.pos.x - m.pos.x, q.pos.y - m.pos.y, q.pos.z - m.pos.z) < 9.5 * K) { m.gust = true; m.wBuf97 = 8; slamHit(m, m.pos.x, m.groundY, m.pos.z, 10.5 * K, 12, 'dragonWing', 7 * K); break; }
    }
    if (m.phT <= 0) {
      /* if a foe lingers behind it after breathing, whip the tail! */
      const fx = Math.sin(m.yaw), fz = Math.cos(m.yaw);
      const behind = m.isBoss && m.tSwp97 <= 0 && G.mages.some(q => foe62(m, q) && hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z) < 13 * K && ((q.pos.x - m.pos.x) * fx + (q.pos.z - m.pos.z) * fz) < 0);
      if (behind) { m.tSwp97 = 9; m.phase = 'tail'; m.phT = 1.05; m.gust = false; warn97(m, m.pos.x - fx * 4 * K, m.pos.z - fz * 4 * K, 11 * K, 0.55); if (m.dist < 150) sfx('swing', m.pos); }
      else { m.phase = 'rise'; m.phT = 1.35; }
    }
  } else if (m.phase === 'rise') {
    m.pos.y = lerp(m.pos.y, m.groundY + m.D.alt, Math.min(1, dt * 1.45)); monMove(m, m.pos.x + Math.sin(m.yaw) * 10, m.pos.z + Math.cos(m.yaw) * 10, m.D.speed * fly, dt); updAtt();
    if (m.phT <= 0) { m.phase = 'circle'; m.phT = rnd(5.5, 7.5); m.orbit = Math.atan2(m.pos.z - cz, m.pos.x - cx); }
  }
}
function mouthOf(m) { const fx = Math.sin(m.yaw), fz = Math.cos(m.yaw), K = m.sc || 1; return { x: m.pos.x + fx * 5.6 * K, y: m.pos.y + 1.2 * K, z: m.pos.z + fz * 5.6 * K }; }

/* ---------- death, gear and boss rewards ---------- */
function monsterDeath(m, src, key) {
  if (m.state !== 'alive') return;
  m.state = 'dead'; m.hp = 0;
  const cy = m.pos.y + m.hitY, big = m.isBoss;
  if (m.tree99) { if (m.owner) treeSyncMana99(m.owner); if (m.dist < 140) { burst(m.pos.x, cy, m.pos.z, NAT_COL, 22, 6, 0.8, 0.22, 2); burst(m.pos.x, cy * 0.7 + m.pos.y * 0.3, m.pos.z, [0.38, 0.26, 0.14], 12, 4, 0.7, 0.2, 5); sfx('thorn', m.pos); } }
  else if (m.dist < 180) { burst(m.pos.x, cy, m.pos.z, m.shd76 ? BONE76 : MON_COL, big ? 90 : 24, big ? 14 : 7, big ? 1.4 : 0.8, big ? 0.6 : 0.3, 3); burst(m.pos.x, cy, m.pos.z, [0.2, 0.15, 0.15], big ? 40 : 10, big ? 9 : 4, 1.2, big ? 1 : 0.4, -1); flash(m.pos.x, cy, m.pos.z, big ? 30 : 8, [1, 0.4, 0.2], big ? 3 : 1.2); sfx(big ? 'bigboom' : 'elim', m.pos); }
  pushNoise97(m.pos.x, m.pos.z, big ? 1.8 : 1.0, src);
  if (src && !src.isMon) {
    src.monKills = (src.monKills || 0) + 1;
    if (!m.owner && !big) { src.mana = Math.min(src.maxMana, src.mana + 10); heal9(src, 6); }
    if (big && src.state === 'alive') act15(src, 'cheer');
  }
  if (!m.owner) gearDrop16(m, big); /* v16 gear (a mage's summons drop nothing) */
  if (big) bossRewards(m, src);
  if (m.sack25) yuleSpill25(m);   /* the Yule Thief's sack bursts (0795) */
}
function bossRewards(m, src) {   /* a boss's fall rewards every contributor >= BOSSHARE79 with HP, mana, bubble, and ult charge */
  let tot = 0; for (const v of m.contrib.values()) tot += v;
  const P = G.player, c = (BOSS62[m.kind] && BOSS62[m.kind].col) || RUNE_COL;
  if (tot > 0) for (const [q, v] of m.contrib) {
    if (!q || q.isMon || q.state !== 'alive' || v / tot < BOSSHARE79) continue;
    heal9(q, 35); q.mana = Math.min(q.maxMana, q.mana + 40);
    if (q.shieldMax > 0) q.shield = Math.min(q.shieldMax, q.shield + 40);
    q.ult = Math.min(ULT_MAX, (q.ult || 0) + 35);
    if (q.dist < 100 || q.isPlayer) burst(q.pos.x, q.pos.y + 1.2, q.pos.z, c, 24, 5, 0.7, 0.22, -3);
  }
  if (P && P.state !== 'dead') {
    const mine = tot > 0 ? (m.contrib.get(P) || 0) / tot : 0;
    if (mine >= BOSSHARE79) banner(`☠ The ${m.name} has fallen!`, `You dealt ${Math.round(100 * mine)}% · +35 HP · +40 Mana · +35% Ult`, RUNE_COL);
    else banner(`☠ The ${m.name} has fallen`, 'The realm breathes easier', [1, 0.75, 0.5]);
  }
}
const BOSSHARE79 = 0.1;

/* ---------- visuals: meshes, drawing, nameplates, boss bar ---------- */
function buildLM5() {
  const back = setMat89(501, [[[0.62, 0.12, 0.1], MAT89.skin], [[0.7, 0.16, 0.12], MAT89.skin], [[0.2, 0.12, 0.1], MAT89.bone], [[0.4, 0.08, 0.06], MAT89.skin], [[0.35, 0.06, 0.06], MAT89.membrane], [[0.46, 0.43, 0.4], MAT89.stone], [[0.4, 0.38, 0.35], MAT89.stone]], MAT89.stone, MAT89.gem);   /* (its colours → materials, its own dice: setMat89, 1940) */
  try {
    const imp = new MB(), ic = [0.62, 0.13, 0.1], id = [0.36, 0.07, 0.06], ih = [0.2, 0.12, 0.1];
    imp.ico(0.38, ic, { sx: 0.95, sy: 1.18, sz: 0.85, jit: 0.1 });
    imp.push().t(0, 0.42, 0.09).ico(0.28, [0.7, 0.16, 0.12], { jit: 0.08 }).pop();
    imp.push().t(0, 0.32, 0.26).box(0.22, 0.09, 0.14, id).pop();   /* snarling jaw ridge */
    for (const s of [-1, 1]) {
      imp.push().t(s * 0.15, 0.62, 0.02).rz(-s * 0.52).crystal(4, 0.065, 0.36, ih, { e: 0 }).pop();   /* horns */
      imp.push().t(s * 0.26, 0.44, -0.02).rz(-s * 1.1).crystal(4, 0.05, 0.22, ic, { e: 0 }).pop();   /* pointed ears */
      imp.push().t(s * 0.1, 0.46, 0.31).box(0.085, 0.055, 0.05, [1, 0.88, 0.25], { e: 1 }).pop();   /* glowing eyes */
      imp.tube([[s * 0.32, 0.16, 0.04, 0.065], [s * 0.44, -0.05, 0.18, 0.05], [s * 0.38, -0.22, 0.32, 0.032]], id, { seg: 5 });   /* clawed arms */
      imp.tube([[s * 0.18, -0.28, 0.0, 0.07], [s * 0.24, -0.52, -0.14, 0.05], [s * 0.2, -0.7, 0.02, 0.035]], id, { seg: 5 });   /* bent hind legs */
    }
    imp.tube([[0, -0.22, -0.24, 0.055], [0, -0.36, -0.52, 0.042], [0, -0.24, -0.78, 0.025]], id, { seg: 5 });
    imp.push().t(0, -0.24, -0.82).rx(-Math.PI / 2).crystal(4, 0.09, 0.22, ih, { e: 0 }).pop();   /* arrow tail spade */
    LM.imp = imp.build();
    const iw = new MB(); iw.tri([0, 0, 0], [0.98, 0.18, -0.12], [0.7, -0.38, -0.32], [0.35, 0.06, 0.06], 0); iw.tri([0, 0, 0], [0.7, -0.38, -0.32], [0.98, 0.18, -0.12], [0.35, 0.06, 0.06], 0);
    iw.tube([[0, 0, 0, 0.035], [0.96, 0.18, -0.12, 0.02]], [0.22, 0.08, 0.06], { seg: 4 });
    iw.tube([[0.48, 0.08, -0.06, 0.02], [0.68, -0.36, -0.3, 0.01]], [0.22, 0.08, 0.06], { seg: 4 });
    LM.impWing = iw.build();
    const go = new MB(), gc = [0.46, 0.43, 0.4], gd = [0.34, 0.31, 0.29], moss = [0.28, 0.42, 0.24], rn = [0.42, 0.96, 1];
    go.push().t(0, 1.55, 0).ico(0.95, gc, { sx: 1.05, sy: 0.92, sz: 0.72, jit: 0.14 }).pop();
    go.push().t(0, 0.88, 0).ico(0.58, gd, { sx: 1.04, sy: 0.54, sz: 0.8, jit: 0.1 }).pop();   /* pelvis */
    go.push().t(0, 0.96, 0.44).box(0.32, 0.26, 0.12, [0.24, 0.22, 0.22]).pop();   /* stone belt buckle */
    for (const s of [-1, 1]) {
      go.push().t(s * 0.9, 2.04, -0.04).ico(0.48, gc, { sx: 1.08, sy: 0.82, sz: 0.94, jit: 0.16 }).pop();   /* boulder shoulders */
      go.push().t(s * 0.92, 2.38, 0.02).rz(-s * 0.35).box(0.56, 0.14, 0.52, gd).pop();   /* carved rune pauldron slabs */
      go.push().t(s * 0.92, 2.46, 0.04).rz(-s * 0.35).box(0.24, 0.05, 0.28, rn, { e: 0.85 }).pop();
      go.push().t(s * 0.52, 0.78, 0).rz(-s * 0.18).box(0.26, 0.42, 0.46, moss).pop();   /* mossy hip tassets */
      go.tube([[s * 0.22, 1.62, 0.56, 0.03], [s * 0.48, 1.82, 0.48, 0.025], [s * 0.62, 1.98, 0.3, 0.02]], rn, { seg: 4, e: 0.9 });   /* chest rune cracks */
    }
    go.push().t(0, 2.18, -0.3).ico(0.5, moss, { sx: 1.18, sy: 0.42, sz: 0.88, jit: 0.14 }).pop();   /* mossy hump */
    go.push().t(0, 2.68, 0.18).ico(0.46, gc, { sx: 0.95, sy: 0.82, sz: 0.88, jit: 0.1 }).pop();   /* sculpted stone head */
    go.push().t(0, 2.77, 0.54).box(0.5, 0.12, 0.18, gd).pop();   /* heavy brow */
    go.push().t(0, 1.62, 0.68).crystal(6, 0.26, 0.54, rn, { e: 1 }).pop();   /* proud rune heart core */
    for (const s of [-1, 1]) go.push().t(s * 0.16, 2.7, 0.58).box(0.11, 0.06, 0.04, [0.55, 1, 1], { e: 1 }).pop();
    LM.golem = go.build();
    const gl_ = new MB(); gl_.push().t(0, -0.46, 0).ico(0.32, gc, { sx: 0.95, sy: 1.45, sz: 0.95, jit: 0.12 }).pop(); gl_.push().t(0, -0.42, 0.24).box(0.34, 0.24, 0.18, gd).pop(); gl_.push().t(0, -0.88, 0.08).box(0.48, 0.26, 0.64, gd, { vary: 0.1 }).pop(); LM.golemLeg = gl_.build();
    const ga = new MB(); ga.push().t(0, -0.62, 0).ico(0.32, gc, { sx: 0.88, sy: 1.65, sz: 0.88, jit: 0.12 }).pop(); ga.push().t(0, -1.42, 0.04).ico(0.46, gd, { sx: 0.98, sy: 1.15, sz: 1.0, jit: 0.14 }).pop();
    for (let k = -1; k <= 1; k++) ga.push().t(k * 0.16, -1.52, 0.42).box(0.11, 0.14, 0.16, [0.26, 0.24, 0.22]).pop();   /* knuckle ridges */
    ga.push().t(0, -1.02, 0.24).crystal(5, 0.11, 0.26, rn, { e: 0.85 }).pop(); LM.golemArm = ga.build();
    /* (the bosses' bodies are built in) */
  } finally { Object.assign(MB89, back); }
}
const MTM = M4.create();
function monBase(m, s) { M4.ident(MTM); M4.translate(MTM, m.pos.x, m.pos.y, m.pos.z); M4.rotY(MTM, m.yaw); const k = (s || 1) * (m.sc || 1); if (k !== 1) M4.scale(MTM, k, k, k); }   /* bosses are drawn at their size (m.sc) */
function part2(u, mesh, tx, ty, tz, rx, ry, rz) { TM.set(MTM); M4.translate(TM, tx, ty, tz); if (ry) M4.rotY(TM, ry); if (rx) M4.rotX(TM, rx); if (rz) M4.rotZ(TM, rz); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(mesh); }
function drawMonster(m, u) {
  if (!m.ghost62) { const f = Math.max(0, m.flash) / 0.12, cold = m.rootT > 0;   /* (a figure waiting in a portal keeps its own tint: v62) */
    const sl = m.slowT > 0 || m.chillT76 > 0; gl.uniform3f(u.uTint, cold ? 0.7 : sl ? 0.8 : 1, cold ? 0.9 : 0.9, cold ? 1.4 : sl ? 1.25 : 1); gl.uniform3f(u.uEmit, f * 0.9, f * 0.7, f * 0.6); }
  if (m.isBoss || m.kind === 'drake') { drawBoss62(m, u); if (!m.ghost62) { gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); } return; }   /* the bosses' new bodies */
  const a = m.anim;
  if (m.kind === 'imp') {
    monBase(m); M4.rotZ(MTM, (m.bank97 || 0) + (m.flinch97 || 0) * 0.25); M4.rotX(MTM, clamp(hyp(m.kv.x, m.kv.z) * 0.04, 0, 0.32) - (m.flinch97 || 0) * 0.35);
    part2(u, LM.imp, 0, 0, 0); const fl = Math.sin(a * 22) * 0.72 + Math.sin(a * 11) * 0.14; part2(u, LM.impWing, 0.18, 0.25, -0.15, 0.08, 0, fl); TM.set(MTM); M4.scale(TM, -1, 1, 1); M4.translate(TM, 0.18, 0.25, -0.15); M4.rotX(TM, 0.08); M4.rotZ(TM, fl); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM.impWing);
  }
  else if (m.kind === 'golem') {
    monBase(m); const mv = hyp(m.kv.x, m.kv.z) > 0.5 ? 1 : 0, w = mv ? Math.sin(a * 5) * 0.42 : 0, up = m.act ? -Math.min(1, m.act.t / m.act.wind) * 2.55 + (m.act.done ? 2.55 : 0) : 0, rc = (m.flinch97 || 0) * 0.22;
    const br = Math.sin(a * 1.4) * 0.03;
    part2(u, LM.golem, 0, Math.abs(w) * 0.12 + br, 0, -rc + (m.act && m.act.done ? 0.18 : m.act ? -0.16 * (m.act.t / m.act.wind) : 0));
    if (LM.golemLeg) { part2(u, LM.golemLeg, -0.44, 0.92, 0, -w * 0.95); part2(u, LM.golemLeg, 0.44, 0.92, 0, w * 0.95); }
    part2(u, LM.golemArm, -1.08, 2.02, 0, w + up - rc * 0.6); part2(u, LM.golemArm, 1.08, 2.02, 0, -w + up - rc * 0.6);
  }
  else if (m.tree99) drawTree99(m, u);   /* (Nature's Tree Summon) */
  else if (m.shd76) drawShd76(m, u);   /* (Shadow's undead) */
  else if (m.wtr88) drawWdrg88(m, u);   /* (Water's dragon) */
  else if (m.ert88) drawWorm88(m, u);   /* (Earth's sandworm) */
  gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0);
}
function buildFX5(far) {   /* (slams, the bosses' fire and the dragon's breath are drawn by buildFX62) */
  for (const m of G.mons) if (m.state === 'alive' && m.dist <= far && m.kind === 'imp' && Math.random() < 0.25) part(m.pos.x, m.pos.y - 0.2, m.pos.z, 0, -0.5, 0, 0.4, 0.18, 0.02, 1, 0.45, 0.1, 1, 0, 0);
}
function lights5(add) { for (const m of G.mons) if (m.state === 'alive' && m.isBoss) add(m.pos.x, m.pos.y + m.hitY + 1, m.pos.z, 14 * (m.sc || 1) * 0.6, BOSS62[m.kind].col, m.kind === 'dragon' && m.phase === 'breath' ? 2 : m.rage62 ? 1.4 : 0.9); lights62(add); }
function drawMonPlate(m) {
  const maxD = m.isBoss ? 140 : 50; if (m.dist > maxD) return;
  if (!toScreen(m.pos.x, m.pos.y + (m.tree99 ? 4.35 : m.hitY + m.hitR + 0.9), m.pos.z)) return;
  const w = m.isBoss ? 116 : 56, x = SCR.x - w / 2, y = SCR.y, st = m.isBoss && m.stag97 > G.time, fr = m.tree99 && G.player && ally(m, G.player);
  hx.globalAlpha = clamp((maxD - m.dist) / 10, 0, 1);
  txt(st ? `${m.name} · STAGGERED` : fr ? 'Treant' : m.name, SCR.x, y - 13, m.isBoss ? 14 : 11, st ? '#ffe57a' : fr ? '#8ef59a' : m.isBoss ? '#ffb199' : '#ff9a8a', 'center', 800);
  rr(x, y - 2, w, m.isBoss ? 8 : 5, 3); hx.fillStyle = 'rgba(0,0,0,0.6)'; hx.fill();
  if (m.isBoss && m.hpLag97 > m.hp) { const lf = clamp(m.hpLag97 / m.maxHp, 0, 1); rr(x, y - 2, w * lf, 8, 3); hx.fillStyle = 'rgba(255,235,175,0.65)'; hx.fill(); }
  const hf = clamp(m.hp / m.maxHp, 0, 1); if (hf > 0.01) { rr(x, y - 2, w * hf, m.isBoss ? 8 : 5, 3); hx.fillStyle = st ? '#ffcf3f' : fr ? '#5ce67e' : '#e8483c'; hx.fill(); }
  hx.globalAlpha = 1;
}
const BOSS_ACT_LBL97 = { stomp: 'STOMP', roar: 'ROAR', charge: 'CHARGE', leap: 'LEAP SLAM', rock: 'BOULDER', tail: 'TAIL SWEEP', slam: 'HELL SLAM', ball: 'FIRE VOLLEY', burst: 'ERUPTION', beam: 'HELLFIRE BEAM', rain: 'METEOR RAIN', dive: 'WING DIVE', imps: 'SUMMON', inhale: 'FLAME BREATH', breath: 'FLAME BREATH', snatch: 'SNATCH', gift: 'GIFT BOMB', coal: 'HOT COAL', swipe: 'CROOK SWIPE' };
/* a bar for each boss nearby (the two nearest), and a countdown for each open portal */
function drawBossBar() {
  const P = focusMage(); if (!P) return; let y = 74;
  { const S = G.sleigh25; if (S && !S.dropped) { const Y = YT25.sleigh; txt(`❄ THE YULE THIEF lands in ${fmtT((Y.far - Y.v * S.t) / Y.v)}  ·  ${Math.round(hyp(S.x1 - P.pos.x, S.z1 - P.pos.z))} m`, HW / 2, y, 13, cssCol(BOSS62.yule.col), 'center', 900); y += 22; } }   /* (Yulefrost: 0795) */
  for (const Q of G.port62 || []) {
    if (Q.down) continue; const B = BOSS62[Q.kind], d = Math.round(hyp(Q.x - P.pos.x, Q.z - P.pos.z));
    txt(`✦ ${B.title} rift opens in ${fmtT(PORT62.hold - Q.t)}  ·  ${d} m`, HW / 2, y, 13, cssCol(B.col), 'center', 900); y += 22;
  }
  const L = bosses62().map(b => [b, hyp(b.pos.x - P.pos.x, b.pos.z - P.pos.z)]).filter(e => e[1] < 260).sort((a, b) => a[1] - b[1]).slice(0, 2);
  for (const [b, dd] of L) {
    const W = Math.min(460, HW * 0.42), x = (HW - W) / 2, hf = clamp(b.hp / b.maxHp, 0, 1), lf = clamp((b.hpLag97 !== undefined ? b.hpLag97 : b.hp) / b.maxHp, 0, 1), c = BOSS62[b.kind].col, R = rival62(b);
    const st = b.stag97 > G.time, ak = b.act ? BOSS_ACT_LBL97[b.act.k] : (b.phase === 'inhale' || b.phase === 'breath' || b.phase === 'tail' || b.phase === 'roar' ? BOSS_ACT_LBL97[b.phase] : '');
    const tag = st ? '  ·  STAGGERED (+25%)' : b.rage62 ? '  ·  ENRAGED' : '';
    const hdr = `${b.name.toUpperCase()}${tag}${ak && !st ? `  ·  ${ak}` : ''}${R ? `  ·  vs ${R.name}` : ''}  ·  ${Math.round(dd)} m`;
    txt(hdr, HW / 2, y, 12.5, st ? '#ffe57a' : b.rage62 ? '#ff9f80' : '#ffd2be', 'center', 900);
    rr(x - 2, y + 7, W + 4, 15, 7); hx.fillStyle = st ? 'rgba(255,212,72,0.34)' : 'rgba(8,6,14,0.86)'; hx.fill();
    hx.lineWidth = 1; hx.strokeStyle = st ? 'rgba(255,224,110,0.85)' : cssCol(c, b.rage62 ? 0.78 : 0.45); hx.stroke();
    rr(x, y + 9, W, 11, 5); hx.fillStyle = 'rgba(22,7,8,0.88)'; hx.fill();
    if (lf > hf + 0.004) { rr(x, y + 9, W * lf, 11, 5); hx.fillStyle = 'rgba(255,236,182,0.78)'; hx.fill(); }
    if (hf > 0.005) { rr(x, y + 9, W * hf, 11, 5); const g = grad99(`bb|${b.kind}|${st ? 1 : 0}|${x}|${W}`, () => { const lg = hx.createLinearGradient(x, 0, x + W, 0); lg.addColorStop(0, st ? '#a87000' : '#8f1512'); lg.addColorStop(0.55, st ? '#e6ad1e' : cssCol(mixc(c, [0.95, 0.25, 0.12], 0.35))); lg.addColorStop(1, st ? '#fff09e' : cssCol(c)); return lg; }); hx.fillStyle = g; hx.fill(); hx.fillStyle = 'rgba(255,255,255,0.22)'; hx.fillRect(x + 3, y + 10, Math.max(0, W * hf - 6), 2); }
    hx.fillStyle = 'rgba(255,244,210,0.58)'; hx.fillRect(x + W * 0.66, y + 8, 1.5, 13); hx.fillRect(x + W * 0.4, y + 8, 1.5, 13);
    hx.fillStyle = st ? '#ffe57a' : '#f0c86e'; dia13(x - 1, y + 14.5, 3.4); dia13(x + W + 1, y + 14.5, 3.4);
    y += 46;
  }
}
function drawMonMap(sc) {
  for (const m of G.mons) {
    if (m.state !== 'alive' || m.owner) continue; /* summons aren't shown on the map */
    hx.save(); hx.translate(m.pos.x, m.pos.z); hx.scale(1 / sc, 1 / sc);
    if (m.desc62) { hx.restore(); continue; }
    if (m.isBoss) { hx.fillStyle = '#ff4a3a'; hx.strokeStyle = '#2a0000'; hx.lineWidth = 2; hx.beginPath(); hx.arc(0, 0, 8, 0, TAU); hx.fill(); hx.stroke(); txt('☠', 0, 1, 11, '#fff', 'center', 900); }
    else { hx.fillStyle = 'rgba(255,90,70,0.9)'; hx.beginPath(); hx.arc(0, 0, 2.6, 0, TAU); hx.fill(); }
    hx.restore();
  }
  { const S = G.sleigh25; if (S && !S.dropped) { hx.save(); hx.translate(S.x1, S.z1); hx.scale(1 / sc, 1 / sc); hx.strokeStyle = cssCol(BOSS62.yule.col); hx.lineWidth = 2.5; hx.beginPath(); hx.arc(0, 0, 9, 0, TAU); hx.stroke(); txt('❄', 0, 1, 11, '#fff', 'center', 900); hx.restore(); } }   /* where the Yule Thief will land (0795) */
  for (const Q of G.port62 || []) { if (Q.down) continue; hx.save(); hx.translate(Q.x, Q.z); hx.scale(1 / sc, 1 / sc); hx.strokeStyle = cssCol(BOSS62[Q.kind].col); hx.lineWidth = 2.5; hx.beginPath(); hx.arc(0, 0, 9, 0, TAU); hx.stroke(); txt('✦', 0, 1, 11, '#fff', 'center', 900); txt(fmtT(PORT62.hold - Q.t), 0, 22, 10, '#fff', 'center', 800); hx.restore(); }   /* (a forming boss rift and its countdown) */
}

/* ---------- PK kind for golem rocks ---------- */
PK.rock = {
  hit(p, m, x, y, z) { rockPop(p, x, y, z, m); return 'consume'; }, world(p, x, y, z) { rockPop(p, x, y, z); }, expire(p) { rockPop(p, p.x, p.y, p.z); },
  trail(p) { if (Math.random() < 0.6) part(p.x, p.y, p.z, rnd(-0.5, 0.5), rnd(0, 0.5), rnd(-0.5, 0.5), 0.6, 0.35, 0.6, 0.5, 0.46, 0.4, 0.6, 0, 0.5, true); },
  draw(p, x, y, z, a) { sprite(x, y, z, 0.9, 0.5, 0.46, 0.42, 0.95 * a, true, 3); sprite(x, y, z, 0.5, 0.35, 0.32, 0.3, a, true, 3); }
};
function rockPop(p, x, y, z, direct) {
  areaHit(x, y, z, p.R || 2.6, p.dmg, p.owner, p.key, p.coal25 ? 1 : 0, direct);   /* (hot coal sets you alight: 0795) */
  if (hyp(x - cam.x, z - cam.z) < 140) look83(() => { burst(x, y, z, p.coal25 ? [1, 0.45, 0.1] : [0.55, 0.5, 0.45], 18, 6, 0.6, 0.3, 12); for (let k = 0; k < 8; k++) part(x, y, z, rnd(-3, 3), rnd(1, 4), rnd(-3, 3), rnd(0.8, 1.4), 0.8, 2, 0.45, 0.42, 0.38, 0.5, -0.5, 1.2, true); sfx('boom', { x, y, z }); });   /* (the look dice) */
}

/* ---------- wrappers: monsters are not mages ---------- */

//# sourceURL=game/8-bots/0230_v10_monsters-bosses.js
