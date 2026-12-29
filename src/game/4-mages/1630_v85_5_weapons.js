/* ===== 1630_v85_5_weapons.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Three weapons, one set of actions ===== */
const ACT855 = { quick: { prio: 1 }, release: { prio: 2 }, area: { prio: 2 }, block: { prio: 3 }, ultimate: { prio: 3 } };
const WPN855 = {
  staff: { name: 'Staff', quick: 'flick', release: 'thrust', ultimate: 'meteor', block: 'parry', two: { release: 1, area: 1, ultimate: 1, block: 1 }, recoil: 0.22, carry: true },
  wand: { name: 'Wand', quick: 'flick', release: 'flick', ultimate: 'point', block: 'parry', two: {}, recoil: 0.14 },
  orb: { name: 'Orb', quick: 'flick', release: 'push', ultimate: 'sing', block: 'guard', two: {}, recoil: 0.05 },
  hands: { name: 'Hands', quick: 'flick', release: 'push', ultimate: 'sing', block: 'guard', two: {}, recoil: 0 }
};
/* moves that start at their release (the rest keep their whole length: they are the effect itself) */
const REL855 = { flick: 1, thrust: 1, raise: 1, lift: 1, slam: 1, push: 1, point: 1, parry: 1 };
const WPNE855 = {};   /* (each weapon with its element's own moves: 1920) */
function wpn855(m) {
  const w = m.look66 || m.wpn, W = WPN855[w === 'staff' || w === 'wand' || w === 'orb' ? w : 'hands'], el = m && m.load ? sigEl89(m) : null, E = el && WPN89[el]; if (!E) return W;
  const k = W.name + el; return WPNE855[k] || (WPNE855[k] = Object.assign({}, W, E, { recoil: E.recoil || W.recoil, two: W.two }));
}
/* a move made to start at its release: its first key after the wind-up first, the keys after it in the time left, a recoil */
function relAct855(A, name, recoil) {
  const key = name + '_r855' + recoil; if (A.acts[key]) return key;   /* (one a recoil: each weapon its own) */
  const D = A.acts[name]; if (!D) return null;
  const K = D.keys; let r = 1; while (r < K.length - 1 && !K[r][1]) r++;
  const t0 = K[r][0], R = K[r][1].slice(), kick = R.slice(); kick[9] -= recoil; kick[6] += recoil * 0.6; kick[0] -= recoil * 0.15;
  const keys = [[0, R], [0.16, kick], [0.3, R]];
  for (let i = r + 1; i < K.length; i++) keys.push([0.3 + 0.7 * (K[i][0] - t0) / (1 - t0), K[i][1]]);
  A.acts[key] = { dur: Math.max(0.26, D.dur * (1 - t0) + 0.12), keys, rel855: true };
  return key;
}
/* a mage's weapon animation, all in one object (drawn only: the match never reads it) */
function an855(m) { return m.an855 || (m.an855 = { grip: 0, plant: 0, slant: 0, still: 0, chg: 0, dir: { x: 0, y: 1, z: 0 } }); }
function ev855(m, k, a) { const E = m.ev855 || (m.ev855 = []); E.push([G.time, k, a || '']); if (E.length > 12) E.shift(); }
/* take an action: the weapon's move for it, its priority, its events */
function busy855(m, kind) { const cur = m.act15 && m.act855 && G.time < m.act855.end ? m.act855 : null; return !!(cur && ACT855[cur.kind] && ACT855[cur.kind].prio > (ACT855[kind] || { prio: 1 }).prio); }
function act855(m, kind, opt) {
  const A = anim38(m); if (!A || m.isMon || m.gliding || m.state !== 'alive') return false;
  const W = wpn855(m), D = ACT855[kind] || { prio: 1 }, cur = m.act15 && m.act855 && G.time < m.act855.end ? m.act855 : null;
  if (busy855(m, kind)) return false;   /* (a higher action's gesture plays on) */
  let name = opt && opt.move ? opt.move : W[kind] || 'thrust';
  if (!A.acts[name]) return false;
  if (REL855[name]) name = relAct855(A, name, W.recoil || 0.1) || name;
  if (cur) ev855(m, 'interrupt', cur.kind);
  const N = an855(m); N.plant = 0; N.still = 0;   /* (the planted staff comes up into the move at once: the joints jump with it) */
  const speed = opt && opt.speed || 1, def = A.acts[name];
  act15(m, name, speed);   /* (never 'flick' itself: REL855 renames it, so its own move is not taken again as an action) */
  if (!m.act15) return false;
  m.act855 = { kind, move: name, t0: G.time, end: G.time + def.dur / speed, two: !!W.two[kind] };
  if (m.act855.two && W.carry) N.grip = Math.max(N.grip, 0.75);   /* (the free hand is already on its way to the shaft) */
  if (def.fw) { m.act15.fw = def.fw; m.act15.fwT = def.dur / speed; }   /* (a move that turns the weapon right round springs fast all through: dig) */
  if (def.rel855) {   /* the release, on this frame: the joints jump most of the way and spring the rest fast */
    m.act15.fw = 60; m.act15.fwT = 0.35 * def.dur / speed;
    const P = m.pose15, V = m.poseV61, K0 = def.keys[0][1];
    if (P && K0) for (let i = 1; i < NP15; i++) if (i !== 2) { P[i] += angWrap(K0[i] - P[i]) * 0.6; if (V) V[i] *= 0.3; }
    ev855(m, 'release', kind);
  } else ev855(m, 'prepare', kind);
  return true;
}
/* per-element carry & sprint stances: [rx, ry, rz, er, wx, wy, wz] */
const WPN_CARRY99 = {
  arcane: { run: [-0.62, 0.14, -0.22, 1.15, 0, 0, 0], idle: [-0.36, 0.2, -0.2, 0.85, 0, 0, 0] },
  fire: { run: [-0.52, -0.1, -0.26, 0.9, 1.55, 0.1, 0.08], idle: [-0.42, 0.08, -0.2, 0.82, 1.72, 0, 0] },
  frost: { run: [-0.38, 0.16, -0.34, 1.28, 1.12, 0, -0.32], idle: [-0.28, 0.14, -0.22, 0.98, 0.22, 0, -0.12] },
  storm: { run: [-0.68, 0.12, -0.28, 1.12, 1.48, 0, 0.15], idle: [-0.48, 0.16, -0.24, 1.05, 1.42, 0, 0.12] },
  nature: { run: [-0.36, 0.08, -0.3, 1.22, 0.92, 0, -0.24], idle: [-0.2, 0.08, -0.18, 0.9, 0.06, 0, -0.04] },
  shadow: { run: [-0.28, -0.26, -0.44, 0.96, 1.38, -0.28, -0.52], idle: [-0.34, 0.22, -0.26, 0.82, 0.34, 0.16, -0.24] },
  light: { run: [-0.58, 0.1, -0.18, 1.18, 1.28, 0, 0], idle: [-0.54, 0.08, -0.16, 1.24, 1.15, 0, 0] },
  wind: { run: [-0.54, 0.24, -0.38, 1.08, 1.55, 0.95, 0.3], idle: [-0.46, 0.38, -0.32, 0.92, 1.62, 0.95, 0.26] },
  water: { run: [-0.44, 0.14, -0.36, 1.24, 0.98, 0.12, -0.34], idle: [-0.28, 0.12, -0.2, 0.96, 0.14, 0.08, -0.1] },
  earth: { run: [-0.56, -0.12, -0.42, 1.42, 0.86, 0, -0.48], idle: [-0.34, 0.06, -0.24, 1.08, 0.26, 0, -0.2] }
};
/* the weights the staff's carry and the free hand follow (animate15, each frame) */
function carry855(m, A, tgt, dt, busy) {
  const W = wpn855(m), el = m && m.load ? sigEl89(m) : 'arcane', WC = WPN_CARRY99[el] || WPN_CARRY99.arcane;
  const k = 1 - Math.exp(-9 * dt), hs = hyp(m.vel.x, m.vel.z), Z = m.st843 && m.st843.w > 0.05;
  const a = m.act855 && m.act15 && G.time < m.act855.end ? m.act855 : null;
  if (!a && m.act855) { ev855(m, 'recover', m.act855.kind); m.act855 = null; }
  const flo = m.wpnFlo99 || 0, t = G.time + (m.id || 0) * 1.1;
  /* the free hand on the shaft: a two-handed action (the stance's own solve holds it in a charge) */
  const gT = W.carry && a && a.two && !Z ? 1 : 0; const N = an855(m); N.grip += (gT - N.grip) * (1 - Math.exp(-(gT ? 24 : 10) * dt));
  /* carried tilted forward / ready pose: running, walking, or in the air (not gliding: the cloak's wings hold the hands) */
  const sT = busy || Z || m.gliding ? 0 : !m.onGround ? 0.7 : clamp((hs - 3.2) / 2.8, 0, 1); N.slant += (sT - N.slant) * k;
  const s = N.slant, stand = busy || Z || m.gliding ? 0 : clamp(1 - hs / 2.2, 0, 1) * (1 - flo);
  if (!W.carry) {
    N.plant = 0;
    if (stand > 0.01 && WC.idle) {
      const I = WC.idle, fan = el === 'wind' ? 0.16 * Math.sin(t * 2.1) : el === 'arcane' ? 0.08 * Math.sin(t * 1.9) : 0;
      tgt[6] += (I[0] - tgt[6]) * stand * 0.65; tgt[7] += (I[1] + fan * 0.5 - tgt[7]) * stand * 0.65; tgt[8] += (I[2] - tgt[8]) * stand * 0.65;
      tgt[13] += (I[3] - tgt[13]) * stand * 0.65;
      if (A.att === 'arm') { tgt[9] += (I[4] - tgt[9]) * stand * 0.65; tgt[10] += (I[5] + fan - tgt[10]) * stand * 0.65; tgt[11] += (I[6] + fan * 0.6 - tgt[11]) * stand * 0.65; }
    }
    if (s > 0.01 && WC.run) {
      const R = WC.run, wave = el === 'wind' ? 0.22 * Math.sin(t * 5.2) : el === 'fire' ? 0.08 * Math.sin(t * 7) : 0;
      tgt[6] += (R[0] - tgt[6]) * s; tgt[7] += (R[1] - tgt[7]) * s; tgt[8] += (R[2] - tgt[8]) * s; tgt[13] += (R[3] - tgt[13]) * s;
      if (A.att === 'arm') { tgt[9] += (R[4] - tgt[9]) * s; tgt[10] += (R[5] + wave - tgt[10]) * s; tgt[11] += (R[6] + wave * 0.5 - tgt[11]) * s; }
    }
    return;
  }
  /* planted: still for a moment, nothing in hand to do (lifts smoothly during a weapon flourish!) */
  N.still = m.onGround && hs < 0.35 && !busy && !Z && flo < 0.1 ? N.still + dt : 0;
  const pT = N.still > 0.45 && flo < 0.08 ? 1 : 0; N.plant += (pT - N.plant) * (1 - Math.exp(-(pT ? 5 : 14) * dt));
  if (stand > 0.01 && WC.idle && N.plant < 0.5) {
    const I = WC.idle, w = stand * (1 - N.plant) * 0.6;
    tgt[6] += (I[0] - tgt[6]) * w; tgt[7] += (I[1] - tgt[7]) * w; tgt[8] += (I[2] - tgt[8]) * w;
    tgt[13] += (I[3] - tgt[13]) * w; tgt[9] += (I[4] - tgt[9]) * w; tgt[10] += (I[5] - tgt[10]) * w; tgt[11] += (I[6] - tgt[11]) * w;
  }
  if (s > 0.01) {   /* each staff keeps a distinct running silhouette outside the right leg */
    const R = WC.run || [-0.42, 0.12, -0.36, 1.3, 1.0, 0, -0.38];
    tgt[6] += (R[0] - tgt[6]) * s; tgt[7] += (R[1] - tgt[7]) * s; tgt[8] += (R[2] - tgt[8]) * s;
    tgt[13] += (R[3] - tgt[13]) * s; tgt[9] += (R[4] - tgt[9]) * s; tgt[10] += (R[5] - tgt[10]) * s; tgt[11] += (R[6] - tgt[11]) * s;
  }
}
/* after the moves (animate15): a two-handed grip turns the body a little, the left shoulder forward */
function twist855(m, tgt) { const g = m.an855 ? m.an855.grip : 0; if (g > 0.01) tgt[1] -= 0.34 * g; }
/* standing still: the staff's foot on the ground beside your right foot, the hand up the shaft (pose15, before the staff) */
const _p855 = { x: 0, y: 0, z: 0 }, _g855 = { x: 0, y: 0, z: 0 }, _ikp855 = [0, 0, 0, 0], PLANT855 = { foot: [-0.42, 0.17], dir: [-0.09, 1, 0.05], grip: 0.3 };
function plantArm855(m, a) {
  const w = m.an855 ? m.an855.plant : 0; if (w < 0.01) return;
  const P = m.P, B = P.body, d = PLANT855.dir, dl = Math.hypot(d[0], d[1], d[2]);
  xf(B, PLANT855.foot[0], 0, PLANT855.foot[1], _p855); const gy = groundAt(_p855.x, _p855.z, _p855.y + 1);
  const wx = (B[0] * d[0] + B[4] * d[1] + B[8] * d[2]) / dl, wy = (B[1] * d[0] + B[5] * d[1] + B[9] * d[2]) / dl, wz = (B[2] * d[0] + B[6] * d[1] + B[10] * d[2]) / dl, L = 0.74 + PLANT855.grip;
  const Sh = shape855(m.mesh && m.mesh.staff), L2 = PLANT855.grip - (Sh ? Sh.lo : -0.74), gx = _p855.x + wx * L2, gyy = gy + wy * L2, gz = _p855.z + wz * L2; void L;
  const D = m.an855.dir; D.x = wx; D.y = wy; D.z = wz; const Ft = m.an855.foot || (m.an855.foot = { x: 0, y: 0, z: 0 }); Ft.x = _p855.x; Ft.y = gy; Ft.z = _p855.z;
  /* the right arm onto the grip, blended in */
  loc855(B, gx, gyy, gz, _g855); armIK843(-SHO74, _g855.x, _g855.y, _g855.z, -0.45, _ikp855);
  const U = P.armR, Fo = P.foreR, an = [a[6], a[7], a[8], a[13]];
  for (let i = 0; i < 4; i++) an[i] += angWrap(_ikp855[i] - an[i]) * w;
  M4.copy(U, B); M4.translate(U, -SHO74, 1.36, 0); M4.rotY(U, an[1]); M4.rotZ(U, an[2]); M4.rotX(U, an[0]);
  fore15(Fo, U, an[3]); xf(Fo, 0, -0.66, 0.02, m.handR);
}
/* the planted staff (pose15's 'hand' case, after it set S at the hand): its axis toward the planted line, the grip slid up */
function plantStaff855(m, S) {
  const w = m.an855 ? m.an855.plant : 0, D = w ? m.an855.dir : null, Ft = w ? m.an855.foot : null; if (w < 0.01 || !D) return;
  const h = m.handR, l0 = Math.hypot(S[4], S[5], S[6]) || 1, Sh = shape855(m.mesh && m.mesh.staff), lo = Sh ? Sh.lo : -0.75;
  let x = S[4] / l0, y = S[5] / l0, z = S[6] / l0; x += (D.x - x) * w; y += (D.y - y) * w; z += (D.z - z) * w; const n = Math.hypot(x, y, z) || 1; x /= n; y /= n; z /= n;
  /* where it stands: held, its grip at the hand */
  let ox = h.x, oy = h.y, oz = h.z;
  if (Ft) {   /* (its line runs from its foot through the hand, however far the arm reached; the hand slides up it as it plants, never…) */
    let px = h.x - Ft.x, py = h.y - Ft.y - 0.005, pz = h.z - Ft.z; const pl = Math.hypot(px, py, pz) || 1; px /= pl; py /= pl; pz /= pl;
    x += (px - x) * w; y += (py - y) * w; z += (pz - z) * w; const n2 = Math.hypot(x, y, z) || 1; x /= n2; y /= n2; z /= n2;
    const g = (pl + lo) * w; ox = h.x - x * g; oy = h.y - y * g; oz = h.z - z * g; }
  M4.ident(S); M4.translate(S, ox, oy, oz); M4.rotY(S, Math.atan2(x, z)); M4.rotX(S, Math.acos(clamp(y, -1, 1)));
}
/* two hands on the staff (pose15, before it is placed) */
const _ik3855 = [0, 0, 0, 0];
function twoHandR855(m, a) {
  const w = m.an855 ? m.an855.grip : 0; if (w < 0.01) return;
  const P = m.P, B = P.body, h = m.handR; loc855(B, h.x, h.y, h.z, _g855);
  const tx = _g855.x + (-0.06 - _g855.x) * 0.7 * w, ty = _g855.y, tz = Math.min(_g855.z, 0.46 + (1 - w) * 0.4);
  armIK843(-SHO74, tx, ty, Math.max(0.2, tz), -0.4, _ik3855);
  const U = P.armR, Fo = P.foreR; M4.copy(U, B); M4.translate(U, -SHO74, 1.36, 0); M4.rotY(U, _ik3855[1]); M4.rotZ(U, _ik3855[2]); M4.rotX(U, _ik3855[0]);
  fore15(Fo, U, _ik3855[3]); xf(Fo, 0, -0.66, 0.02, h);
}
/* the free hand onto the shaft */
const _ik2855 = [0, 0, 0, 0];
function offHand855(m, A, a, S) {
  const w = m.an855 ? m.an855.grip : 0; if (w < 0.01 || A.att !== 'hand') return;
  const P = m.P, B = P.body; xf(B, SHO74, 1.36, 0, _g855); const sx = _g855.x, sy = _g855.y, sz = _g855.z;
  const ax = S[12], ay = S[13], az = S[14], l = Math.hypot(S[4], S[5], S[6]) || 1, ux = S[4] / l, uy = S[5] / l, uz = S[6] / l;
  let t = clamp((sx - ax) * ux + (sy - ay) * uy + (sz - az) * uz, -0.62, 0.62); if (Math.abs(t) < 0.17) t = t < 0 ? -0.17 : 0.17;
  loc855(B, ax + ux * t, ay + uy * t, az + uz * t, _g855);
  swivel855(m, 0, _g855.x, _g855.y, _g855.z, 0.5, w, a);
}
/* one arm solved to a hand point */
function swivel855(m, side, tx, ty, tz, out, w, a) {
  const P = m.P, B = P.body, F = m.col ? body855(m.col) : null, SL = sleeve855(m.mesh && m.mesh.arm) || [0.072, 0.09, 0.06], sx = side ? -SHO74 : SHO74, sg = side ? -1 : 1;
  const U = side ? P.armR : P.armL, Fo = side ? P.foreR : P.foreL, h = side ? m.handR : m.handL, ip = side ? 6 : 3, ie = side ? 13 : 12;
  let bestO = out, bestD = 1e9;
  for (let k = 0; k < 5; k++) {
    const o = sg * (Math.abs(out) + 0.3 * k); armIK843(sx, tx, ty, tz, o, _ik2855);
    M4.copy(U, B); M4.translate(U, sx, 1.36, 0); M4.rotY(U, _ik2855[1]); M4.rotZ(U, _ik2855[2]); M4.rotX(U, _ik2855[0]); fore15(Fo, U, _ik2855[3]);
    let deep = 0; if (F) for (let j = 0; j < 2; j++) { xf(Fo, 0, ARMPT855[j][0], 0.01, _a855); locSk855(m, _a855.x, _a855.y, _a855.z, _b855); const d = inBody855(F, _b855.x, _b855.y, _b855.z, SL[j] + 0.005); if (d > deep) deep = d; }
    if (deep < bestD - 0.003) { bestD = deep; bestO = o; } if (deep <= 0.004) break;
  }
  armIK843(sx, tx, ty, tz, bestO, _ik2855);
  const an = [a[ip], a[ip + 1], a[ip + 2], a[ie]]; for (let i = 0; i < 4; i++) an[i] += angWrap(_ik2855[i] - an[i]) * w;
  M4.copy(U, B); M4.translate(U, sx, 1.36, 0); M4.rotY(U, an[1]); M4.rotZ(U, an[2]); M4.rotX(U, an[0]);
  fore15(Fo, U, an[3]); xf(Fo, 0, -0.66, 0.02, h);
}

/* ---------- the wiring: the game's casts take actions ---------- */
/* a charge: the weapon's stance for every element (v84.3 made it for Arcane's laser) — its events */
function stanceOn843(m) { return m.state === 'alive' && !m.gliding && m.chgSlot === 'basic' && (m.chg > 0 || !!m.lz85) && !!m.load; }   /* (the one stance test) */
/* a charge's events (animate15) */
function chgEv855(m) {
  const c = m.chgSlot === 'basic' ? m.chg || 0 : 0;
  const N = an855(m); if (c > 0 && !(N.chg > 0)) ev855(m, 'chargeStart', 'charge'); if (c >= 1 && !(N.chg >= 1)) ev855(m, 'chargeFull', 'charge'); N.chg = c;
}
/* a cast: the left click (a tap, or a charge let go) and the right click take their actions on the frame the spell leaves */
function castMove15(m, slot) {   /* (the one cast move) */
  const id = m.load && m.load[slot], sp = id && SP[id]; if (!sp) return;
  if (slot === 'basic') { act855(m, (m._chg || 0) > 0 ? 'release' : 'quick'); return; }
  act855(m, 'area', { move: COMBO_ACT15[id] || 'thrust', speed: 1.25 });
  if (AURA15[id] && (m.isPlayer || m.dist < VFX_D18)) aura18(m, sp.el);
}
//# sourceURL=game/4-mages/1630_v85_5_weapons.js
