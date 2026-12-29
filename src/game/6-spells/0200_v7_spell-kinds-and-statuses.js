/* ===== 0200_v7_spell-kinds-and-statuses.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Spell kinds and statuses (the shared spell tables' second half) ===== */
Object.assign(SP, {
  overcharge: { el: 'storm', name: 'Energize', cost: 0, cd: 15, range: 60, spd: 0, desc: 'For 6 s: +50% mana regen and +10% movement speed (15 s CD)' },
  regrowth: { el: 'nature', name: 'Seed', cost: 0, cd: 10, range: 999, spd: 0, desc: 'Heals 50% of missing HP and immediately starts regular HP regen (no 3 s wait)' }
});
COMBOS.push('overcharge', 'regrowth');
const FIRE_COL = [1.0, 0.5, 0.15], ICE_COL = [0.62, 0.88, 1.0], _o2 = { x: 0, y: 0, z: 0 };

/* crowd control lands at full strength on health, half strength through a mana shield */
function root(m, t, kind, by, cap) {
  if (!m || m.state !== 'alive' || m.unboundT > 0) return;
  t = dr35(m, t, m.rootT || 0, 'drR35', cap); if (!(t > 0)) return;   /* roots in a row hold for less and less; cap: Frost's may last 2 s (dr35) */
  if (m.isBoss) t *= 0.35; m.rootT = Math.max(m.rootT || 0, t); m.rootKind = kind; m.rootBy = by;
}

/* ---------- projectile kinds (hooked from projHitMage / projWorld / projExpire / projTrail / drawProj) ---------- */
const PK = {

  icicle: {
    hit(p, m, x, y, z) { const th = damage(m, p.dmg, p.owner, p.key, x, y, z); if (th > 0 && p.slow) m.slowT = Math.max(m.slowT, p.slow); if (p.c87 !== undefined) { iceBurst949(p, x, y, z); return 'consume'; } if (p.pierce) p.pierce.push(m); burst(x, y, z, ICE_COL, 10, 5, 0.35, 0.18, 4, 'frost'); return 'pass'; },   /* (Ice's charged crystal shatters on the first foe and throws its snow) */
    trail(p) { if (Math.random() < 0.7) part(p.x, p.y, p.z, rnd(-0.2, 0.2), rnd(-0.2, 0.2), rnd(-0.2, 0.2), 0.3, 0.16, 0.02, 0.8, 0.95, 1, 0.9, 1, 0); }
  }
};

/* ---------- casting ---------- */
function cast2Core(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P) {   /* (the other elements first: cast2) */
  switch (id) {
    case 'overcharge': return enCast88(m);   /* Energetic, 6 s (; it was 5 s + 4 s held) */
    case 'regrowth': return seedCast76(m);   /* Rodzell's Seed */
    
  }
  return false;
}


/* ---------- zone kinds: each element module adds its own (ZK.k = (Z, dt, near) => …), run by updateZones ---------- */
const ZK = {};

/* ---------- per-mage statuses (hooked from the mage timer update) ---------- */
function statusFxCore2(m, dt) {   /* (the other statuses tick in statusFx2) */
  if (m.rootT > 0) m.rootT -= dt;
  if (m.overT > 0) m.overT -= dt;
  unboundFx(m, dt);
}


/* ---------- visuals ---------- */
function lights2(add) {
  for (const m of G.mages) if (m.state === 'alive' && m.overT > 0) add(m.pos.x, m.pos.y + 1.4, m.pos.z, 5, STORM_COL, 0.8);
}
function buildFX2(far) {
  for (const m of G.mages) {
    if (m.state !== 'alive' || m.dist > 110) continue;
    if (m.overT > 0) { const o = castOrigin(m, _o2); sprite(m.pos.x, m.pos.y + 1.1, m.pos.z, 2.6, 1, 0.9, 0.35, 0.18); sprite(o.x, o.y, o.z, 0.6 + 0.15 * Math.sin(G.time * 30), 1, 0.95, 0.5, 0.9, false, 5); }
  }
}
/* opaque overlays round a held mage's feet */
function drawOverlays2(u, far) {
  for (const m of G.mages) {
    if (m.state !== 'alive' || m.dist > far || m.isMon || !(m.rootT > 0)) continue;
    if (m.dist > 5 && typeof inFrust99 === 'function' && !inFrust99(m.pos.x, m.pos.y + 1.0, m.pos.z, 3.5)) continue;
    const mesh = m.rootKind === 'bloom' ? LM.bloom76 || bloomMesh76() : m.rootKind === 'earth' ? LM.sand882 || sandHoldMesh882() : null;   /* (Nature's Bloom; Earth's quicksand) */
    if (!mesh) continue;
    const sy = Math.min(1, m.rootT * 4);
    M4.ident(TM); M4.translate(TM, m.pos.x, m.pos.y - 0.05, m.pos.z); M4.rotY(TM, (m.id || 0) * 1.7); M4.scale(TM, 1, sy, 1);
    gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(mesh);
  }
  gl.uniformMatrix4fv(u.uModel, false, IDM);
  dynReset15(DYN15); dynReset15(DYNT15);
  solidPass15(far);
  gl.uniformMatrix4fv(u.uModel, false, IDM); gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0);
  dynDraw15(DYNB15[0]);
  drawInstAll15(far, 1);
  noVao15(); gl.useProgram(PR.world.p); curProg = PR.world;
}
//# sourceURL=game/6-spells/0200_v7_spell-kinds-and-statuses.js
