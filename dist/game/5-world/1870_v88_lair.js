/* ===== 1870_v88_lair.js · 5 World ===== */ 'use strict';
/* ===== The Dark Mage's lairs (the three caves, kind 'cave47') ===== */

const LAIR88 = {
  names: { 'Echo Grotto': 'The Chained Sanctum', 'Crystal Hollow': 'Lair of Whispers', "Wyrm's Den": 'The Sunken Altar' },
  rolls: 215,                                 /* the old buildCave47's rolls of R (measured: its boxes' colour variation, boulders, crystals) */
  Y0: 5.2, Y1: 2.7, YC: 0.2,                  /* the cleft's ledge, the U-turn landing, the cavern floor */
  shift: 0.65,                                /* the frame's origin sits this far behind the landmark's centre (the footprint is centred on it) */
  box: [-6.6, 6.6, -9.3, 8.0],                /* the footprint (local x0, x1, z0, z1) */
  rock: [0.35, 0.28, 0.34], rockD: [0.25, 0.2, 0.25], cave: [0.22, 0.18, 0.23], caveD: [0.16, 0.13, 0.17],   /* (saturated enough that the surface shader gives grain, not bricks) */
  violet: [0.62, 0.36, 0.95], iron: [0.2, 0.19, 0.22], worm: [0.45, 0.95, 0.85],
  list: [], ghost: false, drawn: 0, sprites: 0
};
function lairRng88(p) { return mulberry32(Math.round(p.x * 7 + p.z * 13) + (WORLD.seed | 0) * 101 + 88); }

/* ---------- colliders in and out of the grid (as addCol files them), keeping what they belong to ---------- */
function colCells88(c, fn) {
  const GS = WORLD.GS, H = WORLD.HALF, GN = WORLD.GN;
  const i0 = Math.max(0, Math.floor((c.x - c.br + H) / GS)), i1 = Math.min(GN - 1, Math.floor((c.x + c.br + H) / GS));
  const j0 = Math.max(0, Math.floor((c.z - c.br + H) / GS)), j1 = Math.min(GN - 1, Math.floor((c.z + c.br + H) / GS));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(WORLD.grid[j * GN + i]);
}
function colOut88(c) { colCells88(c, cell => { const k = cell.indexOf(c); if (k >= 0) cell.splice(k, 1); }); const k = WORLD.cols.indexOf(c); if (k >= 0) WORLD.cols.splice(k, 1); }
function colIn88(c) { WORLD.cols.push(c); colCells88(c, cell => cell.push(c)); }
/* the lairs' own colliders take the place of the old caves' (placeVegetation's end; finishChunks) */
function lairReal88() {
  if (!LAIR88.ghost) return; LAIR88.ghost = false;
  for (const L of LAIR88.list) { for (const c of L.ghosts) colOut88(c); L.ghosts = []; for (const c of L.cols) colIn88(c); }
}
/* grass, flowers and mushrooms rolled inside a lair (propTuft, propFlower, propMush): the same numbers, drawn nowhere (they would grow through its floors) */
const SINK88 = { b: null };
function inLair88(x, z) {
  for (const L of LAIR88.list) { const dx = x - L.o.x, dz = z - L.o.z; if (dx * dx + dz * dz > 160) continue; const lx = dx * L.c - dz * L.s, lz = dx * L.s + dz * L.c, B = LAIR88.box; if (lx > B[0] && lx < B[1] && lz > B[2] && lz < B[3]) return true; }
  return false;
}
function bAt88(x, z) {   /* (bAt, for a prop: inside a lair, the sink) */
  if (!LAIR88.list.length || !inLair88(x, z)) return bAt(x, z);
  if (!SINK88.b) SINK88.b = new MB(); SINK88.b.rng = BLD && BLD[0] ? BLD[0].rng : Math.random; SINK88.b.n = 0; return SINK88.b;
}

/* ---------- the builder ---------- */
function buildCave47(p, R) {
  const y47 = groundAt(p.x, p.z, 999), a = R() * TAU;
  for (let i = 1; i < LAIR88.rolls; i++) R();                                /* (the rest of the old builder's rolls) */
  Math.random();   /* (and its one Math.random — its crystals' tint: the towns built after it still read Math.random for their gates and…) */
  const Q = lairRng88(p), A = LAIR88, Y0 = A.Y0, Y1 = A.Y1, YC = A.YC, c = Math.cos(a), s = Math.sin(a);
  const ox = p.x + A.shift * s, oz = p.z + A.shift * c;
  /* the floor level: the highest ground under the lair (so nothing pokes through a floor); its walls reach below the lowest */
  let hi = -1e9, lo = 1e9;
  for (let lx = -6.5; lx <= 6.51; lx += 0.5) for (let lz = -9.2; lz <= 7.91; lz += 0.5) { const h = terrainH(ox + lx * c + lz * s, oz - lx * s + lz * c); lo = Math.min(lo, h); if (lz > -6.6) hi = Math.max(hi, h); }
  const o = { x: ox, y: Math.max(hi, WATER_FLOOR + 1.4), z: oz, a }, yb = Math.min(-1, lo - o.y - 0.6);
  p.cave47 = { x: p.x, y: o.y, z: p.z, a };                                   /* (the map's cave mark) */
  /* the rooms (the camera stays in them) and the solids (what hides you, what you stand on) */
  const rooms = [{ b: [-5.6, -3.4, Y0 - 0.3, 8.6, -6.5, -3.4] }, { b: [-3.4, 3.4, Y1 - 0.4, 8.6, -5.6, -3.4] }, { b: [3.4, 5.6, Y1 - 0.3, 8.6, -5.6, -0.6] },
    { b: [-3.4, 3.4, YC - 0.3, 6.6, -2.8, -0.6] }, { b: [-5.6, -3.4, YC - 0.3, 6.6, -2.8, 0.0] }, { b: [-5.6, 5.6, YC - 0.3, 6.6, 0.0, 7.0] }];
  const U = beginBld74('lair88', o, [{ b: [-6.5, 6.5, yb, 9.6, -6.5, -2.8] }, { b: [-6.5, 6.5, yb, 7.6, -2.8, 7.9] }, { b: [-6.5, -3.0, yb, Y0, -9.2, -6.5] }], rooms);   /* (and each step outside, below: on them the outcrop is yours) */
  growBld74(U, { b: [-6.5, 6.5, 9.4, 15.5, -6.5, 8.0] });   /* cover tall roof spires in frustum bounds */
  U.b.rng = Q;                                                                 /* (its colours vary by the lair's own numbers) */
  const nCol = WORLD.cols.length;
  const L = { p, o, c, s, U, a, cols: [], ghosts: [], lights: [], glows: [], worms: [], torches: [], tris: 0 };
  const V = { vary: 0.08 }, R0 = A.rock, R1 = A.rockD, C0 = A.cave, C1 = A.caveD;
  const bx = (x0, x1, y0, y1, z0, z1, col, colOpt) => lbox(o, x0, x1, y0, y1, z0, z1, col, V, colOpt);
  const B = () => U.b, P = (lx, ly, lz) => lpt(o, lx, ly, lz);
  const mix = (u, v) => mixc(u, v, Q());
  /* a boulder (looks + a collider when it can be reached: a column you stand on) */
  const boulder = (lx, ly, lz, r, sx, sy, sz) => {   /* squashed along the lair's own x and z (sx, sz), so it hugs a wall without reaching through it */
    const q = P(lx, ly, lz); B().push().t(q.x, q.y, q.z).ry(a + (Q() - 0.5) * 0.4).ico(r * 0.9, mix(R0, R1), { sx, sy, sz, jit: 0.14 }).pop();   /* (v88 main: angular — the coarse icosahedron, jittered — not a smooth ball; drawn at 0.9 so its points stay where the…) */
    addCol({ t: 1, x: q.x, z: q.z, hw: r * sx * 0.8, hd: r * sz * 0.8, cs: c, sn: s, bot: q.y - r * sy * 0.8, top: q.y + r * sy * 0.82 });
  };
  /* a bulge on an inner wall */
  const lump = (lx, ly, lz, nx, nz, r, col) => { const k = 0.3, d = r * k - 0.14, q = P(lx - nx * d, ly, lz - nz * d);
    B().push().t(q.x, q.y, q.z).ry(a).ico(r, col || mix(C0, C1), { sx: nx ? k : 1, sz: nz ? k : 1, sy: 0.8 + Q() * 0.5 }).pop(); };
  /* a crystal (a bipyramid, glowing) and a giant beam */
  const crystal = (lx, ly, lz, r, h, tilt, col, e) => { const q = P(lx, ly, lz); B().push().t(q.x, q.y, q.z).ry(Q() * TAU).rz(tilt || 0).crystal(6, r, h, col || A.violet, { e: e === undefined ? 0.85 : e, hb: r * 0.6 }).pop(); };
  const beam = (x0, y0, z0, x1, y1, z1, r) => {
    const q0 = P(x0, y0, z0), q1 = P(x1, y1, z1), dx = q1.x - q0.x, dy = q1.y - q0.y, dz = q1.z - q0.z, len = hyp3(dx, dy, dz), yaw = Math.atan2(dx, dz), pitch = Math.acos(clamp(dy / len, -1, 1));
    B().push().t(q0.x, q0.y, q0.z).ry(yaw).rx(pitch).cyl(6, r, r * 0.92, len * 0.86, scl(A.violet, 0.9), { e: 0.7, cap0: true }).t(0, len * 0.86, 0).cyl(6, r * 0.92, 0, len * 0.14, A.violet, { e: 0.9 }).pop();
    L.glows.push({ x: (q0.x + q1.x) / 2, y: (q0.y + q1.y) / 2, z: (q0.z + q1.z) / 2, s: 1.6 });
  };
  /* a chain: links (short bands, every other one turned) along a sagging line between two local points */
  const chain = (x0, y0, z0, x1, y1, z1, sag) => {
    const q0 = P(x0, y0, z0), q1 = P(x1, y1, z1), len = hyp3(q1.x - q0.x, q1.y - q0.y, q1.z - q0.z), n = Math.max(3, Math.round(len / 0.19));
    let prev = null;
    for (let i = 0; i <= n; i++) {
      const t = i / n, x = q0.x + (q1.x - q0.x) * t, z = q0.z + (q1.z - q0.z) * t, y = q0.y + (q1.y - q0.y) * t - sag * 4 * t * (1 - t);
      if (prev) { const dx = x - prev[0], dy = y - prev[1], dz = z - prev[2], l = hyp3(dx, dy, dz) || 1;
        B().push().t((x + prev[0]) / 2, (y + prev[1]) / 2, (z + prev[2]) / 2).ry(Math.atan2(dx, dz)).rx(Math.acos(clamp(dy / l, -1, 1))).ry(i % 2 ? Math.PI / 2 : 0).rx(Math.PI / 2).s(1, 1, 1.7).t(0, -0.02, 0).cyl(4, 0.055, 0.055, 0.04, A.iron, { rot: 0.785 }).pop(); }
      prev = [x, y, z];
    }
  };
  const hang = (lx, lz, top, bot) => chain(lx, top, lz, lx + 0.02, bot, lz + 0.02, 0);
  const torch = (lx, ly, lz, nx, nz) => {   /* an iron bracket on a wall (n: into the room), its flame and its light */
    const q = P(lx + nx * 0.22, ly, lz + nz * 0.22); B().push().t(q.x, q.y - 0.45, q.z).cyl(5, 0.05, 0.08, 0.5, A.iron).pop();
    const w = P(lx + nx * 0.05, ly - 0.35, lz + nz * 0.05); B().push().t(w.x, w.y, w.z).box(0.16, 0.12, 0.16, A.iron).pop();
    TORCH15.push({ x: q.x, y: q.y + 0.2, z: q.z }); FIRES16.push({ x: q.x, y: q.y - 0.05, z: q.z, small: true }); L.torches.push(q);
  };
  const light = (lx, ly, lz, r, col, i, f) => { const q = P(lx, ly, lz); L.lights.push({ x: q.x, y: q.y, z: q.z, r, col, i, f }); };

  /* ===== the outcrop's body (walls, roofs) ===== */
  bx(-6.5, -5.6, yb, 8.6, -6.5, -2.8, R0); bx(5.6, 6.5, yb, 8.6, -6.5, -2.8, R0);           /* the side walls beside the passages */
  bx(-6.5, -5.6, yb, 6.6, -2.8, 7.9, R0); bx(5.6, 6.5, yb, 6.6, -2.8, 7.9, R0);             /* … and the cavern */
  bx(-3.4, 5.6, yb, 8.6, -6.5, -5.6, R0);                                                    /* the front wall (the cleft is left of it) */
  bx(-5.6, -3.4, Y0 + 3.9, 8.6, -6.5, -5.6, R0); bx(-5.6, -4.9, Y0 + 2.6, Y0 + 3.9, -6.5, -5.6, R0); bx(-4.1, -3.4, Y0 + 2.6, Y0 + 3.9, -6.5, -5.6, R0);   /* the cleft: 2.2 m wide, 2.6 m high, narrowing to a slot */
  bx(-4.9, -4.55, Y0 + 3.25, Y0 + 3.9, -6.5, -5.6, R1); bx(-4.45, -4.1, Y0 + 3.0, Y0 + 3.9, -6.5, -5.6, R1);
  bx(-5.6, 3.4, yb, 8.6, -3.4, -2.8, C0);                                                    /* between the passages */
  bx(3.4, 5.6, 6.6, 8.6, -3.4, -2.8, C0);                                                    /* (over the U-turn) */
  bx(-3.4, 5.6, YC, 6.6, -0.6, 0.0, C0);                                                     /* between the lower passage and the cavern (the gap is left of it) */
  bx(-5.6, 5.6, yb, 6.6, 7.0, 7.9, R0);                                                      /* the back wall */
  bx(-6.5, 6.5, 8.6, 9.6, -6.5, -2.8, R1);                                                   /* the roofs: over the passages, over the cavern */
  bx(-6.5, 6.5, 6.6, 7.6, -2.8, 7.9, R1);
  /* ===== the floors: the ledge inside the cleft, the steps down, the landings, the cavern ===== */
  const d1 = (Y0 - Y1) / 7, d2 = (Y1 - YC) / 7, run = 6.8 / 6;
  bx(-5.6, -3.4, yb, Y0, -6.5, -3.4, C1);
  for (let k = 1; k <= 6; k++) bx(-3.4 + (k - 1) * run, -3.4 + k * run, yb, Y0 - k * d1, -5.6, -3.4, k % 2 ? C1 : C0);
  bx(3.4, 5.6, yb, Y1, -5.6, -0.6, C1);
  for (let k = 1; k <= 6; k++) bx(3.4 - k * run, 3.4 - (k - 1) * run, yb, Y1 - k * d2, -2.8, -0.6, k % 2 ? C1 : C0);
  bx(-5.6, -3.4, yb, YC, -2.8, -0.6, C1);
  bx(-5.6, 5.6, yb, YC, -0.6, 7.0, C1);
  /* ===== the rock-cut steps outside: from the ground at the right end up along the front face to the ledge ===== */
  const footX = 6.5, topX = -3.0, gf = terrainH(lpt(o, 7.2, 0, -7.6).x, lpt(o, 7.2, 0, -7.6).z) - o.y, N = Math.max(8, Math.ceil((Y0 - gf) / 0.42)), rr = (footX - topX) / N;
  const stepTop = k => gf + (Y0 - gf) * k / N;
  for (let k = 1; k <= N; k++) {
    const x1 = footX - (k - 1) * rr, x0 = footX - k * rr, top = stepTop(k);
    bx(x0, x1, yb, top, -8.7, -6.5, k % 2 ? R1 : R0); growBld74(U, { b: [x0, x1, yb, top, -9.2, -6.5] });
    if (top - gf > 1.1) bx(x0, x1, yb, top + 0.85 + (Q() - 0.5) * 0.12, -9.2, -8.7, mix(R0, R1));   /* the parapet on the open side */
  }
  bx(-6.0, topX, yb, Y0, -8.7, -6.5, R1);                                                    /* the ledge in front of the cleft */
  bx(-6.0, topX, yb, Y0 + 0.9, -9.2, -8.7, R0); bx(-6.5, -6.0, yb, Y0 + 0.9, -9.2, -6.5, R0);
  /* ===== boulders heaped on it (a rock, not a building) ===== */
  for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) { const lz = -3.9 + i * 2.7 + (Q() - 0.5) * 0.6, top = lz < -2.8 ? 8.6 : 6.6, r = 1.3 + Q() * 0.8, ly = 1.0 + Q() * (top - 1.0); boulder(sd * (5.65 + 0.55 * r), ly, lz, r, 0.55, 0.7 + Q() * 0.35, 0.95); }   /* the sides (behind the steps and the ledge) */
  for (let i = 0; i < 5; i++) { const lx = -5 + i * 2.5 + (Q() - 0.5) * 0.8, r = 1.3 + Q() * 0.8; boulder(lx, 1.0 + Q() * 5.0, 7.05 + 0.55 * r, r, 0.95, 0.7 + Q() * 0.35, 0.55); }   /* the back */
  for (let i = 0; i < 4; i++) { const r = 1.5 + Q() * 0.7; boulder(-4.8 + i * 3.2 + (Q() - 0.5) * 0.6, 9.6 + r * 0.25, -4.7 + (Q() - 0.5) * 1.4, r, 0.95, 0.62, 0.85); }   /* on the high roof (its underside over the upper passage's ceiling) */
  for (let i = 0; i < 5; i++) { const r = 1.3 + Q() * 0.8; boulder(-5 + i * 2.5 + (Q() - 0.5) * 0.8, 7.6 + r * 0.35, 1 + Q() * 5.6, r, 0.95, 0.6, 0.95); }   /* on the low roof (over the cavern's ceiling) */
  for (const lx of [-1.5, 1.8, 4.8]) { const r = 1.1 + Q() * 0.4; boulder(lx, 8.6 + 0.85 * r, -6.5 - 0.1 * r, r, 0.95, 0.8, 0.8); }   /* the front's top edge, over the steps (above the passage's ceiling) */
  boulder(7.0, 0.6, -4.6, 1.4, 0.75, 0.7, 0.95);
  /* more of them, so no face reads as a wall */
  for (const sd of [-1, 1]) for (let i = 0; i < 5; i++) { const lz = -4.9 + i * 2.75 + (Q() - 0.5) * 0.5, top = lz < -2.8 ? 8.6 : 6.6, r = 1.45 + Q() * 0.6; boulder(sd * (5.65 + 0.55 * r), top - 0.9 + Q() * 1.2, lz, r, 0.55, 0.75 + Q() * 0.3, 0.95); }
  for (const sd of [-1, 1]) { boulder(sd * 6.7, 2.2 + Q() * 1.5, 8.1, 2.0, 0.7, 0.9, 0.7); boulder(sd * 6.3, 5.8 + Q() * 0.8, 8.0, 1.6, 0.75, 0.8, 0.7); }
  for (let i = 0; i < 4; i++) { const r = 1.4 + Q() * 0.6; boulder(-3.9 + i * 2.6 + (Q() - 0.5) * 0.6, 5.6 + Q() * 1.2, 7.05 + 0.5 * r, r, 0.95, 0.75, 0.5); }
  for (const lx of [-1.5, 0.8, 3.0, 5.2]) { const k = Math.min(N, Math.ceil((footX - lx) / rr)), r = 1.3 + Q() * 0.5, sy = 0.75; boulder(lx, stepTop(k) + 2.6 + r * sy * 0.82, -6.5 - 0.1, r, 0.95, sy, 0.42); }
  /* inside: lumps on the walls, points of rock from the ceilings */
  for (let k = 0; k < 7; k++) { lump(-2.4 + k * 1.0, Y0 - 0.4 - k * 0.36 + 1.4 + Q() * 1.8, -5.6, 0, 1, 0.8 + Q() * 0.4, mixc(R0, R1, Q() * 0.4)); lump(-2.4 + k * 1.0, Y0 - 0.4 - k * 0.36 + 1.4 + Q() * 1.8, -3.4, 0, -1, 0.7 + Q() * 0.3); }
  for (let k = 0; k < 7; k++) { lump(2.6 - k * 1.0, Y1 - k * 0.36 + 1.2 + Q() * 1.8, -2.8, 0, 1, 0.7 + Q() * 0.3); lump(2.6 - k * 1.0, Y1 - k * 0.36 + 1.2 + Q() * 1.8, -0.6, 0, -1, 0.7 + Q() * 0.3); }
  for (let k = 0; k < 6; k++) { lump(-5.6, YC + 1.0 + Q() * 4, 0.6 + k * 1.1, 1, 0, 0.9 + Q() * 0.5, mixc(R0, R1, Q() * 0.4)); lump(5.6, YC + 1.0 + Q() * 4, 0.6 + k * 1.1, -1, 0, 0.9 + Q() * 0.5, mixc(R0, R1, Q() * 0.4)); }
  for (const lx of [-4.8, -3.4, 3.4, 4.8]) lump(lx, YC + 1.0 + Q() * 4.2, 7.0, 0, -1, 0.9 + Q() * 0.5, mixc(R0, R1, Q() * 0.4));   /* (none behind the portal) */
  const drip = (lx, ly, lz, r, h) => { const q = P(lx, ly, lz); B().push().t(q.x, q.y, q.z).rx(Math.PI).cyl(5, r, 0, h, mix(C0, C1), { rot: Q() }).pop(); };
  for (let k = 0; k < 16; k++) drip(-5 + Q() * 10, 6.6, 0.5 + Q() * 6, 0.18 + Q() * 0.2, 0.5 + Q() * 1.1);
  for (let k = 0; k < 6; k++) drip(-3 + Q() * 6, 8.6, -5.3 + Q() * 1.6, 0.15 + Q() * 0.15, 0.4 + Q() * 0.8);
  for (let k = 0; k < 6; k++) drip(-3 + Q() * 6, 6.6, -2.5 + Q() * 1.6, 0.15 + Q() * 0.15, 0.4 + Q() * 0.7);
  /* ===== the cleft: violet shards and old chains (his mark, seen from afar) ===== */
  crystal(-5.75, Y0, -6.75, 0.32, 1.7, 0.25); crystal(-5.55, Y0, -6.9, 0.2, 1.05, -0.2); crystal(-3.15, Y0, -6.68, 0.24, 1.35, -0.3);
  addCol({ t: 0, x: P(-5.7, 0, -6.8).x, z: P(-5.7, 0, -6.8).z, r: 0.42, bot: o.y + Y0 - 0.5, top: o.y + Y0 + 1.5 }); addCol({ t: 0, x: P(-3.15, 0, -6.68).x, z: P(-3.15, 0, -6.68).z, r: 0.26, bot: o.y + Y0 - 0.5, top: o.y + Y0 + 1.2 });
  crystal(4.2, 8.6 - 0.2, -6.6, 0.35, 1.5, -0.5); crystal(-6.6, 6.5, -4.2, 0.3, 1.4, 0.6); crystal(1.2, 9.6, -6.4, 0.3, 1.2, -0.4);
  for (const [lx, lz, r, h, t] of [[-4.2, -5.9, 0.5, 2.9, 0.3], [-3.5, -5.5, 0.32, 1.8, -0.35], [2.9, -6.0, 0.42, 2.4, -0.4]]) {   /* shards breaking out of the top (seen from afar) */
    crystal(lx, 9.4, lz, r, h, t); L.glows.push(Object.assign(P(lx, 9.4 + h * 0.5, lz), { s: 2.4 })); addCol({ t: 0, x: P(lx, 0, lz).x, z: P(lx, 0, lz).z, r: r * 0.9, bot: o.y + 9.3, top: o.y + 9.4 + h * 0.6 }); }
  chain(-5.85, Y0 + 2.75, -6.58, -3.15, Y0 + 2.75, -6.58, 0.32);                           /* across the cleft (2.4 m over the ledge at its lowest) */
  chain(-3.0, Y0 + 3.4, -6.6, -2.4, Y0 + 1.9, -6.62, 0.05); chain(0.6, 8.2, -6.6, 0.62, 5.4, -6.62, 0);   /* hanging down the face */
  light(-4.5, Y0 + 1.4, -7.3, 6, [0.7, 0.35, 1], 0.75, 1.3);
  L.glows.push(Object.assign(P(-5.7, Y0 + 1.0, -6.8), { s: 1.4 }), Object.assign(P(-3.15, Y0 + 0.8, -6.68), { s: 1.1 }));
  /* ===== the tunnel: small crystals in the corners, two torches ===== */
  for (const [lx, lz] of [[-3.0, -5.4], [1.6, -3.6], [-1.0, -0.8]]) {   /* (in a corner of a step, by the wall: clear of the way down) */
    const up = lz < -3, k = Math.ceil((up ? lx + 3.4 : 3.4 - lx) / run), fl = up ? Y0 - k * d1 : Y1 - k * d2;
    crystal(lx, fl, lz, 0.15, 0.6, 0.2); crystal(lx + 0.16, fl, lz, 0.11, 0.4, -0.3);
    addCol({ t: 0, x: P(lx + 0.08, 0, lz).x, z: P(lx + 0.08, 0, lz).z, r: 0.25, bot: o.y + fl - 0.2, top: o.y + fl + 0.55 }); light(lx, fl + 0.6, lz, 4.5, [0.7, 0.35, 1], 0.6, 1.7);
    L.glows.push(Object.assign(P(lx, fl + 0.35, lz), { s: 0.7 }));
  }
  torch(5.6, Y1 + 2.4, -4.2, -1, 0); torch(-5.6, YC + 2.4, -1.7, 1, 0);
  /* ===== the cavern ===== */
  beam(4.95, YC - 0.3, 6.3, 2.4, 4.9, 6.55, 0.42); beam(5.05, YC - 0.3, 0.7, 4.5, 5.6, 3.9, 0.36); beam(-5.05, YC - 0.3, 4.9, -4.55, 5.0, 2.4, 0.34);   /* Naica's beams */
  addCol({ t: 0, x: P(4.65, 0, 6.3).x, z: P(4.65, 0, 6.3).z, r: 0.6, bot: o.y + YC - 0.3, top: o.y + YC + 1.7 });
  addCol({ t: 0, x: P(4.95, 0, 1.0).x, z: P(4.95, 0, 1.0).z, r: 0.5, bot: o.y + YC - 0.3, top: o.y + YC + 1.6 });
  addCol({ t: 0, x: P(-4.95, 0, 4.6).x, z: P(-4.95, 0, 4.6).z, r: 0.5, bot: o.y + YC - 0.3, top: o.y + YC + 1.6 });
  const cluster = (lx, lz, n, big) => { for (let k = 0; k < n; k++) { const t = k / n * TAU + Q(), d = k ? 0.25 + Q() * 0.35 : 0; crystal(lx + Math.cos(t) * d, YC - 0.05, lz + Math.sin(t) * d, (big ? 0.26 : 0.18) * (k ? 0.75 + Q() * 0.4 : 1.2), (big ? 1.5 : 0.9) * (k ? 0.55 + Q() * 0.5 : 1.2), (Q() - 0.5) * 0.9); }
    addCol({ t: 0, x: P(lx, 0, lz).x, z: P(lx, 0, lz).z, r: big ? 0.75 : 0.5, bot: o.y + YC - 0.2, top: o.y + YC + (big ? 1.2 : 0.7) }); L.glows.push(Object.assign(P(lx, YC + 0.8, lz), { s: big ? 2.2 : 1.4 })); };
  cluster(-4.7, 6.3, 7, true); cluster(4.9, 3.6, 5, true); cluster(-3.0, 6.6, 4, false); cluster(3.4, 6.5, 4, false);
  light(-4.2, YC + 1.6, 5.8, 8.5, [0.68, 0.32, 1], 1.15, 1.1); light(4.3, YC + 1.6, 3.6, 8, [0.68, 0.32, 1], 1.0, 1.4);
  torch(-1.6, YC + 2.5, 0.0, 0, 1);
  /* the broken altar (the Hypogeum's carved altar), crystals breaking through it */
  bx(-0.95, 0.95, YC, YC + 0.9, 3.6, 4.5, [0.34, 0.26, 0.31]);
  { const q = P(-0.33, YC + 0.9, 4.05); B().push().t(q.x, q.y, q.z).ry(a).box(1.5, 0.22, 1.12, [0.38, 0.29, 0.34], { vary: 0.06 }).pop(); addCol({ t: 1, x: q.x, z: q.z, hw: 0.75, hd: 0.56, cs: c, sn: s, bot: o.y + YC + 0.9, top: o.y + YC + 1.12 }); }
  { const q = P(1.12, YC, 4.05); B().push().t(q.x, q.y, q.z).ry(a).rz(-0.62).t(0.05, 0, 0).box(0.26, 1.05, 1.05, [0.36, 0.28, 0.33], { vary: 0.06 }).pop(); addCol({ t: 1, x: q.x, z: q.z, hw: 0.32, hd: 0.55, cs: c, sn: s, bot: o.y + YC - 0.1, top: o.y + YC + 0.55 }); }
  for (const [lx, lz] of [[1.35, 3.75], [1.55, 4.4], [1.75, 4.0]]) { const q = P(lx, YC, lz); B().push().t(q.x, q.y, q.z).ry(Q() * TAU).ico(0.13 + Q() * 0.08, [0.34, 0.26, 0.31], { sy: 0.6 }).pop(); }
  crystal(0.45, YC + 0.9, 4.25, 0.13, 0.55, 0.25); crystal(0.7, YC + 0.9, 3.85, 0.09, 0.35, -0.35);
  /* the trilithon and the portal in it */
  bx(-1.45, -0.95, YC, YC + 3.3, 6.15, 6.65, [0.33, 0.25, 0.3]); bx(0.95, 1.45, YC, YC + 3.3, 6.15, 6.65, [0.33, 0.25, 0.3]);
  bx(-1.7, 1.7, YC + 3.3, YC + 3.8, 6.1, 6.7, [0.31, 0.23, 0.28]);
  { const q = P(0, YC + 1.72, 6.42); L.portal = { x: q.x, y: q.y, z: q.z, ux: c, uz: -s, nx: -s, nz: -c, w: 0.74, h: 1.36 }; }
  light(0, YC + 1.8, 5.6, 9, [0.75, 0.3, 1], 1.35, 2.3);
  /* four chains from the ceiling, by the altar and the portal */
  hang(-1.7, 3.3, 6.6, 3.6); hang(1.9, 3.1, 6.6, 4.2); hang(-2.7, 5.9, 6.6, 3.2); hang(2.6, 5.7, 6.6, 3.9);
  chain(-1.7, 3.6, 3.3, -0.7, YC + 1.14, 3.8, 0.12);                                          /* one run down onto the altar */
  /* Waitomo's glow-worms: specks and threads on the cavern's ceiling */
  for (let k = 0; k < 64; k++) {
    const lx = -5.3 + Q() * 10.6, lz = 0.3 + Q() * 6.4, q = P(lx, 6.58, lz), th = 0.25 + Q() * 0.6, e = 0.06;
    B().triW(q.x - e * c, q.y - th, q.z + e * s, q.x + e * c, q.y - th, q.z - e * s, q.x, q.y - th - e * 1.4, q.z, A.worm, 1, 0, 0, 0);
    B().triW(q.x - e * c, q.y - th, q.z + e * s, q.x, q.y - th - e * 1.4, q.z, q.x + e * c, q.y - th, q.z - e * s, A.worm, 1, 0, 0, 0);
    B().triW(q.x - 0.006, q.y, q.z, q.x + 0.006, q.y, q.z, q.x, q.y - th, q.z, [0.5, 0.7, 0.68], 0.5, 0, 0, 0);
    if (k % 3 === 0) L.worms.push({ x: q.x, y: q.y - th, z: q.z });
  }
  /* rubble on the cavern floor (a few stones, below a step) */
  for (let k = 0; k < 10; k++) { const q = P(-5 + Q() * 10, YC, 0.6 + Q() * 6); B().push().t(q.x, q.y, q.z).ry(Q() * TAU).ico(0.1 + Q() * 0.14, mix(C0, C1), { sy: 0.6 }).pop(); }
  /* ===== from outside it read as a dark block — so its faces are layered and its ===== */
  { const gl = (lx, lz) => { const q = lpt(o, lx, 0, lz); return terrainH(q.x, q.z) - o.y; };
    const slab = (face, u0, u1, y0, y1, d, col, opt) => {   /* face L: x = -6.5 · R: x = 6.5 · B: z = 7.9; u runs along it */
      if (face === 'L') lbox(o, -6.5 - d, -6.48, y0, y1, u0, u1, col, opt || V, false); else if (face === 'R') lbox(o, 6.48, 6.5 + d, y0, y1, u0, u1, col, opt || V, false); else lbox(o, u0, u1, y0, y1, 7.88, 7.9 + d, col, opt || V, false); };
    const at = (face, u) => face === 'L' ? [-6.6, u] : face === 'R' ? [6.6, u] : [u, 8.0];
    for (const [face, ua, ub] of [['L', -6.45, 7.85], ['R', -6.45, 7.85], ['B', -6.45, 6.45]]) {
      let u = ua;
      while (u < ub - 0.3) {   /* (long ledges, two or three breaks a face: short ones read as masonry) */
        let u1 = Math.min(ub, u + 4 + Q() * 5); if (ub - u1 < 2.5) u1 = ub; if (face !== 'B' && u < -2.8 && u1 > -2.8) u1 = -2.8;
        const um = (u + u1) / 2, g = gl(...at(face, um)), top = face !== 'B' && um < -2.8 ? 9.6 : 7.6;
        let y = Math.max(yb, g - 0.4), k = 0;
        while (y < top - 0.25) { const y1 = Math.min(top - 0.02, y + 0.35 + Q() * 0.95), high = y > g + 2.2, d = high ? (k % 2 ? 0.05 : 0.2) + Q() * 0.08 : (k % 2 ? 0.03 : 0.1) + Q() * 0.04; slab(face, u + Q() * 0.12, u1 - Q() * 0.12, y, y1, d, mixc(R0, R1, Q() * 0.9)); y = y1; k++; }
        if (Q() < 0.45 && top - g > 4.6) {   /* a violet crack up this length, above head height, in two or three steps */
          let cu = u + 0.4 + Q() * (u1 - u - 0.8), cy = g + 2.6 + Q() * 0.8;
          for (let k = 0; k < 3 && cy < top - 0.8; k++) { const ch = 0.7 + Q() * 1.1; slab(face, cu - 0.04, cu + 0.04, cy, Math.min(top - 0.5, cy + ch), 0.31, A.violet, { e: 0.9 }); cy += ch; cu += (Q() - 0.5) * 0.5; }
        }
        u = u1;
      }
    }
    for (const [lx, lz, roof, tip] of [[-5.3, -4.1, 9.6, 1], [5.2, -3.6, 9.6, 0], [-5.2, 2.6, 7.6, 0], [5.3, 5.9, 7.6, 1], [-1.8, 7.1, 7.6, 0], [2.4, -1.6, 7.6, 0]]) {
      const r = 0.7 + Q() * 0.4, h = 2.4 + Q() * 2.2, q = P(lx, roof - 0.2, lz);
      B().push().t(q.x, q.y, q.z).ry(Q() * TAU).rz((Q() - 0.5) * 0.25).cyl(5, r, 0.1, h, mixc(R0, R1, 0.4 + Q() * 0.6), { cap0: true, vary: 0.1 }).pop();
      if (tip) { const t = P(lx, roof - 0.2 + h * 0.62, lz); B().push().t(t.x, t.y, t.z).ry(Q() * TAU).crystal(5, 0.22, 1.1, A.violet, { e: 0.9 }).pop(); L.glows.push({ x: t.x, y: t.y + 0.6, z: t.z, s: 1.2 }); }
      addCol({ t: 0, x: q.x, z: q.z, r: r * 0.8, bot: q.y - 0.2, top: q.y + h * 0.8, walk: false });
    }
  }
  endBld74();
  /* ===== what the bots and the tests use (local x, z, the floor over o.y) ===== */
  const nd = (lx, lz, ly) => { const q = P(lx, ly, lz); return { x: q.x, y: q.y, z: q.z, lx, lz }; };
  L.nodes = { E: nd(7.7, -7.6, gf), R1: nd(5.6, -7.6, stepTop(1)), N3: nd(-4.5, -7.6, Y0), N4: nd(-4.5, -4.6, Y0), N5: nd(4.5, -4.6, Y1), N6: nd(4.5, -2.0, Y1),
    N7: nd(-4.5, -1.7, YC), N8: nd(-4.5, 1.2, YC), AF: nd(3.0, 2.4, YC), C3: nd(-2.05, 5.35, YC), C2: nd(2.05, 5.35, YC) };
  L.ring = [[9.4, -10.8], [9.4, 10.9], [-9.4, 10.9], [-9.4, -10.8]];         /* round the outcrop (local corners, clear of it and its boulders) */
  L.body = [-7.9, 7.9, -9.4, 9.5];                                            /* what a walker on the ground must go round */
  L.cx = p.x; L.cz = p.z; L.y = o.y; L.gf = gf; L.N = N;
  /* its colliders wait (out of the grid) while the rest of the island is placed; the old cave's stand in for them */
  L.cols = WORLD.cols.slice(nCol); for (const q of L.cols) colOut88(q);
  { const g = { x: p.x, y: y47, z: p.z, a }, HX = 5, HZ = 6, T = 1.3, HY = 4.6;
    const gb = (x0, x1, y0, y1, z0, z1, x) => { const w = x1 - x0, d = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2; L.ghosts.push(addCol(Object.assign({ t: 1, x: g.x + cx * c + cz * s, z: g.z - cx * s + cz * c, hw: w / 2, hd: d / 2, cs: c, sn: s, top: g.y + y1, bot: g.y + y0 }, x || {}))); };
    gb(-HX - T, -HX, -0.5, HY, -HZ - T, HZ + T); gb(HX, HX + T, -0.5, HY, -HZ - T, HZ + T); gb(-HX, HX, -0.5, HY, HZ, HZ + T);
    gb(-HX, -1.7, -0.5, HY, -HZ - T, -HZ); gb(1.7, HX, -0.5, HY, -HZ - T, -HZ); gb(-1.7, 1.7, 3.3, HY, -HZ - T, -HZ); gb(-HX - T, HX + T, HY, HY + 1.3, -HZ - T, HZ + T, { walk: true }); }
  LAIR88.ghost = true;
  L.tris = U.b.n / 33;
  p.lair88 = L; LAIR88.list.push(L);
}

/* ---------- the chests: randomized tiers/presence deep in each lair ---------- */
function chestsCaves47() {
  lairReal88();
  if (!G.chests16) return;
  for (const p of WORLD.pois) {
    const L = p.lair88; if (!L) continue;
    const t3 = Math.random() < 0.72 ? 3 : 2;
    const q3 = L.nodes.C3; G.chests16.push({ x: q3.x, y: q3.y, z: q3.z, tier: t3, yaw: L.a + Math.PI, prog: 0, alive: true, openT: -1, kind: 'chest' });
    if (Math.random() < 0.75) { const q2 = L.nodes.C2; G.chests16.push({ x: q2.x, y: q2.y, z: q2.z, tier: Math.random() < 0.3 ? 3 : 2, yaw: L.a + Math.PI, prog: 0, alive: true, openT: -1, kind: 'chest' }); }
  }
}
function chestsCaveFix48() {
  for (const p of WORLD.pois) { const L = p.lair88; if (!L) continue; for (const ch of G.chests16 || []) { const l = lairLoc88(L, ch.x, ch.z); if (l[0] > -5.6 && l[0] < 5.6 && l[1] > 0 && l[1] < 7 && Math.abs(ch.y - (L.y + LAIR88.YC)) < 1.5) ch.cave48 = L; } }
}

/* ---------- the way in and out ---------- */
function lairLoc88(L, x, z) { const dx = x - L.o.x, dz = z - L.o.z; return [dx * L.c - dz * L.s, dx * L.s + dz * L.c]; }
/* where a mage is in a lair */
function lairWhere88(L, m) {
  const l = lairLoc88(L, m.pos.x, m.pos.z), x = l[0], z = l[1], h = m.pos.y - L.y, A = LAIR88, Bd = L.body;
  if (x < Bd[0] || x > Bd[1] || z < Bd[2] || z > Bd[3]) return 'out';
  if (h > (z < -2.8 ? 8.4 : 6.4) && x > -6.6 && x < 6.6 && z > -6.6 && z < 8.0) return 'roof';
  if (z > -0.05 && z < 7.05 && x > -5.65 && x < 5.65 && h < A.YC + 3) return 'cave';
  if (z > -2.85 && z < 0.05 && x > -5.65 && x < 3.45 && h < A.Y1 + 1) return 'low';
  if (x >= 3.35 && x < 5.65 && z > -5.65 && z < -0.55 && h > A.Y1 - 1 && h < A.Y1 + 2) return 'turn';
  if (z > -5.65 && z < -3.35 && x > -3.45 && x < 3.45 && h > A.Y1 - 0.3) return 'high';
  if (z > -6.55 && z < -3.35 && x > -5.65 && x < -3.35 && h > A.Y0 - 0.6) return 'cleft';
  if (z > -9.3 && z < -6.45 && x < -2.9 && h > A.Y0 - 0.6) return 'ledge';
  if (z > -9.3 && z < -6.45 && x < 6.6 && h > L.gf + 0.2) return 'steps';
  return 'out';
}
/* round the outcrop on the ground: the first point toward `to` (local) that a straight walk reaches without crossing it */
function lairRound88(L, lx, lz, to) {
  const Bd = L.body, crosses = (x0, z0, x1, z1) => {   /* does the segment pass through the body (shrunk 0.2 m)? */
    let t0 = 0, t1 = 1; const dx = x1 - x0, dz = z1 - z0;
    for (const [p, q] of [[-dx, x0 - (Bd[0] + 0.2)], [dx, (Bd[1] - 0.2) - x0], [-dz, z0 - (Bd[2] + 0.2)], [dz, (Bd[3] - 0.2) - z0]]) {
      if (Math.abs(p) < 1e-9) { if (q < 0) return false; continue; }
      const r = q / p; if (p < 0) { if (r > t1) return false; if (r > t0) t0 = r; } else { if (r < t0) return false; if (r < t1) t1 = r; }
    }
    return t0 < t1;
  };
  if (!crosses(lx, lz, to[0], to[1])) return to;
  /* the corners in order round it: the shorter way to the corner that sees the goal */
  const C = L.ring, n = C.length, sees = C.map(q => !crosses(q[0], q[1], to[0], to[1]));
  let best = null, bd = 1e9;
  for (let i = 0; i < n; i++) {
    if (crosses(lx, lz, C[i][0], C[i][1])) continue;
    for (const dir of [1, -1]) { let d = hyp(C[i][0] - lx, C[i][1] - lz), j = i, k = 0; while (!sees[j] && k < n) { const j2 = (j + dir + n) % n; d += hyp(C[j2][0] - C[j][0], C[j2][1] - C[j][1]); j = j2; k++; } d += hyp(to[0] - C[j][0], to[1] - C[j][1]); if (d < bd) { bd = d; best = C[i]; } }
  }
  return best || to;
}
const LPT88 = { x: 0, z: 0 };
function lairPt88(L, lx, lz) { LPT88.x = L.o.x + lx * L.c + lz * L.s; LPT88.z = L.o.z - lx * L.s + lz * L.c; return LPT88; }
/* the next point toward the cavern */
function lairNext88(L, m, out) {
  const w = lairWhere88(L, m), N = L.nodes, l = lairLoc88(L, m.pos.x, m.pos.z), x = l[0], z = l[1], at = n => lairPt88(L, N[n].lx, N[n].lz);
  if (w === 'roof') return lairPt88(L, x < 0 ? -10 : 10, z);                  /* on the roof: off the side */
  if (!out) {
    if (w === 'cave') return null;
    if (w === 'low') return x < -3.7 ? at('N8') : at('N7');
    if (w === 'turn') return z > -2.3 ? at('N7') : at('N6');
    if (w === 'high') return at('N5');
    if (w === 'cleft') return z > N.N4.lz - 0.6 ? at('N5') : at('N4');   /* (up the cleft to its inner point, then on down the upper passage — v2.22: once level with it; a 0.6 m ring round it was left by the first step on, and it turned back) */
    if (w === 'ledge') return z < -6.9 && x > -3.9 ? at('N3') : lairPt88(L, -4.5, -5.0);
    if (w === 'steps') return at('N3');
    const E = N.E, g = lairRound88(L, x, z, [E.lx, E.lz]);
    if (g[0] === E.lx && g[1] === E.lz && hyp(x - E.lx, z - E.lz) < 1.2) return at('R1');
    return lairPt88(L, g[0], g[1]);
  }
  if (w === 'cave') return x > 1.2 && z > 3.2 ? at('AF') : z > 3.0 ? lairPt88(L, -3.4, 2.4) : Math.abs(x + 4.5) < 0.6 ? at('N7') : lairPt88(L, -4.5, Math.max(0.8, Math.min(z, 3)));
  if (w === 'low') return x > 3.0 ? at('N6') : lairPt88(L, 4.5, -1.7);
  if (w === 'turn') return z > -3.9 ? at('N5') : lairPt88(L, -4.5, -4.5);
  if (w === 'high') return lairPt88(L, -4.5, -4.5);
  if (w === 'cleft') return at('N3');
  if (w === 'ledge') return z < -6.9 ? lairPt88(L, 8.2, -7.6) : at('N3');
  if (w === 'steps') return lairPt88(L, 8.2, -7.6);
  return null;
}
function lairOf88(m) { for (const L of LAIR88.list) { const dx = m.pos.x - L.cx, dz = m.pos.z - L.cz; if (dx * dx + dz * dz < 900) return L; } return null; }
/* bots after a chest in a lair: the way in (inside the cavern: straight to it) */
function caveWay48(b, L) {
  if (!L || !L.nodes) return null;
  const dx = b.pos.x - L.cx, dz = b.pos.z - L.cz; if (dx * dx + dz * dz > 34 * 34) return null;
  return lairNext88(L, b, false);
}
/* loot LYING in a lair — gear or a scroll spilled from its chests */
const LAIRIN88 = { cave: 1, low: 1, turn: 1, high: 1, cleft: 1, ledge: 1, steps: 1 };
function lootLair88(q) {
  if (q.cave48) return q.cave48;
  if (!LAIR88.list.length || q.x === undefined) return null;
  const P = { pos: { x: q.x, y: q.y === undefined ? terrainH(q.x, q.z) : q.y, z: q.z } }, L = lairOf88(P);
  return L && LAIRIN88[lairWhere88(L, P)] ? L : null;
}
/* every bot (steerAround): after a lair's chest — the way in; in a lair for anything else (not a fight) — the way out (true: steered, nothing more to do) */
function lairSteer88(b, D) {
  const ai = b.ai, st = ai && ai.state, q = ai && ai.loot && ai.loot.alive ? ai.loot : null;
  /* (v88 main: a bot that wants something lying in a lair keeps on in while it only roams — its brain flips…) */
  const Lt = q && (st === 'loot' || (st === 'roam' && (q.kind === 'chest' || canTake(b, q)))) ? lootLair88(q) : null;
  let w = null;
  if (Lt && Lt.nodes) w = caveWay48(b, Lt);
  else if (LAIR88.list.length && !(ai && ai.state === 'fight')) { const L = lairOf88(b); if (L && lairWhere88(L, b) !== 'out') w = lairNext88(L, b, true); }
  if (w) { const ex = w.x - b.pos.x, ez = w.z - b.pos.z, d = hyp(ex, ez) || 1; D.x = ex / d; D.z = ez / d; return !Lt || lairWhere88(Lt, b) !== 'out'; }
  if (Lt && lairWhere88(Lt, b) !== 'out') { const ex = q.x - b.pos.x, ez = q.z - b.pos.z, d = hyp(ex, ez) || 1; D.x = ex / d; D.z = ez / d; }   /* (the old caveWay48 is replaced: a cave chest no longer goes through it) */
  return false;
}

/* ---------- light and glow: the crystals, the portal, the glow-worms (lightsM15, fxFires16) ---------- */
function lairLights88(add) { for (const L of LAIR88.list) { const dx = L.cx - cam.x, dz = L.cz - cam.z; if (dx * dx + dz * dz > 3600) continue; for (const l of L.lights) add(l.x, l.y, l.z, l.r, l.col, l.i * (0.9 + 0.1 * Math.sin(G.time * (l.f || 1.5) + l.x))); } }
function lairFx88() {
  const t = G.time;
  for (const L of LAIR88.list) {
    const dx = L.cx - cam.x, dz = L.cz - cam.z, d2 = dx * dx + dz * dz; if (d2 > 140 * 140) continue;
    LAIR88.drawn++; const n0 = fxAn + fxBn;
    for (const g of L.glows) sprite(g.x, g.y, g.z, g.s * (0.92 + 0.08 * Math.sin(t * 1.7 + g.x * 3)), 0.62, 0.3, 1, 0.42);
    if (d2 < 60 * 60) {
      const P = L.portal, w = P.w, h = P.h;
      /* the dark heart of the oval, the swirl round its rim (two arms turning), sparks drawn in, a soft glow */
      for (let i = -3; i <= 3; i++) { const k = i / 3.4, ww = w * Math.sqrt(1 - k * k); sprite0(P.x + P.nx * 0.02, P.y + k * h, P.z + P.nz * 0.02, ww * 0.95, 0.07, 0.01, 0.12, 0.92, true); }
      for (let k = 0; k < 30; k++) {
        const u = k / 30, ang = u * TAU + t * 1.6, rim = 0.92 + 0.08 * Math.sin(t * 4 + k * 2.1), ex = Math.cos(ang) * w * rim, ey = Math.sin(ang) * h * rim;
        sprite(P.x + P.ux * ex, P.y + ey, P.z + P.uz * ex, 0.26 + 0.08 * Math.sin(t * 5 + k), 0.75, 0.38, 1, 0.95);
      }
      for (let arm = 0; arm < 2; arm++) for (let k = 0; k < 9; k++) {
        const u = k / 9, ang = arm * Math.PI + t * 2.4 + u * 4.2, r = 0.88 - u * 0.75, ex = Math.cos(ang) * w * r, ey = Math.sin(ang) * h * r;
        sprite(P.x + P.ux * ex + P.nx * 0.05, P.y + ey, P.z + P.uz * ex + P.nz * 0.05, 0.2 * (1 - u * 0.5), 0.9, 0.55, 1, 0.75 * (1 - u * 0.4));
      }
      sprite(P.x + P.nx * 0.1, P.y, P.z + P.nz * 0.1, 2.0, 0.5, 0.2, 0.95, 0.5);
      if (FXR18() < 0.35) { const ang = FXR18() * TAU, ex = Math.cos(ang) * w * 1.6, ey = Math.sin(ang) * h * 1.3; part(P.x + P.ux * ex + P.nx * 0.3, P.y + ey, P.z + P.uz * ex + P.nz * 0.3, -P.ux * ex * 0.9, -ey * 0.9, -P.uz * ex * 0.9, 0.9, 0.09, 0.02, 0.8, 0.5, 1, 0.9, 0, 0.5); }
      for (const g of L.worms) sprite(g.x, g.y, g.z, 0.16 + 0.05 * Math.sin(t * 2.2 + g.x * 7 + g.z * 3), 0.45, 0.95, 0.85, 0.55);
    }
    LAIR88.sprites += (fxAn + fxBn - n0) / 60;
  }
}
//# sourceURL=game/5-world/1870_v88_lair.js
