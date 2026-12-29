/* ===== 0980_blasts-an-explosion-kicks-everything.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== BLASTS: an explosion kicks everything loose near it ===== */
function kick69(x, y, z, R, k) {
  if (!(R > 0)) return; const R2 = R * R, dtk = k / 60;
  const push = (p, o, n) => { for (let i = 0; i < n; i++) { const q = i * 3, dx = p[q] - x, dy = p[q + 1] - y, dz = p[q + 2] - z, d2 = dx * dx + dy * dy + dz * dz; if (d2 > R2) continue; const d = Math.sqrt(d2) || 1, f = (1 - d / R) * dtk / d; o[q] -= dx * f; o[q + 1] -= (dy + d * 0.6) * f; o[q + 2] -= dz * f; } };
  for (const F of ACT69.f) if (F.p && hyp(F.x - x, F.z - z) < R + F.L) push(F.p, F.o, FW69 * FH69);
  for (const m of G.mages) { if (m.rd69 && m.fall60 && hyp(m.pos.x - x, m.pos.z - z) < R + 1) push(m.rd69.p, m.rd69.o, 15); if (m.st69 && m.st69.init && m.st69on && hyp(m.pos.x - x, m.pos.z - z) < R) for (const S of m.st69.S) push(S.p, S.o, S.n); }
  for (const D of DEBRIS15) { const dx = D.x - x, dz = D.z - z, d = hyp3(dx, D.y - y, dz); if (d > R || D.ox === undefined) continue; const f = (1 - d / R) * dtk * 0.7 / (d || 1); D.rest = false; D.ox -= dx * f; D.oz -= dz * f; D.oy -= (d * 0.8) * f; }
  for (const L of G.loot) {   /* loot hops (a piece of gear or a scroll can be blown a metre or two) */
    if (!L.alive || L.kind === 'tome') continue; const dx = L.x - x, dz = L.z - z, d = hyp(dx, dz); if (d > R * 0.8 || Math.abs(L.y - y) > 3) continue;
    const f = (1 - d / (R * 0.8)) * k * 0.35, mv = L.fall && L.ox !== undefined, s = 1 / (L.dt0 || 1 / 60);   /* (its own motion, read off the Verlet step) */
    L.vx = (mv ? (L.x - L.ox) * s : 0) + dx / (d || 1) * f; L.vz = (mv ? (L.z - L.oz) * s : 0) + dz / (d || 1) * f; L.vy = 2.5 + f; L.fall = true; L.ox = undefined;
  }
}
//# sourceURL=game/4-mages/0980_blasts-an-explosion-kicks-everything.js
