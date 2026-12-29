/* ===== 0990_v72_buildings-modelled-with-three-js.js · 5 World ===== */ 'use strict';
/* ===== Buildings modelled with three.js (redrawn after real ones) ===== */
const GEO72 = { tris: 0, houses: 0, mansions: 0, towers: 0, list: [] };   /* list: where each house and mansion is (tests, the map) */
const M72 = new THREE.Matrix4();
const STONE72 = [0.66, 0.64, 0.62], STONE72D = [0.52, 0.5, 0.5], WALK72 = [0.58, 0.55, 0.52], HEDGE72 = [0.2, 0.42, 0.2], GRAVEL72 = [0.74, 0.7, 0.6];
/* a three.js geometry (local metres in the frame o = { x, y, z, a }, as lbox) into the world's chunks, flat-shaded */
function addGeo72(o, geo, col, opt) {
  opt = opt || {}; const g = geo.index ? geo.toNonIndexed() : geo, P = g.attributes.position.array, c = Math.cos(o.a), s = Math.sin(o.a), e = opt.e || 0;
  const k = opt.vary ? 1 + ((opt.R || Math.random)() - 0.5) * opt.vary : 1, cc = [col[0] * k, col[1] * k, col[2] * k];
  for (let i = 0; i + 8 < P.length; i += 9) {
    const ax = P[i], ay = P[i + 1], az = P[i + 2], bx = P[i + 3], by = P[i + 4], bz = P[i + 5], qx = P[i + 6], qy = P[i + 7], qz = P[i + 8];
    const ux = bx - ax, uy = by - ay, uz = bz - az, vx = qx - ax, vy = qy - ay, vz = qz - az, nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    if (nx * nx + ny * ny + nz * nz < 1e-10) continue;
    const AX = o.x + ax * c + az * s, AZ = o.z - ax * s + az * c, BX = o.x + bx * c + bz * s, BZ = o.z - bx * s + bz * c, CX = o.x + qx * c + qz * s, CZ = o.z - qx * s + qz * c;
    bAt((AX + BX + CX) / 3, (AZ + BZ + CZ) / 3).triW(AX, o.y + ay, AZ, BX, o.y + by, BZ, CX, o.y + qy, CZ, cc, e, 0, 0, 0);
    GEO72.tris++;
  }
  if (g !== geo) g.dispose(); geo.dispose();
}
/* a collider box in o's frame: centre (lx, lz), half sizes along a direction at angle th (rad, as makeRotationY) */
function col72(o, lx, lz, hw, hd, th, y0, y1, extra) {
  const p = wp15(o, lx, lz), a = o.a + th;
  return addCol(Object.assign({ t: 1, x: p[0], z: p[1], hw, hd, cs: Math.cos(a), sn: Math.sin(a), top: o.y + y1, bot: o.y + y0 }, extra || {}));
}
/* a straight wall from (x0,z0) to (x1,z1) in o's frame, from height y0 to y0 + h, th thick. */
function wall72(o, x0, z0, x1, z1, y0, h, th, col, ops, opt) {
  opt = opt || {}; ops = (ops || []).filter(q => q.at - q.w / 2 > 0.15 && q.at + q.w / 2 < hyp(x1 - x0, z1 - z0) - 0.15).sort((a, b) => a.at - b.at);
  const L = hyp(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L, th0 = Math.atan2(-uz, ux), sh = new THREE.Shape();
  if (opt.brk && BLD74.cur) return brkWall76(o, x0, z0, x1, z1, y0, h, th, col, ops, opt, L, ux, uz, th0);   /* breakable panels */
  sh.moveTo(0, 0);
  for (const q of ops) if (q.y <= 0.001) {
    const a = q.at - q.w / 2, b = q.at + q.w / 2, top = Math.min(q.h, h - (q.arch ? q.w / 2 : 0) - 0.3);
    sh.lineTo(a, 0); sh.lineTo(a, top); if (q.arch) sh.absarc(q.at, top, q.w / 2, Math.PI, 0, true); else sh.lineTo(b, top); sh.lineTo(b, 0);
  }
  sh.lineTo(L, 0); sh.lineTo(L, h); sh.lineTo(0, h); sh.lineTo(0, 0);
  for (const q of ops) if (q.y > 0.001) {
    const a = q.at - q.w / 2, b = q.at + q.w / 2, top = Math.min(q.y + q.h, h - (q.arch ? q.w / 2 : 0) - 0.25), hp = new THREE.Path();
    hp.moveTo(a, q.y); hp.lineTo(b, q.y); hp.lineTo(b, top); if (q.arch) hp.absarc(q.at, top, q.w / 2, 0, Math.PI, false); else hp.lineTo(a, top); hp.lineTo(a, q.y); sh.holes.push(hp);
  }
  const geo = new THREE.ExtrudeGeometry(sh, { depth: th, bevelEnabled: false, curveSegments: opt.seg || 5 });
  geo.translate(0, 0, -th / 2); geo.applyMatrix4(M72.makeRotationY(th0).setPosition(x0, y0, z0));
  addGeo72(o, geo, col, { vary: 0.05, R: opt.R });
  if (opt.nocol) return;
  /* colliders: solid stretches full height */
  const put = (s0, s1, b, t) => { if (s1 - s0 < 0.02 || t - b < 0.02) return; const m = (s0 + s1) / 2; col72(o, x0 + ux * m, z0 + uz * m, (s1 - s0) / 2 + 0.02, th / 2, th0, y0 + b, y0 + t, opt.colx); };
  const holes = ops.map(q => { const door = q.y <= 0.001, top = door ? Math.min(q.h, h - (q.arch ? q.w / 2 : 0) - 0.3) : Math.min(q.y + q.h, h - (q.arch ? q.w / 2 : 0) - 0.25); return { a: q.at - q.w / 2, b: q.at + q.w / 2, y0: door ? -1 : q.y, y1: top + (q.arch ? q.w * 0.3 : 0) }; });
  const xs = [...new Set([0, L].concat(...holes.map(q => [q.a, q.b])))].sort((a, b) => a - b);
  for (let i = 0; i + 1 < xs.length; i++) {   /* each stretch between opening edges: solid wherever no opening is (openings can stack: a door under a window) */
    const s0 = xs[i], s1 = xs[i + 1], m = (s0 + s1) / 2, H0 = holes.filter(q => q.a < m && q.b > m).sort((a, b) => a.y0 - b.y0);
    let yy = 0; for (const q of H0) { put(s0, s1, yy, Math.max(yy, q.y0)); yy = Math.max(yy, q.y1); } put(s0, s1, yy, h);
  }
}
/* a flight of steps in o's frame */
function flight72(o, x, z0, z1, w, y0, y1, col, slab) {   /* (returns its steps' count, rise and run — what is built beside it reads them) */
  const n = Math.max(1, Math.ceil((y1 - y0) / 0.45)), rise = (y1 - y0) / n, run = (z1 - z0) / n;
  for (let i = 0; i < n; i++) { const t = y0 + rise * (i + 1), za = z0 + run * i, zb = z0 + run * (i + 1); lbox(o, x - w / 2, x + w / 2, slab ? t - 0.5 : y0 - 0.3, t, Math.min(za, zb), Math.max(za, zb), col, { vary: 0.05 }); }
  return { n, rise, run };
}
function flightX72(o, z, x0, x1, w, y0, y1, col, slab) {
  const n = Math.max(1, Math.ceil((y1 - y0) / 0.45)), rise = (y1 - y0) / n, run = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { const t = y0 + rise * (i + 1), xa = x0 + run * i, xb = x0 + run * (i + 1); lbox(o, Math.min(xa, xb), Math.max(xa, xb), slab ? t - 0.5 : y0 - 0.3, t, z - w / 2, z + w / 2, col, { vary: 0.05 }); }
  return { n, rise, run };
}
function lamp72(o, lx, lz, h) {   /* a lantern on a post: lights the garden at night */
  lbox(o, lx - 0.1, lx + 0.1, 0, h, lz - 0.1, lz + 0.1, [0.22, 0.2, 0.22], {}, false);
  lbox(o, lx - 0.22, lx + 0.22, h, h + 0.45, lz - 0.22, lz + 0.22, [1, 0.78, 0.4], { e: 1 }, false);
  const q = lpt(o, lx, h + 0.25, lz); TORCH15.push({ x: q.x, y: q.y, z: q.z });
}
function column72(o, lx, lz, y0, h, r, col) {   /* a round column (three.js cylinder) with a square base and capital */
  const g = new THREE.CylinderGeometry(r, r * 1.08, h - 0.5, 10, 1, true); g.translate(lx, y0 + 0.25 + (h - 0.5) / 2, lz); addGeo72(o, g, col);
  lbox(o, lx - r * 1.4, lx + r * 1.4, y0, y0 + 0.25, lz - r * 1.4, lz + r * 1.4, col, {}, false); lbox(o, lx - r * 1.4, lx + r * 1.4, y0 + h - 0.25, y0 + h, lz - r * 1.4, lz + r * 1.4, col, {}, false);
  const p = wp15(o, lx, lz); addCol({ t: 0, x: p[0], z: p[1], r: r * 1.1, top: o.y + y0 + h, bot: o.y + y0 - 0.5 });
}

/* ---------- furniture (small boxes; you can jump on tables and beds) ---------- */
const WOOD72 = [0.45, 0.3, 0.18], WOOD72D = [0.32, 0.21, 0.13];
function table72(o, lx, lz, y, w, d, chairs) {
  lbox(o, lx - w / 2, lx + w / 2, y + 0.72, y + 0.82, lz - d / 2, lz + d / 2, WOOD72, { vary: 0.05 });
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) lbox(o, lx + sx * (w / 2 - 0.12) - 0.05, lx + sx * (w / 2 - 0.12) + 0.05, y, y + 0.72, lz + sz * (d / 2 - 0.12) - 0.05, lz + sz * (d / 2 - 0.12) + 0.05, WOOD72D, {}, false);
  if (chairs) for (let i = 0; i < chairs; i++) { const sz = i % 2 ? 1 : -1, cx = lx + (Math.floor(i / 2) - (Math.ceil(chairs / 2) - 1) / 2) * 0.9; lbox(o, cx - 0.22, cx + 0.22, y, y + 0.45, lz + sz * (d / 2 + 0.35) - 0.22, lz + sz * (d / 2 + 0.35) + 0.22, WOOD72D, {}, false); lbox(o, cx - 0.22, cx + 0.22, y + 0.45, y + 1.05, lz + sz * (d / 2 + 0.55) - 0.04, lz + sz * (d / 2 + 0.55) + 0.04, WOOD72D, {}, false); }
}
function bed72(o, lx, lz, y, rot, R) {
  const cl = pick([[0.62, 0.18, 0.2], [0.22, 0.32, 0.6], [0.3, 0.5, 0.32], [0.55, 0.35, 0.6]]);
  const [w, d] = rot ? [2.1, 1.4] : [1.4, 2.1];
  lbox(o, lx - w / 2, lx + w / 2, y, y + 0.45, lz - d / 2, lz + d / 2, WOOD72D);
  lbox(o, lx - w / 2 + 0.05, lx + w / 2 - 0.05, y + 0.45, y + 0.62, lz - d / 2 + 0.05, lz + d / 2 - 0.05, cl, { vary: 0.08 }, false);
  if (rot) lbox(o, lx + w / 2 - 0.5, lx + w / 2 - 0.1, y + 0.62, y + 0.75, lz - 0.5, lz + 0.5, [0.92, 0.9, 0.86], {}, false); else lbox(o, lx - 0.5, lx + 0.5, y + 0.62, y + 0.75, lz + d / 2 - 0.5, lz + d / 2 - 0.1, [0.92, 0.9, 0.86], {}, false);
}
function shelf72(o, lx, lz, y, w, alongX, face) {   /* a bookshelf against a wall; the books face the room (away from the wall it stands at; face: ±1, for a wall inside) */
  const [hw, hd] = alongX ? [w / 2, 0.2] : [0.2, w / 2], f = face || (alongX ? (lz < 0 ? 1 : -1) : (lx < 0 ? 1 : -1));
  lbox(o, lx - hw, lx + hw, y, y + 2.2, lz - hd, lz + hd, WOOD72D);
  for (let r = 0; r < 4; r++) { const yy = y + 0.25 + r * 0.5, cols = [[0.6, 0.15, 0.15], [0.2, 0.3, 0.55], [0.25, 0.45, 0.25], [0.6, 0.5, 0.2], [0.4, 0.2, 0.45]]; const n = 5; for (let i = 0; i < n; i++) { const t = -0.5 + (i + 0.5) / n, c = cols[(r * 3 + i) % cols.length]; if (alongX) lbox(o, lx + t * w - w / n * 0.4, lx + t * w + w / n * 0.4, yy, yy + 0.36, lz + f * hd - 0.03, lz + f * hd + 0.03, c, {}, false); else lbox(o, lx + f * hw - 0.03, lx + f * hw + 0.03, yy, yy + 0.36, lz + t * w - w / n * 0.4, lz + t * w + w / n * 0.4, c, {}, false); } }
}
function hearth72(o, lx, lz, y, alongX) {   /* a fireplace with a fire (it lights the room) */
  const [hw, hd] = alongX ? [0.9, 0.35] : [0.35, 0.9], s = alongX ? (lz < 0 ? 1 : -1) : (lx < 0 ? 1 : -1);   /* the fire faces the room */
  lbox(o, lx - hw, lx + hw, y, y + 1.4, lz - hd, lz + hd, STONE72D, { vary: 0.05 });
  const f = alongX ? [lx - 0.45, lx + 0.45, lz + s * hd - 0.05, lz + s * hd + 0.05] : [lx + s * hw - 0.05, lx + s * hw + 0.05, lz - 0.45, lz + 0.45];
  lbox(o, f[0], f[1], y + 0.12, y + 0.65, f[2], f[3], [1, 0.55, 0.15], { e: 1 }, false);
  const q = lpt(o, lx + (alongX ? 0 : s * (hw + 0.4)), y + 0.6, lz + (alongX ? s * (hd + 0.4) : 0)); TORCH15.push({ x: q.x, y: q.y, z: q.z }); { const fq = lpt(o, lx + (alongX ? 0 : s * hw * 0.7), y + 0.15, lz + (alongX ? s * hd * 0.7 : 0)); FIRES16.push({ x: fq.x, y: fq.y, z: fq.z, small: true }); }
}

/* ---------- timber framing, steep roofs, chimneys (after English and German town houses of the 15th–16th c.) ---------- */
const TIMBER74 = [[0.17, 0.15, 0.14], [0.33, 0.23, 0.16], [0.4, 0.2, 0.17], [0.25, 0.19, 0.15]];   /* black, brown, ox-blood, dark oak */
const INFILL74 = [[0.93, 0.9, 0.85], [0.86, 0.85, 0.82], [0.9, 0.82, 0.62], [0.92, 0.87, 0.78]];   /* limewash, grey lime, ochre wash, cream */
const ROOF74 = { tile: [0.6, 0.3, 0.22], slate: [0.33, 0.35, 0.41], thatch: [0.64, 0.52, 0.33] };
const ASHLAR74 = [0.74, 0.71, 0.66], PITCH74 = 1.07;   /* (a house roof rises 1.07 m a metre: about 47°) */
/* a bar from a to b in o's frame lying in an upright plane that runs along (ux, uz): w across it in that plane, d deep */
function beam74(o, ax, ay, az, bx, by, bz, ux, uz, w, d, col, bb) {   /* (bb: into this builder — a broken panel's timber made again: 1040) */
  const dx = bx - ax, dy = by - ay, dz = bz - az, L = hyp3(dx, dy, dz); if (L < 0.01) return;
  (bb || bAt(o.x, o.z)).push().t(o.x, o.y, o.z).ry(o.a).t(ax, ay, az).ry(Math.atan2(-uz, ux)).rz(-Math.atan2(dx * ux + dz * uz, dy)).box(w, L, d, col).pop();
}
/* a timber on a wall's outer face W = { x0, z0, ux, uz, nx, nz } */
function tim74(o, W, s0, y0, s1, y1, w, col) {
  const f = W.f === undefined ? 0.015 : W.f, Q = W.pans;
  if (Q && Math.abs(s1 - s0) > 0.1) for (const P of Q) for (const e of [P.s0, P.s1]) {   /* (on a wall of panels a timber is cut where two panels meet: each piece goes with its own panel) */
    const j = e + W.ext; if ((j - s0) * (j - s1) < 0 && Math.abs(j - s0) > 0.05 && Math.abs(j - s1) > 0.05) { const yj = y0 + (y1 - y0) * (j - s0) / (s1 - s0); tim74(o, W, s0, y0, j, yj, w, col); tim74(o, W, j, yj, s1, y1, w, col); return; }
  }
  const B = bAt(o.x, o.z), n0 = B.n, ax = W.x0 + W.ux * s0 + W.nx * f, az = W.z0 + W.uz * s0 + W.nz * f, bx = W.x0 + W.ux * s1 + W.nx * f, bz = W.z0 + W.uz * s1 + W.nz * f;
  beam74(o, ax, y0, az, bx, y1, bz, W.ux, W.uz, w, 0.09, col);
  if (Q) { const u = BLD74.cur && BLD74.cur.o, same = u && u.x === o.x && u.y === o.y && u.z === o.z && u.a === o.a; own76(Q, (s0 + s1) / 2 - W.ext, n0, B.n - n0, same ? [ax, y0, az, bx, y1, bz, W.ux, W.uz, w, 0.09, col[0], col[1], col[2]] : 0); }   /* (how to make it again, not its vertices: 13 numbers, not 396 — in its building's own frame) */
}
/* the frame of one wall face */
function frame74(o, W, len, wy0, fy0, y1, ops, col, fo) {
  const T = 0.2, sp = fo.sp || 1.2, Ob = ops.map(q => ({ a: q.at - q.w / 2, b: q.at + q.w / 2, door: q.y <= 0.001, lo: wy0 + q.y, hi: wy0 + q.y + q.h })).sort((p, r) => p.a - r.a);
  const studs = (a, b, lo, hi) => { const n = Math.round((b - a) / sp) - 1; for (let k = 1; k <= n; k++) { const m = a + (b - a) * k / (n + 1); tim74(o, W, m, lo, m, hi, 0.16, col); } };
  let s = 0; for (const O of Ob) if (O.door) { tim74(o, W, s, fy0 + T / 2, O.a, fy0 + T / 2, T, col); s = O.b; }
  tim74(o, W, s, fy0 + T / 2, len, fy0 + T / 2, T, col); tim74(o, W, 0, y1 - T / 2, len, y1 - T / 2, T, col);
  const P = [[0, 0.22], [len - 0.22, len]]; for (const O of Ob) P.push([O.a - 0.18, O.a], [O.b, O.b + 0.18]); P.sort((p, r) => p[0] - r[0]);
  for (const [p0, p1] of P) { const m = (p0 + p1) / 2, door = Ob.some(O => O.door && (Math.abs(m - O.a) < 0.2 || Math.abs(m - O.b) < 0.2)); tim74(o, W, m, door ? wy0 : fy0 + T, m, y1 - T, p1 - p0, col); }
  for (let i = 0; i + 1 < P.length; i++) {
    const a = P[i][1], b = P[i + 1][0]; if (b - a < 0.12) continue;
    const O = Ob.find(O => O.a >= a - 0.01 && O.b <= b + 0.01);
    if (O) {   /* the opening: a sill rail (windows), a head rail, short studs above and (close studding) below */
      if (!O.door) { tim74(o, W, O.a, O.lo - 0.07, O.b, O.lo - 0.07, 0.14, col); if (fo.close && O.lo - 0.14 - fy0 - T > 0.3) studs(O.a, O.b, fy0 + T, O.lo - 0.14); }
      tim74(o, W, O.a, O.hi + 0.08, O.b, O.hi + 0.08, 0.16, col); if (y1 - T - O.hi - 0.16 > 0.3) studs(O.a, O.b, O.hi + 0.16, y1 - T);
      continue;
    }
    if (fo.brace && (i === 0 || i + 2 === P.length) && b - a > 0.9) { if (i === 0) tim74(o, W, a + 0.05, y1 - T - 0.05, b - 0.05, fy0 + T + 0.05, 0.16, col); else tim74(o, W, a + 0.05, fy0 + T + 0.05, b - 0.05, y1 - T - 0.05, 0.16, col); continue; }
    studs(a, b, fy0 + T, y1 - T);
    if (fo.rail) { const yr = fy0 + (y1 - fy0) * 0.45; tim74(o, W, a, yr, b, yr, 0.16, col); }
  }
}
/* mullions (and a transom in a tall window) in every window, in the middle of the wall's thickness t */
function mull74(o, W, ops, wy0, t, col) {
  const M = Object.assign({}, W, { f: -t / 2 });
  for (const q of ops) {
    if (q.y <= 0.001) continue; const a = q.at - q.w / 2, lo = wy0 + q.y, hi = lo + q.h, n = q.w >= 1.5 ? 2 : 1;
    for (let k = 1; k <= n; k++) tim74(o, M, a + q.w * k / (n + 1), lo, a + q.w * k / (n + 1), hi, 0.08, col);
    if (q.h >= 1.8) tim74(o, M, a, lo + q.h * 0.62, a + q.w, lo + q.h * 0.62, 0.08, col);
  }
}
/* a wall with its frame: plaster between */
function fwall74(o, ax, az, bx, bz, wy0, fy0, h, t, ops, infill, wood, fo, ext, R) {
  const L = hyp(bx - ax, bz - az); ops = ops.filter(q => q.at - q.w / 2 > 0.15 && q.at + q.w / 2 < L - 0.15);   /* (the openings wall72 keeps) */
  const pans = wall72(o, ax, az, bx, bz, wy0, h, t, infill, ops, { R, brk: BRK76.plaster });   /* (its panels: the frame, mullions and shutters go with them) */
  const ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux, W = { x0: ax - ux * ext + nx * t / 2, z0: az - uz * ext + nz * t / 2, ux, uz, nx, nz, ext, pans: pans && pans.length ? pans : null };
  const sh = ops.map(q => Object.assign({}, q, { at: q.at + ext }));
  frame74(o, W, L + 2 * ext, wy0, fy0, wy0 + h, sh, wood, fo); mull74(o, W, sh, wy0, t, wood);
  return W;
}
/* open shutters beside a face's windows */
function shutters74(o, W, ops, wy0, col) {
  const S = Object.assign({}, W, { f: 0.11 });
  for (const q of ops) if (q.y > 0.001) for (const sd of [-1, 1]) { const s = q.at + sd * (q.w / 2 + 0.2 + q.w / 4); tim74(o, S, s, wy0 + q.y, s, wy0 + q.y + q.h, q.w / 2, col); }
}
/* a steep gable roof over the rectangle x0..x1 × z0..z1 */
function roof74(o, x0, x1, z0, z1, yE, k, mat, wood, infill, t, R, alongX, gables) {
  if (alongX) {   /* turned a quarter: the frame's x is the old -z, its z the old x */
    const q = roof74({ x: o.x, y: o.y, z: o.z, a: o.a + Math.PI / 2 }, -z1, -z0, x0, x1, yE, k, mat, wood, infill, t, R, false, gables);
    return { g: [q.g[4], q.g[5], q.g[2], q.g[3], -q.g[1], -q.g[0], true], top: q.top };
  }
  const th = mat === 'thatch', cx = (x0 + x1) / 2, half = (x1 - x0) / 2, TH = th ? 0.5 : 0.2, oh = th ? 0.55 : 0.45, go = th ? 0.3 : 0.4, Tv = TH * Math.sqrt(1 + k * k);
  const E = half + oh, yu = x => yE + k * (half - Math.abs(x)), top = yu(0) + Tv, za = z0 - go, zb = z1 + go;
  const sh = new THREE.Shape(); sh.moveTo(-E, yu(E)); sh.lineTo(-E, yu(E) + Tv); sh.lineTo(0, top); sh.lineTo(E, yu(E) + Tv); sh.lineTo(E, yu(E)); sh.lineTo(0, yu(0)); sh.lineTo(-E, yu(E));
  { const g = new THREE.ExtrudeGeometry(sh, { depth: zb - za, bevelEnabled: false }); g.translate(cx, 0, za); addGeo72(o, g, slot854('roof', ROOF74[mat]), { vary: 0.07, R }); }
  if (th) beam74(o, cx, top - 0.18, za - 0.05, cx, top - 0.18, zb + 0.05, 0, 1, 0.42, 0.95, scl(slot854('roof', ROOF74.thatch), 0.82));   /* the ridge roll */
  else {
    beam74(o, cx, top - 0.1, za - 0.02, cx, top - 0.1, zb + 0.02, 0, 1, 0.24, 0.28, scl(slot854('roof', ROOF74[mat]), 0.8));   /* ridge tiles */
    for (const z of [za - 0.04, zb + 0.04]) for (const sd of [-1, 1]) beam74(o, cx + sd * E, yu(E) + Tv * 0.5, z, cx, top - 0.05, z, 1, 0, 0.3, 0.07, wood);   /* bargeboards */
  }
  for (const [g, zf] of [[0, z0 + t / 2], [1, z1 - t / 2]]) {   /* the gable ends: plaster, a king post and a collar */
    if (gables && !gables.includes(g)) continue;
    const tr = new THREE.Shape(); tr.moveTo(-half, 0); tr.lineTo(half, 0); tr.lineTo(0, yu(0) - yE); tr.lineTo(-half, 0);
    const tg = new THREE.ExtrudeGeometry(tr, { depth: t, bevelEnabled: false }); tg.translate(cx, yE, zf - t / 2); addGeo72(o, tg, infill, { vary: 0.04, R });
    const zo = g ? z1 + 0.015 : z0 - 0.015, hy = yu(0) - yE, yc = yE + hy * 0.45, xc = half - hy * 0.45 / k - 0.1;
    beam74(o, cx, yE, zo, cx, yE + hy - 0.15, zo, 1, 0, 0.18, 0.09, wood);
    if (xc > 0.4) { beam74(o, cx - xc, yc, zo, cx + xc, yc, zo, 1, 0, 0.16, 0.09, wood); for (const sd of [-1, 1]) beam74(o, cx + sd * xc * 0.55, yE, zo, cx + sd * xc * 0.55, yc, zo, 1, 0, 0.14, 0.09, wood); }
  }
  const n = Math.max(2, Math.ceil((top - yE) / 0.42)), dy = (top - yE) / n;
  for (let i = 0; i < n; i++) { const hw = Math.min(E, half - (yE + dy * (i + 0.5) - Tv - yE) / k); if (hw < 0.12) break; col72(o, cx, (za + zb) / 2, hw, (zb - za) / 2, 0, yE + dy * i, yE + dy * (i + 1)); }
  return { g: [cx - E, cx + E, yE - k * oh, top, za, zb, false], top };
}
/* a stone chimney stack from the ground to y1: a capped shaft and pots; solid */
function chimney74(o, x0, x1, z0, z1, y1, R) {
  const st = slot854('stone', ASHLAR74);
  lbox(o, x0, x1, -1.5, y1, z0, z1, scl(st, 0.86), { vary: 0.05 });
  lbox(o, x0 - 0.08, x1 + 0.08, y1, y1 + 0.22, z0 - 0.08, z1 + 0.08, scl(st, 0.72), {}, false);
  const w = x1 - x0, d = z1 - z0, n = w > 1.1 || d > 1.1 ? 2 : 1;
  for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, px = w >= d ? x0 + w * u : (x0 + x1) / 2, pz = w >= d ? (z0 + z1) / 2 : z0 + d * u; bAt(o.x, o.z).push().t(o.x, o.y, o.z).ry(o.a).t(px, y1 + 0.22, pz).cyl(7, 0.15, 0.12, 0.5, [0.62, 0.36, 0.26], { vary: 0.08 }).pop(); }
  return { b: [x0, x1, -1.5, y1 + 0.7, z0, z1] };
}
/* ceiling joists across a room (x0..x1 × z0..z1, just under y) */
function joists74(o, x0, x1, z0, z1, y, wood) { const n = Math.max(2, Math.round((z1 - z0) / 1.4)); for (let i = 0; i < n; i++) { const z = z0 + (z1 - z0) * (i + 0.5) / n; lbox(o, x0, x1, y - 0.2, y, z - 0.09, z + 0.09, wood, {}, false); } }

/* ---------- houses ---------- */
function win72(len, n, sill, h, w) { const out = []; for (let i = 0; i < n; i++) out.push({ at: len * (i + 0.5) / n, w: w || 1.1, y: sill, h }); return out; }
/* one or two floors (two: the upper floor jutting out 0.5 m over the street) */
/* a house is a blueprint now */
function house72(cx, y, cz, a, w, d, R, two) { place854(two === undefined ? null : two ? 'House_02' : 'House_01', cx, cz, a, R, { w, d }); return []; }

/* ---------- mansions: a Tudor manor ---------- */
function mansion72(cx, y, cz, a, R) {
  const o = { x: cx, y, z: cz, a }, fp = [-11.6, 11.6, -8.0, 11.0], G0 = ground854(o, fp, 0.75), T = theme854(), D = mulberry32((R() * 2147483646 + 1) | 0);   /* (its stone, timber and roof from the island's theme, on a plinth over the lowest ground: 1590) */
  const M = { stone: pick854(T, 'stone', D), timber: pick854(T, 'timber', D), infill: pick854(T, 'infill', D) }; M.roof = pick854(T, D() < 0.55 ? 'roofSlate' : 'roofTile', D);
  const floor = Math.max(y, G0.hi), M0 = MATCUR854; MATCUR854 = M; FOOT854 = floor - G0.lo + 0.5; const n0 = WORLD.blds.length;
  y = floor;
  try {
    const o = { x: cx, y, z: cz, a }, W = 22, D = 15, X = W / 2, Z = D / 2, t = 0.55, H1 = 4.4, H2 = 4.0, top = H1 + H2, y0 = 0.3, hall = 3.2, PZ = 3.2, PX = 2.4, KM = 0.84;
    const r1 = R(), r2 = R(), r3 = R(), C = MATCUR854;   /* (the manor's materials are its map's when the placement set them; the same three dice either way) */
    const wood = C ? matCol854(C.timber) : r1 < 0.6 ? TIMBER74[0] : TIMBER74[1], infill = C ? matCol854(C.infill) : INFILL74[r2 < 0.6 ? 0 : 3], mat = C && C.roof ? (C.roof.includes('Slate') ? 'slate' : 'tile') : r3 < 0.55 ? 'slate' : 'tile', stone = C ? matCol854(C.stone) : ASHLAR74;
    const U = beginBld74('mansion', o, [{ b: [-X - t / 2, X + t / 2, -0.5, y0 + top, -Z - t / 2, Z + t / 2] }, { b: [-PX - t / 2, PX + t / 2, -0.5, y0 + top, Z, Z + PZ + t / 2] }],   /* (the main block and the porch; roofs and chimneys follow) */
      [{ b: [-X + t / 2, X - t / 2, y0 - 0.1, y0 + top - 0.3, -Z + t / 2, Z - t / 2] }, { b: [-PX + t / 2, PX - t / 2, y0 - 0.1, y0 + top - 0.3, Z + t / 2, Z + PZ - t / 2] }]);
    const FD = Math.max(2.5, FOOT854 || 0);   /* (the plinth and the porch reach the lowest ground under the manor) */
    lbox(o, -X - t / 2, X + t / 2, -FD, y0, -Z - t / 2, Z + t / 2, scl(stone, 0.8), { vary: 0.03 });
    lbox(o, -X + t / 2, X - t / 2, y0 - 0.05, y0 + 0.02, -Z + t / 2, Z - t / 2, [0.5, 0.36, 0.24], { vary: 0.04 }, false);
    /* the ground floor in stone: tall mullioned and transomed windows; the front door (inside the porch) */
    const tall = (L, n, skip) => { const out = []; for (let i = 0; i < n; i++) { const at = L * (i + 0.5) / n; if (!skip || !skip(at)) out.push({ at, w: 1.6, y: 0.8, h: 2.4 }); } return out; };
    const sq = (L, n, skip) => { const out = []; for (let i = 0; i < n; i++) { const at = L * (i + 0.5) / n; if (!skip || !skip(at)) out.push({ at, w: 1.6, y: 0.85, h: 1.6 }); } return out; };
    const mid = at => Math.abs(at - (X + t / 2)) < PX + 0.6, Lx = W + t, Lz = D - t;
    const sw = (ax, az, bx, bz, wy0, h, ops) => { wall72(o, ax, az, bx, bz, wy0, h, t, stone, ops, { R, brk: BRK76.stone }); const L = hyp(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L; mull74(o, { x0: ax - uz * t / 2, z0: az + ux * t / 2, ux, uz, nx: -uz, nz: ux }, ops, wy0, t, scl(stone, 1.06)); };
    sw(-X - t / 2, Z, X + t / 2, Z, y0, H1, tall(Lx, 7, mid).concat([{ at: X + t / 2, w: 2.2, y: 0, h: 3.0, arch: true }]));
    sw(X + t / 2, -Z, -X - t / 2, -Z, y0, H1, tall(Lx, 7));
    sw(-X, -Z + t / 2, -X, Z - t / 2, y0, H1, tall(Lz, 3)); sw(X, Z - t / 2, X, -Z + t / 2, y0, H1, tall(Lz, 3));
    { const c = scl(stone, 0.9), e = 0.08, a = X + t / 2, b = Z + t / 2, yb = y0 + H1 - 0.3, yt = y0 + H1;   /* a string course round the walls */
      for (const sz of [-1, 1]) lbox(o, -a - e, a + e, yb, yt, sz > 0 ? b - 0.02 : -b - e, sz > 0 ? b + e : -b + 0.02, c, {}, false);
      for (const sx of [-1, 1]) lbox(o, sx > 0 ? a - 0.02 : -a - e, sx > 0 ? a + e : -a + 0.02, yb, yt, -b, b, c, {}, false); }
    /* the upper floor, timber-framed in close studding; a door from the landing into the porch room */
    const fo = { sp: 0.55, close: true };
    fwall74(o, -X - t / 2, Z, X + t / 2, Z, y0 + H1, y0 + H1, H2, t, sq(Lx, 7, mid).concat([{ at: X + t / 2, w: 1.5, y: 0, h: 2.5 }]), infill, wood, fo, 0.06, R);
    fwall74(o, X + t / 2, -Z, -X - t / 2, -Z, y0 + H1, y0 + H1, H2, t, sq(Lx, 7), infill, wood, fo, 0.06, R);
    const nearCh = at => Math.abs(at - (Z - t / 2 - 3)) < 1.4;   /* (the chimney breasts: 3 m from the middle, one each end) */
    fwall74(o, -X, -Z + t / 2, -X, Z - t / 2, y0 + H1, y0 + H1, H2, t, sq(Lz, 3, nearCh), infill, wood, fo, t + 0.06, R);
    fwall74(o, X, Z - t / 2, X, -Z + t / 2, y0 + H1, y0 + H1, H2, t, sq(Lz, 3, nearCh), infill, wood, fo, t + 0.06, R);
    /* inside, ground floor: the hall walls */
    const iw = 0.3, ic = [0.82, 0.76, 0.66];
    for (const sx of [-1, 1]) wall72(o, sx * hall, -Z + t / 2, sx * hall, Z - t / 2, y0, H1, iw, ic, [{ at: D * 0.62, w: 1.6, y: 0, h: 2.6, arch: true }], { R });
    const GS = flight72(o, 0, -Z + t + 0.4, -Z + t + 7.4, 2.4, y0, y0 + H1, [0.42, 0.2, 0.18], true);
    /* the panels either side of the stair were drawn with no collider */
    for (const sx of [-1, 1]) lbox(o, sx * 1.3 - 0.06, sx * 1.3 + 0.06, y0, y0 + H1 + 0.9, -Z + t + 0.4 + GS.run, -Z + t + 7.4, WOOD72D, {}, { walk: false });
    /* the upper floor, open over the stair, a gallery rail; two bedrooms either side of the landing */
    lbox(o, -X + t / 2, -hall, y0 + H1 - 0.3, y0 + H1, -Z + t / 2, Z - t / 2, WOOD72, { vary: 0.04 }); lbox(o, hall, X - t / 2, y0 + H1 - 0.3, y0 + H1, -Z + t / 2, Z - t / 2, WOOD72, { vary: 0.04 });
    lbox(o, -hall, hall, y0 + H1 - 0.3, y0 + H1, -Z + t + 7.4, Z - t / 2, WOOD72, { vary: 0.04 });
    for (const sx of [-1, 1]) { const a = sx * 1.35 - 0.05, b = sx * hall + 0.05 * sx; lbox(o, Math.min(a, b), Math.max(a, b), y0 + H1, y0 + H1 + 1.0, -Z + t + 7.35, -Z + t + 7.45, WOOD72D, {}, { walk: false }); }   /* (the west rail's ends were the wrong way round — a box of negative width, its collider stopped nothing: the gallery was…) */
    for (const sx of [-1, 1]) wall72(o, sx * hall, -Z + t / 2, sx * hall, Z - t / 2, y0 + H1, H2, iw, ic, [{ at: D * 0.72, w: 1.5, y: 0, h: 2.4 }], { R });
    lbox(o, -X + t / 2, X - t / 2, y0 + top - 0.25, y0 + top, -Z + t / 2, Z - t / 2, WOOD72D, { vary: 0.03 });   /* ceiling */
    joists74(o, -X + t / 2, X - t / 2, -Z + t / 2, Z - t / 2, y0 + H1 - 0.3, wood);
    /* rooms */
    table72(o, -X + 4.2, 0.6, y0, 4.2, 1.2, 6);   /* dining */
    hearth72(o, -X + t / 2 + 0.35, -3, y0, false);
    for (const sx of [-1, 1]) shelf72(o, X - t / 2 - 0.25, sx * 2.4, y0, 2.6, false);   /* library (between the windows) */
    shelf72(o, X - 4.5, -Z + t / 2 + 0.25, y0, 3.2, true); table72(o, X - 4.3, 1.5, y0, 1.6, 1.0, 2);
    bed72(o, -X + 2.2, -Z + 2.2, y0 + H1, true, R); bed72(o, X - 2.2, -Z + 2.2, y0 + H1, true, R); shelf72(o, -X + t / 2 + 0.25, 3, y0 + H1, 1.8, false); hearth72(o, X - t / 2 - 0.35, 3, y0 + H1, false);
    for (const [lx, lz] of [[-X + 3, 3], [X - 3, -3], [0, Z + PZ / 2]]) WORLD.towerLoot.push(lpt(o, lx, y0 + H1 + 0.1, lz));
    WORLD.towerLoot.push(lpt(o, -X + 6.5, y0 + 0.1, -Z + 2));
    for (const [lx, lz] of [[-X + 4.2, 0.6], [0, Z - 3]]) { lbox(o, lx - 0.6, lx + 0.6, y0 + H1 - 1.3, y0 + H1 - 1.15, lz - 0.6, lz + 0.6, [1, 0.8, 0.45], { e: 0.9 }, false); const q = lpt(o, lx, y0 + H1 - 1.4, lz); TORCH15.push({ x: q.x, y: q.y, z: q.z }); }
    /* the porch: two storeys of stone, an arched door, a window over it, its own gable; the room over the door */
    const pz0 = Z + t / 2, pz1 = Z + PZ;
    for (const sx of [-1, 1]) wall72(o, sx * PX, pz0, sx * PX, pz1 - t / 2, y0, top, t, stone, [], { R });
    wall72(o, -PX - t / 2, pz1, PX + t / 2, pz1, y0, top, t, stone, [{ at: PX + t / 2, w: 2.0, y: 0, h: 2.7, arch: true }, { at: PX + t / 2, w: 1.6, y: H1 + 0.8, h: 1.7 }], { R });
    mull74(o, { x0: -PX - t / 2, z0: pz1 + t / 2, ux: 1, uz: 0, nx: 0, nz: 1 }, [{ at: PX + t / 2, w: 1.6, y: H1 + 0.8, h: 1.7 }], y0, t, scl(stone, 1.06));
    lbox(o, -PX + t / 2, PX - t / 2, y0 + H1 - 0.3, y0 + H1, pz0, pz1 - t / 2, WOOD72, { vary: 0.04 });
    lbox(o, -PX + t / 2, PX - t / 2, y0 + top - 0.25, y0 + top, pz0, pz1 - t / 2, WOOD72D, {});
    lbox(o, -PX - 0.6, PX + 0.6, -Math.max(0.6, FOOT854 || 0), y0, Z, pz1 + 1.6, stone, { vary: 0.03 }); lbox(o, -1.6, 1.6, -Math.max(0.6, FOOT854 || 0), y0 * 0.5, pz1 + 1.6, pz1 + 2.2, stone, {}, false);   /* the porch floor and its steps */
    /* the roofs: the main one along the front, two cross gables and the porch gable facing the garden */
    const yE = y0 + top, main = roof74(o, -X - t / 2, X + t / 2, -Z - t / 2, Z + t / 2, yE, KM, mat, wood, infill, t, R, true);
    const sol = [main];
    for (const sx of [-1, 1]) { const gx = sx * (X - 3.4); sol.push(roof74(o, gx - 3.0, gx + 3.0, 1.0, Z + t / 2, yE, KM, mat, wood, infill, t, R, false, [1])); }
    sol.push(roof74(o, -PX - t / 2, PX + t / 2, Z - 1.0, pz1 + t / 2, yE, KM, mat, wood, infill, t, R, false, [1]));
    /* tall clustered chimneys at the two ends */
    for (const sx of [-1, 1]) {
      const x0 = sx > 0 ? X + t / 2 : -X - t / 2 - 1.0, x1 = x0 + 1.0, zc = sx > 0 ? 3 : -3, yt = main.top + 1.2;
      lbox(o, x0, x1, -1.5, yE + 2.5, zc - 1.1, zc + 1.1, scl(stone, 0.86), { vary: 0.04 });
      for (let k = 0; k < 3; k++) { const z = zc - 0.7 + k * 0.7; bAt(o.x, o.z).push().t(o.x, o.y, o.z).ry(o.a).t((x0 + x1) / 2, yE + 2.5, z).cyl(8, 0.26, 0.26, yt - yE - 2.5, [0.6, 0.33, 0.25], { vary: 0.05 }).pop(); bAt(o.x, o.z).push().t(o.x, o.y, o.z).ry(o.a).t((x0 + x1) / 2, yt, z).cyl(8, 0.34, 0.34, 0.2, [0.5, 0.3, 0.24]).pop(); }
      col72(o, (x0 + x1) / 2, zc, 0.5, 1.1, 0, yE + 2.5, yt + 0.2);
      sol.push({ b: [x0, x1, -1.5, yt + 0.2, zc - 1.1, zc + 1.1] });
    }
    growBld74(U, ...sol);
    endBld74();
    /* a hedged front garden with a path and lanterns */
    const GZ = pz1 + 2.2;
    for (const sx of [-1, 1]) { lbox(o, sx * 2 - (sx > 0 ? 0 : 7), sx * 2 + (sx > 0 ? 7 : 0), 0, 1.0, GZ + 7.6, GZ + 8.3, HEDGE72, { vary: 0.08 }); lbox(o, sx * 9 - 0.35, sx * 9 + 0.35, 0, 1.0, GZ, GZ + 8.3, HEDGE72, { vary: 0.08 }); }
    for (let i = 0; i < 4; i++) { const p = lpt(o, (i < 2 ? -1 : 1) * (4 + (i % 2) * 3), 0, GZ + 3.5); propFlower(p.x, terrainH(p.x, p.z), p.z, R, FLOWERS[i % FLOWERS.length]); }
    for (const sx of [-1, 1]) lamp72(o, sx * 2.0, GZ + 6.5, 2.2);
    { const p = lpt(o, 0, 0, GZ + 4); decal(DEC_B, p.x, p.z, 3, GRAVEL72[0], GRAVEL72[1], GRAVEL72[2], 0.5, 0, 2, 0.05); }
    shadowDecal(cx, cz, 16, 0.2);
    GEO72.mansions++; GEO72.list.push({ k: 'mansion', x: cx, y, z: cz, a });
  } finally { MATCUR854 = M0; FOOT854 = 0; }
  const U = WORLD.blds.slice(n0).find(q => q.kind === 'mansion');
  return register854('Manor_01', { x: cx, y: floor, z: cz, a }, fp, { U, M, foot: { lo: G0.lo, hi: G0.hi, floor, drop: floor - G0.lo, depth: Math.max(2.5, floor - G0.lo + 0.5), type: 'plinth', maxDrop: 2.5 } });
}

/* ---------- v2.20: stone detail (after Harlech, Caernarfon, the White Tower): bands, corbels, battered feet, proud ashlar ---------- */
/* a convex shape from its triangles, each turned to face away from the shape's middle (no winding to get wrong) */
function solid20(o, tris, col, opt) {
  let cx = 0, cy = 0, cz = 0, n = 0; for (const t of tris) for (const p of t) { cx += p[0]; cy += p[1]; cz += p[2]; n++; }
  cx /= n; cy /= n; cz /= n; const a = [];
  for (const [A, B, C] of tris) {
    const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
    const d = (uy * vz - uz * vy) * ((A[0] + B[0] + C[0]) / 3 - cx) + (uz * vx - ux * vz) * ((A[1] + B[1] + C[1]) / 3 - cy) + (ux * vy - uy * vx) * ((A[2] + B[2] + C[2]) / 3 - cz);
    for (const p of d < 0 ? [A, C, B] : [A, B, C]) a.push(p[0], p[1], p[2]);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(a), 3)); addGeo72(o, g, col, opt);
}
/* a wall's line in o's frame: along u, across n (+n: its left) */
function line20(x0, z0, x1, z1) { const L = hyp(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L; return { x0, z0, ux, uz, nx: -uz, nz: ux, th: Math.atan2(-uz, ux), L }; }
/* q0..q1 m out from a face at n that looks along out (±1 on n) */
const fn20 = (n, out, q0, q1) => out > 0 ? [n + q0, n + q1] : [n - q1, n - q0];
/* the stretches of 0..L clear of the doors (holes reaching the ground), pad m either side */
function runs20(L, holes, pad) { let R = [[0, L]]; for (const h of holes) if (h.y0 < 0.5) R = R.flatMap(([a, b]) => h.b + pad <= a || h.a - pad >= b ? [[a, b]] : [[a, h.a - pad], [h.b + pad, b]].filter(([p, q]) => q - p > 0.2)); return R; }
/* a box on the line: s0..s1 along it, n0..n1 across, y0..y1 (colx: a collider too) */
function strip20(o, W, s0, s1, n0, n1, y0, y1, col, R, colx) {
  const sm = (s0 + s1) / 2, nm = (n0 + n1) / 2, cx = W.x0 + W.ux * sm + W.nx * nm, cz = W.z0 + W.uz * sm + W.nz * nm, g = new THREE.BoxGeometry(s1 - s0, y1 - y0, n1 - n0);
  g.rotateY(W.th); g.translate(cx, (y0 + y1) / 2, cz); addGeo72(o, g, col, { vary: 0.06, R });
  if (colx) col72(o, cx, cz, (s1 - s0) / 2, (n1 - n0) / 2, W.th, y0, y1, colx === true ? undefined : colx);
}
/* a convex outline in a face's (along, up) plane, q0..q1 thick: a shield, a lozenge, a banner's tail */
function prism20(o, W, poly, q0, q1, col, R, e) {
  const P = (s, q, y) => [W.x0 + W.ux * s + W.nx * q, y, W.z0 + W.uz * s + W.nz * q], T = [], n = poly.length;
  for (let i = 1; i + 1 < n; i++) for (const q of [q0, q1]) T.push([P(poly[0][0], q, poly[0][1]), P(poly[i][0], q, poly[i][1]), P(poly[i + 1][0], q, poly[i + 1][1])]);
  for (let i = 0; i < n; i++) { const a = poly[i], b = poly[(i + 1) % n]; T.push([P(a[0], q0, a[1]), P(b[0], q0, b[1]), P(b[0], q1, b[1])], [P(a[0], q0, a[1]), P(b[0], q1, b[1]), P(a[0], q1, a[1])]); }
  solid20(o, T, col, { vary: 0.04, R, e });
}
/* stepped stone brackets under an overhang, about one every `every` m */
function corbels20(o, W, s0, s1, n, out, y, every, col, R) {
  const k = Math.max(1, Math.round((s1 - s0) / every)), [a, b] = fn20(n, out, 0, 0.5), [c, d] = fn20(n, out, 0, 0.28);
  for (let i = 0; i < k; i++) { const s = s0 + (i + 0.5) * (s1 - s0) / k; strip20(o, W, s - 0.2, s + 0.2, a, b, y - 0.3, y, col, R); strip20(o, W, s - 0.2, s + 0.2, c, d, y - 0.6, y - 0.3, col, R); }
}
/* proud stones here and there on a face, course by course, never over an opening (holes: { a, b, y0, y1 }) */
function ashlar20(o, W, s0, s1, n, out, y0, y1, col, R, k, holes) {
  for (let y = y0; y + 0.55 <= y1; y += 0.55) for (let s = s0 + R() * 1.2; s < s1 - 0.5;) {
    const e = Math.min(s1, s + 0.7 + R() * 1.0), on = R() < k, d = 0.04 + R() * 0.06, sh = 0.84 + R() * 0.26;
    if (on && !(holes || []).some(h => e > h.a - 0.15 && s < h.b + 0.15 && y + 0.55 > h.y0 - 0.15 && y < h.y1 + 0.15)) { const [a, b] = fn20(n, out, 0, d); strip20(o, W, s, e, a, b, y + 0.03, y + 0.52, scl(col, sh), R); }
    s = e + 0.04;
  }
}
/* a battered foot along a face: d out at y0, flush at y1 */
function batter20(o, W, s0, s1, n, out, y0, y1, d, col, R) {
  const P = (s, q, y) => [W.x0 + W.ux * s + W.nx * q, y, W.z0 + W.uz * s + W.nz * q], q = n + out * d, m = n - out * 0.3;
  const A0 = P(s0, n, y1), B0 = P(s0, q, y0), C0 = P(s0, m, y0), A1 = P(s1, n, y1), B1 = P(s1, q, y0), C1 = P(s1, m, y0);
  solid20(o, [[A0, B0, B1], [A0, B1, A1], [A0, C0, B0], [A1, B1, C1], [C0, C1, B1], [C0, B1, B0]], col, { vary: 0.04, R });
}
/* windows' sills and hood moulds, doors' jambs and labels, on a face (ops as wall72's, base: the wall's foot) */
function dress20(o, W, ops, base, n, out, col, R) {
  const [a, b] = fn20(n, out, 0, 0.16);
  for (const q of ops) {
    const top = base + (q.y || 0) + q.h + (q.arch ? q.w / 2 : 0);
    strip20(o, W, q.at - q.w / 2 - 0.25, q.at + q.w / 2 + 0.25, a, b, top + 0.06, top + 0.26, col, R);
    if (q.y > 0.001) strip20(o, W, q.at - q.w / 2 - 0.15, q.at + q.w / 2 + 0.15, a, b, base + q.y - 0.16, base + q.y, col, R);
    else for (const sd of [-1, 1]) strip20(o, W, q.at + sd * (q.w / 2 + 0.12) - 0.12, q.at + sd * (q.w / 2 + 0.12) + 0.12, a, b, Math.max(base, -0.3), top - q.w * 0.35, col, R);
  }
}
/* an octagon's band: a box along each side, d out from the face at Ro (T: the tower's frame), y0..y1 */
function oct20(T, Ro, N, d, y0, y1, col, R) {
  const L = 2 * (Ro + d) * Math.tan(Math.PI / N);
  for (let k = 0; k < N; k++) { const a = k * TAU / N, g = new THREE.BoxGeometry(L, y1 - y0, d); g.rotateY(a + Math.PI / 2); g.translate(Math.cos(a) * (Ro + d / 2), (y0 + y1) / 2, -Math.sin(a) * (Ro + d / 2)); addGeo72(T, g, col, { vary: 0.05, R }); }
}
/* an octagon's battered foot: d out at y0, flush with the face at y1 (skip: sides left bare — a door) */
function octFoot20(T, Ro, N, d, y0, y1, col, R, skip) {
  const k = 1 / Math.cos(Math.PI / N), P = (a, r, y) => [Math.cos(a) * r * k, y, -Math.sin(a) * r * k];
  for (let i = 0; i < N; i++) { if (skip && skip(i)) continue; const a0 = (i - 0.5) * TAU / N, a1 = (i + 0.5) * TAU / N;
    solid20(T, [[P(a0, Ro, y1), P(a0, Ro + d, y0), P(a1, Ro + d, y0)], [P(a0, Ro, y1), P(a1, Ro + d, y0), P(a1, Ro, y1)], [P(a0, Ro, y1), P(a0, Ro - 0.3, y0), P(a0, Ro + d, y0)], [P(a1, Ro, y1), P(a1, Ro + d, y0), P(a1, Ro - 0.3, y0)]], col, { vary: 0.04, R }); }
}
/* a heraldic banner on a face: Stormwatch red, a gold border and lozenge, a swallow tail */
function banner20(o, W, s, n, out, yTop, w, h, R) {
  const RED = [0.6, 0.11, 0.14], GOLD = [0.86, 0.66, 0.24], [a, b] = fn20(n, out, 0.03, 0.09), [c, d] = fn20(n, out, 0.09, 0.12), [e, f] = fn20(n, out, 0, 0.22), yb = yTop - h;
  strip20(o, W, s - w / 2, s + w / 2, a, b, yb, yTop, RED, R);
  strip20(o, W, s - w / 2 - 0.18, s + w / 2 + 0.18, e, f, yTop - 0.1, yTop + 0.06, [0.24, 0.17, 0.11], R);
  for (const sd of [-1, 1]) strip20(o, W, s + sd * (w / 2 - 0.14) - 0.06, s + sd * (w / 2 - 0.14) + 0.06, c, d, yb + 0.1, yTop - 0.12, GOLD, R);
  prism20(o, W, [[s - w / 2, yb], [s, yb], [s - w / 2, yb - w * 0.55]], a, b, RED, R); prism20(o, W, [[s, yb], [s + w / 2, yb], [s + w / 2, yb - w * 0.55]], a, b, RED, R);
  const r = w * 0.3, ym = yTop - h * 0.38; prism20(o, W, [[s, ym + r], [s + r * 0.75, ym], [s, ym - r], [s - r * 0.75, ym]], c, d, GOLD, R);
}

/* ---------- v2.20: furniture and gear for the castle's rooms (boxes like table72's; (fx, fz): the way a thing against a wall faces, an axis of o's frame) ---------- */
function wb20(o, lx, lz, fx, fz, t0, t1, n0, n1, y0, y1, col, opt, colOpt) {   /* t along the wall, n out from it */
  const xa = fx ? lx + fx * n0 : lx + t0, xb = fx ? lx + fx * n1 : lx + t1, za = fz ? lz + fz * n0 : lz + t0, zb = fz ? lz + fz * n1 : lz + t1;
  lbox(o, Math.min(xa, xb), Math.max(xa, xb), y0, y1, Math.min(za, zb), Math.max(za, zb), col, opt || {}, colOpt);
}
function fireplace20(o, lx, lz, y, w, fx, fz, top) {   /* a great hearth: jambs, a mantel, a hood up to `top`, the fire (it lights the room) */
  const b = (t0, t1, n0, n1, y0, y1, col, opt, co) => wb20(o, lx, lz, fx, fz, t0, t1, n0, n1, y0, y1, col, opt, co), h = w / 2;
  b(-h - 0.7, h + 0.7, 0, 1.3, y, y + 0.08, STONE72D, {}, false);
  for (const sd of [-1, 1]) b(sd < 0 ? -h - 0.6 : h, sd < 0 ? -h : h + 0.6, 0, 1.0, y, y + 2.3, STONE72, { vary: 0.05 });
  b(-h - 0.75, h + 0.75, 0, 1.1, y + 2.3, y + 2.8, STONE72, { vary: 0.05 });
  b(-h - 0.4, h + 0.4, 0, 0.85, y + 2.8, Math.min(top, y + 4.0), STONE72D, { vary: 0.05 });
  if (top > y + 4.2) b(-h + 0.2, h - 0.2, 0, 0.6, y + 4.0, top, STONE72D, { vary: 0.05 });
  b(-h, h, 0, 0.12, y, y + 2.3, [0.12, 0.1, 0.1], {}, false);
  b(-h * 0.6, h * 0.6, 0.3, 0.75, y + 0.08, y + 0.3, [0.25, 0.16, 0.1], {}, false);
  b(-h * 0.42, h * 0.42, 0.4, 0.65, y + 0.3, y + 0.85, [1, 0.55, 0.15], { e: 1 }, false);
  const q = lpt(o, lx + fx * 1.6, y + 1.0, lz + fz * 1.6); TORCH15.push({ x: q.x, y: q.y, z: q.z });
  const f = lpt(o, lx + fx * 0.55, y + 0.2, lz + fz * 0.55); FIRES16.push({ x: f.x, y: f.y, z: f.z, small: true });
}
function rack20(o, lx, lz, y, len, fx, fz, R) {   /* a rack of staves against a wall, each topped with an element's stone */
  const b = (t0, t1, n0, n1, y0, y1, col, opt, co) => wb20(o, lx, lz, fx, fz, t0, t1, n0, n1, y0, y1, col, opt, co), h = len / 2, GEM = [[1, 0.45, 0.15], [0.3, 0.62, 1], [0.62, 0.46, 0.26], [0.72, 1, 0.82]];
  b(-h, h, 0.05, 0.45, y, y + 0.12, WOOD72D);
  for (const sd of [-1, 1]) b(sd * h - 0.06, sd * h + 0.06, 0.1, 0.22, y, y + 1.9, WOOD72D, {}, false);
  b(-h, h, 0.1, 0.2, y + 1.45, y + 1.55, WOOD72D, {}, false);
  const n = Math.max(2, Math.floor(len / 0.36));
  for (let i = 0; i < n; i++) { const t = -h + 0.25 + i * (len - 0.5) / (n - 1), c = GEM[Math.floor(R() * 4)];
    b(t - 0.035, t + 0.035, 0.24, 0.31, y + 0.1, y + 1.72, [0.38, 0.26, 0.16], {}, false); b(t - 0.07, t + 0.07, 0.2, 0.35, y + 1.72, y + 1.9, c, { e: 0.45 }, false); }
}
function robe20(o, lx, lz, y, col) {   /* a mage's robe on its stand */
  const p = lpt(o, lx, y, lz), b = bAt(p.x, p.z);
  b.push().t(p.x, p.y, p.z).ry(o.a).cyl(8, 0.44, 0.2, 1.35, col, { vary: 0.05 }).t(0, 1.35, 0).cyl(8, 0.2, 0.26, 0.14, scl(col, 0.8)).t(0, 0.14, 0).cyl(5, 0.05, 0.05, 0.22, WOOD72D).t(0, 0.22, 0).cyl(8, 0.21, 0, 0.42, scl(col, 0.86)).pop();
  addCol({ t: 0, x: p.x, z: p.z, r: 0.44, top: p.y + 1.95, bot: p.y - 0.1 });
}
function sconce20(o, lx, ly, lz, fx, fz) {   /* a torch in an iron bracket on a wall */
  wb20(o, lx, lz, fx, fz, -0.05, 0.05, 0, 0.32, ly - 0.36, ly - 0.27, [0.2, 0.2, 0.22], {}, false);
  wb20(o, lx, lz, fx, fz, -0.05, 0.05, 0.24, 0.34, ly - 0.36, ly + 0.18, [0.35, 0.25, 0.15], {}, false);
  wb20(o, lx, lz, fx, fz, -0.09, 0.09, 0.2, 0.38, ly + 0.18, ly + 0.44, [1, 0.62, 0.25], { e: 1 }, false);
  const q = lpt(o, lx + fx * 0.3, ly + 0.4, lz + fz * 0.3); TORCH15.push({ x: q.x, y: q.y, z: q.z });
}
function coins20(o, lx, lz, y, r) { const g = new THREE.ConeGeometry(r, r * 0.55, 9); g.translate(lx, y + r * 0.275, lz); addGeo72(o, g, [0.92, 0.72, 0.25], { e: 0.25 }); }   /* a heap of gold */
function bench20(o, x0, x1, z0, z1, y, back) {   /* a bench; back: the side its back rail is on ('-x', '+x', '-z', '+z') */
  lbox(o, x0, x1, y, y + 0.46, z0, z1, WOOD72D, { vary: 0.05 });
  if (back === '-x') lbox(o, x0, x0 + 0.08, y + 0.46, y + 1.05, z0, z1, WOOD72D, {}, false); else if (back === '+x') lbox(o, x1 - 0.08, x1, y + 0.46, y + 1.05, z0, z1, WOOD72D, {}, false);
  else if (back === '-z') lbox(o, x0, x1, y + 0.46, y + 1.05, z0, z0 + 0.08, WOOD72D, {}, false); else if (back === '+z') lbox(o, x0, x1, y + 0.46, y + 1.05, z1 - 0.08, z1, WOOD72D, {}, false);
}
/* ---------- castle towers: octagonal, a spiral stair from the courtyard door to the wall-walk, doors onto the walls ---------- */
function tower72(o, lx, lz, WY, doors, gnd, R) {   /* doors: angles (local, 0 = +x) where the wall-walks meet it; gnd: angle of the courtyard door */
  const p = wp15(o, lx, lz), T = { x: p[0], y: o.y, z: p[1], a: o.a }, Ro = 5.4, th = 1.0, N = 8, H = WY + 4.6, Rv = Ro / Math.cos(Math.PI / N), side = (k) => k * TAU / N;
  beginBld74('tower', T, [{ c: [Rv + 1.2, -1, H + 1.0] }, { k: [Rv + 1.1, H + 1.0, H + 8.2] }], [{ c: [Ro - th - 0.05, -0.45, H - 0.3] }]);
  const near = (a, b) => Math.abs(angWrap(a - b)) < Math.PI / N;
  for (let k = 0; k < N; k++) {
    const a0 = side(k) - Math.PI / N, a1 = side(k) + Math.PI / N, e = th / 2 * Math.tan(Math.PI / N) + 0.02;
    let x0 = Math.cos(a0) * Rv, z0 = -Math.sin(a0) * Rv, x1 = Math.cos(a1) * Rv, z1 = -Math.sin(a1) * Rv; const L0 = hyp(x1 - x0, z1 - z0), ex = (x1 - x0) / L0 * e, ez = (z1 - z0) / L0 * e;
    x0 -= ex; z0 -= ez; x1 += ex; z1 += ez; const L = L0 + 2 * e;   /* (each side a little longer: the corners close) */
    const ops = [{ at: L / 2, w: 0.35, y: 3.2, h: 1.6 }];   /* an arrow slit low */
    if (doors.some(d => near(d, side(k)))) ops.push({ at: L / 2 + (0), w: 2.4, y: WY, h: 2.6, arch: true }); else ops.push({ at: L / 2, w: 0.4, y: WY + 0.9, h: 1.7 });
    if (gnd !== null && near(gnd, side(k))) { ops.length = 0; ops.push({ at: L / 2, w: 2.0, y: 0, h: 2.5, arch: true }); ops.push(doors.some(d => near(d, side(k))) ? { at: L / 2, w: 2.4, y: WY, h: 2.6, arch: true } : { at: L / 2, w: 0.4, y: WY + 0.9, h: 1.7 }); }
    /* the polygon's side runs along local -z for angle 0 */
    wall72(T, x0, z0, x1, z1, -0.8, H + 0.8, th, STONE72, ops.map(q => Object.assign({}, q, q.y > 0 ? { y: q.y + 0.8 } : { y: 0, h: q.h + 0.8 })), { R });
  }
  /* v2.20: a battered foot (none across the courtyard door), a string course at the wall-walk, a corbel table under a band at the eaves, a bell-cast slate roof */
  octFoot20(T, Ro, N, 1.1, -0.8, 2.6, scl(STONE72, 0.9), R, k => gnd !== null && near(gnd, side(k)));
  oct20(T, Ro, N, 0.24, WY - 0.38, WY - 0.06, STONE72D, R);
  for (let k = 0; k < N; k++) { const a = side(k), nx = Math.cos(a), nz = -Math.sin(a), tx = Math.sin(a), tz = Math.cos(a);
    for (const t of [-1.2, 0, 1.2]) for (const [d, y0, y1] of [[0.62, H - 0.35, H], [0.34, H - 0.7, H - 0.35]]) { const g = new THREE.BoxGeometry(0.4, y1 - y0, d); g.rotateY(a + Math.PI / 2); g.translate(nx * (Ro + d / 2) + tx * t, (y0 + y1) / 2, nz * (Ro + d / 2) + tz * t); addGeo72(T, g, STONE72, { R }); } }
  oct20(T, Ro, N, 0.72, H, H + 1.0, STONE72, R);
  const SL = [0.3, 0.32, 0.45], yR = H + 1.0;
  { const g = new THREE.CylinderGeometry(Rv + 0.3, Rv + 1.05, 1.0, N); g.rotateY(Math.PI / N); g.translate(0, yR + 0.5, 0); addGeo72(T, g, scl(SL, 0.9), { vary: 0.05, R }); }
  { const g = new THREE.ConeGeometry(Rv + 0.3, 6.2, N); g.rotateY(Math.PI / N); g.translate(0, yR + 1.0 + 3.1, 0); addGeo72(T, g, SL, { vary: 0.05, R }); }
  addFlag69(T.x, T.y + yR + 7.2, T.z, 3.5, 2.2, 1.4, [0.62, 0.12, 0.16], 0.12, true);
  addCol({ t: 0, x: T.x, z: T.z, r: Ro + 0.7, top: T.y + yR + 7, bot: T.y + H, walk: false });
  /* floors: the ground, the wall-walk floor (a hole where the stair comes up) and the ceiling under the roof */
  const oct = (r, y0, h, col) => { const g = new THREE.CylinderGeometry(r, r, h, N); g.rotateY(Math.PI / N); g.translate(0, y0 + h / 2, 0); addGeo72(T, g, col, { vary: 0.04, R }); };
  oct(Ro - th + 0.3, -0.4, 0.52, STONE72D); addCol({ t: 0, x: T.x, z: T.z, r: Ro - th, top: T.y + 0.12, bot: T.y - 0.4 });
  const Ri = Ro - th - 0.05, rn = 0.7, steps = 30, rise = WY / steps, wA = TAU / 16;
  /* the stair ends just before the free side (away from the wall-walk doors), so the floor round the doors is whole */
  let free = 0; { let sx = 0, sz = 0; for (const d of doors) { sx += Math.cos(d); sz += Math.sin(d); } free = hyp(sx, sz) > 0.1 ? Math.atan2(-sz, -sx) : doors[0] + Math.PI / 2; }
  /* the stair starts at the courtyard door */
  const HOLE = 2.4, aEnd = free + HOLE / 2, g0 = gnd !== null ? gnd : free + Math.PI, D0 = ((aEnd - g0) % TAU + TAU) % TAU + TAU, dA = D0 / (steps - 0.5), a0s = g0 - dA * 0.5;
  for (let i = 0; i < steps; i++) {
    const a = a0s + (i + 0.5) * dA, rm = (rn + Ri) / 2, top = rise * (i + 1), cx = Math.cos(a) * rm, cz = -Math.sin(a) * rm;
    const g = new THREE.BoxGeometry(Ri - rn, 0.3, dA * Ri + 0.08); g.rotateY(a); g.translate(cx, top - 0.15, cz); addGeo72(T, g, STONE72D, { vary: 0.06, R });
    for (let j = 0; j < 3; j++) { const r0 = rn + (Ri - rn) * j / 3, r1 = rn + (Ri - rn) * (j + 1) / 3, rc = (r0 + r1) / 2; col72(T, Math.cos(a) * rc, -Math.sin(a) * rc, (r1 - r0) / 2, dA * rc * 0.5 + 0.05, a, top - 0.5, top); }   /* (three pieces: narrow by the newel, wide by the wall, as the step is) */
  }
  { const g = new THREE.CylinderGeometry(rn, rn, WY + 0.2, 10); g.translate(0, (WY + 0.2) / 2, 0); addGeo72(T, g, STONE72D); addCol({ t: 0, x: T.x, z: T.z, r: rn, top: T.y + WY - 0.02, bot: T.y - 1 }); }
  /* the wall-walk floor: wedges, except the 3 over the stair's last turn */
  for (let k = 0; k < 16; k++) {
    const a = (k + 0.5) * wA, rel = angWrap(aEnd - a); if (rel > -0.05 && rel < HOLE) continue;
    const rm = (rn + Ri) / 2, cx = Math.cos(a) * rm, cz = -Math.sin(a) * rm, g = new THREE.BoxGeometry(Ri - rn + 0.2, 0.4, wA * Ri + 0.2); g.rotateY(a); g.translate(cx, WY - 0.2, cz); addGeo72(T, g, WALK72, { vary: 0.04, R });
    col72(T, cx, cz, (Ri - rn) / 2 + 0.1, wA * Ri * 0.5 + 0.1, a, WY - 0.4, WY);
  }
  addCol({ t: 0, x: T.x, z: T.z, r: rn + 0.05, top: T.y + WY, bot: T.y + WY - 0.4 });
  oct(Ri + 0.4, H - 0.3, 0.3, WOOD72D); addCol({ t: 0, x: T.x, z: T.z, r: Ri, top: T.y + H, bot: T.y + H - 0.3, walk: false });
  { const q = lpt(T, Math.cos(free) * 2.5, WY + 2.6, -Math.sin(free) * 2.5); TORCH15.push({ x: q.x, y: q.y, z: q.z }); }
  WORLD.towerLoot.push(lpt(T, Math.cos(free + Math.PI) * 2.2, WY + 0.1, -Math.sin(free + Math.PI) * 2.2));
  endBld74();
  WORLD.towers.push({ x: T.x, y: T.y, z: T.z, a: T.a, v72: { a0s, aEnd, dA, steps, rm: (rn + Ri) / 2, WY, doors, gnd, Ro } });
  GEO72.towers++;
}

/* ---------- the royal castle (v2.20: every room of it walked into — the keep, the gatehouse's chamber, the ranges in the bailey) ---------- */
function buildCastle72(p, R0) {
  const R = mulberry32((R0() * 2147483646 + 1) | 0);   /* (on its own dice: the city built after it keeps its own) */
  const o = { x: p.x, y: p.h, z: p.z, a: Math.round(R() * 4) * Math.PI / 2 + rnd(-0.2, 0.2) }, H = 60, WY = 12, TW = 5, y = p.h, cut = (lx, lz) => wp15(o, lx, lz);
  /* courtyard paving (north and the sides), gravel in the garden */
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) { if (j < 0 && Math.abs(i) <= 1) continue; const q = cut(i * 22, j * 22); decal(DEC_B, q[0], q[1], 12, 0.52, 0.5, 0.47, 0.35, 0, 2, 0.05); }
  /* the curtain wall: runs between the towers; a battered foot, a string course, ashlar, the parapet out on corbels, merlons with loops, a kerb inside */
  const runs = [[[-H, -H], [-12.5, -H]], [[12.5, -H], [H, -H]], [[H, -H], [H, 0]], [[H, 0], [H, H]], [[H, H], [-H, H]], [[-H, H], [-H, 0]], [[-H, 0], [-H, -H]]];
  const Rt = 5.4;
  for (const [[ax, az], [bx, bz]] of runs) {   /* (each run in stretches of about 20 m, each its own building: one fades, not the whole side) */
    const L = hyp(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, r0 = Rt - 0.6, r1 = L - (Rt - 0.6), north = az === H && bz === H, th0 = Math.atan2(-uz, ux);
    let nseg = Math.max(1, Math.round((r1 - r0) / 20)); if (north && nseg % 2 === 0) nseg++;   /* (an odd number on the north side: the postern in the middle one) */
    for (let sg = 0; sg < nseg; sg++) {
      const s0 = r0 + (r1 - r0) * sg / nseg, s1 = r0 + (r1 - r0) * (sg + 1) / nseg, x0 = ax + ux * s0, z0 = az + uz * s0, x1 = ax + ux * s1, z1 = az + uz * s1, ln = s1 - s0;
      const ops = north && sg === (nseg - 1) / 2 ? [{ at: ln / 2, w: 3.2, y: 0, h: 3.4, arch: true }] : [];   /* a postern in the north wall */
      const nx = -uz, nz = ux, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, out = (mx * nx + mz * nz) > 0 ? 1 : -1, wm = lpt(o, mx, 0, mz);
      beginBld74('wall', { x: wm.x, y: o.y, z: wm.z, a: o.a + th0 }, [{ b: [-ln / 2, ln / 2, -1.5, WY + 2.4, -TW / 2 - 1.3, TW / 2 + 1.3] }]);
      wall72(o, x0, z0, x1, z1, -1.5, WY + 1.5, TW, STONE72, ops, { R });
      const W = line20(x0, z0, x1, z1), nO = out * TW / 2, holes = ops.map(q => ({ a: q.at - q.w / 2, b: q.at + q.w / 2, y0: -1.5, y1: -1.5 + q.h + q.w / 2 }));
      for (const [a, b] of runs20(ln, holes, 0.3)) batter20(o, W, a, b, nO, out, -1.5, 2.6, 1.2, scl(STONE72, 0.9), R);
      { const [a, b] = fn20(nO, out, 0, 0.2); strip20(o, W, 0, ln, a, b, WY - 3.5, WY - 3.2, STONE72D, R); }
      ashlar20(o, W, 0.3, ln - 0.3, nO, out, 2.7, WY - 3.6, STONE72, R, 0.16, holes); ashlar20(o, W, 0.3, ln - 0.3, -nO, -out, 0.1, WY - 0.5, STONE72, R, 0.08, holes);
      if (ops.length) { dress20(o, W, ops, -1.5, nO, out, STONE72D, R); dress20(o, W, ops, -1.5, -nO, -out, STONE72D, R); }
      { const g = new THREE.BoxGeometry(ln, 0.12, TW - 0.4); g.rotateY(th0); g.translate(mx, WY, mz); addGeo72(o, g, WALK72, { vary: 0.03, R }); }
      const po = (TW / 2 - 0.3) * out, pi = -(TW / 2 - 0.4) * out, [pa, pb] = fn20(nO, out, -0.6, 0.45);
      strip20(o, W, 0, ln, pa, pb, WY - 0.6, WY + 1.2, STONE72, R); col72(o, mx + nx * po, mz + nz * po, ln / 2, 0.3, th0, WY, WY + 1.2, { walk: false });
      corbels20(o, W, 0.3, ln - 0.3, nO, out, WY - 0.6, 1.15, STONE72D, R);
      for (let s = 1.0; s < ln - 0.8; s += 2.2) { strip20(o, W, s - 0.55, s + 0.55, pa, pb, WY + 1.2, WY + 2.0, STONE72, R); const [la, lb] = fn20(nO, out, 0.45, 0.48); strip20(o, W, s - 0.06, s + 0.06, la, lb, WY + 1.28, WY + 1.88, [0.1, 0.09, 0.1], R); }
      { const g = new THREE.BoxGeometry(ln, 0.25, 0.5); g.rotateY(th0); g.translate(mx + nx * pi, WY + 0.12, mz + nz * pi); addGeo72(o, g, STONE72D, { R }); }   /* (no rail: the stairs come up there) */
      /* torches along the walk */
      for (let s = 8; s < ln - 4; s += 16) { const q = lpt(o, x0 + ux * s + nx * pi * 0.8, WY + 1.4, z0 + uz * s + nz * pi * 0.8); TORCH15.push({ x: q.x, y: q.y, z: q.z }); lbox({ x: q.x, y: o.y, z: q.z, a: 0 }, -0.12, 0.12, WY + 0.4, WY + 1.2, -0.12, 0.12, WOOD72D, {}, false); lbox({ x: q.x, y: o.y, z: q.z, a: 0 }, -0.2, 0.2, WY + 1.2, WY + 1.55, -0.2, 0.2, [1, 0.62, 0.25], { e: 1 }, false); }
      endBld74();
    }
  }
  /* the gatehouse: a passage under the raised portcullis, its gates swung back; a chamber over it (the winch) under a slate roof; the arms over the arch */
  { const gm = lpt(o, 0, 0, -H), D = (TW + 1) / 2, zo = -H - D, zi = -H + D, IRON = [0.2, 0.2, 0.22];
    const U = beginBld74('gate', { x: gm.x, y: o.y, z: gm.z, a: o.a }, [{ b: [-8, 8, -1.5, WY + 7.6, -D - 1.3, D + 1.3] }], [{ b: [-7.1, 7.1, WY + 0.1, WY + 4.4, -D + 0.8, D - 0.8] }]);
    wall72(o, -8, -H, 8, -H, -1.5, WY + 1.5, TW + 1, STONE72D, [{ at: 8, w: 6.5, y: 0, h: 6.0, arch: true }], { R });
    lbox(o, -8, 8, WY, WY + 0.12, -H - TW / 2, -H + TW / 2, WALK72, {}, false);
    const W = line20(-8, -H, 8, -H);   /* (its left, +n, the courtyard) */
    batter20(o, W, 0, 4.4, -D, -1, -1.5, 2.6, 1.2, scl(STONE72D, 0.92), R); batter20(o, W, 11.6, 16, -D, -1, -1.5, 2.6, 1.2, scl(STONE72D, 0.92), R);
    ashlar20(o, W, 0.3, 15.7, -D, -1, 2.7, WY - 1.0, STONE72D, R, 0.18, [{ a: 4.75, b: 11.25, y0: -1.5, y1: 7.9 }, { a: 6.6, b: 9.4, y0: 8.2, y1: 10.8 }]);
    corbels20(o, W, 0.8, 15.2, -D, -1, WY - 0.2, 1.1, STONE72D, R);
    { const [a, b] = fn20(-D, -1, 0, 0.32); strip20(o, W, 0, 16, a, b, WY - 0.2, WY + 0.4, STONE72D, R); }
    /* the arms over the arch: a red shield, a gold lozenge; banners either side */
    { const [a, b] = fn20(-D, -1, 0, 0.2), [c, d] = fn20(-D, -1, 0.2, 0.26); prism20(o, W, [[6.9, 10.6], [9.1, 10.6], [9.1, 9.3], [8, 8.4], [6.9, 9.3]], a, b, [0.6, 0.11, 0.14], R); prism20(o, W, [[8, 10.3], [8.5, 9.6], [8, 8.9], [7.5, 9.6]], c, d, [0.86, 0.66, 0.24], R, 0.1); }
    for (const s of [2.4, 13.6]) banner20(o, W, s, -D, -1, WY - 1.1, 1.7, 5.6, R);
    /* the portcullis, raised: its teeth hang in the arch */
    const zp = zo + 0.7;
    for (let x = -3.05; x <= 3.06; x += 0.55) { lbox(o, x - 0.06, x + 0.06, 4.3, 8.2, zp - 0.06, zp + 0.06, IRON, {}, false); lbox(o, x - 0.035, x + 0.035, 4.0, 4.3, zp - 0.035, zp + 0.035, IRON, {}, false); }
    for (const yy of [4.6, 5.4, 6.2, 7.0, 7.8]) lbox(o, -3.2, 3.2, yy - 0.05, yy + 0.05, zp - 0.05, zp + 0.05, IRON, {}, false);
    col72(o, 0, zp, 3.25, 0.08, 0, 4.0, 8.2);
    /* the gates, swung back against the passage's sides; lanterns */
    for (const sx of [-1, 1]) { const a = sx * 3.03, b = sx * 3.25; lbox(o, Math.min(a, b), Math.max(a, b), 0, 4.3, zo + 1.3, zo + 4.5, WOOD72D, { vary: 0.05 });
      for (const yy of [0.9, 2.2, 3.5]) { const c = sx * 2.98; lbox(o, Math.min(a, c), Math.max(a, c), yy, yy + 0.12, zo + 1.4, zo + 4.4, IRON, {}, false); }
      sconce20(o, sx * 3.25, 3.4, -H + 1.6, -sx, 0); }
    /* the chamber: its outer wall (arrow loops) and inner (windows), the towers its ends; the slate roof */
    wall72(o, -7.1, zo + 0.4, 7.1, zo + 0.4, WY - 0.2, 4.7, 0.8, STONE72D, [-4.5, -1.5, 1.5, 4.5].map(x => ({ at: x + 7.1, w: 0.28, y: 1.1, h: 1.5 })), { R });
    wall72(o, -7.1, zi - 0.4, 7.1, zi - 0.4, WY - 0.2, 4.7, 0.8, STONE72D, [-3.5, 3.5].map(x => ({ at: x + 7.1, w: 1.1, y: 1.1, h: 1.3, arch: true })), { R });
    growBld74(U, roof74(o, -7.1, 7.1, zo, zi, WY + 4.5, 0.85, 'slate', WOOD72D, STONE72D, 0.8, R, true, []));
    /* the winch: a drum on two posts, its chains down to the portcullis; a table; a rack */
    { const g = new THREE.CylinderGeometry(0.42, 0.42, 3.0, 10); g.rotateZ(Math.PI / 2); g.translate(0, WY + 1.3, zo + 1.4); addGeo72(o, g, WOOD72, { R });
      for (const sx of [-1, 1]) { lbox(o, sx * 1.75 - 0.15, sx * 1.75 + 0.15, WY, WY + 1.8, zo + 1.25, zo + 1.55, WOOD72D); lbox(o, sx * 0.9 - 0.04, sx * 0.9 + 0.04, WY + 0.1, WY + 1.3, zo + 1.36, zo + 1.44, IRON, {}, false); }
      lbox(o, 1.55, 1.65, WY + 0.4, WY + 2.2, zo + 1.36, zo + 1.44, WOOD72D, {}, false); lbox(o, 1.55, 1.65, WY + 1.24, WY + 1.36, zo + 0.5, zo + 2.3, WOOD72D, {}, false); }
    table72(o, 3.8, -H + 1.1, WY, 1.8, 0.9, 2); rack20(o, -4.6, zi - 0.8, WY, 2.2, 0, -1, R);
    sconce20(o, 0, WY + 2.4, zi - 0.8, 0, -1);
    WORLD.towerLoot.push(Object.assign(lpt(o, -4.4, WY + 0.15, -H - 0.6), { tier: 1, p: 0.6 }));
    endBld74(); }
  /* towers: corners, the middle of the east and west walls, two at the gate. */
  const ang = (dx, dz) => Math.atan2(-dz, dx);
  const tw = [[-H, -H], [H, -H], [H, H], [-H, H], [H, 0], [-H, 0], [-12.5, -H], [12.5, -H]];
  const tws = [];   /* (kept: the way out of each for rivals, towerWay22) */
  for (const [tx, tz] of tw) {
    const d = [];
    if (Math.abs(tx) === H && Math.abs(tz) === H) { d.push(ang(-Math.sign(tx), 0), ang(0, -Math.sign(tz))); }
    else if (Math.abs(tx) === H) d.push(ang(0, 1), ang(0, -1));
    else d.push(ang(Math.sign(tx), 0), ang(-Math.sign(tx), 0));
    const gnd = Math.abs(tz) === H && Math.abs(tx) < H ? ang(0, 1) : ang(-Math.sign(tx) * (Math.abs(tx) === H ? 1 : 0), -Math.sign(tz) * (Math.abs(tz) === H ? 1 : 0));
    tower72(o, tx, tz, WY, d, gnd, R); tws.push({ x: tx, z: tz, g: gnd });
  }
  /* stone stairs up to the walk from the courtyard: two on each long side, one at the north wall */
  for (const sx of [-1, 1]) for (const z0 of [-34, 28]) { const x = sx * (H - TW / 2 - 1.5); flight72(o, x, z0, z0 + (z0 < 0 ? -1 : 1) * 19.5, 2.8, 0, WY, STONE72D, false); }
  flightX72(o, H - TW / 2 - 1.5, -30, -10.5, 2.8, 0, WY, STONE72D, false);
  /* the keep, the ranges along the curtain wall, the north yard, the garden between the gate and the keep */
  keep20(o, R);
  range20(o, 52.5, -18, 0, 'barracks', 24, R); range20(o, 52.5, 15, 0, 'store', 18, R);
  range20(o, -52.5, -19, Math.PI, 'smithy', 22, R); range20(o, -52.5, 16, Math.PI, 'stables', 20, R);
  yard20(o, H, R);
  garden72(o, -H + TW / 2 + 2, -KEEP20.Z - 2, R);
  p.r = 112; p.castle72 = { o, H, WY, KX: KEEP20.X, KZ: KEEP20.Z, tw: tws };
}
/* ---------- v2.20: the keep, a donjon to live in (after the White Tower, Hedingham, Dover's great tower) ---------- */
/* two floors round a great hall that rises through both; a walkable roof round the hall's slate roof; four turrets on the corners.
   ground: vestibule, hall, kitchen, pantry, armory, guard room, chapel, two stair halls (each with its own door out);
   upper: the long gallery and the map room (both look down into the hall), library, solar, bedchamber, treasury, two landings; the roof stair in the map room */
const KEEP20 = { X: 28, Z: 22, T: 2, Y1: 5.6, Y2: 11.4, HX: 12, HZ: 14, HT: 1.4, HH: 14.6, P: 0.8 };
function keep20(o, R) {
  const { X, Z, T, Y1, Y2, HX, HZ, HT, HH, P } = KEEP20, XO = X + T / 2, xi = X - T / 2, zi = Z - T / 2, hx = HX + HT / 2, hz = HZ + HT / 2, S1 = Y1 - 0.6, S2 = Y2 - 0.6;
  const door = (at, w, A, base) => ({ at, w, y: 0, h: A - base - w / 2, arch: true }), win = (at, w, sill, A, base) => ({ at, w, y: sill - base, h: A - sill - w / 2, arch: true });
  const loot = (lx, ly, lz, tier, p) => WORLD.towerLoot.push(Object.assign(lpt(o, lx, ly, lz), { tier, p }));
  const RED = [0.55, 0.12, 0.15], GOLD = [0.85, 0.66, 0.26], IRON = [0.2, 0.2, 0.22], FL = [0.46, 0.36, 0.26], ROOF = [0.46, 0.44, 0.45];
  const U = beginBld74('keep', o, [{ b: [-XO - 0.6, XO + 0.6, -0.5, Y2 + 2.3, -Z - T / 2 - 0.6, Z + T / 2 + 0.6] }],
    [{ b: [-HX + HT / 2, HX - HT / 2, -0.45, HH - 0.3, -HZ + HT / 2, HZ - HT / 2] }, { b: [-xi, xi, -0.45, S1 + 0.3, -zi, zi] }, { b: [-xi, xi, S1 + 0.3, S2, -zi, zi] }]);   /* (the hall first: both floors high) */
  /* ---------- the outer walls, up to the parapet: doors, windows on both floors; plinth, string course, pilasters, ashlar, a corbelled band and merlons ---------- */
  const wH = Y2 + 1.7, ax = x => x + XO, az = z => z + zi, gW = at => win(at, 1.2, 1.5, 4.0, -0.5), uW = at => win(at, 1.2, 6.7, 9.6, -0.5);
  const OW = [
    [-XO, -Z, XO, -Z, -1, [door(ax(0), 3.6, 4.6, -0.5)].concat([-7, 7, -17, 17, -23, 23].map(x => gW(ax(x))), [-6, 0, 6, -17, 17, -23, 23].map(x => uW(ax(x)))), [-20, -12, 12, 20]],
    [-XO, Z, XO, Z, 1, [door(ax(-6), 2.4, 4.0, -0.5), door(ax(-19.5), 2.2, 4.0, -0.5), door(ax(19.5), 2.2, 4.0, -0.5), win(ax(2), 1.3, 1.3, 4.6, -0.5), win(ax(7.5), 1.3, 1.3, 4.6, -0.5)].concat([-10, 10, -19.5, 19.5].map(x => uW(ax(x)))), [-24.5, -14.5, 14.5, 24.5]],
    [-X, -zi, -X, zi, 1, [door(az(-12), 2.2, 4.0, -0.5), gW(az(-18)), gW(az(-6)), win(az(2), 0.8, 2.6, 3.8, -0.5)].concat([-17, -8, 2, 13].map(z => uW(az(z)))), [-14.5, -2, 8, 17]],
    [X, -zi, X, zi, -1, [door(az(-12), 2.2, 4.0, -0.5), gW(az(-18)), gW(az(-6)), gW(az(2))].concat([-17, -8, 2, 13].map(z => uW(az(z)))), [-14.5, -2, 8, 17]]
  ];
  for (const [x0, z0, x1, z1, out, ops, but] of OW) {
    wall72(o, x0, z0, x1, z1, -0.5, wH, T, STONE72, ops, { R });
    const W = line20(x0, z0, x1, z1), n = out * T / 2, L = W.L, base = Math.abs(x0) === XO ? XO : zi, holes = ops.map(q => ({ a: q.at - q.w / 2, b: q.at + q.w / 2, y0: -0.5 + q.y, y1: -0.5 + q.y + q.h + q.w / 2 }));
    dress20(o, W, ops, -0.5, n, out, STONE72D, R);
    for (const [a, b] of runs20(L, holes, 0.25)) { const [p, q] = fn20(n, out, 0, 0.28); strip20(o, W, a, b, p, q, -0.5, 0.7, scl(STONE72, 0.88), R, true); }   /* the plinth */
    { const [a, b] = fn20(n, out, 0, 0.16); strip20(o, W, 0, L, a, b, S1 + 0.05, S1 + 0.35, STONE72D, R); }   /* the string course at the upper floor */
    for (const c of but) { const [a, b] = fn20(n, out, 0, 0.42); strip20(o, W, c + base - 0.8, c + base + 0.8, a, b, -0.5, Y2 - 0.1, STONE72, R, true); }   /* pilasters */
    ashlar20(o, W, 0.4, L - 0.4, n, out, 0.75, S2, STONE72, R, 0.1, holes);
    { const [a, b] = fn20(n, out, 0, 0.32); strip20(o, W, 0, L, a, b, Y2 + 0.5, Y2 + 1.2, STONE72, R); }
    corbels20(o, W, 0.5, L - 0.5, n, out, Y2 + 0.5, 1.25, STONE72D, R);
    for (let s = 3.8; s < L - 3.6; s += 2.2) { const [a, b] = fn20(n, out, -0.9, 0.32); strip20(o, W, s - 0.55, s + 0.55, a, b, Y2 + 1.2, Y2 + 2.1, STONE72, R, { walk: false }); }
  }
  { const W = line20(-XO, -Z, XO, -Z); for (const x of [-3, 3]) banner20(o, W, ax(x), -T / 2, -1, Y2 - 0.9, 1.4, 5.6, R); }
  for (const sx of [-1, 1]) lamp72(o, sx * 3.2, -Z - T / 2 - 2.2, 2.4);
  /* ---------- the great hall's walls: through both floors, a clerestory over the roof ---------- */
  const hW = HH + 0.5, ah = x => x + HX - HT / 2, ahz = z => z + hz, arc = at => win(at, 2.8, Y1 + 0.95, 10.2, -0.5), cl = at => win(at, 1.0, Y2 + 0.8, HH - 0.5, -0.5);
  wall72(o, -HX + HT / 2, -HZ, HX - HT / 2, -HZ, -0.5, hW, HT, STONE72D, [door(ah(0), 4.0, 4.9, -0.5), arc(ah(-5)), arc(ah(5)), cl(ah(-6.5)), cl(ah(0)), cl(ah(6.5))], { R });
  wall72(o, -HX + HT / 2, HZ, HX - HT / 2, HZ, -0.5, hW, HT, STONE72D, [arc(ah(-5)), arc(ah(5)), cl(ah(-6.5)), cl(ah(0)), cl(ah(6.5))], { R });
  for (const sx of [-1, 1]) wall72(o, sx * HX, -hz, sx * HX, hz, -0.5, hW, HT, STONE72D, [door(ahz(2), 2.4, 4.2, -0.5), win(ahz(2), 1.6, Y1 + 0.95, 9.0, -0.5)].concat(sx < 0 ? [win(ahz(-9), 1.6, Y1 + 0.95, 9.0, -0.5)] : [], [-9, 0, 9].map(z => cl(ahz(z)))), { R });
  /* ---------- partitions: the ground floor's up to the floor above, the upper floor's on it ---------- */
  const pg = (x0, z0, x1, z1, ops) => wall72(o, x0, z0, x1, z1, -0.5, S1 + 0.5, P, STONE72D, ops, { R }), pu = (x0, z0, x1, z1, ops) => wall72(o, x0, z0, x1, z1, S1, S2 - S1, P, STONE72D, ops, { R });
  for (const sx of [-1, 1]) {
    pg(sx * HX, -zi, sx * HX, -hz, [door(3.5, 2.0, 3.9, -0.5)]); pg(sx * HX, hz, sx * HX, zi, sx < 0 ? [door(2.8, 2.0, 3.9, -0.5)] : []);
    pg(sx * xi, -3, sx * hx, -3, [door(7.5, 2.0, 3.9, -0.5)]); pg(sx * xi, 7, sx * hx, 7, [door(7.5, 2.0, 3.9, -0.5)]);
    pu(sx * HX, -zi, sx * HX, -hz, [door(3.5, sx > 0 ? 1.4 : 2.0, Y1 + 3.2, S1)]); pu(sx * HX, hz, sx * HX, zi, [door(2.8, 2.0, Y1 + 3.2, S1)]);
    pu(sx * xi, -3, sx * hx, -3, [door(7.5, sx > 0 ? 1.4 : 2.0, Y1 + 3.2, S1)]); pu(sx * xi, 7, sx * hx, 7, [door(xi - 16, 2.0, Y1 + 3.2, S1)]);
  }
  /* ---------- floors: flagstones; oak boards upstairs on beams (open over the two stairs); the roof (open over the roof stair) ---------- */
  lbox(o, -xi, xi, -0.4, 0.1, -zi, zi, [0.5, 0.47, 0.45], { vary: 0.03 });
  const sl = (x0, x1, z0, z1, y0, y1, col) => lbox(o, Math.min(x0, x1), Math.max(x0, x1), y0, y1, Math.min(z0, z1), Math.max(z0, z1), col, { vary: 0.03 });
  const rl = (x0, x1, z0, z1, y, col) => lbox(o, Math.min(x0, x1), Math.max(x0, x1), y, y + 1.0, Math.min(z0, z1), Math.max(z0, z1), col, {}, { walk: false });   /* (a rail round an opening) */
  for (const sx of [-1, 1]) {
    sl(sx * xi, sx * hx, -zi, 8.8, S1, Y1, FL); sl(sx * 24.2, sx * hx, 8.8, 19.0, S1, Y1, FL); sl(sx * xi, sx * hx, 19.0, zi, S1, Y1, FL);
    sl(sx * xi, sx * hx, -zi, zi, S2, Y2, ROOF);
    const jx = (a, b) => [Math.min(sx * a, sx * b), Math.max(sx * a, sx * b)];
    joists74(o, ...jx(xi, hx), -zi, 8.5, S1, WOOD72D); joists74(o, ...jx(24.2, hx), 8.5, 19.3, S1, WOOD72D); joists74(o, ...jx(xi, hx), 19.3, zi, S1, WOOD72D);
  }
  sl(-hx, hx, -zi, -hz, S1, Y1, FL); sl(-hx, hx, hz, zi, S1, Y1, FL);
  sl(-hx, hx, -zi, -hz, S2, Y2, ROOF); sl(-hx, -5, hz, zi, S2, Y2, ROOF); sl(6.0, hx, hz, zi, S2, Y2, ROOF); sl(-5, 6.0, hz, 18.4, S2, Y2, ROOF);
  /* ---------- stairs: up to each landing along the outer wall (a rail round the opening upstairs); to the roof along the map room's north wall ---------- */
  for (const sx of [-1, 1]) {
    flight72(o, sx * (xi - 1.3), 9.0, 19.0, 2.4, 0.1, Y1, STONE72D, false);   /* (its foot 1.6 m clear of the wall behind: room to turn onto it) */
    rl(sx * 24.2, sx * 24.4, 8.8, 19.0, Y1, WOOD72D); rl(sx * xi, sx * 24.2, 8.7, 8.9, Y1, WOOD72D);
  }
  flightX72(o, 19.7, -5, 6.0, 2.4, Y1, Y2, STONE72D, true);
  rl(-5, 6.0, 18.3, 18.5, Y2, STONE72D); rl(-5.2, -5.0, 18.3, zi, Y2, STONE72D);
  /* ---------- the great hall: the dais, the throne under its cloth of estate, the high table; long tables, benches; columns; back-to-back hearths; chandeliers; the open roof ---------- */
  lbox(o, -8, 8, 0.1, 0.45, 9.6, HZ - HT / 2, [0.42, 0.32, 0.24], { vary: 0.04 });
  lbox(o, -1.2, 1.2, 0.1, 0.14, -HZ + HT / 2, 9.6, RED, {}, false);
  lbox(o, -1.15, 1.15, 0.45, 1.0, 11.4, 12.5, RED); lbox(o, -1.15, 1.15, 1.0, 3.9, 12.3, 12.6, GOLD, { e: 0.12 }, false);
  for (const sx of [-1, 1]) lbox(o, sx > 0 ? 0.95 : -1.15, sx > 0 ? 1.15 : -0.95, 1.0, 1.6, 11.4, 12.4, GOLD, { e: 0.1 }, false);
  lbox(o, -2, 2, 0.45, 5.2, 13.12, 13.22, RED, {}, false); lbox(o, -2, 2, 5.0, 5.2, 11.0, 13.3, RED, {}, false);
  table72(o, 0, 10.3, 0.45, 6, 1.0, 0);
  for (const sx of [-1, 1]) {
    table72(o, sx * 4.4, -2.5, 0.1, 1.3, 13, 0); bench20(o, sx * 4.4 - 1.25, sx * 4.4 - 0.85, -8.5, 3.5, 0.1); bench20(o, sx * 4.4 + 0.85, sx * 4.4 + 1.25, -8.5, 3.5, 0.1);
    for (const lz of [-8.5, -2.5, 3.5]) column72(o, sx * 8.6, lz, 0.1, HH - 0.6, 0.55, STONE72D);
    fireplace20(o, sx * (HX - HT / 2), -7, 0.1, 3.0, -sx, 0, HH - 3);
    const Wh = line20(sx * HX, -hz, sx * HX, hz); for (const z of [-3.5, 6]) banner20(o, Wh, ahz(z), -HT / 2 * (sx < 0 ? 1 : -1), sx < 0 ? -1 : 1, 10.6, 1.5, 4.8, R);
    sconce20(o, sx * (HX - HT / 2), 3.2, 8.5, -sx, 0);
  }
  for (const z of [-10.5, -5.25, 0, 5.25, 10.5]) { lbox(o, -HX + HT / 2, HX - HT / 2, HH - 0.55, HH - 0.05, z - 0.22, z + 0.22, WOOD72D, {}, false); lbox(o, -0.18, 0.18, HH - 0.05, HH + 6.4, z - 0.18, z + 0.18, WOOD72D, {}, false); }
  for (const z of [-5.25, 5.25]) {
    const g = new THREE.TorusGeometry(1.4, 0.07, 4, 16); g.rotateX(Math.PI / 2); g.translate(0, 9.6, z); addGeo72(o, g, IRON);
    lbox(o, -0.04, 0.04, 9.6, HH - 0.55, z - 0.04, z + 0.04, IRON, {}, false);
    for (let k = 0; k < 8; k++) { const a = k * TAU / 8, cx = Math.cos(a) * 1.4, cz = z + Math.sin(a) * 1.4; lbox(o, cx - 0.05, cx + 0.05, 9.65, 9.95, cz - 0.05, cz + 0.05, [1, 0.85, 0.55], { e: 1 }, false); }
    const q = lpt(o, 0, 9.4, z); TORCH15.push({ x: q.x, y: q.y, z: q.z });
  }
  { const W = line20(-HX + HT / 2, -HZ, HX - HT / 2, -HZ); banner20(o, W, ah(0), HT / 2, 1, 11.2, 1.8, 5.0, R); }
  growBld74(U, roof74(o, -hx, hx, -hz, hz, HH, 0.55, 'slate', WOOD72D, STONE72D, HT, R, false));
  addFlag69(lpt(o, 0, 0, hz - 1).x, o.y + HH + 7.4, lpt(o, 0, 0, hz - 1).z, 5, 3.2, 2.0, [0.62, 0.12, 0.16], 0.12, true);
  loot(-3.0, 0.45, 12.4, 2, 0.5);
  /* ---------- the kitchen (west, by the vestibule): its hearth backs onto the hall's; tables, a cauldron, stores ---------- */
  fireplace20(o, -hx, -7, 0.1, 3.2, -1, 0, S1);
  { const g = new THREE.CylinderGeometry(0.55, 0.42, 0.62, 10); g.translate(-hx - 0.62, 0.43, -7); addGeo72(o, g, IRON); }
  table72(o, -20, -15, 0.1, 4.0, 1.3, 0); table72(o, -20, -9.2, 0.1, 4.0, 1.3, 0);
  for (const [x, z, b] of [[-25.6, -19.6, true], [-24.2, -19.7, false], [-25.7, -4.6, false], [-14.2, -19.8, false]]) crate15(...cut20(o, x, z), 0.95, R, b);
  sconce20(o, -xi, 3.0, -15, 1, 0); loot(-23, 0.1, -9.6, 1, 0.35);
  /* ---------- the pantry: barrels, crates, sacks ---------- */
  for (const [x, z, b] of [[-26, -1.8, true], [-26, -0.4, true], [-26, 4.3, false], [-24.6, 5.7, false], [-14.6, 5.6, true], [-13.6, -1.8, false]]) crate15(...cut20(o, x, z), 0.9, R, b);
  for (const [x, z] of [[-22, 5.8], [-21.2, 5.9], [-17.8, -2.0]]) lbox(o, x - 0.32, x + 0.32, 0.1, 0.72, z - 0.25, z + 0.25, [0.72, 0.62, 0.42], { vary: 0.1 }, false);
  sconce20(o, -23, 3.0, -2.6, 0, 1); loot(-17, 0.1, 1.5, 1, 0.35);
  for (const sx of [-1, 1]) sconce20(o, sx * 3.5, 3.2, -hz, 0, -1);   /* (the vestibule) */
  /* ---------- the stair halls: a bench, armour by the stair's foot ---------- */
  for (const sx of [-1, 1]) { bench20(o, sx * 14.0 - 0.3, sx * 14.0 + 0.3, 9, 12.5, 0.1); robe20(o, sx * 14.5, 14.6, 0.1, [0.32, 0.32, 0.36]); sconce20(o, sx * 16, 3.2, zi, 0, -1); loot(sx * 18.5, 0.1, 14.5, 1, 0.25); }
  /* ---------- the armory (east, by the vestibule): racks of staves, robes on stands, shields ---------- */
  rack20(o, 20, -zi, 0.1, 2.6, 0, 1, R); rack20(o, xi, -15.5, 0.1, 2.6, -1, 0, R); rack20(o, 15.4, -3.4, 0.1, 2.4, 0, -1, R); rack20(o, xi, -7.8, 0.1, 2.4, -1, 0, R);
  [[0.75, 0.22, 0.12], [0.18, 0.38, 0.7], [0.45, 0.35, 0.22], [0.82, 0.86, 0.8]].forEach((c, i) => robe20(o, i < 3 ? 22.4 + i * 1.5 : 25.4, i < 3 ? -4.6 : -19.8, 0.1, c));
  for (const z of [-12, -7]) { const g = new THREE.CylinderGeometry(0.6, 0.6, 0.1, 12); g.rotateZ(Math.PI / 2); g.translate(hx + 0.06, 2.6, z); addGeo72(o, g, z < -9 ? RED : [0.2, 0.3, 0.55]); }
  sconce20(o, 16, 3.2, -3.4, 0, -1); loot(21, 0.1, -9, 2, 1);
  /* ---------- the guard room: a table and stools, bunks, a hearth ---------- */
  table72(o, 19.5, 1.8, 0.1, 2.4, 1.2, 4); bed72(o, 25.6, -1.0, 0.1, true, R); bed72(o, 25.6, 4.2, 0.1, true, R);
  hearth72(o, 24, 6.6 - 0.35, 0.1, true); loot(15.5, 0.1, 5.2, 1, 0.4);
  /* ---------- the chapel: the altar at the east end, pews, stained glass in the north wall ---------- */
  lbox(o, 9.2, 11.1, 0.1, 1.15, 16.3, 19.4, STONE72); lbox(o, 9.1, 11.2, 1.15, 1.22, 16.2, 19.5, [0.92, 0.9, 0.84], {}, false);
  for (const z of [16.6, 19.0]) lbox(o, 10.0, 10.12, 1.22, 1.62, z - 0.06, z + 0.06, [1, 0.9, 0.6], { e: 1 }, false);
  lbox(o, 11.45, 11.55, 1.6, 3.4, 17.75, 17.95, GOLD, { e: 0.2 }, false); lbox(o, 11.45, 11.55, 2.6, 2.8, 17.25, 18.45, GOLD, { e: 0.2 }, false);
  for (const x of [-7.6, -4.6, -1.6, 1.4, 4.4]) bench20(o, x - 0.22, x + 0.22, 15.7, 19.6, 0.1, '-x');
  for (const [x, w] of [[2, 1.3], [7.5, 1.3]]) [[0.8, 0.15, 0.2], [0.2, 0.35, 0.85], [0.95, 0.75, 0.2], [0.25, 0.65, 0.35]].forEach((c, k) => { const x0 = x - w / 2 + (k % 2) * w / 2, y0 = 1.3 + Math.floor(k / 2) * 1.6; lbox(o, x0, x0 + w / 2, y0, y0 + 1.6, Z - 0.04, Z + 0.04, c, { e: 0.55 }, false); });
  sconce20(o, 11.6, 3.2, 15.5, -1, 0); loot(8.2, 0.1, 15.6, 2, 0.5);
  /* ---------- upstairs: the long gallery (looks into the hall through two arches) ---------- */
  for (const x of [-8.5, 8.5]) bench20(o, x - 1.4, x + 1.4, -20.9, -20.5, Y1, '-z');
  lbox(o, -10.5, 10.5, Y1, Y1 + 0.03, -18.6, -17.2, RED, {}, false);
  for (const x of [-9, 9]) { lbox(o, x - 0.9, x + 0.9, Y1 + 1.4, Y1 + 3.2, -hz - 0.08, -hz, GOLD, { e: 0.08 }, false); lbox(o, x - 0.75, x + 0.75, Y1 + 1.55, Y1 + 3.05, -hz - 0.1, -hz - 0.08, [0.22, 0.2, 0.28], {}, false); }
  sconce20(o, 0, Y1 + 2.6, -hz, 0, -1); loot(10, Y1, -18.2, 1, 0.3);
  /* ---------- the library: shelves on every wall, reading tables, a lectern and a globe ---------- */
  shelf72(o, -xi + 0.25, -12.5, Y1, 3.0, false); shelf72(o, -xi + 0.25, -4.9, Y1, 2.0, false); shelf72(o, -20, -zi + 0.25, Y1, 2.8, true); shelf72(o, -24.6, -3.4 - 0.25, Y1, 3.2, true, -1); shelf72(o, -hx - 0.25, -12.6, Y1, 3.0, false, -1);
  table72(o, -19.5, -12, Y1, 2.4, 1.2, 4);
  lbox(o, -15.1, -14.9, Y1, Y1 + 1.1, -6.1, -5.9, WOOD72D, {}, false); lbox(o, -15.4, -14.6, Y1 + 1.1, Y1 + 1.2, -6.4, -5.6, WOOD72, {}, false);
  { const g = new THREE.SphereGeometry(0.42, 8, 6); g.translate(-24.5, Y1 + 1.35, -7.5); addGeo72(o, g, [0.3, 0.5, 0.62]); lbox(o, -24.58, -24.42, Y1, Y1 + 0.95, -7.58, -7.42, WOOD72D, {}, false); }
  sconce20(o, -hx, Y1 + 2.4, -6, -1, 0); loot(-17, Y1, -6.2, 1, 0.5);
  /* ---------- the solar: the lord's bed under a canopy, a wardrobe, a desk, a rug, a hearth ---------- */
  bed72(o, -25.4, 4.6, Y1, true, R); for (const [x, z] of [[-26.4, 3.9], [-26.4, 5.3], [-24.4, 3.9], [-24.4, 5.3]]) lbox(o, x - 0.05, x + 0.05, Y1, Y1 + 2.3, z - 0.05, z + 0.05, WOOD72D, {}, false);
  lbox(o, -26.5, -24.3, Y1 + 2.3, Y1 + 2.42, 3.8, 5.4, RED, {}, false);
  lbox(o, -25.5, -24.0, Y1, Y1 + 2.3, -2.6, -1.9, WOOD72D, { vary: 0.05 }); hearth72(o, -xi + 0.35, -0.2, Y1, false);
  table72(o, -15.4, -0.8, Y1, 1.6, 0.9, 1); lbox(o, -21.5, -17.5, Y1, Y1 + 0.03, 0, 4, [0.45, 0.16, 0.2], {}, false);
  loot(-20, Y1, 1.6, 2, 0.6);
  /* ---------- the landings: a bench, armour ---------- */
  for (const sx of [-1, 1]) { bench20(o, sx * 14.0 - 0.3, sx * 14.0 + 0.3, 9.5, 12.5, Y1); robe20(o, sx * 16.0, 20.4, Y1, [0.3, 0.3, 0.35]);   /* (v2.22: along the north wall, clear of the stair head — it stood where you step off) */ sconce20(o, sx * 21, Y1 + 2.4, 7.4, 0, 1); }
  /* ---------- the map room: the war table, banners; the roof stair along its north wall; arches over the dais ---------- */
  table72(o, -1, 16.4, Y1, 5.0, 2.0, 0); lbox(o, -3.3, 1.3, Y1 + 0.82, Y1 + 0.85, 15.6, 17.2, [0.8, 0.72, 0.52], {}, false);
  for (const [x, z, c] of [[-2.2, 16.1, RED], [0.3, 16.8, [0.2, 0.3, 0.7]], [-0.8, 16.0, GOLD]]) lbox(o, x - 0.08, x + 0.08, Y1 + 0.85, Y1 + 1.05, z - 0.08, z + 0.08, c, { e: 0.2 }, false);
  sconce20(o, -11.6, Y1 + 2.4, 15.5, 1, 0); loot(-9, Y1, 19.3, 1, 0.5);
  /* ---------- the bedchamber: two beds, a hearth, a chest ---------- */
  bed72(o, 25.6, -1.2, Y1, true, R); bed72(o, 25.6, 3.6, Y1, true, R); hearth72(o, 24, -2.6 + 0.35, Y1, true); crate15(...cut20(o, 13.4, 5.6), 0.8, R, false, o.y + Y1);
  loot(16, Y1, 4.6, 1, 0.4);
  /* ---------- the treasury (in from the bedchamber and the gallery, by narrow doors): heaps of gold, coffers, the royal chest ---------- */
  for (const [x, z, r] of [[25.2, -19.6, 0.9], [23.4, -19.9, 0.6], [25.6, -16.4, 0.7], [14.2, -6.2, 0.6], [25.4, -5.2, 0.8]]) coins20(o, x, z, Y1, r);
  for (const [x, z] of [[14.0, -11], [14.0, -12.4], [26.0, -11.4]]) crate15(...cut20(o, x, z), 0.75, R, false, o.y + Y1);
  sconce20(o, xi, Y1 + 2.4, -12, -1, 0); loot(20, Y1, -12, 3, 1);
  /* ---------- the roof: four turrets on the corners, braziers ---------- */
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) turret20(o, sx * (X + 0.3), sz * (Z + 0.3), Y2, R, U);
  loot(-20, Y2, 0, 1, 0.3); loot(20, Y2, -8, 1, 0.3);
  endBld74();
}
const cut20 = (o, lx, lz) => wp15(o, lx, lz);
/* a turret on the keep's corner: corbelled out below the roof, slit windows, a slate cone and a flag (solid: the roof walk goes round it) */
function turret20(o, lx, lz, Y2, R, U) {
  const N = 8, ap = 2.5, Rv = ap / Math.cos(Math.PI / N), y0 = Y2 - 2.0, y1 = Y2 + 4.2, T = { x: lpt(o, lx, 0, lz).x, y: o.y, z: lpt(o, lx, 0, lz).z, a: o.a };
  const cy = (rt, rb, ya, yb, col) => { const g = new THREE.CylinderGeometry(rt, rb, yb - ya, N); g.rotateY(Math.PI / N); g.translate(0, (ya + yb) / 2, 0); addGeo72(T, g, col, { vary: 0.05, R }); };
  cy(Rv - 0.55, 1.1, y0, Y2 - 0.6, STONE72D); cy(Rv + 0.12, Rv - 0.55, Y2 - 0.6, Y2 + 0.2, STONE72D); cy(Rv, Rv, Y2 + 0.2, y1, STONE72); cy(Rv + 0.35, Rv + 0.35, y1, y1 + 0.6, STONE72D);   /* (corbelled out in two steps) */
  { const g = new THREE.ConeGeometry(Rv + 0.55, 4.4, N); g.rotateY(Math.PI / N); g.translate(0, y1 + 0.6 + 2.2, 0); addGeo72(T, g, [0.3, 0.32, 0.45], { vary: 0.05, R }); }
  for (let k = 0; k < N; k++) { const a = k * TAU / N, nx = Math.cos(a), nz = -Math.sin(a), q = lx * nx + lz * nz; if (q < 0) continue; const g = new THREE.BoxGeometry(0.14, 1.3, 0.06); g.rotateY(a + Math.PI / 2); g.translate(nx * (ap + 0.02), Y2 + 2.2, nz * (ap + 0.02)); addGeo72(T, g, [0.1, 0.09, 0.1]); }
  addCol({ t: 0, x: T.x, z: T.z, r: ap, top: T.y + y1 + 5, bot: T.y + y0 + 1 });
  addFlag69(T.x, T.y + y1 + 5.0, T.z, 2.5, 1.6, 1.0, [0.62, 0.12, 0.16], 0.12, true);
  growBld74(U, { b: [lx - ap - 0.7, lx + ap + 0.7, y0, y1 + 5.0, lz - ap - 0.7, lz + ap + 0.7] });
}
/* ---------- v2.20: the ranges against the curtain wall, inside the bailey (after Bodiam's and Raglan's): at (lx, lz) of the castle's frame, turned a;
   in its own frame the curtain wall is behind at x = +5, its front at x = -5, z along it (L m) ---------- */
function range20(oc, lx, lz, a, kind, L, R) {
  const c = lpt(oc, lx, 0, lz), o = { x: c.x, y: oc.y, z: c.z, a: oc.a + a }, xb = 5, xf = -5, z0 = -L / 2, z1 = L / 2, wh = 4.2, open = kind === 'smithy' || kind === 'stables';
  const loot = (x, y, z, tier, p) => WORLD.towerLoot.push(Object.assign(lpt(o, x, y, z), { tier, p }));
  const U = beginBld74(kind, o, [{ b: [xf - 0.7, xb, -0.5, wh + 4.4, z0 - 0.7, z1 + 0.7] }], [{ b: [xf + 0.35, xb - 0.1, -0.45, wh, z0 + 0.35, z1 - 0.35] }]);
  const st = scl(STONE72, 0.95);
  lbox(o, xf, xb, -0.3, 0.1, z0, z1, kind === 'stables' ? [0.5, 0.42, 0.28] : [0.48, 0.45, 0.42], { vary: 0.03 });
  for (const z of [z0, z1]) wall72(o, xf - 0.3, z, xb, z, -0.5, wh + 0.5, 0.6, st, [{ at: 5.3, w: 1.2, y: 1.9, h: 1.3, arch: true }], { R });
  if (open) {   /* an open front on oak posts */
    const n = Math.max(2, Math.round(L / 3.8)); for (let i = 0; i <= n; i++) { const z = z0 + 0.3 + (L - 0.6) * i / n; lbox(o, xf - 0.16, xf + 0.16, 0.1, wh, z - 0.16, z + 0.16, WOOD72D, { vary: 0.05 }); }
    lbox(o, xf - 0.2, xf + 0.2, wh - 0.45, wh, z0, z1, WOOD72D, {}, false);
  } else {
    const ops = kind === 'barracks' ? [{ at: L / 2 - 6, w: 1.6, y: 0, h: 2.7, arch: true }, { at: L / 2 + 6, w: 1.6, y: 0, h: 2.7, arch: true }].concat([-10, -2, 2, 10].map(z => ({ at: L / 2 + z, w: 1.0, y: 1.6, h: 1.2 })))
      : [{ at: L / 2, w: 2.6, y: 0, h: 3.0, arch: true }, { at: L / 2 - 5.5, w: 1.0, y: 1.6, h: 1.2 }, { at: L / 2 + 5.5, w: 1.0, y: 1.6, h: 1.2 }];
    wall72(o, xf, z0, xf, z1, -0.5, wh + 0.5, 0.6, st, ops, { R });
    dress20(o, line20(xf, z0, xf, z1), ops, -0.5, 0.3, 1, STONE72D, R);
  }
  growBld74(U, roof74(o, xf - 0.3, xb, z0 - 0.3, z1 + 0.3, wh, 0.72, kind === 'smithy' ? 'tile' : 'slate', WOOD72D, st, 0.6, R, false, [0, 1]));
  if (kind === 'barracks') {   /* bunks along the wall, a long table, racks by the doors, a hearth */
    for (let i = 0; i < 6; i++) bed72(o, xb - 1.15, z0 + 2.2 + i * (L - 4.4) / 5, 0.1, true, R);
    table72(o, -0.8, 0, 0.1, 1.3, 9, 0); bench20(o, -2.1, -1.7, -4.2, 4.2, 0.1); bench20(o, 0.1, 0.5, -4.2, 4.2, 0.1);
    rack20(o, xf + 0.3, -8, 0.1, 2.0, 1, 0, R); rack20(o, xf + 0.3, 8, 0.1, 2.0, 1, 0, R);
    hearth72(o, 0.5, z1 - 0.65, 0.1, true); sconce20(o, xf + 0.3, 3.0, 0, 1, 0);
    loot(-2.6, 0.1, -8, 1, 0.5); loot(-2.6, 0.1, 8.5, 1, 0.3);
  } else if (kind === 'store') {   /* the granary: sacks, crates, barrels */
    for (const [x, z, b] of [[3.6, -7.4, false], [3.6, -6.2, false], [2.4, -7.5, true], [3.7, 6.8, false], [2.5, 7.0, false], [3.6, 2.0, true], [3.6, 0.8, false]]) crate15(...cut20(o, x, z), 0.95, R, b);
    for (let i = 0; i < 8; i++) { const x = 1.0 + (i % 4) * 0.7, z = -2.2 + Math.floor(i / 4) * 0.6; lbox(o, x - 0.3, x + 0.3, 0.1, 0.75, z - 0.24, z + 0.24, [0.72, 0.62, 0.42], { vary: 0.1 }, false); }
    sconce20(o, xb - 0.1, 3.0, 4, -1, 0); loot(-1.5, 0.1, -4.5, 1, 0.4);
  } else if (kind === 'smithy') {   /* the forge and its hood, the anvil, a grindstone, the quench trough, racks */
    lbox(o, 2.4, 4.9, 0.1, 1.0, -4.0, -1.6, STONE72D, { vary: 0.06 }); lbox(o, 2.7, 4.6, 1.0, 1.12, -3.7, -1.9, [1, 0.42, 0.1], { e: 1 }, false);
    lbox(o, 2.6, 4.9, 2.4, 3.4, -4.1, -1.5, STONE72D, {}, false); lbox(o, 3.2, 4.4, 3.4, wh + 3.6, -3.4, -2.2, STONE72D, { vary: 0.05 });
    { const q = lpt(o, 3.6, 1.3, -2.8); FIRES16.push({ x: q.x, y: q.y, z: q.z, small: true }); TORCH15.push({ x: q.x, y: q.y + 0.6, z: q.z }); }
    lbox(o, 0.3, 0.9, 0.1, 0.62, -3.3, -2.7, WOOD72D); lbox(o, 0.15, 1.05, 0.62, 0.86, -3.2, -2.8, [0.25, 0.25, 0.28]); WORLD.forges.push(Object.assign(lpt(o, -0.4, 0.1, -3.0), { alive: true }));   /* the anvil on its stump (where you stand to mend your gear: 0395) */
    { const g = new THREE.CylinderGeometry(0.55, 0.55, 0.16, 12); g.rotateX(Math.PI / 2); g.translate(1.0, 0.85, 2.5); addGeo72(o, g, [0.62, 0.58, 0.5]); for (const dz of [-0.2, 0.2]) lbox(o, 0.9, 1.1, 0.1, 0.85, 2.5 + dz - 0.04, 2.5 + dz + 0.04, WOOD72D, {}, false); col72(o, 1.0, 2.5, 0.55, 0.25, 0, 0.1, 1.4); }
    lbox(o, 3.6, 4.7, 0.1, 0.7, 1.0, 3.4, WOOD72D); lbox(o, 3.7, 4.6, 0.6, 0.66, 1.1, 3.3, [0.22, 0.42, 0.55], { e: 0.15 }, false);
    rack20(o, xb - 0.1, 6.5, 0.1, 2.6, -1, 0, R); table72(o, 2.0, -7.5, 0.1, 2.2, 1.0, 0);
    loot(-1.8, 0.1, 6.0, 2, 0.6);
  } else {   /* stables: stalls of boards (they break), hay racks and troughs, hay */
    for (let z = z0 + 3.3; z < z1 - 1; z += 3.3) { const q = cut20(o, 1.6, z); piece15(q[0], o.y + 0.1, q[1], 6.6, 1.7, 0.12, o.a, PAL.wood, 'wood', 40, { kind: 'stable' }); }
    for (let z = z0 + 1.65; z < z1 - 1; z += 3.3) { lbox(o, 3.9, 4.6, 0.1, 0.7, z - 1.0, z + 1.0, WOOD72D); lbox(o, 4.0, 4.5, 0.6, 0.66, z - 0.9, z + 0.9, [0.85, 0.72, 0.35], {}, false); lbox(o, 4.6, 4.9, 1.6, 2.6, z - 1.2, z + 1.2, WOOD72D, {}, false); }
    for (const [x, z] of [[-2.8, -8.2], [-2.0, -8.4], [-2.4, -7.6]]) lbox(o, x - 0.6, x + 0.6, 0.1, 0.7, z - 0.32, z + 0.32, [0.86, 0.72, 0.36], { vary: 0.08 });
    loot(-2.4, 0.1, 7.5, 1, 0.3);
  }
  endBld74();
}
/* ---------- v2.20: the north yard: the well, a fenced training ground (dummies, archery butts), a cart, hay, firewood, crates ---------- */
function yard20(o, H, R) {
  const y = o.y, cut = (lx, lz) => wp15(o, lx, lz), WOOD = WOOD72, STRAW = [0.82, 0.7, 0.38];
  { const q = cut(-30, 34), gy = y, bb = bAt(q[0], q[1]); bb.push().t(q[0], gy - 0.2, q[1]).cyl(12, 1.6, 1.6, 1.1, PAL.stone).pop(); bb.push().t(q[0], gy + 0.6, q[1]).cyl(12, 1.3, 1.3, 0.02, [0.15, 0.35, 0.5], { cap1: true, e: 0.3 }).pop(); addCol({ t: 0, x: q[0], z: q[1], r: 1.65, top: gy + 0.9 });
    for (const sx of [-1, 1]) lbox(o, -30 + sx * 1.3 - 0.1, -30 + sx * 1.3 + 0.1, 0.9, 2.9, 33.9, 34.1, WOOD72D, {}, false); lbox(o, -31.4, -28.6, 2.9, 3.05, 33.85, 34.15, WOOD72D, {}, false);
    const g = new THREE.CylinderGeometry(0.16, 0.16, 2.4, 8); g.rotateZ(Math.PI / 2); g.translate(-30, 2.5, 34); addGeo72(o, g, WOOD); }
  /* the training ground: a knee-high rail fence (stepped over: a waist-high one caught rivals at its corners), a gate to the south; four dummies; two butts at the north end */
  const X0 = 12, X1 = 38, Z0 = 31, Z1 = 50, post = (x, z) => lbox(o, x - 0.08, x + 0.08, 0, 0.5, z - 0.08, z + 0.08, WOOD72D);
  for (const [ax, az, bx, bz, gap] of [[X0, Z0, X1, Z0, true], [X1, Z0, X1, Z1], [X1, Z1, X0, Z1], [X0, Z1, X0, Z0]]) {
    const L = hyp(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, runs = gap ? [[1.4, 25 - X0 - 1.9], [25 - X0 + 1.9, L - 1.4]] : [[1.4, L - 1.4]];
    for (const [s0, s1] of runs) {
      const n = Math.max(1, Math.round((s1 - s0) / 2.6)); for (let i = 0; i <= n; i++) { const t = s0 + (s1 - s0) * i / n; post(ax + ux * t, az + uz * t); }
      for (const yy of [0.22, 0.42]) { const xa = ax + ux * s0, xb = ax + ux * s1, za = az + uz * s0, zb = az + uz * s1; lbox(o, Math.min(xa, xb) - (ux ? 0 : 0.05), Math.max(xa, xb) + (ux ? 0 : 0.05), yy - 0.05, yy + 0.05, Math.min(za, zb) - (uz ? 0 : 0.05), Math.max(za, zb) + (uz ? 0 : 0.05), WOOD72D); }
    }
  }
  for (const [x, z] of [[17, 38], [21, 42], [17, 45], [25, 37]]) {
    lbox(o, x - 0.08, x + 0.08, 0, 1.95, z - 0.08, z + 0.08, WOOD72D, {}, false); lbox(o, x - 0.7, x + 0.7, 1.4, 1.5, z - 0.05, z + 0.05, WOOD72D, {}, false);
    const b = new THREE.CylinderGeometry(0.3, 0.34, 0.85, 8); b.translate(x, 1.0, z); addGeo72(o, b, STRAW, { vary: 0.08, R });
    const h = new THREE.SphereGeometry(0.22, 7, 5); h.translate(x, 1.72, z); addGeo72(o, h, STRAW);
    const q = cut(x, z); addCol({ t: 0, x: q[0], z: q[1], r: 0.36, top: y + 1.95 });
  }
  for (const x of [27, 33]) {
    for (const [r, c, d] of [[0.95, STRAW, 0.32], [0.72, [0.92, 0.9, 0.86], 0.34], [0.48, [0.7, 0.15, 0.15], 0.36], [0.22, [0.9, 0.75, 0.2], 0.38]]) { const g = new THREE.CylinderGeometry(r, r, d, 14); g.rotateX(Math.PI / 2); g.translate(x, 1.35, 48.6 - d / 2 + 0.16); addGeo72(o, g, c); }
    for (const dx of [-0.6, 0.6]) lbox(o, x + dx - 0.06, x + dx + 0.06, 0, 1.2, 48.9, 49.05, WOOD72D, {}, false);
    col72(o, x, 48.6, 0.95, 0.2, 0, 0, 2.3);
  }
  /* a cart, hay, firewood */
  { const cx = -12, cz = 45; lbox(o, cx - 0.8, cx + 0.8, 0.7, 1.15, cz - 1.5, cz + 1.5, WOOD, { vary: 0.06 }); for (const sx of [-1, 1]) { const g = new THREE.CylinderGeometry(0.62, 0.62, 0.12, 10); g.rotateZ(Math.PI / 2); g.translate(cx + sx * 0.92, 0.62, cz - 0.3); addGeo72(o, g, WOOD72D); lbox(o, cx + sx * 0.35 - 0.05, cx + sx * 0.35 + 0.05, 0.75, 0.85, cz + 1.5, cz + 3.3, WOOD72D, {}, false); }
    for (let i = 0; i < 3; i++) lbox(o, cx - 0.55, cx + 0.55, 1.15, 1.7, cz - 1.2 + i * 0.85, cz - 0.5 + i * 0.85, STRAW, { vary: 0.08 }, false); }
  for (const [x, z, h] of [[-43.5, 28.5, 2], [-41.8, 28.6, 1], [-43.4, 30.2, 1]]) for (let k = 0; k < h; k++) lbox(o, x - 0.6, x + 0.6, k * 0.6, k * 0.6 + 0.6, z - 0.32, z + 0.32, STRAW, { vary: 0.08 });
  { const cx = -32.5, cz = -16; for (let r = 0; r < 4; r++) for (let i = 0; i < 4 - r; i++) { const g = new THREE.CylinderGeometry(0.15, 0.15, 1.3, 6); g.rotateX(Math.PI / 2); g.translate(cx - (3 - r) * 0.16 + i * 0.32, 0.15 + r * 0.27, cz); addGeo72(o, g, [0.45, 0.32, 0.2], { vary: 0.12, R }); } col72(o, cx, cz, 0.7, 0.65, 0, 0, 1.15); }
  /* crates about the yard */
  for (let i = 0; i < 12; i++) { const lx = rnd(-H + 9, H - 9), lz = rnd(KEEP20.Z + 5, H - 8); if (lx > X0 - 2 && lx < X1 + 2 && lz > Z0 - 2) continue; const q = cut(lx, lz); if (blockedNear(q[0], q[1], 1.8)) continue; crate15(q[0], q[1], 0.9, R, R() < 0.35); }
}
/* the walled garden: gravel walks in a cross */
function garden72(o, z0, z1, R) {
  const cz = (z0 + z1) / 2, X0 = 22, Zh = (z1 - z0) / 2 - 1, gr = GRAVEL72;
  for (let z = z0 + 1; z < z1; z += 4) { const q = lpt(o, 0, 0, z); decal(DEC_B, q.x, q.z, 3.6, gr[0], gr[1], gr[2], 0.55, 0, 2, 0.05); }
  for (let x = -X0; x <= X0; x += 4) { const q = lpt(o, x, 0, cz); decal(DEC_B, q.x, q.z, 3.0, gr[0], gr[1], gr[2], 0.5, 0, 2, 0.05); }
  /* the fountain: a three.js lathe basin, a column and a bowl; the water glows faintly */
  { const pr = [[0, 0], [4.2, 0], [4.4, 0.25], [4.4, 0.85], [4.0, 0.9], [3.9, 0.35], [0, 0.35]].map(([a, b]) => new THREE.Vector2(a, b)), g = new THREE.LatheGeometry(pr, 20); g.translate(0, 0, cz); addGeo72(o, g, STONE72, { vary: 0.03, R });
    const w = new THREE.CylinderGeometry(3.9, 3.9, 0.05, 20); w.translate(0, 0.7, cz); addGeo72(o, w, [0.25, 0.5, 0.7], { e: 0.35 });
    const c = new THREE.CylinderGeometry(0.35, 0.5, 2.4, 10); c.translate(0, 1.2, cz); addGeo72(o, c, STONE72);
    const bp = [[0, 2.3], [1.4, 2.3], [1.6, 2.6], [1.5, 2.75], [0, 2.6]].map(([a, b]) => new THREE.Vector2(a, b)), b = new THREE.LatheGeometry(bp, 16); b.translate(0, 0, cz); addGeo72(o, b, STONE72);
    const wb = new THREE.CylinderGeometry(1.35, 1.35, 0.05, 16); wb.translate(0, 2.62, cz); addGeo72(o, wb, [0.3, 0.6, 0.8], { e: 0.45 });
    const q = lpt(o, 0, 0, cz); addCol({ t: 0, x: q.x, z: q.z, r: 4.4, top: o.y + 0.9 }); addCol({ t: 0, x: q.x, z: q.z, r: 0.5, top: o.y + 2.7 });
    FOUNTAINS97.push({ x: q.x, y: o.y + 2.68, z: q.z, r: 2.0 }); }
  /* four beds: a hedge round each (a gap on the walk side), flowers, a topiary ball, a cherry tree in the outer corner */
  const doors = WORLD.towers.filter(T => T.v72 && T.v72.gnd !== null).map(T => { const V = T.v72, p = wp15(T, Math.cos(V.gnd) * (V.Ro + 0.6), -Math.sin(V.gnd) * (V.Ro + 0.6)), dx = p[0] - o.x, dz = p[1] - o.z, c = Math.cos(o.a), s = Math.sin(o.a); return [dx * c - dz * s, dx * s + dz * c]; });   /* (the castle towers' courtyard doors, in the garden's frame) */
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const xa = sx * 5.5, xb = sx * X0, za = cz + sz * 5.0, zb = cz + sz * Zh, x0 = Math.min(xa, xb), x1 = Math.max(xa, xb), zz0 = Math.min(za, zb), zz1 = Math.max(za, zb), hh = 0.95, ht = 0.6;
    const gapX = (x0 + x1) / 2, gapZ = (zz0 + zz1) / 2;
    lbox(o, x0, gapX - 1.2, 0, hh, za - ht / 2, za + ht / 2, HEDGE72, { vary: 0.08 }); lbox(o, gapX + 1.2, x1, 0, hh, za - ht / 2, za + ht / 2, HEDGE72, { vary: 0.08 });
    /* the outer hedge leaves a way to a tower door it stood across */
    const door = doors.find(q => Math.abs(q[1] - zb) < ht / 2 + 1.2 && q[0] - 1.3 > x0 && q[0] + 1.3 < x1);
    if (door) { lbox(o, x0, door[0] - 1.3, 0, hh, zb - ht / 2, zb + ht / 2, HEDGE72, { vary: 0.08 }); lbox(o, door[0] + 1.3, x1, 0, hh, zb - ht / 2, zb + ht / 2, HEDGE72, {}); }
    else lbox(o, x0, x1, 0, hh, zb - ht / 2, zb + ht / 2, HEDGE72, { vary: 0.08 });
    lbox(o, xa - ht / 2, xa + ht / 2, 0, hh, zz0, gapZ - 1.2, HEDGE72, { vary: 0.08 }); lbox(o, xa - ht / 2, xa + ht / 2, 0, hh, gapZ + 1.2, zz1, HEDGE72, { vary: 0.08 });
    lbox(o, xb - ht / 2, xb + ht / 2, 0, hh, zz0, zz1, HEDGE72, { vary: 0.08 });
    for (let i = 0; i < 18; i++) { const p = lpt(o, x0 + 1.5 + R() * (x1 - x0 - 3), 0, zz0 + 1.5 + R() * (zz1 - zz0 - 3)); propFlower(p.x, terrainH(p.x, p.z), p.z, R, FLOWERS[(i + (sx > 0 ? 1 : 0) + (sz > 0 ? 2 : 0)) % FLOWERS.length]); }
    { const p = lpt(o, (x0 + x1) / 2 + sx * 3, 0, (zz0 + zz1) / 2); bAt(p.x, p.z).push().t(p.x, o.y, p.z).cyl(6, 0.12, 0.12, 0.8, PAL.trunk).pop(); bAt(p.x, p.z).push().t(p.x, o.y + 1.6, p.z).ico(1.0, [0.22, 0.48, 0.22], { vary: 0.1 }).pop(); addCol({ t: 0, x: p.x, z: p.z, r: 0.9, top: o.y + 2.5 }); }
    { const p = lpt(o, xb - sx * 3, 0, zb - sz * 3); bioStyle98(o.x, o.z).tree(p.x, terrainH(p.x, p.z), p.z, 0.9 + R() * 0.2, R); }
    /* a bench facing the fountain, a lantern at the bed's inner corner */
    { const bx = sx * 8.5, bz = cz + sz * 3.4; lbox(o, bx - 1.0, bx + 1.0, 0.42, 0.52, bz - 0.25, bz + 0.25, WOOD72, {}); lbox(o, bx - 1.0, bx + 1.0, 0.52, 1.0, bz + sz * 0.25 - 0.04, bz + sz * 0.25 + 0.04, WOOD72D, {}, false); for (const k of [-0.85, 0.85]) lbox(o, bx + k - 0.08, bx + k + 0.08, 0, 0.42, bz - 0.2, bz + 0.2, [0.3, 0.3, 0.32], {}, false); }
    lamp72(o, sx * 5.0, cz + sz * 4.4, 2.4);
  }
  /* the walk from the gate is lined with lanterns; outer gate flanked by royal banners & warm braziers */
  for (let z = z0 + 4; z < cz - 6; z += 8) for (const sx of [-1, 1]) lamp72(o, sx * 3.2, z, 2.4);
  for (const sx of [-1, 1]) {
    const fg = lpt(o, sx * 8.5, 0, -70.5), bg = lpt(o, sx * 5.2, 0, -67.2);
    addFlag69(fg.x, terrainH(fg.x, fg.z), fg.z, 7.0, 2.5, 1.6, bioStyle98(o.x, o.z).banner, 0.12, true);
    brazier97(bg.x, terrainH(bg.x, bg.z), bg.z, true);
  }
}
//# sourceURL=game/5-world/0990_v72_buildings-modelled-with-three-js.js
