/* ===== 0480_shared-by-the-royale-and.js · 8 Bots & Monsters ===== */ 'use strict';
/* ===== shared by the Royale and Siege bots: dodging dangers and steering around walls ===== */
/* the spell clouds a bot steps out of */
const ZDODGE = { lava: 1 };   /* (the only zone left to step out of is a boss eruption's lava) */
/* a black hole's pull a bot is in (the nearest, once it has seen it: its reaction) — { E, d, ux, uz } or null */
function bhIn98(b, ai) {
  if (!G.p66 || !G.p66.length) return null; let best = null;
  for (const E of G.p66) {
    if (E.k !== 'arcUlt76' || !E.dg76 || E.m === b || ally(E.m, b) || E.t < 0.35 - 0.25 * ai.skill || Math.abs(b.pos.y - E.y) > 10) continue;
    const dx = b.pos.x - E.x, dz = b.pos.z - E.z, d = hyp(dx, dz); if (d > BH97.R + 0.5 || (best && d >= best.d)) continue;
    best = { E, d, ux: d > 0.1 ? dx / d : Math.sin(b.yaw), uz: d > 0.1 ? dz / d : Math.cos(b.yaw) };
  }
  return best;
}
/* ... and what it does: flies out when its mana carries it */
function bhAct98(b, ai, H) {
  const B = BH97, F = fly40(b), need = F.cost * Math.max(0, B.R + 1 - H.d) / B.flyNet + 10;
  if (b.flying || (b.mana >= need && !(b.flyLock66 > G.time))) { if (b.onGround) b.in.jump = true; else b.in.fly = true; return; }
  if (canDash99(b, 12) && H.d + BLINK_D * clamp((b.stamina || 0) / STAM.cost, 0, 1) > B.R + 1.5) blinkMage(b, H.ux, H.uz);
}
/* push the wanted direction D (x, z) away from a danger at (cx, cz) with radius R */
function dodgeFrom(b, D, cx, cz, R) { const ex = b.pos.x - cx, ez = b.pos.z - cz, ed = hyp(ex, ez); if (ed > R + 1.5) return; const ux = ed > 0.1 ? ex / ed : Math.sin(b.yaw), uz = ed > 0.1 ? ez / ed : Math.cos(b.yaw); D.x = D.x * 0.35 + ux * 1.6; D.z = D.z * 0.35 + uz * 1.6; D.sprint = true; D.dodged = true; }
/* every danger a bot can see (modern spell hazards, boss beams/charges/cones, falling bombs, heavy bolts); skilled bots react sooner. */
function dodgeDangers(b, ai, D) {
  const sk = ai.skill, foe = o => o !== b && !ally(o, b), dg = (x, z, R) => dodgeFrom(b, D, x, z, R);
  const dgLine = (ox, oz, fx, fz, len, halfW) => {
    const rx = b.pos.x - ox, rz = b.pos.z - oz, s = rx * fx + rz * fz;
    if (s < -1 || s > len) return;
    const lat = rx * fz - rz * fx; if (Math.abs(lat) > halfW + 1.5) return;
    const sd = lat >= 0 ? 1 : -1; D.x = D.x * 0.3 + fz * sd * 1.6; D.z = D.z * 0.3 - fx * sd * 1.6; D.sprint = true; D.dodged = true;
  };
  for (const E of G.erupts) if (foe(E.owner) && E.t >= 0.25 - 0.15 * sk) dg(E.x, E.z, 4.5);
  for (const q of G.minis) if (foe(q.owner) && q.t > -0.3) dg(q.x, q.z, q.R);
  for (const s of G.slams) if (foe(s.owner)) dg(s.x, s.z, s.R);
  for (const f of G.fire97 || []) if (foe(f.owner)) dg(f.x, f.z, f.R + 0.6);   /* (burning ground) */
  for (const g of G.gifts25 || []) if (g.k === 'bomb' && g.by && foe(g.by)) dg(g.x, g.z, (typeof YT25 !== 'undefined' ? YT25.gift.R : 5.5) + 0.8);   /* (Yule Thief gift bombs) */
  for (const Z of G.zones) if (foe(Z.owner) && ZDODGE[Z.k] && Z.t >= 0.55 - 0.4 * sk && Math.abs(b.pos.y - Z.y) < 6) dg(Z.x, Z.z, Z.R);
  /* marked strikes, element ultimates, tornadoes, waves, quicksand, ice spikes, elemental ground scars */
  for (const E of G.p66 || []) {
    if (E.t >= E.life && E.life !== undefined) continue;
    const own = E.m || E.by, h = Math.abs(b.pos.y - (E.y || b.pos.y));
    if (E.dg76 && foe(E.m) && E.t >= 0.35 - 0.25 * sk && h < 9) dg(E.x, E.z, E.R || 6);
    else if (E.k === 'tor78' && foe(E.m) && h < 16) dg(E.x, E.z, (E.R1 || E.R || 7) + 2.5);
    else if (E.k === 'mini19' && foe(E.m) && h < 8) dg(E.x, E.z, 3.8);
    else if (E.k === 'wave88' && foe(E.m) && h < 10) dgLine(E.x, E.z, E.dx || 0, E.dz || 1, 14, (E.W || 6) * 0.65);
    else if (E.k === 'qsand88' && foe(E.m) && h < 6) dg(E.x, E.z, (E.R || 7) + 0.8);
    else if (E.k === 'iceF89' && foe(E.m) && E.sp && h < 5) dg(E.x, E.z, (E.R || 9) * 0.9);
    else if ((E.k === 'tstorm88' || E.k === 'zeus88' || E.k === 'sunbeam88') && foe(E.m) && h < 12) dg(E.x, E.z, (E.R || 4.5) + 0.8);
    else if (E.k === 'jsword89' && foe(E.m) && !E.hit && h < 10) dg(E.x, E.z, 3.2);
    else if (h < 2.6 && E.k === 'gnd28' && (E.g === 'burn' || E.g === 'zap' || E.g === 'rot') && (!own || foe(own))) dg(E.x, E.z, (E.R || 3) + 0.5);
  }
  /* world boss telegraphed lanes & flame cones */
  for (const m of G.mons) {
    if (!m.isBoss || m.state !== 'alive' || !foe(m) || m.dist > 95) continue;
    const fx = Math.sin(m.yaw), fz = Math.cos(m.yaw);
    if (m.kind === 'beast' && m.act && m.act.k === 'charge') dgLine(m.pos.x, m.pos.z, Math.sin(m.act.yaw), Math.cos(m.act.yaw), 36, (m.hitR || 3) * 0.9);
    else if (m.kind === 'demon' && m.act && m.act.k === 'beam') dgLine(m.pos.x, m.pos.z, fx, fz, 54, 4.2);
    else if (m.kind === 'dragon' && (m.phase === 'inhale' || m.phase === 'breath')) dgLine(m.pos.x, m.pos.z, fx, fz, 38, 8.5);
  }
  /* incoming slow/heavy projectiles (boulders, boss fireballs) from any foe */
  for (const q of G.proj) {
    if (!q.owner || !foe(q.owner) || (q.k !== 'rock' && (q.R || 0) < 1.9)) continue;
    const dx = b.pos.x - q.x, dz = b.pos.z - q.z; if (dx * dx + dz * dz > 625) continue;
    const sp = hyp(q.vx, q.vz) || 1; dgLine(q.x, q.z, q.vx / sp, q.vz / sp, 22, (q.R || 2.2) + 0.5);
  }
  for (const T of BURN15) if ((!T.by || foe(T.by)) && Math.abs(b.pos.y - T.y) < 4) dg(T.x, T.z, 2.6 * T.s + 0.4);   /* (v2.16: a burning tree) */
  for (const S of BURNH76) if (S.f76.st === 1 && (!S.f76.by || foe(S.f76.by)) && Math.abs(b.pos.y - S.o.y) < 5) dg(S.o.x, S.o.z, S.br * 0.8 + 0.4);   /* (v2.18: a burning house) */
}
/* turn the wanted direction D (unit length) aside when a wall or building is right ahead */
function steerAround(b, D) {
  if (FF88.discs.length) roundFF88(b, D);   /* (round the Frostfang's ice: 1880) */
  if (lairSteer88(b, D)) return;   /* (in and out of the Dark Mage's lairs: 1870) */
  const px = b.pos.x + D.x * 2.2, pz = b.pos.z + D.z * 2.2; let hit = null;
  forCols(px, pz, 1.2, c => { if (c.top > b.pos.y + STEP && c.bot < b.pos.y + 1.9 && insideCol(c, px, pz, 0.6)) { hit = c; return true; } });
  if (hit) { const side = ((hit.x - b.pos.x) * D.z - (hit.z - b.pos.z) * D.x) > 0 ? 1 : -1; const nx = -D.z * side, nz = D.x * side; D.x = D.x * 0.3 + nx; D.z = D.z * 0.3 + nz; const l = hyp(D.x, D.z) || 1; D.x /= l; D.z /= l; }
}
//# sourceURL=game/8-bots/0480_shared-by-the-royale-and.js
