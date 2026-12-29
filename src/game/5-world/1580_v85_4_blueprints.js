/* ===== 1580_v85_4_blueprints.js · 5 World ===== */ 'use strict';
/* ===== Blueprints (3 of 6): the registry ===== */
const BP854 = {};
function bp854(def) { BP854[def.id] = def; return def; }
const STRUCT854 = [];   /* this island's structures: { uid, bp, kind, o, seed, M, parts, sockets, foot, U, issues, missing, ... */

/* ---------- houses ---------- */
const HOUSE854 = {
  kind: 'house', foundation: { comp: 'Foundation_Stone_A', type: 'plinth', embed: 0.5, minDepth: 2.5, maxDrop: 3.2 }, slots: ['stone', 'timber', 'infill', 'shutter', 'roof', 'floor', 'door'],
  nav: { doors: 1, rooms: 'ground floor; upper floor by the stair (two storeys)' },
  /* the dimensions and variants */
  layout(S) {
    const R = S.R, T = theme854(), w = Math.max(6.5, S.w), d = Math.max(6, S.d), two = S.bp === 'House_02';
    const t = 0.32, X = w / 2, Z = d / 2, H1 = two ? 3.1 : 3.3, H2 = 2.8, J = two ? 0.5 : 0, hTot = two ? H1 + H2 : H1, FL = 0.12, PL = 0.5;
    const M = { stone: pick854(T, 'stone', R, S.force), timber: pick854(T, 'timber', R, S.force), infill: pick854(T, 'infill', R, S.force), shutter: pick854(T, 'shutter', R, S.force), floor: pick854(T, 'floor', R, S.force), door: pick854(T, 'door', R, S.force) };
    let roofT = !two && R() < T.thatch ? 'thatch' : R() < T.tile ? 'tile' : 'slate'; if (S.force && S.force.roofType) roofT = S.force.roofType;
    M.roof = pick854(T, roofT === 'thatch' ? 'roofThatch' : roofT === 'tile' ? 'roofTile' : 'roofSlate', R, S.force);
    const alongX = w > d + 1.2 && R() < 0.7, doorAt = X + t / 2 + (R() - 0.5) * (w - 3.6) * 0.5, door = { at: doorAt, w: 1.15, y: 0, h: 2.25 };
    const chZ = alongX ? J / 2 : -Z * 0.3, chX = X + t / 2;
    const sideOps = (n, sill, h) => { const out = []; for (let i = 0; i < n; i++) { const at = (2 * Z - t) * (i + 0.5) / n; if (Math.abs(-Z + t / 2 + at - chZ) > 1.2) out.push({ at, w: 1.0, y: sill, h }); } return out; };
    const frontOps = [door].concat(win72(w + t, w > 8.5 ? 2 : 1, 0.95, 1.2).filter(q => Math.abs(q.at - doorAt) > 1.6));
    const dl = -X - t / 2 + doorAt - door.w / 2, dr = dl + door.w;
    return { w, d, two, t, X, Z, H1, H2, J, hTot, FL, PL, M, roofT, alongX, door, doorAt, chZ, chX, sideOps, frontOps, dl, dr };
  },
  footprint: H => [-H.X - H.t / 2 - 0.1, H.X + H.t / 2 + 0.1, -H.Z - H.t / 2 - 0.1, H.Z + H.J + H.t / 2 + 0.1],
  rooms: H => [[-H.X + H.t / 2, H.X - H.t / 2, -H.Z + H.t / 2, H.Z - H.t / 2]],
  sockets: H => [{ id: 'door', kind: 'door', x: (H.dl + H.dr) / 2, z: H.Z + H.t / 2, dir: 1, w: 1.5, floor: H.FL, clear: [1.8, 2.8], single: true }],
  solids: H => [{ b: [-H.X - H.t / 2 - 0.1, H.X + H.t / 2 + 0.1, -0.5, H.hTot, -H.Z - H.t / 2 - 0.1, H.Z + H.J + H.t / 2 + 0.1] }],
  roomSolids: H => [{ b: [-H.X + H.t / 2, H.X - H.t / 2, 0.1, H.two ? H.H1 + 0.5 : H.hTot - 0.2, -H.Z + H.t / 2, H.Z - H.t / 2] }].concat(H.two ? [{ b: [-H.X + H.t / 2, H.X - H.t / 2, H.H1 - 0.3, H.hTot - 0.2, -H.Z + H.t / 2, H.Z + H.J - H.t / 2] }] : []),
  /* the parts, in the order house72 built them (the dice come out the same way) */
  build(H) {
    const p0 = PIECES15.length;   /* (v2.18: its walls, and its ceiling and roof as one piece that burns and falls: roof76, 1040) */
    part854(H, 'Foundation_Stone_A'); part854(H, 'Floor_Wood_A'); part854(H, 'Wall_Timber_A'); part854(H, 'Door_Oak_A'); outside854(H, () => door76(H, p0));
    part854(H, 'Steps_Stone_A', H.sk[0]);
    part854(H, 'Joists_A', H.two ? H.H1 - 0.25 : H.hTot - 0.2);
    if (H.two) { part854(H, 'Storey_Jettied_A'); part854(H, 'Joists_A', H.hTot - 0.2, H.Z + H.J - H.t / 2); }   /* (v2.19: the top joists go with the roof, the ones under the upper floor with it: 1040) */
    const c0 = WORLD.cols.length; part854(H, 'Ceiling_A');
    const RF = part854(H, H.roofT === 'thatch' ? 'Roof_Thatch_A' : H.roofT === 'tile' ? 'Roof_Tile_A' : 'Roof_Slate_A');
    outside854(H, () => { roof76(H, RF, p0, c0); if (H.two) floor76(H); });
    const CH = part854(H, 'Chimney_Stone_A', RF.top + (H.alongX ? 0.9 : 0.4));
    outside854(H, () => growBld74(H.U, RF, CH));
    part854(H, 'Furnish_House_A');
    outside854(H, () => { shadowDecal(H.o.x, H.o.z, Math.max(H.w, H.d) * 0.7, 0.18); GEO72.houses++; GEO72.list.push({ k: H.two ? 'house2' : 'house', x: H.o.x, y: H.o.y, z: H.o.z, a: H.o.a, w: H.w, d: H.d, door: H.dl + H.door.w / 2, roof: H.roofT, ridge: H.alongX ? 'x' : 'z', J: H.J, uid: H.S.uid }); });
  }
};
bp854(Object.assign({ id: 'House_01', label: 'a one-storey timber-framed house' }, HOUSE854));
bp854(Object.assign({ id: 'House_02', label: 'a two-storey house, its upper floor jettied over the front' }, HOUSE854));

/* ---------- watchtowers ---------- */
const TOWER854 = {
  kind: 'wtower', foundation: { comp: 'Foundation_Tower_A', type: 'plinth', embed: 0.6, minDepth: 3, maxDrop: 5 }, slots: ['tower', 'towerBase', 'floor'],
  nav: { doors: 1, stairs: 'ground to roof (three flights)' },
  layout(S) {
    const R = S.R, T = theme854(), ring = S.bp === 'Watchtower_Ring_A', HW = 4.5, IN = 3.5;
    const M = { tower: pick854(T, 'tower', R, S.force), towerBase: pick854(T, 'towerBase', R, S.force), floor: pick854(T, 'floor', R, S.force) };
    /* a ring tower: its middle floor at the wall-walk (S.walk: the wall-walk's height over the floor), the roof 4.4 m above */
    const F = ring ? [0, S.walk / 2, S.walk, S.walk + 4.4] : [0, 4.4, 8.8, 13.2];
    const sides = ring ? (S.walkSides || { e: true, w: true }) : { e: false, w: false };
    return { HW, IN, F, M, ring, doorSide: ring ? 'n' : 's', walkFloor: ring ? 2 : 0, walkDoors: ring ? [-2.0, -0.75] : null, walkE: sides.e, walkW: sides.w };
  },
  footprint: H => [-H.HW - 0.3, H.HW + 0.3, -H.HW - 0.3, H.HW + 0.3],
  rooms: H => [[-H.IN, H.IN, -H.IN, H.IN]],
  sockets: H => {
    const L = [H.doorSide === 'n' ? { id: 'door', kind: 'door', x: 0, z: H.HW, dir: 1, w: 1.8, floor: 0.15, clear: [2.0, 2.6] } : { id: 'door', kind: 'door', x: 0, z: -H.HW, dir: -1, w: 1.8, floor: 0.15, clear: [2.0, 2.6] }];
    if (H.ring) for (const sd of [1, -1]) if (sd > 0 ? H.walkE : H.walkW) L.push({ id: sd > 0 ? 'wallE' : 'wallW', kind: 'wall', x: sd * H.HW, z: (H.walkDoors[0] + H.walkDoors[1]) / 2, y: H.F[2], dir: sd });
    return L;
  },
  solids: H => [{ b: [-H.HW - 0.3, H.HW + 0.3, -H.foot.depth, H.F[3] + 1.7, -H.HW - 0.3, H.HW + 0.3] }],
  roomSolids: H => [{ b: [-H.IN, H.IN, -0.45, H.F[3] - 0.35, -H.IN, H.IN] }],
  build(H) {
    part854(H, 'Foundation_Tower_A');
    for (let k = 0; k < 3; k++) part854(H, 'Wall_Tower_A', k);
    part854(H, 'Slabs_Tower_A'); part854(H, 'Stairs_Tower_A'); part854(H, 'Parapet_Tower_A'); part854(H, 'Flag_Brazier_A');
    if (H.sk[0].steps && H.sk[0].steps.n) part854(H, 'Steps_Stone_A', H.sk[0]);
    outside854(H, () => { const o = H.o, F = H.F; for (const [lx, ly, lz] of [[-1.2, F[1], -1.6], [1.0, F[2], 1.4], [-1.5, F[3], 1.2]]) WORLD.towerLoot.push(lpt(o, lx, ly, lz));
      WORLD.towers.push({ x: o.x, y: o.y, z: o.z, a: o.a }); shadowDecal(o.x, o.z, 8, 0.25); });
  }
};
bp854(Object.assign({ id: 'Watchtower_A', label: 'a watchtower: three floors and a walkable roof, its door on the south' }, TOWER854));
bp854(Object.assign({ id: 'Watchtower_Ring_A', label: 'a tower in a ring wall: its middle floor at the wall-walk, doorways onto it either side, its door inside the ring' }, TOWER854));

/* ---------- ring walls (the towns' and the Royal City's) ---------- */
bp854({ id: 'RingWall_A', kind: 'ringwall', label: 'a ring wall of breakable stone segments, battlemented, its wall-walk joined to the towers it meets',
  foundation: { type: 'footing', embed: 0.8 }, slots: ['tower'], nav: { walk: 'the wall-walk, from the steps by a gate and the towers' } });

/* ---------- registered whole: their own builders are one part ---------- */
const WHOLE854 = {
  Manor_01: { kind: 'mansion', label: 'a Tudor manor: stone below, timber above, three gables', parts: ['Manor_Body_A'], slots: ['stone', 'timber', 'infill', 'roof'], foundation: { type: 'plinth', embed: 0.5, maxDrop: 2.5 }, half: [11.5, 8, 11.5] },
  Castle_Wall_A: { kind: 'wall', label: "the castle's curtain wall (a wall-walk, battlements)", parts: ['Castle_Wall_Body_A'], foundation: { type: 'pad' } },
  Castle_Tower_A: { kind: 'tower', label: 'a castle tower (a spiral stair, doors onto the walls)', parts: ['Castle_Tower_Body_A'], foundation: { type: 'pad' } },
  Gatehouse_A: { kind: 'gate', label: "the castle's gatehouse", parts: ['Gatehouse_Body_A'], foundation: { type: 'pad' } },
  Keep_A: { kind: 'keep', label: "the castle's keep", parts: ['Keep_Body_A'], foundation: { type: 'pad' } },
  Bridge_A: { kind: 'bridge', label: 'a bridge of stone slabs over a river or a strait', parts: ['Bridge_Slabs_A'], foundation: { type: 'piers' } }
};
for (const [id, d] of Object.entries(WHOLE854)) { bp854(Object.assign({ id, whole: true }, d)); for (const p of d.parts) if (!COMP854[p]) comp854(p, d.slots || [], null); }
/* every landmark kind (the places' builders: buildPOI): [place kind, blueprint id, what it is] */
const LAND854 = [['spire', 'Landmark_Spire_A', 'the Crystal Spire'], ['ruins', 'Landmark_Ruins_A', 'ruins: a round floor, pillars, a fallen lintel'], ['henge', 'Landmark_Henge_A', 'a ring of standing stones'],
  ['ember', 'Landmark_Ember_A', 'Ember Hollow'], ['village', 'Landmark_Village_A', 'a village'], ['tower', 'Landmark_MageTower_A', "the Archmage's tower"], ['mesa', 'Landmark_Mesa_A', 'a mesa'],
  ['shrine', 'Landmark_Shrine_A', 'a shrine by a pond'], ['crater', 'Landmark_Crater_A', 'a fallen star in its crater'], ['fen', 'Landmark_Fen_A', 'boardwalks over a fen'], ['keep', 'Landmark_RuinedKeep_A', 'a ruined keep'],
  ['town', 'Landmark_Town_A', 'a walled town (its houses, towers and wall are their own)'], ['castle', 'Landmark_RoyalCity_A', 'the Royal City (its castle, houses, manors, towers and wall are their own)'], ['ruincity99', 'Landmark_RuinCity_A', 'Oldwall Ruins: a broken walled city'],
  ['camp16', 'Landmark_Camp_A', 'a camp of tents'], ['shrine16', 'Landmark_Wayshrine_A', 'a wayside shrine'], ['vault16', 'Landmark_Vault_A', 'a vault'], ['wreck16', 'Landmark_Wreck_A', 'a wreck on the shore'],
  ['market39', 'Landmark_Market_A', 'an open market'], ['cave47', 'Landmark_Cave_A', 'a cave mouth'], ['harbor', 'Landmark_Harbour_A', 'a harbour (piers over the water)'],
  ['lake', 'Landmark_Lake_A', 'a lake'], ['forest', 'Landmark_Forest_A', 'a forest'], ['peak', 'Landmark_Peak_A', 'a peak'], ['sky', 'Landmark_SkyIsles_A', 'the sky isles']];
for (const [k, id, label] of LAND854) { bp854({ id, kind: 'landmark', place: k, label, whole: true, parts: [id.replace('Landmark_', 'Place_')], foundation: { type: 'pad' } }); comp854(id.replace('Landmark_', 'Place_'), [], null); }
function landmarkBp854(kind) { const L = LAND854.find(q => q[0] === kind); return L ? L[1] : 'Landmark_' + kind; }   /* (an unknown kind: a missing blueprint, the validation says so) */
//# sourceURL=game/5-world/1580_v85_4_blueprints.js
