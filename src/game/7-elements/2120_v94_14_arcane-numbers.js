/* ===== 2120_v94_14_arcane-numbers.js · 7 Elements ===== */ 'use strict';
/* ===== Arcane reworked: Spell Break (+3 vs barriers/shields) · Arcane Bolt / Beam · Mana Energy (3 orbs, 5 s, 25% homing follow-up, +15% beam) · Singularity ===== */
const ARC9414 = { base: 17, cap: 0.2, was: 13.5 };
BAL79.arcane = 0.72 * ARC9414.base / ARC9414.was;
/* shFlat: +3 flat bonus to barriers/shields; echo: homing follow-up share of tap damage; beamBoost: +15% beam while R active; orbs: 3 Mana Energy orbs; dur: 5 s */
const ARC27 = { brk: 0, shFlat: 3, need: 3, keep: 4, miss: 0, echo: 0.25, beamBoost: 0.15, orbs: 3, dur: 5, spd: 34, life: 2.4 };
{ const L = TREE67.arcane.l[0], E = TREE67.arcane.r[0];
  L.st = ['Arcane Bolt', 'Arcane Beam']; L.fx = { 2: { arcTap: 1 }, 3: { arcBeam: 1 } }; L.ph = ['Tap fires a bolt of pure mana', 'Hold 0.5 s to channel an Arcane Beam'];
  E.st = ['Mana Energy', 'Arcane Surge']; E.fx = { 2: { echoOrb: 3 }, 3: { beamBoost: 0.15 } }; E.ph = ['3 orbiting Mana Energy orbs for 5 s', 'Enhanced taps fire a 25% homing bolt; hold beam +15%']; }
Object.assign(LNFIX991, { need27: 1, dur27: 1, echoOrb: 1 });
Object.assign(WULT_EL, { arcMiss27: ['arcane'], arcEcho27: ['arcane'] }); Object.assign(WULT_NAME, { arcMiss27: 'Arcane Bolt', arcEcho27: 'Mana Energy Bolt' });
/* an Arcane mage's own hit (Spell Break: +5 flat to barriers/shields in damage/applyHit) */
function arc27(s, key) { return !!(s && !s.isMon && s.load && s.load.basic === 'arcaneBolt' && key !== 'u66skycannon' && keyEls(key).includes('arcane')); }
function shot27(s, key) { return !!(s && !s.isMon && s.load && key === 'arcaneBolt' && s.load.basic === 'arcaneBolt' && s.t67); }
function arcShieldFx27(t, x, y, z) {
  const px = x === undefined ? t.pos.x : x, py = y === undefined ? t.pos.y + 1.1 : y, pz = z === undefined ? t.pos.z : z;
  if (!see66(px, pz, 110)) return;
  sprite(px, py, pz, 0.78, 0.85, 0.65, 1, 0.9, false, 5);
  G.rings.push({ x: px, y: py - 0.1, z: pz, t: 0, life: 0.28, R: 1.45, col: [0.95, 0.76, 1], shock99: true });
  for (let i = 0; i < 6; i++) { const a = fxr83(0, TAU); part0(px, py, pz, Math.cos(a) * fxr83(2, 4.5), fxr83(-0.5, 3), Math.sin(a) * fxr83(2, 4.5), fxr83(0.18, 0.34), 0.11, 0.02, 0.88, 0.66, 1, 1, 4, 1.5, true); }
  for (let i = 0; i < 3; i++) { const a = fxr83(0, TAU); G.streaks.push({ x0: px, y0: py, z0: pz, x1: px + Math.cos(a) * 1.1, y1: py + fxr83(-0.5, 0.8), z1: pz + Math.sin(a) * 1.1, t: 0, life: 0.18, col: [1, 0.9, 1], w: 0.12 }); }
}
/* live world position of orbiting Mana Energy orb i (0..2) */
function arcOrbPos27(m, i, out) {
  const ch = !!m.lz85, R = ch ? 0.96 : 1.28, sp = ch ? 4.4 : 2.35;
  const a = G.time * sp + i * TAU / ARC27.orbs + ((m.id | 0) * 0.61);
  out.x = m.pos.x + Math.cos(a) * R;
  out.z = m.pos.z + Math.sin(a) * R;
  out.y = m.pos.y + (ch ? 1.48 : 1.38) + 0.16 * Math.sin(G.time * 3.4 + i * 2.09);
  return out;
}
/* a tap hit while Mana Energy (R) is active spawns a follow-up homing bolt dealing 25% of tap damage */
function arcHit27(s, t, key) {
  if (!t || t.state !== 'alive' || !s || !s.pos) return;
  const shot = key === 'arcaneBolt' && !!CURP76 && CURP76.owner === s;
  if (!shot || !(s.echo27 > G.time)) return;
  arcMiss27(s, t, ARC27.echo, 'arcEcho27');
}
/* homing follow-up bolt launched from the next orbiting Mana Energy orb */
function arcMiss27(s, t, k, key) {
  const idx = ((s.echoIdx27 = ((s.echoIdx27 | 0) + 1) % ARC27.orbs));
  if (s.orbPulse27) s.orbPulse27[idx] = G.time;
  const o = arcOrbPos27(s, idx, { x: 0, y: 0, z: 0 }), a = s.yaw + (idx === 1 ? 0 : idx ? 1 : -1) * 0.85;
  (G.p66 || (G.p66 = [])).push({ k: 'arcMiss27', m: s, q: t, key, x: o.x, y: o.y, z: o.z, vx: Math.sin(a) * 6, vy: 3.4, vz: Math.cos(a) * 6, t: 0, dmg: tapShot85(s) * k, e: true, sd: idx * 2.1 });
  if (s.isPlayer || see16(s.pos.x, s.pos.z, 120)) { sprite(o.x, o.y, o.z, 0.85, 1, 0.88, 0.55, 0.9, false, 5); sfx('bolt', o); }
}
FX66.arcMiss27 = (E, dt) => {
  const q = E.q; if (!q || q.state !== 'alive' || E.t > ARC27.life) { arcPop27(E, false); return false; }
  const ty = q.pos.y + (q.isMon ? q.hitY || 1 : 1.1), dx = q.pos.x - E.x, dy = ty - E.y, dz = q.pos.z - E.z, d = hyp3(dx, dy, dz) || 1;
  if (d < 0.65) { damage(q, E.dmg, E.m, E.key, E.x, E.y, E.z); arcPop27(E, true); return false; }
  const sp = ARC27.spd * Math.min(1, 0.35 + E.t * 2.8), k = Math.min(1, 10.5 * dt);
  E.vx += (dx / d * sp - E.vx) * k; E.vy += (dy / d * sp - E.vy) * k; E.vz += (dz / d * sp - E.vz) * k;
  E.x += E.vx * dt; E.y += E.vy * dt; E.z += E.vz * dt;
  if (see16(E.x, E.z, 110) && FXR18() < 0.65) part0(E.x, E.y, E.z, fxr83(-0.3, 0.3), fxr83(-0.2, 0.3), fxr83(-0.3, 0.3), fxr83(0.2, 0.36), 0.1, 0.02, 1, 0.86, 0.5, 0.9, 0, 1, true);
  if (E.t > 0.15 && (E.y < terrainH(E.x, E.z) || pointBlocked(E.x, E.y, E.z))) { arcPop27(E, false); return false; }
};
function arcPop27(E, hit) {
  if (!see16(E.x, E.z, 120)) return; const c = ELEM.arcane.col;
  for (let i = 0; i < 12; i++) part0(E.x, E.y, E.z, fxr83(-4.2, 4.2), fxr83(-1, 4.2), fxr83(-4.2, 4.2), fxr83(0.22, 0.45), 0.11, 0.02, i & 1 ? 1 : c[0], i & 1 ? 0.86 : c[1], i & 1 ? 0.48 : 1, 1, 5, 1.2, true);
  sprite(E.x, E.y, E.z, 0.95, 1, 0.92, 0.65, 0.9, false, 5); flash(E.x, E.y, E.z, 3.6, [0.95, 0.78, 1], 0.75);
  /* (no violet ground scar) */
}
DRAW66.arcMiss27 = (E) => {
  if (!see16(E.x, E.z, 160)) return; const c = ELEM.arcane.col, v = hyp3(E.vx, E.vy, E.vz) || 1, L = Math.min(2.1, v * 0.068), Fb = fr79(E.vx, E.vy, E.vz);
  sprite0(E.x, E.y, E.z, 0.34, 0.18, 0.04, 0.42, 0.55, true);
  sprite(E.x, E.y, E.z, 0.92, 0.95, 0.72, 1, 0.82); sprite0(E.x, E.y, E.z, 0.34, 1, 0.94, 0.72, 1, false, 5);
  beam(E.x, E.y, E.z, E.x - E.vx / v * L, E.y - E.vy / v * L, E.z - E.vz / v * L, 0.24, c[0], c[1], c[2], 0.65, 0, 1);
  beam(E.x, E.y, E.z, E.x - E.vx / v * L * 0.75, E.y - E.vy / v * L * 0.75, E.z - E.vz / v * L * 0.75, 0.09, 1, 0.88, 0.52, 0.9, 0, 1);
  wisp79(E.x, E.y, E.z, Fb, L * 0.85, 0.16, G.time * 16 + (E.sd || 0), 0.036, [0.58, 0.9, 1], 0.75, false);
};
FX66.arcMark27 = () => false;
DRAW66.arcMark27 = () => {};
/* Mana Energy (R): creates 3 floating orbiting Mana Energy orbs lasting 5 s; cooldown starts when it ends (RCD844) */
function echoOn27(m) {
  m.echo27 = G.time + ARC27.dur; m.echoIdx27 = 0; m.orbPulse27 = [G.time, G.time, G.time];
  if (m.dist < 100 || m.isPlayer) {
    const o = { x: 0, y: 0, z: 0 }, c = ELEM.arcane.col;
    for (let i = 0; i < ARC27.orbs; i++) { arcOrbPos27(m, i, o); flash(o.x, o.y, o.z, 4, [1, 0.86, 0.5], 0.95); burst(o.x, o.y, o.z, c, 10, 3.2, 0.4, 0.12); G.streaks.push({ x0: m.pos.x, y0: m.pos.y + 1.15, z0: m.pos.z, x1: o.x, y1: o.y, z1: o.z, t: 0, life: 0.24, col: [1, 0.88, 0.56], w: 0.14 }); }
    G.rings.push({ x: m.pos.x, y: m.pos.y + 0.12, z: m.pos.z, t: 0, life: 0.38, R: 2.6, col: [0.82, 0.62, 1], shock99: true });
    sfx('chargeFull', m.pos);
  }
  return true;
}
/* gathering motes during hold + 3 orbiting Mana Energy orbs with comet trails and staff tethers (DRAWM66) */
const _ao27 = { x: 0, y: 0, z: 0 };
function arcDraw27(m) {
  if (!m.tip || m.load.basic !== 'arcaneBolt' || m.dist > 70) return; const T = m.tip, c = ELEM.arcane.col;
  if (m.chgSlot === 'basic' && m.chg > 0.05 && !m.lz85 && FXR18() < 0.55 + m.chg * 0.45) {
    const a = fxr83(0, TAU), b = fxr83(-0.6, 0.9), r = fxr83(0.9, 1.65), x = T.x + Math.cos(a) * r, y = T.y + b * r * 0.6, z = T.z + Math.sin(a) * r, l = 0.34;
    part0(x, y, z, (T.x - x) / l, (T.y - y) / l, (T.z - z) / l, l, 0.095, 0.025, FXR18() < 0.3 ? 0.55 : c[0], FXR18() < 0.3 ? 0.9 : c[1], 1, 0.95, 0, 0, true);
  }
  const left = (m.echo27 || 0) - G.time;
  if (left > 0) {
    const fade = clamp(left / 0.8, 0, 1), ch = !!m.lz85, R = ch ? 0.96 : 1.28, sp = ch ? 4.4 : 2.35;
    sprite(T.x, T.y, T.z, (ch ? 0.82 : 0.58) + 0.12 * Math.sin(G.time * 16), 1, 0.84, 0.42, 0.52 * fade);
    for (let i = 0; i < ARC27.orbs; i++) {
      const a0 = G.time * sp + i * TAU / ARC27.orbs + ((m.id | 0) * 0.61);
      const pulse = m.orbPulse27 ? Math.max(0, 1 - (G.time - m.orbPulse27[i]) / 0.32) : 0;
      arcOrbPos27(m, i, _ao27);
      const ox = _ao27.x, oy = _ao27.y, oz = _ao27.z;
      /* dark contrast backing + luminous violet/gold orb + star glint */
      sprite0(ox, oy, oz, (0.28 + 0.1 * pulse) * fade, 0.16, 0.04, 0.4, 0.55 * fade, true);
      sprite(ox, oy, oz, (0.58 + 0.3 * pulse + 0.06 * Math.sin(G.time * 8 + i)) * fade, ch ? 1 : 0.82, ch ? 0.84 : 0.58, ch ? 0.42 : 1, 0.78 * fade);
      sprite0(ox, oy, oz, (0.22 + 0.1 * pulse) * fade, 1, 0.96, 0.78, 0.98 * fade, false, 5);
      /* short curving ribbon trail behind each orbiting orb */
      let px = ox, py = oy, pz = oz;
      for (let j = 1; j <= 4; j++) {
        const aj = a0 - j * 0.16, qx = m.pos.x + Math.cos(aj) * R, qz = m.pos.z + Math.sin(aj) * R;
        const qy = m.pos.y + (ch ? 1.48 : 1.38) + 0.16 * Math.sin(G.time * 3.4 - j * 0.25 + i * 2.09);
        beam(px, py, pz, qx, qy, qz, (0.095 - j * 0.017) * fade, ch ? 1 : c[0], ch ? 0.86 : c[1], ch ? 0.48 : 1, 0.52 * (1 - j / 5) * fade, 0, 1);
        px = qx; py = qy; pz = qz;
      }
      /* faint energy tether feeding the weapon tip (brighter while beaming!) */
      if (ch || pulse > 0.1) beam(ox, oy, oz, T.x, T.y, T.z, (ch ? 0.048 : 0.032 * pulse) * fade, 1, 0.88, 0.55, (ch ? 0.52 : 0.4 * pulse) * fade, 0, 0);
      if (FXR18() < (ch ? 0.55 : 0.28) * fade) part0(ox + fxr83(-0.08, 0.08), oy + fxr83(-0.08, 0.08), oz + fxr83(-0.08, 0.08), fxr83(-0.3, 0.3), fxr83(0.4, 1.1), fxr83(-0.3, 0.3), fxr83(0.3, 0.55), 0.09, 0.015, 1, 0.85, 0.45, fade, 0, 0.3, true);
    }
  }
}
DRAWM66.push(arcDraw27);
//# sourceURL=game/7-elements/2120_v94_14_arcane-numbers.js
