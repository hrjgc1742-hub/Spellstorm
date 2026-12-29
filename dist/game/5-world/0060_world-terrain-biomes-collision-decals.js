/* ===== 0060_world-terrain-biomes-collision-decals.js · 5 World ===== */ 'use strict';
/* ===== World: single handcrafted realm, biomes, collision, decals ===== */
const REALM99 = { id: 'aethel', name: 'Realm of Aethelgard', seed: 1 };
const MAPS85 = [REALM99];
const SEC85 = { map: REALM99 };
function pickMap85() { return REALM99; }
function mapOf85(seed) { return seed === REALM99.seed ? REALM99 : null; }
function board85(start) {
  if (WORLD.hm && WORLD.seed === REALM99.seed) { start(); return; }
  islandLoading78(REALM99.seed, () => { SEC85.map = REALM99; hideLoading78(); mouse.dx = mouse.dy = 0; start(); });
}
function island85() {
  if (WORLD.hm) return;
  buildWorld(REALM99.seed); SEC85.map = REALM99;
}
const WORLD = { N: 480, CELL: 5, HALF: 1200, R: 980, sites: [], towerLoot: [], towers: [], forges: [], seed: 1, hm: null, pois: [], cols: [], grid: [], GS: 16, GN: 2400 / 16, chunks: [], blds: [], ups: [], mills: [], map: null, water: null, storm: null, blades: null, isles: [], springs: [], falls: [], bseeds: [], decal: null, htex: null, birds: [], roads39: [], roadCrossings99: [] };
const CHN = 16, STEP = 0.55, WATER_FLOOR = -1.15, SUN_AZ = 0.7;
const MANA_COL = [0.36, 0.74, 1.0];
let NZ = {};
/* 43 handcrafted POIs verified with 0 river/coast/overlap issues + 3 coast-snapped harbor/wrecks = 46 POIs */
const POI_DEFS = [
  { name: 'Crystal Spire', kind: 'spire', x: 0, z: 0, r: 36 },
  { name: 'Royal City of Stormwatch', kind: 'castle', x: -355, z: 295, r: 180 },
  { name: 'Kingsmarket', kind: 'market39', x: -155, z: 425, r: 36 },
  { name: 'Harvest Market', kind: 'market39', x: -565, z: 130, r: 36 },
  { name: 'Highgate', kind: 'town', x: -38, z: 525, r: 68 },
  { name: 'Riverford', kind: 'town', x: 168, z: 505, r: 66 },
  { name: 'Westwatch', kind: 'town', x: -570, z: -35, r: 68 },
  { name: 'Eastmarch', kind: 'town', x: 465, z: 95, r: 68 },
  { name: 'Old Mill', kind: 'town', x: -305, z: 585, r: 66 },
  { name: 'Thornfield', kind: 'town', x: -615, z: 355, r: 66 },
  { name: 'Stonebridge', kind: 'town', x: -6, z: 375, r: 58 },
  { name: 'Frostpeak', kind: 'peak', x: 25, z: -555, r: 52 },
  { name: 'Glacier Tarn', kind: 'lake', x: 205, z: -460, r: 36 },
  { name: 'Frost Vault', kind: 'vault16', x: -185, z: -515, r: 14 },
  { name: 'Sunpeak Shrine', kind: 'shrine16', x: 325, z: -525, r: 12 },
  { name: 'Ashen Ruins', kind: 'ruins', x: -265, z: -365, r: 32 },
  { name: 'Whisperwood', kind: 'forest', x: -515, z: -265, r: 54 },
  { name: 'Mistwood', kind: 'forest', x: -665, z: -210, r: 48 },
  { name: 'Blossom Shrine', kind: 'shrine', x: -315, z: -170, r: 28 },
  { name: 'Hollowpine Camp', kind: 'camp16', x: -505, z: -465, r: 18 },
  { name: 'Echo Grotto', kind: 'cave47', x: -375, z: -495, r: 16 },
  { name: 'Shrine of Thorns', kind: 'shrine16', x: -695, z: -90, r: 12 },
  { name: 'Sunscorched Mesa', kind: 'mesa', x: 515, z: -355, r: 42 },
  { name: 'Ember Hollow', kind: 'ember', x: 395, z: -255, r: 34 },
  { name: 'Starfall Crater', kind: 'crater', x: 255, z: -155, r: 34 },
  { name: 'Emberwatch Camp', kind: 'camp16', x: 610, z: -205, r: 18 },
  { name: 'Crystal Hollow', kind: 'cave47', x: 485, z: -495, r: 16 },
  { name: 'Oldwall Ruins', kind: 'ruincity99', x: 305, z: 115, r: 56 },
  { name: 'Sunstone Ruins', kind: 'ruins', x: 595, z: -55, r: 32 },
  { name: 'Moonfall Ruins', kind: 'ruins', x: 175, z: -45, r: 30 },
  { name: 'Gilded Vault', kind: 'vault16', x: 655, z: 130, r: 14 },
  { name: 'Sunken Henge', kind: 'henge', x: 360, z: 265, r: 28 },
  { name: 'Grand Bazaar', kind: 'market39', x: 625, z: 265, r: 36 },
  { name: 'Shrine of Echoes', kind: 'shrine16', x: 240, z: 195, r: 12 },
  { name: 'Moonwell Shrine', kind: 'shrine16', x: -145, z: -225, r: 12 },
  { name: 'Mirror Lake', kind: 'lake', x: -155, z: 70, r: 40 },
  { name: 'Lantern Lake', kind: 'lake', x: 215, z: 625, r: 36 },
  { name: 'Gloomfen Marsh', kind: 'fen', x: 445, z: 455, r: 44 },
  { name: 'Duskmoor Camp', kind: 'camp16', x: 540, z: 365, r: 18 },
  { name: "Wanderer's Camp", kind: 'camp16', x: -295, z: 35, r: 18 },
  { name: 'Sunken Vault', kind: 'vault16', x: 605, z: 455, r: 14 },
  { name: "Wyrm's Den", kind: 'cave47', x: 375, z: 625, r: 16 },
  { name: "Archmage's Tower", kind: 'tower', x: -185, z: -365, r: 22 }
];
const FLAT = { keep: [3, 10], castle: [5, 9], town: [3, 9], market39: [3, 9], spire: [5, 12], ruins: [4, 14], ruincity99: [3, 9], ember: [3, 12], henge: [2.4, 6], village: [3, 10], tower: [5, 14], mesa: [4, 9], shrine: [3, 8], crater: [6, 14], fen: [1.3, 2.0], camp16: [3, 9], shrine16: [2, 6], vault16: [3, 8], wreck16: [2, 5], cave47: [2.5, 12] };
const B_MEADOW = 0, B_AUTUMN = 1, B_BLOSSOM = 2, B_BAD = 3, B_FROST = 4;
const BIOME_NAMES = ['Meadows', 'Autumn Woods', 'Blossom Vale', 'Badlands', 'Frost Highlands'];
const BCOL = [
  [[0.26, 0.37, 0.31], [0.21, 0.31, 0.27]],   /* moonlit sage-slate meadows */
  [[0.48, 0.37, 0.24], [0.36, 0.27, 0.18]],   /* warm amber autumn earth */
  [[0.31, 0.42, 0.34], [0.24, 0.34, 0.29]],   /* cool misty blossom vale */
  [[0.52, 0.39, 0.31], [0.4, 0.31, 0.25]],    /* dusty twilight badlands */
  [[0.68, 0.76, 0.86], [0.56, 0.65, 0.78]]    /* silver-blue frost highlands */
];

function heightBase(x, z) {
  const d = shapeD82(x, z);   /* (the island's shape) */
  const w = fbm(NZ.a, x * 0.0045 + 11, z * 0.0045 - 7, 3);
  const e = Math.max(d + w * 0.26, cut82(x, z, w));   /* (a bay, a strait, a river, a crater lake) */
  const land = 1 - smoothstep(0.64, 1.02, e);
  let h = -7 + land * 10.5;
  h += fbm(NZ.b, x * 0.011, z * 0.011, 4) * 8 * land;
  const mm = smoothstep(0.04, 0.4, fbm(NZ.c, x * 0.0042 + 5, z * 0.0042 - 9, 2));
  const r = 1 - Math.abs(NZ.d(x * 0.0085, z * 0.0085));
  h += r * r * r * 32 * mm * land;
  return h + lift82(x, z, land);   /* (a crater's rim) */
}
const _bw = [1, 0, 0, 0, 0];
function biomeW(x, z) {
  const S = WORLD.bseeds;
  if (!S.length) { _bw[0] = 1; _bw[1] = _bw[2] = _bw[3] = _bw[4] = 0; return _bw; }
  const wx = x + NZ.e(x * 0.0055 + 40, z * 0.0055) * 56, wz = z + NZ.e(x * 0.0055, z * 0.0055 - 40) * 56;
  _bw[0] = 0.05; _bw[1] = _bw[2] = _bw[3] = _bw[4] = 0;
  for (let i = 0; i < S.length; i++) { const s = S[i], dx = wx - s.x, dz = wz - s.z; _bw[s.b] += Math.exp(-(dx * dx + dz * dz) / (s.s * s.s)); }
  const t = _bw[0] + _bw[1] + _bw[2] + _bw[3] + _bw[4];
  for (let i = 0; i < 5; i++) _bw[i] /= t;
  return _bw;
}
function biomeAt(x, z, h) {
  const w = biomeW(x, z); let bi = 0;
  for (let i = 1; i < 5; i++) if (w[i] > w[bi]) bi = i;
  if (h !== undefined && h > 30 && bi !== B_BAD) bi = B_FROST;
  return bi;
}
/* sites (watchtowers) sit on their own small flattened pads */
function heightFn(x, z) {
  let h = heightCore(x, z);
  for (const s of WORLD.sites) {
    const dx = x - s.x, dz = z - s.z, d2 = dx * dx + dz * dz, R2 = s.r * 1.7; if (d2 > R2 * R2) continue;
    h = lerp(h, s.h, 1 - smoothstep(s.r * 0.85, s.r * 1.6, Math.sqrt(d2)));
  }
  return h;
}
function heightCore(x, z) {
  let h = heightBase(x, z);
  if (WORLD.bseeds.length && h > 0.8) {
    const wb = biomeW(x, z)[B_BAD];
    if (wb > 0.04) {
      h += wb * smoothstep(0.05, 0.35, NZ.c(x * 0.018 + 7, z * 0.018 - 3)) * 10;
      const T = 3.4, f = h / T, i = Math.floor(f), fr = f - i;
      h = lerp(h, (i + smoothstep(0.62, 0.9, fr)) * T, Math.min(1, wb * 1.15));
    }
  }
  for (const p of WORLD.pois) {
    if (p.kind === 'sky' || p.kind === 'harbor') continue;
    const dx = x - p.x, dz = z - p.z, d2 = dx * dx + dz * dz;
    if (d2 > Math.max(160, p.r * 1.4) ** 2) continue;   /* (the Royal City flattens a wider ground) */
    if (p.kind === 'peak') h += 56 * Math.exp(-d2 / (2 * 28 * 28)) + 10 * Math.exp(-d2 / (2 * 55 * 55));
    else if (p.kind === 'lake') { const d = Math.sqrt(d2); const t = 1 - smoothstep(p.r * 0.55, p.r * 1.05, d); h = lerp(h, -5.5, t); h += 7.2 * Math.exp(-d2 / (2 * 4.5 * 4.5)); }
    else if (p.kind === 'crater') { const d = Math.sqrt(d2), bowl = p.h - 6 + 6 * Math.min(1, (d / p.r) * (d / p.r)), t = 1 - smoothstep(p.r * 0.95, p.r * 1.45, d); h = lerp(h, bowl, t) + 3.2 * Math.exp(-(d - p.r) * (d - p.r) / 30); }
    else if (p.kind !== 'forest') {
      const d = Math.sqrt(d2); const t = 1 - smoothstep(p.r * 0.75, p.r * 1.35, d); h = lerp(h, p.h, t);
      if (p.kind === 'fen' && d < p.r * 1.05) { const n = NZ.f(x * 0.07 + 13, z * 0.07 - 5); if (n > 0.06) h = lerp(h, -0.9, smoothstep(0.06, 0.18, n) * (1 - smoothstep(p.r * 0.8, p.r * 1.05, d))); }
    }
    if (p.pond) { const q = p.pond, d = hyp(x - q.x, z - q.z); if (d < q.r * 1.3) h = lerp(h, -1.5, 1 - smoothstep(q.r * 0.55, q.r * 1.05, d)); }
  }
  return craters88(h, x, z);   /* (the war's craters: 1860) */
}
function terrainH(x, z) {
  const N = WORLD.N, C = WORLD.CELL, H = WORLD.HALF;
  let fx = (x + H) / C, fz = (z + H) / C;
  if (fx < 0) fx = 0; if (fz < 0) fz = 0; if (fx >= N) fx = N - 0.0001; if (fz >= N) fz = N - 0.0001;
  const i = fx | 0, j = fz | 0; fx -= i; fz -= j;
  const hm = WORLD.hm, s = N + 1, k = j * s + i;
  const h00 = hm[k], h10 = hm[k + 1], h01 = hm[k + s], h11 = hm[k + s + 1];
  return fx > fz ? h00 + (h10 - h00) * fx + (h11 - h10) * fz : h00 + (h11 - h01) * fx + (h01 - h00) * fz;
}
function forestD(x, z) { return smoothstep(0.0, 0.42, fbm(NZ.f, x * 0.0085 + 3, z * 0.0085 + 9, 3)); }
function groundColor(x, y, z, ny) {
  const v = NZ.g(x * 0.045, z * 0.045) * 0.5 + 0.5;
  const m1 = NZ.f(x * 0.022 + 17, z * 0.022 - 13) * 0.5 + 0.5;
  const m2 = NZ.g(x * 0.095 - 9, z * 0.095 + 14) * 0.5 + 0.5;
  if (y < -1.0) return frostFF88([0.46, 0.44, 0.31], x, z);
  const w = biomeW(x, z);
  let r = 0, g = 0, b = 0;
  for (let i = 0; i < 5; i++) { const k = w[i]; if (k < 0.004) continue; const A = BCOL[i][0], B = BCOL[i][1]; r += (A[0] + (B[0] - A[0]) * v) * k; g += (A[1] + (B[1] - A[1]) * v) * k; b += (A[2] + (B[2] - A[2]) * v) * k; }
  let c = [r, g, b];
  const lush = Math.max(0, 1 - w[B_BAD] - w[B_FROST]);
  const fd = forestD(x, z);
  if (fd > 0.2) c = mixc(c, [0.19, 0.39, 0.16], smoothstep(0.2, 0.8, fd) * 0.54 * lush * (1 - w[B_AUTUMN] * 0.6));
  const pn = NZ.f(x * 0.05 + 11, z * 0.05 - 7);
  if (w[B_BLOSSOM] > 0.08) {
    c = mixc(c, [0.95, 0.68, 0.8], smoothstep(0.12, 0.45, pn) * w[B_BLOSSOM] * 0.55);
    c = mixc(c, [0.34, 0.62, 0.32], smoothstep(0.55, 0.88, m1) * w[B_BLOSSOM] * 0.32);
  }
  if (w[B_AUTUMN] > 0.08) {
    c = mixc(c, [0.8, 0.42, 0.15], smoothstep(0.1, 0.45, pn) * w[B_AUTUMN] * 0.52);
    c = mixc(c, [0.46, 0.28, 0.14], smoothstep(0.6, 0.92, m2) * w[B_AUTUMN] * 0.26);
  }
  if (w[B_MEADOW] > 0.2) {
    const dry = smoothstep(0.18, 0.55, NZ.f(x * 0.013 + 30, z * 0.013 - 4));
    c = mixc(c, [0.66, 0.66, 0.32], dry * 0.34 * w[B_MEADOW]);
    c = mixc(c, [0.24, 0.5, 0.2], smoothstep(0.56, 0.9, m1) * 0.28 * w[B_MEADOW]);
    c = mixc(c, [0.48, 0.68, 0.28], smoothstep(0.62, 0.92, m2) * 0.18 * w[B_MEADOW]);
  }
  if (w[B_BAD] > 0.15) c = mixc(c, [0.66, 0.38, 0.24], smoothstep(0.5, 0.9, m1) * 0.3 * w[B_BAD]);
  if (w[B_FROST] > 0.15) c = mixc(c, [0.76, 0.84, 0.96], smoothstep(0.55, 0.92, m1) * 0.28 * w[B_FROST]);
  let fen = 0;
  for (const p of WORLD.pois) {
    if (p.kind === 'sky' || p.kind === 'harbor') continue;
    const d = hyp(x - p.x, z - p.z); if (d > p.r * 1.2) continue;
    const k = 1 - smoothstep(p.r * 0.55, p.r * 1.2, d);
    if (p.kind === 'ember') c = mixc(c, [0.36, 0.2, 0.15], k * 0.92);
    else if (p.kind === 'spire') c = mixc(c, [0.48, 0.42, 0.72], k * 0.45);
    else if (p.kind === 'forest') c = mixc(c, [0.15, 0.33, 0.19], k * 0.58);
    else if (p.kind === 'shrine') c = mixc(c, [0.42, 0.62, 0.36], k * 0.35);
    else if (p.kind === 'crater') c = mixc(c, [0.4, 0.36, 0.46], k * 0.75);
    else if (p.kind === 'fen') { fen = Math.max(fen, k); c = mixc(c, v > 0.5 ? [0.24, 0.34, 0.19] : [0.32, 0.29, 0.19], k * 0.8); }
    else if (p.kind === 'ruincity99') c = mixc(c, [0.46, 0.43, 0.37], k * 0.55);
    else if (p.kind !== 'lake' && p.kind !== 'peak' && p.kind !== 'mesa') c = mixc(c, [0.58, 0.53, 0.4], k * (0.28 + 0.08 * m2));
  }
  const rk = Math.max(smoothstep(0.8, 0.6, ny), smoothstep(26, 36, y) * (1 - w[B_FROST]));
  let rock = [0.48 + v * 0.09 + m2 * 0.04, 0.45 + v * 0.08 + m2 * 0.03, 0.42 + v * 0.07];
  if (w[B_BAD] > 0.05) { const s = Math.sin(y * 1.9 + NZ.g(x * 0.02, z * 0.02) * 2) * 0.5 + 0.5; rock = mixc(rock, mixc([0.72, 0.36, 0.22], [0.9, 0.66, 0.44], s), Math.min(1, w[B_BAD] * 1.6)); }
  if (w[B_FROST] > 0.05) rock = mixc(rock, [0.6, 0.66, 0.78], w[B_FROST]);
  c = mixc(c, rock, rk);
  const snowAlt = lerp(38, 3, w[B_FROST]);
  if (y > snowAlt) c = mixc(c, [0.94, 0.96, 1.0], smoothstep(snowAlt, snowAlt + 5, y) * smoothstep(0.35, 0.6, ny));
  if (y < 2.45) {
    const sand = w[B_FROST] > 0.5 ? [0.8, 0.82, 0.84] : fen > 0.2 ? [0.3, 0.3, 0.2] : mixc([0.82, 0.73, 0.51], [0.9, 0.82, 0.6], m2);
    c = mixc(c, sand, smoothstep(2.45, 1.25, y));
    if (y < 1.15 && w[B_FROST] <= 0.5 && fen <= 0.2) c = mixc(c, [0.58, 0.5, 0.34], smoothstep(1.15, 0.05, y) * 0.52);
  }
  /* zero-cost baked crevice & riverbed ambient occlusion */
  if (WORLD.hm) {
    const hAvg = (terrainH(x + 3.2, z) + terrainH(x - 3.2, z) + terrainH(x, z + 3.2) + terrainH(x, z - 3.2)) * 0.25;
    const cavAO = 1 - clamp((hAvg - y) * 0.14, 0, 0.22);
    const bedAO = y < 0 ? 1 - clamp(-y * 0.045, 0, 0.22) : 1;
    const ao = cavAO * bedAO;
    c = [c[0] * ao, c[1] * ao, c[2] * ao];
  }
  return frostFF88(y < -0.6 ? c : warGround88(c, x, z), x, z);   /* (the war's scars: 1860; the Frostfang's frost: 1880) */
}

/* ---------- collision grid ---------- */
function gIdx(x, z) { const i = Math.floor((x + WORLD.HALF) / WORLD.GS), j = Math.floor((z + WORLD.HALF) / WORLD.GS); if (!(i >= 0 && j >= 0 && i < WORLD.GN && j < WORLD.GN)) return -1; return j * WORLD.GN + i; }
function addCol(c) {
  if (c.bot === undefined) c.bot = -60;
  if (c.t === 1 && c.cs === undefined) { c.cs = 1; c.sn = 0; }
  c.br = c.t === 0 ? c.r : hyp(c.hw, c.hd); c.s = 0;
  if (BLD74.cur && !c.dyn) c.bld = BLD74.cur;   /* (the building it belongs to: the camera's rules) */
  WORLD.cols.push(c);
  const cells = colCells(c); for (const k of cells) WORLD.grid[k].push(c);
  if (c.dyn) c.cells = cells;
  return c;
}
/* the grid cells a collider lies in (a solid one made removable later keeps them too: a house's roof, 1040) */
function colCells(c) {
  const GS = WORLD.GS, H = WORLD.HALF, GN = WORLD.GN, out = [];
  const i0 = Math.max(0, Math.floor((c.x - c.br + H) / GS)), i1 = Math.min(GN - 1, Math.floor((c.x + c.br + H) / GS));
  const j0 = Math.max(0, Math.floor((c.z - c.br + H) / GS)), j1 = Math.min(GN - 1, Math.floor((c.z + c.br + H) / GS));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) out.push(j * GN + i);
  return out;
}
/* temporary colliders (Stone Wall) are taken out of the world again */
function removeCol(c) {
  if (!c || c.gone) return; c.gone = true;
  for (const k of c.cells || []) { const cell = WORLD.grid[k], i = cell.indexOf(c); if (i >= 0) cell.splice(i, 1); }
  const j = WORLD.cols.lastIndexOf(c); if (j >= 0) WORLD.cols.splice(j, 1);
}
function insideCol(c, x, z, m) {
  const dx = x - c.x, dz = z - c.z;
  if (c.t === 0) { const r = c.r + m; return dx * dx + dz * dz < r * r; }
  const lx = c.cs * dx - c.sn * dz, lz = c.sn * dx + c.cs * dz;
  return Math.abs(lx) < c.hw + m && Math.abs(lz) < c.hd + m;
}
let colStamp = 1;
function forCols(x, z, r, fn) {
  colStamp++;
  const GS = WORLD.GS, H = WORLD.HALF, GN = WORLD.GN;
  const i0 = Math.max(0, Math.floor((x - r + H) / GS)), i1 = Math.min(GN - 1, Math.floor((x + r + H) / GS));
  const j0 = Math.max(0, Math.floor((z - r + H) / GS)), j1 = Math.min(GN - 1, Math.floor((z + r + H) / GS));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const cell = WORLD.grid[j * GN + i];
    for (let k = 0; k < cell.length; k++) { const c = cell[k]; if (c.s === colStamp) continue; c.s = colStamp; if (fn(c) === true) return true; }
  }
  return false;
}
function pointBlocked(x, y, z, own) {   /* (own: a mage whose own bank of earth lets their bolts through: 0640) */
  const k = gIdx(x, z); if (k < 0) return false;
  const cell = WORLD.grid[k], rails = !!RAIL88.cols;   /* (spells, lines of sight, loot and rubble pass through the war's railings: 1850) */
  for (let i = 0; i < cell.length; i++) { const c = cell[i]; if ((rails && c.rail88) || y > c.top || y < c.bot || (own && c.own48 === own)) continue; if (insideCol(c, x, z, 0)) return true; }
  return false;
}
function groundAt(x, z, y) {
  let g = terrainH(x, z); if (g < WATER_FLOOR) g = WATER_FLOOR;
  const k = gIdx(x, z); if (k < 0) return g;
  const cell = WORLD.grid[k];
  for (let i = 0; i < cell.length; i++) { const c = cell[i]; if (c.walk !== false && c.top > g && c.top <= y + STEP && insideCol(c, x, z, 0.12)) g = c.top; }
  return g;
}
function blockedNear(x, z, r) { return forCols(x, z, r + 4, c => insideCol(c, x, z, r)) || (PLACE854.gen && !!zone854(x, z, r)); }   /* (or in a door's clear zone while the island is made: 1590) */
function hasLOS(x0, y0, z0, x1, y1, z1, own) {   /* (own: a mage who sees over its own bank) */
  const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0; const L = hyp3(dx, dy, dz); const n = Math.ceil(L / 0.5);
  for (let i = 1; i < n; i++) { const t = i / n, x = x0 + dx * t, y = y0 + dy * t, z = z0 + dz * t; if (y < terrainH(x, z) + 0.05) return false; if (pointBlocked(x, y, z, own)) return false; }
  return true;
}
function isleAt() { return null; }

/* ---------- static ground decals (fallback prop shadows, petal/leaf litter, road ribbons, spring glows) ---------- */
/* fallback shadows have their own buffer, so they are not stacked over the sun-shadow map. */
let DEC_A = null, DEC_B = null, DEC_S = null, DECAL_Y;
function decal(arr, x, z, R, cr, cg, cb, ca, shape, n, lift) {
  n = n || 2; lift = lift === undefined ? 0.07 : lift;
  const st = 2 * R / n, yf = DECAL_Y;
  const H = (px, pz) => (yf !== undefined ? yf : Math.max(terrainH(px, pz), WATER_FLOOR)) + lift;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const xa = x - R + i * st, za = z - R + j * st, xb = xa + st, zb = za + st;
    const V = [[xa, za], [xb, za], [xb, zb], [xa, zb]].map(p => [p[0], H(p[0], p[1]), p[1], (p[0] - x) / R, (p[1] - z) / R]);
    for (const k of [0, 1, 2, 0, 2, 3]) { const q = V[k]; arr.push(q[0], q[1], q[2], cr, cg, cb, ca, q[3], q[4], shape); }
  }
}
/* continuous terrain-conforming feathered road ribbon (zero double-alpha circle stamp seams) */
function decalRibbon99(arr, pts, hw, col, alpha, lift, seed, closed) {
  if (!pts || pts.length < 2) return;
  const yf = DECAL_Y, lf = lift === undefined ? 0.055 : lift, sh = 17 + ((seed || 0) % 97) * 0.01;
  const H = (px, pz) => (yf !== undefined ? yf : Math.max(terrainH(px, pz), WATER_FLOOR)) + lf;
  const n = pts.length, cnt = closed ? n : n - 1, cr = col[0], cg = col[1], cb = col[2];
  const norms = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[(i + 1) % n];
    const ax = (!closed && i === 0) ? pts[0][0] : p0[0], az = (!closed && i === 0) ? pts[0][1] : p0[1];
    const bx = (!closed && i === n - 1) ? pts[n - 1][0] : p1[0], bz = (!closed && i === n - 1) ? pts[n - 1][1] : p1[1];
    const dx = bx - ax, dz = bz - az, l = hyp(dx, dz) || 1;
    norms.push([-dz / l, dx / l]);
  }
  for (let i = 0; i < cnt; i++) {
    const j = (i + 1) % n, A = pts[i], B = pts[j], nA = norms[i], nB = norms[j];
    const v0 = (!closed && i === 0) ? -1 : 0, v1 = (!closed && i === n - 2) ? 1 : 0;
    const alx = A[0] - nA[0] * hw, alz = A[1] - nA[1] * hw, arx = A[0] + nA[0] * hw, arz = A[1] + nA[1] * hw;
    const blx = B[0] - nB[0] * hw, blz = B[1] - nB[1] * hw, brx = B[0] + nB[0] * hw, brz = B[1] + nB[1] * hw;
    const q0 = [alx, H(alx, alz), alz, -1, v0], q1 = [arx, H(arx, arz), arz, 1, v0], q2 = [brx, H(brx, brz), brz, 1, v1], q3 = [blx, H(blx, blz), blz, -1, v1];
    for (const q of [q0, q1, q2, q0, q2, q3]) arr.push(q[0], q[1], q[2], cr, cg, cb, alpha, q[3], q[4], sh);
  }
}
function shadowDecal(x, z, R, a) {
  if (DECAL_Y === undefined && terrainH(x, z) < 0.3) return;
  decal(DEC_S, x - Math.cos(SUN_AZ) * R * 0.3, z - Math.sin(SUN_AZ) * R * 0.3, R, 0.02, 0.03, 0.06, a, 3, 2);
}

/* ---------- placement helpers ---------- */
function chunkIdx(x, z) { const s = WORLD.HALF * 2 / CHN; const i = clamp(Math.floor((x + WORLD.HALF) / s), 0, CHN - 1), j = clamp(Math.floor((z + WORLD.HALF) / s), 0, CHN - 1); return j * CHN + i; }
let BLD = null;
const chunkB = (x, z) => BLD[chunkIdx(x, z)];   /* the chunk a point is in */
const bAt = (x, z) => BLD74.cur ? BLD74.cur.b : chunkB(x, z);   /* (while a building is built, its own mesh) */
function addUpdraft(x, z, top) { const y = Math.max(terrainH(x, z), 0); WORLD.ups.push({ x, z, y, top: top || y + 32 }); }
function randIn(p, R, f) { const a = R() * TAU, d = Math.sqrt(R()) * p.r * (f || 0.85); return [p.x + Math.cos(a) * d, p.z + Math.sin(a) * d]; }

function placePOIs(R) {
  FIRES16.length = 0; FOUNTAINS97.length = 0; LAMP48.length = 0; Object.assign(GEO72, { tris: 0, houses: 0, mansions: 0, towers: 0, list: [] });
  WORLD.pois = POI_DEFS.map(d => Object.assign({ found: false }, d));
  /* fixed coastal harbor & two shipwrecks snapped cleanly onto the southern/eastern/northwestern shores */
  const snapCoast = (a, r0, pull) => {
    for (let rr = r0; rr < WORLD.HALF - 30; rr += 3) {
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      if (heightBase(x, z) < 0.9) return [x - Math.cos(a) * pull, z - Math.sin(a) * pull];
    }
    return [Math.cos(a) * WORLD.R * 0.88, Math.sin(a) * WORLD.R * 0.88];
  };
  const hPos = snapCoast(0.96, 620, 5);
  WORLD.pois.push({ name: 'Driftwood Harbor', kind: 'harbor', x: hPos[0], z: hPos[1], a: 0.96, r: 32, h: 1.8, found: false });
  for (const [name, ang] of [['Saltbones Wreck', 1.54], ["Gull's Rest Wreck", -2.28]]) {
    const wp = snapCoast(ang, 620, 8);
    WORLD.pois.push({ name, kind: 'wreck16', r: 14, x: wp[0], z: wp[1], a: ang, h: clamp(heightBase(wp[0], wp[1]), FLAT.wreck16[0], FLAT.wreck16[1]), found: false });
  }
  for (const p of WORLD.pois) {
    if (p.kind === 'harbor' || p.kind === 'wreck16') continue;
    const lim = FLAT[p.kind];
    if (lim) p.h = clamp(heightBase(p.x, p.z), lim[0], lim[1]);
  }
  const sh = WORLD.pois.find(p => p.kind === 'shrine');
  if (sh) sh.pond = { x: sh.x + 9.2, z: sh.z + 3.2, r: 5.4 };
}
/* ---------- sites: curated strategic watchtowers across the kingdom ---------- */
function placeSites(R) {
  const spots = [
    [-162, 245], [-420, 55], [-210, 480], [95, 225], [225, 360],
    [-435, -135], [-100, -410], [160, -320], [420, -145], [530, -25],
    [435, 235], [270, 510], [-145, 595], [-525, 240]
  ];
  WORLD.sites = [];
  for (const [x, z] of spots) {
    const h = heightBase(x, z);
    if (h < 1.2) continue;
    const a = Math.atan2(-z, -x);
    WORLD.sites.push({ kind: 'wtower', x, z, r: 8, h: 0, a: Math.round(a / (Math.PI / 2)) * Math.PI / 2 });
  }
}

/* ---------- world generation ---------- */
function disposeWorld() {
  freeFF88(); FF88.old = [];                         /* Frostfang (1880) */
  LAIR88.list.length = 0; LAIR88.ghost = false;      /* the lairs (1870) */
  warReset88();                                      /* (1860) */
  RAIL88.segs.length = 0; RAIL88.parts.length = 0; RAIL88.gaps.length = 0; RAIL88.doors.length = 0; RAIL88.warn.length = 0; RAIL88.tris = 0; RAIL88.bwTris = 0; RAIL88.cols = 0;   /* the rails (1850) */
  reset854();                                        /* the blueprints' placement (1590) */
  if (typeof HOUSES76 !== 'undefined') HOUSES76.length = 0;
  if (typeof BURNH76 !== 'undefined') BURNH76.length = 0;
  if (typeof WARN76 !== 'undefined') WARN76.length = 0;
  for (const c of WORLD.chunks) freeMesh(c.mesh); LOD86.at = null;   /* (its far stand-ins are in the same buffer; the trees they follow go with it) */
  for (const U of WORLD.blds) freeMesh(U.mesh);
  if (typeof SHD !== 'undefined' && SHD) SHD.valid = false;
  if (WORLD.decal) { gl.deleteBuffer(WORLD.decal.bA); gl.deleteBuffer(WORLD.decal.bB); if (WORLD.decal.bS) gl.deleteBuffer(WORLD.decal.bS); }
  Object.assign(WORLD, { chunks: [], blds: [], cols: [], ups: [], mills: [], isles: [], springs: [], falls: [], bseeds: [], birds: [], decal: null, grid: [], sites: [], towerLoot: [], towers: [], forges: [], flags69: [], stairs88: [], roads39: [], roadCrossings99: [] });   /* (cloth flags) */
  for (let i = 0; i < WORLD.GN * WORLD.GN; i++) WORLD.grid.push([]);
}
function buildHeightTex() {
  const S = 512, hm = WORLD.hm, N = WORLD.N, gs = N + 1, d = new Uint8Array(S * S);
  if (hm && hm.length >= gs * gs) {
    for (let j = 0; j < S; j++) {
      const fy = (j + 0.5) / S * N, j0 = Math.min(N, fy | 0), j1 = Math.min(N, j0 + 1), ty = fy - j0, r0 = j0 * gs, r1 = j1 * gs;
      for (let i = 0; i < S; i++) {
        const fx = (i + 0.5) / S * N, i0 = Math.min(N, fx | 0), i1 = Math.min(N, i0 + 1), tx = fx - i0;
        const h0 = hm[r0 + i0] + (hm[r0 + i1] - hm[r0 + i0]) * tx;
        const h1 = hm[r1 + i0] + (hm[r1 + i1] - hm[r1 + i0]) * tx;
        d[j * S + i] = clamp(Math.round((h0 + (h1 - h0) * ty + 10) / 12 * 255), 0, 255);
      }
    }
  } else {
    const H = WORLD.HALF;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const h = terrainH(-H + (i + 0.5) / S * 2 * H, -H + (j + 0.5) / S * 2 * H); d[j * S + i] = clamp(Math.round((h + 10) / 12 * 255), 0, 255); }
  }
  if (!WORLD.htex) WORLD.htex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, WORLD.htex);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, S, S, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, d);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}
/* the island, step by step: [the loading screen's line, its share of the time (measured), what it builds] */
function worldSteps(seed) {
  const gen = mulberry32(seed * 104729 + 7);   /* (the island is the same for the same seed) */
  let R;
  return [
    ['Recreating the world…', 22, () => {   /* the noise, the places, the biomes, the height map (the big one: 1.5-1.8 s) */
      setSize15(SIZE15.isle); TREES15.length = PIECES15.length = DEBRIS15.length = BURN15.length = 0; TORCH15.length = 0;
      disposeWorld();
      WORLD.seed = seed;
      R = mulberry32(seed * 7919 + 13);
      NZ = seedNoise(seed);
      shape82(seed);   /* (its shape, from its number) */
      placePOIs(R);
      placeSites(R);
      placeBiomes82(R);   /* (regions sized for the island) */
      for (const s of WORLD.sites) s.h = heightCore(s.x, s.z) + 0.15;
      const N = WORLD.N, C = WORLD.CELL, H = WORLD.HALF, s = N + 1;
      const hm = new Float32Array(s * s);
      for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) hm[j * s + i] = heightFn(-H + i * C, -H + j * C);
      WORLD.hm = hm;
      buildHeightTex();
    }],
    ['Scarring the island…', 21, () => terrainChunks(R, groundColor)],
    ['Rallying the last strongholds…', 19, () => { buildSites(R); for (const p of WORLD.pois) { buildPOI(p, R); poiReg854(p); } }],   /* towns, the castle, ruins, camps */
    ['Laying the battlefields…', 27, () => {   /* highland waterfalls, mana springs, every tree and bush */
      const fallLedge99 = (fx, fy, fz, bx, bz, w, col, R0) => {
        const lx = fx + bx * (w * 0.72), lz = fz + bz * (w * 0.72), baseY = Math.min(terrainH(lx, lz) - 1.2, -0.8), h = fy - baseY;
        const b = bAt(lx, lz);
        b.push().t(lx, baseY, lz).cyl(7, w * 1.45, w * 1.05, h, col, { vary: 0.12, cap1: true }).pop();
        b.push().t(fx + bx * (w * 0.18), fy - 0.65, fz + bz * (w * 0.18)).ico(w * 0.85, col, { jit: 0.18, sy: 0.32, vary: 0.1 }).pop();
        for (let i = -1; i <= 1; i += 2) {
          const sx = lx - bz * i * w * 0.95, sz = lz + bx * i * w * 0.95, sh = h * (0.55 + R0() * 0.35);
          b.push().t(sx, baseY, sz).cyl(6, w * 0.95, w * 0.55, sh, col, { vary: 0.14, cap1: true }).pop();
        }
        addCol({ t: 0, x: lx, z: lz, r: w * 1.1, top: fy + 0.2, rock: col });
      };
      const fp = WORLD.pois.find(p => p.kind === 'peak'), gt = WORLD.pois.find(p => p.name === 'Glacier Tarn');
      if (fp && gt) {
        const ax = gt.x - fp.x, az = gt.z - fp.z, al = hyp(ax, az) || 1, fx = fp.x + ax / al * 52, fz = fp.z + az / al * 52, fy = Math.max(terrainH(fx, fz) + 18, 22);
        WORLD.falls.push({ x: fx, y: fy, z: fz, y1: -0.2, w: 3.4 });
        fallLedge99(fx, fy, fz, -ax / al, -az / al, 3.4, [0.58, 0.64, 0.74], R);
      }
      const ml = WORLD.pois.find(p => p.name === 'Mirror Lake');
      if (ml) {
        const fx = ml.x - ml.r * 0.65, fz = ml.z - ml.r * 0.55, fy = Math.max(terrainH(fx, fz) + 12, 14);
        const bx = fx - ml.x, bz = fz - ml.z, bl = hyp(bx, bz) || 1;
        WORLD.falls.push({ x: fx, y: fy, z: fz, y1: -0.2, w: 2.6 });
        fallLedge99(fx, fy, fz, bx / bl, bz / bl, 2.6, PAL.rock, R);
      }
      placeSprings(R);
      placeVegetation(R);
    }],
    ['Waking the ten elements…', 11, () => {   /* the finishing touches: the meshes, the birds, the map */
      finishChunks(20);
      for (let k = 0; k < 32; k++) { const a = R() * TAU, d = Math.sqrt(R()) * WORLD.R * 0.85; WORLD.birds.push({ cx: Math.cos(a) * d, cz: Math.sin(a) * d, y: 36 + R() * 38, R: 28 + R() * 52, sp: (R() < 0.5 ? -1 : 1) * (0.1 + R() * 0.08), ph: R() * TAU, n: 4 + Math.floor(R() * 4) }); }
      buildMap();
    }]
  ].map(([line, w, run]) => ({ line, w, run: () => { const R0 = Math.random; Math.random = gen; MB89.round = 1; try { run(); } finally { Math.random = R0; MB89.round = 0; } } }));   /* (its lumps lit smooth: MB89.round) */
}
function buildStatic() {
  const S = 3800, n = 200, st = S / n, v = new Float32Array((n + 1) * (n + 1) * 3); let k = 0;
  for (let j = 0; j <= n; j++) for (let i = 0; i <= n; i++) { v[k++] = -S / 2 + i * st; v[k++] = 0; v[k++] = -S / 2 + j * st; }
  const idx = new Uint16Array(n * n * 6); k = 0;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, c = a + n + 1, d = c + 1; idx[k++] = a; idx[k++] = c; idx[k++] = b; idx[k++] = b; idx[k++] = c; idx[k++] = d; }
  const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, v, gl.STATIC_DRAW);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, idx, gl.STATIC_DRAW);
  WORLD.water = { vb, ib, count: idx.length };
  const seg = 72, a = [];
  for (let i = 0; i < seg; i++) { const a0 = i / seg * TAU, a1 = (i + 1) / seg * TAU, x0 = Math.cos(a0), z0 = Math.sin(a0), x1 = Math.cos(a1), z1 = Math.sin(a1); a.push(x0, 0, z0, x1, 0, z1, x1, 1, z1, x0, 0, z0, x1, 1, z1, x0, 1, z0); }
  const sb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
  WORLD.storm = { buf: sb, count: a.length / 3 };
  const sky = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, sky); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  WORLD.sky = sky;
  const b = new MB();
  b.push().rx(Math.PI / 2).cyl(8, 0.4, 0.4, 0.8, PAL.wood, { cap0: true, cap1: true }).pop();
  for (let i = 0; i < 4; i++) { b.push().t(0, 0, 0.5).rz(i * TAU / 4); b.push().t(0, 0.3, 0).box(0.22, 7, 0.12, PAL.wood).pop(); b.push().t(0.5, 1.2, 0.02).box(0.85, 5.8, 0.04, [0.93, 0.89, 0.8]).pop(); b.pop(); }
  WORLD.blades = b.build();
}
/* the ground mesh, shared by the island and the castle */
function terrainChunks(R, colorFn) {
  const N = WORLD.N, C = WORLD.CELL, H = WORLD.HALF, s = N + 1, hm = WORLD.hm;
  BLD = []; for (let i = 0; i < CHN * CHN; i++) BLD.push(new MB(R));
  DEC_A = []; DEC_B = []; DEC_S = []; DECAL_Y = undefined;
  /* smooth ground (v2.1): each corner its own normal (from the heights round it) and its own colour, so the cells blend — no flat facets.
     (The normal is stored pointing down, as the cells are wound: the shader turns every normal to face the camera.) */
  const V = new Float32Array(s * s * 6);
  for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) {
    const k = j * s + i, i0 = Math.max(0, i - 1), i1 = Math.min(N, i + 1), j0 = Math.max(0, j - 1), j1 = Math.min(N, j + 1);
    const nx = -(hm[j * s + i1] - hm[j * s + i0]) / ((i1 - i0) * C), nz = -(hm[j1 * s + i] - hm[j0 * s + i]) / ((j1 - j0) * C), l = Math.sqrt(nx * nx + 1 + nz * nz);
    const c = colorFn(-H + i * C, hm[k], -H + j * C, 1 / l), q = k * 6;
    V[q] = -nx / l; V[q + 1] = -1 / l; V[q + 2] = -nz / l; V[q + 3] = c[0]; V[q + 4] = c[1]; V[q + 5] = c[2];
  }
  const per = N / CHN, put = (b, i, j) => { const k = j * s + i, q = k * 6, f = b.f; let n = b.n; f[n++] = -H + i * C; f[n++] = hm[k]; f[n++] = -H + j * C; for (let t = 0; t < 6; t++) f[n++] = V[q + t]; f[n++] = 0; f[n++] = 0; b.n = n; };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const b = BLD[Math.floor(j / per) * CHN + Math.floor(i / per)]; b.grow(66);
    put(b, i, j); put(b, i + 1, j); put(b, i + 1, j + 1); put(b, i, j); put(b, i + 1, j + 1); put(b, i, j + 1);
  }
}
/* upload the chunks (pad = extra culling radius) and the ground decals; prioritizes chunks & buildings near the player for fast startup */
function finishChunks(pad) {
  lairReal88(); railsAll88();   /* (the lairs' own colliders, if not yet: 1870; the railings: 1850) */
  const H = WORLD.HALF, cs = H * 2 / CHN;
  const SB = standIns86();   /* each chunk's stand-ins for far away — first in its buffer, then the chunk */
  const st = typeof pickStage57 === 'function' ? pickStage57() : { x: 0, z: 0 };
  const idx = [];
  for (let k = 0; k < CHN * CHN; k++) {
    const i = k % CHN, j = Math.floor(k / CHN), cx = -H + (i + 0.5) * cs, cz = -H + (j + 0.5) * cs;
    idx.push({ k, cx, cz, d: hyp(cx - st.x, cz - st.z) });
  }
  idx.sort((a, b) => a.d - b.d);
  let remChunks = 0;
  for (let q = 0; q < idx.length; q++) {
    const it = idx[q], k = it.k;
    const ch = { mesh: null, x: it.cx, z: it.cz, r: cs * 0.72 + pad, k86: k };
    WORLD.chunks[k] = ch;
    if (it.d < 460 || !Array.isArray(JOBS83)) ch.mesh = chunkMesh86(k, SB);
    else {
      remChunks++;
      const sbRef = SB ? SB[k] : null, wRef = WORLD.chunks;
      JOBS83.push(() => { if (WORLD.chunks === wRef && BLD && BLD[k] && !ch.mesh) { ch.mesh = chunkMesh86(k, sbRef ? { [k]: sbRef } : null); BLD[k] = null; } if (--remChunks <= 0 && WORLD.chunks === wRef) BLD = null; });
    }
  }
  const bakeBldAO99 = U => {   /* zero-cost baked wall-to-ground contact darkening on non-emissive building vertices */
    if (!U || !U.b || !U.b.f || !U.o) return;
    const f = U.b.f, n = U.b.n, by = U.o.y || 0;
    for (let i = 0; i < n; i += 11) {
      const a = f[i + 9], em = a - 2 * Math.floor(a * 0.5 + 0.001);
      if (em > 0.08) continue;
      const h = f[i + 1] - by;
      if (h > -0.6 && h < 1.45) {
        const t = clamp((h + 0.15) / 1.6, 0, 1);
        const ao = 0.78 + 0.22 * t * t * (3 - 2 * t);
        f[i + 6] *= ao; f[i + 7] *= ao; f[i + 8] *= ao;
      }
    }
  };
  const bOrder = WORLD.blds.slice().sort((a, b) => hyp(a.o.x - st.x, a.o.z - st.z) - hyp(b.o.x - st.x, b.o.z - st.z));
  for (const U of bOrder) {
    fin76(U); bakeBldAO99(U);
    if (hyp(U.o.x - st.x, U.o.z - st.z) < 460 || !Array.isArray(JOBS83)) { U.mesh = U.b.build(); U.b = null; }
    else { const wRef = WORLD.chunks; JOBS83.push(() => { if (WORLD.chunks === wRef && U.b && !U.mesh) { U.mesh = U.b.build(); U.b = null; } }); }
  }
  farChunks86();   /* where each chunk's trees begin */
  if (!remChunks) BLD = null;
  const mk = a => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW); return b; };
  WORLD.decal = { bA: mk(DEC_A), nA: DEC_A.length / 10, bB: mk(DEC_B), nB: DEC_B.length / 10, bS: mk(DEC_S), nS: DEC_S.length / 10 };
  DEC_A = DEC_B = DEC_S = null;
  PLACE854.gen = false;
  if (WORLD.seed && typeof location !== 'undefined' && /[?&]debug=1\b/.test(location.search || '')) check854();   /* run heavy validation only in ?debug=1 */
}
/* a top-down picture of the terrain */
function paintTerrain(S, colorAt, water, land) {
  const cv = document.createElement('canvas'); cv.width = cv.height = S;
  const cx = cv.getContext('2d'), img = cx.createImageData(S, S), d = img.data, H = WORLD.HALF;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const x = -H + (i + 0.5) / S * H * 2, z = -H + (j + 0.5) / S * H * 2, h = terrainH(x, z); let c;
    if (h < 0) c = water(h);
    else { const hx = terrainH(x + 2, z) - h, hz = terrainH(x, z + 2) - h, ny = 1 / Math.sqrt(1 + (hx * hx + hz * hz) / 4); c = scl(colorAt(x, h, z, ny), clamp(1 - (hx + hz) * 0.09, 0.62, 1.3)); if (land) c = land(x, z, h, c); }
    const k = (j * S + i) * 4; d[k] = clamp(c[0] * 255, 0, 255); d[k + 1] = clamp(c[1] * 255, 0, 255); d[k + 2] = clamp(c[2] * 255, 0, 255); d[k + 3] = 255;
  }
  cx.putImageData(img, 0, 0); return cv;
}
function buildMap() {
  WORLD.map = paintTerrain(768, groundColor, h => { const t = clamp(-h / 7, 0, 1); return [lerp(0.36, 0.1, t), lerp(0.66, 0.3, t), lerp(0.74, 0.52, t)]; },
    (x, z, h, c) => forestD(x, z) > 0.55 && h < 30 ? scl(c, 0.85) : c);
  /* bake roads, fortified wall rings, ruined city walls & bridges onto the 768px map canvas */
  const cx = WORLD.map.getContext('2d'), S = WORLD.map.width, H = WORLD.HALF, P = v => (v + H) / (2 * H) * S;
  cx.save();
  for (const [tier, col, w] of [[3, 'rgba(138,124,110,0.68)', 1.2], [2, 'rgba(186,164,126,0.72)', 1.3], [1, 'rgba(222,196,148,0.9)', 2.4]]) {
    cx.fillStyle = col;
    for (const q of ROADPTS48 || []) { if ((q[2] || 1) !== tier) continue; cx.fillRect(P(q[0]) - w * 0.5, P(q[1]) - w * 0.5, w, w); }
  }
  for (const p of WORLD.pois) {
    if (p.kind === 'castle' || p.kind === 'town') {
      cx.strokeStyle = p.kind === 'castle' ? 'rgba(232,216,184,0.92)' : 'rgba(212,196,166,0.82)';
      cx.lineWidth = p.kind === 'castle' ? 2.1 : 1.4;
      cx.beginPath(); cx.arc(P(p.x), P(p.z), (p.kind === 'castle' ? 152 : 52) / (2 * H) * S, 0, TAU); cx.stroke();
    } else if (p.kind === 'ruincity99') {
      cx.strokeStyle = 'rgba(184,158,132,0.82)'; cx.lineWidth = 1.6; cx.setLineDash([4, 3]);
      cx.beginPath(); cx.arc(P(p.x), P(p.z), 46 / (2 * H) * S, 0, TAU); cx.stroke(); cx.setLineDash([]);
    } else if (p.kind === 'vault16') {
      cx.fillStyle = 'rgba(255,212,96,0.92)'; cx.strokeStyle = '#2a1c08'; cx.lineWidth = 0.8;
      cx.fillRect(P(p.x) - 3, P(p.z) - 3, 6, 6); cx.strokeRect(P(p.x) - 3, P(p.z) - 3, 6, 6);
    }
  }
  cx.strokeStyle = '#e8dcc6'; cx.lineWidth = 2.6;
  for (const b of SHAPE82.bridges || []) { cx.beginPath(); cx.moveTo(P(b.x - b.vx * b.a), P(b.z - b.vz * b.a)); cx.lineTo(P(b.x + b.vx * b.b), P(b.z + b.vz * b.b)); cx.stroke(); }
  cx.restore();
  try { mapFF88(); } catch (e) { console.error(e); }   /* (the Frostfang's spikes on it: 1880; if they fail, the map is kept without them and the console says why) */
}
//# sourceURL=game/5-world/0060_world-terrain-biomes-collision-decals.js
