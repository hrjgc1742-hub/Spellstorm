/* ===== 0390_v16_tiered-gear-and-chests-v34.js · 6 Spell Engine ===== */ 'use strict';
/* ===== Tiered gear and chests (Royale) ===== */
const TIER16 = [null,
  { name: 'Uncommon', col: [0.38, 0.88, 0.38], css: '#62dc62', v: 0.05 },
  { name: 'Rare', col: [0.32, 0.62, 1], css: '#56a0ff', v: 0.10 },
  { name: 'Epic', col: [0.74, 0.42, 1], css: '#b878ff', v: 0.15 },
  { name: 'Legendary', col: [1, 0.78, 0.25], css: '#ffc640', v: 0.20 }];
const GEAR16 = { cape: { name: 'Magic Cape', icon: '◈', what: (v, t) => `bubble 100 · defense ${capeDef95(t)} — it soaks ${100 + capeDef95(t)}` }, hat: { name: 'Hat', icon: '▲', what: (v, t) => `+${+(v * 100).toFixed(1)}% damage · your spells fly ${hatSpdPct95(t)}% faster` },
  relic: { name: 'Ring', icon: '○', what: (v, t, k) => ringWhat95(t, k) } };   /* the Artifact is a Ring — of Life, of Mana or Omni */
GEAR16.boots = { name: 'Boots', icon: '▼', what: (v, t) => `you run ${bootRunPct95(t)}% faster · flying costs ${FLY40[t].cost} mana a second` };   /* (no height of their own — one sky for all) */   /* v40 (FLY40) */
const GSLOTS16 = ['cape', 'hat', 'relic', 'boots'];
function capeShield16(t) { return t ? 100 : 0; }   /* its rarity is its defense (capeDef95) */
function relicName16(k) { return k === 'life' ? 'Ring of Life' : k === 'omni' ? 'Omni Ring' : 'Ring of Mana'; }   
function gearName16(slot, k) { return slot === 'relic' ? relicName16(k) : GEAR16[slot].name; }
function newGear16() { return { cape: 0, hat: 0, relic: 0, boots: 0, rk: null, pk: { cape: null, hat: null, relic: null, boots: null }, dur: { cape: 100, hat: 100, relic: 100, boots: 100 } }; }   /* (a perk and a wear a piece: 0395) */
function rollSlot16() { const r = Math.random(); return r < 0.28 ? 'cape' : r < 0.53 ? 'hat' : r < 0.75 ? 'relic' : 'boots'; }
const CHEST16 = [null,
  { name: 'Chest', gear: [1, 1], odds: [0.6, 0.3, 0.09, 0.01], col: [0.55, 0.4, 0.26], trim: [0.62, 0.62, 0.66] },
  { name: 'Rare chest', gear: [1, 2], odds: [0.2, 0.45, 0.28, 0.07], col: [0.32, 0.36, 0.5], trim: [0.45, 0.7, 1] },
  { name: 'Vault', gear: [2, 2], odds: [0, 0.2, 0.5, 0.3], col: [0.4, 0.3, 0.16], trim: [1, 0.8, 0.3] }];
function gearTier16(m, slot) { return m.gear16 ? m.gear16[slot] || 0 : 0; }
function gearV16(m, slot) { const t = gearTier16(m, slot); return t ? TIER16[t].v : 0; }
/* (rarities are rolled by rollTier66 / rollChestDrop66) */
function spawnGear16(slot, tier, x, z, y, fling, rk, pk, dur) {
  const L = spawnLoot('gear', x, z, y); L.slot = slot; L.tier = tier; if (slot === 'relic') L.rk = rk || ringKind95();   /* (Life 40% · Mana 40% · Omni 20%) */
  L.pk = pk !== undefined ? pk : rollPerk25(slot, tier); L.dur = dur || 100;   /* its perk, its wear (a piece that was worn keeps both) */
  if (fling) { const a = rnd(0, TAU), v = rnd(1.8, 3.4); L.vx = Math.cos(a) * v; L.vz = Math.sin(a) * v; L.vy = rnd(4, 6.5); L.fall = true; L.delay = 0.45; }
  return L;
}

/* (the attacker's hat multiplies damage in, step 3) */

/* picking up / dropping */
function takeGear16(m, L) {
  const g = m.gear16 || (m.gear16 = newGear16()), old = g[L.slot], ork = g.rk, opk = g.pk[L.slot], odur = durOf25(m, L.slot);
  g[L.slot] = L.tier; if (L.slot === 'relic') g.rk = L.rk; g.pk[L.slot] = L.pk || null; g.dur[L.slot] = L.dur || 100;
  if (L.slot === 'cape') { const S = capeShield16(L.tier), add = S - m.shieldMax; m.shieldMax = S; m.shield = Math.min(S, m.shield + Math.max(0, add)); }   /* a better cape: the extra shield comes charged (plus a Violet scroll's 10) */
  if (old > 0) { const O = spawnGear16(L.slot, old, m.pos.x, m.pos.z, m.pos.y + 1.2, true, ork, opk, odur); if (m.isPlayer) { O.mine54 = m; DROP54.push(O); } }   /* (yours waits until you walk away, as a dropped piece does) */
  if (m.isPlayer) sfx('upgrade', m.pos);
  regear39(m);
}
function dropGear16(m) { if (m.gear16) { for (const slot of GSLOTS16) if (m.gear16[slot] > 0) spawnGear16(slot, m.gear16[slot], m.pos.x, m.pos.z, m.pos.y + 1.2, true, m.gear16.rk, perk25(m, slot), durOf25(m, slot)); m.gear16 = newGear16(); m.shieldMax = 0; m.shield = 0; } regear39(m); }
function gearDrop16(m, big) {
  const n = big ? 3 : Math.random() < 0.35 ? 1 : 0;
  for (let i = 0; i < n; i++) spawnGear16(rollSlot16(), rollTier66(big), m.pos.x, m.pos.z, m.groundY + 1.5, true);
  if (big) {
    spawnItem25(rollItem25(), m.pos.x, m.pos.z, m.groundY + 1.5, 1, true);
    spawnItem25(rollItem25(), m.pos.x, m.pos.z, m.groundY + 1.5, 1, true);
    if (typeof spawnScroll70 === 'function') spawnScroll70(Math.random() < 0.35 ? 5 : 4, m.pos.x, m.pos.z, m.groundY + 1.6, true);
  } else if (Math.random() < 0.55) spawnItem25(rollItem25(), m.pos.x, m.pos.z, m.groundY + 1.5, 1, true);   /* (and a draught or a tool: 0395) */
}

/* ---------- randomized chests across the single handcrafted realm ---------- */
function spawnChestsCore16() {
  G.chests16 = [];
  const add = (x, z, tier, y) => {
    const gy = y !== undefined ? y : groundAt(x, z, terrainH(x, z) + 3);
    if (gy < -0.3 || pointBlocked(x, gy + 0.5, z)) return false;
    if (G.chests16.some(c => hyp(c.x - x, c.z - z) < 3.6)) return false;
    G.chests16.push({ x, y: gy, z, tier, yaw: Math.random() * TAU, prog: 0, alive: true, openT: -1, kind: 'chest' });
    return true;
  };
  const near = (cx, cz, R, tier, tries) => {
    for (let t = 0; t < (tries || 18); t++) {
      const a = Math.random() * TAU, d = Math.sqrt(Math.random()) * R;
      if (add(cx + Math.cos(a) * d, cz + Math.sin(a) * d, tier)) return true;
    }
    return false;
  };
  const rollTier = (bias) => {
    const r = Math.random();
    if (bias === 'vault') return r < 0.78 ? 3 : 2;
    if (bias === 'high') return r < 0.24 ? 3 : r < 0.72 ? 2 : 1;
    return r < 0.09 ? 3 : r < 0.42 ? 2 : 1;
  };
  const pool = [];
  for (const p of WORLD.pois) {
    switch (p.kind) {
      case 'castle': for (let i = 0; i < 12; i++) pool.push({ x: p.x, z: p.z, R: p.r * 0.78, b: i < 4 ? 'high' : 'std' }); break;
      case 'ruincity99': for (let i = 0; i < 7; i++) pool.push({ x: p.x, z: p.z, R: p.r * 0.8, b: 'high' }); break;
      case 'town': for (let i = 0; i < 6; i++) pool.push({ x: p.x, z: p.z, R: p.r * 0.82, b: i === 0 ? 'high' : 'std' }); break;
      case 'market39': for (let i = 0; i < 4; i++) pool.push({ x: p.x, z: p.z, R: 28, b: i === 0 ? 'high' : 'std' }); break;
      case 'ruins': for (let i = 0; i < 3; i++) pool.push({ x: p.x, z: p.z, R: p.r * 0.82, b: i === 0 ? 'high' : 'std' }); break;
      case 'henge': case 'crater': for (let i = 0; i < 2; i++) pool.push({ x: p.x, z: p.z, R: p.r * 0.55, b: 'high' }); break;
      case 'spire': case 'peak': case 'ember': case 'tower': for (let i = 0; i < 3; i++) pool.push({ x: p.x, z: p.z, R: p.r * 0.72, b: 'high' }); break;
      case 'camp16': for (let i = 0; i < 3; i++) pool.push({ x: p.x, z: p.z, R: 11, b: i === 0 ? 'high' : 'std' }); break;
      case 'shrine16': case 'shrine': pool.push({ x: p.x, z: p.z, R: Math.min(8, p.r * 0.65), b: 'high' }); break;
      case 'vault16':
        /* every vault always holds at least one high-value treasure chest */
        near(p.x, p.z, 3.2, rollTier('vault'), 20);
        if (Math.random() < 0.45) pool.push({ x: p.x, z: p.z, R: 8, b: 'high' });
        break;
      case 'harbor': case 'wreck16': for (let i = 0; i < 2; i++) pool.push({ x: p.x, z: p.z, R: Math.max(6, p.r * 0.5), b: 'std' }); break;
      default: pool.push({ x: p.x, z: p.z, R: p.r * 0.75, b: 'std' });
    }
  }
  for (const b of SHAPE82.bridges || []) {
    pool.push({ x: b.x + b.vx * (b.a + 5), z: b.z + b.vz * (b.a + 5), R: 6, b: 'std' });
    pool.push({ x: b.x - b.vx * (b.b + 5), z: b.z - b.vz * (b.b + 5), R: 6, b: 'std' });
  }
  for (const q of WORLD.towerLoot || []) {
    if (q.tier >= 3 || (q.p || 0) >= 0.8) add(q.x + (q.p ? 0 : 1.2), q.z, q.tier || 3, q.y);
    else pool.push({ x: q.x + (q.p ? 0 : 1.2), z: q.z, R: 0.5, y: q.y, b: 'high' });
  }
  /* shuffle anchors with fresh Math.random() so chest locations vary completely each match */
  shuffle(pool);
  const target = 62 + Math.floor(Math.random() * 18);
  let placed = 0;
  for (const slot of pool) {
    if (placed >= target) break;
    const tier = rollTier(slot.b);
    if (slot.y !== undefined ? add(slot.x, slot.z, tier, slot.y) : near(slot.x, slot.z, slot.R, tier)) placed++;
  }
  /* plus 16–26 wandering wilderness chests tucked in clearings, hills & forest edges */
  const L = WORLD.HALF - 110, wildWant = 16 + Math.floor(Math.random() * 11);
  let n = 0;
  for (let t = 0; t < 700 && n < wildWant; t++) {
    const x = rnd(-L, L), z = rnd(-L, L), h = terrainH(x, z);
    if (h < 1 || h > 45) continue;
    if (add(x, z, rollTier('std'))) n++;
  }
  for (const m of G.mages) { m.gear16 = newGear16(); m.shieldMax = m.shield = 0; }
  items25Reset();
  scatterGear34(); scatterItems25();
}
function openChest16(c, m) {
  const n0 = G.loot.length;
  c.alive = false; c.openT = G.time; const T = CHEST16[c.tier];
  const bonus = Math.random() < (c.tier === 3 ? 0.5 : c.tier === 2 ? 0.25 : 0.12) ? 1 : 0;
  const ng = T.gear[0] + (Math.random() < 0.5 ? T.gear[1] - T.gear[0] : 0) + bonus;
  for (let i = 0; i < ng; i++) { const a = c.yaw + i / ng * TAU + rnd(-0.25, 0.25), v = rnd(1.6, 3.1), L = spawnGear16(rollSlot16(), rollTier66(c.tier >= 3 || Math.random() < 0.12), c.x, c.z, c.y + 1); L.vx = Math.cos(a) * v; L.vz = Math.sin(a) * v; L.vy = rnd(4.5, 7); L.fall = true; L.delay = 0.5; }
  if (hyp(c.x - cam.x, c.z - cam.z) < 150) { burst(c.x, c.y + 0.8, c.z, CHEST16[c.tier].trim, 26, 5, 0.7, 0.25, -3, 'plain'); flash(c.x, c.y + 1.2, c.z, 8, CHEST16[c.tier].trim, 1.4); sfx(c.tier === 3 ? 'holy' : 'discover', c); }
  chestItems25(c);
  if (Math.random() < (c.tier === 3 ? 0.65 : 0.28)) spawnItem25(rollItem25(), c.x, c.z, c.y + 1.1, 1, true);
  /* chest opened visually; no clutter toast */
  if (!m || m.state !== 'alive') return;
  for (let i = n0; i < G.loot.length; i++) { const L = G.loot[i]; if (L.kind === 'gear' && L.alive && canTake(m, L)) collect(m, L); }
  const t = scrollRoll70(c.tier >= 3 || (c.tier === 2 && Math.random() < 0.35)); if (t) spawnScroll70(t, c.x, c.z, c.y + 1, true);
}
/* each mage looks only at the chests on its own patch of ground (every chest was compared with every mage, every frame). */
const CH63 = { f: 0, grid: null, of: null, n: -1, t: 0 };
function chestGrid63(C) {
  if (CH63.of === C && CH63.n === C.length && CH63.t > 0) return CH63.grid;
  const g = new Map(); for (const c of C) { const k = Math.floor(c.x / 4) * 4096 + Math.floor(c.z / 4); let a = g.get(k); if (!a) g.set(k, a = []); a.push(c); }
  CH63.grid = g; CH63.of = C; CH63.n = C.length; CH63.t = 120; return g;   /* (rebuilt every 120 frames, in case a chest is moved) */
}
function updateChests16(dt) {
  const C = G.chests16; if (!C || !C.length) return;
  const g = chestGrid63(C), f = ++CH63.f; CH63.t--;
  for (const m of G.mages) {
    if (m.state !== 'alive' || m.isMon) continue; const cx = Math.floor(m.pos.x / 4), cz = Math.floor(m.pos.z / 4);
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const a = g.get((cx + i) * 4096 + cz + j); if (!a) continue;
      for (const c of a) { if (!c.alive || c.f63 === f) continue; const dx = m.pos.x - c.x, dz = m.pos.z - c.z; if (dx * dx + dz * dz < 4.4 && Math.abs(m.pos.y - c.y) < 1.8) { c.f63 = f; c.w63 = m; } } }
  }
  for (const c of C) {
    if (!c.alive) continue;
    if (c.f63 === f) {
      if (c.prog > 0.08 && c.w63 && !c.w63.act15 && typeof act15 === 'function') act15(c.w63, 'open');
      c.prog += dt; c.who = c.w63; if (c.prog >= 0.55) openChest16(c, c.w63);
    } else c.prog = Math.max(0, c.prog - dt * 2.2);
  }
}

/* ---------- looks ---------- */
SOLID15.push(function (far) {
  const f2 = Math.min(far, 140) ** 2;
  for (const c of G.chests16 || []) {
    if (c.gift25) continue;   /* (a present is drawn as one: drawGifts25, 0795) */
    const dx = c.x - cam.x, dz = c.z - cam.z; if (dx * dx + dz * dz > f2) continue; const T = CHEST16[c.tier], s = c.tier === 3 ? 1.3 : 1, cy = Math.cos(c.yaw), sy = Math.sin(c.yaw);
    instYaw15('brick', c.x, c.y + 0.29 * s, c.z, 1, c.yaw, 0, 0, T.col, 0, 1.0 * s, 0.58 * s, 0.64 * s);
    for (const o of [-0.3, 0.3]) instYaw15('brick', c.x + cy * o * s, c.y + 0.3 * s, c.z - sy * o * s, 1, c.yaw, 0, 0, T.trim, c.tier > 1 ? 0.5 : 0.1, 0.08 * s, 0.62 * s, 0.68 * s);
    /* the lid swings open about its back edge (hinge at local z = -0.32, on top of the body); cracks open while unlocking */
    const pk = c.alive && c.prog > 0 ? clamp(c.prog / 0.55, 0, 1) * 0.35 + Math.sin(G.time * 28) * 0.04 * clamp(c.prog / 0.55, 0, 1) : 0;
    const open = c.openT < 0 ? pk : Math.min(1, (G.time - c.openT) / 0.32) * 1.9, hz = -0.32 * s, h = 0.11 * s, d = 0.32 * s, ly = h * Math.cos(open) + d * Math.sin(open), lz = -h * Math.sin(open) + d * Math.cos(open);
    instYaw15('brick', c.x + sy * (hz + lz), c.y + 0.58 * s + ly, c.z + cy * (hz + lz), 1, c.yaw, -open, 0, T.col, 0, 1.04 * s, 0.22 * s, 0.66 * s);
    if (c.alive) instYaw15('brick', c.x + sy * 0.33 * s, c.y + 0.5 * s, c.z + cy * 0.33 * s, 1, c.yaw, 0, 0, T.trim, 0.9, 0.16 * s, 0.18 * s, 0.05 * s);
  }
  /* (gear lying about is drawn as the item itself, outlined in its rarity — drawLoot56) */
});
function fxGear16() {
  /* (no beams of light over items — the thin rarity rim on the item itself is enough: drawLoot56) */
  for (const c of G.chests16 || []) {
    if (!c.alive) continue; const dx = c.x - cam.x, dz = c.z - cam.z, d2 = dx * dx + dz * dz; if (d2 > 19600) continue; const T = CHEST16[c.tier];
    sprite(c.x, c.y + 0.9, c.z, c.tier === 3 ? 2.4 : 1.5, T.trim[0], T.trim[1], T.trim[2], 0.35 + 0.1 * Math.sin(G.time * 3 + c.yaw));
    if (c.prog > 0.01 && near18(c.x, c.z, 35) && FXR18() < 0.55) {   /* diegetic sparkle & wobble while opening — no ground circle */
      part(c.x + (FXR18() - 0.5) * 0.9, c.y + 0.35 + FXR18() * 0.4, c.z + (FXR18() - 0.5) * 0.9, (FXR18() - 0.5) * 0.6, 1.4 + FXR18() * 1.4, (FXR18() - 0.5) * 0.6, 0.35 + FXR18() * 0.25, 0.1, 0.02, T.trim[0], T.trim[1], T.trim[2], 0.9, -1, 0.1);
    }
  }
  /* other mages' talisman glows at their chest, so you can see who is geared */
  for (const m of G.mages) { if (m.state !== 'alive' || m.isPlayer || !m.gear16 || !(m.gear16.hat >= 2) || m.dist > 45) continue;   /* (a mage with no hat key no longer breaks the frame) */ const c = TIER16[m.gear16.hat].col; sprite(m.pos.x, m.pos.y + 1.25, m.pos.z, 0.45, c[0], c[1], c[2], 0.7); }
}
function gearHud16(p, x, y) {
  if (!p) return; const g = p.gear16 || newGear16();
  if (!g.cape && !g.hat && !g.relic && !g.boots) return;   /* (the equipment page shows the empty slots) */
  let yy = y; for (const slot of GSLOTS16) { const t = g[slot]; if (!t) continue; const T = TIER16[t], G2 = GEAR16[slot]; const pk = perk25(p, slot), d = Math.round(durOf25(p, slot)); txt(`${G2.icon} ${T.name} ${gearLabel25(slot, g.rk, pk)} · ${gearWhat25(slot, t, g.rk, pk)}${d < 100 ? ' · ' + d + '%' : ''}`, x, yy, 10.5, T.css, 'left', 700); yy += 15; }
}

/* ---------- gear scattered across the island (not only in chests) ---------- */
function scatterGear34() {
  const L = WORLD.HALF - 90; let n = 0;
  for (let t = 0; t < 900 && n < 70; t++) { const x = rnd(-L, L), z = rnd(-L, L), h = terrainH(x, z); if (h < 1 || h > 45 || pointBlocked(x, h + 0.6, z)) continue; spawnGear16(rollSlot16(), rollTier66(false), x, z); n++; }   /* (the blueprint's odds) */
  for (const p of WORLD.pois) if (p.kind !== 'sky' && Math.random() < 0.6) {   /* (a free spot on dry land, as the scrolls' — it was put anywhere near the middle: inside a lair's rock, the Rift's…) */
    for (let k = 0; k < 16; k++) { const a = rnd(0, TAU), d = p.r * rnd(0.2, 0.7), x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, h = terrainH(x, z); if (h < 0.6 || pointBlocked(x, h + 0.6, z)) continue; spawnGear16(rollSlot16(), rollTier66(false), x, z); break; }
  }
}
/* the Artifact's regen and the Life / Mana springs (every frame, from i_main's updateStatus) */
function regen34(m, dt) {
  const g = m.gear16; let hp = 0, mk = 1;
  hp += hpRegen76(m);   /* 5 every 2 s once 3 s unhurt — the Artifact of Life sooner and faster */
  if (g && g.relic) { mk += ringMana95(g.relic, g.rk); if (m.hp < m.maxHp - 0.01 || m.mana < m.maxMana - 0.01) wear25(m, 'relic', WEAR25.ring * dt); }   /* (a ring wears while it gives back: 0395) */   /* (a Ring of Mana +15% to +30%; an Omni Ring 60% of it) */
  const S = m.spring34; if (S) { if (S.kind === 'life') hp += 8; else mk += 1; }
  if (hp > 0 && m.hp < m.maxHp) m.hp = Math.min(m.maxHp, m.hp + hp * dt);
  if (m.gm28 > G.time) mk *= GND28.mana.a.mana;   /* (on your own mana scar: 1990) */
  return mk;
}
//# sourceURL=game/6-spells/0390_v16_tiered-gear-and-chests-v34.js
