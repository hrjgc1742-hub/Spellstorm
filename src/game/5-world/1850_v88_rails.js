/* ===== 1850_v88_rails.js · 5 World ===== */ 'use strict';
/* ===== Rails on the wall-walks ===== */
const RAIL88 = {
  on: true,
  bw: { t: 0.45, h: 1.1, mh: 0.8, crenel: 0.7 },   /* breastwork: thickness, height over the walk; merlons' height over it; crenel width */
  rail: { post: 0.14, h: 1.1, every: 1.6, top: [0.98, 1.1], mid: [0.5, 0.58], depth: 0.1, inset: 0.09, col: [0.27, 0.18, 0.11] },
  drop: 0.7,     /* the ground just inside the walk's edge more than this below it: a rail (a mage steps down 0.7 m at most) */
  probe: 0.45,   /* how far past the edge the ground is looked at */
  door: { mage: 0.84, pass: 0.08, hold: 0.06, inner: 1.5, outer: 0.55, t: 0.35 },   /* a mage's width; a doorway's way in at least this much wider */
  segs: [], parts: [], gaps: [], doors: [], tris: 0, bwTris: 0, cols: 0, warn: []
};

/* ---------- the battlements: a ring wall segment's breastwork and merlons (in the segment's frame: x along it, +z inward) ---------- */
/* the breastwork's extent along the segment, and its splayed return beside a ring tower's doorway onto the walk. */
function bwPlan88(seg) {
  const L = seg.len, d = seg.d, B = RAIL88.bw, D = RAIL88.door, o = { x: seg.x, z: seg.z, a: seg.a }, P = { x0: -L / 2, x1: L / 2, doors: [], splays: [] };
  for (const e of [-1, 1]) {
    const [px, pz] = l2w854(o, e * (L / 2 + 0.05), -d / 2 + B.t / 2);   /* (just past the piece's end, in the breastwork's line) */
    const S = STRUCT854.find(q => q.bp === 'Watchtower_Ring_A' && q.H && q.o && hyp(q.o.x - px, q.o.z - pz) < 11 && (() => { const [lx, lz] = w2l854(q.o, px, pz); return Math.abs(lx) < q.H.HW + D.inner + 0.3 && Math.abs(lz) < q.H.HW + 0.6; })());
    if (!S || Math.sign(w2l854(o, S.o.x, S.o.z)[0]) !== e) continue;   /* (the tower beyond this end, not behind a short segment's other end) */
    const H = S.H, side = w2l854(S.o, px, pz)[0] > 0 ? 1 : -1;
    if (!H.walkDoors || !(side > 0 ? H.walkE : H.walkW)) continue;   /* (a stub with no doorway: the breastwork runs to the tower's face) */
    const [za, zb] = H.walkDoors, Jo = [side * H.HW, za], Ji = [side * H.HW, zb], inT = (lx, lz) => w2l854(S.o, ...l2w854(o, lx, lz)), from = (lz, g) => { let x = e * L / 2; for (let k = 0; k < 400 && side * inT(x, lz)[0] < H.HW + g; k++) x -= e * 0.01; return x; };
    const xi = from(-d / 2 + B.t, D.inner);
    if (e < 0) P.x0 = Math.max(P.x0, xi); else P.x1 = Math.min(P.x1, xi);
    if (Math.abs(side * inT(e * (L / 2 - 0.25), -d / 2)[0] - H.HW) > 0.35) continue;   /* (a segment ending short of the face is only kept out of the way) */
    const xo = from(-d / 2, D.outer), A = [xo, -d / 2], Bq = [xi, -d / 2 + B.t], At = inT(A[0], A[1]);
    P.splays.push({ A, B: Bq });
    const pass = hyp(At[0] - Ji[0], At[1] - Ji[1]), hold = hyp(At[0] - Jo[0], At[1] - Jo[1]), rec = { tower: S.uid, side: side > 0 ? 'east' : 'west', end: e, pass, hold, ok: pass >= D.mage + D.pass && hold <= D.mage - D.hold };
    P.doors.push(rec); RAIL88.doors.push(rec); if (!rec.ok) RAIL88.warn.push('doorway ' + S.uid + ' ' + rec.side + ': way in ' + pass.toFixed(2) + ' m, gap to the drop ' + hold.toFixed(2) + ' m');
  }
  /* the merlons: as many as the segment had */
  const n = Math.max(1, Math.floor(L / 1.8)), s = (P.x1 - P.x0) / n; P.none = P.x1 - P.x0 < 0.3;
  P.merlons = []; for (let i = 0; i < n; i++) P.merlons.push([P.x0 + (i + 0.5) * s, Math.max(0.4, s - B.crenel)]);
  return P;
}
/* a splay's box in the segment's frame: its walk-side face on A–B, RAIL88.door.t thick outward */
function splay88(sp) {
  const [ax, az] = sp.A, [bx, bz] = sp.B, L = hyp(bx - ax, bz - az), ux = (bx - ax) / L, uz = (bz - az) / L, t = RAIL88.door.t;
  let nx = -uz, nz = ux; if (nz < 0) { nx = -nx; nz = -nz; }   /* (toward the walk: inward, +z) */
  return { cx: (ax + bx) / 2 - nx * t / 2, cz: (az + bz) / 2 - nz * t / 2, L, t, th: Math.atan2(-uz, ux) };
}
const WALLRING0_88 = COMP854.Wall_Ring_A.build;   /* (RAIL88.on false: the segment as 1570 builds it) */
comp854('Wall_Ring_A', ['tower'], (H, seg) => {
  if (!RAIL88.on) return WALLRING0_88(H, seg);
  const col = slot854('tower', STONE_T), B = RAIL88.bw, Pl = bwPlan88(seg), { x, y0, z, len: w, h, d, a } = seg, zc = -d / 2 + B.t / 2;
  const build = (b, cm) => {
    const c = cm ? scl(col, cm) : col, c2 = scl(c, 0.86), oz = -d / 2;
    b.push().t(x, y0, z).ry(a).box(w, h, d, c, { vary: 0.05 }).pop();
    /* v2.20: its outer face dressed — a stepped plinth, a string course, a corbelled band under the breastwork */
    b.push().t(x, y0, z).ry(a).t(0, 0, oz - 0.2).box(w, 1.3, 0.4, c2).pop(); b.push().t(x, y0 + 1.3, z).ry(a).t(0, 0, oz - 0.1).box(w, 0.5, 0.2, c2).pop();
    b.push().t(x, y0 + h - 1.6, z).ry(a).t(0, 0, oz - 0.07).box(w, 0.22, 0.14, c2).pop();
    b.push().t(x, y0 + h - 0.32, z).ry(a).t(0, 0, oz - 0.15).box(w, 0.32, 0.3, c).pop();
    for (let i = 0, n = Math.max(2, Math.floor(w / 1.4)); i < n; i++) b.push().t(x, y0 + h - 0.72, z).ry(a).t(-w / 2 + (i + 0.5) * w / n, 0, oz - 0.11).box(0.34, 0.4, 0.22, c2).pop();
    if (!Pl.none) b.push().t(x, y0 + h, z).ry(a).t((Pl.x0 + Pl.x1) / 2, 0, zc).box(Pl.x1 - Pl.x0, B.h, B.t, c).pop();
    for (const q of Pl.splays.map(splay88)) b.push().t(x, y0 + h, z).ry(a).t(q.cx, 0, q.cz).ry(q.th).box(q.L, B.h, q.t, c).pop();
    for (const [mx, mw] of Pl.merlons) if (Pl.none) for (let i = 0; i < 6; i++) b.vc(c, 0.05); else b.push().t(x, y0 + h + B.h, z).ry(a).t(mx, 0, zc).box(mw, B.mh, B.t, c, { vary: 0.05 }).pop();   /* (none left beside a doorway: the dice drawn all the same) */
  };
  const P = piece15(x, y0, z, w, h, d, a, col, 'stone', seg.hp, { build }), top = y0 + h, cs = Math.cos(a), sn = Math.sin(a), o = { x, z, a };
  const box = (x0, x1, z0, z1, bot, tp) => { const [cx, cz] = l2w854(o, (x0 + x1) / 2, (z0 + z1) / 2); RAIL88.cols++; return addCol({ t: 1, x: cx, z: cz, hw: (x1 - x0) / 2, hd: (z1 - z0) / 2, cs, sn, top: tp, bot, dyn: true, rail88: true }); };
  P.cs76 = [];
  if (!Pl.none) { P.cs76.push(box(Pl.x0, Pl.x1, -d / 2, -d / 2 + B.t, top - 0.3, top + B.h)); for (const [mx, mw] of Pl.merlons) P.cs76.push(box(mx - mw / 2, mx + mw / 2, -d / 2, -d / 2 + B.t, top, top + B.h + B.mh)); RAIL88.bwTris += 12; }
  for (const q of Pl.splays.map(splay88)) { const [cx, cz] = l2w854(o, q.cx, q.cz), aa = a + q.th; RAIL88.cols++; RAIL88.bwTris += 12; P.cs76.push(addCol({ t: 1, x: cx, z: cz, hw: q.L / 2, hd: q.t / 2, cs: Math.cos(aa), sn: Math.sin(aa), top: top + B.h, bot: top - 0.3, dyn: true, rail88: true })); }
  P.bw88 = Pl; seg.bw88 = Pl;   /* (the breastwork's box is new; the merlons replace the old ones, as many) */
  return P;
});

/* ---------- the railing: the town side and the free ends of every ring wall segment, from PLACE854.rings ---------- */
function railBox88(b, o, x0, x1, y0, y1, z0, z1, col) { b.push().t(o.x, o.y, o.z).ry(o.a).t((x0 + x1) / 2, y0, (z0 + z1) / 2).box(x1 - x0, y1 - y0, z1 - z0, col, { noBottom: true }).pop(); RAIL88.tris += 10; }
/* one straight stretch of railing from (x0, z0) to (x1, z1) in o's frame: posts, two rails, one collider */
function railRun88(b, o, x0, z0, x1, z1, cols) {
  const R = RAIL88.rail, L = hyp(x1 - x0, z1 - z0); if (L < 0.2) return;
  const ux = (x1 - x0) / L, uz = (z1 - z0) / L, th = Math.atan2(-uz, ux), q = { x: 0, y: 0, z: 0, a: o.a + th }, mx = (x0 + x1) / 2, mz = (z0 + z1) / 2, [wx, wz] = l2w854(o, mx, mz);
  q.x = wx; q.y = o.y; q.z = wz;   /* (the stretch's own frame: x along it from its middle) */
  const n = Math.max(1, Math.ceil(L / R.every)), p = R.post;
  for (let i = 0; i <= n; i++) { const s = -L / 2 + p / 2 + (L - p) * i / n; railBox88(b, q, s - p / 2, s + p / 2, 0, R.h, -p / 2, p / 2, R.col); }
  for (const [y0, y1] of [R.top, R.mid]) railBox88(b, q, -L / 2, L / 2, y0, y1, -R.depth / 2, R.depth / 2, scl(R.col, 1.08));
  RAIL88.cols++; cols.push(addCol({ t: 1, x: wx, z: wz, hw: L / 2, hd: p / 2, cs: Math.cos(q.a), sn: Math.sin(q.a), top: o.y + R.h, bot: o.y - 0.3, dyn: true, rail88: true }));
}
function rails88() {
  if (!RAIL88.on || !BLD) return;
  const R = RAIL88.rail, B = RAIL88.bw, W = RAIL88.drop;
  for (const ring of PLACE854.rings) for (const seg of ring.segs) {
    if (!seg.P || !seg.P.alive) continue;
    const L = seg.len, d = seg.d, y = seg.y0 + seg.h, o = { x: seg.x, y, z: seg.z, a: seg.a }, sm = (seg.s0 + seg.s1) / 2, zr = d / 2 - R.inset;
    const low = (lx, lz) => { const [px, pz] = l2w854(o, lx, lz); return groundAt(px, pz, y + 0.3) < y - W; };
    /* the ends: the span's own (where the next segment or a tower's face takes over) */
    const zm = (-d / 2 + B.t + zr) / 2, free = [-1, 1].map(e => low(e * (L / 2 + 0.45), zm));
    const xa = free[0] ? -L / 2 + R.inset : (ring.RW - zr) * Math.tan(seg.s0 - sm), xb = free[1] ? L / 2 - R.inset : (ring.RW - zr) * Math.tan(seg.s1 - sm);
    /* along the town edge: a rail where the ground just inside is more than a step down */
    const N = Math.max(2, Math.round((xb - xa) / 0.1)), need = []; for (let i = 0; i <= N; i++) need.push(low(xa + (xb - xa) * i / N, d / 2 + RAIL88.probe));
    const runs = []; let s0 = null;
    for (let i = 0; i <= N; i++) { const xx = xa + (xb - xa) * i / N; if (need[i] && s0 === null) s0 = xx; if ((!need[i] || i === N) && s0 !== null) { runs.push([s0, need[i] ? xx : xa + (xb - xa) * (i - 1) / N]); s0 = null; } }
    for (let k = runs.length - 1; k > 0; k--) if (runs[k][0] - runs[k - 1][1] < 0.6) { runs[k - 1][1] = runs[k][1]; runs.splice(k, 1); }   /* (a gap no mage fits through is no way down: closed) */
    const gaps = []; let at = xa; for (const r of runs) { if (r[0] - at > 0.05) gaps.push([at, r[0]]); at = r[1]; } if (xb - at > 0.05) gaps.push([at, xb]);
    const ci = chunkIdx(seg.x, seg.z), b = BLD[ci], n0 = b.n, rng0 = b.rng, cols = [];
    b.rng = mulberry32(88);   /* (no dice from the island's stream) */
    try {
      for (const [x0, x1] of runs) railRun88(b, o, x0, zr, x1, zr, cols);
      [-1, 1].forEach((e, k) => { if (free[k]) { const xe = e * (L / 2 - R.inset); railRun88(b, o, xe, -d / 2 + B.t, xe, zr + R.post / 2, cols); } });
    } finally { b.rng = rng0; }
    for (const [g0, g1] of gaps) { const p = l2w854(o, g0, zr), q = l2w854(o, g1, zr); RAIL88.gaps.push({ a: p, b: q, y, seg: RAIL88.segs.length }); }
    const part = { seg, ci, start: n0, count: b.n - n0, cols, alive: true, f: null, runs, gaps, free };
    if (part.count) part.f = b.f.slice(n0, b.n);
    seg.P.rail88 = part; RAIL88.parts.push(part); RAIL88.segs.push(seg);
  }
}
/* the railing goes with its segment, and comes back with it */
function railGone88(part) {
  if (!part.alive) return; part.alive = false;
  if (part.count) { if (ZERO15F.length < part.count) ZERO15F = new Float32Array(part.count * 2); upload15(part.ci, part.start, ZERO15F.subarray(0, part.count)); }
  for (const c of part.cols) removeCol(c);
}
/* the railings, before the chunks are made (finishChunks) */
function railsAll88() { try { rails88(); } catch (e) { RAIL88.warn.push('rails88: ' + (e && e.message)); } try { stairRails88(); } catch (e) { RAIL88.warn.push('stairRails88: ' + (e && e.message)); } }
/* ---------- a banister up each town's wall steps ---------- */
function stairRails88() {
  if (!RAIL88.on) return;
  const col = RAIL88.rail.col, H = 1.05, zo = 1.3;
  for (const S of WORLD.stairs88 || []) {
    const o = { x: S.x, y: S.y, z: S.z, a: S.a }, cs = Math.cos(S.a), sn = Math.sin(S.a), last = S.n - 3, tread = k => S.top - S.rise * k, X = k => -k * S.run;
    if (last < 1) continue;
    const box = (lx, lz, hx, hz, bot, top) => { const q = lpt(o, lx, 0, lz); RAIL88.cols++; addCol({ t: 1, x: q.x, z: q.z, hw: hx, hd: hz, cs, sn, top: S.y + top, bot: S.y + bot, walk: false, rail88: true }); };
    const beam = (lx0, ly0, lz0, lx1, ly1, lz1) => { const A = lpt(o, lx0, ly0, lz0), B = lpt(o, lx1, ly1, lz1), dx = B.x - A.x, dy = B.y - A.y, dz = B.z - A.z, L = hyp3(dx, dy, dz) || 1;
      bAt(A.x, A.z).push().t(A.x, A.y, A.z).ry(Math.atan2(dx, dz)).rx(Math.acos(clamp(dy / L, -1, 1))).cyl(4, 0.05, 0.05, L, col, { rot: Math.PI / 4 }).pop(); };
    const post = (lx, lz, k) => lbox(o, lx - 0.06, lx + 0.06, tread(k) - 0.02, tread(k) + H, lz - 0.06, lz + 0.06, col, {}, false);
    for (let k = 0; k <= last; k++) { box(X(k), zo - 0.08, S.run / 2 + 0.02, 0.08, tread(k) - 0.1, tread(k) + H); if (k % 2 === 0 || k === last) post(X(k), zo - 0.08, k); }
    for (const h of [H - 0.04, 0.55]) beam(X(0), tread(0) + h, zo - 0.08, X(last), tread(last) + h, zo - 0.08);   /* the top rail, the middle rail */
    const xe = S.run / 2 + 0.33;   /* across the top step's end toward the gate */
    post(xe, -1.2, 0); box(xe, 0.05, 0.06, 1.25, tread(0) - 0.1, tread(0) + H);
    for (const h of [H - 0.04, 0.55]) beam(xe, tread(0) + h, -1.2, xe, tread(0) + h, zo - 0.08);
    beam(xe, tread(0) + H - 0.04, zo - 0.08, X(0), tread(0) + H - 0.04, zo - 0.08); beam(xe, tread(0) + 0.55, zo - 0.08, X(0), tread(0) + 0.55, zo - 0.08);
    post(xe, zo - 0.08, 0);
  }
}
//# sourceURL=game/5-world/1850_v88_rails.js
