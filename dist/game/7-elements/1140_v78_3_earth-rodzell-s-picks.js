/* ===== 1140_v78_3_earth-rodzell-s-picks.js · 7 Elements ===== */ 'use strict';
/* ===== Earth — Rodzell's picks ===== */
const ERT78 = {
  roll: { v: 18, dur: 0.8, slow: 0.6, R: 0.8, dy: 0.85, minH: 5, s: 0.22 },   /* ~10 m: 18 m/s easing to 40% */
  ash: { at: 0.8, R: 2.5 },
  skin: { n: 3, add: 2, dur: 6, cd: 12, cost: 14 },
  aval: { spd: 58, life: 1.6, far: 30, spread: 0.02, gap: 0.07, grav: 4 },
  quake: { R: 12, dur: 4, tick: 0.5, hit: 4, up: 1.2 },
  rift: { at: 0.35, grow: 0.5, len: 14, w: 1.7, hit: 18, vy: 4.5, step: 1.6 },
  golem: { at: 1.2, rise: 0.9, life: 15, hp: 300, sc: 1.15, speed: 5.2, far: 30, reach: 4.2, slamR: 4.6, slam: 30 /* was 18 */, wind: 0.8, slamCd: [2.2, 2.8], rock: 22 /* was 14 */, rockCd: [2.6, 3.4] }
};
const STONE78 = [0.52, 0.42, 0.32], CRACK78 = [0.17, 0.12, 0.09], GLOW78 = [1, 0.62, 0.28], PLATE78 = [0.55, 0.49, 0.42];
Object.assign(WULT_EL, { ash78: ['earth'], aval78: ['earth'], quake78: ['earth'], rift78: ['earth'], golem78: ['earth'] });
Object.assign(WULT_NAME, { quake78: 'Quake', rift78: 'Rift', golem78: 'Golem' });
Object.assign(SP.stoneBullet, { desc: 'A heavy stone that drops over distance' });
SP.stoneWall.cd = ERT78.skin.cd / 0.8; SP.stoneWall.cost = ERT78.skin.cost;   /* (a classic right click recharges 20% faster — the Wand rule, castSlotRun: 15 is 12 s for real) */
Object.assign(SP.stoneWall, { name: 'Stone Skin', range: 999, desc: '3 stone plates (hold for 5) for 6 s: +20% stone damage; press RMB again for Avalanche' });
SUP35.stoneWall = ['Stone Skin', 'Three stone plates cover you for 6 s: each soaks incoming hits, then falls'];

/* ---------- left click: Roll ---------- */
/* a Stone Bullet that lands on the ground rolls on (from the stone's own landing, PK.pebble.world) */
function roll78(p, x, y, z) {
  const m = p.owner, k = m && !m.isMon && m.t67 && p.key === 'stoneBullet' && !p.small ? lineNum76(m, 'l', 'roll78') : 0; if (!(k > 0)) return;
  const R = ERT78.roll, gy = groundAt(x, z, y + 1.5); if (y - gy > 0.9) return;   /* it struck a wall, a rock or a tree, not the ground */
  const h = hyp(p.vx, p.vz); if (h < R.minH) return;
  G.p66.push({ k: 'roll78', m, x, y: gy, z, ux: p.vx / h, uz: p.vz / h, t: 0, dmg: p.dmg * k, s: R.s * (p.big ? 1.6 : 1), spin: 0, life: R.dur + 0.2 });
}
FX66.roll78 = (E, dt) => {
  const R = ERT78.roll, v = R.v * (1 - R.slow * Math.min(1, E.t / R.dur)), nx = E.x + E.ux * v * dt, nz = E.z + E.uz * v * dt, ny = groundAt(nx, nz, E.y + 1.2);
  if (E.t >= R.dur || ny - E.y > 0.8 || pointBlocked(nx, ny + 0.45, nz)) { rollEnd78(E, false); return false; }   /* (it stops against a wall or a step up) */
  E.x = nx; E.z = nz; E.y = ny; E.spin += v * dt / Math.max(0.2, E.s);
  const F = foesIn16(E.m, E.x, E.y, E.z, R.R + E.s, R.dy);   /* (only foes on the ground: one who jumps lets it roll under) */
  if (F.length) { const q = F[0]; damage(q, E.dmg, E.m, 'stoneBullet', q.pos.x, q.pos.y + 0.5, q.pos.z); rollEnd78(E, true); return false; }
  if (near18(E.x, E.z, VFX_D18) && tick18(E, 'tk78') && FXR18() < 0.6) vp18(E.x, E.y + 0.15, E.z, fxr83(-1, 1), 0.6, fxr83(-1, 1), 0.7, 0.3, 1, C18.earthDust, C18.dustEnd, 0.3, 0, 1.2, 7, true);
  if (near18(E.x, E.z, VFX_D18) && !(hyp(E.x - E.mx48, E.z - E.mz48) < 1.3)) { E.mx48 = E.x; E.mz48 = E.z; scar48(E.x, E.z, 0.55, 'soil', 12); }   /* (its track in the ground) */
};
function rollEnd78(E, hit) { if (see66(E.x, E.z, 110)) burst(E.x, E.y + 0.3, E.z, STONE78, hit ? 10 : 5, hit ? 4 : 2.5, 0.35, 0.15, 10); }

/* ---------- left click: Aftershock (called from damage() step 8 with pre-DR base) ---------- */
function earthHit78(s, t, a) {   /* a: pre-DR, pre-scroll, pre-hat base * heavyMul78; damage() scales once */
  const k = lineNum76(s, 'l', 'ash78'); if (!(k > 0) || !(a > 0)) return;
  G.p66.push({ k: 'ash78', m: s, x: t.pos.x, y: groundAt(t.pos.x, t.pos.z, t.pos.y + 1), z: t.pos.z, t: 0, dmg: a * k, sd: rnd(0, TAU), life: ERT78.ash.at + 0.1 });
}
FX66.ash78 = (E) => {
  if (E.t < ERT78.ash.at) return;
  const R = ERT78.ash.R;
  for (const q of foesIn16(E.m, E.x, E.y, E.z, R, 2.2)) damage(q, E.dmg, E.m, 'ash78', q.pos.x, q.pos.y + 0.5, q.pos.z);
  envHit15(E.x, E.y + 0.5, E.z, R, E.dmg * 1.4, 'earth', E.m);   /* (v2.16: the crack shakes what stands on it, as areaHit does) */
  if (see66(E.x, E.z, 130)) look83(() => { { burst(E.x, E.y + 0.3, E.z, STONE78, 14, 6, 0.5, 0.2, -10); spikesFx16(E.x, E.y, E.z, 1.1, 5, [0.5, 0.42, 0.34], 0.8, 0.9, 'spike', 0); G.rings.push({ x: E.x, y: E.y + 0.12, z: E.z, t: 0, life: 0.44, R: R * 1.35, col: ERT_COL, shock99: true, dbl99: true }); for (let i = 0; i < 6; i++) { const a = E.sd + i * (TAU / 6); G.streaks.push({ x0: E.x, y0: E.y + 0.25, z0: E.z, x1: E.x + Math.cos(a) * R * 1.15, y1: E.y + fxr83(1.1, 2.4), z1: E.z + Math.sin(a) * R * 1.15, t: 0, life: 0.26, col: i % 2 ? GLOW78 : STONE78, w: 0.24 }); } flash(E.x, E.y + 0.6, E.z, 5.5, GLOW78, 1.35); sfx('thud', E); } });
  return false;
};

/* ---------- right click: Stone Skin → Heavy Hands → Avalanche ---------- */
/* the cast: Stone Wall's slot for an Earth line (castWall) — held, up to five plates */
function skin78(m, c) {
  const S = ERT78.skin, n = S.n + Math.min(S.add, Math.floor(S.add * (c || 0) + 1e-6));
  const cap = wardCap9411(m, 'r'); m.skin78 = { n, n0: n, end: G.time + S.dur, hp: cap, mx: cap };   /* (the outer plate's store) */
  G.p66.push({ k: 'skin78', m, S: m.skin78, x: m.pos.x, y: m.pos.y, z: m.pos.z, t: 0 });
  if (see66(m.pos.x, m.pos.z, 120)) { burst(m.pos.x, m.pos.y + 0.3, m.pos.z, STONE78, 18, 4, 0.6, 0.25, 3); G.rings.push({ x: m.pos.x, y: m.pos.y + 0.15, z: m.pos.z, t: 0, life: 0.42, R: 2.6, col: ERT_COL, shock99: true }); sfx('wall', m.pos);
    for (let i = 0; i < 3; i++) { const a = m.yaw + 1 + i * TAU / 3; chip48(m.pos.x + Math.sin(a) * 1.1, m.pos.z + Math.cos(a) * 1.1, 0.55, true); } }   /* (the plates are torn out of the ground round you) */
  return true;
}
function skinOn78(m) { const S = m && m.skin78; return !!(S && S.n > 0 && G.time < S.end); }
FX66.skin78 = (E) => {
  const m = E.m, S = E.S; E.x = m.pos.x; E.y = m.pos.y; E.z = m.pos.z;
  if (m.skin78 !== S || m.state !== 'alive') return false;   /* a new skin took its place, or the mage fell */
  if (S.n <= 0) { m.skin78 = null; return false; }
  if (G.time >= S.end) { if (!(lineNum76(m, 'r', 'aval78') > 0 && avalanche78(m, null))) crumble78(m); m.skin78 = null; return false; }
};
/* step 4: Heavy Hands — your stones while you wear a plate (lineMul76) */
function heavyMul78(s) { return skinOn78(s) ? 1 + lineNum76(s, 'r', 'heavy78') : 1; }
/* Avalanche: the plates you still wear fly off as stones — at A, or at the nearest foe within 30 m (false: nobody there) */
function avalanche78(m, A) {
  const S = m.skin78; if (!S || S.n <= 0) return false;
  const f = A ? null : nearFoe78(m, ERT78.aval.far); if (!A && !f) return false;
  const V = ERT78.aval, dmg = lineNum76(m, 'r', 'aval78'), n = S.n;
  for (let i = 0; i < n; i++) {   /* one after another, each from its own spot on you */
    const go = () => {
      if (m.state !== 'alive') return;
      const D = platePos78(m, i), vx = D[0], vy = D[1], vz = D[2], P = plateAt866(m, i, { x: 0, y: 0, z: 0 });   /* (the game's spot, and where the plate is drawn) */
      const tx = f ? f.pos.x : A.x, ty = f ? f.pos.y + 1.1 : A.y, tz = f ? f.pos.z : A.z, dx = tx - P.x, dy = ty - P.y, dz = tz - P.z, L = hyp3(dx, dy, dz) || 1;
      const p = spawnProj(m, 'pebble', 'aval78', P, dx / L + rnd(-V.spread, V.spread), dy / L + L * V.grav / (2 * V.spd * V.spd), dz / L + rnd(-V.spread, V.spread), V.spd, V.life, dmg, 0.3, ERT_COL);   /* (aimed a touch high for the drop) */
      { const ox = vx - P.x, oy = vy - P.y, oz = vz - P.z, q = ox * ox + oy * oy + oz * oz; p.vo81 = q > 1e-8 && q < 2.5 ? [ox, oy, oz] : null; }   /* (drawn leaving its plate as drawn, onto its path in 0.12 s: vis81) */
      p.grav = V.grav; p.big = true;
      if (see66(P.x, P.z, 110)) { G.streaks.push({ x0: P.x, y0: P.y, z0: P.z, x1: P.x + dx / L * 2.4, y1: P.y + dy / L * 2.4, z1: P.z + dz / L * 2.4, t: 0, life: 0.16, col: PLATE78, w: 0.16 }); burst(P.x, P.y, P.z, PLATE78, 4, 2.5, 0.25, 0.09, 5); }
    };
    if (i === 0) go(); else later(i * V.gap, go);
  }
  S.n = 0; m.skin78 = null;
  if (see66(m.pos.x, m.pos.z, 120)) { burst(m.pos.x, m.pos.y + 1.3, m.pos.z, PLATE78, 16, 5, 0.4, 0.18, 6); sfx('thud', m.pos); }
  return true;
}
function nearFoe78(m, R) {
  let best = null, bd = R;
  for (const q of G.mages) {
    if (q === m || q.state !== 'alive' || ally(q, m)) continue;
    let d = hyp(q.pos.x - m.pos.x, q.pos.z - m.pos.z); if (q.isMon) d += 8; if (d >= bd) continue;
    if (!hasLOS(m.pos.x, m.pos.y + 1.5, m.pos.z, q.pos.x, q.pos.y + 1.1, q.pos.z)) continue;
    bd = d; best = q;
  }
  return best;
}
function crumble78(m) { if (!see66(m.pos.x, m.pos.z, 120)) return; burst(m.pos.x, m.pos.y + 1.1, m.pos.z, PLATE78, 14, 2, 0.6, 0.2, 12); }
/* right click again while you wear plates (the skin's own cooldown is running): Avalanche at your aim (castSlot) */
function skinTap78(m, ax, ay, az) {
  if (!skinOn78(m) || !(m.cd.combo > 0) || !m.t67 || !m.load || m.load.combo !== 'stoneWall') return false;
  if (!(lineNum76(m, 'r', 'aval78') > 0)) return false;
  return avalanche78(m, { x: ax, y: ay, z: az });
}
/* where each plate sits on you */
const PL78 = [[0.27, 1.45, -0.02, Math.PI / 2, -0.55], [-0.27, 1.45, -0.02, -Math.PI / 2, -0.55], [0, 1.22, 0.26, 0, -0.12], [0, 1.24, -0.26, Math.PI, -0.12], [-0.26, 0.84, 0.07, -Math.PI / 2 + 0.45, 0.1]];
const _pl78 = [0, 0, 0, 0, 0];
/* where a plate's stone starts in the game */
function plateAt866(m, i, o) {
  const P = PL78[i % PL78.length], s = Math.sin(m.yaw), c = Math.cos(m.yaw);
  o.x = m.pos.x + P[0] * c + P[2] * s; o.y = m.pos.y + P[1]; o.z = m.pos.z - P[0] * s + P[2] * c; return o;
}
function platePos78(m, i) {
  const P = PL78[i % PL78.length], B = m.P && m.P.body, o = _pl78;
  if (B && (m.isPlayer || m.dist < 120)) { o[0] = B[0] * P[0] + B[4] * P[1] + B[8] * P[2] + B[12]; o[1] = B[1] * P[0] + B[5] * P[1] + B[9] * P[2] + B[13]; o[2] = B[2] * P[0] + B[6] * P[1] + B[10] * P[2] + B[14]; o[3] = Math.atan2(B[8], B[10]) + P[3]; }
  else { const s = Math.sin(m.yaw), c = Math.cos(m.yaw); o[0] = m.pos.x + P[0] * c + P[2] * s; o[1] = m.pos.y + P[1]; o[2] = m.pos.z - P[0] * s + P[2] * c; o[3] = m.yaw + P[3]; }
  o[4] = P[4]; return o;
}

/* ---------- the ultimate (Quicksand → Sinkhole → Sandworm) ---------- */
ULT66.u17quake = { id: 'quake78', name: 'Quicksand', el: 'earth', range: 45, whole76: true, desc: 'A 12 m quicksand pit for 8 s: slows, damages, and holds foes who stay inside' };
ULT66.u17rift = { id: 'rift78', name: 'Sinkhole', el: 'earth', range: 45, desc: 'Its heart caves in, pulling foes inward (30 dmg)' };
ULT66.u17golem = { id: 'golem78', name: 'Sandworm', el: 'earth', range: 45, desc: 'A sandworm bursts out and fights for you for 12 s' };
function onGround78(q, up) { return q.pos.y - groundAt(q.pos.x, q.pos.z, q.pos.y + 1) < up; }
SOLID15.push(far => {   /* the cracks: the Rift's and an Aftershock's (an Aftershock's glows before it bursts); the rolling stones; the plates */
  if (G.p66) for (const E of G.p66) {
    if (hyp(E.x - cam.x, E.z - cam.z) > Math.min(far, 140)) continue;
    if (E.k === 'roll78') { qYPR15(Math.atan2(E.ux, E.uz), E.spin, 0, Q15); inst15('rock', E.x, E.y + E.s * 0.85, E.z, E.s, Q15, STONE78[0], STONE78[1], STONE78[2], 0); }
    else if (E.k === 'ash78') {
      const g = Math.min(1, E.t / 0.15), hot = clamp((E.t - (ERT78.ash.at - 0.35)) / 0.35, 0, 1);
      for (let i = 0; i < 5; i++) {   /* five jagged cracks out to the burst's edge, three bent pieces each; they glow before it bursts */
        const a0 = E.sd + i * 1.257, L = (0.75 + 0.25 * ((i * 0.618) % 1)) * ERT78.ash.R * g, l = L / 3; let px = E.x, pz = E.z;
        for (let j = 0; j < 3; j++) { const a = a0 + 0.38 * Math.sin(i * 3.1 + j * 2.3), w = 0.12 - 0.03 * j, cx = px + Math.sin(a) * l * 0.5, cz = pz + Math.cos(a) * l * 0.5, gy = groundAt(cx, cz, E.y + 1);
          instYaw15('brick', cx, gy + 0.03, cz, 1, a, 0, 0, CRACK78, 0, w, 0.05, l * 1.08); instYaw15('brick', cx, gy + 0.04, cz, 1, a, 0, 0, GLOW78, 0.5 + 0.7 * hot, w * 0.4, 0.05, l);   /* (a faint glow in it, brighter before it bursts) */ px += Math.sin(a) * l; pz += Math.cos(a) * l; }
      }
    } else if (E.k === 'quake78') {
      if (E.t < ERT78.quake.dur) { const f = Math.min(1, E.t * 3, (ERT78.quake.dur - E.t) * 2); instYaw15('ring16t', E.x, groundAt(E.x, E.z, E.y + 2) + 0.08, E.z, ERT78.quake.R * f, E.sd, 0, 0, ERT_COL, 0.6); }   /* (where the shaking ends) */
      if (E.n < 2) continue;
      const L = ERT78.rift.len * clamp((E.t - ERT78.rift.at) / ERT78.rift.grow, 0, 1), out = E.t > E.life - 0.5 ? Math.max(0, (E.life - E.t) / 0.5) : 1; if (L < 0.5) continue;
      for (const C of E.fis) { const ux = Math.sin(C.a), uz = Math.cos(C.a), n = Math.floor(L / 1.6); for (let i = 0; i < n; i++) { const d = i * 1.6 + 0.8, x = E.x + ux * d + Math.sin(i * 1.7) * 0.3, z = E.z + uz * d + Math.cos(i * 2.3) * 0.3; const gy = groundAt(x, z, E.y + 3), ya = C.a + Math.sin(i) * 0.2; instYaw15('brick', x, gy + 0.05, z, 1, ya, 0, 0, CRACK78, 0, 0.9 * out + 0.05, 0.12, 1.75); instYaw15('brick', x, gy + 0.07, z, 1, ya, 0, 0, GLOW78, 0.9, 0.28 * out + 0.02, 0.12, 1.6); } }   /* (a glow in its depth) */
    }
  }
  for (const m of G.mages) {   /* Stone Skin: the plates you still wear */
    const S = m.skin78; if (!S || S.n <= 0 || m.state !== 'alive' || m.dist > 90 && !m.isPlayer) continue;
    const rise = clamp(1 - (S.end - ERT78.skin.dur - G.time + 0.25) / 0.25, 0, 1);
    for (let i = 0; i < S.n; i++) { const P = platePos78(m, i), top = i === S.n - 1, f = top ? wardFull9411(S) : 1, hot = top ? wardFlare9411(S) : 0;   /* (the outer plate darkens and cracks as its store is spent, and glints as it soaks) */
      instYaw15('rock', P[0], P[1] - 0.6 * (1 - rise), P[2], 0.15, P[3], P[4], 0, f < 1 ? mixc(CRACK78, PLATE78, 0.45 + 0.55 * f) : PLATE78, 0.05 + 0.6 * hot, 1.3 * (0.85 + 0.15 * f), 1.05, 0.5); }
  }
});
//# sourceURL=game/7-elements/1140_v78_3_earth-rodzell-s-picks.js
