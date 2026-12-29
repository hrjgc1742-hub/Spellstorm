/* ===== 0820_v66_the-arcane-and-fire-spells.js · 7 Elements ===== */ 'use strict';
/* ===== The Arcane and Fire spells → tree modes ===== */

const ARC66 = ELEM.arcane.col, FIR66 = ELEM.fire.col;
function see66(x, z, R) { return hyp(x - cam.x, z - cam.z) < (R || 150); }
function aimOf66(m) { if (m.isPlayer) return { x: AIM.x, y: AIM.y, z: AIM.z }; const t = m.ai && m.ai.target; return t && t.state === 'alive' ? { x: t.pos.x, y: t.pos.y + 1.1, z: t.pos.z } : { x: m.pos.x + Math.sin(m.yaw) * 20, y: m.pos.y + 1.1, z: m.pos.z + Math.cos(m.yaw) * 20 }; }

/* ---------- casting (a step of cast2 / chargedSpell) ---------- */
function cast2Paths66(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P) {
  if (!isP66(id)) return false;
  return castP66(m, id, o, dx, dy, dz, ax, ay, az, M, 0);
}
function chargedPaths66(m, id, slot, o, dx, dy, dz, ax, ay, az, lv, M, col, P, c) {
  if (!isP66(id) || slot !== 'basic') return false;
  return castP66(m, id, o, dx, dy, dz, ax, ay, az, M, c);
}
function castP66(m, id, o, dx, dy, dz, ax, ay, az, M, c) {
  const X = castP67(m, id, o, dx, dy, dz, ax, ay, az, M, c); if (X !== null) return X;   /* (v67's new modes) */
  return false;
}
//# sourceURL=game/7-elements/0820_v66_the-arcane-and-fire-spells.js
