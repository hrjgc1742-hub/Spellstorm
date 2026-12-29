/* ===== 1570_v85_4_components.js · 5 World ===== */ 'use strict';
/* ===== Blueprints (2 of 6): components ===== */
const COMP854 = {};
function comp854(id, slots, build) { COMP854[id] = { id, slots, build }; }
/* run a part: its triangles' range in the structure's mesh, kept on the structure (S.parts) */
function part854(H, id, ...args) {
  const C = COMP854[id]; if (!C) { H.S.missing.push(id); return null; }
  const b = H.U.b, n0 = b.n, c0 = WORLD.cols.length, r = C.build(H, ...args);
  H.S.parts.push({ id, start: n0, count: b.n - n0, c0, c1: WORLD.cols.length }); return r;   /* (and its colliders: c0 to c1 in WORLD.cols, while it is built) */
}
/* in a renovation nothing outside the mesh is made again */
function outside854(H, fn) { if (!H.renov) return fn(); }

/* ---------- house parts (house72's, v72-v76.2) ---------- */
comp854('Foundation_Stone_A', ['stone'], H => {   /* the plinth: deep enough to meet the lowest ground under the house (H.foot.depth) */
  const { o, X, Z, t, FL, PL, dl, dr } = H, st = slot854('stone', ASHLAR74), pc = scl(st, 0.86);
  lbox(o, -X - t / 2, X + t / 2, -H.foot.depth, FL, -Z - t / 2, Z + t / 2, scl(st, 0.8), { vary: 0.04 });
  lbox(o, -X - t / 2 - 0.07, dl, -0.3, PL, Z + t / 2 - 0.05, Z + t / 2 + 0.07, pc, { vary: 0.04 }, false); lbox(o, dr, X + t / 2 + 0.07, -0.3, PL, Z + t / 2 - 0.05, Z + t / 2 + 0.07, pc, { vary: 0.04 }, false);
  lbox(o, -X - t / 2 - 0.07, X + t / 2 + 0.07, -0.3, PL, -Z - t / 2 - 0.07, -Z - t / 2 + 0.05, pc, { vary: 0.04 }, false);
  for (const sx of [-1, 1]) lbox(o, sx * (X + t / 2) - 0.07, sx * (X + t / 2) + 0.07, -0.3, PL, -Z - t / 2, Z + t / 2, pc, { vary: 0.04 }, false);
});
comp854('Floor_Wood_A', ['floor'], H => { const { o, X, Z, t } = H; lbox(o, -X + t / 2, X - t / 2, 0.05, 0.14, -Z + t / 2, Z - t / 2, slot854('floor', WOOD72), { vary: 0.05 }, false); });
comp854('Wall_Timber_A', ['timber', 'infill', 'shutter'], H => {   /* the ground storey: four braced timber-framed walls with the door and windows cut in, shutters */
  const { o, X, Z, t, PL, H1, frontOps, sideOps, R } = H, wood = matCol854(H.M.timber), infill = matCol854(H.M.infill), shut = matCol854(H.M.shutter);
  const fo1 = { sp: 1.25, rail: true, brace: true };
  const Wf = fwall74(o, -X - t / 2, Z, X + t / 2, Z, 0, PL, H1, t, frontOps, infill, wood, fo1, 0.06, R);
  const backOps = win72(H.w + t, H.w > 8.5 ? 2 : 1, 0.95, 1.2), Wb = fwall74(o, X + t / 2, -Z, -X - t / 2, -Z, 0, PL, H1, t, backOps, infill, wood, fo1, 0.06, R);
  const sOps = sideOps(1, 0.95, 1.2), rOps = sideOps(1, 0.95, 1.2).map(q => Object.assign(q, { at: 2 * Z - t - q.at }));
  const Wl = fwall74(o, -X, -Z + t / 2, -X, Z - t / 2, 0, PL, H1, t, sOps, infill, wood, fo1, t + 0.06, R), Wr = fwall74(o, X, Z - t / 2, X, -Z + t / 2, 0, PL, H1, t, rOps, infill, wood, fo1, t + 0.06, R);
  for (const [W, ops] of [[Wf, frontOps], [Wb, backOps], [Wl, sOps], [Wr, rOps]]) shutters74(o, W, ops.map(q => Object.assign({}, q, { at: q.at + W.ext })), 0, shut);
});
comp854('Door_Oak_A', ['door'], H => {   /* the door standing open against the inside of the front wall */
  const { o, Z, t, FL, dl, door } = H;
  lbox(o, dl + 0.02, dl + 0.08, FL, FL + door.h - 0.08, Z - t / 2 - door.w + 0.06, Z - t / 2, scl(slot854('door', WOOD72D), 1.1), { vary: 0.06 });
  for (const yy of [0.55, 1.75]) lbox(o, dl + 0.08, dl + 0.1, FL + yy, FL + yy + 0.08, Z - t / 2 - door.w + 0.12, Z - t / 2 - 0.05, [0.2, 0.2, 0.22], {}, false);
});
/* steps from a door down to the ground */
comp854('Steps_Stone_A', ['stone'], (H, sk) => {
  const { o } = H, st = scl(slot854('stone', ASHLAR74), 0.82), S = sk.steps;
  if (!S || S.n === 0) { if (sk.single) lbox(o, sk.x - 0.8, sk.x + 0.8, sk.floor - 0.52, sk.floor * 0.5, Math.min(sk.z, sk.z + sk.dir * 0.55), Math.max(sk.z, sk.z + sk.dir * 0.55), st, {}); }
  else if (sk.dir > 0) flight72(o, sk.x, sk.z + S.n * S.run, sk.z, sk.w, sk.floor - S.drop - 0.2, sk.floor, st);
  else flight72(o, sk.x, sk.z - S.n * S.run, sk.z, sk.w, sk.floor - S.drop - 0.2, sk.floor, st);
});
comp854('Joists_A', ['timber'], (H, y, zTo) => { const { o, X, Z, t } = H; joists74(o, -X + t / 2, X - t / 2, -Z + t / 2, zTo === undefined ? Z - t / 2 : zTo, y, matCol854(H.M.timber)); });
comp854('Storey_Jettied_A', ['timber', 'infill', 'shutter', 'floor'], H => {   /* the upper floor: it juts over the front, close studding, the stair */
  const { o, X, Z, t, H1, H2, J, hTot, R } = H, wood = matCol854(H.M.timber), infill = matCol854(H.M.infill), shut = matCol854(H.M.shutter), fl = slot854('floor', WOOD72);
  const fo2 = { sp: 0.55, close: true }, up = n => win72(H.w + t, n, 0.8, 1.1);
  const upF = up(H.w > 8.5 ? 2 : 1), Wuf = fwall74(o, -X - t / 2, Z + J, X + t / 2, Z + J, H1, H1, H2, t, upF, infill, wood, fo2, 0.06, R);
  const upB = up(H.w > 8.5 ? 2 : 1), Wub = fwall74(o, X + t / 2, -Z, -X - t / 2, -Z, H1, H1, H2, t, upB, infill, wood, fo2, 0.06, R);
  const upS = [{ at: (2 * Z + J - t) * 0.6, w: 0.9, y: 0.8, h: 1.0 }];
  fwall74(o, -X, -Z + t / 2, -X, Z + J - t / 2, H1, H1, H2, t, upS, infill, wood, fo2, t + 0.06, R); fwall74(o, X, Z + J - t / 2, X, -Z + t / 2, H1, H1, H2, t, upS.map(q => Object.assign({}, q, { at: 2 * Z + J - t - q.at })), infill, wood, fo2, t + 0.06, R);
  for (const [W, ops] of [[Wuf, upF], [Wub, upB]]) shutters74(o, W, ops.map(q => Object.assign({}, q, { at: q.at + W.ext })), H1, shut);
  for (let xx = -X + 0.2; xx <= X - 0.1; xx += 0.6) lbox(o, xx - 0.07, xx + 0.07, H1 - 0.24, H1 - 0.08, Z + t / 2, Z + J + 0.08, wood, {}, false);
  lbox(o, -X - t / 2 - 0.05, X + t / 2 + 0.05, H1 - 0.3, H1, Z + J - t / 2, Z + J + t / 2 + 0.08, wood, {}, false);   /* the bressumer */
  const sw = 1.0, sz0 = -Z + t / 2, sz1 = sz0 + sw;
  lbox(o, -X + t / 2, X - t / 2, H1 - 0.25, H1, sz1, Z + J - t / 2, fl, { vary: 0.04 });
  lbox(o, X - t / 2 - 1.4, X - t / 2, H1 - 0.25, H1, sz0, sz1, fl, { vary: 0.04 });
  const st = flightX72(o, sz0 + sw / 2, -X + t / 2 + 0.4, X - t / 2 - 1.4, sw, 0.1, H1, WOOD72D, true);
  /* the rail along the stairwell */
  lbox(o, -X + t / 2, X - t / 2 - 1.4 - st.run, H1, H1 + 0.9, sz1, sz1 + 0.08, WOOD72D, {}, { walk: false });
  bed72(o, -X + 1.6, Z + J - 1.7, H1, false, R); if (R() < 0.6) shelf72(o, X - t / 2 - 0.3, -1.2, H1, 1.6, false);   /* (the joists over it: Joists_A, with the roof) */
  outside854(H, () => WORLD.towerLoot.push(lpt(o, 0.5, H1 + 0.1, Z - 1.2)));
});
comp854('Ceiling_A', [], H => { const { o, X, Z, t, J, hTot } = H; lbox(o, -X + t / 2, X - t / 2, hTot - 0.2, hTot, -Z + t / 2, Z + J - t / 2, WOOD72D, { vary: 0.04 }); });
/* roofs: one geometry per TYPE */
for (const [id, mat] of [['Roof_Thatch_A', 'thatch'], ['Roof_Tile_A', 'tile'], ['Roof_Slate_A', 'slate']])
  comp854(id, ['roof', 'timber', 'infill'], H => { const { o, X, Z, t, J, hTot, R, alongX } = H; return roof74(o, -X - t / 2, X + t / 2, -Z - t / 2, Z + J + t / 2, hTot, PITCH74, mat, matCol854(H.M.timber), matCol854(H.M.infill), t, R, alongX); });
comp854('Chimney_Stone_A', ['stone'], (H, top) => chimney74(H.o, H.chX, H.chX + 0.8, H.chZ - 0.7, H.chZ + 0.7, top, H.R));
comp854('Furnish_House_A', [], H => {   /* a hearth at the chimney, a table, a bed (one floor) or none, a crate */
  const { o, X, Z, t, FL, R, two, chZ } = H;
  const it = f => { const n0 = H.U.b.n, c0 = WORLD.cols.length; f(); outside854(H, () => furn76(H, n0, c0)); };   /* (a table, a bed: each its own piece) */
  hearth72(o, X - t / 2 - 0.35, chZ, FL, false);
  it(() => table72(o, -X + H.w * 0.3, Z - H.d * 0.42, FL, 1.4, 0.9, 2));
  if (!two) it(() => bed72(o, -X + 1.2, -Z + 1.6, FL, false, R));
  if (R() < 0.5) { const p = wp15(o, -X + 1.0, Z - 1.0), barrel = R() < 0.4; outside854(H, () => crate15(p[0], p[1], 0.8, R, barrel, o.y + FL)); }
});

/* ---------- watchtower parts (buildWatchtower's, v39-v74) ---------- */
comp854('Foundation_Tower_A', ['towerBase', 'floor'], H => {
  const { o, HW, IN } = H;
  lbox(o, -HW - 0.25, HW + 0.25, -H.foot.depth, 0.1, -HW - 0.25, HW + 0.25, slot854('towerBase', STONE_D), { vary: 0.03 });   /* (solid: on a slope it stands out of the ground, and its top is the doorway's floor) */
  lbox(o, -IN, IN, -0.4, 0.15, -IN, IN, scl(slot854('floor', PAL.wood), 0.78), { vary: 0.07 });
});
comp854('Wall_Tower_A', ['tower'], (H, k) => {   /* storey k's four walls: the door (ground floor), a window in each wall above, the lantern */
  const { o, HW, IN, F } = H, st = slot854('tower', STONE_T), V = { vary: 0.05 }, b0 = F[k], b1 = F[k + 1], dS = H.doorSide;
  const wall = (x0, x1, z0, z1, alongX, door) => {
    if (k === 0) {
      if (door) { if (alongX) { const dT = Math.min(3.0, b1 - b0 - 0.3); lbox(o, x0, -1.0, b0 - 0.4, b1, z0, z1, st, V); lbox(o, 1.0, x1, b0 - 0.4, b1, z0, z1, st, V); lbox(o, -1.0, 1.0, b0 + dT, b1, z0, z1, st, V); } }   /* (the door 3 m high, or 0.3 m under a low ring tower's first floor: its lintel was upside down under one 2.9 m up) */
      else lbox(o, x0, x1, b0 - 0.4, b1, z0, z1, st, V);
      return;
    }
    const s0 = b0 + 1.0, s1 = b0 + 2.4;
    lbox(o, x0, x1, b0, s0, z0, z1, st, V); lbox(o, x0, x1, s1, b1, z0, z1, st, V);
    if (alongX) { lbox(o, x0, -0.7, s0, s1, z0, z1, st, V); lbox(o, 0.7, x1, s0, s1, z0, z1, st, V); }
    else { lbox(o, x0, x1, s0, s1, z0, -0.7, st, V); lbox(o, x0, x1, s0, s1, 0.7, z1, st, V); }
  };
  /* a storey whose top is the wall-walk floor */
  const sideWall = (x0, x1, walk) => {
    if (walk && k + 1 === H.walkFloor) {   /* (the storey under the wall-walk floor: whole — the wall's end is against it outside) */
      lbox(o, x0, x1, b0 + (k === 0 ? -0.4 : 0), b1, -IN, IN, st, V); return;
    }
    if (walk && k === H.walkFloor) {   /* the doorway from this floor out onto the wall-walk, 2.4 m high */
      const [za, zb] = H.walkDoors, top = b0 + 2.4;
      lbox(o, x0, x1, b0, b1, -IN, za, st, V); lbox(o, x0, x1, b0, b1, zb, IN, st, V); lbox(o, x0, x1, top, b1, za, zb, st, V); return;
    }
    wall(x0, x1, -IN, IN, false, false);
  };
  wall(-HW, HW, IN, HW, true, dS === 'n'); wall(-HW, HW, -HW, -IN, true, dS !== 'n');
  sideWall(IN, HW, H.walkDoors && H.walkE); sideWall(-HW, -IN, H.walkDoors && H.walkW);
  lbox(o, -2.3, -1.9, b0 + 2.0, b0 + 2.45, IN - 0.08, IN, [1, 0.72, 0.35], { e: 0.95 }, false);
});
/* the flights and the openings they come up through, from one plan — both parts read it. */
const RUN874 = 0.34;
function flights874(H) {
  if (H.flights874) return H.flights874;
  const { IN, F } = H, L = [], add = (side, dir, base, top, z0, run, n) => L.push({ side, dir, base, top, z0, run, n, rise: (top - base) / n });
  if (H.walkDoors) {
    /* a ring tower: its floors are half the wall-walk's height apart */
    for (const [side, base, top] of [[1, 0.15, F[1]], [-1, F[1], F[2]]]) {
      const n = Math.max(10, Math.ceil((top - base) / 0.48)), run = Math.max(3.8 / n, RUN874);
      add(side, 1, base, top, run > 3.8 / n ? IN - n * run : -0.3, run, n);
    }
    add(1, 1, F[2], F[3], -0.5, 0.4, 10);   /* (the last flight starts north of the east doorway, so the way out onto the wall-walk is clear) */
  } else { add(1, 1, 0.15, F[1], -2.5, 0.6, 10); add(-1, -1, F[1], F[2], 2.5, 0.6, 10); add(1, 1, F[2], F[3], -2.5, 0.6, 10); }
  for (const f of L) {
    let k = 0; while (k < f.n - 1 && f.base + f.rise * (k + 1) + 1.9 <= f.top - 0.35) k++;   /* (the first step whose mage reaches the slab's underside) */
    const head = f.z0 + f.dir * (k * f.run - 0.54);
    f.edge = f.dir > 0 ? Math.min(Math.max(f.z0, -0.7), head) : Math.max(Math.min(f.z0, 0.7), head);
  }
  return (H.flights874 = L);
}
comp854('Slabs_Tower_A', ['floor'], H => {   /* the floors, each with the opening its flight comes up through (flights874) */
  const { o, IN, F } = H, wd = slot854('floor', PAL.wood), V = { vary: 0.05 }, slab = (yt, x0, x1, z0, z1) => lbox(o, x0, x1, yt - 0.35, yt, z0, z1, wd, V), fl = flights874(H);
  for (let k = 1; k <= 3; k++) {   /* the floor whole but its flight's strip, then the strip's part beyond the opening */
    const f = fl[k - 1];
    if (f.side > 0) slab(F[k], -IN, 2.2, -IN, IN); else slab(F[k], -2.2, IN, -IN, IN);
    if (f.dir > 0) slab(F[k], f.side > 0 ? 2.2 : -IN, f.side > 0 ? IN : -2.2, -IN, f.edge); else slab(F[k], f.side > 0 ? 2.2 : -IN, f.side > 0 ? IN : -2.2, f.edge, IN);
  }
});
comp854('Stairs_Tower_A', ['floor'], H => {   /* three straight flights, east, west, east (flights874: where each starts, how deep its steps) */
  const { o, IN } = H, wd2 = scl(slot854('floor', PAL.wood), 0.78);
  for (const f of flights874(H)) for (let i = 0; i < f.n; i++) {
    const t = f.base + f.rise * (i + 1), za = i === 0 && (f.edge - f.z0) * f.dir < 0 ? f.edge : f.z0 + f.dir * f.run * i, zb = f.z0 + f.dir * f.run * (i + 1);
    lbox(o, f.side > 0 ? 2.2 : -IN, f.side > 0 ? IN : -2.2, f.base, t, Math.min(za, zb), Math.max(za, zb), wd2, { vary: 0.07 });
  }
});
comp854('Parapet_Tower_A', ['tower'], H => {   /* the walkable roof's parapet and merlons */
  const { o, HW, F } = H, st = slot854('tower', STONE_T), V = { vary: 0.05 }, P0 = F[3], P1 = F[3] + 1.1, NW = { walk: false };
  lbox(o, -HW, HW, P0, P1, HW - 0.5, HW, st, V, NW); lbox(o, -HW, HW, P0, P1, -HW, -HW + 0.5, st, V, NW);
  lbox(o, HW - 0.5, HW, P0, P1, -HW + 0.5, HW - 0.5, st, V, NW); lbox(o, -HW, -HW + 0.5, P0, P1, -HW + 0.5, HW - 0.5, st, V, NW);
  for (let i = -4; i <= 4; i += 2) { lbox(o, i - 0.35, i + 0.35, P1, P1 + 0.55, HW - 0.5, HW, st, V, false); lbox(o, i - 0.35, i + 0.35, P1, P1 + 0.55, -HW, -HW + 0.5, st, V, false); lbox(o, HW - 0.5, HW, P1, P1 + 0.55, i - 0.35, i + 0.35, st, V, false); lbox(o, -HW, -HW + 0.5, P1, P1 + 0.55, i - 0.35, i + 0.35, st, V, false); }
  /* v2.20: the tower dressed — quoins up its corners, a string course at each floor, corbels under the parapet (none across a doorway onto the wall-walk) */
  const d2 = scl(st, 0.86), q = 0.12, lo = -0.4;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) { lbox(o, sx > 0 ? HW - 0.7 : -HW - q, sx > 0 ? HW + q : -HW + 0.7, lo, P0, sz > 0 ? HW : -HW - q, sz > 0 ? HW + q : -HW, scl(st, 1.08), {}, false); lbox(o, sx > 0 ? HW : -HW - q, sx > 0 ? HW + q : -HW, lo, P0, sz > 0 ? HW - 0.7 : -HW - q, sz > 0 ? HW + q : -HW + 0.7, scl(st, 1.08), {}, false); }
  for (const k of [1, 2]) { const y = F[k]; lbox(o, -HW, HW, y - 0.12, y + 0.12, HW, HW + 0.14, d2, {}, false); lbox(o, -HW, HW, y - 0.12, y + 0.12, -HW - 0.14, -HW, d2, {}, false);
    for (const sx of [-1, 1]) if (!(H.walkDoors && k === H.walkFloor && (sx > 0 ? H.walkE : H.walkW))) lbox(o, sx > 0 ? HW : -HW - 0.14, sx > 0 ? HW + 0.14 : -HW, y - 0.12, y + 0.12, -HW, HW, d2, {}, false); }
  for (const i of [-3, 0, 3]) { lbox(o, i - 0.2, i + 0.2, P0 - 0.5, P0, HW, HW + 0.3, d2, {}, false); lbox(o, i - 0.2, i + 0.2, P0 - 0.5, P0, -HW - 0.3, -HW, d2, {}, false); lbox(o, HW, HW + 0.3, P0 - 0.5, P0, i - 0.2, i + 0.2, d2, {}, false); lbox(o, -HW - 0.3, -HW, P0 - 0.5, P0, i - 0.2, i + 0.2, d2, {}, false); }
});
comp854('Flag_Brazier_A', [], H => {   /* the flagpole and its cloth flag, the brazier */
  const { o, F } = H, P0 = F[3];
  lbox(o, -3.9, -3.7, P0, P0 + 4.2, 3.7, 3.9, PAL.wood, {}, false); outside854(H, () => { const a0 = lpt(o, -3.8, P0, 3.8); addFlag69(a0.x, a0.y, a0.z, 4.0, 1.55, 1.1, [0.62, 0.2, 0.85], 0.25, false); });
  lbox(o, -3.3, -2.7, P0, P0 + 0.6, -3.3, -2.7, [0.3, 0.27, 0.3]); lbox(o, -3.25, -2.75, P0 + 0.6, P0 + 0.75, -3.25, -2.75, [1, 0.6, 0.2], { e: 1 }, false);
});

/* ---------- a ring wall's segment (the town and Royal City walls: breakable stone pieces in the ground chunks) ---------- */
comp854('Wall_Ring_A', ['tower'], (H, seg) => piece15(seg.x, seg.y0, seg.z, seg.len, seg.h, seg.d, seg.a, slot854('tower', STONE_T), 'stone', seg.hp, { merlons: true }));
//# sourceURL=game/5-world/1570_v85_4_components.js
