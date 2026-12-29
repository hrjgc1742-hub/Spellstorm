/* ===== 0080_sites-watchtowers-you-can-enter.js · 5 World ===== */ 'use strict';
/* ===== Sites: watchtowers you can enter ===== */
const STONE_T = [0.6, 0.58, 0.62], STONE_D = [0.47, 0.45, 0.5];
/* a box in a structure's local frame (origin o.x/o.y/o.z, turned by o.a) → mesh plus a matching collider */
function lbox(o, x0, x1, y0, y1, z0, z1, col, opt, colOpt) {
  const w = x1 - x0, h = y1 - y0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, c = Math.cos(o.a), s = Math.sin(o.a);
  const wx = o.x + cx * c + cz * s, wz = o.z - cx * s + cz * c;
  bAt(wx, wz).push().t(o.x, o.y, o.z).ry(o.a).t(cx, y0, cz).box(w, h, d, col, opt).pop();
  if (colOpt !== false) addCol(Object.assign({ t: 1, x: wx, z: wz, hw: w / 2, hd: d / 2, cs: c, sn: s, top: o.y + y1, bot: o.y + y0 }, colOpt || {}));
}
function lpt(o, lx, ly, lz) { const c = Math.cos(o.a), s = Math.sin(o.a); return { x: o.x + lx * c + lz * s, y: o.y + ly, z: o.z - lx * s + lz * c }; }
/* Watchtower: 9×9 m, three floors */
function buildWatchtower(x, y, z, a, R) { return place854('Watchtower_A', x, z, a, R, { y, required: true }); }
function buildSites(R) {
  R39 = R; roads39(); bridges82();
  for (const s of WORLD.sites) buildWatchtower(s.x, s.h, s.z, s.a, R);
}

/* ---------- mana springs (and life springs) ---------- */
const LIFE_COL34 = [0.4, 1, 0.5], SPRING_R34 = 5.5;
function placeSprings(R) {
  const poiAt = (x, z, pad) => WORLD.pois.some(p => p.kind !== 'sky' && hyp(x - p.x, z - p.z) < p.r * pad) || WORLD.sites.some(s => hyp(x - s.x, z - s.z) < s.r * 1.6);
  const L = WORLD.HALF - 70;
  for (let i = 0; i < 2800 && WORLD.springs.length < 44; i++) {
    const x = (R() * 2 - 1) * L, z = (R() * 2 - 1) * L, y = terrainH(x, z);
    if (y < 2 || y > 30 || poiAt(x, z, 1.15) || blockedNear(x, z, 3)) continue;
    if (WORLD.springs.some(s => hyp(s.x - x, s.z - z) < 62) || WORLD.ups.some(u => hyp(u.x - x, u.z - z) < 12)) continue;
    const kind = WORLD.springs.length % 2 ? 'life' : 'mana', SC = kind === 'life' ? LIFE_COL34 : MANA_COL;   /* half are Life Springs (heal), half Mana Springs (mana flows twice as fast) */
    propCrystals(x, y, z, 1.5, SC, R, 5, 0.85);
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU + R() * 0.5, d = 2.6 + R() * 1.6, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, py = terrainH(px, pz), sb = bAt(px, pz); sb.push().t(px, py - 0.04, pz).ico(0.28, [0.24, 0.24, 0.28], { jit: 0.22, sy: 0.35 }).pop(); sb.push().t(px, py - 0.02, pz).ry(-a).rz(-(0.2 + R() * 0.35)); crystalShard99(sb, 0.14 + R() * 0.08, 0.6 + R() * 0.55, [SC[0] * 0.42, SC[1] * 0.42, SC[2] * 0.48], SC, [Math.min(1, SC[0] * 0.45 + 0.55), Math.min(1, SC[1] * 0.45 + 0.55), Math.min(1, SC[2] * 0.45 + 0.55)], 0.3, 0.88, 6); sb.pop(); }
    if (kind === 'life') decal(DEC_A, x, z, 6.5, 0.2, 0.75, 0.3, 0.55, 0, 3); else decal(DEC_A, x, z, 6.5, 0.16, 0.42, 0.85, 0.55, 0, 3);
    WORLD.springs.push({ x, y, z, kind });
  }
}

/* ---------- biome vegetation ---------- */
let VEGK = 1; /* vegetation density multiplier (1.15 on the bigger island) */
function placeVegetationBase(R) {
  const H = WORLD.HALF;
  const SITE = { kind: 'site' };
  const poiAt = (x, z, pad) => { for (const p of WORLD.pois) if (p.kind !== 'sky' && hyp(x - p.x, z - p.z) < p.r * pad) return p; for (const s of WORLD.sites) if (hyp(x - s.x, z - s.z) < s.r * (pad + 0.3)) return SITE; return null; };
  const inSite = (x, z) => WORLD.sites.some(s => hyp(x - s.x, z - s.z) < s.r * 1.2);
  const slope = (x, z) => { const h = terrainH(x, z); return Math.max(Math.abs(terrainH(x + 1.5, z) - h), Math.abs(terrainH(x, z + 1.5) - h)) / 1.5; };
  const randLand = (lo, hi) => { for (let t = 0; t < 30; t++) { const x = (R() * 2 - 1) * H, z = (R() * 2 - 1) * H, h = terrainH(x, z); if (h > lo && h < hi) return [x, h, z]; } return null; };
  const keepOut = (x, z) => WORLD.ups.some(u => hyp(u.x - x, u.z - z) < 5.0) || WORLD.springs.some(s => hyp(s.x - x, s.z - z) < 6.5) || inSite(x, z);
  /* fast O(1) spatial grids keeping ALL Tier 1 & Tier 2 roads clear of clutter */
  const roadTight = new Set(), roadWide = new Set();
  for (const q of ROADPTS48) {
    const rx = Math.floor(q[0] / 5), rz = Math.floor(q[1] / 5);
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) roadTight.add((rx + dx) + ',' + (rz + dz));
    const wx = Math.floor(q[0] / 6), wz = Math.floor(q[1] / 6);
    for (let dx = -1; dx <= 1; dx++) for (let dz = -1; dz <= 1; dz++) roadWide.add((wx + dx) + ',' + (wz + dz));
  }
  const onRoad97 = (x, z) => roadTight.has(Math.floor(x / 5) + ',' + Math.floor(z / 5));
  const nearRoad98 = (x, z) => roadWide.has(Math.floor(x / 6) + ',' + Math.floor(z / 6));
  const plantBio = (x, h, z, sc, bi, war, inForest) => {
    if (war === 3) return false;
    if (war === 2) { if (R() < 0.58) return false; propDeadTree(x, h, z, sc, R, [0.12, 0.1, 0.13]); return true; }
    if (war === 1) { if (R() < 0.72) return false; propDeadTree(x, h, z, sc, R, [0.24, 0.19, 0.15]); return true; }
    if (inForest) { if (R() < 0.55) propPine(x, h, z, sc, R); else propTree(x, h, z, sc, R, TREE_DARK); return true; }
    if (bi === B_FROST) { propPine(x, h, z, sc, R, true); return true; }
    if (bi === B_BAD) { if (R() < 0.7) propCactus(x, h, z, 0.85 + R() * 0.45, R); else propDeadTree(x, h, z, sc * 0.85, R, [0.46, 0.37, 0.29]); return true; }
    if (bi === B_BLOSSOM) { if (R() < 0.52) propCherry(x, h, z, sc, R); else propTree(x, h, z, sc, R, [[0.34, 0.6, 0.28], [0.42, 0.66, 0.32]]); return true; }
    if (bi === B_AUTUMN) { if (R() < 0.22) propPine(x, h, z, sc, R); else propTree(x, h, z, sc, R, TREE_AUTUMN); return true; }
    if (h > 15 || NZ.e(x * 0.02, z * 0.02) > 0.2) propPine(x, h, z, sc, R); else propTree(x, h, z, sc, R, TREE_MEADOW);
    return true;
  };
  let placed = 0;
  /* 1) Organized Woodland Groves — layered clusters (tall core, mid ring, understory shrubs) with open meadow sightlines */
  const groves = [];
  for (let t = 0; t < 1600 && groves.length < 44; t++) {
    const q = randLand(2.0, 34); if (!q) continue; const [gx, gh, gz] = q;
    if (slope(gx, gz) > 0.55 || keepOut(gx, gz) || nearRoad98(gx, gz)) continue;
    const p = poiAt(gx, gz, 1.1); if (p && p.kind !== 'forest' && p.kind !== 'peak') continue;
    const bi = biomeAt(gx, gz, gh), fd = forestD(gx, gz);
    if (bi === B_BAD && R() > 0.28) continue;
    if (!p && fd < 0.14 && R() > 0.22) continue;
    const gr = (bi === B_BAD ? 18 : 26) + R() * 26;
    if (groves.some(g => hyp(g.x - gx, g.z - gz) < (g.r + gr) * 0.62)) continue;
    groves.push({ x: gx, z: gz, r: gr, bi, forest: !!(p && p.kind === 'forest') });
  }
  /* add dedicated woodland belts around forest POIs so Whisperwood & Mistwood stay lush */
  for (const p of WORLD.pois) if (p.kind === 'forest') groves.push({ x: p.x, z: p.z, r: p.r * 1.12, bi: biomeAt(p.x, p.z, terrainH(p.x, p.z)), forest: true });
  for (const g of groves) {
    const want = g.bi === B_BAD ? Math.round(g.r * 0.35) : g.forest ? Math.round(g.r * 1.65) : Math.round(g.r * 1.05);
    for (let k = 0; k < want * 3 && placed < 3400; k++) {
      if (k > want && k > 12) break;
      const a = R() * TAU, rr = Math.pow(R(), 0.72) * g.r, x = g.x + Math.cos(a) * rr, z = g.z + Math.sin(a) * rr;
      const h = terrainH(x, z); if (h < 1.9 || h > 42 || slope(x, z) > 0.75 || keepOut(x, z) || nearRoad98(x, z)) continue;
      if (g.forest && hyp(x - g.x, z - g.z) < 10) continue;
      const p = poiAt(x, z, 1.05); if (p && p.kind !== 'forest' && p.kind !== 'peak') continue;
      if (blockedNear(x, z, g.bi === B_BAD ? 3.2 : 3.0)) continue;
      const core = 1 - rr / g.r, sc = 0.72 + core * 0.52 + R() * 0.25, war = warAt88(x, z);
      if (plantBio(x, h, z, sc, biomeAt(x, z, h), war, g.forest)) placed++;
      if (!war && g.bi !== B_BAD && g.bi !== B_FROST && rr > g.r * 0.6 && R() < 0.48) {
        const sx = x + Math.cos(a) * 2.1, sz = z + Math.sin(a) * 2.1, sy = terrainH(sx, sz);
        if (sy > 1.7 && !nearRoad98(sx, sz) && !blockedNear(sx, sz, 1.1)) {
          const sbi = biomeAt(sx, sz, sy), scol = sbi === B_AUTUMN ? [0.78, 0.44, 0.16] : sbi === B_BLOSSOM ? (R() < 0.28 ? [0.93, 0.66, 0.77] : [0.34, 0.58, 0.26]) : [0.24, 0.48, 0.2];
          bAt(sx, sz).push().t(sx, sy + 0.08, sz).ico(0.55 + R() * 0.42, scol, { jit: 0.22, vary: 0.12, sy: 0.68, sw: 0.15 }).pop();
        }
      }
    }
  }
  /* 2) Neat Settlement Orchards — ordered rows of biome-matched trees near towns & castle in healthy fertile biomes */
  for (const p of WORLD.pois) {
    if (p.kind !== 'town' && p.kind !== 'castle') continue;
    const bi = biomeAt(p.x, p.z, terrainH(p.x, p.z));
    if (bi === B_FROST || bi === B_BAD || warAt88(p.x, p.z) === 2) continue;
    for (let t = 0; t < 24; t++) {
      const oa = R() * TAU, od = p.r + 28 + R() * 24, ox = p.x + Math.cos(oa) * od, oz = p.z + Math.sin(oa) * od;
      if (terrainH(ox, oz) < 2.0 || nearRoad98(ox, oz) || blockedNear(ox, oz, 8) || FARM47.some(f => hyp(f.x - ox, f.z - oz) < f.r + 12)) continue;
      const ca = Math.cos(oa), sa = Math.sin(oa);
      for (let r = -1; r <= 1; r++) for (let c = -1; c <= 1; c++) {
        const tx = ox + r * 6.5 * ca - c * 6.5 * sa, tz = oz + r * 6.5 * sa + c * 6.5 * ca, ty = terrainH(tx, tz);
        if (ty < 1.8 || slope(tx, tz) > 0.45 || nearRoad98(tx, tz) || blockedNear(tx, tz, 2.2) || warAt88(tx, tz)) continue;
        plantBio(tx, ty, tz, 0.78 + R() * 0.16, bi, 0, false); placed++;
      }
      break;
    }
  }
  /* 3) Natural Ridgeline / Valley Filler Clusters (softens horizons while leaving wide meadows open) */
  for (let i = 0; i < 6500 && placed < 3500; i++) {
    const q = randLand(12, 42); if (!q) continue; const [x, h, z] = q;
    if (slope(x, z) > 0.7 || keepOut(x, z) || nearRoad98(x, z) || blockedNear(x, z, 3.2)) continue;
    const p = poiAt(x, z, 1.05); if (p && p.kind !== 'peak') continue;
    if (forestD(x, z) < 0.36 && R() > 0.2) continue;
    if (plantBio(x, h, z, 0.76 + R() * 0.5, biomeAt(x, z, h), warAt88(x, z), false)) placed++;
  }
  /* 4) Clustered Rock Outcrops (1 anchor boulder + 2 satellite stones instead of lone stray rocks) */
  for (let i = 0; i < Math.round(340 * VEGK); i++) {
    const q = randLand(0.8, 44); if (!q) continue; const p = poiAt(q[0], q[2], 0.95); if (p && p.kind !== 'peak' && p.kind !== 'forest') continue; if (keepOut(q[0], q[2]) || nearRoad98(q[0], q[2]) || blockedNear(q[0], q[2], 2.5)) continue;
    const bi = biomeAt(q[0], q[2], q[1]), s0 = 1.6 + R() * 1.9, rc = bi === B_BAD ? PAL.redRock : PAL.rock;
    if (bi === B_FROST) propSnowRock(q[0], q[1], q[2], s0, R); else propRock(q[0], q[1], q[2], s0, R, rc);
    const nSub = 1 + Math.floor(R() * 3);
    for (let k = 0; k < nSub; k++) {
      const a = R() * TAU, d = s0 * 1.15 + R() * 1.8, sx = q[0] + Math.cos(a) * d, sz = q[2] + Math.sin(a) * d, sy = terrainH(sx, sz);
      if (sy < 0.6 || nearRoad98(sx, sz) || blockedNear(sx, sz, 1.0)) continue;
      if (bi === B_FROST) propSnowRock(sx, sy, sz, 0.5 + R() * 0.9, R); else propRock(sx, sy, sz, 0.5 + R() * 0.9, R, rc);
    }
  }
  for (let i = 0; i < Math.round(2400 * VEGK); i++) {
    const q = randLand(2, 32); if (!q || poiAt(q[0], q[2], 1.1) || keepOut(q[0], q[2]) || nearRoad98(q[0], q[2])) continue;
    const bi = biomeAt(q[0], q[2], q[1]);
    if (bi === B_BAD) { if (R() < 0.045 && slope(q[0], q[2]) < 0.6 && !blockedNear(q[0], q[2], 3)) propHoodoo(q[0], q[1], q[2], 0.8 + R() * 0.6, R); else if (R() < 0.14 && !blockedNear(q[0], q[2], 1)) propShrub(q[0], q[1], q[2], 0.4 + R() * 0.3, [0.55, 0.49, 0.28]); }
    else if (bi === B_FROST) { if (R() < 0.03 && !blockedNear(q[0], q[2], 1.5)) propCrystals(q[0], q[1], q[2], 0.8 + R() * 0.7, PAL.ice, R, 4, 0.35); }
  }
  for (let i = 0; i < 80; i++) { const q = randLand(2, 26); if (!q || poiAt(q[0], q[2], 1.1) || nearRoad98(q[0], q[2]) || blockedNear(q[0], q[2], 1.5) || keepOut(q[0], q[2])) continue; propRuneStone(q[0], q[1], q[2], R); }
  for (let i = 0; i < 76; i++) { const q = randLand(2, 30); if (!q || poiAt(q[0], q[2], 1) || nearRoad98(q[0], q[2]) || blockedNear(q[0], q[2], 1.5) || keepOut(q[0], q[2])) continue; propCrystals(q[0], q[1], q[2], 0.7 + R() * 0.6, R() < 0.5 ? [0.5, 0.8, 1.0] : [0.78, 0.52, 1.0], R, 3); }
  for (let i = 0; i < Math.round(900 * VEGK); i++) {
    const q = randLand(1.6, 30); if (!q || inSite(q[0], q[2]) || onRoad97(q[0], q[2]) || blockedNear(q[0], q[2], 0.9)) continue; const p = poiAt(q[0], q[2], 0.85); if (p && p.kind !== 'forest' && p.kind !== 'peak') continue;
    const bi = biomeAt(q[0], q[2], q[1]); if (bi === B_BAD || bi === B_FROST) continue;
    const war = warAt88(q[0], q[2]); if (war === 1 || war === 3 || (war === 2 && R() < 0.6)) continue;
    const col = war === 2 ? [0.18, 0.14, 0.19] : bi === B_AUTUMN ? (R() < 0.5 ? [0.8, 0.44, 0.16] : [0.62, 0.49, 0.18]) : bi === B_BLOSSOM ? (R() < 0.25 ? [0.94, 0.68, 0.78] : [0.34, 0.58, 0.25]) : (R() < 0.35 ? [0.31, 0.54, 0.21] : [0.22, 0.46, 0.19]);
    const sz = 0.55 + R() * 0.5;
    propShrub(q[0], q[1], q[2], sz, col);
  }
  for (let i = 0; i < Math.round(11500 * VEGK); i++) {
    const q = randLand(1.45, 34); if (!q || slope(q[0], q[2]) > 0.6 || inSite(q[0], q[2]) || onRoad97(q[0], q[2])) continue; const p = poiAt(q[0], q[2], 0.72); if (p && (p.kind === 'ruins' || p.kind === 'spire' || p.kind === 'ember' || p.kind === 'shrine' || p.kind === 'castle' || p.kind === 'town')) continue;
    const bi = biomeAt(q[0], q[2], q[1]); if (bi === B_FROST && R() < 0.75) continue; if (bi === B_BAD && R() < 0.5) continue;
    const war = warAt88(q[0], q[2]); if (war === 3 || (war && R() < 0.45)) continue;
    const tc = TUFTS[bi], cl = war === 2 ? [0.22, 0.19, 0.22] : war === 1 ? [0.38, 0.34, 0.22] : tc[R() < 0.5 ? 0 : 1];
    propTuft(q[0], q[1], q[2], R, cl);
    if (R() < 0.34) { const ox = (R() - 0.5) * 0.85, oz = (R() - 0.5) * 0.85; propTuft(q[0] + ox, terrainH(q[0] + ox, q[2] + oz), q[2] + oz, R, cl); }
  }
  for (let i = 0; i < Math.round(1600 * VEGK); i++) {   /* lush meadow/vale wildflower clusters, kept off war scars and roads */
    const q = randLand(1.6, 23); if (!q || slope(q[0], q[2]) > 0.5 || inSite(q[0], q[2]) || onRoad97(q[0], q[2]) || warAt88(q[0], q[2])) continue; if (forestD(q[0], q[2]) > 0.6 && R() < 0.65) continue;
    const p = poiAt(q[0], q[2], 0.75); if (p && (p.kind === 'spire' || p.kind === 'ember' || p.kind === 'crater')) continue;
    const bi = biomeAt(q[0], q[2], q[1]); if (bi === B_FROST || (bi === B_BAD && R() < 0.82)) continue;
    const cnt = R() < 0.45 ? 2 : 1;
    for (let k = 0; k < cnt; k++) { const ox = k ? (R() - 0.5) * 1.1 : 0, oz = k ? (R() - 0.5) * 1.1 : 0; propFlower(q[0] + ox, terrainH(q[0] + ox, q[2] + oz), q[2] + oz, R, FLOWERS[bi]); }
  }
  /* shoreline reeds, flat pebbles and occasional driftwood along beaches */
  for (let i = 0; i < Math.round(1150 * VEGK); i++) {
    const q = randLand(0.15, 1.75); if (!q || inSite(q[0], q[2]) || onRoad97(q[0], q[2]) || blockedNear(q[0], q[2], 0.8)) continue;
    const bi = biomeAt(q[0], q[2], q[1]); if (bi === B_FROST) continue;
    if (q[1] < 1.2 && R() < 0.62) propTuft(q[0], q[1], q[2], R, [0.46, 0.56, 0.25]);
    else if (R() < 0.85) bAt(q[0], q[2]).push().t(q[0], q[1] - 0.02, q[2]).ry(R() * TAU).ico(0.24 + R() * 0.28, mixc(PAL.rock, [0.62, 0.58, 0.5], R() * 0.4), { jit: 0.22, sy: 0.42, vary: 0.12 }).pop();
    else { const a = R() * TAU; bAt(q[0], q[2]).push().t(q[0], q[1] + 0.1, q[2]).ry(a).rz(Math.PI / 2).t(0, -1.2, 0).cyl(6, 0.18, 0.12, 2.4, [0.48, 0.4, 0.31], { cap0: true, cap1: true, vary: 0.1 }).pop(); }
  }
  /* fallen mossy logs across healthy woodland floors */
  for (let i = 0; i < 95; i++) {
    const q = randLand(2.2, 20); if (!q || slope(q[0], q[2]) > 0.35 || inSite(q[0], q[2]) || onRoad97(q[0], q[2]) || forestD(q[0], q[2]) < 0.38 || warAt88(q[0], q[2]) || poiAt(q[0], q[2], 0.95) || blockedNear(q[0], q[2], 1.8)) continue;
    const bi = biomeAt(q[0], q[2], q[1]); if (bi === B_BAD || bi === B_FROST) continue;
    const a = R() * TAU, len = 2.6 + R() * 1.8, bb = bAt(q[0], q[2]);
    bb.push().t(q[0], q[1] + 0.2, q[2]).ry(a).rz(Math.PI / 2).t(0, -len / 2, 0).cyl(7, 0.28, 0.22, len, [0.34, 0.24, 0.16], { cap0: true, cap1: true, vary: 0.1 }).pop();
    bb.push().t(q[0] + Math.cos(a) * len * 0.18, q[1] + 0.35, q[2] - Math.sin(a) * len * 0.18).ico(0.28, [0.24, 0.48, 0.18], { jit: 0.2, sy: 0.45 }).pop();
  }
  for (let i = 0; i < 190; i++) { const q = randLand(2, 20); if (!q || inSite(q[0], q[2]) || onRoad97(q[0], q[2]) || warAt88(q[0], q[2]) || blockedNear(q[0], q[2], 0.5) || forestD(q[0], q[2]) < 0.3) continue; const bi = biomeAt(q[0], q[2], q[1]); if (bi === B_BAD || bi === B_FROST) continue; propMush(q[0], q[1], q[2], 0.7 + R() * 0.6, [0.85, 0.22, 0.2], 0.1); }
  let ups = 0;
  for (let i = 0; i < 2200 && ups < 16; i++) { const q = randLand(2.5, 18); if (!q || poiAt(q[0], q[2], 1.3) || blockedNear(q[0], q[2], 3) || hyp(q[0], q[2]) > WORLD.R * 0.85) continue; if (WORLD.ups.some(u => hyp(u.x - q[0], u.z - q[2]) < 120)) continue; addUpdraft(q[0], q[2]); ups++; }
  warDebris88();   /* (the war's debris: 1860) */
}
//# sourceURL=game/5-world/0080_sites-watchtowers-you-can-enter.js
