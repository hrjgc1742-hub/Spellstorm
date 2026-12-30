/* ===== 0790_v62_world-bosses-portals-in-the.js · 8 Bots & Monsters ===== */ 'use strict';
/* ===== World bosses: slow-forming ground dimensional rifts, rival calamities, new bodies, attacks you can see ===== */
const PORT62 = { first: 60, every: 300, hold: 120, alt: 0, cap: 3 };
const BOSS62 = {
  beast: { title: 'THE BEHEMOTH', col: [1, 0.7, 0.32], el: 'earth', minion: 'golem', n: 3, verb: 'awakens' },
  demon: { title: 'THE DEMON KING', col: [1, 0.3, 0.08], el: 'fire', minion: 'imp', n: 4, verb: 'rises' },
  dragon: { title: 'THE ELDER DRAGON', col: [1, 0.52, 0.14], el: 'fire', minion: 'drake', n: 3, verb: 'descends' }
};
const ORDER62 = ['beast', 'demon', 'dragon'];
MON.drake = { name: 'Drake', hp: 70, r: 0.9, hitY: 0, aimY: 0, speed: 10, hover: 3.4, aggro: 36, fly: true };
MON.beast.hitY = MON.beast.aimY = 1.85;   /* (the Behemoth's body, on four legs) */

/* ---------- who fights whom ---------- */
function bosses62() { return G.mons.filter(m => m.isBoss && m.state === 'alive' && !m.desc62); }
/* can monster m's attack hurt q? */
function foe62(m, q) { return q !== m && q.state === 'alive' && !ally(q, m) && (!q.isMon || (!!q.fac62 && !!m.fac62 && q.fac62 !== m.fac62)); }
/* a boss's rival: the nearest boss of another faction within 80 m */
function rival62(m) {
  let best = null, bd = 80;
  for (const q of G.mons) { if (!q.isBoss || q === m || q.state !== 'alive' || q.desc62 || q.fac62 === m.fac62) continue; const d = hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z); if (d < bd) { bd = d; best = q; } }
  return best;
}
/* the boss the player cares about: the nearest (for the health bar and the bots) */
function nearBoss62(x, z) { let best = null, bd = 1e9; for (const b of bosses62()) { const d = hyp(b.pos.x - x, b.pos.z - z); if (d < bd) { bd = d; best = b; } } return best; }

/* ---------- the ground-anchored dimensional rifts ---------- */
function tickPortals62(dt) {
  if (!inGame() || !G.storm || G.over) return;
  if (G.mt >= G.portT62) { const pn0 = G.port62.length; openPortal62(); G.portT62 += G.port62.length > pn0 ? PORT62.every : 30; }
  for (let i = G.port62.length - 1; i >= 0; i--) {
    const P = G.port62[i]; P.t += dt;
    if (!P.down && !P.openSfx && P.t >= PORT62.hold * 0.8) {
      P.openSfx = true; const d = hyp(P.x - cam.x, P.z - cam.z);
      if (d < 260) { sfx('roar', { x: P.x, y: P.gy + 4, z: P.z }); G.shake = Math.max(G.shake || 0, clamp(1 - d / 220, 0, 1) * 0.45); }
    }
    if (!P.down && P.t >= PORT62.hold) descend62(P);
    if (P.down && P.t > PORT62.hold + 5) G.port62.splice(i, 1);
    if (!P.down && P.t > PORT62.hold - 10 && Math.floor(P.t) !== P.tick) { P.tick = Math.floor(P.t); if (hyp(P.x - cam.x, P.z - cam.z) < 260) sfx('roar', { x: P.x, y: P.gy + 4, z: P.z }); }
  }
}
function openPortal62() {
  const alive = bosses62().length + G.port62.filter(P => !P.down).length;
  if (alive >= PORT62.cap || G.alive < 3) return;
  const kind = G.portI62 < ORDER62.length ? ORDER62[G.portI62] : pick(ORDER62);
  const S = G.storm, Z = S.next || S.cur, s = landSpot(Z.x, Z.z, Math.max(10, Z.r * 0.45), 80) || landSpot(S.cur.x, S.cur.z, S.cur.r * 0.5, 80);
  if (!s) return;
  G.portI62++;   /* (counted once a spot is found: a missed spot no longer skips that boss) */
  const gy = groundAt(s.x, s.z, terrainH(s.x, s.z) + 4), B = BOSS62[kind], ghosts = [ghost62(kind, 0, 0, 0)];
  for (let i = 0; i < B.n; i++) { const a = i / B.n * TAU + 0.4; ghosts.push(ghost62(B.minion, Math.cos(a) * 6.8, 0, Math.sin(a) * 6.8)); }
  const P = { kind, x: s.x, z: s.z, gy, y: gy, t: 0, down: false, ghosts, sd: Math.random() * 10, openSfx: false, shutFx: false, ringT: 0 };
  G.port62.push(P); P.rift88 = G.time; RIFT97.flare = 1;
  const poi = nearestPoi(s.x, s.z), where = poi && hyp(poi.x - s.x, poi.z - s.z) < 140 ? ` near ${poi.name}` : '';
  if (G.player && G.player.state !== 'dead') { banner(`A DIMENSIONAL RIFT IS FORMING${where}`, `${B.title} gathers its strength — the rift tears open in 2:00`, B.col); sfx('roar'); }
}
/* a figure waiting inside the opening rift: drawn only once the rift begins tearing open */
function ghost62(kind, ox, oy, oz) {
  const D = MON[kind];
  return { ghost62: true, kind, D, ox, oy, oz, pos: { x: 0, y: 0, z: 0 }, yaw: Math.random() * TAU, anim: Math.random() * 10, kv: { x: 0, z: 0 }, act: null, phase: 'circle', phT: 1, flash: 0, sc: D.sc || 1, isBoss: !!D.boss, rootT: 0, slowT: 0, dist: 0, hp: 1, maxHp: 1 };
}
function descend62(P) {
  P.down = true; P.t = PORT62.hold; G.fac62 = (G.fac62 || 0) + 1; const fac = G.fac62, B = BOSS62[P.kind];
  const camAng = Math.atan2(cam.x - P.x, cam.z - P.z), b = makeMonster(P.kind, P.x, P.z, { x: P.x, z: P.z });
  const fx = Math.sin(camAng), fz = Math.cos(camAng), bFloor = P.gy + (b.D.fly ? (b.D.alt || b.D.hover || 3.4) : 0);
  b.fac62 = fac; b.pos.y = bFloor; b.yaw = camAng; b.desc62 = { emerge: 0, dur: 0.8, fx, fz, step: 3.0, gy: P.gy, vy: 0 };
  P.ghosts.slice(1).forEach((g, idx) => {
    const mx = P.x + g.ox, mz = P.z + g.oz, mgy = groundAt(mx, mz, P.gy + 4), q = makeMonster(g.kind, mx, mz, { x: P.x, z: P.z });
    const ma = Math.atan2(g.ox, g.oz);
    q.fac62 = fac; q.pos.y = mgy + (q.D.fly ? (q.D.alt || q.D.hover || 2.8) : 0); q.yaw = ma;
    q.desc62 = { emerge: 0, dur: 0.55, delay: 0.25 + idx * 0.2, fx: Math.sin(ma), fz: Math.cos(ma), step: 1.4, gy: mgy, vy: 0 };
  });
  const d = hyp(P.x - cam.x, P.z - cam.z);
  if (d < 240) {
    G.shake = Math.max(G.shake || 0, clamp(1 - d / 200, 0, 1) * 0.95);
    if (G.rings.length < 24) G.rings.push({ x: P.x, y: P.gy + 0.15, z: P.z, R: 22, t: 0, life: 0.95, col: B.col, shock99: true, dbl99: true, hy99: 0.2, far99: 240 });
    EnvironmentFX18.impact({ element: B.el, x: P.x, y: P.gy + 1.4, z: P.z, radius: 5.5, count: 28, range: 220 });
  }
  if (G.player && G.player.state !== 'dead') { banner(`${B.title} ${B.verb.toUpperCase()}!`, 'It emerged from the rift and hunts any mage in its path', B.col); sfx('roar'); }
}
/* emerging straight out of the ground rift (keeps fallback descent if vy-only desc62 is ever set externally) */
function desc62(m, dt) {
  const D = m.desc62; m.anim += dt; m.t += dt;
  if (D.delay > 0) { D.delay -= dt; return; }
  if (D.emerge !== undefined) {
    const prev = D.emerge / D.dur; D.emerge = Math.min(D.dur, D.emerge + dt); const k = D.emerge / D.dur, dk = k - prev;
    if (D.fx !== undefined && D.step) { m.pos.x += D.fx * D.step * dk; m.pos.z += D.fz * D.step * dk; }
    const gy = groundAt(m.pos.x, m.pos.z, m.pos.y + 3); m.groundY = gy;
    m.pos.y = m.D.fly ? gy + (m.D.alt || m.D.hover || 2.8) + Math.sin(k * Math.PI) * 1.4 : gy;
    if (m.dist < 200 && FXR18() < 0.72) {
      const c = m.isBoss ? BOSS62[m.kind].col : MON_COL;
      vp18(m.pos.x + fr18(-1, 1) * m.hitR, gy + fr18(0.3, 3.8) * (m.sc || 1), m.pos.z + fr18(-1, 1) * m.hitR, (D.fx || 0) * fr18(1, 3.5), fr18(1.5, 5.5), (D.fz || 0) * fr18(1, 3.5), 0.55, 0.5 * (m.sc || 1), 0.08, c, VIOLET88, 0.85, -1, 0.8, 7, true);
    }
    if (D.emerge < D.dur) return;
    m.desc62 = null; m.onGround = !m.D.fly;
    if (m.D.fly) { if (m.isBoss && m.dist < 200) sfx('roar', m.pos); return; }
    const K = m.sc || 1, R = m.isBoss ? 3.2 * K : 3.2;
    slamHit(m, m.pos.x, gy, m.pos.z, R, m.isBoss ? 24 : 6, m.isBoss ? 'bossLand' : 'golemSlam', m.isBoss ? 8 : 3.5);
    if (m.dist < 200 && m.isBoss) { EnvironmentFX18.impact({ element: 'earth', x: m.pos.x, y: gy + 0.4, z: m.pos.z, radius: 3.4, count: 22, range: 200 }); G.shake = Math.max(G.shake, clamp(1 - m.dist / 160, 0, 1) * 0.65); }
    return;
  }
  D.vy = Math.min(m.D.fly ? 22 : 40, D.vy + (m.D.fly ? 14 : 24) * dt); m.pos.y -= D.vy * dt; m.yaw += dt * 0.25;
  const gy = groundAt(m.pos.x, m.pos.z, m.pos.y + 2); m.groundY = gy;
  const floor = m.D.fly ? gy + (m.D.alt || m.D.hover || 2) : gy;
  if (m.dist < 200 && FXR18() < 0.6) { const c = m.isBoss ? BOSS62[m.kind].col : MON_COL; vp18(m.pos.x + fr18(-1, 1) * m.hitR, m.pos.y + m.hitY + fr18(-1, 1) * m.hitR, m.pos.z + fr18(-1, 1) * m.hitR, 0, D.vy * 0.4, 0, 0.6, 0.6 * (m.sc || 1), 0.1, c, [0.3, 0.1, 0.05], 0.8, 0, 1, 7, true); }
  if (m.pos.y > floor) return;
  m.pos.y = floor; m.desc62 = null; m.onGround = !m.D.fly;
  if (m.D.fly) { if (m.isBoss && m.dist < 200) sfx('roar', m.pos); return; }
  const K = m.sc || 1, R = m.isBoss ? 3.2 * K : 3.5;
  slamHit(m, m.pos.x, gy, m.pos.z, R, m.isBoss ? 30 : 8, m.isBoss ? 'bossLand' : 'golemSlam', m.isBoss ? 9 : 4);
  if (m.dist < 200) { EnvironmentFX18.impact({ element: 'earth', x: m.pos.x, y: gy + 0.5, z: m.pos.z, radius: m.isBoss ? 3.2 : 1.2, count: m.isBoss ? 30 : 10, range: 200 }); if (m.isBoss) G.shake = Math.max(G.shake, clamp(1 - m.dist / 160, 0, 1)); }
}
function land62Tel(P) { return clamp((P.t - (PORT62.hold - 20)) / 20, 0, 1); }

/* ---------- boss stagger system (rolling 3 s burst window → 2.6 s stun & +25% dmg taken) ---------- */
function bossStagAdd97(m, dealt) {
  if (!m || !m.isBoss || m.state !== 'alive' || m.desc62 || !(dealt > 0)) return;
  if (m.stag97 > G.time || G.time < (m.stagCd97 || 0)) return;
  const now = G.time;
  if (now - (m.stagT97 || -99) > 3.0) { m.stagD97 = 0; m.stagT97 = now; }
  m.stagD97 = (m.stagD97 || 0) + dealt;
  const need = m.kind === 'yule' ? 320 : 450;
  if (m.stagD97 < need) return;
  m.stagD97 = 0; m.stag97 = now + 2.6; m.stagCd97 = now + 14;
  if (m.act && !m.fly97) m.act = null;
  if (m.phase === 'inhale' || m.phase === 'breath') { m.phase = 'rise'; m.phT = 0.8; }
  if (m.dist < 160) {
    burst(m.pos.x, m.pos.y + m.hitY, m.pos.z, [1, 0.88, 0.3], 34, 8, 0.8, 0.32, 4);
    flash(m.pos.x, m.pos.y + m.hitY, m.pos.z, 18, [1, 0.85, 0.3], 1.8);
    sfx('shieldBreak', m.pos);
    G.shake = Math.max(G.shake, clamp(1 - m.dist / 90, 0, 1) * 0.65);
  }
  if (G.player && G.player.state !== 'dead' && m.dist < 120) toast(`<b style="color:#ffe57a">${esc(m.name)} is staggered!</b> +25% damage for 2.6 s`);
}
/* ---------- enraged below 40% ---------- */
function tickRage62(m, dt) {
  if (!m.rage62 && m.hp < m.maxHp * 0.4) { m.rage62 = 1; if (m.dist < 160) { sfx('roar', m.pos); flash(m.pos.x, m.pos.y + m.hitY, m.pos.z, 30, BOSS62[m.kind].col, 2); } if (G.player && G.player.state !== 'dead' && m.dist < 120) banner(`${m.name.toUpperCase()} IS ENRAGED`, 'It attacks faster', BOSS62[m.kind].col); }
  if (m.rage62) { m.atk -= dt * 0.35; m.rockT -= dt * 0.35; }
}

/* ---------- how the Behemoth and the Demon King fight ---------- */
const BD97 = {
  beast: { stomp: 30, stompEdge: 14, stompR: 15, roar: 12, roarEdge: 7, roarR: 20, charge: 30, leap: 42, leapEdge: 12, leapR: 14, rock: 26, rockR: 3.5, land: 30, tail: 24, tailEdge: 11, tailR: 14 },
  demon: { slam: 30, slamEdge: 15, slamR: 12, ball: 12, ballR: 2.6, burst: 12, beam: 5, beamCap: 42, beamW: 1.8, fire: 3, fireR: 2.3, rain: 12, rainR: 2.6,
    dive: 30, diveEdge: 15, diveR: 9, roar: 10, roarEdge: 6, roarR: 18 }
};
const BCD97 = { beast: { stomp: 3.2, roar: 10, charge: 8, leap: 13, rock: 4.5, tail: 7.5 }, demon: { slam: 3.5, ball: 3, burst: 6, beam: 12, rain: 14, dive: 15, roar: 11, imps: 24 } };
const FIRE97 = { cap: 24, perBeam: 14, gap: 3.2, life: 6, tick: 0.5 };   /* burning ground: how many at once, a beam's, apart, how long, a tick */
/* ---------- shared ---------- */
function lead97(q, o, v, k) {   /* where q will be when a shot of speed v from o reaches it (two refinements); the ground there */
  let tx = q.pos.x, tz = q.pos.z, T = 0; const vx = q.vel ? q.vel.x : 0, vz = q.vel ? q.vel.z : 0;
  for (let i = 0; i < 2; i++) { T = Math.min(2.5, hyp3(tx - o.x, q.pos.y - o.y, tz - o.z) / v); tx = q.pos.x + vx * T * (k || 1); tz = q.pos.z + vz * T * (k || 1); }
  return { x: tx, z: tz, y: groundAt(tx, tz, q.pos.y + 2), T };
}
function foeQ97(m, q) { return q.state === 'alive' && foe62(m, q) && (!q.isMon || q.isBoss); }
function foesNear97(m, x, z, R) { let n = 0; for (const q of G.mages) if (foeQ97(m, q) && hyp(q.pos.x - x, q.pos.z - z) < R + (q.isMon ? q.hitR : 0)) n++; return n; }
function crowd97(m, t, R) {   /* the middle of the foes round t (t counted), and how many */
  let x = 0, z = 0, n = 0; for (const q of G.mages) { if (!foeQ97(m, q) || hyp(q.pos.x - t.pos.x, q.pos.z - t.pos.z) > R) continue; x += q.pos.x; z += q.pos.z; n++; }
  return n ? { x: x / n, z: z / n, n } : { x: t.pos.x, z: t.pos.z, n: 1 };
}
function warn97(m, x, z, R, T) { G.slams.push({ x, y: groundAt(x, z, m.pos.y + 4), z, R, t: 0, delay: T, owner: m, col: BOSS62[m.kind].col, hide97: true }); }   /* (the bots' danger, never drawn) */
function boom97(m, x, y, z, R, d0, d1, key, kOut, kUp, o) {   /* every foe of m within R: d0 at the heart → d1 at the edge, thrown out */
  let n = 0;
  for (const q of G.mages) {
    if (!foe62(m, q)) continue;
    const dx = q.pos.x - x, dz = q.pos.z - z, L = hyp(dx, dz), d = L - (q.isMon ? q.hitR : 0);
    if (d > R || Math.abs(q.pos.y - y) > ((o && o.h) || 4.5) + (q.isMon ? q.hitY : 0)) continue;
    const k = clamp(d / R, 0, 1); if (damage(q, lerp(d0, d1, k), m, key, q.pos.x, q.pos.y + 0.8, q.pos.z) >= 0) n++;
    const f = 1 - 0.5 * k, ux = L > 0.1 ? dx / L : Math.sin(m.yaw), uz = L > 0.1 ? dz / L : Math.cos(m.yaw);
    knock60(q, ux * kOut * f, kUp * f, uz * kOut * f);
    if (o && o.slow && !q.isMon) q.slowT = Math.max(q.slowT || 0, o.slow);
    if (o && o.burn) ignite(q, o.burn, m);
  }
  return n;
}
function seen97(m) { return m.dist < 170; }
/* keep the boss's home inside the storm: the ground it holds moves in with the circle */
function home97(m) {
  const S = G.storm; if (!S || !m.home) return; const Z = S.cur, d = hyp(m.home.x - Z.x, m.home.z - Z.z);
  if (d > Z.r * 0.8) { const k = Z.r * 0.7 / (d || 1); m.home = { x: Z.x + (m.home.x - Z.x) * k, z: Z.z + (m.home.z - Z.z) * k }; }
}
/* walk with the ground in mind: the probe ahead must be land a body this big can step onto; else turn up to 90° */
function walk97(m, gx, gz, sp, dt, turn) {
  let dx = gx - m.pos.x, dz = gz - m.pos.z; const d = hyp(dx, dz); if (d < 0.4 || sp <= 0) return 0;
  dx /= d; dz /= d;
  const L = 3 + m.hitR * 0.6, h0 = m.pos.y, ok = (ux, uz) => { const x = m.pos.x + ux * L, z = m.pos.z + uz * L, h = terrainH(x, z); return h > -0.5 && h - h0 < 2.5 + L * 0.55 && hyp(x, z) < WORLD.HALF - 30; };
  if (!ok(dx, dz)) { let f = false; for (const a of [0.5, -0.5, 1.0, -1.0, 1.57, -1.57]) { const c = Math.cos(a), s = Math.sin(a), ux = dx * c - dz * s, uz = dx * s + dz * c; if (ok(ux, uz)) { dx = ux; dz = uz; f = true; break; } } if (!f) return 0; }
  const st = Math.min(d, sp * dt); m.pos.x += dx * st; m.pos.z += dz * st; m.yaw = approachAng(m.yaw, Math.atan2(dx, dz), (turn || 3) * dt); return st;
}
/* headway and sight: the threat's "can't be reached" (bossTarget97 reads m.reach97) and the stuck answer (m.stuck97) */
function reach97(m, t, d, dt, close) {
  m.rk97 = (m.rk97 || 0) - dt;
  if (m.rk97 <= 0) {
    m.rk97 = 0.5;
    m.los97 = hasLOS(m.pos.x, m.pos.y + m.hitY, m.pos.z, t.pos.x, t.pos.y + 1.2, t.pos.z);
    const P = m.prog97 || (m.prog97 = { x: m.pos.x, z: m.pos.z, d, t: G.mt });
    if (G.mt - P.t >= 2) { const moved = hyp(m.pos.x - P.x, m.pos.z - P.z), closed = P.d - d; m.stuck97 = close && moved < 1.2 && closed < 1 && !m.act ? (m.stuck97 || 0) + (G.mt - P.t) : 0; P.x = m.pos.x; P.z = m.pos.z; P.d = d; P.t = G.mt; }
  }
  const high = t.pos.y - groundAt(t.pos.x, t.pos.z, t.pos.y) > 28 && t.pos.y - m.pos.y > 30;   /* far up in the sky: nothing of a ground boss reaches */
  m.reach97 = !(high || (m.stuck97 > 4 && !m.los97));
}
function fleeing97(m, t) { const dx = t.pos.x - m.pos.x, dz = t.pos.z - m.pos.z, d = hyp(dx, dz) || 1; return (t.vel.x * dx + t.vel.z * dz) / d > 3; }
function blinked97(m, t) { const b = t.blink97; return b !== undefined && G.mt - b > 0.3 && G.mt - b < 1.4 && m.seen97 !== b; }
/* the move with the best score (a little dice: never a script) */
function pick97(S) { let best = null, bs = -1; for (let i = 0; i < S.length; i += 2) { const v = S[i + 1] + Math.random() * 2.5; if (v > bs) { bs = v; best = S[i]; } } return best; }
function cool97(m) { const C = BCD97[m.kind], cd = m.cd97 || (m.cd97 = {}); for (const k in C) if (cd[k] === undefined) cd[k] = C[k] * (0.2 + 0.5 * Math.random()); return cd; }

/* ---------- the Behemoth ---------- */
function beastFront97(m, k) { return { x: m.pos.x + Math.sin(m.yaw) * m.hitR * (k || 0.9), z: m.pos.z + Math.cos(m.yaw) * m.hitR * (k || 0.9) }; }
function aiBeast97(m, t, dt, sp) {
  const B = BD97.beast, cd = cool97(m), rage = m.rage62 ? 1.35 : 1;
  for (const k in cd) cd[k] -= dt * rage;
  home97(m);
  if (m.act) { actBeast97(m, m.act, t, dt, sp); return; }
  if (!t) { if (!m.wp || m.t % 7 < dt * 2) m.wp = { x: m.home.x + rnd(-14, 14), z: m.home.z + rnd(-14, 14) }; walk97(m, m.wp.x, m.wp.z, sp * 0.5, dt); return; }
  const d = hyp(t.pos.x - m.pos.x, t.pos.z - m.pos.z);
  reach97(m, t, d, dt, d > 16);
  if (sp <= 0) { monFace(m, t, dt, 1.2); return; }
  if ((m.dec97 = (m.dec97 || 0) - dt) <= 0) {
    m.dec97 = 0.2;
    const F = beastFront97(m), inF = foesNear97(m, F.x, F.z, B.stompR - 2), near = foesNear97(m, m.pos.x, m.pos.z, B.roarR - 2), bl = blinked97(m, t), up = t.pos.y - m.pos.y, combo = m.combo97 && G.mt < m.combo97.until ? m.combo97.k : '';
    const S = [];
    if (cd.stomp <= 0 && inF > 0) S.push('stomp', 10 + 3 * inF + (combo === 'leap' ? 3 : 0) + (combo === 'stomp' && m.rage62 ? 4 : 0));
    const bk = { x: m.pos.x - Math.sin(m.yaw) * m.hitR * 0.9, z: m.pos.z - Math.cos(m.yaw) * m.hitR * 0.9 }, inBk = foesNear97(m, bk.x, bk.z, B.tailR - 2);
    if (cd.tail <= 0 && inBk > 0 && d < B.tailR + 3 && ((t.pos.x - m.pos.x) * Math.sin(m.yaw) + (t.pos.z - m.pos.z) * Math.cos(m.yaw)) < 2) S.push('tail', 12 + 3 * inBk);
    if (cd.roar <= 0 && (near >= 2 || (d < 14 && cd.stomp > 0.8))) S.push('roar', 7 + 2 * near + (combo === 'leap' ? 6 : 0));
    if (cd.charge <= 0 && d > 16 && d < 70 && up < 6 && m.los97 !== false) S.push('charge', 7 + (bl ? 4 : 0) + (fleeing97(m, t) ? 3 : 0) + (combo === 'roar' ? 5 : 0));
    if (cd.leap <= 0 && ((d > 20 && d < 85 && up < 14) || m.stuck97 > 2)) S.push('leap', 6 + (bl ? 5 : 0) + (m.stuck97 > 2 ? 8 : 0) + (crowd97(m, t, 10).n >= 2 ? 3 : 0));
    if (cd.rock <= 0 && d > 18 && d < 110) S.push('rock', 5 + (bl ? 3 : 0) + (up > 6 ? 4 : 0) + (m.los97 === false ? -3 : 0));
    const k = S.length ? pick97(S) : null;
    if (bl && k) m.seen97 = t.blink97;
    if (k) { startBeast97(m, k, t, d); return; }
  }
  /* between moves: come in to stomping range, the target in front; close in, turn to face it and edge round */
  if (d > 11) { if (!walk97(m, t.pos.x, t.pos.z, sp, dt, 2.6)) monFace(m, t, dt, 2); }
  else { monFace(m, t, dt, 2.2); if (d < 7) walk97(m, m.pos.x - (t.pos.x - m.pos.x), m.pos.z - (t.pos.z - m.pos.z), sp * 0.35, dt, 0.1); }
}
function startBeast97(m, k, t, d) {
  const B = BD97.beast, C = BCD97.beast, cd = m.cd97; cd[k] = C[k];
  if (k === 'stomp') { const F = beastFront97(m, 1.0); m.act = { k, t: 0, wind: 0.85, x: F.x, z: F.z }; warn97(m, F.x, F.z, B.stompR, 0.85); if (seen97(m)) sfx('roar', m.pos); }
  else if (k === 'roar') { m.act = { k, t: 0, wind: 0.65 }; warn97(m, m.pos.x, m.pos.z, B.roarR, 0.65); }
  else if (k === 'charge') { const P = lead97(t, m.pos, 20, 0.6); m.act = { k, t: 0, wind: 0.75, yaw: Math.atan2(P.x - m.pos.x, P.z - m.pos.z), run: 0, hit: [], tgt: t, ex: 0 }; if (seen97(m)) sfx('charge', m.pos); }
  else if (k === 'leap') {
    const fly = clamp(0.9 + d / 90, 1.0, 1.7), P = lead97(t, m.pos, d / fly, 0.85), L = hyp(P.x - m.pos.x, P.z - m.pos.z), cap = 85, kk = L > cap ? cap / L : 1;
    const x1 = m.pos.x + (P.x - m.pos.x) * kk, z1 = m.pos.z + (P.z - m.pos.z) * kk;
    m.act = { k, t: 0, wind: 0.9, fly, x0: m.pos.x, y0: m.pos.y, z0: m.pos.z, x1, z1, y1: groundAt(x1, z1, m.pos.y + 30), H: 9 + L * 0.13, landed: false };
    warn97(m, x1, z1, B.leapR, 0.9 + fly); if (seen97(m)) sfx('roar', m.pos);
  }
  else if (k === 'rock') m.act = { k, t: 0, wind: 0.55, tgt: t };
  else if (k === 'tail') { const bk = beastFront97(m, -1.0); m.act = { k, t: 0, wind: 0.65, x: bk.x, z: bk.z }; warn97(m, bk.x, bk.z, B.tailR, 0.65); if (seen97(m)) sfx('swing', m.pos); }
}
function actBeast97(m, A, t, dt, sp) {
  const B = BD97.beast; A.t += dt;
  if (A.k === 'stomp') {
    if (A.t >= A.wind && !A.done) {
      A.done = true; const y = groundAt(A.x, A.z, m.pos.y + 3);
      boom97(m, A.x, y, A.z, B.stompR, B.stomp, B.stompEdge, 'beastSlam', 9, 6);
      envHit15(A.x, y + 1.5, A.z, B.stompR * 0.6, 220, 'earth', m);
      quakeFx97(m, A.x, y, A.z, B.stompR, 1);
    }
    if (A.t >= A.wind + 0.6) { m.act = null; m.combo97 = { k: 'stomp', until: G.mt + 1.2 }; }
  } else if (A.k === 'roar') {
    if (t) monFace(m, t, dt, 3);
    if (A.t >= A.wind && !A.done) {
      A.done = true; boom97(m, m.pos.x, m.pos.y, m.pos.z, B.roarR, B.roar, B.roarEdge, 'beastRoar', 13, 5, { slow: 1.2, h: 7 });
      roarFx97(m, B.roarR, [0.75, 0.62, 0.48]);
    }
    if (A.t >= A.wind + 0.8) { m.act = null; m.combo97 = { k: 'roar', until: G.mt + 1.5 }; }
  } else if (A.k === 'charge') {
    if (A.t < A.wind) { m.yaw = approachAng(m.yaw, A.yaw, 4 * dt); if (seen97(m) && FXR18() < 0.5) look83(() => { const F = beastFront97(m, 0.6); part(F.x + rnd(-2, 2), m.pos.y + 0.3, F.z + rnd(-2, 2), rnd(-2, 2), rnd(1, 3), rnd(-2, 2), rnd(0.6, 1.1), 1.2, 3, 0.6, 0.52, 0.42, 0.55, -0.5, 1.2, true); }); return; }
    /* the run: fast, turning a little toward where its target is going — a sidestep beats it */
    const T = A.tgt && A.tgt.state === 'alive' ? A.tgt : null;
    if (T) { const P = lead97(T, m.pos, 22, 0.5), want = Math.atan2(P.x - m.pos.x, P.z - m.pos.z); A.yaw = approachAng(A.yaw, want, 0.8 * dt); }
    const run = A.ex > 0 ? Math.max(0, 22 * (1 - (A.t - A.ex) / 0.5)) : 22, fx = Math.sin(A.yaw), fz = Math.cos(A.yaw);
    m.yaw = A.yaw;
    const moved = walk97(m, m.pos.x + fx * 10, m.pos.z + fz * 10, run * (sp > 0 ? 1 : 0), dt, 50); A.run += moved;
    if (!A.ex) {
      const H = beastFront97(m, 0.9);
      for (const q of G.mages) {
        if (!foe62(m, q) || A.hit.includes(q)) continue;
        if (hyp(q.pos.x - H.x, q.pos.z - H.z) < m.hitR * 0.75 + 1.6 + (q.isMon ? q.hitR : 0) && Math.abs(q.pos.y - m.pos.y) < 6 + (q.isMon ? q.hitY : 0)) {
          A.hit.push(q); damage(q, BD97.beast.charge, m, 'beastCharge', q.pos.x, q.pos.y + 1, q.pos.z); knock60(q, fx * 16, 7, fz * 16);
          if (seen97(m)) { sfx('thud', q.pos); G.shake = Math.max(G.shake, clamp(1 - m.dist / 60, 0, 1) * 0.6); }
        }
      }
      if ((A.env = (A.env || 0) - dt) <= 0) { A.env = 0.15; envHit15(H.x, m.pos.y + 2, H.z, m.hitR * 0.8, 160, 'earth', m); }
      if (seen97(m) && FXR18() < 0.7) look83(() => part(m.pos.x + rnd(-3, 3), m.pos.y + 0.4, m.pos.z + rnd(-3, 3), -fx * rnd(2, 5), rnd(1, 4), -fz * rnd(2, 5), rnd(0.8, 1.4), 1.6, 4, 0.62, 0.55, 0.45, 0.5, -0.4, 1.0, true));
      const past = T ? (T.pos.x - m.pos.x) * fx + (T.pos.z - m.pos.z) * fz : -1;
      if (A.t > A.wind + 2.1 || A.run > 60 || (moved < 0.05 && A.t > A.wind + 0.2) || (T && past < -10)) { A.ex = A.t; if (seen97(m)) sfx('land', m.pos); }
    } else if (A.t > A.ex + 0.55) { m.act = null; m.combo97 = { k: 'charge', until: G.mt + 1 }; }
  } else if (A.k === 'leap') {
    if (A.t < A.wind) { if (seen97(m) && FXR18() < 0.4) look83(() => part(m.pos.x + rnd(-4, 4), m.pos.y + 0.3, m.pos.z + rnd(-4, 4), rnd(-1, 1), rnd(0.5, 2), rnd(-1, 1), rnd(0.7, 1.2), 1.4, 3.5, 0.62, 0.55, 0.45, 0.5, -0.3, 1.2, true)); return; }
    const u = clamp((A.t - A.wind) / A.fly, 0, 1);
    if (u < 1) { m.fly97 = true; m.pos.x = lerp(A.x0, A.x1, u); m.pos.z = lerp(A.z0, A.z1, u); m.pos.y = lerp(A.y0, A.y1, u) + A.H * 4 * u * (1 - u); m.yaw = approachAng(m.yaw, Math.atan2(A.x1 - A.x0, A.z1 - A.z0), 6 * dt); return; }
    if (!A.landed) {
      A.landed = true; m.fly97 = false; m.pos.x = A.x1; m.pos.z = A.z1; m.pos.y = groundAt(A.x1, A.z1, A.y1 + 4);
      boom97(m, m.pos.x, m.pos.y, m.pos.z, BD97.beast.leapR, BD97.beast.leap, BD97.beast.leapEdge, 'beastLeap', 10, 10);
      envHit15(m.pos.x, m.pos.y + 2, m.pos.z, BD97.beast.leapR * 0.8, 300, 'earth', m);
      quakeFx97(m, m.pos.x, m.pos.y, m.pos.z, BD97.beast.leapR, 1.5);
    }
    if (A.t >= A.wind + A.fly + 0.8) { m.act = null; m.combo97 = { k: 'leap', until: G.mt + 1.5 }; m.stuck97 = 0; if (m.prog97) { m.prog97.t = G.mt; m.prog97.x = m.pos.x; m.prog97.z = m.pos.z; } }
  } else if (A.k === 'rock') {
    if (A.tgt && A.tgt.state === 'alive') monFace(m, A.tgt, dt, 3);
    if (A.t >= A.wind && !A.done) { A.done = true; if (A.tgt && A.tgt.state === 'alive') throwRock97(m, A.tgt); }
    if (A.t >= A.wind + 0.45) m.act = null;
  } else if (A.k === 'tail') {
    if (A.t >= A.wind && !A.done) {
      A.done = true; const y = groundAt(A.x, A.z, m.pos.y + 3);
      boom97(m, A.x, y, A.z, BD97.beast.tailR, BD97.beast.tail, BD97.beast.tailEdge, 'beastTail', 15, 7);
      quakeFx97(m, A.x, y, A.z, BD97.beast.tailR * 0.8, 0.85);
    }
    if (A.t >= A.wind + 0.55) m.act = null;
  }
}
/* the Behemoth throws a boulder where its target will be (the old throwRock aimed 0.9 s ahead whatever the distance) */
function throwRock97(m, t) {
  const K = m.sc || 1, H = beastFront97(m, 0.75), o = { x: H.x, y: m.pos.y + 2.9 * K, z: H.z }, g = 22;
  let tx = t.pos.x, tz = t.pos.z, ty = t.pos.y, T = 1, vy = 0;
  for (let i = 0; i < 3; i++) {   /* the flight time of the arc, then where the target will be by then */
    vy = Math.sqrt(2 * g * Math.max(2, ty - o.y + 3)); T = (vy + Math.sqrt(Math.max(0, vy * vy - 2 * g * (ty - o.y)))) / g;
    tx = t.pos.x + t.vel.x * T * 0.85; tz = t.pos.z + t.vel.z * T * 0.85; ty = groundAt(tx, tz, t.pos.y + 2);
  }
  const hx = tx - o.x, hz = tz - o.z, hd = hyp(hx, hz) || 1;
  const p = spawnProj(m, 'rock', 'golemRock', o, hx / hd, 0, hz / hd, hd / T, T + 1.5, BD97.beast.rock, 0.5, [0.55, 0.5, 0.45]); p.vy = vy; p.grav = g; p.R = BD97.beast.rockR; p.land62 = { x: tx, y: ty, z: tz }; p.shade97 = T;
  if (seen97(m)) sfx('wall', o);
}
/* the ground shaking under a stomp or a landing: dust thrown out, rocks flying, a crack — and no ring */
function quakeFx97(m, x, y, z, R, big) {
  if (G.state === 'play' || G.state === 'dead') scar48(x, z, Math.min(R * 0.7, 11), 'crack', 1e9);
  if (!(hyp(x - cam.x, z - cam.z) < 180)) return;
  look83(() => {
    for (let k = 0; k < 34 * big; k++) { const a = rnd(0, TAU), r = rnd(0.5, R * 0.5); part(x + Math.cos(a) * r, y + 0.4, z + Math.sin(a) * r, Math.cos(a) * rnd(6, 14), rnd(2, 6), Math.sin(a) * rnd(6, 14), rnd(0.8, 1.5), rnd(1.2, 2.4), rnd(3, 5), 0.6, 0.54, 0.46, 0.6, -0.4, 1.0, true); }
    for (let k = 0; k < 14 * big; k++) { const a = rnd(0, TAU), r = rnd(1, R * 0.4); part(x + Math.cos(a) * r, y + 0.5, z + Math.sin(a) * r, Math.cos(a) * rnd(3, 9), rnd(8, 16), Math.sin(a) * rnd(3, 9), rnd(1.0, 1.6), rnd(0.35, 0.7), rnd(0.3, 0.6), 0.42, 0.38, 0.33, 1, 22, 0.15, true); }
    EnvironmentFX18.impact({ element: 'earth', x, y: y + 0.5, z, radius: Math.min(6, R * 0.35), count: 26, range: 180 });
  });
  flash(x, y + 1, z, R * 1.2, [1, 0.7, 0.4], 1.1);
  G.shake = Math.max(G.shake, clamp(1 - hyp(x - cam.x, z - cam.z) / (R * 7), 0, 1) * (0.6 + 0.3 * big)); sfx(big > 1 ? 'bigboom' : 'quake', { x, y, z }); sfx('avalanche', { x, y, z });
}
/* a roar: the air shoves out from the mouth — dust and snow blown flat, no ring */
function roarFx97(m, R, col) {
  sfx('roar', m.pos); G.shake = Math.max(G.shake, clamp(1 - m.dist / (R * 4), 0, 1) * 0.7);
  pushNoise97(m.pos.x, m.pos.z, 1.45, m);
  if (!seen97(m)) return;
  look83(() => { for (let k = 0; k < 60; k++) { const a = rnd(0, TAU), r = rnd(m.hitR * 0.6, m.hitR * 1.1), s = rnd(10, 20); part(m.pos.x + Math.cos(a) * r, m.pos.y + rnd(0.3, 1.5), m.pos.z + Math.sin(a) * r, Math.cos(a) * s, rnd(0.5, 2), Math.sin(a) * s, rnd(0.6, 1.0), rnd(0.8, 1.6), rnd(2.5, 4), col[0], col[1], col[2], 0.45, 0, 2.2, true); } });
}

/* ---------- the Demon King ---------- */
function mouth97(m) { const K = m.sc || 1, fx = Math.sin(m.yaw), fz = Math.cos(m.yaw); return { x: m.pos.x + fx * 1.05 * K, y: m.pos.y + 4.3 * K, z: m.pos.z + fz * 1.05 * K }; }
function aiDemon97(m, t, dt, sp) {
  const B = BD97.demon, cd = cool97(m), rage = m.rage62 ? 1.35 : 1;
  for (const k in cd) cd[k] -= dt * rage;
  home97(m);
  if (m.act) { actDemon97(m, m.act, t, dt, sp); return; }
  m.fly97 = false;
  if (!t) { if (hyp(m.pos.x - m.home.x, m.pos.z - m.home.z) > 6) walk97(m, m.home.x, m.home.z, sp * 0.7, dt); return; }
  const d = hyp(t.pos.x - m.pos.x, t.pos.z - m.pos.z);
  reach97(m, t, d, dt, d > 14);
  if (sp <= 0) { monFace(m, t, dt, 1.5); return; }
  if (cd.imps <= 0) { cd.imps = BCD97.demon.imps; if (monsOf(q => q.kind === 'imp' && hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z) < 40).length < 6) { m.act = { k: 'imps', t: 0, wind: 0.6 }; return; } }
  if ((m.dec97 = (m.dec97 || 0) - dt) <= 0) {
    m.dec97 = 0.2;
    const near = foesNear97(m, m.pos.x, m.pos.z, B.slamR), close = foesNear97(m, m.pos.x, m.pos.z, B.roarR - 2), bl = blinked97(m, t), up = t.pos.y - m.pos.y, cr = crowd97(m, t, 11), los = m.los97 !== false;
    const S = [];
    if (cd.slam <= 0 && near > 0) S.push('slam', 10 + 3 * near);
    if (cd.roar <= 0 && (close >= 2 || (d < 10 && cd.slam > 0.8))) S.push('roar', 7 + 2 * close);
    if (cd.ball <= 0 && d > 12 && d < 70 && los) S.push('ball', 5 + (up > 5 ? 3 : 0) + (bl ? 2 : 0));
    if (cd.burst <= 0 && d > 9 && d < 50) S.push('burst', 6 + (cr.n >= 2 ? 3 : 0) + (!los ? 3 : 0));
    if (cd.beam <= 0 && d > 12 && d < 52 && los && up < 12) S.push('beam', 8 + (cr.n >= 2 ? 3 : 0));
    if (cd.rain <= 0 && d > 18 && d < 70) S.push('rain', 6 + (cr.n >= 2 ? 5 : 0) + (bl ? 3 : 0) + (!los ? 2 : 0));
    if (cd.dive <= 0 && ((d > 24 && d < 90) || m.stuck97 > 2 || up > 8)) S.push('dive', 6 + (bl ? 5 : 0) + (m.stuck97 > 2 ? 8 : 0) + (fleeing97(m, t) ? 3 : 0) + (up > 8 ? 4 : 0));
    const k = S.length ? pick97(S) : null;
    if (bl && k) m.seen97 = t.blink97;
    if (k) { startDemon97(m, k, t, d); return; }
  }
  /* between moves: hold the middle distance, circling — the beam and the volleys want room; come in when it is far */
  if (d > 34) walk97(m, t.pos.x, t.pos.z, sp, dt, 2.8);
  else {
    monFace(m, t, dt, 3); if ((m.str97 = (m.str97 || 0) - dt) <= 0) { m.str97 = rnd(2.5, 4.5); m.strafe = Math.random() < 0.5 ? -1 : 1; }
    const ux = (t.pos.x - m.pos.x) / (d || 1), uz = (t.pos.z - m.pos.z) / (d || 1), back = d < 16 ? -0.6 : d > 26 ? 0.6 : 0;
    walk97(m, m.pos.x + (uz * m.strafe + ux * back) * 6, m.pos.z + (-ux * m.strafe + uz * back) * 6, sp * 0.55, dt, 0.2);
  }
}
function startDemon97(m, k, t, d) {
  const B = BD97.demon, cd = m.cd97; cd[k] = BCD97.demon[k];
  if (k === 'slam') { m.act = { k, t: 0, wind: 0.9 }; warn97(m, m.pos.x, m.pos.z, B.slamR, 0.9); }
  else if (k === 'roar') { m.act = { k, t: 0, wind: 0.6 }; warn97(m, m.pos.x, m.pos.z, B.roarR, 0.6); }
  else if (k === 'ball') m.act = { k, t: 0, wind: 0.5, tgt: t, n: m.rage62 ? 5 : 3, shot: 0 };
  else if (k === 'burst') {
    const L = G.mages.filter(q => foeQ97(m, q) && hyp(q.pos.x - t.pos.x, q.pos.z - t.pos.z) < 14).sort((a, b) => (a === t ? -1 : b === t ? 1 : 0)).slice(0, 3);
    m.act = { k, t: 0, wind: 0.45, L };
  }
  else if (k === 'beam') {
    const o = mouth97(m), P = lead97(t, o, 40, 0.9), lat = (t.vel.x * Math.cos(m.yaw) - t.vel.z * Math.sin(m.yaw));
    m.act = { k, t: 0, wind: 1.0, dur: 2.4, yaw: Math.atan2(P.x - o.x, P.z - o.z), dir: lat >= 0 ? 1 : -1, span: 0.62, tgt: t, dist: clamp(hyp(P.x - o.x, P.z - o.z), 10, 50), got: new Map(), lastF: null, fires: 0, tick: 0 };
    if (seen97(m)) sfx('chargeUp', o);
  }
  else if (k === 'rain') { const C = crowd97(m, t, 11), P = lead97(t, m.pos, 30, 0.8), x = lerp(P.x, C.x, C.n > 1 ? 0.5 : 0), z = lerp(P.z, C.z, C.n > 1 ? 0.5 : 0); m.act = { k, t: 0, wind: 0.8, x, z, R: 9, n: 12 }; if (seen97(m)) sfx('meteorCast', m.pos); }
  else if (k === 'dive') { m.act = { k, t: 0, wind: 0.5, tgt: t, y0: m.pos.y, up: 0.9, hover: 0.35, x1: 0, z1: 0, phase: 'wind' }; if (seen97(m)) sfx('wind', m.pos); }
}
function actDemon97(m, A, t, dt, sp) {
  const B = BD97.demon; A.t += dt;
  if (A.k === 'slam') {
    if (t) monFace(m, t, dt, 2);
    if (A.t >= A.wind && !A.done) {
      A.done = true; const K = m.sc || 1;
      boom97(m, m.pos.x, m.pos.y, m.pos.z, B.slamR, B.slam, B.slamEdge, 'demonSlam', 10, 7, { burn: 1 });
      for (let k = 0; k < 8; k++) { const an = k / 8 * TAU + m.yaw; G.geysers.push({ x: m.pos.x + Math.cos(an) * 4.5 * K, y: m.groundY, z: m.pos.z + Math.sin(an) * 4.5 * K, t: 0, life: 0.5 }); }
      quakeFx97(m, m.pos.x, m.groundY, m.pos.z, B.slamR, 1); flash(m.pos.x, m.groundY + 2, m.pos.z, 16, [1, 0.4, 0.1], 2.2);
    }
    if (A.t >= A.wind + 0.6) m.act = null;
  } else if (A.k === 'roar') {
    if (t) monFace(m, t, dt, 3);
    if (A.t >= A.wind && !A.done) { A.done = true; boom97(m, m.pos.x, m.pos.y, m.pos.z, B.roarR, B.roar, B.roarEdge, 'demonRoar', 12, 4, { slow: 1.5, h: 7 }); roarFx97(m, B.roarR, [1, 0.45, 0.15]); }
    if (A.t >= A.wind + 0.9) m.act = null;
  } else if (A.k === 'ball') {
    const T = A.tgt && A.tgt.state === 'alive' ? A.tgt : null; if (T) monFace(m, T, dt, 5);
    if (A.t >= A.wind + A.shot * 0.18 && A.shot < A.n && T) {
      const K = m.sc || 1, o = { x: m.pos.x + Math.sin(m.yaw) * 1.5 * K + Math.cos(m.yaw) * (A.shot % 2 ? -1 : 1) * 1.1 * K, y: m.pos.y + 4.3 * K, z: m.pos.z + Math.cos(m.yaw) * 1.5 * K - Math.sin(m.yaw) * (A.shot % 2 ? -1 : 1) * 1.1 * K };
      /* the volley covers the ways out: where it will be, where it is, a little past where it will be */
      const P = lead97(T, o, 32, [1, 0, 1.6, 0.6, 1.25][A.shot % 5]), side = [0, 0, 0, 1, -1][A.shot % 5] * 2.5, sx = Math.cos(m.yaw) * side, sz = -Math.sin(m.yaw) * side;
      const tx = P.x + sx, tz = P.z + sz, ty = T.pos.y + 1, L = hyp3(tx - o.x, ty - o.y, tz - o.z) || 1;
      const p = spawnProj(m, 'fireball', 'demonFire', o, (tx - o.x) / L, (ty - o.y) / L, (tz - o.z) / L, 32, 3, B.ball, 0.5, FIRE_COL); p.R = B.ballR;
      A.shot++; if (seen97(m)) sfx('fireball', o);
    }
    if ((A.shot >= A.n || !T) && A.t >= A.wind + A.n * 0.18 + 0.3) m.act = null;
  } else if (A.k === 'burst') {
    if (A.t >= A.wind && !A.done) {
      A.done = true;
      for (const q of A.L) { if (q.state !== 'alive') continue; const x = q.pos.x + q.vel.x * 0.6, z = q.pos.z + q.vel.z * 0.6; G.erupts.push({ x, y: groundAt(x, z, q.pos.y + 2), z, t: 0, n: 1, done: 0, owner: m, M: B.burst / 12, next: 0.9, w: 0.65, lv: 1, lava97: B.fire, b97: true }); }
      if (seen97(m)) sfx('quake', m.pos);
    }
    if (A.t >= A.wind + 0.4) m.act = null;
  } else if (A.k === 'beam') beam97(m, A, dt);
  else if (A.k === 'rain') {
    if (A.t >= A.wind && !A.done) {
      A.done = true;
      for (let i = 0; i < A.n; i++) { const a = rnd(0, TAU), r = Math.sqrt(Math.random()) * A.R, x = A.x + Math.cos(a) * r, z = A.z + Math.sin(a) * r;
        addMini(x, z, groundAt(x, z, m.pos.y + 20), { owner: m, key: 'demonRain', dmg: B.rain, R: B.rainR, col: [1, 0.45, 0.1], col2: [1, 0.8, 0.3], burn: 0.6, wait: 0.15 + i * 0.24, fall: 0.85, size: 1.0, h: 60, glow97: true }); }
      warn97(m, A.x, A.z, A.R + 2, 0.15 + A.n * 0.24 + 0.9);
    }
    if (A.t >= A.wind + 0.5) m.act = null;
  } else if (A.k === 'dive') dive97(m, A, dt);
  else if (A.k === 'imps') {
    if (A.t >= A.wind && !A.done) {
      A.done = true;
      for (let k = 0; k < 3; k++) { const s = landSpot(m.pos.x, m.pos.z, 9); if (s) { const im = makeMonster('imp', s.x, s.z, m.home); im.fac62 = m.fac62; burst(s.x, im.groundY + 1, s.z, [1, 0.35, 0.1], 20, 6, 0.6, 0.3, -3); } }
      if (seen97(m)) sfx('summon', m.pos);
    }
    if (A.t >= A.wind + 0.4) m.act = null;
  }
}
/* Hellfire Beam: from the mouth */
function beam97(m, A, dt) {
  const B = BD97.demon;   /* (its sweep was set from the target's way when the attack began: A.yaw, A.dir) */
  if (A.t < A.wind) { m.yaw = approachAng(m.yaw, A.yaw - A.dir * A.span, 3 * dt); return; }
  const u = clamp((A.t - A.wind) / A.dur, 0, 1), yaw = A.yaw + A.dir * A.span * (2 * u - 1);
  m.yaw = approachAng(m.yaw, yaw, 8 * dt);
  const o = mouth97(m), fx = Math.sin(yaw), fz = Math.cos(yaw);
  /* where it reaches: the first ground or wall along the line, at most 60 m */
  const gx = o.x + fx * A.dist, gz = o.z + fz * A.dist, gy = groundAt(gx, gz, o.y), dy = gy + 0.3 - o.y, L0 = hyp3(fx * A.dist, dy, fz * A.dist), ux = fx * A.dist / L0, uy = dy / L0, uz = fz * A.dist / L0;
  let L = 60; for (let s = 2; s < 60; s += 1.5) { const x = o.x + ux * s, y = o.y + uy * s, z = o.z + uz * s; if (y < groundAt(x, z, y + 1) + 0.15 || pointBlocked(x, y, z)) { L = s; break; } }
  A.ex = o.x + ux * L; A.ey = o.y + uy * L; A.ez = o.z + uz * L; A.on = true;
  if ((A.tick -= dt) <= 0) {
    A.tick = 0.1;
    for (const q of G.mages) {
      if (!foe62(m, q)) continue;
      const cx = q.pos.x - o.x, cy = q.pos.y + (q.isMon ? q.hitY : 1) - o.y, cz = q.pos.z - o.z, s = clamp(cx * ux + cy * uy + cz * uz, 0, L);
      const ex = cx - ux * s, ey = cy - uy * s, ez = cz - uz * s; if (hyp3(ex, ey, ez) > B.beamW + (q.isMon ? q.hitR : 0.4)) continue;
      const got = A.got.get(q) || 0; if (got >= B.beamCap) continue;
      const a = Math.min(B.beam, B.beamCap - got); A.got.set(q, got + a); damage(q, a, m, 'demonBeam', q.pos.x, q.pos.y + 1, q.pos.z);
    }
    /* the ground it passes over burns (apart, a few a beam, a few on the island at once) */
    if (A.ey < groundAt(A.ex, A.ez, A.ey + 2) + 1.2 && A.fires < FIRE97.perBeam && (!A.lastF || hyp(A.ex - A.lastF.x, A.ez - A.lastF.z) > FIRE97.gap)) { const f = fire97(m, A.ex, A.ez); if (f) { A.lastF = f; A.fires++; } }
    if (L < 59) envHit15(A.ex, A.ey, A.ez, 2.2, 60, 'fire', m);
  }
  if (u >= 1) { A.on = false; if (A.t >= A.wind + A.dur + 0.5) m.act = null; }
}
/* Wing Dive: up on its wings, a moment hanging there with its eyes on its target, then down on where it will be */
function dive97(m, A, dt) {
  const B = BD97.demon, T = A.tgt && A.tgt.state === 'alive' ? A.tgt : null;
  if (A.phase === 'wind') { if (T) monFace(m, T, dt, 3); if (A.t >= A.wind) { A.phase = 'up'; A.t0 = A.t; if (seen97(m)) sfx('wind', m.pos); } return; }
  m.fly97 = true; const gy = groundAt(m.pos.x, m.pos.z, m.pos.y + 2);
  if (A.phase === 'up') {
    const k = clamp((A.t - A.t0) / A.up, 0, 1); m.pos.y = lerp(A.y0, gy + 18, 1 - (1 - k) * (1 - k));
    if (T) { monFace(m, T, dt, 3); walk97(m, T.pos.x, T.pos.z, 4, dt, 2); }
    if (k >= 1) { A.phase = 'hover'; A.t0 = A.t; }
  } else if (A.phase === 'hover') {
    if (T) { monFace(m, T, dt, 5); const P = lead97(T, m.pos, 34, 0.9); A.x1 = P.x; A.z1 = P.z; A.y1 = P.y; }
    if (A.t - A.t0 >= A.hover) { A.phase = 'dive'; A.t0 = A.t; if (!A.x1 && !A.z1) { A.x1 = m.pos.x; A.z1 = m.pos.z; A.y1 = gy; } A.sx = m.pos.x; A.sy = m.pos.y; A.sz = m.pos.z; A.T = Math.max(0.35, hyp3(A.x1 - A.sx, A.y1 - A.sy, A.z1 - A.sz) / 34); warn97(m, A.x1, A.z1, B.diveR, A.T + 0.1); if (seen97(m)) sfx('roar', m.pos); }
  } else if (A.phase === 'dive') {
    const k = clamp((A.t - A.t0) / A.T, 0, 1), e = k * k; m.pos.x = lerp(A.sx, A.x1, e); m.pos.z = lerp(A.sz, A.z1, e); m.pos.y = lerp(A.sy, A.y1, e);
    m.yaw = approachAng(m.yaw, Math.atan2(A.x1 - A.sx, A.z1 - A.sz), 8 * dt);
    if (k >= 1) {
      A.phase = 'land'; A.t0 = A.t; m.fly97 = false; m.pos.y = groundAt(m.pos.x, m.pos.z, m.pos.y + 3);
      boom97(m, m.pos.x, m.pos.y, m.pos.z, B.diveR, B.dive, B.diveEdge, 'demonDive', 12, 8, { burn: 1 });
      envHit15(m.pos.x, m.pos.y + 2, m.pos.z, B.diveR * 0.8, 240, 'fire', m);
      quakeFx97(m, m.pos.x, m.pos.y, m.pos.z, B.diveR, 1); flash(m.pos.x, m.pos.y + 2, m.pos.z, 20, [1, 0.45, 0.12], 2.4);
      if (seen97(m)) look83(() => EnvironmentFX18.impact({ element: 'fire', x: m.pos.x, y: m.pos.y + 0.6, z: m.pos.z, radius: 4, count: 30, range: 170 }));
    }
  } else if (A.phase === 'land') { m.fly97 = false; if (A.t - A.t0 >= 0.7) { m.act = null; m.stuck97 = 0; if (m.prog97) { m.prog97.t = G.mt; m.prog97.x = m.pos.x; m.prog97.z = m.pos.z; } } }
}
/* ---------- burning ground: Hellfire Beam's fires (6 a second, never two at once on one mage) ---------- */
function fire97(m, x, z) {
  const L = G.fire97 || (G.fire97 = []); if (L.length >= FIRE97.cap) return null;
  if (terrainH(x, z) < -0.2) { if (seen97(m)) look83(() => burst(x, 0.2, z, [0.9, 0.9, 0.95], 10, 3, 0.8, 0.5, -2)); return null; }   /* (water steams; it does not burn) */
  for (const f of L) if (hyp(f.x - x, f.z - z) < FIRE97.gap * 0.9) return null;
  const f = { x, z, y: groundAt(x, z, m.pos.y + 4), R: BD97.demon.fireR, t: 0, life: FIRE97.life, owner: m };
  L.push(f); if (G.state === 'play' || G.state === 'dead') scar48(x, z, f.R * 1.1, 'burn', 40);
  return f;
}
function tickFire97(dt) {
  const L = G.fire97; if (!L || !L.length) return;
  for (let i = L.length - 1; i >= 0; i--) { const f = L[i]; f.t += dt; if (f.t >= f.life) L.splice(i, 1); }
  for (const q of G.mages) {
    if (q.state !== 'alive') continue; let on = null;
    for (const f of L) if (f.owner && foe62(f.owner, q) && hyp(q.pos.x - f.x, q.pos.z - f.z) < f.R + (q.isMon ? q.hitR : 0.3) && Math.abs(q.pos.y - f.y) < 2.5 + (q.isMon ? q.hitY : 0)) { on = f; break; }
    if (!on) continue;
    q.fire97 = (q.fire97 || 0) - dt; if (q.fire97 > 0) continue;
    q.fire97 = FIRE97.tick; damage(q, BD97.demon.fire, on.owner, 'hellGround', q.pos.x, q.pos.y + 0.5, q.pos.z);
  }
}

/* ---------- what the new boss moves look like (built with the frame's effects: buildFX62 calls fx97) ---------- */
/* a soft shadow lying on the ground */
function shadow97(x, z, y0, R, a) {
  const f = FXB, N = 18; if (fxBn + N * 2 * 60 > f.length || a < 0.01 || R < 0.2) return; let n = fxBn;
  const gy = (px, pz) => Math.max(groundAt(px, pz, y0 + 3), -0.2) + 0.14, cy = gy(x, z), q = 0.55;
  for (let i = 0; i < N; i++) {
    const a0 = i / N * TAU, a1 = (i + 1) / N * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
    const P = [[x, cy, z, 0, 0], [x + c0 * R * q, gy(x + c0 * R * q, z + s0 * R * q), z + s0 * R * q, c0 * q, s0 * q], [x + c1 * R * q, gy(x + c1 * R * q, z + s1 * R * q), z + s1 * R * q, c1 * q, s1 * q],
      [x + c0 * R, gy(x + c0 * R, z + s0 * R), z + s0 * R, c0, s0], [x + c1 * R, gy(x + c1 * R, z + s1 * R), z + s1 * R, c1, s1]];
    for (const k of [0, 1, 2, 1, 3, 4, 1, 4, 2]) { const p = P[k]; fxV(f, n, p[0], p[1], p[2], 0.02, 0.015, 0.02, a, p[3], p[4], 3); n += 10; }
  }
  fxBn = n;
}
function fx97(far) {
  const T = G.time;
  for (const m of G.mons) {
    if (m.state !== 'alive' || m.dist > far + 60) continue;
    if (m.kind === 'dragon' || m.kind === 'drake') {
      const alt = Math.max(0, m.pos.y - m.groundY);
      shadow97(m.pos.x, m.pos.z, m.groundY, (m.kind === 'drake' ? 2.4 : 9.2) * clamp(1 - alt / 75, 0.45, 1), clamp(0.45 - alt / 110, 0.14, 0.42));
    }
    if (!m.act) continue;
    const A = m.act, K = m.sc || 1;
    if (m.kind === 'beast') {
      if (A.k === 'leap') { const u = A.t < A.wind ? 0 : clamp((A.t - A.wind) / A.fly, 0, 1); if (A.t >= A.wind && !A.landed) shadow97(A.x1, A.z1, A.y1, m.hitR * (0.5 + 0.6 * u), 0.25 + 0.5 * u); }
      if ((A.k === 'stomp' || A.k === 'leap' || A.k === 'roar') && A.t < A.wind && near18(m.pos.x, m.pos.z, 140) && FXR18() < 0.5) { const F = beastFront97(m, 0.8); EnvironmentFX18.kick({ element: 'earth', x: F.x, y: m.pos.y, z: F.z, range: 140, args: [F.x + fr18(-3, 3), m.pos.y + 0.2, F.z + fr18(-3, 3), fr18(-1, 1), fr18(-1, 1), 0.9] }); }
      if (A.k === 'tail' && A.t < A.wind && near18(m.pos.x, m.pos.z, 140) && FXR18() < 0.5) part(A.x + fr18(-4, 4), m.pos.y + 0.4, A.z + fr18(-4, 4), fr18(-2, 2), fr18(1, 3), fr18(-2, 2), 0.6, 0.9, 2.2, 0.62, 0.55, 0.44, 0.45, -0.3, 1.0, true);
    } else if (m.kind === 'demon') {
      if (A.k === 'beam') {
        const o = mouth97(m), w = A.t < A.wind ? A.t / A.wind : 1;
        sprite(o.x, o.y, o.z, (0.8 + 1.6 * w) * (0.9 + 0.1 * Math.sin(T * 40)), 1, 0.55, 0.15, 0.9 * w); sprite(o.x, o.y, o.z, 0.6 + 0.6 * w, 1, 0.95, 0.75, w);
        if (A.t < A.wind) {
          /* diegetic beam charge: embers drawn inward into the Demon King's jaw (no ground preview circle) */
          if (near18(o.x, o.z, 140) && FXR18() < 0.85) { const a = fr18(0, TAU), r = fr18(2.2, 5.4); EnvironmentFX18.trail({ element: 'fire', x: o.x, y: o.y, z: o.z, range: 140, args: [o.x + Math.cos(a) * r, o.y + fr18(-2, 2), o.z + Math.sin(a) * r, 0.85] }); }
        }
        if (A.on) {
          const fl = 0.85 + 0.15 * Math.sin(T * 47) * Math.sin(T * 31);
          /* a round beam: a white-hot core in a wide soft glow */
          beam(o.x, o.y, o.z, A.ex, A.ey, A.ez, 3.6 * fl, 1, 0.28, 0.04, 0.22, 0, 0); beam(o.x, o.y, o.z, A.ex, A.ey, A.ez, 1.7 * fl, 1, 0.5, 0.1, 0.55, 0, 0);
          beam(o.x, o.y, o.z, A.ex, A.ey, A.ez, 0.6 * fl, 1, 0.92, 0.7, 0.95, 0, 0);
          sprite(A.ex, A.ey + 0.4, A.ez, 4.5 * fl, 1, 0.45, 0.1, 0.8); sprite(A.ex, A.ey + 0.3, A.ez, 1.8, 1, 0.9, 0.6, 1);
          if (near18(A.ex, A.ez, 160)) for (let k = 0; k < 2; k++) EnvironmentFX18.head({ element: 'fire', x: A.ex, y: A.ey, z: A.ez, range: 160, args: [A.ex + fr18(-1, 1), A.ey + 0.3, A.ez + fr18(-1, 1), fr18(-0.4, 0.4), 1, fr18(-0.4, 0.4), 0.8, fr18(1.2, 2.4), FXR18()] });
        }
      } else if (A.k === 'dive') {
        if (A.phase === 'dive' || A.phase === 'hover') { const k = A.phase === 'dive' ? clamp((A.t - A.t0) / A.T, 0, 1) : 0; if (A.x1 || A.z1) shadow97(A.x1, A.z1, A.y1 || m.pos.y, (3 + 4 * k) * (K / 2.2), 0.2 + 0.45 * k); }
        if (A.phase === 'up' && near18(m.pos.x, m.pos.z, 140) && FXR18() < 0.7) EnvironmentFX18.kick({ element: 'earth', x: m.pos.x, y: m.groundY, z: m.pos.z, range: 140, args: [m.pos.x + fr18(-6, 6), m.groundY + 0.2, m.pos.z + fr18(-6, 6), fr18(-1, 1), fr18(-1, 1), 1] });
      } else if ((A.k === 'slam' || A.k === 'rain' || A.k === 'imps') && A.t < A.wind) {   /* fire gathers in its raised hands */
        const w = A.t / A.wind; for (const s of [-1, 1]) { const hx = m.pos.x + Math.cos(m.yaw) * s * 1.9 * K, hz = m.pos.z - Math.sin(m.yaw) * s * 1.9 * K, hy = m.pos.y + (A.k === 'slam' ? 6.2 : 6.6) * K; sprite(hx, hy, hz, 1.2 + 2.2 * w, 1, 0.45, 0.1, 0.8 * w); sprite(hx, hy, hz, 0.7 + 0.6 * w, 1, 0.9, 0.6, w); }
      }
    }
  }
  /* boulders in the air: their shadow where they will land, darker as they come */
  for (const p of G.proj) if (p.shade97 && p.land62 && near18(p.land62.x, p.land62.z, 160)) shadow97(p.land62.x, p.land62.z, p.land62.y, (p.R || 3) * 0.9, clamp(p.t / p.shade97, 0, 1) * 0.6);
  /* hellfire rain: the falling fire's glow on the ground under it (no ring) */
  for (const q of G.minis) if (q.glow97 && q.t > -0.4 && near18(q.x, q.z, 160)) { const k = clamp(q.t / q.delay, 0, 1); sprite(q.x, q.y + 0.35, q.z, (q.R || 2.5) * (0.5 + 0.6 * k), 1, 0.42, 0.08, 0.25 + 0.45 * k); }
  /* Ground Burst: the ground smokes and glows where it will break open (no ring) */
  for (const e of G.erupts) if (e.b97 && !e.done && near18(e.x, e.z, 160)) {
    const k = clamp(e.t / Math.max(0.1, e.next), 0, 1); sprite(e.x, e.y + 0.3, e.z, 1.4 + 2.4 * k, 1, 0.38, 0.06, 0.35 + 0.5 * k);
    if (FXR18() < 0.6) EnvironmentFX18.trail({ element: 'fire', x: e.x, y: e.y, z: e.z, range: 160, args: [e.x + fr18(-1.5, 1.5), e.y + 0.2, e.z + fr18(-1.5, 1.5), 0.7] });
    if (FXR18() < 0.35) part0(e.x + fr18(-1.2, 1.2), e.y + 0.4, e.z + fr18(-1.2, 1.2), fr18(-0.3, 0.3), fr18(1.5, 3), fr18(-0.3, 0.3), fr18(1.2, 2), 0.8, 2.4, 0.25, 0.22, 0.2, 0.45, -0.3, 0.8, true);
  }
  /* burning ground: low flames on scorched earth, flickering, dying down at the end */
  for (const f of G.fire97 || []) {
    if (!near18(f.x, f.z, 150)) continue; const k = Math.min(1, f.t / 0.3) * Math.min(1, (f.life - f.t) / 1.2);
    sprite(f.x, f.y + 0.4, f.z, f.R * 1.5, 1, 0.38, 0.06, 0.32 * k);
    if (FXR18() < 0.9 * k) { const a = fr18(0, TAU), r = Math.sqrt(FXR18()) * f.R; EnvironmentFX18.trail({ element: 'fire', x: f.x, y: f.y, z: f.z, range: 150, args: [f.x + Math.cos(a) * r, f.y + 0.1, f.z + Math.sin(a) * r, 0.9 * k] }); }
    if (FXR18() < 0.15 * k) part0(f.x + fr18(-1, 1), f.y + 0.6, f.z + fr18(-1, 1), fr18(-0.2, 0.2), fr18(1, 2.2), fr18(-0.2, 0.2), fr18(1.5, 2.5), 0.9, 2.6, 0.2, 0.18, 0.17, 0.35, -0.2, 0.6, true);
  }
}
/* the fires light what is round them (the four nearest the camera) */
function lights97(add) {
  if (G.p66) for (const E of G.p66) if (E.k === 'arcUlt76' && see66(E.x, E.z, 200)) { const t = E.t, B = BH97, k = t < B.boomT ? Math.min(1, t / B.grow) : Math.max(0, 1 - (t - B.boomT) / 0.8) * 3; add(E.x, bhY97(E), E.z, 22 + (t >= B.boomT ? 20 : 0), ARC66, 1.2 * k); }   /* (the black hole's light; its blast) */
  const L = G.fire97; if (L && L.length) { const S = L.filter(f => near18(f.x, f.z, 90)).sort((a, b) => hyp(a.x - cam.x, a.z - cam.z) - hyp(b.x - cam.x, b.z - cam.z)).slice(0, 4); for (const f of S) add(f.x, f.y + 1.2, f.z, 9, [1, 0.45, 0.12], 1.1 * Math.min(1, (f.life - f.t) / 1.2)); }
  for (const m of G.mons) if (m.state === 'alive' && m.kind === 'demon' && m.act && m.act.k === 'beam' && m.act.on && m.dist < 160) { add(m.act.ex, m.act.ey + 1, m.act.ez, 14, [1, 0.5, 0.15], 1.6); const o = mouth97(m); add(o.x, o.y, o.z, 10, [1, 0.6, 0.2], 1.2); }
}

/* ---------- the bodies ---------- */
const LM62 = {};
function wing62(B, arm, tips, bone, skin, root) {   /* a membrane wing along +x: an arm of bones, fingers to the tips, skin between (both faces) */
  B.tube(arm.map(p => [p[0], p[1], p[2], p[3]]), bone, { seg: 6 });
  const J = arm[arm.length - 1];
  for (const t of tips) B.tube([[J[0], J[1], J[2], J[3] * 0.8], [(J[0] + t[0]) / 2, (J[1] + t[1]) / 2 + 0.08, (J[2] + t[2]) / 2, J[3] * 0.5], [t[0], t[1], t[2], 0.01]], bone, { seg: 5 });
  const pts = [root].concat(tips.slice().reverse());
  for (let i = 0; i < tips.length; i++) { const a = [J[0], J[1], J[2]], b = tips[i], c = tips[i + 1] || root; B.tri(a, b, c, skin, 0); B.tri(a, c, b, skin, 0); }
  B.tri([0, 0, 0], [J[0], J[1], J[2]], root, skin, 0); B.tri([0, 0, 0], root, [J[0], J[1], J[2]], skin, 0);
  return pts;
}

/* ---------- the Behemoth's and the Demon King's bodies (Rodzell, 3 Dec: "smoother, more organic anatomy … genuinely) ---------- */
function loft97(B, S, col, o) {   /* S: [z, y, rx, ryTop, ryBottom, x?] along z (o.axis 'y': [y, z, rx, rzFront, rzBack] up y) */
  o = o || {}; const seg = o.seg || 18, P = [], up = o.axis === 'y';
  const ring = q => { const row = [], rx = q[2], r1 = q[3], r2 = q[4], ox = q[5] || 0;
    for (let j = 0; j <= seg; j++) { const a = j / seg * TAU, c = Math.cos(a), s = Math.sin(a), r = s > 0 ? r1 : r2;
      row.push(up ? [ox + c * rx, q[0], q[1] + s * r] : [ox + c * rx, q[1] + s * r, q[0]]); }
    row[seg] = row[0].slice(); return row; };
  const pole = (q, d) => { const p = up ? [q[5] || 0, q[0] + d, q[1]] : [q[5] || 0, q[1], q[0] + d], row = []; for (let j = 0; j <= seg; j++) row.push(p.slice()); return row; };
  if (o.cap0 !== false) P.push(pole(S[0], -(o.end0 || 0.0)));
  for (const q of S) P.push(ring(q));
  if (o.cap1 !== false) P.push(pole(S[S.length - 1], o.end1 || 0.0));
  return B.grid(P, col, { wrap: true, e: o.e });
}
const BEAST97 = { hide: [0.36, 0.3, 0.26], dark: [0.2, 0.17, 0.15], belly: [0.5, 0.42, 0.34], stone: [0.22, 0.2, 0.19], glow: [1, 0.62, 0.2], ivory: [0.92, 0.86, 0.72], horn: [0.22, 0.16, 0.12], eye: [1, 0.75, 0.25] };
function beastCol97(i, j, n) { const B = BEAST97, a = j / 18 * TAU, s = Math.sin(a); return s > 0.25 ? mixc(B.hide, B.dark, clamp((s - 0.25) * 1.6, 0, 1)) : s < -0.45 ? mixc(B.hide, B.belly, clamp(-s - 0.45, 0, 1) * 1.6) : B.hide; }
function buildBeast97() {
  const C = BEAST97, b = new MB();
  /* torso: low haunches, a great hump over the shoulders, a deep chest */
  loft97(b, [[-1.95, 1.5, 0.3, 0.3, 0.3], [-1.7, 1.56, 0.66, 0.56, 0.52], [-1.25, 1.62, 0.86, 0.66, 0.66], [-0.6, 1.7, 0.92, 0.72, 0.78], [0.05, 1.86, 1.0, 0.9, 0.86], [0.55, 2.02, 1.08, 1.02, 0.9], [0.95, 2.02, 1.06, 0.98, 0.95], [1.3, 1.9, 0.9, 0.78, 0.9], [1.55, 1.78, 0.62, 0.55, 0.62], [1.72, 1.74, 0.42, 0.42, 0.42]],
    (i, j) => beastCol97(i, j), { seg: 18, end0: 0.08, end1: 0.05 });
  /* the ridge of the spine: stone plates grown into the hide, and the crystals that break out of it */
  for (let i = 0; i < 9; i++) {
    const z = 1.15 - i * 0.36, y = 2.02 + (i < 4 ? 0.95 - Math.abs(z - 0.6) * 0.18 : 0.9 - (i - 3) * 0.1), s = 1 - Math.abs(i - 3) * 0.09;
    b.push().t(0, y - 0.12, z).ico(0.34 * s, C.stone, { sx: 1.25, sy: 0.55, sz: 1.0, jit: 0.12 }).pop();
    b.push().t(0, y, z).rx(-0.25 - i * 0.03).crystal(5, 0.12 * s, (0.55 + 0.25 * Math.sin(i * 1.7)) * s, C.glow, { e: 1 }).pop();
    if (i % 2 === 0) for (const sd of [-1, 1]) b.push().t(sd * 0.38 * s, y - 0.2, z - 0.1).rz(-sd * 0.5).rx(-0.3).crystal(4, 0.07, 0.36 * s, C.glow, { e: 1 }).pop();
  }
  /* shoulder and haunch armor plates + ember fissures splitting the stone hump */
  for (const sd of [-1, 1]) {
    b.push().t(sd * 0.72, 2.1, 0.85).sphere(0.55, C.hide, { sx: 0.8, sy: 1.0, sz: 1.1, lat: 7, lon: 12 }).pop();
    b.push().t(sd * 0.92, 2.38, 0.82).rz(-sd * 0.42).ico(0.46, C.stone, { sx: 0.9, sy: 0.4, sz: 1.25, jit: 0.14 }).pop();
    b.push().t(sd * 0.86, 1.88, -0.25).rz(-sd * 0.7).ico(0.38, [0.28, 0.4, 0.24], { sx: 0.9, sy: 0.32, sz: 1.15, jit: 0.14 }).pop();   /* mossy flank ridge */
    b.tube([[sd * 0.25, 2.75, 0.95, 0.035], [sd * 0.56, 2.55, 0.35, 0.04], [sd * 0.48, 2.28, -0.35, 0.03]], C.glow, { seg: 4, e: 1 });
    b.push().t(sd * 0.66, 1.72, -1.1).sphere(0.5, C.hide, { sx: 0.75, sy: 0.95, sz: 1.05, lat: 7, lon: 12 }).pop();
  }
  LM62.beast97 = b.build();
  /* the neck and head (its pivot at the neck: 0, 1.8, 1.6), reinforced ram boss, the jaw apart */
  const h = new MB();
  loft97(h, [[-0.3, 0.02, 0.5, 0.5, 0.45], [0.05, 0.06, 0.52, 0.5, 0.42], [0.35, 0.08, 0.5, 0.46, 0.34], [0.65, 0.02, 0.42, 0.34, 0.26], [0.92, -0.06, 0.34, 0.25, 0.2], [1.12, -0.12, 0.27, 0.18, 0.16]], (i, j) => beastCol97(i, j), { seg: 18, end1: 0.06 });
  h.push().t(0, 0.34, 0.42).ico(0.35, C.stone, { sx: 1.55, sy: 0.44, sz: 0.85, jit: 0.08 }).pop();   /* heavy brow plate */
  h.push().t(0, 0.12, 0.96).rx(0.65).crystal(4, 0.11, 0.42, C.ivory, { e: 0 }).pop();   /* armored nasal ram horn */
  for (const sd of [-1, 1]) {
    h.tube([[sd * 0.34, 0.3, 0.3, 0.17], [sd * 0.72, 0.4, 0.22, 0.15], [sd * 1.02, 0.5, 0.48, 0.12], [sd * 1.12, 0.72, 0.88, 0.08], [sd * 1.0, 0.98, 1.18, 0.045], [sd * 0.86, 1.12, 1.32, 0.01]], C.ivory, { seg: 9 });   /* the horns: out, forward, up */
    h.tube([[sd * 0.22, -0.16, 0.86, 0.1], [sd * 0.31, -0.42, 1.12, 0.08], [sd * 0.3, -0.42, 1.42, 0.05], [sd * 0.22, -0.22, 1.6, 0.01]], C.ivory, { seg: 8 });   /* the tusks */
    h.push().t(sd * 0.3, 0.16, 0.66).sphere(0.07, C.eye, { e: 1, lat: 4, lon: 6 }).pop();
    h.push().t(sd * 0.5, 0.12, 0.18).rz(sd * 0.8).ico(0.16, C.hide, { sx: 0.5, sy: 1.4, sz: 0.9 }).pop();   /* the ears */
  }
  LM62.beastHead97 = h.build();
  const j = new MB();
  loft97(j, [[0.05, 0, 0.36, 0.1, 0.16], [0.45, -0.02, 0.32, 0.09, 0.14], [0.85, -0.03, 0.25, 0.08, 0.11], [1.05, -0.03, 0.18, 0.07, 0.08]], C.dark, { seg: 12 });
  for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) j.push().t(sd * (0.24 - k * 0.03), 0.06, 0.4 + k * 0.17).crystal(3, 0.035, 0.14, C.ivory, { e: 0 }).pop();
  LM62.beastJaw97 = j.build();
  /* the legs: two pieces each (pivots at the shoulder or hip, then the elbow or knee) */
  const fu = new MB(); fu.tube([[0, 0.1, 0, 0.44], [0, -0.3, 0.04, 0.42], [0, -0.62, 0.06, 0.34], [0, -0.88, 0.06, 0.3]], C.hide, { seg: 12 }); LM62.beastFU97 = fu.build();
  const fl = new MB(); fl.tube([[0, 0.02, 0, 0.3], [0, -0.4, 0.05, 0.27], [0, -0.78, 0.1, 0.26]], C.hide, { seg: 12 });
  fl.push().t(0, -0.1, 0.24).ico(0.24, C.stone, { sx: 1.1, sy: 0.9, sz: 0.55, jit: 0.12 }).pop();   /* stone knee guard */
  fl.push().t(0, -0.84, 0.16).sphere(0.32, C.dark, { sx: 1.05, sy: 0.55, sz: 1.15, lat: 6, lon: 12 }).pop();
  for (let k = 0; k < 3; k++) fl.push().t((k - 1) * 0.15, -0.9, 0.42).rx(1.35).crystal(4, 0.06, 0.26, C.ivory, { e: 0 }).pop();
  LM62.beastFL97 = fl.build();
  const hu = new MB(); hu.tube([[0, 0.1, 0.02, 0.46], [0, -0.25, 0.14, 0.4], [0, -0.55, 0.26, 0.3]], C.hide, { seg: 12 }); LM62.beastHU97 = hu.build();
  const hl = new MB(); hl.tube([[0, 0.02, 0, 0.28], [0, -0.4, -0.26, 0.2], [0, -0.62, -0.18, 0.18], [0, -0.88, -0.04, 0.17]], C.hide, { seg: 12 });
  hl.push().t(0, -0.93, 0.04).sphere(0.24, C.dark, { sx: 1.0, sy: 0.55, sz: 1.2, lat: 5, lon: 10 }).pop();
  LM62.beastHL97 = hl.build();
  /* the tail: a chain of segments, a club of stone at its end */
  const tl = new MB(); tl.sphere(0.24, C.hide, { sz: 1.6, lat: 5, lon: 10 }); LM62.beastTail97 = tl.build();
  const tc = new MB(); tc.ico(0.34, C.stone, { jit: 0.15, sz: 1.3 }); for (let k = 0; k < 5; k++) { const a = k / 5 * TAU; tc.push().rz(a).rx(0.25).t(0, 0.26, 0.1).crystal(4, 0.06, 0.28, C.glow, { e: 1 }).pop(); } LM62.beastClub97 = tc.build();
}
/* the Behemoth's pose: a walk (diagonal pairs), a gallop when it charges, its moves — read from m.act */
function drawBeast97(m, u) {
  const a = m.anim, A = m.act, sp = hyp(m.kv.x, m.kv.z), mv = clamp(sp / 4, 0, 1), run = A && A.k === 'charge' && A.t >= A.wind && !A.ex;
  const stag = m.stag97 > G.time, rc = m.flinch97 || 0;
  const w = (A ? A.t / A.wind : 0), pre = A && A.t < A.wind ? clamp(w, 0, 1) : 0, post = A && A.t >= A.wind ? clamp((A.t - A.wind) / 0.5, 0, 1) : 0;
  let ph = a * (run ? 9 : 3.4), pitch = 0, head = 0, jaw = 0.08 + 0.04 * Math.sin(a * 1.3), headY = Math.sin(a * 0.7) * 0.06, frontUp = 0, crouch = stag ? 0.42 : 0, legSpread = stag ? 0.16 : 0, tailSwing = 0;
  if (A && !stag) {
    if (A.k === 'stomp') { if (!A.done) { pitch = -0.5 * pre * pre; frontUp = 1.2 * pre; head = -0.25 * pre; jaw = 0.1 + 0.3 * pre; } else { const k = Math.max(0, 1 - post); pitch = 0.1 * k; head = 0.35 * k; crouch = 0.25 * k; } }
    else if (A.k === 'roar') { const k = A.done ? Math.max(0, 1 - (A.t - A.wind) / 0.8) : pre; head = -0.55 * k; jaw = 0.1 + 0.75 * k; pitch = -0.12 * k; legSpread = 0.15 * k; }
    else if (A.k === 'charge') { if (!run) { crouch = 0.25 * pre; head = 0.45 * pre; } else { head = 0.4; pitch = 0.08 * Math.sin(ph * 2); } }
    else if (A.k === 'leap') { if (A.t < A.wind) { crouch = 0.45 * pre; head = 0.3 * pre; } else if (!A.landed) { const u2 = clamp((A.t - A.wind) / A.fly, 0, 1); pitch = -0.35 + 0.6 * u2; frontUp = 0.7 * (1 - u2); head = -0.2; jaw = 0.4; } else { const k = Math.max(0, 1 - (A.t - A.wind - A.fly) / 0.8); crouch = 0.5 * k; head = 0.4 * k; } }
    else if (A.k === 'rock') { if (!A.done) { pitch = -0.2 * pre; head = 0.6 * pre - 0.4 * pre * pre; frontUp = 0.4 * pre; } else { head = -0.3 * Math.max(0, 1 - post); } }
    else if (A.k === 'tail') { tailSwing = !A.done ? -1.1 * pre : Math.sin(Math.min(1, post) * Math.PI) * 1.9 - 0.3 * (1 - post); crouch = 0.2 * pre; }
  }
  if (stag) { head = 0.48 + Math.sin(a * 6) * 0.06; jaw = 0.32; }
  if (m.rage62 && !m.ghost62) { const p = 0.15 + 0.12 * Math.sin(G.time * 7); gl.uniform3f(u.uEmit, p * 1.2, p * 0.5, p * 0.12); }
  if (mv > 0.25 && !m.fly97 && !m.ghost62 && m.dist < 90 && Math.sin(ph) * (m.bStp97 || 0) < 0) {
    look83(() => part(m.pos.x + fr18(-2.2, 2.2), m.pos.y + 0.3, m.pos.z + fr18(-2.2, 2.2), fr18(-2, 2), fr18(0.6, 2), fr18(-2, 2), 0.7, 1.0, 2.4, 0.58, 0.5, 0.42, 0.45, -0.3, 1.0, true));
    if (run) G.shake = Math.max(G.shake, clamp(1 - m.dist / 55, 0, 1) * 0.22);
  }
  m.bStp97 = Math.sin(ph);
  let trY = 0; if (m.target && m.target.state === 'alive' && !stag) trY = clamp(angWrap(Math.atan2(m.target.pos.x - m.pos.x, m.target.pos.z - m.pos.z) - m.yaw), -0.55, 0.55);
  monBase(m);
  const br = Math.sin(a * 1.45), bob = (run ? Math.abs(Math.sin(ph)) * 0.12 : mv * Math.abs(Math.sin(ph)) * 0.05) + br * 0.025;
  /* the body turns about its hips (a rear, a stomp, a leap, recoil, breathing) */
  TM.set(MTM); M4.translate(TM, 0, bob - crouch, 0); M4.translate(TM, 0, 1.6, -1.1); M4.rotX(TM, pitch - rc * 0.12); M4.rotZ(TM, Math.sin(ph) * 0.03 * mv + rc * 0.06); M4.scale(TM, 1 + br * 0.015, 1 + br * 0.018, 1); M4.translate(TM, 0, -1.6, 1.1);
  const body = _bb97; body.set(TM); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.beast97);
  /* legs: front from the body (they rise with a rear), hind from the ground frame */
  const legs = [[0.78, 1.98, 0.85, 0, 1], [-0.78, 1.98, 0.85, Math.PI, 1], [0.7, 1.6, -1.1, Math.PI, 0], [-0.7, 1.6, -1.1, 0, 0]];
  for (const [x, y, z, p, fr] of legs) {
    const s = Math.sin(ph + p) * (run ? 0.75 : 0.38) * (run ? 1 : mv), lifting = Math.max(0, -Math.cos(ph + p)) * (run ? 0.9 : 0.55) * (run ? 1 : mv);
    TM.set(fr ? body : MTM); M4.translate(TM, x + Math.sign(x) * legSpread, fr ? y : y + bob * 0.5 - crouch * 0.6, z);
    if (fr) { M4.rotX(TM, s - frontUp - crouch * 0.4); M4.rotZ(TM, Math.sign(x) * legSpread); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.beastFU97); M4.translate(TM, 0, -0.88, 0.06); M4.rotX(TM, -lifting * 0.8 + frontUp * 0.5 + crouch * 0.9); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.beastFL97); }
    else { M4.rotX(TM, s * 0.9 + crouch * 0.7 - pitch * 0.6); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.beastHU97); M4.translate(TM, 0, -0.55, 0.26); M4.rotX(TM, lifting * 0.7 - crouch * 1.1); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.beastHL97); }
  }
  /* the head on its neck, tracking its target, the jaw under it */
  TM.set(body); M4.translate(TM, 0, 1.8 + headY, 1.62); M4.rotY(TM, trY + Math.sin(a * 0.45) * 0.08 * (1 - mv)); M4.rotX(TM, head + (mv ? Math.sin(ph * 2) * 0.05 : 0) - rc * 0.14); const hb = _hb97; hb.set(TM);
  gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.beastHead97);
  TM.set(hb); M4.translate(TM, 0, -0.18, 0.05); M4.rotX(TM, jaw); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.beastJaw97);
  /* the tail swings behind (and whips wide on tailSweep) */
  TM.set(body); M4.translate(TM, 0, 1.55, -1.95); M4.rotY(TM, Math.PI + tailSwing); M4.rotX(TM, 0.35 - Math.abs(tailSwing) * 0.12); const tb = _tb97; tb.set(TM);
  drawChain62(u, tb, LM62.beastTail97, 6, 0.34, i => [Math.sin(a * 1.4 - i * 0.6) * 0.14 * (1 + mv) + tailSwing * 0.14, 0.12, 1 - i * 0.06], E => { TM.set(E); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.beastClub97); });
}
const _bb97 = M4.create(), _hb97 = M4.create(), _tb97 = M4.create();

const DEMON97 = { skin: [0.2, 0.05, 0.05], dark: [0.09, 0.05, 0.05], seam: [1, 0.42, 0.08], horn: [0.18, 0.13, 0.11], bone: [0.86, 0.78, 0.64], wing: [0.24, 0.04, 0.04], hide: [0.3, 0.24, 0.16], eye: [1, 0.85, 0.2] };
function demonCol97(i, j) { const D = DEMON97, a = j / 18 * TAU; return mixc(D.skin, D.dark, clamp(-Math.sin(a) * 0.7, 0, 0.6)); }
function buildDemon97() {
  const D = DEMON97, t = new MB();
  /* the torso, up y: hips, a narrow waist, a deep chest, wide shoulders — leaning forward a little (its hunch: in the pose) */
  loft97(t, [[1.85, 0, 0.5, 0.38, 0.4], [2.15, 0.02, 0.46, 0.34, 0.34], [2.5, 0.04, 0.55, 0.4, 0.36], [2.95, 0.08, 0.82, 0.58, 0.5], [3.35, 0.08, 1.0, 0.66, 0.55], [3.7, 0.02, 1.12, 0.6, 0.56], [3.95, -0.02, 0.98, 0.5, 0.5], [4.15, 0.0, 0.5, 0.4, 0.42]], (i, j) => demonCol97(i, j), { axis: 'y', seg: 18, end0: -0.08, end1: 0.06 });
  for (const sd of [-1, 1]) {
    t.push().t(sd * 0.42, 3.32, 0.42).sphere(0.42, D.skin, { sx: 1.0, sy: 0.75, sz: 0.55, lat: 7, lon: 12 }).pop();   /* the chest */
    t.push().t(sd * 1.04, 3.84, -0.02).ico(0.56, D.dark, { sx: 1.1, sy: 0.65, sz: 1.05, jit: 0.12 }).pop();   /* forged obsidian shoulder pauldron */
    t.push().t(sd * 1.04, 4.02, 0.36).crystal(4, 0.06, 0.32, D.seam, { e: 0.95 }).pop();   /* molten pauldron crest */
    for (let k = 0; k < 3; k++) t.push().t(sd * (0.95 + 0.18 * k), 4.18 - 0.05 * k, -0.2 + 0.12 * k).rz(-sd * (0.4 + 0.25 * k)).crystal(5, 0.1, 0.76 - 0.13 * k, D.horn, { e: 0 }).pop();   /* spikes on the shoulders */
    t.tube([[sd * 0.18, 2.6, 0.46, 0.028], [sd * 0.42, 3.05, 0.62, 0.032], [sd * 0.7, 3.5, 0.52, 0.022]], D.seam, { seg: 5, e: 1 });   /* seams of fire */
  }
  t.push().t(0, 3.32, 0.64).crystal(6, 0.18, 0.38, D.seam, { e: 1 }).pop();   /* burning chest furnace core */
  for (let k = 0; k < 3; k++) t.push().t(0, 2.45 + k * 0.22, 0.38 - k * 0.01).sphere(0.17, D.skin, { sx: 1.6, sy: 0.55, sz: 0.6, lat: 4, lon: 10 }).pop();   /* the belly's ridges */
  for (let k = 0; k < 6; k++) t.push().t(0, 2.5 + k * 0.32, -0.5 + Math.sin(k) * 0.02).rx(-0.7).crystal(4, 0.09, 0.42, D.horn, { e: 0 }).pop();   /* the spine */
  /* a loincloth of dark leather strips, a belt with a skull */
  t.push().t(0, 1.9, 0).lathe([[0.56, 0], [0.58, 0.2], [0, 0.21]], D.hide, { seg: 16, sz: () => 0.78 }).pop();
  for (let k = 0; k < 7; k++) { const an = (k - 3) * 0.42; t.tube([[Math.sin(an) * 0.55, 1.95, Math.cos(an) * 0.42, 0.13], [Math.sin(an) * 0.62, 1.4, Math.cos(an) * 0.5, 0.11], [Math.sin(an) * 0.6, 0.95, Math.cos(an) * 0.48, 0.05]], D.hide, { seg: 5 }); }
  t.push().t(0, 2.0, 0.55).sphere(0.15, D.bone, { sx: 0.9, sy: 1.05, sz: 0.8, lat: 5, lon: 8 }).pop();
  LM62.demon97 = t.build();
  /* the head (pivot at the neck, 0, 4.15, 0.05) */
  const h = new MB();
  h.tube([[0, -0.15, -0.05, 0.38], [0, 0.1, 0.05, 0.34]], D.skin, { seg: 12 });
  loft97(h, [[-0.15, 0.38, 0.38, 0.4, 0.3], [0.1, 0.42, 0.4, 0.42, 0.32], [0.35, 0.36, 0.34, 0.3, 0.3], [0.58, 0.26, 0.26, 0.2, 0.22], [0.72, 0.2, 0.2, 0.14, 0.16]], (i, j) => demonCol97(i, j), { seg: 16, end1: 0.04 });
  h.push().t(0, 0.6, 0.3).ico(0.24, D.dark, { sx: 1.7, sy: 0.45, sz: 0.7, jit: 0.06 }).pop();   /* the brow */
  for (const sd of [-1, 1]) {
    h.tube([[sd * 0.3, 0.62, 0.05, 0.16], [sd * 0.62, 0.86, -0.3, 0.14], [sd * 0.9, 0.68, -0.72, 0.12], [sd * 1.0, 0.28, -0.6, 0.1], [sd * 0.98, 0.12, -0.18, 0.08], [sd * 1.08, 0.3, 0.22, 0.05], [sd * 1.22, 0.55, 0.42, 0.01]], D.horn, { seg: 9 });   /* the curl */
    h.tube([[sd * 0.16, 0.74, 0.12, 0.08], [sd * 0.3, 1.25, -0.02, 0.06], [sd * 0.34, 1.75, -0.22, 0.03], [sd * 0.3, 2.05, -0.36, 0.005]], D.horn, { seg: 7 });   /* the tall horns */
    h.push().t(sd * 0.17, 0.48, 0.52).sphere(0.07, D.eye, { e: 1, lat: 4, lon: 6 }).pop();
    for (let k = 0; k < 4; k++) h.push().t(sd * (0.1 + k * 0.05), 0.12, 0.62 - k * 0.12).rx(Math.PI).crystal(3, 0.03, 0.16, D.bone, { e: 0 }).pop();   /* upper fangs */
  }
  for (let k = 0; k < 5; k++) { const a2 = (k - 2) * 0.3; h.push().t(Math.sin(a2) * 0.3, 0.78, -0.05 + Math.cos(a2) * 0.05).rz(-a2 * 0.6).rx(-0.2).crystal(4, 0.05, 0.32 - Math.abs(k - 2) * 0.05, D.seam, { e: 1 }).pop(); }   /* a crown of fire */
  { const halo = []; for (let i = 0; i <= 16; i++) { const an = i / 16 * TAU; halo.push([Math.cos(an) * 0.62, 0.95 + Math.sin(an) * 0.62, -0.28, 0.026]); } h.tube(halo, D.seam, { seg: 4, e: 1 }); }   /* floating fiery crown halo */
  LM62.demonHead97 = h.build();
  const j = new MB(); loft97(j, [[0.0, 0, 0.3, 0.08, 0.14], [0.35, -0.02, 0.24, 0.07, 0.12], [0.62, -0.02, 0.17, 0.06, 0.08]], D.dark, { seg: 12 });
  for (const sd of [-1, 1]) for (let k = 0; k < 3; k++) j.push().t(sd * (0.15 - k * 0.03), 0.04, 0.32 + k * 0.12).crystal(3, 0.03, 0.15, D.bone, { e: 0 }).pop();
  j.push().t(0, 0.02, 0.2).sphere(0.12, D.seam, { e: 1, sx: 1.4, sy: 0.4, lat: 3, lon: 8 }).pop();   /* the fire in its throat */
  LM62.demonJaw97 = j.build();
  /* arms: upper (pivot at the shoulder), forearm and clawed hand (pivot at the elbow) */
  const ua = new MB(); ua.tube([[0, 0.05, 0, 0.36], [0, -0.45, 0.04, 0.34], [0, -0.9, 0.02, 0.27]], D.skin, { seg: 12 }); LM62.demonUA97 = ua.build();
  const fa = new MB(); fa.tube([[0, 0.02, 0, 0.27], [0, -0.45, 0.04, 0.29], [0, -0.92, 0.04, 0.2]], D.skin, { seg: 12 });
  for (let k = 0; k < 3; k++) fa.push().t(0.12, -0.2 - k * 0.25, -0.18).rz(-0.6).rx(-1.0).crystal(4, 0.05, 0.3, D.horn, { e: 0 }).pop();
  fa.push().t(0, -1.05, 0.05).sphere(0.22, D.skin, { sx: 1.1, sy: 0.75, sz: 0.85, lat: 5, lon: 10 }).pop();
  for (let k = 0; k < 4; k++) { const x = (k - 1.5) * 0.11; fa.tube([[x, -1.12, 0.12, 0.06], [x * 1.2, -1.38, 0.24, 0.05], [x * 1.3, -1.58, 0.2, 0.03], [x * 1.3, -1.72, 0.08, 0.004]], k === 0 || k === 3 ? D.dark : D.skin, { seg: 6 }); }
  LM62.demonFA97 = fa.build();
  /* goat legs: thigh (pivot at the hip), shin (at the knee), a long foot on a cloven hoof (at the hock) */
  const th = new MB(); th.tube([[0, 0.05, 0, 0.42], [0, -0.38, 0.2, 0.36], [0, -0.75, 0.34, 0.27]], D.skin, { seg: 12 }); LM62.demonTh97 = th.build();
  const sh = new MB(); sh.tube([[0, 0.02, 0, 0.26], [0, -0.32, -0.18, 0.2], [0, -0.62, -0.34, 0.16]], D.skin, { seg: 10 }); LM62.demonSh97 = sh.build();
  const ft = new MB(); ft.tube([[0, 0.02, 0, 0.15], [0, -0.32, 0.06, 0.12], [0, -0.56, 0.1, 0.11]], D.dark, { seg: 9 });
  for (const sd of [-1, 1]) ft.push().t(sd * 0.07, -0.6, 0.18).sphere(0.11, D.horn, { sx: 0.8, sy: 0.6, sz: 1.4, lat: 4, lon: 8 }).pop();
  LM62.demonFt97 = ft.build();
  /* wings: an arm of bone, four fingers, membrane between (both faces) — wider than before */
  const dw = new MB(); wing62(dw, [[0, 0, 0, 0.15], [1.4, 1.1, -0.35, 0.12], [2.7, 1.9, -0.6, 0.09]], [[4.8, 1.6, -1.0], [4.6, 0.2, -0.95], [3.9, -1.0, -0.8], [2.9, -1.75, -0.55], [1.6, -1.9, -0.3]], D.dark, D.wing, [0.3, -1.3, -0.1]); LM62.demonWing97 = dw.build();
  const dt = new MB(); dt.sphere(0.2, D.skin, { sz: 1.7, lat: 5, lon: 9 }); LM62.demonTail97 = dt.build();
  const dsp = new MB(); dsp.push().rx(-Math.PI / 2).crystal(4, 0.28, 0.85, D.seam, { e: 1 }).pop(); for (const sd of [-1, 1]) dsp.push().t(sd * 0.28, 0, -0.18).ry(sd * 0.7).rx(-Math.PI / 2).crystal(3, 0.11, 0.48, D.horn, { e: 0.2 }).pop(); LM62.demonTip97 = dsp.build();
}
function drawDemon97(m, u) {
  const a = m.anim, A = m.act, mv = clamp(hyp(m.kv.x, m.kv.z) / 3, 0, 1), fly = !!m.fly97, stag = m.stag97 > G.time, rc = m.flinch97 || 0;
  const pre = A && A.t < (A.wind || 0) ? clamp(A.t / A.wind, 0, 1) : A ? 1 : 0, aft = A && A.t >= A.wind ? A.t - A.wind : 0;
  let lean = stag ? 0.52 : 0.18, armL = stag ? 0.35 : 0, armR = stag ? 0.35 : 0, elbow = 0.35, head = stag ? 0.45 : 0, jaw = 0.06 + 0.03 * Math.sin(a * 1.7), wingOpen = 0.12 + 0.06 * Math.sin(a * 1.1), flap = 0, crouch = stag ? 0.62 : 0, legs = 1;
  if (A && !stag) {
    if (A.k === 'slam') { if (!A.done) { armL = armR = -2.6 * pre; elbow = 0.2; lean = 0.18 - 0.3 * pre; head = -0.2 * pre; jaw = 0.3 * pre; wingOpen = 0.3 + 0.4 * pre; } else { const k = Math.max(0, 1 - aft / 0.6); armL = armR = 0.5 * k; lean = 0.18 + 0.5 * k; crouch = 0.4 * k; head = 0.3 * k; } }
    else if (A.k === 'roar') { const k = A.done ? Math.max(0, 1 - aft / 0.9) : pre; wingOpen = 0.12 + 1.0 * k; head = -0.6 * k; jaw = 0.06 + 0.7 * k; lean = 0.18 - 0.35 * k; armL = armR = -0.5 * k; elbow = 0.6; }
    else if (A.k === 'beam') { const on = A.t >= A.wind; head = on ? 0.25 : 0.4 * pre; jaw = on ? 0.6 + 0.05 * Math.sin(a * 30) : 0.35 * pre; lean = on ? 0.1 : 0.3 * pre; wingOpen = 0.6; armL = armR = -0.3; }
    else if (A.k === 'rain' || A.k === 'imps') { const k = A.done ? Math.max(0, 1 - aft / 0.5) : pre; armL = -2.9 * k; armR = A.k === 'rain' ? -2.9 * k : -0.4 * k; elbow = 0.15; head = -0.5 * k; wingOpen = 0.12 + 0.6 * k; jaw = 0.3 * k; }
    else if (A.k === 'ball') { const i = A.shot | 0, f = (A.t - A.wind - (i - 1) * 0.18) / 0.18; armR = i % 2 ? -1.8 + 1.8 * clamp(f, 0, 1) : armR; armL = i % 2 ? armL : -1.8 + 1.8 * clamp(f, 0, 1); if (A.t < A.wind) armR = -1.8 * pre; jaw = 0.25; }
    else if (A.k === 'burst') { armL = armR = -1.2 * pre + (A.done ? 0.9 : 0); lean = 0.18 + 0.3 * pre; crouch = 0.25 * pre; }
    else if (A.k === 'dive') {
      if (A.phase === 'wind') { crouch = 0.5 * pre; wingOpen = 0.12 + 0.9 * pre; }
      else if (A.phase === 'up' || A.phase === 'hover') { wingOpen = 1; flap = Math.sin(a * 9) * 0.6; legs = 0.4; lean = 0.05; armL = armR = -0.4; }
      else if (A.phase === 'dive') { wingOpen = 0.25; lean = 0.9; armL = armR = -1.3; legs = 0.5; head = 0.3; jaw = 0.5; }
      else { const k = Math.max(0, 1 - (A.t - A.t0) / 0.7); crouch = 0.55 * k; wingOpen = 0.12 + 0.7 * k; lean = 0.18 + 0.4 * k; }
    }
  }
  if (fly && !(A && A.k === 'dive')) { wingOpen = 1; flap = Math.sin(a * 9) * 0.6; }
  if (m.rage62 && !m.ghost62) { const p = 0.18 + 0.14 * Math.sin(G.time * 8); gl.uniform3f(u.uEmit, p * 1.35, p * 0.38, p * 0.08); }
  if (fly && !m.ghost62 && m.dist < 110 && FXR18() < 0.25 && Math.sin(a * 9) < -0.5) look83(() => part(m.pos.x + fr18(-3, 3), m.groundY + 0.35, m.pos.z + fr18(-3, 3), fr18(-3, 3), fr18(0.5, 2.2), fr18(-3, 3), 0.6, 0.9, 2.2, 0.48, 0.3, 0.22, 0.45, -0.3, 1.1, true));
  let trY = 0; if (m.target && m.target.state === 'alive' && !stag) trY = clamp(angWrap(Math.atan2(m.target.pos.x - m.pos.x, m.target.pos.z - m.pos.z) - m.yaw), -0.55, 0.55);
  monBase(m);
  const w = Math.sin(a * 4) * mv, br = Math.sin(a * 1.5), bob = mv ? Math.abs(w) * 0.1 : br * 0.03;
  /* the body: hunched forward over its hips (lean), breathing, recoiling */
  TM.set(MTM); M4.translate(TM, 0, bob - crouch, 0); M4.translate(TM, 0, 2.0, 0); M4.rotX(TM, lean - rc * 0.18); M4.rotZ(TM, w * 0.04 + rc * 0.07); M4.scale(TM, 1 + br * 0.015, 1 + br * 0.02, 1); M4.translate(TM, 0, -2.0, 0); const body = _db97; body.set(TM);
  gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demon97);
  /* goat legs: the thigh forward, the shin back, the long foot down — a stride when it walks */
  for (const s of [-1, 1]) {
    const st = s * w * 0.55 * legs, lift = Math.max(0, -s * Math.cos(a * 4)) * mv;
    TM.set(MTM); M4.translate(TM, s * 0.42, 1.98 + bob - crouch, 0); M4.rotX(TM, -st - crouch * 0.8 - (1 - legs) * 0.6); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demonTh97);
    M4.translate(TM, 0, -0.75, 0.34); M4.rotX(TM, 0.25 + lift * 0.6 + crouch * 1.4 + (1 - legs) * 0.9); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demonSh97);
    M4.translate(TM, 0, -0.62, -0.34); M4.rotX(TM, -0.3 + st * 0.6 - crouch * 0.7 - lift * 0.5); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demonFt97);
  }
  /* arms */
  for (const s of [-1, 1]) {
    const up = s < 0 ? armL : armR, sw = -s * w * 0.4;
    TM.set(body); M4.translate(TM, s * 1.22, 3.86, -0.02); M4.rotX(TM, sw + up + br * 0.03); M4.rotZ(TM, -s * (0.16 + (up < -1 ? 0.25 : 0))); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demonUA97);
    M4.translate(TM, 0, -0.9, 0.02); M4.rotX(TM, -elbow); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demonFA97);
  }
  /* the head and its jaw, tracking its target */
  TM.set(body); M4.translate(TM, 0, 4.12, 0.1); M4.rotY(TM, trY + Math.sin(a * 0.5) * 0.09 * (1 - mv)); M4.rotX(TM, head + 0.12 + br * 0.03 - rc * 0.16); const hb = _dh97; hb.set(TM);
  gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demonHead97);
  TM.set(hb); M4.translate(TM, 0, 0.18, 0.12); M4.rotX(TM, jaw); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demonJaw97);
  /* the wings: folded behind it, spread for a roar, beating in the air */
  for (const s of [-1, 1]) {
    const op = wingOpen + flap;
    TM.set(body); M4.translate(TM, s * 0.42, 3.78, -0.5); M4.rotY(TM, s > 0 ? 0.55 - 0.45 * op : Math.PI - 0.55 + 0.45 * op); M4.rotZ(TM, s > 0 ? -0.35 + 0.65 * op : 0.35 - 0.65 * op); M4.rotX(TM, 0.25 * (1 - op)); if (s < 0) M4.scale(TM, 1, 1, -1);
    gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demonWing97);
  }
  TM.set(body); M4.translate(TM, 0, 2.0, -0.45); M4.rotX(TM, 0.65); const tb = _dt97; tb.set(TM);
  drawChain62(u, tb, LM62.demonTail97, 8, -0.52, i => [Math.sin(a * 2 - i * 0.6) * 0.16, -0.06, 1 - i * 0.07], E => { TM.set(E); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.demonTip97); });
}
const _db97 = M4.create(), _dh97 = M4.create(), _dt97 = M4.create();
function buildLM62() {
  if (LM62.ok) return; LM62.ok = true;
  const back = setMat89(6201, [[[0.34, 0.06, 0.06], MAT89.lava], [[0.11, 0.08, 0.08], MAT89.lava], [[0.2, 0.13, 0.12], MAT89.lava], [[0.86, 0.78, 0.64], MAT89.bone], [[0.22, 0.16, 0.12], MAT89.bone], [[0.28, 0.04, 0.04], MAT89.membrane], [[0.3, 0.24, 0.16], MAT89.leather],
      [[0.48, 0.1, 0.07], MAT89.scale], [[0.86, 0.6, 0.25], MAT89.scale], [[0.9, 0.84, 0.7], MAT89.bone], [[0.36, 0.07, 0.05], MAT89.membrane], [[0.3, 0.06, 0.05], MAT89.scale],
      [[0.36, 0.3, 0.26], MAT89.fur], [[0.22, 0.2, 0.19], MAT89.stone], [[0.92, 0.86, 0.72], MAT89.bone],
      [DEMON97.skin, MAT89.scale], [DEMON97.dark, MAT89.scale], [DEMON97.horn, MAT89.bone], [DEMON97.wing, MAT89.membrane], [BEAST97.dark, MAT89.fur], [BEAST97.belly, MAT89.fur]], MAT89.scale, MAT89.glow);   /* (its colours, and the new bodies' → materials; its own dice: setMat89, 1940) */
  try {
    buildDemon97();   /* the Demon King's new body (above) */
    /* ---------- the Elder Dragon (sculpted organic anatomy, lofted skull & torso, articulated wings & legs) ---------- */
    const sc = [0.46, 0.09, 0.06], scD = [0.24, 0.05, 0.04], be = [0.88, 0.62, 0.24], ho = [0.92, 0.85, 0.7], mem = [0.34, 0.06, 0.05], eye = [1, 0.88, 0.22], fireT = [1, 0.45, 0.1];
    const r = new MB();
    loft97(r, [[-2.6, 0.08, 0.36, 0.32, 0.3], [-1.9, 0.14, 0.9, 0.72, 0.66], [-1.0, 0.12, 1.08, 0.86, 0.78], [0.0, 0.18, 1.26, 0.98, 0.86], [0.95, 0.28, 1.32, 1.02, 0.96], [1.75, 0.34, 1.02, 0.82, 0.82], [2.35, 0.38, 0.68, 0.58, 0.55]],
      (i, j) => { const a = j / 18 * TAU, s = Math.sin(a); return s < -0.35 ? be : s > 0.3 ? mixc(sc, scD, clamp((s - 0.3) * 1.4, 0, 1)) : sc; }, { seg: 18, end0: 0.1, end1: 0.08 });
    for (let i = 0; i < 9; i++) { const z = 2.0 - i * 0.52; r.push().t(0, 1.15 - Math.abs(i - 3) * 0.05, z).rx(-0.48).crystal(4, 0.12, 0.72 - Math.abs(i - 3) * 0.06, ho, { e: 0 }).pop(); }
    for (let i = 0; i < 7; i++) r.push().t(0, -0.78 + Math.abs(i - 3) * 0.04, 1.5 - i * 0.52).sphere(0.45, be, { sx: 1.45, sy: 0.22, sz: 0.42, lat: 4, lon: 8 }).pop();   /* belly scutes */
    for (const s of [-1, 1]) {
      r.push().t(s * 0.92, 0.56, 0.82).sphere(0.54, sc, { sx: 0.82, sy: 0.88, sz: 1.15, lat: 6, lon: 10 }).pop();   /* wing shoulder muscle */
      r.push().t(s * 0.88, -0.05, -1.4).sphere(0.46, sc, { sx: 0.78, sy: 0.95, sz: 1.1, lat: 6, lon: 10 }).pop();   /* haunch */
      r.tube([[s * 0.28, 0.35, 1.65, 0.03], [s * 0.55, 0.42, 0.95, 0.035], [s * 0.48, 0.28, 0.15, 0.025]], fireT, { seg: 4, e: 0.9 });   /* ember ribs */
    }
    LM62.dragon = r.build();
    const dl = new MB(); dl.tube([[0, 0.1, 0, 0.34], [0, -0.58, 0.22, 0.26], [0, -1.12, -0.05, 0.2]], sc, { seg: 9 });
    dl.push().t(0, -1.2, 0.16).sphere(0.24, scD, { sx: 1.05, sy: 0.52, sz: 1.25, lat: 4, lon: 8 }).pop();
    for (let k = 0; k < 3; k++) dl.push().t((k - 1) * 0.12, -1.24, 0.42).rx(1.65).crystal(4, 0.055, 0.34, ho, { e: 0 }).pop();
    LM62.dragonLeg = dl.build();
    const rn = new MB(); loft97(rn, [[-0.25, 0, 0.56, 0.54, 0.48], [0.42, 0, 0.5, 0.48, 0.42]], (i, j) => Math.sin(j / 14 * TAU) < -0.35 ? be : sc, { seg: 14, cap0: false, cap1: false }); rn.push().t(0, 0.48, 0.08).rx(-0.55).crystal(4, 0.08, 0.42, ho, { e: 0 }).pop(); LM62.dragonNeck = rn.build();
    const rh = new MB();
    loft97(rh, [[-0.25, 0.04, 0.58, 0.5, 0.36], [0.22, 0.12, 0.62, 0.52, 0.32], [0.7, 0.08, 0.48, 0.4, 0.25], [1.28, -0.04, 0.35, 0.24, 0.16], [1.72, -0.08, 0.26, 0.17, 0.12], [1.98, -0.1, 0.15, 0.1, 0.08]], (i, j) => Math.sin(j / 16 * TAU) > 0.3 ? scD : sc, { seg: 16, end1: 0.04 });
    rh.push().t(0, 0.36, 0.85).ico(0.26, scD, { sx: 1.5, sy: 0.45, sz: 1.1, jit: 0.06 }).pop();   /* heavy brow crest */
    for (const s of [-1, 1]) {
      rh.tube([[s * 0.28, 0.38, 0.42, 0.18], [s * 0.56, 0.72, -0.26, 0.14], [s * 0.68, 1.02, -1.05, 0.08], [s * 0.54, 1.15, -1.58, 0.015]], ho, { seg: 7 });   /* bolder crown horns */
      rh.push().t(s * 0.14, 0.05, 1.72).ico(0.08, scD, { sx: 0.8, sy: 0.8, sz: 1.4 }).pop();   /* nostril ridges */
      rh.push().t(s * 0.36, 0.2, 0.88).rz(s * 0.2).sphere(0.075, eye, { e: 1, sx: 0.7, sy: 0.55, sz: 1.35, lat: 4, lon: 6 }).pop();   /* slit eye */
      for (let k = 0; k < 5; k++) rh.push().t(s * (0.24 - k * 0.02), -0.14, 1.05 + k * 0.18).rx(Math.PI).crystal(3, 0.036, k === 0 ? 0.22 : 0.15, ho, { e: 0 }).pop();
      for (let k = 0; k < 3; k++) rh.push().t(s * (0.48 + k * 0.05), 0.14 - k * 0.12, 0.12 - k * 0.16).rz(-s * 1.15).crystal(3, 0.055, 0.44, ho, { e: 0 }).pop();
    }
    LM62.dragonHead = rh.build();
    const rj = new MB();
    loft97(rj, [[0.0, 0, 0.36, 0.09, 0.15], [0.65, -0.02, 0.3, 0.08, 0.13], [1.35, -0.04, 0.21, 0.07, 0.09], [1.66, -0.04, 0.11, 0.05, 0.06]], scD, { seg: 12 });
    rj.push().t(0, -0.07, 0.56).sphere(0.14, fireT, { e: 1, sx: 0.78, sy: 0.15, sz: 1.75, lat: 4, lon: 8 }).pop();   /* glowing molten throat tucked cleanly inside jaw */
    for (const s of [-1, 1]) for (let k = 0; k < 4; k++) rj.push().t(s * (0.21 - k * 0.024), 0.07, 0.42 + k * 0.25).crystal(3, 0.034, 0.16, ho, { e: 0 }).pop();
    LM62.dragonJaw = rj.build();
    const rwi = new MB(); wing62(rwi, [[0, 0, 0, 0.22], [1.7, 0.85, 0.22, 0.17], [3.2, 1.55, -0.2, 0.13]], [[3.0, -1.2, -1.7], [1.2, -0.95, -1.5]], scD, mem, [0.2, -0.35, -1.85]);
    rwi.push().t(3.2, 1.62, -0.12).rx(0.45).crystal(4, 0.12, 0.68, ho, { e: 0 }).pop();   /* wing-elbow talon claw */
    rwi.tube([[0.15, 0.1, 0.05, 0.035], [1.7, 0.82, 0.16, 0.032], [3.1, 1.5, -0.18, 0.024]], fireT, { seg: 4, e: 0.9 });   /* ember wing seam */
    LM62.dragonWingIn = rwi.build();
    const rwo = new MB(); wing62(rwo, [[0, 0, 0, 0.14], [2.4, 0.45, -0.45, 0.1], [4.4, 0.25, -1.15, 0.07]], [[4.8, -0.45, -1.8], [3.5, -1.85, -2.0], [1.7, -2.35, -1.8], [-0.1, -2.1, -1.45]], scD, mem, [-0.15, -2.6, -1.5]); LM62.dragonWingOut = rwo.build();
    const rt = new MB(); loft97(rt, [[-0.25, 0, 0.52, 0.48, 0.44], [0.5, 0, 0.44, 0.4, 0.36]], (i, j) => Math.sin(j / 12 * TAU) < -0.35 ? be : sc, { seg: 12, cap0: false, cap1: false }); rt.push().t(0, 0.42, 0.1).rx(-0.62).crystal(4, 0.075, 0.38, ho, { e: 0 }).pop(); LM62.dragonTail = rt.build();
    const rs = new MB(); rs.tri([0, 0, 0], [0.95, 0.05, -0.9], [0, 0, -2.05], fireT, 0.78); rs.tri([0, 0, 0], [0, 0, -2.05], [0.95, 0.05, -0.9], fireT, 0.78); rs.tri([0, 0, 0], [-0.95, 0.05, -0.9], [0, 0, -2.05], fireT, 0.78); rs.tri([0, 0, 0], [0, 0, -2.05], [-0.95, 0.05, -0.9], fireT, 0.78);
    for (const sd of [-1, 1]) rs.push().t(sd * 0.62, 0.04, -0.68).ry(sd * 0.9).rx(-Math.PI / 2).crystal(3, 0.08, 0.52, ho, { e: 0.2 }).pop();   /* forked bone barbs */
    LM62.dragonSpade = rs.build();
    buildBeast97();   /* the Behemoth's new body (above) */
  } finally { Object.assign(MB89, back); }
}
/* a chain of segments (neck, tail): from a base matrix, each segment turns (yaw, pitch) and steps along its own z */
const CH62 = M4.create();
function drawChain62(u, base, mesh, n, step, f, end) {
  CH62.set(base);
  for (let i = 0; i < n; i++) {
    const o = f(i); M4.rotY(CH62, o[0]); M4.rotX(CH62, o[1]); TM.set(CH62); const k = o[2] || 1; if (k !== 1) M4.scale(TM, k, k, k);
    gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(mesh); M4.translate(CH62, 0, 0, step * k);
  }
  if (end) end(CH62);
}
/* the Elder Dragon's body, drawn for it */
const DRAKE62 = [1.5, 1.05, 0.55];
function drawDragon62(m, u, s0, tint, fl) {
  const a = m.anim, stag = m.stag97 > G.time, rc = m.flinch97 || 0;
  monBase(m, s0);
  M4.rotZ(MTM, (m.bank97 || 0) + rc * 0.08); M4.rotX(MTM, (m.pitch97 || 0) + (stag ? 0.25 : 0) - rc * 0.1);
  if (tint) gl.uniform3f(u.uTint, tint[0], tint[1], tint[2]);
  else if (m.rage62 && !m.ghost62) { const p = 0.16 + 0.12 * Math.sin(G.time * 7); gl.uniform3f(u.uEmit, p * 1.4, p * 0.42, p * 0.08); }
  const br = m.phase === 'breath', inh = m.phase === 'inhale', dive = m.phase === 'dive', roar = m.phase === 'roar', tail = m.phase === 'tail';
  const flapIn = dive ? -0.35 : br || inh || roar ? Math.sin(a * 4.5) * 0.25 + 0.35 : Math.sin(a * fl) * 0.65;
  const flapOut = dive ? -0.85 : Math.sin(a * fl - 0.7) * 0.55 - 0.15;
  gl.uniformMatrix4fv(u.uModel, false, MTM); drawMesh(LM62.dragon);
  /* articulated legs */
  const legS = dive ? 0.95 : 0.25 + Math.sin(a * fl) * 0.08;
  for (const [lx, ly, lz] of [[0.85, -0.45, 1.38], [-0.85, -0.45, 1.38], [0.95, -0.32, -1.32], [-0.95, -0.32, -1.32]]) {
    TM.set(MTM); M4.translate(TM, lx, ly, lz); M4.rotX(TM, legS); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.dragonLeg);
  }
  /* articulated 2-joint wings (fold smoothly during dive, sweep wide on soar) */
  for (const s of [-1, 1]) {
    TM.set(MTM); M4.translate(TM, s * 0.96, 0.78, 0.58); if (s < 0) M4.scale(TM, -1, 1, 1);
    M4.rotZ(TM, flapIn); M4.rotY(TM, dive ? -0.45 : 0);
    gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.dragonWingIn);
    M4.translate(TM, 3.2, 1.55, -0.2); M4.rotZ(TM, flapOut);
    gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.dragonWingOut);
  }
  /* articulated neck + head tracking + glowing open jaw */
  const dip = br ? 0.52 : inh ? 0.28 : roar ? -0.35 : stag ? 0.48 : 0;
  const jaw = br ? 0.58 + 0.09 * Math.sin(a * 22) : inh ? 0.4 * Math.min(1, (0.7 - m.phT) / 0.7) : roar ? 0.65 : 0.06 + 0.04 * Math.sin(a * 1.3);
  let trY = 0; if (m.target && m.target.state === 'alive' && !stag && !m.ghost62) trY = clamp(angWrap(Math.atan2(m.target.pos.x - m.pos.x, m.target.pos.z - m.pos.z) - m.yaw), -0.65, 0.65);
  TM.set(MTM); M4.translate(TM, 0, 0.48, 2.25); M4.rotY(TM, trY * 0.35); M4.rotX(TM, -0.68 + dip); const nb = new Float32Array(TM);
  drawChain62(u, nb, LM62.dragonNeck, 5, 0.7, i => [Math.sin(a * 1.15 - i * 0.48) * 0.06 + trY * 0.14, i ? 0.15 - dip * 0.1 : 0, 1 - i * 0.055], E => {
    M4.rotX(E, 0.52 - dip * 0.42); TM.set(E); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.dragonHead);
    TM.set(E); M4.translate(TM, 0, -0.14, 0.18); M4.rotX(TM, jaw); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.dragonJaw);
  });
  const tWhip = tail ? Math.sin((1.05 - m.phT) * 5.2) * 1.1 : 0;
  TM.set(MTM); M4.translate(TM, 0, 0.12, -2.5); M4.rotY(TM, Math.PI + tWhip); const tb = new Float32Array(TM);
  drawChain62(u, tb, LM62.dragonTail, 9, 0.76, i => [Math.sin(a * 1.65 - i * 0.52) * 0.13 + tWhip * 0.12, 0.03, 1 - i * 0.072], E => { TM.set(E); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM62.dragonSpade); });
}
function drawBoss62(m, u) {
  buildLM62();
  if (m.kind === 'demon') drawDemon97(m, u);   /* the Demon King's new body and moves (b97 bodies) */
  else if (m.kind === 'dragon' || m.kind === 'drake') drawDragon62(m, u, m.kind === 'drake' ? 0.24 : 1, m.kind === 'drake' ? DRAKE62 : null, m.kind === 'drake' ? 9 : 4.2);
  else if (m.kind === 'yule') drawYule25(m, u);   /* the Yule Thief (0795) */
  else drawBeast97(m, u);   /* the Behemoth (b97 bodies) */
}
/* the boss silhouette peering dimly inside the opening vertical ground rift (only in final 20% as it tears open) */
function drawPortals62(u, far) {
  if (!G.port62 || !G.port62.length) return;
  let drew = false;
  for (const P of G.port62) {
    if (P.down || hyp(P.x - cam.x, P.z - cam.z) > far + 120) continue;
    const prog = clamp(P.t / PORT62.hold, 0, 1);
    if (prog < 0.8) continue;
    if (typeof inFrust99 === 'function' && !inFrust99(P.x, P.gy + 6, P.z, 18)) continue;
    const openK = (prog - 0.8) / 0.2, g = P.ghosts && P.ghosts[0]; if (!g) continue;
    const em = 0.18 + 0.52 * openK, c = BOSS62[P.kind].col, camAng = Math.atan2(cam.x - P.x, cam.z - P.z);
    gl.uniform3f(u.uTint, 0.22 + 0.45 * openK, 0.16 + 0.34 * openK, 0.28 + 0.36 * openK);
    gl.uniform3f(u.uEmit, c[0] * em, c[1] * em, c[2] * em);
    g.anim += 0.016; g.yaw = camAng; g.pos.x = P.x; g.pos.y = P.gy + (g.D.fly ? 2.6 * openK : 0); g.pos.z = P.z;
    drawMonster(g, u); drew = true;
  }
  if (drew) { gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); }
}

/* ---------- telegraphs and attack effects you can see ---------- */
/* telegraphs are BLENDED (an added glow vanishes on bright grass or snow) and lie on the ground under them */
function gy62(x, z, y) { return y === undefined ? Math.max(terrainH(x, z), -0.25) + 0.1 : y; }
function band62(x, y, z, r0, r1, c, a, onGround) {   /* a solid ring from r0 to r1 */
  const f = FXB, N = 28; if (fxBn + N * 60 > f.length || a < 0.01) return; let n = fxBn;
  for (let i = 0; i < N; i++) {
    const a0 = i / N * TAU, a1 = (i + 1) / N * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
    const P = [[x + c0 * r0, z + s0 * r0], [x + c0 * r1, z + s0 * r1], [x + c1 * r1, z + s1 * r1], [x + c1 * r0, z + s1 * r0]].map(q => [q[0], onGround ? gy62(q[0], q[1]) : y, q[1]]);
    for (const k of [0, 1, 2, 0, 2, 3]) { fxV(f, n, P[k][0], P[k][1], P[k][2], c[0], c[1], c[2], a, 0, 0, 0); n += 10; }
  }
  fxBn = n;
}
function ring62(x, y, z, R, c, a) { band62(x, y, z, Math.max(0, R - Math.max(0.25, R * 0.05)), R, c, Math.min(1, a), true); }
function fill62(x, y, z, R, c, a) { if (R > 0.05) band62(x, y, z, 0, R, c, a, true); }
function buildFX62(far) {
  /* ground-anchored slow-forming dimensional rifts: Stage 1 seal → Stage 2 gathering vortex → Stage 3 vertical tearing rift → collapse */
  for (const P of G.port62 || []) {
    if (P.down && P.t > PORT62.hold + 4.8) continue;
    const dCam = hyp(P.x - cam.x, P.z - cam.z);
    if (dCam > far + 220) continue;
    if (typeof inFrust99 === 'function' && !inFrust99(P.x, P.gy + 8, P.z, 22)) continue;
    const c = BOSS62[P.kind].col, cg = mixc(c, VIOLET88, 0.55), T = G.time;
    const u = P.down ? 1 : clamp(P.t / PORT62.hold, 0, 1);
    const closeK = P.down ? clamp(1 - (P.t - PORT62.hold - 1.2) / 3.4, 0, 1) : 1;
    const formK = clamp(u / 0.45, 0, 1);
    const gatherK = clamp((u - 0.42) / 0.4, 0, 1);
    const openK = P.down ? closeK : clamp((u - 0.8) / 0.2, 0, 1);
    const sealR = (3.2 + 5.6 * formK + 3.8 * gatherK + 1.8 * openK) * (P.down ? 0.45 + 0.55 * closeK : 1);
    const pulse = 0.5 + 0.5 * Math.sin(T * (2.2 + 4.5 * gatherK + 4 * openK) + P.sd);
    /* 1) grounded organic dark rift pool + feathered swirling energy waves */
    flatQuad0(P.x, P.gy + 0.08, P.z, sealR * 1.05, 0.05, 0.02, 0.09, (0.42 + 0.28 * formK + 0.14 * gatherK + 0.14 * openK) * closeK, 3.17 + (P.sd % 0.8), true);
    flatQuad0(P.x, P.gy + 0.1, P.z, sealR * 1.06, cg[0], cg[1], cg[2], (0.24 + 0.28 * formK + 0.2 * openK) * (0.75 + 0.25 * pulse) * closeK, 15.13 + (P.sd % 0.8));
    if (formK > 0.25) flatQuad0(P.x, P.gy + 0.12, P.z, sealR * 0.64, c[0], c[1], c[2], (0.22 + 0.34 * gatherK + 0.2 * openK) * closeK, 14.37 + (P.sd % 0.5));
    /* drifting wispy ground arcs etched around the ritual area */
    const nSeg = gatherK > 0 ? 4 : 3;
    for (let i = 0; i < nSeg; i++) {
      const a0 = T * (0.35 + 0.85 * gatherK + 0.75 * openK) + i * (TAU / nSeg) + P.sd;
      const a1 = a0 + 0.55 + 0.3 * formK, a2 = a1 + 0.55 + 0.3 * formK, rA = sealR * 0.78;
      ori18(P.x + Math.cos(a0) * rA, P.gy + 0.22, P.z + Math.sin(a0) * rA, P.x + Math.cos(a1) * rA * 0.9, P.gy + 0.34, P.z + Math.sin(a1) * rA * 0.9, 0.36 + 0.22 * gatherK, c[0], c[1], c[2], (0.2 + 0.35 * formK + 0.16 * openK) * closeK, false, 18.1 + i * 0.23);
      if (gatherK > 0.15) ori18(P.x + Math.cos(a1) * rA * 0.9, P.gy + 0.34, P.z + Math.sin(a1) * rA * 0.9, P.x + Math.cos(a2) * rA * 0.76, P.gy + 0.52, P.z + Math.sin(a2) * rA * 0.76, 0.28 + 0.16 * openK, cg[0], cg[1], cg[2], (0.18 + 0.28 * gatherK) * closeK, false, 18.4 + i * 0.19);
    }
    /* periodic ground tremor shockwave rings as the rift charges */
    if (!P.down && near18(P.x, P.z, 220) && T >= (P.ringT || 0) && G.rings.length < 20) {
      P.ringT = T + (openK > 0.1 ? 1.1 : gatherK > 0.1 ? 1.85 : 3.1);
      G.rings.push({ x: P.x, y: P.gy + 0.1, z: P.z, R: sealR * 1.45, t: 0, life: openK > 0.1 ? 0.75 : 1.05, col: openK > 0.1 ? c : cg, shock99: true, dbl99: openK > 0.25, hy99: 0.14, far99: 220 });
    }
    /* 2) Stage 2+: curling smoky ground-to-seam tendrils + ambient rising embers/sparks */
    const seamK = Math.max(openK, clamp((gatherK - 0.22) / 0.78, 0, 1) * 0.22);
    const riftH = (4.2 * gatherK + 12.6 * openK) * (P.down ? closeK : 1);
    if ((gatherK > 0 || openK > 0) && closeK > 0.08) {
      const nT = openK > 0.2 ? 5 : 3, wT = (0.28 + 0.26 * gatherK + 0.24 * openK) * closeK;
      for (let i = 0; i < nT; i++) {
        const ba = i / nT * TAU + T * (0.85 + 1.3 * gatherK) + P.sd;
        let px = P.x + Math.cos(ba) * sealR * 0.85, py = P.gy + 0.2, pz = P.z + Math.sin(ba) * sealR * 0.85;
        for (let st = 1; st <= 4; st++) {
          const fu = st / 4, rr = sealR * (0.85 - 0.78 * fu * fu), an = ba + fu * 1.9 + 0.2 * Math.sin(T * 3 + i + st);
          const qx = P.x + Math.cos(an) * rr, qy = P.gy + 0.2 + fu * Math.max(2.2, riftH * 0.56), qz = P.z + Math.sin(an) * rr;
          ori18(px, py, pz, qx, qy, qz, wT * (1 - 0.35 * fu), st & 1 ? cg[0] : c[0], st & 1 ? cg[1] : c[1], st & 1 ? cg[2] : c[2], (0.24 + 0.32 * gatherK) * (1 - 0.25 * fu) * closeK, false, 18.04 + ((i * 0.17 + st * 0.23) % 0.9));
          px = qx; py = qy; pz = qz;
        }
      }
    }
    if (near18(P.x, P.z, 190) && closeK > 0.1 && FXR18() < 0.24 + 0.34 * gatherK + 0.32 * openK) {
      const an = fr18(0, TAU), rr = fr18(0.4, sealR * 0.86);
      part(P.x + Math.cos(an) * rr, P.gy + 0.25, P.z + Math.sin(an) * rr, -Math.cos(an) * (0.4 + 1.6 * gatherK), fr18(1.6, 4.8 + 3 * openK), -Math.sin(an) * (0.4 + 1.6 * gatherK), 0.75, 0.22 + 0.12 * openK, 0.03, c[0], c[1], c[2], 0.85 * closeK, -1, 0.3);
    }
    /* 3) Vertical eye-shaped dimensional rift tear facing camera (hairline in Stage 2, wide abyss in Stage 3) */
    if (seamK > 0.02 && riftH > 0.6) {
      const invD = 1 / (dCam || 1), rx = -(P.z - cam.z) * invD, rz = (P.x - cam.x) * invD;
      const halfW = (0.14 * gatherK + 3.25 * openK) * (0.95 + 0.05 * Math.sin(T * 6.5 + P.sd)) * closeK;
      const NS = 10, fB = FXB;
      let lx = 0, ly = 0, lz = 0, rxp = 0, rzp = 0, okPrev = false;
      for (let i = 0; i <= NS; i++) {
        const s = i / NS, prof = Math.pow(Math.sin(s * Math.PI), 0.78);
        const jit = Math.sin(s * 17 + T * 7.5 + P.sd) * 0.14 * openK * prof;
        const hw = Math.max(0.05, halfW * prof + jit);
        const yy = P.gy + 0.12 + s * riftH;
        const xL = P.x - rx * hw, zL = P.z - rz * hw, xR = P.x + rx * hw, zR = P.z + rz * hw;
        if (okPrev && fxBn + 120 <= fB.length) {
          let n = fxBn;
          const aAbyss = Math.min(0.92, (0.45 + 0.48 * seamK) * closeK);
          const Q = [[lx, ly, lz], [rxp, ly, rzp], [xR, yy, zR], [xL, yy, zL]];
          for (const k of [0, 1, 2, 0, 2, 3, 0, 2, 1, 0, 3, 2]) { fxV(fB, n, Q[k][0], Q[k][1], Q[k][2], 0.04, 0.01, 0.08, aAbyss, 0, 0, 0); n += 10; }
          fxBn = n;
        }
        if (okPrev) {
          const wLip = (0.16 + 0.36 * seamK) * closeK;
          beam(lx, ly, lz, xL, yy, zL, wLip, c[0], c[1], c[2], (0.55 + 0.4 * seamK) * closeK, 0, 1);
          beam(rxp, ly, rzp, xR, yy, zR, wLip, c[0], c[1], c[2], (0.55 + 0.4 * seamK) * closeK, 0, 1);
          beam(lx, ly, lz, xL, yy, zL, wLip * 0.34, 1, 0.94, 0.88, (0.65 + 0.3 * seamK) * closeK, 0, 1);
          beam(rxp, ly, rzp, xR, yy, zR, wLip * 0.34, 1, 0.94, 0.88, (0.65 + 0.3 * seamK) * closeK, 0, 1);
        }
        lx = xL; ly = yy; lz = zL; rxp = xR; rzp = zR; okPrev = true;
      }
      sprite0(P.x, P.gy + riftH * 0.46, P.z, Math.max(2.6, halfW * 2.8 + 2.2), cg[0], cg[1], cg[2], (0.18 + 0.24 * openK) * closeK);
      sprite(P.x, P.gy + riftH * 0.46, P.z, Math.max(1.8, halfW * 1.45 + 1.1), c[0], c[1], c[2], (0.18 + 0.22 * openK) * closeK);
      if (near18(P.x, P.z, 210) && tick18(P) && FXR18() < 0.25 + 0.45 * openK) {
        const s0 = fr18(0.18, 0.82), hw0 = Math.max(0.2, halfW * Math.pow(Math.sin(s0 * Math.PI), 0.78));
        const y0 = P.gy + 0.12 + s0 * riftH, y1 = y0 + fr18(-1.8, 1.8);
        G.bolts.push({ pts: [P.x - rx * hw0, y0, P.z - rz * hw0, P.x + rx * hw0, y1, P.z + rz * hw0], t: 0, life: 0.14, seed: FXR18() * 99, w: 0.9 + 0.9 * openK });
      }
    }
    /* collapse implosion flash once boss has stepped out */
    if (P.down && !P.shutFx && P.t > PORT62.hold + 4.2) {
      P.shutFx = true;
      if (near18(P.x, P.z, 220)) {
        sprite(P.x, P.gy + 3.5, P.z, 9.5, c[0], c[1], c[2], 0.95);
        if (G.rings.length < 24) G.rings.push({ x: P.x, y: P.gy + 0.16, z: P.z, R: 11, t: 0, life: 0.55, col: cg, shock99: true, hy99: 0.16, far99: 220 });
      }
    }
  }
  /* slams: physical dust tremors & spark cracks only — no artificial warning circles */
  for (const s of G.slams) {
    if (!(s.owner && s.owner.isMon) || s.hide97) continue;
    const k = clamp(s.t / Math.max(0.1, s.delay), 0, 1);
    if (near18(s.x, s.z, 120) && tick18(s) && FXR18() < 0.5 + 0.4 * k) {
      const an = fr18(0, TAU), rr = fr18(0.3, 0.9) * s.R;
      part(s.x + Math.cos(an) * rr, s.y + 0.2, s.z + Math.sin(an) * rr, fr18(-1.5, 1.5), fr18(1.2, 3.8 * (0.5 + k)), fr18(-1.5, 1.5), 0.45, 0.45, 1.1, 0.55, 0.48, 0.4, 0.45, 6, 0.8, true);
      if (s.owner.isBoss) EnvironmentFX18.kick({ element: 'earth', x: s.x, y: s.y, z: s.z, range: 120, args: [s.x + Math.cos(an) * s.R * 0.7, s.y + 0.2, s.z + Math.sin(an) * s.R * 0.7, Math.cos(an), Math.sin(an), 0.75] });
    }
  }
  /* fire pillars: heat shimmer & rising embers replace circle warnings */
  for (const e of G.erupts) {
    if (!(e.owner && e.owner.isMon) || e.done || e.b97 || hyp(e.x - cam.x, e.z - cam.z) > 160) continue;
    const k = clamp(e.t / Math.max(0.1, e.next), 0, 1);
    if (FXR18() < 0.5 + 0.45 * k) part(e.x + fr18(-1.4, 1.4) * e.w, e.y + 0.15, e.z + fr18(-1.4, 1.4) * e.w, fr18(-0.6, 0.6), 1.8 + 4.5 * k, fr18(-0.6, 0.6), 0.4, 0.18 + 0.12 * k, 0.03, 1, 0.45, 0.1, 0.9, -2, 0.2);
  }
  /* falling meteors & fire rain: natural shadows & bright falling streaks replace target circles */
  for (const q of G.minis) {
    if (!(q.owner && q.owner.isMon) || q.t < -0.3 || hyp(q.x - cam.x, q.z - cam.z) > 160) continue;
    const k = clamp(q.t / q.delay, 0, 1);
    if (typeof shadow97 === 'function') shadow97(q.x, q.z, q.y, q.R * (0.28 + 0.52 * k), 0.12 + 0.36 * k);
    if (q.t > 0 && q.rx !== undefined) { const dx = q.x - q.rx, dy = q.y - q.ry, dz = q.z - q.rz, L = hyp3(dx, dy, dz) || 1; EnvironmentFX18.head({ element: 'fire', x: q.rx, y: q.ry, z: q.rz, range: 140, args: [q.rx, q.ry, q.rz, dx / L, dy / L, dz / L, 1, 2.2, 0.3] }); }
  }
  for (const m of G.mons) {
    if (m.state !== 'alive' || m.dist > far) continue;
    const c = m.isBoss ? BOSS62[m.kind].col : null;
    if (m.isBoss && m.rage62 && FXR18() < 0.5) VFX18[BOSS62[m.kind].el].trail(m.pos.x + fr18(-1, 1) * m.hitR * 0.6, m.pos.y + m.hitY + fr18(-1, 1) * m.hitR * 0.5, m.pos.z + fr18(-1, 1) * m.hitR * 0.6, 1, 0, 1, 0);
    if (m.kind === 'demon' && near18(m.pos.x, m.pos.z, 90) && FXR18() < 0.7) EnvironmentFX18.trail({ element: 'fire', x: m.pos.x, y: m.pos.y, z: m.pos.z, range: 90, args: [m.pos.x + fr18(-1.2, 1.2) * (m.sc || 1), m.pos.y + fr18(1, 5) * (m.sc || 1), m.pos.z + fr18(-1.2, 1.2) * (m.sc || 1), 1] });
    if (m.kind === 'dragon' || m.kind === 'drake') {
      const mo = mouthOf(m), fx = Math.sin(m.yaw), fz = Math.cos(m.yaw), K = m.sc || 1;
      if (m.phase === 'inhale' || m.phase === 'breath') {
        const on = m.phase === 'breath';
        if (on && near18(mo.x, mo.z, 140)) for (let k = 0; k < 4; k++) { const d = fr18(1, 20 * K), s = fr18(-0.38, 0.38), ux = fx * Math.cos(s) + fz * Math.sin(s), uz = fz * Math.cos(s) - fx * Math.sin(s); EnvironmentFX18.head({ element: 'fire', x: mo.x, y: mo.y, z: mo.z, range: 140, args: [mo.x + ux * d, mo.y - d * 0.35, mo.z + uz * d, ux, -0.35, uz, 0.95, 1.1 + d * 0.13, FXR18()] }); }
        else if (!on) { sprite(mo.x, mo.y, mo.z, (1.4 + (0.65 - m.phT) * 4.4) * K, 1, 0.62, 0.2, 0.85); if (near18(mo.x, mo.z, 140) && FXR18() < 0.7) EnvironmentFX18.trail({ element: 'fire', x: mo.x, y: mo.y, z: mo.z, range: 140, args: [mo.x + fr18(-3, 3) * K, mo.y + fr18(-1.5, 2) * K, mo.z + fr18(-3, 3) * K, 0.9] }); }
      }
    }
    if (c && m.isBoss && m.dist < 160) sprite(m.pos.x, m.pos.y + m.hitY, m.pos.z, m.hitR * 1.6, c[0], c[1], c[2], 0.06);
  }
  /* boss projectiles: drawn at their size with natural shadow beneath thrown rocks */
  for (const p of G.proj) {
    if (!p.owner || !p.owner.isMon || !near18(p.x, p.z, 160)) continue;
    const v = hyp3(p.vx, p.vy, p.vz) || 1, big = p.owner.isBoss ? 2.6 : 1.2;
    if (p.k === 'fireball' || p.k === 'firebolt') EnvironmentFX18.head({ element: 'fire', x: p.x, y: p.y, z: p.z, range: 140, args: [p.x, p.y, p.z, p.vx / v, p.vy / v, p.vz / v, 1, big, 0.2] });
    else if (p.k === 'rock') { EnvironmentFX18.head({ element: p.coal25 ? 'fire' : 'earth', x: p.x, y: p.y, z: p.z, range: 140, args: [p.x, p.y, p.z, p.vx / v, p.vy / v, p.vz / v, 1, big, 0.4] }); if (p.land62 && typeof shadow97 === 'function') shadow97(p.land62.x, p.land62.z, p.land62.y, (p.R || 2.6) * 0.65, 0.35); }
  }
}
function lights62(add) {
  lights97(add);   /* (burning ground, the hellfire beam) */
  for (const P of G.port62 || []) {
    const u = P.down ? 1 : clamp(P.t / PORT62.hold, 0, 1);
    const closeK = P.down ? clamp(1 - (P.t - PORT62.hold - 1.2) / 3.4, 0, 1) : 1;
    if (closeK <= 0.02) continue;
    add(P.x, P.gy + 4.5, P.z, 18 + 40 * u, mixc(BOSS62[P.kind].col, VIOLET88, 0.35), (0.55 + 2.05 * u) * closeK);
  }
  const p = rift88(); if (p && p.rift88 && hyp(p.x - cam.x, p.z - cam.z) < 180) add(p.x, (p.h || 0) + 9, p.z, 40, VIOLET88, 1.35 + 0.5 * RIFT97.flare);   /* (grounded violet light at The Rift's dais: 1860) */
}
/* a thrown rock is a real rock, tumbling, at its thrower's size */
SOLID15.push(far => { for (const p of G.proj) if (p.k === 'rock' && !(p.wait > 0) && hyp(p.x - cam.x, p.z - cam.z) < far) { const big = p.owner && p.owner.isBoss ? 1.6 : 0.8; instYaw15('rock', p.x, p.y, p.z, big * (p.coal25 ? 0.4 : 1), p.t * 5, p.t * 7, 0, p.coal25 ? [0.07, 0.06, 0.06] : [0.5, 0.42, 0.34], p.coal25 ? 0.2 : 0); } });   /* (a lump of coal: 0795) */
//# sourceURL=game/8-bots/0790_v62_world-bosses-portals-in-the.js
