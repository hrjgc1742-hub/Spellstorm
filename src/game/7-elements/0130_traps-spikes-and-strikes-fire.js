/* ===== 0130_traps-spikes-and-strikes-fire.js · 7 Elements ===== */ 'use strict';
/* ===== Traps, spikes and strikes: Fire Mine, Ice Spikes and Thunderstrike (tree modes, v67) ===== */
const STORM_COL = [1.0, 0.9, 0.38];
/* how far a beam from o along */
function rayEnd(o, dx, dy, dz, maxD, sink) { for (let t = 0.6; t <= maxD; t += 0.5) { const x = o.x + dx * t, y = o.y + dy * t, z = o.z + dz * t; if (y < terrainH(x, z) - (sink || 0) || pointBlocked(x, y, z)) return t; } return maxD; }
function groundSpot(m, ax, ay, az, maxD) {
  let dx = ax - m.pos.x, dz = az - m.pos.z; const d = hyp(dx, dz); if (d > maxD) { dx *= maxD / d; dz *= maxD / d; }
  const x = m.pos.x + dx, z = m.pos.z + dz; return { x, z, y: groundAt(x, z, Math.max(ay, terrainH(x, z)) + 1.5) };
}
function updateTraps(dt) {   /* the spikes left behind (Frost's ice spikes) */
  for (let i = G.spikes.length - 1; i >= 0; i--) { const s = G.spikes[i]; s.t += dt; if (s.t > s.life) G.spikes.splice(i, 1); }
}
//# sourceURL=game/7-elements/0130_traps-spikes-and-strikes-fire.js
