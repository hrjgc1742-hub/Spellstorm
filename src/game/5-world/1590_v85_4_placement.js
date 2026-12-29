/* ===== 1590_v85_4_placement.js · 5 World ===== */ 'use strict';
/* ===== Blueprints (4 of 6): placement on the ground ===== */
const PLACE854 = { zones: [], gen: false, rejected: [], missing: [], rings: [] };
let ASM854 = null, FOOT854 = 0;   /* (FOOT854: how deep a whole-built manor's plinth and porch must go to meet the lowest ground under it) */   /* the structure being assembled (null: a builder of its own is running — the castle, the Academy) */
function l2w854(o, lx, lz) { const c = Math.cos(o.a), s = Math.sin(o.a); return [o.x + lx * c + lz * s, o.z - lx * s + lz * c]; }
function w2l854(o, x, z) { const dx = x - o.x, dz = z - o.z, c = Math.cos(o.a), s = Math.sin(o.a); return [dx * c - dz * s, dx * s + dz * c]; }
/* the ground over a local rectangle [x0, x1, z0, z1], every `step` m and its corners: lowest, highest, how much is water */
function ground854(o, r, step) {
  const nx = Math.max(1, Math.ceil((r[1] - r[0]) / step)), nz = Math.max(1, Math.ceil((r[3] - r[2]) / step)); let lo = 1e9, hi = -1e9, wet = 0, n = 0;
  for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) { const [x, z] = l2w854(o, r[0] + (r[1] - r[0]) * i / nx, r[2] + (r[3] - r[2]) * j / nz), h = terrainH(x, z); if (h < lo) lo = h; if (h > hi) hi = h; if (h < 0.15) wet++; n++; }
  return { lo, hi, wet, n };
}
/* a door's steps: the ground's fall from the threshold */
function steps854(o, sk, thr) {
  const g = s => { const [x, z] = l2w854(o, sk.x, sk.z + sk.dir * s); return terrainH(x, z); };
  let drop = thr - g(0.9), n = 0;
  if (drop <= 0.35) return { n: 0, drop: Math.max(0, drop), run: 0.34 };
  for (let it = 0; it < 8; it++) { n = Math.ceil(drop / 0.3); const d2 = thr - g(n * 0.34 + 0.25); if (d2 <= drop + 0.04) break; drop = d2; }
  return { n: Math.min(n, 18), drop, run: 0.34 };
}
/* a door's clear zone runs down its steps and on past them (the landing) */
function doorLen854(q) { return q.clear[1] + (q.steps && q.steps.n ? q.steps.n * q.steps.run : 0); }
/* is a point (radius r) in a door's clear zone */
function zone854(x, z, r) {
  for (const Zn of PLACE854.zones) { if (hyp(x - Zn.cx, z - Zn.cz) > Zn.br + r) continue; const [lx, lz] = w2l854(Zn.o, x, z); if (lx > Zn.x0 - r && lx < Zn.x1 + r && lz > Zn.z0 - r && lz < Zn.z1 + r) return Zn; }
  return null;
}
/* does a footprint stand on another structure's footprint, or in a door's clear zone */
function overlap854(o, fp) {
  const br = hyp(fp[1] - fp[0], fp[3] - fp[2]) / 2 + 0.5;
  for (const S of STRUCT854) { if (!S.fp || hyp(S.o.x - o.x, S.o.z - o.z) > br + S.br) continue;
    for (let lx = fp[0]; lx <= fp[1] + 1e-6; lx += Math.max(0.5, (fp[1] - fp[0]) / 8)) for (let lz = fp[2]; lz <= fp[3] + 1e-6; lz += Math.max(0.5, (fp[3] - fp[2]) / 8)) {
      const [x, z] = l2w854(o, lx, lz), [qx, qz] = w2l854(S.o, x, z); if (qx > S.fp[0] && qx < S.fp[1] && qz > S.fp[2] && qz < S.fp[3]) return S.uid; } }
  for (let lx = fp[0]; lx <= fp[1] + 1e-6; lx += 1) for (let lz = fp[2]; lz <= fp[3] + 1e-6; lz += 1) { const [x, z] = l2w854(o, lx, lz), Zn = zone854(x, z, 0); if (Zn) return Zn.uid + ' (its door)'; }
  return null;
}
/* put a structure on the ground (null: not accepted — the place goes on without it) */
function place854(id, x, z, a, R, opt) {
  opt = opt || {};
  const seed = (R() * 2147483646 + 1) | 0, D = mulberry32(seed ^ 0x51ed27);
  if (!id) id = D() < 0.42 ? 'House_02' : 'House_01';   /* (a house: one storey or two, as house72's die) */
  if (!BP854[id]) { PLACE854.missing.push(id); return null; }
  const S = { uid: id + '#' + (STRUCT854.length + 1), bp: id, kind: BP854[id].kind, seed, sx: x, sz: z, a, w: opt.w, d: opt.d, walk: opt.walk, walkSides: opt.walkSides || null, force: opt.force || null, required: !!opt.required, parts: [], missing: [], issues: [], sockets: [] };
  return assemble854(S, opt, null);
}
/* assemble a structure from its blueprint (renovU: build again into that unit — materials or a compatible part changed) */
function assemble854(S, opt, renovU) {
  const bp = BP854[S.bp]; S.R = mulberry32(S.seed);
  const H = bp.layout(S); H.S = S; H.R = S.R; H.renov = !!renovU;
  const o = { x: S.sx, y: 0, z: S.sz, a: S.a }; H.o = o;
  const fp = bp.footprint(H); let sk = bp.sockets(H);
  if (!renovU) {
    const G0 = ground854(o, fp, 0.5);
    for (const q of sk) if (q.kind === 'door') { const z0 = q.z, z1 = q.z + q.dir * 1.5, G1 = ground854(o, [q.x - q.w / 2, q.x + q.w / 2, Math.min(z0, z1), Math.max(z0, z1)], 0.5); G0.hi = Math.max(G0.hi, G1.hi - (q.floor || 0) + 0.02); }
    const F = bp.foundation, floor = opt.y !== undefined ? Math.max(opt.y, G0.hi) : G0.hi, drop = floor - G0.lo;
    S.foot = { lo: G0.lo, hi: G0.hi, floor, drop, depth: Math.max(F.minDepth || 0.8, drop + F.embed), wet: G0.wet, type: F.type, maxDrop: F.maxDrop };
    if (opt.walkTop !== undefined) {   /* (a ring tower: its wall-walk floor at the wall's top over its own floor; the layout again, from the same dice) */
      S.walk = clamp(opt.walkTop - floor, 5.2, 12); S.walkTop = opt.walkTop; S.R = mulberry32(S.seed);
      const H2 = bp.layout(S); for (const k of Object.keys(H)) delete H[k]; Object.assign(H, H2, { S, R: S.R, renov: false, o }); sk = bp.sockets(H);
    }
    if (!S.required) {
      const why = G0.wet ? 'water under it' : drop > F.maxDrop ? 'too steep: the ground falls ' + drop.toFixed(1) + ' m' : overlap854(o, fp);
      if (why) { PLACE854.rejected.push({ bp: S.bp, x: Math.round(S.sx), z: Math.round(S.sz), why: why === true ? 'overlap' : String(why) }); return null; }
    }
  }
  o.y = S.foot.floor; H.foot = S.foot;
  H.sk = sk.map(q => Object.assign({}, q, q.kind === 'door' ? { steps: steps854(o, q, o.y + q.floor) } : {}));
  const R0 = Math.random, M0 = MATCUR854, A0 = ASM854, aC = addCol, dC = decal, sD = shadowDecal, nT = TORCH15.length, gT = GEO72.tris;
  Math.random = mulberry32(S.seed ^ 0x2545f491); MATCUR854 = H.M; ASM854 = S;
  if (renovU) { addCol = c => c; decal = shadowDecal = () => {}; }   /* (a renovation makes nothing outside the mesh: colliders, decals, lights stay as they are) */
  try {
    if (renovU) { H.U = renovU; S.parts.length = 0; S.missing.length = 0; }
    else { H.U = beginBld74(bp.kind, o, bp.solids(H), bp.roomSolids(H)); H.U.s854 = S; }
    H.U.b = new MB(mulberry32(S.seed ^ 0x6a09e667));
    if (renovU) BLD74.cur = H.U;
    bp.build(H);
  } finally { if (renovU) { BLD74.cur = null; addCol = aC; decal = dC; shadowDecal = sD; TORCH15.length = nT; GEO72.tris = gT; } else endBld74(); Math.random = R0; MATCUR854 = M0; ASM854 = A0; }
  S.U = H.U; S.o = o; S.M = H.M; S.H = H; S.fp = fp; S.br = hyp(fp[1] - fp[0], fp[3] - fp[2]) / 2;
  S.sockets = H.sk.map(q => { const [wx, wz] = l2w854(o, q.x, q.z); return Object.assign({}, q, { wx, wz, wy: o.y + (q.y !== undefined ? q.y : q.floor) }); });
  if (!renovU) {
    for (const q of S.sockets) if (q.kind === 'door') { const z0 = q.z, z1 = q.z + q.dir * doorLen854(q), Zn = { o, x0: q.x - q.clear[0] / 2, x1: q.x + q.clear[0] / 2, z0: Math.min(z0, z1), z1: Math.max(z0, z1), uid: S.uid };
      const [cx, cz] = l2w854(o, q.x, (z0 + z1) / 2); Zn.cx = cx; Zn.cz = cz; Zn.br = hyp(q.clear[0], Zn.z1 - Zn.z0) / 2; PLACE854.zones.push(Zn); }
    STRUCT854.push(S);
  }
  return S;
}
/* a structure registered whole */
function register854(id, o, fp, extra) {
  const S = Object.assign({ uid: id + '#' + (STRUCT854.length + 1), bp: id, kind: BP854[id] ? BP854[id].kind : '?', o: { x: o.x, y: o.y, z: o.z, a: o.a || 0 }, fp, br: fp ? hyp(fp[1] - fp[0], fp[3] - fp[2]) / 2 : 0, whole: true, parts: [], missing: BP854[id] ? [] : [id], issues: [], sockets: [] }, extra || {});
  if (BP854[id]) for (const p of BP854[id].parts || []) S.parts.push({ id: p, start: 0, count: S.U && S.U.b ? S.U.b.n : 0 });
  STRUCT854.push(S); return S;
}

/* ---------- ring walls: towers first, then the wall between them ---------- */
/* p: the place (its middle and level y) */
function ring854(p, R, o) {
  const y = p.h, cx = p.x, cz = p.z, ring = { p: p.name, RW: o.RW, top: y + o.wallH, towers: [], segs: [], joints: [] }, HW = 4.5, dA = Math.asin(Math.min(0.99, HW / o.RW));
  const inGate = a => o.gates.some(g => Math.abs(angWrap(a - g)) < o.gHalf), cuts = o.towers.map(ta => [ta - dA, ta + dA]);
  /* the wall's spans first (angles only): each of the N arcs, less the gates and the towers' widths */
  const spans = [];
  for (let i = 0; i < o.N; i++) {
    const a0 = i / o.N * TAU, a1 = (i + 1) / o.N * TAU, am = (a0 + a1) / 2; if (inGate(am)) continue;
    let L = [[a0, a1]];
    for (const [c0, c1] of cuts) { const d0 = angWrap(c0 - am) + am, d1 = angWrap(c1 - am) + am, nx = [];
      for (const [s0, s1] of L) { if (d1 <= s0 || d0 >= s1) { nx.push([s0, s1]); continue; } if (d0 > s0) nx.push([s0, d0]); if (d1 < s1) nx.push([d1, s1]); }
      L = nx; }
    for (const sp of L) if ((sp[1] - sp[0]) * o.RW >= 0.3) spans.push(sp);
  }
  /* the towers: a tower's local +x runs the way the ring's angle grows */
  /* the wall a face meets, and how far its walk runs on before a gate */
  const at = (A, end) => spans.find(sp => Math.abs(angWrap(sp[end] - A)) < 1e-6) || null;
  const run = (sp, dir) => { let L = 0, cur = sp; for (let k = 0; cur && k < spans.length; k++) { L += (cur[1] - cur[0]) * o.RW; const nxt = dir > 0 ? spans.find(q => Math.abs(angWrap(q[0] - cur[1])) < 1e-6) : spans.find(q => Math.abs(angWrap(q[1] - cur[0])) < 1e-6); if (!nxt || cuts.some(([c0, c1]) => Math.abs(angWrap((dir > 0 ? nxt[0] : nxt[1]) - (dir > 0 ? c1 : c0))) < 1e-6)) break; cur = nxt; } return L; };
  let hiT = y + o.wallH - 5.2;
  for (const ta of o.towers) {
    const tx = cx + Math.cos(ta) * (o.RW - 1), tz = cz + Math.sin(ta) * (o.RW - 1), a = Math.atan2(cx - tx, cz - tz);
    const G0 = ground854({ x: tx, y: 0, z: tz, a }, [-4.8, 4.8, -4.8, 4.8], 1.2);
    hiT = Math.max(hiT, G0.hi);
  }
  const wt = Math.max(y + o.wallH, Math.min(y + o.wallH + 4.0, hiT + 5.2));
  ring.top = wt;
  for (const ta of o.towers) {
    const tx = cx + Math.cos(ta) * (o.RW - 1), tz = cz + Math.sin(ta) * (o.RW - 1), a = Math.atan2(cx - tx, cz - tz), E = at(ta + dA, 0), W = at(ta - dA, 1);
    const S = place854('Watchtower_Ring_A', tx, tz, a, R, { required: true, walkTop: wt, walkSides: { e: !!E && run(E, 1) >= 3, w: !!W && run(W, -1) >= 3 } });
    if (S) { S.ring = ring; ring.towers.push({ ta, S, dA, E, W }); }
  }
  /* the wall: a breakable stone piece along each span */
  const M0 = MATCUR854; MATCUR854 = { tower: ring.towers.length ? ring.towers[0].S.M.tower : theme854().tower[0] };   /* (the wall in its towers' stone) */
  try { for (const sp of spans) {
    const [s0, s1] = sp, sm = (s0 + s1) / 2, x = cx + Math.cos(sm) * o.RW, z = cz + Math.sin(sm) * o.RW, tx = -Math.sin(sm), tz = Math.cos(sm);
    /* its foot under the lowest ground along both its faces (not its middle's: on a slope its low end met the air) */
    let lo = terrainH(x, z); for (let k = s0 - 0.25 / o.RW; k <= s1 + 0.25 / o.RW + 1e-9; k += 0.5 / o.RW) for (const rr of [o.RW - o.thick / 2, o.RW + o.thick / 2]) lo = Math.min(lo, terrainH(cx + Math.cos(k) * rr, cz + Math.sin(k) * rr));
    /* and along the piece as built */
    { const L2 = ((s1 - s0) * o.RW + 0.5) / 2, nx = Math.cos(sm), nz = Math.sin(sm);
      for (let l = -L2; l <= L2 + 1e-6; l += Math.min(0.5, L2)) for (const q of [-o.thick / 2, o.thick / 2]) lo = Math.min(lo, terrainH(x + tx * l + nx * q, z + tz * l + nz * q)); }
    const gy = Math.min(lo, y + 1) - 0.5;
    const seg = { x, y0: gy, z, len: (s1 - s0) * o.RW + 0.5, h: wt - gy, d: o.thick, a: Math.atan2(-tz, tx), hp: o.hp, s0, s1, sp };
    seg.P = COMP854.Wall_Ring_A.build({}, seg); ring.segs.push(seg);
  } } finally { MATCUR854 = M0; }
  /* the joints: the wall's end at each tower face that has one */
  for (const T of ring.towers) for (const [side, sp] of [['east', T.E], ['west', T.W]]) {
    if (!sp) continue;
    const sock = T.S.sockets.find(q => q.id === (side === 'east' ? 'wallE' : 'wallW')), seg = ring.segs.find(q => q.sp === sp) || null;
    ring.joints.push({ tower: T.S.uid, side, sock, seg, top: seg ? seg.y0 + seg.h : null });
  }
  PLACE854.rings.push(ring); return ring;
}

/* ---------- the island's builders go through the blueprints ---------- */
/* a new island: no structures yet, and while it is made the doors' clear zones are kept */
function reset854() { STRUCT854.length = 0; PLACE854.zones.length = 0; PLACE854.rejected.length = 0; PLACE854.missing.length = 0; PLACE854.rings.length = 0; PLACE854.gen = true; G.matMissing854 = null; }

/* the registered-whole structures */
const CAST854 = { wall: 'Castle_Wall_A', tower: 'Castle_Tower_A', gate: 'Gatehouse_A', keep: 'Keep_A' };
function castReg854(kind, o, solids, U) {   /* a castle part registers as its blueprint (beginBld74) */
  if (!ASM854 && CAST854[kind] && !G.acad854) { const B = (solids[0] && (solids[0].b || solids[0].g)), C = solids[0] && (solids[0].c || solids[0].k), fp = B ? [B[0], B[1], B[4], B[5]] : C ? [-C[0], C[0], -C[0], C[0]] : [-2, 2, -2, 2];
    register854(CAST854[kind], o, fp, { U, pad: true }); }
}
function poiReg854(p) {   /* a landmark registers as its blueprint, after it is built */
  const rr = Math.min(40, (p.r || 20) * 0.6); register854(landmarkBp854(p.kind), { x: p.x, y: p.h || 0, z: p.z, a: 0 }, [-rr, rr, -rr, rr], { place: p.name, pad: true });
}
//# sourceURL=game/5-world/1590_v85_4_placement.js
