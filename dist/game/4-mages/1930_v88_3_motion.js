/* ===== 1930_v88_3_motion.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Every mage moves like its magic and its clothes ===== */
const MOT89 = {
  // lean bob cad arm sway wide breath head idle arm pose (lx, ly, lz, el)
  arcane: { lean: 0.0, bob: 0.9, cad: 1.0, arm: 0.8, sway: 1.0, wide: 0.0, br: 1.0, head: -0.03, pose: [-0.3, 0.45, 0.06, 1.35] },
  fire: { lean: 0.06, bob: 1.1, cad: 1.06, arm: 1.35, sway: 1.0, wide: 0.02, br: 1.3, head: 0.02, pose: [-0.12, 0, 0.26, 0.7] },
  frost: { lean: -0.02, bob: 0.7, cad: 0.96, arm: 0.7, sway: 0.7, wide: -0.01, br: 0.8, head: -0.05, pose: [-0.06, 0, 0.06, 0.4] },
  storm: { lean: 0.03, bob: 1.15, cad: 1.12, arm: 1.15, sway: 0.9, wide: 0.01, br: 1.4, head: 0, pose: [-0.4, 0.1, 0.2, 1.15] },
  nature: { lean: 0.0, bob: 1.0, cad: 0.98, arm: 0.95, sway: 1.5, wide: 0.01, br: 1.0, head: 0, pose: [-0.15, 0, 0.32, 0.3] },
  shadow: { lean: 0.09, bob: 0.8, cad: 0.92, arm: 0.55, sway: 0.9, wide: 0.0, br: 0.7, head: 0.12, pose: [-0.25, 0, 0.08, 0.55] },
  light: { lean: -0.035, bob: 0.65, cad: 0.95, arm: 0.65, sway: 0.8, wide: 0.0, br: 0.8, head: -0.09, pose: [-0.5, 0.5, 0.0, 1.75] },
  wind: { lean: 0.04, bob: 1.35, cad: 1.08, arm: 1.1, sway: 1.2, wide: 0.0, br: 1.2, head: -0.02, pose: [-0.1, 0, 0.24, 0.45] },
  water: { lean: 0.0, bob: 0.95, cad: 1.0, arm: 1.0, sway: 1.6, wide: 0.01, br: 1.0, head: 0, pose: [-0.2, 0, 0.3, 0.5] },
  earth: { lean: 0.03, bob: 1.45, cad: 0.9, arm: 1.25, sway: 1.3, wide: 0.035, br: 1.2, head: 0.04, pose: [-0.15, 0, 0.34, 0.55] }
};
/* the outfit archetypes' body language, on top of the element's */
const MODEL_MOT99 = {
  robe: { lean: 0, bob: 0.92, cad: 0.96, sway: 1.12, arm: 0.9, br: 1.05, head: -0.02, shift: 1.0, tilt: 0.03 },
  gown: { lean: -0.03, bob: 0.68, cad: 0.9, sway: 1.25, arm: 0.8, wide: -0.01, br: 0.88, head: -0.06, shift: 0.85, tilt: 0.045 },
  royal: { lean: -0.045, bob: 0.62, cad: 0.92, sway: 0.85, arm: 0.72, br: 0.82, head: -0.09, shift: 0.65, tilt: 0.02 },
  habit: { lean: 0.03, bob: 0.78, cad: 0.94, sway: 0.75, arm: 0.7, br: 0.95, head: 0.05, shift: 0.7, tilt: -0.025 },
  coat: { lean: 0.035, bob: 1.14, cad: 1.06, sway: 1.2, arm: 1.18, wide: 0.018, br: 1.12, head: -0.01, shift: 1.2, tilt: 0.04 },
  duster: { lean: 0.045, bob: 1.05, cad: 1.02, sway: 1.42, arm: 1.08, wide: 0.028, br: 1.05, head: 0.03, shift: 1.35, tilt: -0.04 },
  tunic: { lean: 0.03, bob: 1.28, cad: 1.12, sway: 1.05, arm: 1.22, wide: 0.015, br: 1.18, head: -0.02, shift: 1.15, tilt: 0.05 }
};
/* the sets' manners, on top of the element's and archetype's */
const STYS89 = {
  battlemage: { lean: 0.02, arm: 1.12, wide: 0.02, shift: 1.1 }, witch: { lean: 0.04, head: 0.04, tilt: 0.05 }, necromancer: { lean: 0.04, arm: 0.85, tilt: -0.04 }, sage: { arm: 0.85, cad: 0.97, tilt: 0.025 },
  bard: { bob: 1.2, sway: 1.15, shift: 1.35, tilt: 0.06 }, corsair: { sway: 1.35, arm: 1.1, shift: 1.3 }, sunpriest: { lean: -0.02, head: -0.03, shift: 0.8 }, plague: { arm: 0.75, sway: 0.8, tilt: -0.05 },
  onmyoji: { arm: 0.8, cad: 1.04, shift: 0.85 }, seeress: { sway: 1.2, arm: 0.85, tilt: 0.05 }, oracle: { lean: -0.02, arm: 0.8, tilt: 0.04 }, astrologer: { head: -0.08, tilt: 0.055 },
  ranger: { lean: 0.03, cad: 1.05, shift: 1.15 }, nomad: { sway: 1.15, bob: 1.05, shift: 1.2 }, druid: { sway: 1.2, tilt: 0.035 }, shaman: { bob: 1.2, br: 1.2, shift: 1.25 },
  alchemist: { br: 1.15, tilt: 0.04 }, warlock: { lean: 0.03, tilt: -0.03 }, darkmage: { lean: 0.04, head: 0.04, tilt: -0.04 }, archmage: { lean: -0.02, sway: 0.92, head: -0.04, br: 0.9, tilt: 0.025 }
};
const STYN89 = { lean: 0, bob: 1, cad: 1, arm: 1, sway: 1, wide: 0, br: 1, head: 0, shift: 1, tilt: 0.03, pose: [-0.08, 0, 0.13, 0.32] };
function sty89(m) {
  const el = m && m.load && SP[m.load.basic] ? SP[m.load.basic].el : null, set = m && m.col && m.col.robeD ? m.col.robeD.set || '' : '';
  const kind = m && m.col ? (typeof kind58 === 'function' ? kind58(m.col) : m.col.kind58 || 'robe') : 'robe';
  if (!el || m.isMon) return STYN89;
  const k = el + '|' + set + '|' + kind; if (m.sty89 && m.sty89.k === k) return m.sty89;
  const E = MOT89[el] || STYN89, C = STYS89[set] || {}, K = MODEL_MOT99[kind] || MODEL_MOT99.robe;
  return (m.sty89 = { k, el, kind,
    lean: E.lean + (C.lean || 0) + (K.lean || 0),
    bob: E.bob * (C.bob || 1) * (K.bob || 1),
    cad: E.cad * (C.cad || 1) * (K.cad || 1),
    arm: E.arm * (C.arm || 1) * (K.arm || 1),
    sway: E.sway * (C.sway || 1) * (K.sway || 1),
    wide: E.wide + (C.wide || 0) + (K.wide || 0),
    br: E.br * (C.br || 1) * (K.br || 1),
    head: E.head + (C.head || 0) + (K.head || 0),
    shift: (K.shift || 1) * (C.shift || 1),
    tilt: (K.tilt || 0) + (C.tilt || 0),
    pose: E.pose, ph: hash56(m.id || 0, 9, 3.1) * 9 });
}
/* after the body's own motion */
const FLO89 = 1.75;
const CharacterPolish94 = {
  phase(m) { return Math.max(SpellPhase94.phase(m, 'l', m && m.load && m.load.basic), SpellPhase94.phase(m, 'r', m && m.load && m.load.combo), 1); },
  motion(m, dt, S, tgt, busy) {
    if (!m || !S || S === STYN89 || !m.onGround || m.gliding || m.state !== 'alive') return;
    const M = m.mo60, sp = M ? M.sp || 0 : hyp(m.vel.x, m.vel.z), p = this.phase(m), ready = (p - 1) * 0.5, still = clamp(1 - sp / 1.2, 0, 1);
    if (!still || busy) return;
    const breath = Math.sin(G.time * (1.55 + 0.08 * ready) + (m.id || 0));
    tgt[0] -= 0.012 * ready * still;                 /* a surer, more upright torso as the line matures */
    tgt[4] += 0.035 * ready * still; tgt[7] -= 0.035 * ready * still;   /* shoulders open without changing hit shape */
    tgt[5] += 0.018 * breath * still; tgt[8] -= 0.018 * breath * still;
    if (M) { M.hy += 0.004 * ready * Math.sin(G.time * 0.7 + m.id); M.hp -= 0.004 * ready * still; }
  }
};
/* each element's right-hand weapon flourish (rx, ry, rz, wx, wy, wz, er, tw) over u in 0..1 */
const WPN_FLO99 = {
  arcane: (u, t) => [-0.88 + 0.16 * Math.sin(u * TAU * 2), 0.25 * Math.sin(u * TAU), -0.25, 0, 0, 0, 0.95, 0.12 * Math.sin(u * TAU)],
  fire: (u) => [-0.95 + 0.22 * Math.sin(u * TAU * 2), 0.28 * Math.sin(u * TAU), -0.28, 1.35 + 0.65 * Math.sin(u * TAU * 2), 0.55 * Math.cos(u * TAU * 2), 0.45 * Math.sin(u * TAU * 2), 0.55, 0.14 * Math.sin(u * TAU)],
  frost: (u) => [-0.72, 0.34 * Math.sin(u * Math.PI), -0.22, 0.25 + 0.48 * Math.sin(u * Math.PI), 0.6 * Math.sin(u * TAU), -0.28, 1.05, 0.16 * Math.sin(u * Math.PI)],
  storm: (u) => [-0.82 + 0.1 * Math.sin(u * TAU), 0.18 * Math.cos(u * TAU), -0.26, 1.4 + 0.25 * Math.sin(u * TAU), 0.15 * Math.sin(u * TAU), 0.12 * Math.cos(u * TAU), 0.65, 0.08 * Math.sin(u * TAU)],
  nature: (u) => [-0.55 - 0.28 * Math.sin(u * Math.PI), 0.18 * Math.sin(u * Math.PI), -0.2, 0.08 + 0.22 * Math.sin(u * Math.PI), 0.3 * Math.sin(u * TAU), -0.14, 0.9, 0.08 * Math.sin(u * Math.PI)],
  shadow: (u) => [-0.62 + 0.25 * Math.sin(u * TAU), 0.5 * Math.sin(u * TAU), -0.34, 0.55 + 0.4 * Math.sin(u * TAU), 0.45 * Math.cos(u * TAU), -0.45, 0.78, -0.22 * Math.sin(u * TAU)],
  light: (u) => [-1.35 - 0.25 * Math.sin(u * Math.PI), 0.12 * Math.sin(u * Math.PI), -0.18, 1.15 - 0.4 * Math.sin(u * Math.PI), 0.2 * Math.sin(u * TAU), 0, 0.42, -0.06],
  wind: (u) => [-0.92 + 0.16 * Math.sin(u * TAU * 2), 0.42 * Math.sin(u * TAU * 2), -0.32, 1.55 + 0.22 * Math.sin(u * TAU * 3), 0.65 * Math.sin(u * TAU * 4), 0.55 * Math.cos(u * TAU * 4), 0.95, 0.18 * Math.sin(u * TAU * 2)],
  water: (u) => [-0.78 + 0.22 * Math.sin(u * TAU), 0.38 * Math.sin(u * TAU), -0.24, 0.28 + 0.28 * Math.cos(u * TAU), 0.4 * Math.sin(u * TAU), 0.28 * Math.sin(u * TAU), 0.85, 0.16 * Math.sin(u * TAU)],
  earth: (u) => [-0.96 - 0.22 * Math.sin(u * Math.PI), -0.18 * Math.sin(u * Math.PI), -0.36, 0.18 + 0.65 * Math.sin(u * Math.PI), 0, -0.48 * Math.sin(u * Math.PI), 1.35, -0.14 * Math.sin(u * Math.PI)]
};
/* each element's stance, and its flourish (motion60's end) */
function styMotion89(m, dt, A, tgt, busy) {
  const S = sty89(m); if (S === STYN89) { m.wpnFlo99 = 0; return; }
  const M = m.mo60, ground = m.onGround && !m.gliding && m.state === 'alive';
  tgt[0] += S.lean * (ground ? 1 : 0.4);
  if (busy || !ground || !M || M.sp > 0.6) { m.wpnFlo99 = 0; return; }
  const still = clamp(1 - M.sp / 0.6, 0, 1), P = S.pose, t = G.time;
  if (A.freeL) {
    tgt[3] += (P[0] - tgt[3]) * still; tgt[4] += (P[1] - tgt[4]) * still; tgt[5] += (P[2] - tgt[5]) * still; tgt[12] += (P[3] - tgt[12]) * still;
  }
  /* the flourish: every 6.8 s or so, 1.75 s long — both the free arm AND the signature weapon animate! */
  const T = (t + S.ph) % 6.8, F = FLOP89[S.el], WF = WPN_FLO99[S.el];
  if (T <= FLO89 && (F || WF)) {
    const u = T / FLO89, k = Math.sin(Math.PI * u) * still, w = k * k * (3 - 2 * k);
    m.wpnFlo99 = w;
    if (F && A.freeL) {
      const o = F(u, t);
      tgt[3] += (o[0] - tgt[3]) * w; tgt[4] += (o[1] - tgt[4]) * w; tgt[5] += (o[2] - tgt[5]) * w; tgt[12] += (o[3] - tgt[12]) * w;
      if (o[4]) tgt[0] += o[4] * w;
    }
    if (WF) {
      const o = WF(u, t);
      tgt[6] += (o[0] - tgt[6]) * w; tgt[7] += (o[1] - tgt[7]) * w; tgt[8] += (o[2] - tgt[8]) * w;
      tgt[9] += (o[3] - tgt[9]) * w; tgt[10] += (o[4] - tgt[10]) * w; tgt[11] += (o[5] - tgt[11]) * w;
      tgt[13] += (o[6] - tgt[13]) * w; tgt[1] += (o[7] || 0) * w;
    }
    if (m.dist < 30 && k > 0.55 && FXR18() < dt * 15 && m.handL) floFx89(m, S.el);
  } else m.wpnFlo99 = 0;
  CharacterPolish94.motion(m, dt, S, tgt, busy);
}
/* each element's flourish: the free arm's pitch, yaw, spread, elbow (and a lean) over its 0..1 */
const FLOP89 = {
  arcane: (u) => [-1.05, 0.25, 0.22, 1.25],
  fire: (u) => [-0.95 + 0.25 * Math.sin(u * 12), 0.1, 0.3, 1.9],
  frost: (u) => [-0.55, 0.55, 0.05, 2.0, -0.02],
  storm: (u) => [-0.68 + 0.1 * Math.sin(u * TAU), 0.18, 0.32, 1.25],
  nature: (u) => [-0.85, 0.1, 0.45, 1.1],
  shadow: (u) => [-0.7, 0.45, 0.15, 2.05, 0.04],
  light: (u) => [-0.55, 0.62, 0.0, 2.15, -0.03],
  wind: (u) => [-0.9 + 0.6 * u, -0.2 + 0.9 * u, 0.5 + 0.6 * Math.sin(Math.PI * u), 0.5],
  water: (u, t) => [-0.75 + 0.2 * Math.sin(t * 5), 0.15 * Math.sin(t * 5 + 1), 0.45, 0.9 + 0.3 * Math.sin(t * 5 + 2)],
  earth: (u) => [-1.25, 0.1, 0.35, 1.85, 0.04]
};
function floFx89(m, el) {   /* the flourish's own light at the free hand (the effect dice) */
  const h = m.handL, c = (SIG89[el] || SIG89.arcane).col;
  switch (el) {
    case 'fire': part(h.x, h.y + 0.08, h.z, fxr83(-0.2, 0.2), fxr83(1, 2.4), fxr83(-0.2, 0.2), fxr83(0.3, 0.6), 0.09, 0.02, 1, fxr83(0.4, 0.7), 0.1, 1, -1, 0.3, true); break;
    case 'frost': { const H = m.P && m.P.head; if (H) { const x = H[12] + H[8] * 0.25, y = H[13] + 0.12, z = H[14] + H[10] * 0.25; part(x, y, z, H[8] * 0.5, 0.05, H[10] * 0.5, 1.1, 0.06, 0.22, 0.85, 0.93, 1, 0.35, 0, 0.8, false); } break; }
    case 'earth': part(h.x + fxr83(-0.06, 0.06), h.y, h.z + fxr83(-0.06, 0.06), fxr83(-0.3, 0.3), fxr83(-0.2, 0.4), fxr83(-0.3, 0.3), 0.8, 0.035, 0.02, 0.55, 0.45, 0.32, 1, 9, 0.1, false); break;
    case 'water': part(h.x, h.y, h.z, fxr83(-0.3, 0.3), fxr83(-0.5, 0.3), fxr83(-0.3, 0.3), 0.7, 0.04, 0.01, 0.55, 0.8, 1, 1, 7, 0.1, true); break;
    case 'shadow': part(h.x + fxr83(-0.1, 0.1), h.y, h.z + fxr83(-0.1, 0.1), 0, fxr83(0.2, 0.6), 0, 1, 0.12, 0.3, 0.12, 0.04, 0.2, 0.6, -0.1, 0.4, false); break;
    case 'nature': part(h.x, h.y + 0.1, h.z, fxr83(-0.3, 0.3), fxr83(0.3, 0.9), fxr83(-0.3, 0.3), 1.2, 0.05, 0.03, 0.4, 0.85, 0.3, 1, -0.2, 0.5, false); break;
    case 'wind': part(h.x, h.y, h.z, fxr83(-2, 2), fxr83(0, 0.8), fxr83(-2, 2), 0.5, 0.07, 0.02, 0.8, 1, 0.92, 0.6, 0, 0.6, true); break;
    case 'storm': beam(h.x, h.y, h.z, h.x + fxr83(-0.18, 0.18), h.y + fxr83(-0.1, 0.2), h.z + fxr83(-0.18, 0.18), 0.025, 0.7, 0.88, 1, 1, 0, 1, true); break;
    default: part(h.x + fxr83(-0.08, 0.08), h.y + fxr83(0.05, 0.2), h.z + fxr83(-0.08, 0.08), 0, fxr83(0.3, 0.7), 0, 0.9, 0.06, 0.02, c[0], c[1], c[2], 1, -0.2, 0.4, true);
  }
}
/* Earth lands like a rock (land60) */
function landEarth89(m, v) { const S = m.sty89; if (S && S.el === 'earth' && v > 6 && m.dist < 40) { mo60(m).sqV += Math.min(1.5, (v - 6) * 0.08); for (let i = 0; i < 8; i++) { const a = fxr83(0, TAU); part(m.pos.x + Math.cos(a) * 0.3, m.pos.y + 0.05, m.pos.z + Math.sin(a) * 0.3, Math.cos(a) * fxr83(1, 2.5), fxr83(0.3, 1.2), Math.sin(a) * fxr83(1, 2.5), 0.7, 0.18, 0.4, 0.55, 0.48, 0.38, 0.5, 2, 1.5, false); } } }
/* each step leaves a trace of the mage's magic when it runs near you (step60; the step's own dice, VR60, and the effect dice) */
function stepFx89(m, i, sp) {
  { const M0 = m.mo60, F0 = M0 && M0.ft && M0.ft[i]; if (F0) { const sy0 = Math.sin(m.yaw), cy0 = Math.cos(m.yaw), x0 = m.pos.x + F0[0] * cy0 + F0[1] * sy0, z0 = m.pos.z - F0[0] * sy0 + F0[1] * cy0; EnvironmentFX18.footstep(m, x0, m.pos.y, z0, sp); } }
  const S = m.sty89; if (!S || S === STYN89 || !(m.dist < 26) || sp < 3 || G.paused || VR60() > 0.55) return;
  const M = m.mo60, F = M.ft[i], sy = Math.sin(m.yaw), cy = Math.cos(m.yaw), x = m.pos.x + F[0] * cy + F[1] * sy, z = m.pos.z - F[0] * sy + F[1] * cy, y = m.pos.y + 0.05;
  if (M.wet > 0.5) return;
  const c = (SIG89[S.el] || SIG89.arcane).col, r = () => VR60() - 0.5;
  switch (S.el) {
    case 'fire': part(x, y, z, r() * 0.6, 0.8 + VR60(), r() * 0.6, 0.5, 0.06, 0.015, 1, 0.55, 0.12, 1, -1.5, 0.4, true); break;
    case 'frost': part(x, y, z, r() * 0.8, 0.15, r() * 0.8, 0.9, 0.14, 0.35, 0.85, 0.94, 1, 0.35, 0, 1.2, true); break;
    case 'storm': beam(x, y, z, x + r() * 0.35, y + 0.08 + VR60() * 0.15, z + r() * 0.35, 0.018, 0.7, 0.88, 1, 1, 0, 1, true); break;
    case 'nature': part(x, y + 0.05, z, r() * 0.6, 0.4 + VR60() * 0.4, r() * 0.6, 1.2, 0.05, 0.04, 0.45, 0.82, 0.32, 1, 0.3, 0.8, false); break;
    case 'shadow': part(x, y, z, r() * 0.4, 0.25, r() * 0.4, 1.1, 0.16, 0.4, 0.1, 0.04, 0.14, 0.45, -0.1, 1, false); break;
    case 'light': part(x, y + 0.05, z, r() * 0.2, 0.5 + VR60() * 0.5, r() * 0.2, 0.7, 0.05, 0.01, 1, 0.92, 0.6, 1, -0.3, 0.5, true); break;
    case 'wind': part(x, y + 0.1, z, -m.vel.x * 0.25 + r(), 0.3, -m.vel.z * 0.25 + r(), 0.5, 0.12, 0.3, 0.85, 1, 0.92, 0.3, 0, 1.4, true); break;
    case 'water': part(x, y, z, r() * 1.2, 0.8 + VR60() * 0.6, r() * 1.2, 0.5, 0.04, 0.01, 0.55, 0.8, 1, 0.9, 9, 0.1, true); break;
    case 'earth': part(x, y, z, r() * 1.2, 0.5 + VR60() * 0.5, r() * 1.2, 0.6, 0.12, 0.3, 0.55, 0.46, 0.36, 0.45, 2, 1.5, false); break;
    default: part(x, y + 0.05, z, r() * 0.3, 0.4 + VR60() * 0.3, r() * 0.3, 0.8, 0.05, 0.015, c[0], c[1], c[2], 1, -0.2, 0.5, true);
  }
}
//# sourceURL=game/4-mages/1930_v88_3_motion.js
