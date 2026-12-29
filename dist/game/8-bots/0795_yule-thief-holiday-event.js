/* ===== 0795_yule-thief-holiday-event.js · 8 Bots & Monsters ===== */ 'use strict';
/* ===== Yulefrost (v2.25), a holiday event: the Yule Thief comes by sleigh to rob the towns' chests — beat him and his sack spills them all ===== */

/* ---------- when it runs: from 1 Dec to 6 Jan by your clock (force: 'on' or 'off' for tests and the Tools) ---------- */
const EVENT25 = { name: 'Yulefrost', from: [12, 1], to: [1, 6], at: 200, force: null };
function event25() {
  if (EVENT25.force) return EVENT25.force === 'on';
  const d = new Date(), v = (d.getMonth() + 1) * 100 + d.getDate(), a = EVENT25.from[0] * 100 + EVENT25.from[1], b = EVENT25.to[0] * 100 + EVENT25.to[1];
  return a <= b ? v >= a && v <= b : v >= a || v <= b;   /* (a window over the new year wraps round) */
}

/* ---------- the boss: a lanky goblin burglar in a stolen coat, a striped nightcap with a bell, a candy-striped crook, a sack on his back ---------- */
MON.yule = { name: 'Yule Thief', boss: true, hp: 3000, r: 0.85, hitY: 1.45, aimY: 1.45, speed: 7.2, aggro: 70, sc: 1.75 };
BOSS62.yule = { title: 'THE YULE THIEF', col: [0.5, 1, 0.45], el: 'frost', minion: 'imp', n: 0, verb: 'lands' };
BCD97.yule = { snatch: 6, coal: 4.5, gift: 9, swipe: 2.6, laugh: 14 };
const YT25 = {
  sleigh: { far: 650, alt: 60, v: 46, out: 9, sc: 1.6 },
  rob: { reach: 7, wind: 1.0 },
  snatch: { R: 16, wind: 0.55, fly: 0.16, dmg: 12, yank: 9 },
  coal: { n: 3, dmg: 14, R: 2.4, wind: 0.5, gap: 0.2 },
  gift: { n: 2, fuse: 1.7, R: 5.5, d0: 26, d1: 10, wind: 0.6 },
  swipe: { R: 4.6, dmg: 22, edge: 12, wind: 0.45 },
  flee: { at: [0.66, 0.33], dur: 7, k: 1.5, drop: 2.2, far: 90 },
  hoard: [3, 2, 2]   /* his own presents, spilled with the rest when he falls */
};
const YCOL25 = { skin: [0.38, 0.55, 0.22], skinD: [0.25, 0.38, 0.14], coat: [0.34, 0.09, 0.24], coatD: [0.22, 0.05, 0.15], gold: [0.9, 0.72, 0.3], belt: [0.12, 0.09, 0.07],
  red: [0.85, 0.12, 0.14], white: [0.95, 0.93, 0.88], capG: [0.16, 0.42, 0.2], eye: [1, 0.9, 0.25], mouth: [0.2, 0.04, 0.05], teeth: [0.96, 0.94, 0.8], sack: [0.78, 0.5, 0.2], sackD: [0.58, 0.34, 0.12],
  rope: [0.7, 0.58, 0.38], shoe: [0.22, 0.13, 0.08], pants: [0.14, 0.22, 0.12], nail: [0.1, 0.12, 0.08], wood: [0.55, 0.08, 0.1], seat: [0.12, 0.3, 0.16], frost: [0.6, 0.9, 1] };
const PAPER25 = [null, [[0.82, 0.12, 0.14], [0.95, 0.78, 0.3]], [[0.12, 0.5, 0.25], [0.95, 0.95, 0.9]], [[0.95, 0.78, 0.3], [0.8, 0.1, 0.12]], [[0.3, 0.12, 0.42], [0.55, 1, 0.45]]];   /* a present's paper and ribbon by its tier (4: the Thief's gift bombs) */
const LM25 = {};

/* ---------- the match: the sleigh comes once, at 3:20 ---------- */
function tickEvent25(dt) {
  if (!inGame() || !G.storm || G.over || G.state === 'prev') return;
  const L = G.gifts25 || (G.gifts25 = []);
  if (!G.yule25 && event25() && G.mt >= EVENT25.at && G.alive >= 3) sleighCall25();
  if (G.sleigh25) sleighTick25(G.sleigh25, dt);
  for (let i = L.length - 1; i >= 0; i--) {   /* presents and gift bombs in the air (they fly as loot does: fly56) */
    const q = L[i]; q.t += dt;
    if (q.fall) { const h = fly56(q, dt); q.spin += dt * 5; if (h && q.lit < 0) { q.lit = q.t; if (q.k === 'bomb' && q.by) warn97(q.by, q.x, q.z, YT25.gift.R, YT25.gift.fuse); } }
    if (q.k === 'present') { if (!q.fall || q.t > 6) { L.splice(i, 1); giftLand25(q); } continue; }
    if (q.lit >= 0 && q.t - q.lit >= YT25.gift.fuse) { L.splice(i, 1); giftBoom25(q); }
    else if (q.t > 9) L.splice(i, 1);
  }
}
/* where it lands: the town inside the coming circle with the most chests still shut */
function sleighCall25() {
  G.yule25 = 1;
  const S = G.storm, Z = S.next || S.cur; let best = null, bs = -1e9;
  for (const p of WORLD.pois) {
    if (p.kind !== 'town') continue; const dz = hyp(p.x - Z.x, p.z - Z.z); if (dz > Z.r - 15) continue;
    const n = (G.chests16 || []).filter(c => c.alive && hyp(c.x - p.x, c.z - p.z) < p.r + 10).length, s = n * 10 - dz * 0.05; if (s > bs) { bs = s; best = p; }
  }
  const at = best ? landSpot(best.x, best.z, Math.max(6, best.r * 0.35), 60) : landSpot(S.cur.x, S.cur.z, S.cur.r * 0.5, 80);
  if (!at) return;
  const a = Math.random() * TAU, ux = Math.cos(a), uz = Math.sin(a), Y = YT25.sleigh, gy = groundAt(at.x, at.z, terrainH(at.x, at.z) + 4);
  let top = gy; for (let k = 0; k <= 26; k++) { const d = Y.far * (1 - k / 20); top = Math.max(top, terrainH(at.x - ux * d, at.z - uz * d)); }   /* (high over the hills on its way, and beyond) */
  G.sleigh25 = { x0: at.x - ux * Y.far, z0: at.z - uz * Y.far, x1: at.x, z1: at.z, ux, uz, x: at.x - ux * Y.far, y: Math.max(gy + Y.alt, top + 28), z: at.z - uz * Y.far, t: 0, dropped: false, town: best, bell: 0, tr: [],
    rider: { pos: { x: 0, y: 0, z: 0 }, yaw: Math.atan2(ux, uz), anim: 0, kv: { x: 0, z: 0 }, act: null, sc: MON.yule.sc, sack25: [1, 1, 1, 1, 1], dist: 0 } };
  const where = best ? best.name : 'the island';
  if (G.player && G.player.state !== 'dead') { banner(`SLEIGH BELLS OVER ${where.toUpperCase()}`, 'The Yule Thief is coming to rob the presents — stop him and his sack spills them all', BOSS62.yule.col); sfx('jingle'); }
}
function sleighTick25(S, dt) {
  const Y = YT25.sleigh; S.t += dt; const L = Y.v * S.t;
  S.x = S.x0 + S.ux * L; S.z = S.z0 + S.uz * L;
  if (S.dropped) S.y += dt * 7;   /* (off it climbs, empty) */
  else if (L >= Y.far) { S.dropped = true; yuleDrop25(S); }
  const R = S.rider; R.pos.x = S.x; R.pos.y = S.y + 0.55 * Y.sc; R.pos.z = S.z; R.anim += dt; R.dist = hyp3(S.x - cam.x, S.y - cam.y, S.z - cam.z);
  if ((S.trT = (S.trT || 0) - dt) <= 0) { S.trT = 0.06; S.tr.push(S.x - S.ux * 1.8 * Y.sc, S.y - 0.1, S.z - S.uz * 1.8 * Y.sc); if (S.tr.length > 90) S.tr.splice(0, 3); }
  if ((S.bell -= dt) <= 0) { S.bell = 0.9; if (near18(S.x, S.z, 260)) sfx('jingle', { x: S.x, y: Math.min(S.y, cam.y + 25), z: S.z }); }
  if (S.dropped && S.t > Y.far / Y.v + Y.out) G.sleigh25 = null;
}
/* he leaps from the sleigh over the town (the fall and the landing are a boss's: desc62) */
function yuleDrop25(S) {
  const m = makeMonster('yule', S.x1, S.z1, { x: S.x1, z: S.z1 }); G.fac62 = (G.fac62 || 0) + 1; m.fac62 = G.fac62;
  m.pos.x = S.x; m.pos.z = S.z; m.pos.y = S.y; m.desc62 = { vy: 2 }; m.yaw = Math.atan2(S.ux, S.uz); yuleInit25(m, S.town);
  const P = G.player; if (P && P.state !== 'dead' && hyp(P.pos.x - S.x, P.pos.z - S.z) < 320) { banner('THE YULE THIEF LANDS!', 'He goes from chest to chest — hurt him and he comes for you', BOSS62.yule.col); sfx('cackle'); }
}
function yuleInit25(m, town) { m.sack25 = m.sack25 || []; m.town25 = town || nearestPoi(m.pos.x, m.pos.z); m.flee25 = 0; m.no25 = new Set(); m.fed25 = new Set(); m.chest25 = null; }

/* ---------- his mind: rob the chests; fight whoever hurts him (a thief's distance); hook what you carry; run for it twice ---------- */
function aiYule25(m, t, dt, sp) {
  if (!m.sack25) yuleInit25(m, null);
  const Y = YT25, cd = cool97(m), rage = m.rage62 ? 1.35 : 1;
  for (const k in cd) cd[k] -= dt * rage;
  home97(m);
  if (!m.act && m.flee25 < Y.flee.at.length && m.hp < m.maxHp * Y.flee.at[m.flee25]) { m.flee25++; startYule25(m, 'flee', t); }
  if (m.act) { actYule25(m, m.act, t, dt, sp); return; }
  const d = t ? hyp(t.pos.x - m.pos.x, t.pos.z - m.pos.z) : 1e9, foe = t && (thrOf97(m, t) > 0.5 || d < 10) ? t : null;   /* (a mage he only sees, he leaves be — until it hurts him or comes close) */
  if (sp <= 0) { if (foe) monFace(m, foe, dt, 1.2); return; }
  if ((m.dec97 = (m.dec97 || 0) - dt) <= 0) {
    m.dec97 = 0.25; const S = [], vic = cd.snatch <= 0 ? snatchVictim25(m, foe) : null;
    if (vic) S.push('snatch', 9 + (vic === foe ? 2 : 0));
    if (foe) {
      const F = beastFront97(m, 1.1), inF = foesNear97(m, F.x, F.z, Y.swipe.R);
      if (cd.swipe <= 0 && inF > 0) S.push('swipe', 10 + 2 * inF);
      if (cd.coal <= 0 && d > 7 && d < 38) S.push('coal', 7);
      if (cd.gift <= 0 && d > 6 && d < 30) S.push('gift', 6 + (crowd97(m, foe, 8).n >= 2 ? 3 : 0));
      if (cd.laugh <= 0 && d > 14) S.push('laugh', 2);
    }
    const k = S.length ? pick97(S) : null;
    if (k) { startYule25(m, k, k === 'snatch' ? vic : foe); return; }
  }
  if (!foe) { raid25(m, dt, sp); return; }
  /* between moves: near enough to hook, too far for a crowd to close on him */
  reach97(m, foe, d, dt, d > 12);
  if (d > 13) { if (!yuleWalk25(m, foe.pos.x, foe.pos.z, sp, dt, 3)) monFace(m, foe, dt, 2); }
  else if (d < 6) { yuleWalk25(m, 2 * m.pos.x - foe.pos.x, 2 * m.pos.z - foe.pos.z, sp * 0.8, dt, 2); monFace(m, foe, dt, 3); }
  else { const s = m.strafe; yuleWalk25(m, m.pos.x + (foe.pos.z - m.pos.z) / d * 5 * s, m.pos.z - (foe.pos.x - m.pos.x) / d * 5 * s, sp * 0.55, dt, 0.5); monFace(m, foe, dt, 3); if (m.t % 3.5 < dt) m.strafe = -s; }
}
/* his walk: round a wall, a house or a rock in his way (the side he picked, kept a moment: no dithering); straight on when he means to break in */
function yuleWalk25(m, gx, gz, sp, dt, turn, straight) {
  let dx = gx - m.pos.x, dz = gz - m.pos.z; const d = hyp(dx, dz); if (d < 0.4 || sp <= 0) return 0; dx /= d; dz /= d;
  if (!straight) {
    const L = m.hitR + 1.4, y = m.pos.y, blk = (ux, uz) => { for (const f of [0.45, 1]) { const x = m.pos.x + ux * L * f, z = m.pos.z + uz * L * f; if (pointBlocked(x, y + 1.0, z) || pointBlocked(x, y + 2.6, z)) return true; } return false; };
    if (blk(dx, dz)) {
      if (!(m.side25t > G.mt)) { m.side25 = Math.random() < 0.5 ? 1 : -1; } m.side25t = G.mt + 1.2;
      let ok = false; for (const a of [0.5, 0.9, 1.3, 1.75, 2.2]) for (const sd of [m.side25, -m.side25]) { if (ok) break; const c = Math.cos(a * sd), s2 = Math.sin(a * sd), ux = dx * c - dz * s2, uz = dx * s2 + dz * c; if (!blk(ux, uz)) { dx = ux; dz = uz; ok = true; if (sd !== m.side25) m.side25 = sd; } }
    }
  }
  return walk97(m, m.pos.x + dx * 10, m.pos.z + dz * 10, sp, dt, turn);
}
/* robbing: chest to chest through his town, then on to the next town that still has chests shut */
function raid25(m, dt, sp) {
  let c = m.chest25;
  if (!c || !c.alive || m.no25.has(c)) c = m.chest25 = nextChest25(m);
  if (!c) {
    const T = nextTown25(m); if (T) { m.town25 = T; m.home = { x: T.x, z: T.z }; m.chest25 = nextChest25(m); }
    if (!m.wp || m.t % 8 < dt * 2) m.wp = { x: m.home.x + rnd(-14, 14), z: m.home.z + rnd(-14, 14) };
    yuleWalk25(m, m.wp.x, m.wp.z, sp * 0.6, dt); return;
  }
  const d = hyp(c.x - m.pos.x, c.z - m.pos.z);
  if (d < YT25.rob.reach && Math.abs(c.y - m.pos.y) < 4.5) { startYule25(m, 'rob', null, c); return; }
  const P = m.rp25 || (m.rp25 = { c: null, d: 0, t: 0 });   /* (a chest he gets no nearer to in 5 s he gives up: shut in a house, up a tower) */
  if (P.c !== c) { P.c = c; P.d = d; P.t = G.mt; } else if (G.mt - P.t > 5) { if (P.d - d < 2.5) { m.no25.add(c); m.chest25 = null; } P.d = d; P.t = G.mt; }
  if (!yuleWalk25(m, c.x, c.z, sp * 0.85, dt, 3, d < 10)) { m.no25.add(c); m.chest25 = null; }   /* (near it, he breaks in) */
}
function nextChest25(m) {
  const T = m.town25, R = T && T.kind === 'town' ? T.r + 15 : 70, cx = T && T.kind === 'town' ? T.x : m.pos.x, cz = T && T.kind === 'town' ? T.z : m.pos.z, Z = G.storm.cur; let best = null, bd = 1e9;
  for (const c of G.chests16 || []) {
    if (!c.alive || c.gift25 || m.no25.has(c) || hyp(c.x - cx, c.z - cz) > R || hyp(c.x - Z.x, c.z - Z.z) > Z.r - 5) continue;
    const d = hyp(c.x - m.pos.x, c.z - m.pos.z); if (d < bd) { bd = d; best = c; }
  }
  return best;
}
function nextTown25(m, minD) {
  const Z = G.storm.cur; let best = null, bd = 1e9;
  for (const p of WORLD.pois) {
    if (p.kind !== 'town' || p === m.town25 || hyp(p.x - Z.x, p.z - Z.z) > Z.r - 20) continue; const d = hyp(p.x - m.pos.x, p.z - m.pos.z);
    if (d < (minD || 0) || !(G.chests16 || []).some(c => c.alive && !c.gift25 && hyp(c.x - p.x, c.z - p.z) < p.r + 10)) continue; if (d < bd) { bd = d; best = p; }
  }
  return best;
}
/* whom he hooks: a mage near him with something on its belt, most of all the one he fights */
function snatchVictim25(m, foe) {
  let best = null, bs = -1e9;
  for (const q of G.mages) {
    if (q.isMon || !q.belt25 || !foe62(m, q) || !q.belt25.some(s => s)) continue; const d = hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z); if (d > YT25.snatch.R) continue;
    const s = (q === foe ? 20 : 0) + (q.isPlayer ? 4 : 0) - d; if (s > bs && hasLOS(m.pos.x, m.pos.y + m.hitY, m.pos.z, q.pos.x, q.pos.y + 1.2, q.pos.z)) { bs = s; best = q; }
  }
  return best;
}
function startYule25(m, k, t, c) {
  const Y = YT25, C = BCD97.yule; if (C[k]) m.cd97[k] = C[k];
  if (k === 'rob') m.act = { k, t: 0, wind: Y.rob.wind, c };
  else if (k === 'snatch') m.act = { k, t: 0, wind: Y.snatch.wind, q: t };
  else if (k === 'coal') m.act = { k, t: 0, wind: Y.coal.wind, tgt: t, shot: 0 };
  else if (k === 'gift') m.act = { k, t: 0, wind: Y.gift.wind, tgt: t };
  else if (k === 'swipe') { const F = beastFront97(m, 1.0); m.act = { k, t: 0, wind: Y.swipe.wind, x: F.x, z: F.z }; warn97(m, F.x, F.z, Y.swipe.R, Y.swipe.wind); if (seen97(m)) sfx('swing', m.pos); }
  else if (k === 'laugh') { m.act = { k, t: 0, wind: 0.15 }; if (seen97(m)) sfx('cackle', m.pos); }
  else if (k === 'flee') {   /* off to another town (or 100 m into the circle), faster than you run; presents fall out as he goes */
    const T = nextTown25(m, Y.flee.far), Z = G.storm.cur, a = Math.atan2(Z.z - m.pos.z, Z.x - m.pos.x) + rnd(-0.8, 0.8), s = T ? { x: T.x, z: T.z } : landSpot(m.pos.x + Math.cos(a) * 100, m.pos.z + Math.sin(a) * 100, 30, 40) || { x: Z.x, z: Z.z };
    m.act = { k, t: 0, wind: 0.5, x: s.x, z: s.z, drop: Y.flee.drop * 0.6 }; if (T) m.town25 = T; m.home = { x: s.x, z: s.z }; m.chest25 = null;
    if (seen97(m)) sfx('cackle', m.pos);
    const P = G.player; if (P && P.state !== 'dead' && hyp(P.pos.x - m.pos.x, P.pos.z - m.pos.z) < 150) banner('THE YULE THIEF RUNS FOR IT', 'Chase him — presents fall from his sack as he runs', BOSS62.yule.col);
  }
}
function actYule25(m, A, t, dt, sp) {
  const Y = YT25; A.t += dt;
  if (A.k === 'rob') {
    const c = A.c; if (c) monFace(m, { pos: c }, dt, 4);
    if (A.t >= A.wind && !A.done) { A.done = true; if (c && c.alive) rob25(m, c); }
    if (A.t >= A.wind + 0.5) { m.act = null; m.chest25 = null; }
  } else if (A.k === 'snatch') {
    const q = A.q; if (q && q.state === 'alive' && A.t < A.wind) monFace(m, q, dt, 5);
    if (A.t >= A.wind + Y.snatch.fly && !A.done) { A.done = true; A.got = snatch25(m, q); }
    if (A.t >= A.wind + 0.8) m.act = null;
  } else if (A.k === 'coal') {
    const q = A.tgt && A.tgt.state === 'alive' ? A.tgt : null; if (q) monFace(m, q, dt, 4);
    while (q && A.shot < Y.coal.n && A.t >= A.wind + A.shot * Y.coal.gap) { coal25(m, q, A.shot); A.shot++; }
    if (A.t >= A.wind + Y.coal.n * Y.coal.gap + 0.3 || !q) m.act = null;
  } else if (A.k === 'gift') {
    const q = A.tgt && A.tgt.state === 'alive' ? A.tgt : null; if (q) monFace(m, q, dt, 4);
    if (A.t >= A.wind && !A.done) { A.done = true; if (q) for (let i = 0; i < Y.gift.n; i++) giftToss25(m, q, i); }
    if (A.t >= A.wind + 0.5) m.act = null;
  } else if (A.k === 'swipe') {
    if (A.t >= A.wind && !A.done) { A.done = true; const y = groundAt(A.x, A.z, m.pos.y + 3); boom97(m, A.x, y, A.z, Y.swipe.R, Y.swipe.dmg, Y.swipe.edge, 'yuleSwipe', 12, 5); envHit15(A.x, y + 1.2, A.z, Y.swipe.R * 0.6, 90, 'earth', m); if (seen97(m)) sfx('bash', m.pos); }
    if (A.t >= A.wind + 0.5) m.act = null;
  } else if (A.k === 'laugh') {
    if (t && t.state === 'alive') monFace(m, t, dt, 2);
    if (A.t >= 1.4) m.act = null;
  } else if (A.k === 'flee') {
    if (A.t < A.wind) return;
    const moved = yuleWalk25(m, A.x, A.z, sp * Y.flee.k, dt, 4);
    if ((A.drop -= dt) <= 0) { A.drop = Y.flee.drop; sackDrop25(m); }
    if ((A.chk = (A.chk || 0) - dt) <= 0) { if (A.px !== undefined && hyp(m.pos.x - A.px, m.pos.z - A.pz) < 2.5) { const a = rnd(0, TAU), s = landSpot(m.pos.x + Math.cos(a) * 60, m.pos.z + Math.sin(a) * 60, 20, 30); if (s) { A.x = s.x; A.z = s.z; m.home = { x: s.x, z: s.z }; } } A.chk = 1.5; A.px = m.pos.x; A.pz = m.pos.z; }   /* (stuck: another way) */
    if (hyp(A.x - m.pos.x, A.z - m.pos.z) < 8 || A.t > A.wind + Y.flee.dur || (!moved && A.t > A.wind + 1)) m.act = null;
  }
}
/* the chest is his: it stands open and empty, and a present goes in his sack */
function rob25(m, c) {
  c.alive = false; c.openT = G.time; c.robbed25 = true; m.sack25.push({ k: 'chest', tier: c.tier });
  if (see66(c.x, c.z, 140)) { burst(c.x, c.y + 0.8, c.z, YCOL25.gold, 14, 3, 0.6, 0.18, -2); sfx('cackle', c); }
  const T = m.town25; if (T && !m.fed25.has(T)) m.fed25.add(T);
}
/* his hook: one thing off your belt (the rarest), a little hurt, and a pull toward him; a Ward Totem's dome stops it */
function snatch25(m, q) {
  const Y = YT25.snatch;
  if (!q || q.state !== 'alive' || hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z) > Y.R + 3 || domeBlock25(q, m) || !hasLOS(m.pos.x, m.pos.y + m.hitY, m.pos.z, q.pos.x, q.pos.y + 1.2, q.pos.z)) { if (seen97(m)) sfx('swing', m.pos); return false; }
  const B = q.belt25; let i = -1; for (let j = 0; j < 4; j++) if (B && B[j] && (i < 0 || ITEM25[B[j].k].w < ITEM25[B[i].k].w)) i = j;
  if (i >= 0) { const k = B[i].k; if (q.use25 && q.use25.i === i) q.use25 = null; beltTake25(q, i); m.sack25.push({ k: 'item', ik: k }); if (q.isPlayer) toast(`<span style="color:#ff8a7a">The Yule Thief snatched your ${ITEM25[k].name}!</span> — beat him and it falls from his sack`); }
  const dx = m.pos.x - q.pos.x, dz = m.pos.z - q.pos.z, L = hyp(dx, dz) || 1;
  damage(q, Y.dmg, m, 'yuleSnatch', q.pos.x, q.pos.y + 1.1, q.pos.z); knock60(q, dx / L * Y.yank, 3.5, dz / L * Y.yank);
  if (see66(q.pos.x, q.pos.z, 120)) { burst(q.pos.x, q.pos.y + 1.1, q.pos.z, YCOL25.red, 10, 3, 0.4, 0.14, 0); sfx('cackle', m.pos); }
  return i >= 0;
}
/* lumps of coal for the naughty: lobbed where you will be, they burst into embers that set you alight (PK.rock, coal25) */
function coal25(m, q, i) {
  const K = m.sc || 1, o = { x: m.pos.x + Math.sin(m.yaw) * 0.6 * K, y: m.pos.y + 2.6 * K, z: m.pos.z + Math.cos(m.yaw) * 0.6 * K }, g = 22, C = YT25.coal;
  const off = i ? (i % 2 ? 1 : -1) * rnd(2.5, 4.5) : 0, P = lead97(q, o, 18, 0.85), sx = Math.cos(m.yaw) * off, sz = -Math.sin(m.yaw) * off;
  const tx = P.x + sx, tz = P.z + sz, ty = groundAt(tx, tz, q.pos.y + 2), vy = Math.sqrt(2 * g * Math.max(2, ty - o.y + 4)), T = (vy + Math.sqrt(Math.max(0, vy * vy - 2 * g * (ty - o.y)))) / g, hx = tx - o.x, hz = tz - o.z, hd = hyp(hx, hz) || 1;
  const p = spawnProj(m, 'rock', 'yuleCoal', o, hx / hd, 0, hz / hd, hd / T, T + 1.5, C.dmg, 0.35, [0.1, 0.08, 0.08]); p.vy = vy; p.grav = g; p.R = C.R; p.land62 = { x: tx, y: ty, z: tz }; p.shade97 = T; p.coal25 = true;
  if (seen97(m)) sfx('swing', o);
}
/* a present that is not a present: it lands, shakes, its ribbon glows faster — and bursts */
function giftToss25(m, q, i) {
  const K = m.sc || 1, o = { x: m.pos.x + Math.sin(m.yaw) * 0.8 * K, y: m.pos.y + 1.6 * K, z: m.pos.z + Math.cos(m.yaw) * 0.8 * K };
  const P = lead97(q, o, 14, 0.7), a = i ? rnd(0, TAU) : 0, r = i ? rnd(2.5, 5) : 0, L = { k: 'bomb', x: o.x, y: o.y, z: o.z, vx: 0, vy: 0, vz: 0, fall: true, t: 0, lit: -1, by: m, tier: 4, yaw: rnd(0, TAU), spin: 0 };
  tossVel25(o, P.x + Math.cos(a) * r, P.y, P.z + Math.sin(a) * r, L); G.gifts25.push(L);
  if (seen97(m)) sfx('swing', o);
}
function giftBoom25(q) {
  const Y = YT25.gift, m = q.by;
  if (m) { boom97(m, q.x, q.y, q.z, Y.R, Y.d0, Y.d1, 'yuleGift', 10, 7); envHit15(q.x, q.y + 1, q.z, Y.R * 0.7, 120, 'fire', m); }
  if (see66(q.x, q.z, 160)) { confetti25(q.x, q.y + 0.6, q.z, 1); flash(q.x, q.y + 1, q.z, 9, [0.6, 1, 0.5], 1.8); sfx('giftpop', q); G.shake = Math.max(G.shake, clamp(1 - hyp(q.x - cam.x, q.z - cam.z) / 40, 0, 1) * 0.5); }
}
function confetti25(x, y, z, k) { for (const c of [YCOL25.red, YCOL25.white, YCOL25.gold, [0.3, 0.85, 0.4]]) burst(x, y, z, c, Math.round(14 * k), 6 * Math.sqrt(k), 1.1, 0.13, 5); }
/* the sack: a present tumbles out as he runs; all of it, and his own hoard, when he falls */
function sackDrop25(m) {
  const S = m.sack25, i = S.findIndex(e => e.k === 'chest'); if (i < 0 && !S.length) return;
  const e = S.splice(i >= 0 ? i : S.length - 1, 1)[0];
  if (e.k === 'chest') presentToss25(m, e.tier); else spawnItem25(e.ik, m.pos.x, m.pos.z, m.pos.y + 2.2, 1, true);
}
function presentToss25(m, tier) {
  const K = m.sc || 1, a = rnd(0, TAU), v = rnd(2.5, 5), L = { k: 'present', x: m.pos.x, y: m.pos.y + 2.2 * K, z: m.pos.z, vx: Math.cos(a) * v, vy: rnd(5, 8), vz: Math.sin(a) * v, fall: true, t: 0, lit: -1, tier, yaw: rnd(0, TAU), spin: 0 };
  G.gifts25.push(L);
}
function giftLand25(q) { G.chests16.push({ x: q.x, y: groundAt(q.x, q.z, q.y + 1), z: q.z, tier: q.tier, yaw: q.yaw + q.spin, prog: 0, alive: true, openT: -1, kind: 'chest', gift25: true }); }
function yuleSpill25(m) {   /* (monsterDeath) */
  const S = m.sack25; let n = 0;
  for (const e of S) { if (e.k === 'chest') { presentToss25(m, e.tier); n++; } else spawnItem25(e.ik, m.pos.x, m.pos.z, m.pos.y + 2, 1, true); }
  for (const t of YT25.hoard) { presentToss25(m, t); n++; }
  S.length = 0;
  if (see66(m.pos.x, m.pos.z, 200)) { confetti25(m.pos.x, m.pos.y + 3, m.pos.z, 2.5); sfx('jingle', m.pos); sfx('giftpop', m.pos); }
}

/* ---------- his body (unscaled: 2.4 m; drawn at 1.75×) ---------- */
function buildYule25() {
  if (LM25.ok) return; LM25.ok = true;
  const C = YCOL25;
  const back = setMat89(2512, [[C.skin, MAT89.skin], [C.skinD, MAT89.skin], [C.coat, MAT89.cloth], [C.coatD, MAT89.cloth], [C.gold, MAT89.gold], [C.belt, MAT89.leather], [C.red, MAT89.cloth], [C.white, MAT89.cloth], [C.capG, MAT89.cloth],
    [C.mouth, MAT89.skin], [C.teeth, MAT89.bone], [C.sack, MAT89.cloth], [C.sackD, MAT89.cloth], [C.rope, MAT89.cloth], [C.shoe, MAT89.leather], [C.pants, MAT89.cloth], [C.nail, MAT89.bone], [C.wood, MAT89.wood], [C.seat, MAT89.silk]], MAT89.cloth, MAT89.glow);
  try {
    const stripe = (a, b, w) => (i, j) => (Math.floor(i / (w || 1)) % 2 ? a : b);
    /* the body: a frock coat from the shoulders to mid-thigh, a belt and buckle, gold buttons, a high collar, a striped scarf, a strap for the sack */
    const b = new MB();
    b.lathe([[0.37, 0.72], [0.33, 0.86], [0.28, 1.0], [0.26, 1.08]], (i, j) => (j % 6 === 0 ? C.coatD : C.coat), { seg: 18, sz: () => 0.8 });
    loft97(b, [[1.06, 0.0, 0.26, 0.2, 0.21], [1.28, 0.01, 0.25, 0.2, 0.2], [1.48, 0.02, 0.28, 0.21, 0.2], [1.64, 0.0, 0.33, 0.22, 0.21], [1.74, -0.01, 0.32, 0.19, 0.19], [1.8, -0.02, 0.16, 0.12, 0.12]], C.coat, { axis: 'y', seg: 16, end1: 0.02 });
    for (const s of [-1, 1]) { b.push().t(s * 0.3, 1.72, -0.01).sphere(0.11, C.coat, { sx: 1.1, sy: 0.8, lat: 5, lon: 10 }).pop(); b.tube([[s * 0.12, 1.06, -0.19, 0.05], [s * 0.16, 0.86, -0.25, 0.06], [s * 0.18, 0.6, -0.27, 0.04]], C.coatD, { seg: 6 }); }   /* shoulders; the coat's two tails */
    b.push().t(0, 1.05, 0).lathe([[0.275, 0], [0.275, 0.075]], C.belt, { seg: 16, sz: () => 0.8 }).pop(); b.push().t(0, 1.05, 0.215).box(0.09, 0.075, 0.03, C.gold).pop();
    b.lathe([[0.385, 0.7], [0.395, 0.76], [0.37, 0.79]], C.white, { seg: 18, sz: () => 0.8, rf: a => 1 + 0.05 * Math.sin(a * 9) });   /* fluffy fur coat hem */
    b.tube([[0, 1.38, 0.205, 0.011], [0.09, 1.29, 0.2, 0.01], [0.16, 1.23, 0.16, 0.009]], C.gold, { seg: 4, e: 0.2 });   /* gold pocket-watch chain */
    for (let k = 0; k < 3; k++) b.push().t(0, 1.24 + k * 0.15, 0.205 - k * 0.004).sphere(0.022, C.gold, { lat: 3, lon: 6 }).pop();
    b.push().t(0, 1.74, 0).lathe([[0.17, 0], [0.19, 0.08], [0.2, 0.17]], C.capG, { seg: 14, a0: 2.2, a1: 7.2 }).pop();   /* the collar, open at the front */
    b.tube(Array.from({ length: 13 }, (_, i) => { const a = i / 12 * TAU; return [Math.sin(a) * 0.16, 1.8 + 0.01 * Math.sin(a * 2), Math.cos(a) * 0.13, 0.045]; }), stripe(C.red, C.white, 1), { seg: 6 });
    b.tube([[0.07, 1.78, 0.13, 0.04], [0.1, 1.62, 0.2, 0.038], [0.12, 1.42, 0.22, 0.035], [0.12, 1.3, 0.21, 0.03]], stripe(C.red, C.white, 1), { seg: 6 });
    b.tube([[-0.08, 1.8, -0.12, 0.04], [-0.14, 1.72, -0.3, 0.036], [-0.2, 1.62, -0.44, 0.03], [-0.24, 1.55, -0.56, 0.025]], stripe(C.red, C.white, 1), { seg: 6 });   /* (its end flying behind) */
    b.tube([[-0.28, 1.74, 0.08, 0.025], [-0.1, 1.45, 0.215, 0.025], [0.14, 1.18, 0.205, 0.025], [0.26, 1.08, 0.08, 0.025]], C.rope, { seg: 5 });   /* the sack's strap across the chest */
    b.tube([[-0.28, 1.74, -0.06, 0.025], [-0.05, 1.5, -0.215, 0.025], [0.12, 1.4, -0.22, 0.025]], C.rope, { seg: 5 });
    LM25.body = b.build();
    /* the head (pivot at the neck): a long hooked nose, ears like knife blades, a mean brow, a wide grin, eyes that glow; the nightcap's tail droops to a bell */
    const h = new MB();
    h.tube([[0, 0, 0, 0.075], [0, 0.12, 0.03, 0.07]], C.skin, { seg: 8 });
    h.push().t(0, 0.29, 0.04).sphere(0.2, C.skin, { sx: 0.92, sy: 1.1, sz: 1.0, lat: 8, lon: 14 }).pop();
    h.push().t(0, 0.15, 0.1).sphere(0.14, C.skin, { sx: 1.15, sy: 0.7, sz: 1.0, lat: 6, lon: 12 }).pop();
    h.push().t(0, 0.06, 0.17).rx(2.6).crystal(5, 0.05, 0.12, C.skinD, { e: 0 }).pop();   /* the pointed chin */
    h.tube([[0, 0.27, 0.2, 0.05], [0, 0.24, 0.31, 0.04], [0, 0.18, 0.39, 0.026], [0, 0.12, 0.41, 0.012], [0, 0.09, 0.4, 0.004]], C.skinD, { seg: 7 });
    for (const s of [-1, 1]) {
      h.push().t(s * 0.17, 0.3, 0.01).rz(-s * 1.15).rx(-0.15).s(1, 1, 0.42).crystal(5, 0.08, 0.38, C.skin, { e: 0 }).pop();
      h.push().t(s * 0.075, 0.305, 0.205).sphere(0.03, C.eye, { e: 1, lat: 3, lon: 6 }).pop();
      h.push().t(s * 0.085, 0.36, 0.2).rz(s * 0.45).box(0.11, 0.03, 0.05, C.skinD).pop();
    }
    h.push().t(0, 0.165, 0.185).sphere(0.1, C.mouth, { sx: 1.55, sy: 0.3, sz: 0.4, lat: 4, lon: 10 }).pop();
    for (let k = 0; k < 6; k++) { const x = (k - 2.5) * 0.04; h.push().t(x, 0.185, 0.215 - Math.abs(x) * 0.25).rx(Math.PI).crystal(3, 0.013, 0.04, C.teeth, { e: 0 }).pop(); }
    for (let k = 0; k < 4; k++) { const x = (k - 1.5) * 0.05; h.push().t(x, 0.145, 0.212 - Math.abs(x) * 0.25).crystal(3, 0.012, 0.03, C.teeth, { e: 0 }).pop(); }
    h.push().t(0, 0.41, 0.03).lathe([[0.205, 0], [0.215, 0.05], [0.2, 0.09]], C.white, { seg: 14 }).pop();   /* the cap's band */
    const cap = [[0, 0.46, 0.02, 0.19], [0, 0.56, 0.0, 0.165], [0, 0.66, -0.04, 0.135], [0, 0.75, -0.1, 0.105], [0, 0.8, -0.19, 0.08], [0, 0.8, -0.29, 0.06], [0, 0.75, -0.38, 0.045], [0, 0.66, -0.45, 0.034], [0, 0.56, -0.5, 0.026], [0, 0.47, -0.52, 0.018]];
    const capP = []; for (let i = 0; i < cap.length - 1; i++) for (let k = 0; k < 2; k++) { const f = k / 2, A = cap[i], B = cap[i + 1]; capP.push([lerp(A[0], B[0], f), lerp(A[1], B[1], f), lerp(A[2], B[2], f), lerp(A[3], B[3], f)]); } capP.push(cap[cap.length - 1]);
    h.tube(capP, stripe(C.capG, C.white, 2), { seg: 10 });
    h.push().t(0, 0.42, -0.52).sphere(0.06, C.gold, { lat: 5, lon: 10, sy: 1.1 }).pop(); h.push().t(0, 0.375, -0.52).sphere(0.025, C.belt, { lat: 3, lon: 6 }).pop();   /* the bell */
    LM25.head = h.build();
    /* arms: a sleeve with a gold cuff, a bony hand of long fingers */
    const ua = new MB(); ua.tube([[0, 0.02, 0, 0.09], [0, -0.22, 0.01, 0.083], [0, -0.42, 0, 0.074]], C.coat, { seg: 9 }); LM25.uarm = ua.build();
    const fa = new MB(); fa.tube([[0, 0.01, 0, 0.074], [0, -0.2, 0.01, 0.07], [0, -0.36, 0.01, 0.075]], C.coat, { seg: 9 });
    fa.push().t(0, -0.37, 0.01).lathe([[0.08, 0], [0.083, 0.04]], C.gold, { seg: 9 }).pop();
    fa.push().t(0, -0.46, 0.02).sphere(0.055, C.skin, { sx: 0.85, sy: 1.15, sz: 0.6, lat: 5, lon: 8 }).pop();
    for (let k = 0; k < 4; k++) { const x = (k - 1.5) * 0.026; fa.tube([[x, -0.5, 0.025, 0.017], [x * 1.25, -0.6, 0.05, 0.014], [x * 1.3, -0.67, 0.085, 0.01], [x * 1.25, -0.7, 0.12, 0.004]], k % 3 ? C.skin : C.skinD, { seg: 5 }); }
    fa.tube([[0.05, -0.45, 0.05, 0.016], [0.07, -0.51, 0.09, 0.012], [0.06, -0.54, 0.12, 0.004]], C.skin, { seg: 5 });
    LM25.farm = fa.build();
    /* legs: dark breeches, candy-striped stockings, long shoes curled up at the toe with a bell */
    const th = new MB(); th.tube([[0, 0.02, 0, 0.11], [0, -0.24, 0.02, 0.095], [0, -0.48, 0.01, 0.075]], C.pants, { seg: 9 }); LM25.thigh = th.build();
    const sh = new MB(); sh.tube(Array.from({ length: 9 }, (_, i) => [0, -i * 0.058, -0.01 * Math.sin(i * 0.4), 0.068 - i * 0.003]), stripe(C.red, C.white, 1), { seg: 8 }); LM25.shin = sh.build();
    const ft = new MB(); ft.tube([[0, 0.02, -0.04, 0.06], [0, -0.03, 0.08, 0.058], [0, -0.04, 0.22, 0.045], [0, -0.02, 0.34, 0.03], [0, 0.04, 0.41, 0.018], [0, 0.1, 0.4, 0.008]], C.shoe, { seg: 8 });
    ft.push().t(0, 0.1, 0.39).sphere(0.025, C.gold, { lat: 3, lon: 6 }).pop(); LM25.foot = ft.build();
    /* the crook (pivot at the grip; its shaft up +y, the hook curling forward to +z): candy-striped */
    const cp = []; for (let i = 0; i <= 18; i++) cp.push([0, -0.8 + i * 0.105, 0, 0.034]);
    for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI; cp.push([0, 1.09 + Math.sin(a) * 0.19, 0.19 - Math.cos(a) * 0.19, 0.034]); }
    cp.push([0, 0.98, 0.38, 0.03]); cp.push([0, 0.92, 0.37, 0.02]);
    const ck = new MB(); ck.tube(cp, stripe(C.red, C.white, 1), { seg: 7 }); LM25.crook = ck.build();
    /* the sack (pivot at its neck; it hangs behind and below): lumpy burlap, a rope tie, presents peeping out */
    const sk = new MB();
    sk.lathe([[0.0, -0.62], [0.24, -0.58], [0.37, -0.42], [0.41, -0.2], [0.37, 0.0], [0.24, 0.14], [0.1, 0.22], [0.085, 0.25]], (i, j) => ((i + j) % 5 === 0 ? C.sackD : C.sack), { seg: 14, rf: (a, y) => 1 + 0.07 * Math.sin(a * 3 + y * 5), oz: () => -0.05 });
    sk.push().t(0, 0.22, -0.05).lathe([[0.1, 0], [0.105, 0.03]], C.rope, { seg: 10 }).pop();
    sk.push().t(0, 0.25, -0.05).lathe([[0.085, 0], [0.15, 0.08], [0.14, 0.12]], C.sack, { seg: 10, rf: (a) => 1 + 0.15 * Math.sin(a * 5) }).pop();
    sk.push().t(-0.03, 0.33, -0.04).ry(0.4).rz(0.25).box(0.13, 0.11, 0.13, PAPER25[1][0]).pop(); sk.push().t(-0.03, 0.39, -0.04).ry(0.4).rz(0.25).box(0.14, 0.02, 0.03, PAPER25[1][1]).pop();
    sk.push().t(0.06, 0.31, -0.08).ry(-0.3).rz(-0.35).box(0.1, 0.12, 0.1, PAPER25[2][0]).pop(); sk.push().t(0.06, 0.37, -0.08).ry(-0.3).rz(-0.35).box(0.11, 0.02, 0.025, PAPER25[2][1]).pop();
    LM25.sack = sk.build();
    /* the sleigh (unscaled: 3.2 m long): red lacquer, gold trim, runners curled at the front, frost-blue light under them */
    const sl = new MB();
    loft97(sl, [[-1.35, 0.78, 0.68, 0.42, 0.34], [-0.8, 0.72, 0.72, 0.4, 0.36], [0.2, 0.66, 0.7, 0.32, 0.34], [0.85, 0.66, 0.6, 0.36, 0.3], [1.25, 0.82, 0.42, 0.42, 0.24], [1.45, 1.05, 0.2, 0.3, 0.12]], C.wood, { seg: 16, end0: 0.05, end1: 0.08 });
    for (const s of [-1, 1]) {
      sl.tube([[s * 0.7, 0.86, -1.3, 0.035], [s * 0.73, 0.86, 0.2, 0.035], [s * 0.6, 0.9, 0.95, 0.035], [s * 0.35, 1.2, 1.4, 0.03]], C.gold, { seg: 6 });   /* the trim */
      sl.tube([[s * 0.6, 0, -1.5, 0.05], [s * 0.6, 0, 1.2, 0.05], [s * 0.6, 0.12, 1.55, 0.048], [s * 0.6, 0.42, 1.72, 0.045], [s * 0.6, 0.66, 1.6, 0.04], [s * 0.6, 0.62, 1.42, 0.035], [s * 0.6, 0.48, 1.45, 0.03]], C.gold, { seg: 7 });   /* a runner */
      sl.tube([[s * 0.6, -0.05, -1.4, 0.03], [s * 0.6, -0.05, 1.2, 0.03]], C.frost, { seg: 5, e: 1 });
      for (const z of [-1.0, 0.0, 0.9]) sl.push().t(s * 0.6, 0, z).cyl(6, 0.035, 0.035, 0.42, C.gold).pop();
    }
    sl.push().t(0, 0.95, -0.85).box(1.1, 0.12, 0.6, C.seat).pop(); sl.push().t(0, 1.05, -1.18).box(1.1, 0.55, 0.12, C.seat).pop();   /* the seat and its back */
    sl.push().t(0.1, 1.25, -0.2).sphere(0.42, C.sack, { sy: 0.85, lat: 6, lon: 10 }).pop();
    for (const [x, y, z, s, t] of [[-0.35, 1.12, 0.45, 0.32, 1], [0.38, 1.1, 0.5, 0.28, 3], [-0.1, 1.08, 0.95, 0.24, 2]]) { sl.push().t(x, y, z).ry(x).box(s, s, s, PAPER25[t][0]).pop(); sl.push().t(x, y + s * 0.5, z).ry(x).box(s * 1.04, 0.03, s * 0.18, PAPER25[t][1]).pop(); }
    LM25.sleigh = sl.build();
  } finally { Object.assign(MB89, back); }
  /* presents (the world's program: drawLoot56) — a box in paper and two ribbons; a lid with a bow */
  for (let t = 1; t <= 4; t++) {
    const P = PAPER25[t], g = new MB(() => 0.5), w = 0.62, hgt = 0.48;
    g.box(w, hgt, w, P[0], { vary: 0.03 }); g.push().t(0, -0.005, 0).box(w * 0.16, hgt + 0.01, w + 0.012, P[1], { e: t === 4 ? 0.8 : 0.1 }).pop(); g.push().t(0, -0.005, 0).box(w + 0.012, hgt + 0.01, w * 0.16, P[1], { e: t === 4 ? 0.8 : 0.1 }).pop();
    const B = g.build(true); B.c = [0, 0, 0]; B.out = inflate56(B.cpu, 0.03); LM25['gift' + t] = B;
    const l = new MB(() => 0.5); l.box(w + 0.04, 0.09, w + 0.04, P[0]); l.push().t(0, -0.005, 0).box(w * 0.17, 0.1, w + 0.05, P[1], { e: t === 4 ? 0.8 : 0.1 }).pop(); l.push().t(0, -0.005, 0).box(w + 0.05, 0.1, w * 0.17, P[1], { e: t === 4 ? 0.8 : 0.1 }).pop();
    for (const s of [-1, 1]) l.push().t(s * 0.09, 0.15, 0).rz(-s * 0.55).sphere(0.08, P[1], { sx: 1.3, sy: 0.6, sz: 0.55, lat: 4, lon: 8, e: t === 4 ? 0.8 : 0.1 }).pop();
    l.push().t(0, 0.12, 0).sphere(0.045, P[1], { lat: 3, lon: 6, e: t === 4 ? 0.8 : 0.1 }).pop();
    const Ld = l.build(true); Ld.c = [0, 0, 0]; Ld.out = inflate56(Ld.cpu, 0.03); LM25['lid' + t] = Ld;
  }
}
/* the pose for what he does (radians): lean, crouch, twist, sway, head, hyaw; arms [left (+x), right (-x, the crook)]: aX (a raise forward is negative), aZ, el (the elbow); wrist (the crook's tilt) */
function yulePose25(m) {
  const a = m.anim, A = m.act, sp = hyp(m.kv.x, m.kv.z), mv = clamp(sp / 6, 0, 1.2), run = !!(A && A.k === 'flee' && A.t >= A.wind);
  const P = { lean: 0.32 + 0.12 * mv + (run ? 0.25 : 0), crouch: 0, twist: 0, sway: 0, head: 0.04, hyaw: Math.sin(a * 0.6) * 0.45 * (1 - Math.min(1, mv)), aX: [-0.7, -0.45], aZ: [0.12, 0.1], el: [1.7, 1.3], wrist: 0, mv, run, ph: a * (run ? 10 : 6.5) };
  if (mv < 0.15) { const r = Math.sin(a * 7) * 0.12; P.aX[0] = -0.85 + r; P.el[0] = 1.85 - r; P.aZ[0] = -0.3; }   /* standing: he rubs his hands, scheming */
  else { const s = Math.sin(P.ph); P.aX[0] = -0.25 - s * (run ? 0.6 : 0.35) * Math.min(1, mv); P.el[0] = run ? 1.5 : 0.95; P.aX[1] = -0.45 + s * 0.22 * Math.min(1, mv); }
  if (run) P.hyaw = Math.sin(a * 1.7) > 0.6 ? 1.1 : 0;   /* (a look back over his shoulder) */
  if (!A) return P;
  const pre = A.t < A.wind ? clamp(A.t / A.wind, 0, 1) : 1, aft = Math.max(0, A.t - A.wind), e = k => 1 - Math.pow(1 - k, 3);
  if (A.k === 'rob') {
    if (A.t < A.wind) { P.lean = 0.35 + 0.7 * e(pre); P.crouch = 0.22 * e(pre); P.aX[0] = -0.4 - 1.0 * e(pre); P.el[0] = 0.3; P.head = 0.35 * pre; }
    else { const k = clamp(aft / 0.5, 0, 1); P.lean = 1.05 - 0.65 * k; P.crouch = 0.22 * (1 - k); P.aX[0] = -1.4 - 1.5 * e(k); P.el[0] = 0.3 + 1.5 * k; P.head = 0.35 - 0.45 * k; }
  } else if (A.k === 'snatch') {
    if (A.t < A.wind) { P.aX[1] = -0.45 - 2.45 * e(pre); P.el[1] = 1.3 - 0.4 * pre; P.lean = 0.32 - 0.3 * pre; P.head = -0.15 * pre; P.wrist = -0.4 * pre; }
    else { const k = clamp(aft / 0.12, 0, 1), bk = clamp((aft - 0.45) / 0.35, 0, 1); P.aX[1] = lerp(lerp(-2.9, -1.8, e(k)), -0.45, bk); P.el[1] = lerp(lerp(0.9, 0.05, k), 1.3, bk); P.wrist = 1.45 * k * (1 - bk); P.lean = lerp(0.02 + 0.22 * k, 0.32, bk);   /* (lunging, the crook held level at its mark) */ }
  } else if (A.k === 'coal') {
    if (A.t < A.wind) { P.aX[0] = -0.7 - 2.1 * e(pre); P.el[0] = 1.9; P.lean = 0.32 - 0.25 * pre; P.twist = 0.35 * pre; }
    else { const k = ((aft % YT25.coal.gap) / YT25.coal.gap); P.aX[0] = lerp(-2.8, -1.0, e(k)); P.el[0] = lerp(1.9, 0.2, k); P.lean = 0.15 + 0.3 * k; P.twist = lerp(0.35, -0.3, k); }
  } else if (A.k === 'gift') {
    if (A.t < A.wind) { P.aX[0] = -0.7 + 1.2 * e(pre); P.el[0] = 0.4; P.lean = 0.32 + 0.25 * pre; P.crouch = 0.12 * pre; }
    else { const k = clamp(aft / 0.25, 0, 1); P.aX[0] = lerp(0.5, -1.9, e(k)); P.el[0] = 0.3; P.lean = 0.57 - 0.3 * k; P.crouch = 0.12 * (1 - k); }
  } else if (A.k === 'swipe') {
    if (A.t < A.wind) { P.twist = 0.9 * e(pre); P.aX[1] = -1.35; P.el[1] = 0.7; P.aZ[1] = 0.6 * pre; P.wrist = 1.1 * pre; P.crouch = 0.1 * pre; }
    else { const k = clamp(aft / 0.14, 0, 1), bk = clamp((aft - 0.2) / 0.3, 0, 1); P.twist = lerp(lerp(0.9, -0.9, e(k)), 0, bk); P.aX[1] = lerp(-1.45, -0.45, bk); P.el[1] = lerp(0.3, 1.3, bk); P.aZ[1] = lerp(0.6, 0.1, bk); P.wrist = lerp(1.3, 0, bk); P.crouch = 0.1 * (1 - bk); }
  } else if (A.k === 'laugh') {
    const k = Math.min(1, A.t / 0.25) * Math.min(1, (1.4 - A.t) / 0.3); P.head = -0.5 * k; P.lean = 0.32 - 0.35 * k; P.sway = Math.sin(a * 26) * 0.05 * k; P.aX[0] = P.aX[1] = -0.35; P.el[0] = P.el[1] = 1.9 * k + 1.0 * (1 - k); P.crouch = Math.abs(Math.sin(a * 13)) * 0.04 * k;
  } else if (A.k === 'flee' && A.t < A.wind) { P.crouch = 0.2 * pre; P.lean = 0.6 * pre + 0.32 * (1 - pre); }
  return P;
}
const _yb25 = M4.create(), _ym25 = M4.create(), _yt25 = M4.create();
/* his body's frame (out) and his crook's (crook): what the draw uses, and where the hook flies from */
function yuleFrame25(m, P, out, crook) {
  M4.ident(out); M4.translate(out, m.pos.x, m.pos.y, m.pos.z); M4.rotY(out, m.yaw); const K = m.sc || 1; M4.scale(out, K, K, K);
  const bob = (P.run ? Math.abs(Math.sin(P.ph)) * 0.09 : Math.abs(Math.sin(P.ph)) * 0.05 * Math.min(1, P.mv)) + Math.sin(m.anim * 1.6) * 0.008;
  M4.translate(out, 0, bob - P.crouch + 1.02, 0); M4.rotY(out, P.twist); M4.rotX(out, P.lean); M4.rotZ(out, P.sway + Math.sin(P.ph) * 0.03 * Math.min(1, P.mv)); M4.translate(out, 0, -1.02, 0);
  if (crook) { crook.set(out); M4.translate(crook, -0.31, 1.7, 0); M4.rotX(crook, P.aX[1]); M4.rotZ(crook, P.aZ[1]); M4.translate(crook, 0, -0.42, 0); M4.rotX(crook, -P.el[1]); M4.translate(crook, 0, -0.5, 0.03); M4.rotX(crook, Math.PI / 2 + P.wrist); }
  return bob;
}
function drawYule25(m, u) {
  buildYule25();
  const P = yulePose25(m), mv = Math.min(1, P.mv), ph = P.ph, body = _yb25, up = (M, mesh) => { gl.uniformMatrix4fv(u.uModel, false, M); drawMesh(mesh); };
  const bob = yuleFrame25(m, P, body, null); monBase(m);
  up(body, LM25.body);
  for (const s of [1, -1]) {   /* legs, from the ground frame at the hips: high, sneaking steps */
    const p = s > 0 ? 0 : Math.PI, sw = Math.sin(ph + p) * (P.run ? 0.85 : 0.5) * mv, lift = Math.max(0, Math.cos(ph + p)) * (P.run ? 1.3 : 1.0) * mv;
    TM.set(MTM); M4.translate(TM, s * 0.14, 1.02 + bob - P.crouch, 0); M4.rotX(TM, -sw - P.crouch * 1.2 - 0.05); up(TM, LM25.thigh);
    M4.translate(TM, 0, -0.48, 0.01); M4.rotX(TM, 0.1 + lift * 0.9 + P.crouch * 2.2); up(TM, LM25.shin);
    M4.translate(TM, 0, -0.47, 0); M4.rotX(TM, -0.05 - lift * 0.3 - P.crouch * 1.0 + sw * 0.25); up(TM, LM25.foot);
  }
  for (const s of [1, -1]) {   /* arms: the left (+x) free, the right (-x) with the crook */
    const i = s > 0 ? 0 : 1; TM.set(body); M4.translate(TM, s * 0.31, 1.7, 0); M4.rotX(TM, P.aX[i]); M4.rotZ(TM, s * P.aZ[i]); up(TM, LM25.uarm);
    M4.translate(TM, 0, -0.42, 0); M4.rotX(TM, -P.el[i]); up(TM, LM25.farm);
    if (i) { M4.translate(TM, 0, -0.5, 0.03); M4.rotX(TM, Math.PI / 2 + P.wrist); up(TM, LM25.crook); }
  }
  TM.set(body); M4.translate(TM, 0, 1.8, 0.03); M4.rotX(TM, P.head - P.lean * 0.5); M4.rotY(TM, P.hyaw); up(TM, LM25.head);
  const n = m.sack25 ? m.sack25.length : 0, k = 0.7 + 0.07 * Math.min(n, 8);
  TM.set(body); M4.translate(TM, 0.05, 1.62, -0.22); M4.rotX(TM, -0.2 + Math.sin(ph * 2) * (P.run ? 0.14 : 0.05) * mv); M4.rotZ(TM, 0.16); M4.scale(TM, k, k, k); up(TM, LM25.sack);
}
/* the sleigh and him in it (the characters' program: 1250, after the portals) */
function drawSleigh25(u, far) {
  const S = G.sleigh25; if (!S || hyp(S.x - cam.x, S.z - cam.z) > far + 220) return;
  if (typeof inFrust99 === 'function' && !inFrust99(S.x, S.y, S.z, 18)) return;
  buildYule25(); const Y = YT25.sleigh;
  M4.ident(TM); M4.translate(TM, S.x, S.y, S.z); M4.rotY(TM, Math.atan2(S.ux, S.uz)); M4.rotZ(TM, Math.sin(S.t * 1.3) * 0.06); M4.rotX(TM, S.dropped ? -0.12 : 0.04 * Math.sin(S.t * 0.9)); M4.scale(TM, Y.sc, Y.sc, Y.sc);
  gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM25.sleigh);
  if (!S.dropped) drawYule25(S.rider, u);
}
/* presents: in the air, on the ground (a chest: gift25), and his gift bombs (the world's program: drawLoot56) */
function drawGifts25(u) {
  if (!LM25.ok) { if (!(G.gifts25 && G.gifts25.length) && !(G.chests16 || []).some(c => c.gift25)) return; buildYule25(); }
  for (const q of G.gifts25 || []) {
    if (typeof inFrust99 === 'function' && !inFrust99(q.x, q.y + 0.4, q.z, 2.5)) continue;
    const t = q.tier || 1, lit = q.k === 'bomb' && q.lit >= 0 ? (q.t - q.lit) / YT25.gift.fuse : 0, sh = lit ? Math.sin(G.time * (30 + 40 * lit)) * 0.05 * (0.3 + lit) : 0, s = q.k === 'bomb' ? 0.85 : 1, y = q.y + (q.fall ? 0.24 : 0);
    const rim = q.k === 'bomb' ? (k => [0.35 * k, 0.9 * k, 0.3 * k])(0.4 + 0.6 * Math.abs(Math.sin(G.time * (4 + 18 * lit)))) : null;
    drawPiece56(u, LM25['gift' + t], q.x + sh, y, q.z, q.yaw + q.spin, s, rim); drawPiece56(u, LM25['lid' + t], q.x + sh, y + 0.48 * s, q.z, q.yaw + q.spin, s, rim);
  }
  for (const c of G.chests16 || []) {
    if (!c.gift25 || !near18(c.x, c.z, 140)) continue;
    if (typeof inFrust99 === 'function' && !inFrust99(c.x, c.y + 0.6, c.z, 2.5)) continue;
    const t = c.tier || 1, ok = c.openT < 0, k = ok ? 0 : clamp((G.time - c.openT) / 0.7, 0, 1);
    drawPiece56(u, LM25['gift' + t], c.x, c.y, c.z, c.yaw, 1.1, null);
    const lx = c.x + Math.sin(c.yaw + 1.2) * 0.9 * k, lz = c.z + Math.cos(c.yaw + 1.2) * 0.9 * k, ly = ok ? c.y + 0.53 : lerp(c.y + 0.53, groundAt(lx, lz, c.y + 1), k) + Math.sin(k * Math.PI) * 1.4;
    drawPiece56(u, LM25['lid' + t], lx, ly, lz, c.yaw + k * 5, 1.1, null);
  }
}
/* the look in the effects pass: the sleigh's frost trail, the hook in flight, a glint as he winds up, the bombs' fuses, the presents' sparkle */
function fxEvent25(far) {
  const S = G.sleigh25;
  if (S && near18(S.x, S.z, far + 220)) {
    const n = S.tr.length / 3; for (let i = 0; i < n; i++) { const k = (i + 1) / n, x = S.tr[i * 3], y = S.tr[i * 3 + 1], z = S.tr[i * 3 + 2]; sprite(x, y, z, 0.5 + 1.6 * k, 0.65, 0.9, 1, 0.12 + 0.4 * k * k); if (i % 4 === 0) sprite(x, y - 0.4, z, 0.25, 1, 1, 1, 0.6 * k); }
    sprite(S.x, S.y, S.z, 6, 0.6, 0.9, 1, 0.12);
  }
  for (const m of G.mons) {
    if (m.kind !== 'yule' || m.state !== 'alive' || m.dist > far) continue; const A = m.act;
    if (A && A.k === 'snatch') {
      const P = yulePose25(m), Mc = _ym25; yuleFrame25(m, P, _yt25, Mc); const tip = { x: 0, y: 0, z: 0 }; xf(Mc, 0, 1.1, 0.36, tip);
      if (A.t < A.wind) { const k = A.t / A.wind; sprite(tip.x, tip.y, tip.z, 0.7 + 1.6 * k, 1, 0.95, 0.75, 0.45 + 0.45 * k * (0.5 + 0.5 * Math.sin(G.time * 24))); sprite(tip.x, tip.y, tip.z, 0.3, 1, 1, 1, 0.9); }   /* (a glint on the hook: it is coming) */
      else if (A.q && A.t < A.wind + 0.55) {   /* the hooked line out to its mark and back */
        const q = A.q, out = clamp((A.t - A.wind) / YT25.snatch.fly, 0, 1), back = clamp((A.t - A.wind - YT25.snatch.fly) / 0.35, 0, 1), f = out * (1 - back), hx = lerp(tip.x, q.pos.x, f), hy = lerp(tip.y, q.pos.y + 1.2, f), hz = lerp(tip.z, q.pos.z, f);
        beam(tip.x, tip.y, tip.z, hx, hy, hz, 0.13, 0.95, 0.95, 0.9, 0.95, 0, 1, true); beam(tip.x, tip.y, tip.z, hx, hy, hz, 0.4, 1, 0.85, 0.5, 0.25, 0, 1);
        for (let i = 1; i < 6; i++) { const f2 = i / 6; sprite(lerp(tip.x, hx, f2), lerp(tip.y, hy, f2), lerp(tip.z, hz, f2), 0.22, 1, 0.95, 0.7, 0.7); }
        sprite(hx, hy, hz, 0.8, 1, 0.35, 0.3, 0.9); sprite(hx, hy, hz, 0.3, 1, 1, 1, 1);
        if (A.got && back > 0) sprite(hx, hy + 0.1, hz, 0.35, 1, 0.85, 0.4, 0.95);   /* (what he took, flying back to him) */
      }
    }
    if (m.sack25 && m.sack25.length && FXR18() < 0.15) { const K = m.sc || 1; sprite(m.pos.x - Math.sin(m.yaw) * 0.5 * K + fxr83(-0.4, 0.4) * K, m.pos.y + 2.5 * K + fxr83(0, 0.6) * K, m.pos.z - Math.cos(m.yaw) * 0.5 * K + fxr83(-0.4, 0.4) * K, 0.25, 1, 0.88, 0.45, 0.9); }
  }
  for (const q of G.gifts25 || []) if (q.k === 'bomb' && q.lit >= 0 && near18(q.x, q.z, 140)) { const k = (q.t - q.lit) / YT25.gift.fuse; sprite(q.x, q.y + 0.4, q.z, 1 + 1.8 * k, 0.45, 1, 0.4, (0.15 + 0.45 * k) * (0.6 + 0.4 * Math.sin(G.time * (8 + 30 * k)))); if (FXR18() < 0.3 + k) sprite(q.x + fxr83(-0.4, 0.4), q.y + 0.6 + fxr83(0, 0.4), q.z + fxr83(-0.4, 0.4), 0.18, 1, 1, 0.7, 0.9); }
  for (const c of G.chests16 || []) if (c.gift25 && c.alive && near18(c.x, c.z, 90) && FXR18() < 0.2) sprite(c.x + fxr83(-0.4, 0.4), c.y + 0.7 + fxr83(0, 0.5), c.z + fxr83(-0.4, 0.4), 0.2, 1, 0.92, 0.6, 0.8);
}
//# sourceURL=game/8-bots/0795_yule-thief-holiday-event.js
