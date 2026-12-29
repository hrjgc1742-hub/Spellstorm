/* ===== 0180_loot-gear-lying-about.js · 5 World ===== */ 'use strict';
/* ===== Loot: gear lying about (scrolls, weapons and tomes) ===== */
function spawnLoot(kind, x, z, y) {
  const L = { kind, x, z, y: y !== undefined ? y : groundAt(x, z, terrainH(x, z) + 3), ph: Math.random() * TAU, alive: true, vx: 0, vy: 0, vz: 0, fall: false, delay: 0, high: false };
  G.loot.push(L); return L;
}
/* one step of a flung or thrown thing: Verlet — position and last position (time-corrected for a longer frame); walls bounce it back.
   It says what it touched: 1 the ground (it bounces a little first, then rests), 2 a wall, 0 nothing (the belt's throws: 0395) */
function fly56(L, dt) {
  if (L.ox === undefined) { L.ox = L.x - L.vx * dt; L.oy = L.y - L.vy * dt; L.oz = L.z - L.vz * dt; L.dt0 = dt; }
  const s = dt / (L.dt0 || dt), vx = (L.x - L.ox) * s, vy = (L.y - L.oy) * s - 22 * dt * dt, vz = (L.z - L.oz) * s, px = L.x, pz = L.z;
  L.dt0 = dt; L.ox = L.x; L.oy = L.y; L.oz = L.z; L.x += vx; L.y += vy; L.z += vz;
  let hit = 0;
  if (pointBlocked(L.x, L.y + 0.4, L.z) && !pointBlocked(px, L.y + 0.4, pz)) { L.x = px; L.z = pz; L.ox = px + vx * 0.4; L.oz = pz + vz * 0.4; hit = 2; }
  const g = groundAt(L.x, L.z, L.y + 0.5);
  if (L.y <= g) { hit = 1; L.y = g; if (vy / dt < -4.5) { L.oy = g + vy * 0.32; L.ox = L.x - vx * 0.55; L.oz = L.z - vz * 0.55; } else { L.fall = false; L.ox = undefined; L.high = L.y > terrainH(L.x, L.z) + 2; } }   /* (a small bounce first) */
  return hit;
}
function canTake(m, L) { if (L.kind === 'book' && m.isPlayer) return scrollBetter88(m, L); if (L.kind === 'book' || L.kind === 'tome') return !m.isPlayer && wants38(m, L); if (L.kind === 'item') return L.mine54 !== m && beltRoom25(m, L.ik) >= 0; return L.kind === 'gear' && L.mine54 !== m && gearUp25(m, L); }   /* (not the piece you just dropped, u54) */
const LOOTCELL48 = new Map(); LOOTCELL48.g63 = 0;
function updateLoot(dt) {
  for (const L of G.loot) {
    if (!L.alive) continue;
    if (L.delay > 0) L.delay -= dt;
    if (L.fall && dt > 0) fly56(L, dt);
  }
  /* loot sorted into 4 m cells once a frame, so each mage checks only the cells around it (was every mage x every item) */
  const LC = LOOTCELL48, gen = ++LOOTCELL48.g63;   /* (the cells are kept and refilled — the map and a new array per cell were rebuilt every frame) */
  for (const L of G.loot) { if (!L.alive || L.delay > 0) continue; const k = (Math.floor(L.x / 4) + 512) * 1024 + Math.floor(L.z / 4) + 512; let a = LC.get(k); if (!a) LC.set(k, a = []); if (a.g63 !== gen) { a.g63 = gen; a.length = 0; } a.push(L); }
  for (const m of G.mages) {
    if (m.state !== 'alive' || m.isMon) continue;
    const ci = Math.floor(m.pos.x / 4) + 512, cj = Math.floor(m.pos.z / 4) + 512;
    for (let di = -1; di <= 1; di++) for (let dj = -1; dj <= 1; dj++) { const cell = LC.get((ci + di) * 1024 + cj + dj); if (cell && cell.g63 === gen) for (const L of cell) {
      if (!L.alive || L.delay > 0) continue;
      const dx = L.x - m.pos.x, dz = L.z - m.pos.z;
      if (dx * dx + dz * dz > 3.3 || Math.abs(L.y - m.pos.y) > 2.6) continue;
      if (m.isPlayer && (L.kind === 'tome' || (L.kind === 'book' && !scrollBetter88(m, L)))) continue;   /* you take tomes with E */
      if (canTake(m, L)) collect(m, L);
      else if (m.isPlayer && L.kind === 'gear' && L.mine54 !== m && !swap25(m, L) && G.time - G.fullMsgT > 5) G.fullMsgT = G.time;   /* (a piece E can swap says so itself: drawPrompts) */
    } }
  }
  if (G.loot.length > 900) G.loot = G.loot.filter(l => l.alive);
}
function collect(m, L) {
  if (L.kind === 'tome' && !learnTome66(m, L.el)) return;   /* a Path Tome */
  L.alive = false;
  const col = lootColor(L);
  if (m.dist < 80 || m.isPlayer) {
    burst(L.x, L.y + 1.1, L.z, col, 18, 4, 0.6, 0.18, -2);
    for (let i = 0; i < 6; i++) {
      const a = i / 6, x = lerp(L.x, m.pos.x, a), y = lerp(L.y + 0.9, m.pos.y + 1.15, a) + Math.sin(a * Math.PI) * 0.45, z = lerp(L.z, m.pos.z, a);
      part(x, y, z, (m.pos.x - L.x) * 0.6, 0.6, (m.pos.z - L.z) * 0.6, 0.35 + a * 0.15, 0.18, 0.03, col[0], col[1], col[2], 0.9, -0.5, 0.2, true);
    }
  }
  if (m.state === 'alive' && !m.act15 && L.kind !== 'item' && typeof act15 === 'function') act15(m, 'open', 1.4);
  if (L.kind === 'book') { L.alive = true; takeScroll70(m, L); }   /* a scroll */
  else if (L.kind === 'item') takeItem25(m, L);   /* onto the belt (0395) */
  else if (L.kind !== 'tome') takeGear16(m, L);
}
//# sourceURL=game/5-world/0180_loot-gear-lying-about.js
