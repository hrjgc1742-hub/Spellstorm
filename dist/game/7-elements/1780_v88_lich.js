/* ===== 1780_v88_lich.js · 7 Elements ===== */ 'use strict';
/* ===== The Lich King ===== */
const LCH88 = { hp: 150, bolt: 12, every: 1.6, far: 28, spd: 40, at: 0.6, keep: 3.2, hover: 0.45, sc: 1.22, sol: { hp: 1.5, claw: 1.5 } };
const COLD88 = [0.76, 0.34, 1.0], LROBE88 = [0.08, 0.04, 0.13];   /* Abyssal violet — true Shadow Lich King (not frost blue) */
MON.lich88 = { name: 'Lich King', hp: LCH88.hp, r: 0.6, hitY: 1.4, aimY: 1.9, speed: 5.5, hover: LCH88.hover, aggro: 0, fly: true };
Object.assign(WULT_EL, { lich88: ['shadow'] }); Object.assign(WULT_NAME, { lich88: 'Lich King' });
function lich88(E) {   /* he rises behind you (FX66.dome76) */
  const m = E.m, a = m.yaw + Math.PI, x = m.pos.x + Math.sin(a) * LCH88.keep, z = m.pos.z + Math.cos(a) * LCH88.keep;
  for (const q of G.mons) if (q.kind === 'lich88' && q.owner === m && q.state === 'alive') { q.state = 'dead'; shdGone76(q); }   /* (one a mage) */
  const U = makeMonster('lich88', x, z, { x, z });
  Object.assign(U, { owner: m, shd76: true, dome76: E, noPlate76: true, foe: null, th76: 0, act: null, boltT: 1, yaw: m.yaw, off76: rnd(0, TAU), name: m.isPlayer ? 'Your Lich King' : `${m.name}'s Lich King` });
  E.lich = U; G.p66.push({ k: 'lichE88', U, x, y: U.pos.y, z, t: 0 });
  if (see66(x, z, 180)) {
    flash(x, U.pos.y + 1.5, z, 14, COLD88, 2.2); burst(x, U.pos.y + 0.4, z, VOID76, 30, 4, 0.9, 0.4, -1); burst(x, U.pos.y + 1.6, z, COLD88, 18, 3, 0.6, 0.2, -2);
    G.rings.push({ x, y: U.pos.y + 0.12, z, t: 0, life: 0.58, R: 4.2, col: COLD88, shock99: true, dbl99: true, far99: 180 });
    for (let i = 0; i < 6; i++) { const ang = i * (TAU / 6) + FXR18() * 0.3; G.streaks.push({ x0: x + Math.cos(ang) * 0.7, y0: U.pos.y + 0.3, z0: z + Math.sin(ang) * 0.7, x1: x + Math.cos(ang) * 2.2, y1: U.pos.y + fxr83(3.2, 5.2), z1: z + Math.sin(ang) * 2.2, t: 0, life: 0.42, col: i % 2 ? COLD88 : [0.42, 0.14, 0.68], w: 0.26 }); }
    sfx('summon', U.pos); sfx('gravity', U.pos);
  }
  return U;
}
/* while he stands, every undead of his darkness is a soldier (aiUndead76 asks; the switch keeps their health in step) */
function soldier88(U, on) {
  if (!!U.sol88 === on) return;
  U.sol88 = on; const k = LCH88.sol.hp;
  if (on) { U.maxHp *= k; U.hp *= k; } else { U.maxHp /= k; U.hp = Math.min(U.hp / k, U.maxHp); }
  if (see66(U.pos.x, U.pos.z, 110)) burst(U.pos.x, U.pos.y + 1.2, U.pos.z, on ? COLD88 : BONE76, 8, 2, 0.4, 0.12);
}
function aiLich88(U, dt, sp, E) {   /* (aiUndead76) */
  const o = U.owner;
  if (U.t < SHD76.und.rise) return;   /* (rising) */
  /* behind you, a little above the ground */
  const a = o.yaw + Math.PI + 0.35 * Math.sin(U.t * 0.4 + U.off76), gx = o.pos.x + Math.sin(a) * LCH88.keep, gz = o.pos.z + Math.cos(a) * LCH88.keep;
  if (hyp(gx - U.pos.x, gz - U.pos.z) > 0.6) monMove(U, gx, gz, sp * (hyp(gx - U.pos.x, gz - U.pos.z) > 6 ? 1.6 : 1), dt);
  U.pos.y += (groundAt(U.pos.x, U.pos.z, U.pos.y + 2) + LCH88.hover - U.pos.y) * Math.min(1, dt * 4);
  if (U.act) {
    const A = U.act; A.t += dt; if (A.f && A.f.state === 'alive') monFace(U, A.f, dt, 8);
    if (!A.done && A.t >= A.wind) { A.done = true; lBolt88(U, A.f); }
    if (A.t >= A.wind + 0.4) U.act = null; return;
  }
  if (U.boltT > 0) U.boltT -= dt;
  if ((U.th76 -= dt) <= 0) {   /* the nearest foe within 22 m that he can see (mages first) */
    U.th76 = 0.4; let best = null, bd = 1e9;
    for (const q of foesIn16(o, U.pos.x, U.pos.y, U.pos.z, LCH88.far, 10)) { let d = hyp(q.pos.x - U.pos.x, q.pos.z - U.pos.z) + (q.isMon ? 8 : 0); if (q.shd76 && q.owner === o) continue; if (d < bd && hasLOS(U.pos.x, U.pos.y + 2, U.pos.z, q.pos.x, q.pos.y + 1.1, q.pos.z)) { bd = d; best = q; } }
    U.foe = best;
  }
  const f = U.foe && U.foe.state === 'alive' ? U.foe : null;
  if (f) { monFace(U, f, dt, 5); if (U.boltT <= 0 && sp > 0) { U.boltT = LCH88.every; U.act = { t: 0, wind: 0.45, f, done: false }; } }
  else monFace(U, { pos: { x: U.pos.x + Math.sin(o.yaw) * 5, z: U.pos.z + Math.cos(o.yaw) * 5 } }, dt, 3);
}
function lBolt88(U, f) {   /* a bolt of abyssal void soul-fire from his staff's skull */
  if (!f || f.state !== 'alive') return;
  const s = U.sc || LCH88.sc, ox = U.pos.x + Math.sin(U.yaw - 0.5) * 0.55 * s, oy = U.pos.y + 2.45 * s, oz = U.pos.z + Math.cos(U.yaw - 0.5) * 0.55 * s;
  const T = hyp(f.pos.x - ox, f.pos.z - oz) / LCH88.spd, tx = f.pos.x + (f.vel.x || 0) * T * 0.6, ty = f.pos.y + (f.isMon ? f.hitY : 1.1), tz = f.pos.z + (f.vel.z || 0) * T * 0.6;
  let dx = tx - ox, dy = ty - oy, dz = tz - oz; const L = hyp3(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
  spawnProj(U, 'lbolt88', 'lich88', { x: ox, y: oy, z: oz }, dx, dy, dz, LCH88.spd, 0.9, LCH88.bolt, 0.3, COLD88);
  if (see66(ox, oz, 120)) { burst(ox, oy, oz, COLD88, 10, 3, 0.35, 0.14); sfx('shadow', U.pos); }
}
BOLT18.lbolt88 = 1;
PK.lbolt88 = {
  hit(p, m, x, y, z) { damage(m, p.dmg, p.owner, p.key, x, y, z); if (see66(x, z, 140)) { burst(x, y, z, COLD88, 12, 4, 0.35, 0.16); burst(x, y, z, VOID76, 8, 3, 0.5, 0.2); } return 'consume'; },
  trail(p) { if (FXR18() < 0.8) part(p.x, p.y, p.z, fxr83(-0.4, 0.4), fxr83(-0.3, 0.4), fxr83(-0.4, 0.4), 0.4, 0.16, 0.04, COLD88[0], COLD88[1], COLD88[2], 0.8, 0, 1); },
  draw(p, x, y, z, a) {
    const v = hyp3(p.vx, p.vy, p.vz) || 1, L = Math.min(2.6, v * 0.07), Fb = fr79(p.vx, p.vy, p.vz);
    sprite0(x, y, z, 0.66, 0.08, 0.02, 0.14, 0.85 * a, true);
    sprite(x, y, z, 0.56, COLD88[0], COLD88[1], COLD88[2], 0.92 * a); sprite0(x, y, z, 0.2, 0.94, 0.82, 1, a);
    beam(x, y, z, x - p.vx / v * L, y - p.vy / v * L, z - p.vz / v * L, 0.22, 0.12, 0.04, 0.22, 0.72 * a, 0, 1, true);
    beam(x, y, z, x - p.vx / v * L * 0.82, y - p.vy / v * L * 0.82, z - p.vz / v * L * 0.82, 0.08, COLD88[0], COLD88[1], COLD88[2], 0.9 * a, 0, 1);
    wisp79(x, y, z, Fb, L * 0.9, 0.2, G.time * 12 + (p.t || 0) * 6, 0.05, COLD88, 0.72 * a, false);
  }
};
/* ---------- his body ---------- */
function drawLich88(m, u) {   /* (drawShd76) */
  if (!LM.lich88) buildLich88();
  const a = m.anim, rise = clamp(m.t / SHD76.und.rise, 0, 1), A = m.act, end = m.dome76 && m.dome76.end ? clamp(1 - (m.dome76.t - m.dome76.end) / SHD76.dome.fade, 0.05, 1) : 1;
  monBase(m, LCH88.sc * (0.3 + 0.7 * rise) * end); M4.translate(MTM, 0, 0.06 * Math.sin(a * 1.6), 0);
  const cast = A ? (A.done ? -1.4 : -0.4 - 1.5 * clamp(A.t / A.wind, 0, 1)) : -0.35 + 0.05 * Math.sin(a * 1.1);
  part2(u, LM.lich88, 0, 0, 0, 0.03 * Math.sin(a * 0.9), 0, 0);
  part2(u, LM.lichArmL88, -0.3, 1.7, 0.02, -0.25 + 0.04 * Math.sin(a), 0, 0.12);
  part2(u, LM.lichArmR88, 0.3, 1.7, 0.02, cast, 0, -0.15);
}
function buildLich88() {
  const back = setMat89(8801, [[BONE76, MAT89.bone], [[0.7, 0.66, 0.56], MAT89.bone], [[0.62, 0.58, 0.5], MAT89.bone], [[0.04, 0.03, 0.05], MAT89.bone], [LROBE88, MAT89.silk], [[0.36, 0.3, 0.52], MAT89.silk], [[0.3, 0.3, 0.34], MAT89.metal], [[0.55, 0.5, 0.62], MAT89.metal]], MAT89.silk);   /* (its colours → materials, its own dice: setMat89, 1940) */
  try {
    const bone = BONE76, bone2 = [0.7, 0.66, 0.56], dk = [0.04, 0.03, 0.05], robe = LROBE88, trim = [0.36, 0.3, 0.52], iron = [0.3, 0.3, 0.34], crown = [0.55, 0.5, 0.62], cold = COLD88;
    const b = new MB();
    /* the robe: wide and torn at the hem, closer at the chest; a mantle over the shoulders */
    b.lathe([[0.62, 0.05], [0.56, 0.35], [0.46, 0.8], [0.36, 1.25], [0.3, 1.6], [0.26, 1.85], [0.12, 1.95]], (i) => scl(robe, 0.85 + 0.05 * i), { seg: 16, rf: (an, y) => 1 + (y < 0.4 ? 0.09 * Math.sin(an * 9) : 0) });
    for (let i = 0; i < 12; i++) { const an = i / 12 * TAU; b.push().t(Math.sin(an) * 0.58, 0.06, Math.cos(an) * 0.58).ry(an).rx(Math.PI).crystal(3, 0.07, 0.22 + 0.08 * (i % 3), scl(robe, 0.8), { e: 0 }).pop(); }   /* (the torn hem) */
    b.push().t(0, 1.12, 0.33).box(0.1, 1.5, 0.02, trim).pop();   /* a trim down the front */
    b.push().t(0, 1.55, 0.18).box(0.42, 0.42, 0.18, iron, { vary: 0.05 }).pop();   /* a dark breastplate */
    b.push().t(0, 1.6, 0.275).ico(0.06, bone2).pop();   /* a skull boss on it */
    for (const s of [-1, 1]) {   /* spiked pauldrons */
      b.push().t(s * 0.34, 1.86, 0).ico(0.17, iron, { sx: 1.1, sy: 0.7, sz: 1 }).pop();
      for (let k = 0; k < 3; k++) b.push().t(s * (0.36 + 0.05 * k), 1.96, -0.08 + 0.08 * k).rz(-s * 0.4).crystal(4, 0.03, 0.16, crown, { e: 0 }).pop();
    }
    /* the skull, its eyes lit cold, and a crown of iron spikes */
    const y = 2.16;
    b.push().t(0, y, 0.02).ico(0.15, bone, { sx: 0.88, sy: 1, sz: 1.08, detail: 1 }).pop();
    b.push().t(0, y - 0.12, 0.06).box(0.15, 0.06, 0.12, bone2).pop();
    for (const s of [-1, 1]) { b.push().t(s * 0.055, y + 0.005, 0.135).box(0.05, 0.045, 0.02, dk).pop(); b.push().t(s * 0.055, y + 0.005, 0.145).box(0.022, 0.022, 0.01, cold, { e: 1 }).pop(); }
    b.push().t(0, y + 0.1, 0.02).cyl(12, 0.16, 0.165, 0.06, crown).pop();
    for (let i = 0; i < 8; i++) { const an = i / 8 * TAU; b.push().t(Math.sin(an) * 0.155, y + 0.13, 0.02 + Math.cos(an) * 0.155).crystal(4, 0.03, i % 2 ? 0.14 : 0.22, crown, { e: 0 }).pop(); }
    b.push().t(0, y + 0.18, 0.18).ico(0.03, cold, { e: 1 }).pop();   /* a cold gem in the crown */
    b.push().t(0, y - 0.04, -0.1).ico(0.2, robe, { sx: 1, sy: 1.05, sz: 0.8 }).pop();   /* the hood of the mantle behind the head */
    LM.lich88 = b.build();
    const sleeve = (b2) => { b2.push().t(0, -0.42, 0).cyl(7, 0.11, 0.08, 0.45, scl(robe, 0.95)).pop(); b2.push().t(0, -0.66, 0.02).box(0.08, 0.1, 0.05, bone2).pop(); for (let k = 0; k < 3; k++) b2.push().t(-0.03 + k * 0.03, -0.75, 0.03).cyl(4, 0.008, 0.008, 0.08, bone).pop(); };
    const L = new MB(); sleeve(L);   /* the left hand holds the staff: bone, a skull at the top, a cold flame in it */
    L.push().t(0, -0.68, 0.06).push().t(0, 0.2, 0).cyl(6, 0.03, 0.035, 2.3, [0.62, 0.58, 0.5]).pop()
      .push().t(0, 1.4, 0).ico(0.1, bone, { sy: 1.1 }).pop().push().t(0, 1.4, 0.07).ico(0.05, cold, { e: 1 }).pop()
      .push().t(0, 1.55, 0).crystal(5, 0.06, 0.3, cold, { e: 0.9 }).pop().pop();
    LM.lichArmL88 = L.build();
    const R = new MB(); sleeve(R); R.push().t(0, -0.8, 0.04).ico(0.07, cold, { e: 1 }).pop();   /* the casting hand, cold light in it */
    LM.lichArmR88 = R.build();
  } finally { Object.assign(MB89, back); }
}
/* his cold air: a pale glow and mist at the hem (an effect that follows him — DRAWM66 draws only mages) */
FX66.lichE88 = (E) => { const U = E.U; if (U.state !== 'alive') return false; E.x = U.pos.x; E.y = U.pos.y; E.z = U.pos.z; };
DRAW66.lichE88 = (E) => {
  const U = E.U, s = LCH88.sc; if (!see66(E.x, E.z, 120)) return;
  sprite(E.x, E.y + 2.2 * s, E.z, 2.2, COLD88[0], COLD88[1], COLD88[2], 0.14); sprite(E.x, E.y + 2.62 * s, E.z, 0.5, COLD88[0], COLD88[1], COLD88[2], 0.5 + 0.2 * Math.sin(G.time * 4));
  if (FXR18() < 0.5) { const an = fxr83(0, TAU); part(E.x + Math.sin(an) * 0.6 * s, E.y + 0.15, E.z + Math.cos(an) * 0.6 * s, Math.sin(an) * 0.4, fxr83(0.1, 0.4), Math.cos(an) * 0.4, 1.2, 0.35, 0.6, 0.08, 0.07, 0.12, 0.6, -0.1, 0.2, true); }
};

//# sourceURL=game/7-elements/1780_v88_lich.js
