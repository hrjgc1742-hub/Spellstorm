/* ===== 1800_v88_nature.js · 7 Elements ===== */ 'use strict';
/* ===== Nature — the ultimate: the Fairy Ring ===== */
/* (Druid Spirits: 10 s — 3 orbiting spirits: Regen +6% max HP/s, Attack spirit bolts, Defense -15% DR & projectile reflect) */
const NAT88 = { fae: { life: 10, long: 10, regen: 0.06, refl: 1.5, R: 1.45, catchR: 1.7, atkCd: 1.35, atkDmg: 12, atkR: 28, enh: 1.25, dr: 0.15 } };
const FAE88 = { atk: [1, 0.45, 0.45], heal: [0.55, 1, 0.5], guard: [1, 0.85, 0.35] };   /* red: Attack spirit; green: Regen spirit; gold: Defense spirit */
Object.assign(WULT_EL, { fae88: ['nature'] });
Object.assign(WULT_NAME, { fae88: 'Druid Spirit' });

const natUlt88 = (m, A) => {
  const n = ults68(m).length, P = NAT88.fae, life = P.life;
  for (const e of G.p66) if (e.k === 'fae88' && e.m === m && !e.over) { e.over = true; e.life = Math.min(e.life, e.t + 0.3); e.u9411 = null; }
  const F = ['atk', 'heal', 'guard'].map((r, i) => ({ r, col: FAE88[r], a: i / 3 * TAU, ph: rnd(0, TAU), x: m.pos.x, y: m.pos.y + 1.5, z: m.pos.z, hit9411: -9 }));
  const E = { k: 'fae88', m, u9411: m, x: m.pos.x, z: m.pos.z, t: 0, life: life + 0.3, dur: life, n, F, acc: 0, atkAcc: 0.45, over: false };
  G.p66.push(E); m.fae9411 = E; m.hurtT = Math.max(m.hurtT || 0, 4);
  GUARD76 = Math.max(GUARD76, G.time + life);
  if (m.dist < 120 || m.isPlayer) {
    burst(m.pos.x, m.pos.y + 1.4, m.pos.z, NAT_COL, 28, 5, 0.8, 0.2, -2); burst(m.pos.x, m.pos.y + 1.5, m.pos.z, BUDT76, 16, 4, 0.7, 0.16, -2);
    G.rings.push({ x: m.pos.x, y: m.pos.y + 0.12, z: m.pos.z, t: 0, life: 0.56, R: 4.8, col: BUDT76, shock99: true, dbl99: true });
    for (let i = 0; i < 6; i++) { const a = i * (TAU / 6) + rnd(0, 0.35); G.streaks.push({ x0: m.pos.x + Math.cos(a) * 0.7, y0: m.pos.y + 0.35, z0: m.pos.z + Math.sin(a) * 0.7, x1: m.pos.x + Math.cos(a) * 2.5, y1: m.pos.y + fxr83(2.8, 4.4), z1: m.pos.z + Math.sin(a) * 2.5, t: 0, life: 0.42, col: i % 2 ? BUDT76 : NAT_COL, w: 0.2 }); }
    flash(m.pos.x, m.pos.y + 1.5, m.pos.z, 8, [0.7, 1, 0.65], 1.4); sfx('holy', m.pos);
  }
};
function faeOn88(m) { const E = m && m.fae9411; return !!(E && E.m === m && !E.over && E.t < E.dur && m.state === 'alive'); }
function faeRing88(E, f, i) {
  const m = E.m, a = f.a + E.t * 2.1, r = NAT88.fae.R + 0.16 * Math.sin(E.t * 3 + f.ph);
  return [m.pos.x + Math.cos(a) * r, m.pos.y + 1.5 + 0.22 * Math.sin(E.t * 4 + f.ph + i), m.pos.z + Math.sin(a) * r];
}
FX66.fae88 = (E, dt) => {   /* 3 Druid Spirits: Regen (+6% maxHp/s + instant regen), Attack (spirit bolts), Defense (reflect + -15% DR) */
  const m = E.m; E.x = m.pos.x; E.z = m.pos.z;
  if (m.state !== 'alive') { E.over = true; E.u9411 = null; return false; }
  if (E.t >= E.dur) { E.u9411 = null; return E.t < E.dur + 0.3; }
  E.F.forEach((f, i) => { const R = faeRing88(E, f, i); f.x = R[0]; f.y = R[1]; f.z = R[2]; });
  if ((E.acc += dt) >= 1) {
    E.acc -= 1;
    if (m.hp < m.maxHp) {
      const h = heal9(m, m.maxHp * NAT88.fae.regen * boostK9411(m, 'x'));
      if (h >= 1 && (m.isPlayer || m.dist < 40)) G.dnums.push({ x: m.pos.x + 0.3, y: m.pos.y + 2.35, z: m.pos.z, v: '+' + Math.round(h), col: '#7dff9a', t: 0 });
    }
    E.F[1].hit9411 = G.time;
  }
  if ((E.atkAcc -= dt) <= 0) {
    const f = natFoe76(m, m.pos.x, m.pos.y + 1.5, m.pos.z, NAT88.fae.atkR);
    if (f) {
      E.atkAcc = NAT88.fae.atkCd; E.F[0].hit9411 = G.time;
      const a0 = E.F[0], d = hyp(f.pos.x - a0.x, f.pos.z - a0.z), lead = d / 56;
      const tx = f.pos.x + (f.vel.x || 0) * lead * 0.35, ty = f.pos.y + (f.isMon ? f.hitY : 1.1), tz = f.pos.z + (f.vel.z || 0) * lead * 0.35;
      let dx = tx - a0.x, dy = ty - a0.y, dz = tz - a0.z; const L = hyp3(dx, dy, dz) || 1; dx /= L; dy /= L; dz /= L;
      const p = spawnProj(m, 'grass76', 'fae88', { x: a0.x, y: a0.y, z: a0.z }, dx, dy, dz, 56, 1.2, NAT88.fae.atkDmg * boostK9411(m, 'x'), 0.22, FAE88.atk);
      p.sd76 = rnd(0, TAU); p.vs = 1.05;
      if (m.dist < 85 || m.isPlayer) { burst(a0.x, a0.y, a0.z, FAE88.atk, 6, 2.5, 0.3, 0.1); sfx('thorn', a0); }
    } else E.atkAcc = 0.25;
  }
  if ((m.dist < 70 || m.isPlayer) && FXR18() < 0.5) { const f = E.F[Math.floor(FXR18() * E.F.length)]; part(f.x, f.y, f.z, fxr83(-0.3, 0.3), fxr83(-0.6, -0.2), fxr83(-0.3, 0.3), fxr83(0.4, 0.7), 0.08, 0.02, f.col[0], f.col[1], f.col[2], 1, 0.3, 0); }
};
/* the gold one: a foe's flying spell about to hit you is turned back at whoever cast it — yours now (Step II: 50% harder; a spell turned
   twice is just stopped). Every other hit it blocks: ward9411 */
function faeCatch88(p, ox, oy, oz, dx, dy, dz) {
  for (const E of G.p66) {
    if (E.k !== 'fae88' || E.t >= E.dur || E.over) continue;
    const m = E.m, o = p.owner; if (!o || o === m || ally(o, m) || m.state !== 'alive') continue;
    const u = wardCross9411(p, m, NAT88.fae.catchR, ox, oy, oz, dx, dy, dz); if (u < 0) continue;
    const x = ox + dx * u, y = oy + dy * u, z = oz + dz * u, g = E.F[2]; g.hit9411 = G.time;
    if (see66(x, z, 120)) { burst(x, y, z, g.col, 12, 4, 0.35, 0.12, -2, 'plain'); flash(x, y, z, 4, g.col, 1.2); sfx('ward', m.pos); }
    if ((p.rf88 = (p.rf88 || 0) + 1) > 1 || o.state !== 'alive') return 'consume';
    const sp = hyp3(p.vx, p.vy, p.vz) || 30; let tx = o.pos.x - x, ty = o.pos.y + (o.isMon ? o.hitY || 1 : 1.1) - y, tz = o.pos.z - z; const L = hyp3(tx, ty, tz) || 1;
    p.x = x; p.y = y; p.z = z; p.vx = tx / L * sp; p.vy = ty / L * sp; p.vz = tz / L * sp; p.grav = 0; p.life = Math.max(p.life, L / sp + 0.5);
    p.owner = m; if (E.n >= 2) p.dmg *= NAT88.fae.refl;
    return 'deflect';
  }
  return false;
}
DRAW66.fae88 = (E) => {   /* their glow + brief orbit trails; each flares as it works */
  const a = Math.min(1, E.t * 4, (E.life - E.t) * 3), m = E.m;
  for (let idx = 0; idx < E.F.length; idx++) {
    const f = E.F[idx]; drawFairy76(f.x, f.y, f.z, f.col, a);
    const hot = wardFlare9411(f); sprite(f.x, f.y, f.z, 0.72 + 0.5 * hot, f.col[0], f.col[1], f.col[2], (0.42 + 0.5 * hot) * a);
    let px = f.x, py = f.y, pz = f.z;
    for (let j = 1; j <= 3; j++) {
      const aj = f.a + E.t * 2.1 - j * 0.22, rr = NAT88.fae.R + 0.16 * Math.sin(E.t * 3 - j * 0.3 + f.ph);
      const qx = m.pos.x + Math.cos(aj) * rr, qy = m.pos.y + 1.5 + 0.22 * Math.sin(E.t * 4 - j * 0.35 + f.ph + idx), qz = m.pos.z + Math.sin(aj) * rr;
      beam(px, py, pz, qx, qy, qz, (0.075 - j * 0.018) * a, f.col[0], f.col[1], f.col[2], 0.42 * (1 - j / 4) * a, 0, 1);
      px = qx; py = qy; pz = qz;
    }
  }
};
SOLID15.push(far => {
  if (!G.p66) return;
  for (const E of G.p66) {
    if (E.k !== 'fae88' || hyp(E.x - cam.x, E.z - cam.z) > 80) continue;
    const m = E.m;
    for (const f of E.F) { const tx = -(f.z - m.pos.z), tz = f.x - m.pos.x, L = hyp(tx, tz) || 1; fairyBody76(f.x, f.y, f.z, tx / L, tz / L, f.col, E.t + f.ph); }
  }
});

//# sourceURL=game/7-elements/1800_v88_nature.js
