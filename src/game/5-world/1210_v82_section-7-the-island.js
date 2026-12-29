/* ===== 1210_v82_section-7-the-island.js · 5 World ===== */ 'use strict';
/* ===== Section 7: the island ===== */
const SHAPES82 = ['round', 'crescent', 'twin', 'river', 'crater'];
const SH82 = { crescent: { k: 1.13, c: 0.66, rb: 0.46 }, twin: { land: 640, gap: 30, sw: 34 }, river: { w: 15, mouth: 10 }, crater: { k: 1.06, rl: 0.24, rim: 16 } };
const SHAPE82 = { kind: 'round', a: 0, ux: 1, uz: 0, R: 1152, ext: 1152, cx: 0, cz: 0, rb: 0, rl: 0, r2: 0, c: 0, sw: 0, A: 0, f: 0, ph: 0, o: 0, w: 0, bridges: [] };
const BRIDGE82 = { slab: 3.1, w: 2.7, th: 0.38, deck: 1.25, rise: 0.42, maxLen: 130, col: [0.5, 0.49, 0.46] };
const STORM82 = { land: 0.6 };
const LOOT82 = { slots: 60, share: 0.6, w: [0, 1, 2, 4], book: 2, gear: 0.5 };

/* ---------- the single handcrafted kingdom shape (diagonal S-curve meandering river) ---------- */
function shape82() {
  const S = SHAPE82;
  S.kind = 'river'; S.a = 0.76; S.ux = Math.cos(0.76); S.uz = Math.sin(0.76);
  S.o = 85; S.A = 95; S.f = TAU / 1080; S.ph = 0.35; S.w = 17;
  S.R = WORLD.R; S.ext = WORLD.R; S.bridges = [];
}
function shapeD82(x, z) {   /* the island's outline: 0 in the middle, about 0.79 at the coast */
  const S = SHAPE82;
  if (S.kind === 'twin') { const a = x * S.ux + z * S.uz, b = -x * S.uz + z * S.ux; return Math.min(hyp(a - S.c, b), hyp(a + S.c, b)) / S.r2; }
  return hyp(x, z) / S.R;
}
function cut82(x, z, w) {   /* the water a shape cuts (a bay, a strait, a river, a lake); -1: none */
  const S = SHAPE82;
  switch (S.kind) {
    case 'crescent': return 0.79 + (S.rb - hyp(x - S.cx, z - S.cz) / S.R) * 1.6 + w * 0.08;
    case 'crater': return 0.79 + (S.rl - hyp(x - S.cx, z - S.cz) / S.R) * 1.6 + w * 0.05;
    case 'twin': return 0.79 + (S.sw - Math.abs(x * S.ux + z * S.uz)) * 0.02;
    case 'river': { const w2 = S.w + SH82.river.mouth * smoothstep(500, 1000, Math.abs(x * S.ux + z * S.uz)); return 0.79 + (w2 - riverD82(x, z)) * 0.024; }
  }
  return -1;
}
function riverD82(x, z) {   /* metres from the river's middle line */
  const S = SHAPE82, s = x * S.ux + z * S.uz, t = -x * S.uz + z * S.ux - S.o - S.A * Math.sin(s * S.f + S.ph), k = S.A * S.f * Math.cos(s * S.f + S.ph);
  return Math.abs(t) / Math.sqrt(1 + k * k);
}
function lift82(x, z, land) {   /* a crater lake's rim */
  const S = SHAPE82; if (S.kind !== 'crater') return 0;
  const d = hyp(x - S.cx, z - S.cz) / S.R - S.rl - 0.07; return SH82.crater.rim * Math.exp(-d * d / 0.0025) * land;
}

/* ---------- placing on a shaped island (the height map isn't made yet: heightBase) ---------- */
function dry82(x, z) { return heightBase(x, z) > 1.2; }
function landOk82(x, z, r, kind) {
  if (SHAPE82.kind === 'round' || kind === 'harbor' || kind === 'wreck16' || kind === 'sky') return true;
  if (!dry82(x, z)) return false;
  if (kind === 'lake' || kind === 'fen') return true;   /* (they make their own water: only their middle on land) */
  const n = r > 60 ? 12 : 8, k = r > 60 ? 1.05 : 0.85;
  for (let i = 0; i < n; i++) { const a = i / n * TAU; if (!dry82(x + Math.cos(a) * r * k, z + Math.sin(a) * r * k)) return false; }
  return true;
}
function placeLand82(d, R) {   /* a landmark whose ring is all water: anywhere dry on the island */
  let best = null, bs = -1e9;
  for (let t = 0; t < 400; t++) {
    const a = R() * TAU, rr = Math.sqrt(R()) * SHAPE82.ext, x = Math.cos(a) * rr, z = Math.sin(a) * rr;
    if (!landOk82(x, z, d.r, d.kind)) continue;
    let gap = 1e9; for (const p of WORLD.pois) gap = Math.min(gap, hyp(p.x - x, p.z - z) - p.r - d.r);
    if (gap > 16) return [x, z];
    if (gap > bs) { bs = gap; best = [x, z]; }
  }
  return best || nearLand82(d.r, d.kind);
}
function nearLand82(r, kind) {   /* the dry spot nearest the middle (the Crystal Spire off a lake or a strait) */
  for (let rr = 0; rr < WORLD.HALF; rr += 12) for (let i = 0, n = Math.max(1, Math.round(rr / 8)); i < n; i++) { const a = i / n * TAU, x = Math.cos(a) * rr, z = Math.sin(a) * rr; if (landOk82(x, z, r, kind)) return [x, z]; }
  return [0, 0];
}

/* ---------- bridges placed directly at road river crossings ---------- */
function bridges82() {
  const S = SHAPE82; S.bridges = [];
  const R = mulberry32(3703), pick = [];
  for (const rc of WORLD.roadCrossings99 || []) {
    const c = { x: rc.x, z: rc.z, vx: rc.vx, vz: rc.vz, s: rc.x * S.ux + rc.z * S.uz };
    c.sp = span82(c);
    if (c.sp && c.sp.len <= BRIDGE82.maxLen) pick.push(c);
  }
  /* guarantee at least 3 river bridges even if road angles graze a bank */
  if (pick.length < 3) {
    for (const s of [-380, 40, 420]) {
      const t = S.o + S.A * Math.sin(s * S.f + S.ph), k = S.A * S.f * Math.cos(s * S.f + S.ph), tx = S.ux - S.uz * k, tz = S.uz + S.ux * k, L = hyp(tx, tz);
      const c = { x: S.ux * s - S.uz * t, z: S.uz * s + S.ux * t, vx: -tz / L, vz: tx / L, s };
      if (pick.some(p => hyp(p.x - c.x, p.z - c.z) < 160)) continue;
      c.sp = span82(c); if (c.sp && c.sp.len <= BRIDGE82.maxLen) pick.push(c);
    }
  }
  for (const c of pick.slice(0, 6)) buildBridge82(c, R);
}
function span82(c) {   /* from a point on the water, how far to dry land either way (null: no clean crossing) */
  if (terrainH(c.x, c.z) > 0.2) return null;
  const side = sg => {
    for (let d = 1; d <= 90; d++) {
      const x = c.x + c.vx * d * sg, z = c.z + c.vz * d * sg; if (terrainH(x, z) <= 0.45) continue;
      for (let e = 1; e <= 12; e++) if (terrainH(x + c.vx * e * sg, z + c.vz * e * sg) <= 0.45) return null;   /* (a sandbar, not the bank) */
      return d;
    }
    return null;
  };
  const a = side(-1), b = side(1); return a === null || b === null ? null : { a, b, len: a + b };
}
function buildBridge82(c, R) {
  const B = BRIDGE82, a0 = c.sp.a + 2.5, b0 = c.sp.b + 2.5, L = a0 + b0, n = Math.max(3, Math.ceil(L / B.slab)), l = L / n, top = [];
  for (let i = 0; i < n; i++) { const s = -a0 + (i + 0.5) * l; top.push(Math.max(B.deck, terrainH(c.x + c.vx * s, c.z + c.vz * s) + 0.3)); }
  /* match exact outer deck tips to the bank height so players never hit a cliff step off a bridge */
  const hE0 = terrainH(c.x - c.vx * a0, c.z - c.vz * a0), hE1 = terrainH(c.x + c.vx * b0, c.z + c.vz * b0);
  top[0] = Math.max(top[0], hE0 + 0.12); top[n - 1] = Math.max(top[n - 1], hE1 + 0.12);
  for (let i = 1; i < n; i++) top[i] = Math.max(top[i], top[i - 1] - B.rise);   /* (a step of at most 0.42 m from slab to slab: you walk up it) */
  for (let i = n - 2; i >= 0; i--) top[i] = Math.max(top[i], top[i + 1] - B.rise);
  const o = { x: c.x, y: 0, z: c.z, a: Math.atan2(c.vx, c.vz) };
  for (let i = 0; i < n; i++) {
    const z0 = -a0 + i * l, z1 = z0 + l;
    lbox(o, -B.w / 2, B.w / 2, top[i] - B.th, top[i], z0 + 0.04, z1 - 0.04, scl(B.col, 0.9 + R() * 0.18), { vary: 0.05 });
    for (const sd of [-1, 1]) lbox(o, sd * (B.w / 2 - 0.18) - 0.16, sd * (B.w / 2 - 0.18) + 0.16, top[i], top[i] + 0.62, z0 + 0.08, z1 - 0.08, scl(B.col, 0.84), { vary: 0.06 }, false);
    if (i < n - 1) {   /* a pier under the joint, grounded well into the riverbed beneath clear shallow water */
      const px = c.x + c.vx * z1, pz = c.z + c.vz * z1, bot = Math.min(terrainH(px, pz), 0) - 0.5, tp = Math.min(top[i], top[i + 1]) - B.th;
      if (tp - Math.max(bot, terrainH(px, pz)) > 0.25) lbox(o, -B.w / 2 + 0.3, B.w / 2 - 0.3, Math.max(bot, -5.5), tp, z1 - 0.45, z1 + 0.45, scl(B.col, 0.78 + R() * 0.12), { vary: 0.08 });
    }
  }
  SHAPE82.bridges.push({ x: c.x, z: c.z, vx: c.vx, vz: c.vz, a: a0, b: b0, len: L, top });
  { const bq = SHAPE82.bridges[SHAPE82.bridges.length - 1]; register854('Bridge_A', { x: c.x, y: 0, z: c.z, a: Math.atan2(c.vx, c.vz) }, [-BRIDGE82.w / 2, BRIDGE82.w / 2, -bq.a, bq.b], { bridge: bq }); }   /* (its blueprint, 1590) */
}
function bridgeMap82(sc) {   /* the bridges on both maps (drawMapLayer) */
  if (!SHAPE82.bridges.length) return;
  hx.save(); hx.lineCap = 'butt'; hx.strokeStyle = '#d8d0c0'; hx.lineWidth = Math.max(2.5 / sc, BRIDGE82.w);
  for (const b of SHAPE82.bridges) { hx.beginPath(); hx.moveTo(b.x - b.vx * b.a, b.z - b.vz * b.a); hx.lineTo(b.x + b.vx * b.b, b.z + b.vz * b.b); hx.stroke(); }
  hx.restore();
}

/* ---------- handcrafted biome ecotones anchored to the realm's geography ---------- */
function placeBiomes82() {
  const S = [], add = (x, z, b, s) => S.push({ x, z, b, s });
  /* North: Cryo Tundra & Frostfang Highlands */
  add(25, -560, B_FROST, 250); add(205, -460, B_FROST, 175); add(-185, -515, B_FROST, 175); add(325, -525, B_FROST, 165);
  /* NE: Badlands, Sunscorched Mesa & Ember Wastes */
  add(520, -355, B_BAD, 255); add(395, -245, B_BAD, 195); add(610, -185, B_BAD, 185); add(490, -505, B_BAD, 165);
  /* NW: Blossom Vale & Sacred Groves */
  add(-315, -170, B_BLOSSOM, 185); add(-145, -225, B_BLOSSOM, 145); add(-375, -475, B_BLOSSOM, 145);
  /* West: Autumn Woods & Frontier */
  add(-545, -260, B_AUTUMN, 215); add(-665, -165, B_AUTUMN, 185); add(-515, -465, B_AUTUMN, 165); add(-305, 585, B_AUTUMN, 170); add(-615, 355, B_AUTUMN, 175);
  /* Heartlands, Royal City, Broken City & Marsh: Temperate Meadows */
  add(-355, 295, B_MEADOW, 265); add(0, 0, B_MEADOW, 210); add(305, 115, B_MEADOW, 230); add(465, 95, B_MEADOW, 210);
  add(168, 505, B_MEADOW, 215); add(445, 455, B_MEADOW, 220); add(-38, 525, B_MEADOW, 200);
  WORLD.bseeds = S;
  warZones88();
  for (const p of WORLD.pois) if (p.kind === 'cave47' && LAIR88.names[p.name]) p.name = LAIR88.names[p.name];
  if (!FF88.off) for (const p of WORLD.pois) if (p.kind === 'peak' && p.name === FF88.was) p.name = FF88.name;
}

/* ---------- the storm: anywhere on land ---------- */
function landIn82(x, z, r) {   /* the share of a circle that is land (32 points) */
  let n = 0; for (let i = 0; i < 4; i++) for (let j = 0; j < 8; j++) { const rr = r * (i + 0.5) / 4, a = j / 8 * TAU + i * 0.4; if (terrainH(x + Math.cos(a) * rr, z + Math.sin(a) * rr) > 0.5) n++; }
  return n / 32;
}
function pickZone(cur, r) {   /* the next safe circle: inside this one, its middle on land, at least 60% of it land */
  let best = null, bf = -1;
  for (let t = 0; t < 80; t++) {
    const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * Math.max(0, cur.r - r) * 0.92, x = cur.x + Math.cos(a) * d, z = cur.z + Math.sin(a) * d;
    if (terrainH(x, z) < 1) continue;
    const f = landIn82(x, z, Math.max(r, 25)); if (f >= STORM82.land) return { x, z, r };
    if (f > bf) { bf = f; best = { x, z, r }; }
  }
  return best || { x: cur.x, z: cur.z, r };
}

/* ---------- rivals go where the loot is ---------- */
function lootSlots82() {   /* (startMatchCore) each landmark, as many times as its loot is worth */
  const P = WORLD.pois.filter(p => p.kind !== 'peak' && p.kind !== 'sky'), val = new Map(P.map(p => [p, 0]));
  const at = (x, z) => { let b = null, bd = 1e9; for (const p of P) { const d = hyp(p.x - x, p.z - z) - p.r; if (d < bd) { bd = d; b = p; } } return bd <= 15 ? b : null; };
  for (const c of G.chests16 || []) { const p = at(c.x, c.z); if (p) val.set(p, val.get(p) + LOOT82.w[c.tier]); }
  for (const l of G.loot || []) { const p = at(l.x, l.z); if (p) val.set(p, val.get(p) + (l.kind === 'gear' ? LOOT82.gear : LOOT82.book)); }
  const tot = [...val.values()].reduce((a, b) => a + b, 0) || 1, per = tot / LOOT82.slots, S = [];
  for (const [p, v] of val) { const n = v > 0 ? Math.max(1, Math.round(v / per)) : 0; for (let i = 0; i < n; i++) S.push(p); }
  return shuffle(S);
}

/* ---------- the skyship: a route over land ---------- */
function routeLand82(S) { const L = hyp(S.x1 - S.x0, S.z1 - S.z0); let n = 0; for (let s = 0; s <= L; s += 20) if (terrainH(S.x0 + (S.x1 - S.x0) * s / L, S.z0 + (S.z1 - S.z0) * s / L) > 0.5) n += 20; return n; }
function siteR82() { return SHAPE82.kind === 'round' ? WORLD.R : SHAPE82.ext; }   /* (placeSites: how far out sites go) */
/* a rival's landing spot inside a landmark: on dry ground (a lake's middle is water: on its shore) */
function slotSpot82(p) {
  for (let t = 0; t < 16; t++) { const a = rnd(0, TAU), d = Math.sqrt(Math.random()) * p.r * 0.8, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d; if (terrainH(x, z) > 1.5 && !blockedNear(x, z, 2.5)) return [x, z]; }
  return landNear82(p.x, p.z, p.r * 2 + 40, p.x, p.z);
}
/* the dry unblocked spot within R of (cx, cz) nearest a target (reach81 when the line to a rival's landmark crosses a big lake) */
function landNear82(cx, cz, R, tx, tz) {
  let best = null, bd = 1e9;
  for (let r = 20; r <= R; r += 20) for (let i = 0; i < 24; i++) { const a = i / 24 * TAU, x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r; if (terrainH(x, z) <= 1.5 || blockedNear(x, z, 2.5)) continue; const d = hyp(x - tx, z - tz); if (d < bd) { bd = d; best = [x, z]; } }
  return best;
}
//# sourceURL=game/5-world/1210_v82_section-7-the-island.js
