/* ===== 0110_spells-basics-and-combos-v32.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Spells: basics (left click) and combos (right click) ===== */
const ELEM = { arcane: { name: 'Arcane', col: [0.72, 0.52, 1.0] }, fire: { name: 'Fire', col: [1.0, 0.5, 0.15] }, frost: { name: 'Frost', col: [0.5, 0.9, 1.0] }, storm: { name: 'Storm', col: [1.0, 0.9, 0.38] } , nature: { name: 'Nature', col: [0.45, 0.92, 0.38] } };
const SP = {
  arcaneBolt: { el: 'arcane', name: 'Arcane Bolt', cost: 5, cd: 0.26, range: 90, spd: 95 /* was 80 */, desc: 'Fast, precise orbs of raw magic' },
  fireBolt: { el: 'fire', name: 'Fire Bolt', cost: 6, cd: 0.34, range: 80, spd: 58 /* was 68 (56) — slow, and it burns */, desc: 'Tap: shoots a Fire Bolt. Hold 0.5 s: distance-adaptive AOE flamethrower' },
  iceShard: { el: 'frost', name: 'Ice Shard', cost: 5, cd: 0.3, range: 85, spd: 72, desc: 'Shards that chill and slow foes' },
  spark: { el: 'storm', name: 'Thunder Strike', cost: 6, cd: 0.3, range: 47, spd: 170, desc: 'Tap: shoots Thunder Strike. Hold 0.5 s: calls down lightning from above' },
  thornDart: { el: 'nature', name: 'Leaf Blade', cost: 6, cd: 0.3, range: 80, spd: 64, desc: 'Tap: Leaf Blade. Hold 0.5 s: Tree Summon (50 HP, 20% full mana, max 3)' },
  stoneWall: { el: 'nature', name: 'Stone Wall', cost: 24, cd: 8, range: 30, spd: 0, desc: 'Raises a wall of stone for cover' }
};
const TAP34 = {};   /* a Wand spell's own tap, filled in */
const BASICS = ['arcaneBolt', 'fireBolt', 'iceShard', 'spark', 'thornDart'], COMBOS = ['stoneWall'];
/* spell levels: +25% damage and -10% recharge per level, plus one perk each */
const LV_DMG = [1, 1.2, 1.4], LV_CD = [1, 0.9, 0.8], RUNE_COL = [1.0, 0.8, 0.3];
function spCols(id) { const c = ELEM[SP[id].el].col; return [c, c]; }
function spCol(id) { const c = spCols(id); return mixc(c[0], c[1], 0.5); }
const SHIELD_CAP = 100, SHIELD_RATE = 4, MANA_RATE = 10, SHIELD_DELAY = 2.2;

function castOriginBase(m, o) { const c = Math.cos(m.yaw), s = Math.sin(m.yaw); o.x = m.pos.x + s * 0.9 - c * 0.32; o.y = m.pos.y + 1.6; o.z = m.pos.z + c * 0.9 + s * 0.32; return o; }
const _o = { x: 0, y: 0, z: 0 };
function castSlotCore(m, slot, ax, ay, az) {   /* (castSlot, runs the steps around it) */
  if (m.state !== 'alive') return false;
  const id = m.load[slot], sp = SP[id], lv = m.lv[slot], echo = !!m._echo, chg = m._chg || 0;
  /* an Echo repeats at half power */
  const M = LV_DMG[lv - 1] * (1) * (echo ? 0.5 : 1) * (m._dm15 || 1) * (m._bal23 || 1);   /* (the balance pass) */
  if (!echo) {
    const isTree99 = slot === 'basic' && id === 'thornDart' && chg >= CHG_MIN;
    const ovr = slot === 'basic' && m.overT > 0, rk = 1;
    const cost = isTree99 ? treeCost99(m) * costK25(m) : (slot === 'basic' && chg > 0 && LCK78[id] ? sp.cost / LCK78[id] : sp.cost) * rk * (ovr ? EN88.cost : 1) * (slot === 'basic' && !(chg > 0) ? lck88(m, id) : 1) * (1 + (CHG_COST[slot] || 0) * chg) * costK25(m);
    if (m.cd[slot] > 0) return false;
    if (isTree99 && treeCount99(m) >= NAT76.treeMax) { if (m.isPlayer && G.state === 'play') { shake78('basic'); toast('Max 3 tree summons active'); } return false; }
    if (m.mana < cost) { if (isTree99 && m.isPlayer && G.state === 'play') { shake78('basic'); MANAF78.t = uiNow78(); } return false; }
    m.mana -= cost; m.cd[slot] = sp.cd * rk * LV_CD[lv - 1] * (slot === 'basic' ? lcd88(m, id) : 1) * (isTree99 ? 1.5 : (1 + (CHG_CD[slot] || 0) * chg));
  }
  m.castT = slot === 'basic' ? 0.22 : 0.4;
  const pn0 = G.proj.length;
  const o = castOrigin(m, _o);
  let dx = ax - o.x, dy = ay - o.y, dz = az - o.z; const L = hyp3(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
  const col = spCol(id), P = (k, spd, life, dmg, r) => { const p = spawnProj(m, k, id, o, dx, dy, dz, spd, life, dmg * M, r, col); p.mul = M; return p; };
  if (TAP34[id] && TAP34[id](m, id, o, dx, dy, dz, ax, ay, az, lv, M, col, P)) { /* the Wand's reworked taps */ }
  else if (!(chg >= CHG_MIN && chargedSpell(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, chg))) switch (id) {
    case 'arcaneBolt': { const f = boltSpd837(m, id); P('bolt', (95 + 12 * (lv - 1)) * f, 1.6 * 80 / 95 / f, 9, 0.22); sfx('bolt', o); break; }   /* (was 80 m/s; the same reach) */
    case 'fireBolt': { const p = P('firebolt', SP.fireBolt.spd, 112 / SP.fireBolt.spd, 9, 0.28);   /* (the speed from the table, the reach kept at 112 m) */ p.burn = fireLine76(m) ? 0 : 1 + lv;   /* (a Fire line's burn is its own) */ sfx('firebolt', o); break; }
    case 'iceShard': { const p = P('shard', 72, 1.5, 8, 0.2); p.slow = 0; sfx('frost', o); break; }   /* (Frost's chill is its own) */
    case 'spark': { P('spark', 170, 0.42 + 0.05 * (lv - 1), 11, sparkR88(m)); sfx('spark', o); break; }   /* (71.4 m reach + Surge's bigger hitbox) */
    case 'stoneWall': castWall(m, ax, ay, az, lv); break;
    default: cast2(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P);
  }
  tierPost(m, lv, pn0);
  return true;
}
function spawnProj(m, k, key, o, dx, dy, dz, spd, life, dmg, r, col) {
  const p = spawnProj0(m, k, key, o, dx, dy, dz, spd, life, dmg, r, col);
  mark79(p, m, k, key, o);   /* a left click's bolt gets its step's look */
  vo81(p, m);   /* (drawn leaving a wand or an orb) */
  const ht = m && !m.isMon && m.gear16 ? m.gear16.hat | 0 : 0;   /* the hat: faster bolts (2170) */
  if (p && ht) p.hk95 = 1 + HAT95.spd[ht];   /* (on its first step: by then its caller has made it lobbed or not — a lobbed one keeps its arc) */
  if (p && m && !m.isMon && m.load && keyEl15(key) === 'earth') berm48(m);   /* (an Earth cast digs: the earth piles up before you as cover, 0640) */
  return p;
}
function spawnProj0(m, k, key, o, dx, dy, dz, spd, life, dmg, r, col) {
  const p = { k, key, owner: m, x: o.x, y: o.y, z: o.z, vx: dx * spd, vy: dy * spd, vz: dz * spd, life, dmg, r, col, t: 0, defl: false };
  G.proj.push(p); return p;
}
/* Hit shape that follows the model: robe 0.47 m at the hem tapering to 0.25 m, arms, head, hat brim and cone. */
function mageR(y) {
  if (y < 0 || y > 2.5) return -1;
  if (y < 1.22) { const r = 0.47 - 0.22 * y / 1.22; return y > 0.8 ? Math.max(r, 0.36) : r; }
  if (y < 1.42) return 0.36;
  if (y < 1.47) return 0.2;
  if (y < 1.755) { const hy = y - 1.65; return Math.sqrt(Math.max(0.0144, 0.0441 - hy * hy)); }
  if (y < 1.81) return 0.41;
  return Math.max(0.03, 0.24 * (1 - (y - 1.82) / 0.7));
}
function segMage(ox, oy, oz, dx, dy, dz, m, pr) {
  if (m.isMon) {   /* a monster: one sphere */
    const cx = m.pos.x, cy = m.pos.y + m.hitY, cz = m.pos.z, R = m.hitR + Math.min(pr || 0, 0.6);
    const fx = ox - cx, fy = oy - cy, fz = oz - cz, a = dx * dx + dy * dy + dz * dz, b = 2 * (fx * dx + fy * dy + fz * dz), c = fx * fx + fy * fy + fz * fz - R * R;
    if (c <= 0) return 0; if (a < 1e-9) return -1;
    const disc = b * b - 4 * a * c; if (disc < 0) return -1; const t = (-b - Math.sqrt(disc)) / (2 * a); return t >= 0 && t <= 1 ? t : -1;
  }
  const e = Math.min(pr * 0.6, 0.3), R = 0.47 + e, fx = ox - m.pos.x, fz = oz - m.pos.z;
  const a = dx * dx + dz * dz, b = 2 * (fx * dx + fz * dz), c = fx * fx + fz * fz - R * R;
  let t0 = 0, t1 = 1;
  if (a < 1e-9) { if (c > 0) return -1; }
  else { const disc = b * b - 4 * a * c; if (disc < 0) return -1; const q = Math.sqrt(disc); t0 = Math.max(0, (-b - q) / (2 * a)); t1 = Math.min(1, (-b + q) / (2 * a)); if (t0 > t1) return -1; }
  const base = oy - m.pos.y, n = Math.max(1, Math.ceil(Math.sqrt(a + dy * dy) * (t1 - t0) / 0.05));
  for (let i = 0; i <= n; i++) {
    const t = t0 + (t1 - t0) * i / n, x = fx + dx * t, z = fz + dz * t, y = base + dy * t;
    const hr = Math.max(mageR(y - e), mageR(y), mageR(y + e));
    if (hr >= 0 && x * x + z * z <= (hr + e) * (hr + e)) return t;
  }
  return -1;
}
function removeProj(i) { G.proj[i] = G.proj[G.proj.length - 1]; G.proj.pop(); }
function updateProj(dt) {
  for (let i = G.proj.length - 1; i >= 0; i--) {
    const p = G.proj[i];
    if (p.dead17) { removeProj(i); continue; }   /* stopped by a clash or a blast */
    if (p.wait > 0) { p.wait -= dt; if (p.owner.state === 'alive') { castOrigin(p.owner, _o); p.x = _o.x; p.y = _o.y; p.z = _o.z; } else { removeProj(i); } continue; }
    if (p.hk95) { const k = p.hk95; p.hk95 = 0; if (!p.grav) { p.vx *= k; p.vy *= k; p.vz *= k; p.life /= k; } }   /* (a hat's faster bolts) */
    p.life -= dt; p.t += dt;
    { const K83 = PK[p.k]; if (K83 && K83.steer && !p.defl) K83.steer(p, dt); }   /* a kind can steer its projectile (PK.*.steer): the Angel's spear seeks its foe */
    if (!p.defl && p.acc) { const sp = hyp3(p.vx, p.vy, p.vz), ns = Math.min(p.vmax, sp + p.acc * dt); if (sp > 0) { p.vx *= ns / sp; p.vy *= ns / sp; p.vz *= ns / sp; } }
    if (p.grav) p.vy -= p.grav * dt;
    const ox = p.x, oy = p.y, oz = p.z, dx = p.vx * dt, dy = p.vy * dt, dz = p.vz * dt;
    const L = hyp3(dx, dy, dz), steps = Math.max(1, Math.ceil(L / 0.7));
    let wt = 2;
    for (let s = 1; s <= steps; s++) { const t = s / steps, x = ox + dx * t, y = oy + dy * t, z = oz + dz * t; if (y < terrainH(x, z) || y < -0.35 || pointBlocked(x, y, z, p.owner) || (DOME25.length && domeStop25(x, y, z, p.owner))) { wt = t; break; } }
    let done = 0;
    if (!p.defl) {
      const mx = ox + dx * 0.5, mz = oz + dz * 0.5, lim = L * 0.5 + 3;
      for (let guard = 0; guard < 5; guard++) {
        let ht = 2, hit = null;
        for (const m of G.mages) {
          if (m === p.owner || ally(m, p.owner) || passSummon(m, p.owner) || m.state !== 'alive' || (p.pierce && p.pierce.includes(m))) continue;
          const lm = m.isMon ? Math.max(lim, L * 0.5 + m.hitR + 0.6) : lim;
          if (Math.abs(m.pos.x - mx) > lm || Math.abs(m.pos.z - mz) > lm) continue;
          const t = segMage(ox, oy, oz, dx, dy, dz, m, p.r); if (t >= 0 && t < ht) { ht = t; hit = m; }
        }
        if (!hit || ht > wt) break;
        const res = projHitMage(p, hit, ox + dx * ht, oy + dy * ht, oz + dz * ht);
        if (res === 'consume') { done = 1; break; }
        if (res === 'deflect') { done = 2; break; }
      }
    }
    if (done === 1) {  removeProj(i); continue; }
    if (done === 2) continue;   /* (no 'reflect' result any more — nothing raises a Reflect) */
    if (!p.defl && (G.zones.length || GUARD76 > G.time)) {   /* (a ring of flames or a gold fairy: the spell strikes its mage where it crosses them) */
      const w = fireWallBlocks(p, ox, oy, oz, dx, dy, dz);
      if (w === 'consume') { removeProj(i); continue; }
      if (w === 'deflect') continue;
    }
    if (wt < 2) { projWorld(p, ox + dx * wt, oy + dy * wt, oz + dz * wt); removeProj(i); continue; }
    p.x = ox + dx; p.y = oy + dy; p.z = oz + dz;
    if (p.life <= 0) { projExpire(p); removeProj(i); continue; }
    look83(projTrail, p, dt);
  }
}
function projHitMage(p, m, x, y, z) {
  CURP76 = p;   /* (the hit knows its bolt — Resonance) */
  try {
    const pk = PK[p.k]; if (pk) return pk.hit(p, m, x, y, z);   /* PK handlers apply damage() inside so pierce, AOE, soak & pushback work on shielded foes */
    if (p.k === 'fireball') { explode(x, y, z, p.R, p.dmg, p.owner, p.key, p.burn, p.col, m); return 'consume'; }
    if (p.dmg > 0 && !p.slow && !p.burn && m.shield + (m.jdShield94 || 0) >= p.dmg && !(lineFx76(p.owner, p.key) || LFX76).prc) return barrierHit17(p, m, x, y, z);
    const th = damage(m, p.dmg, p.owner, p.key, x, y, z);
    if (th > 0) { if (p.slow) m.slowT = Math.max(m.slowT, p.slow); if (p.burn) ignite(m, p.burn, p.owner, p.mul); }
    burst(x, y, z, p.col, p.k === 'spark' ? 12 : 9, 4, 0.35, 0.18);
    return 'consume';
  } finally { CURP76 = null; }
}
/* (merged from 0120_reflect-ward.js) */
function castWard() { return false; }   /* (no Reflect) */
//# sourceURL=game/6-spells/0110_spells-basics-and-combos-v32.js
