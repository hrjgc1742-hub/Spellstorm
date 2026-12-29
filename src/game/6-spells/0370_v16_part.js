/* ===== 0370_v16_part.js · 6 Spell Engine ===== */ 'use strict';
/* ===== v16 (what is left: shared helpers for area spells) ===== */



/* ---------- helpers ---------- */
function qUp16(dx, dy, dz, out) { const l = hyp3(dx, dy, dz) || 1; dx /= l; dy /= l; dz /= l; let x = dz, y = 0, z = -dx, w = 1 + dy; if (w < 1e-5) { x = 1; z = 0; w = 0; } const n = hyp4(x, y, z, w) || 1; out[0] = x / n; out[1] = y / n; out[2] = z / n; out[3] = w / n; return out; }
function foesIn16(m, x, y, z, R, dy, free) { if (G.dome89 && R === G.dome89.R) R = Math.min(R, wave89(G.dome89)); const out = []; for (const q of G.mages) { if (q === m || q.state !== 'alive' || ally(q, m)) continue; const dx = q.pos.x - x, dz = q.pos.z - z; if (dx * dx + dz * dz > R * R || Math.abs(q.pos.y - y) > (dy || 5)) continue; if (!free && dx * dx + dz * dz > 2.56 && !hasLOS(x, y + 0.4, z, q.pos.x, q.pos.y + (q.isMon ? q.hitY : 1) + 0.1, q.pos.z)) continue; out.push(q); } return out; }   /* (v2.16: walls block it, as they block a blast: areaHitCore — free: a zone you stand in, the sand or the rain, reaches you wherever you stand in it) */   /* (in the darkness, only where its wave has reached: 1950) */
function cc16(q) { return !(q.ccT9 > G.time) && !q.isBoss; }
function see16(x, z, d) { return hyp(x - cam.x, z - cam.z) < (d || 170); }

/* spikes / shards / rocks bursting out of the ground and sinking again */
function spikesFx16(x, y, z, R, n, col, life, hMul, mesh, e) {
  n = Math.max(2, Math.round(n * 0.55)); life *= 0.85; hMul *= 0.75; if (e !== undefined) e *= 0.6;   /* (fewer and smaller — ice no longer bursts out of everything) */
  const S = []; for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(-0.3, 0.3), d = R * rnd(0.2, 0.95), sx = x + Math.cos(a) * d, sz = z + Math.sin(a) * d; S.push([sx, groundAt(sx, sz, y + 2), sz, rnd(0.7, 1.3) * hMul, rnd(-0.35, 0.35), rnd(-0.35, 0.35), rnd(0, TAU), rnd(0.8, 1.25)]); }
  fx15(life, (E, k) => { const f = Math.min(1, k * 9) * (k > 0.75 ? 1 - (k - 0.75) / 0.25 : 1); for (const s of S) instYaw15(mesh || 'spike', s[0], s[1] - 0.3, s[2], 1, s[6], s[4], s[5], col, e === undefined ? 0.3 : e, s[7] * f + 0.05, s[3] * f, s[7] * f + 0.05); }, { x, z });
}
/* a crowd-control helper: only on a foe not held recently (cc16) and the ground under a point */
function cc19(q, fn, t) { if (!cc16(q)) return; fn(q); q.ccT9 = G.time + (t || 2.5); }
function gy19(x, z, y) { return groundAt(x, z, y + 3); }
/* (merged from 0380_v16_the-right-clicks-you-cast.js) */
const SELF16 = { holyShield: 1, tailwind: 1, overcharge: 1, regrowth: 1 };   /* (Sunbeam lands where you aim — an area spell) */
//# sourceURL=game/6-spells/0370_v16_part.js
