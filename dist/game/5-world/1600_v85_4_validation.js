/* ===== 1600_v85_4_validation.js · 5 World ===== */ 'use strict';
/* ===== Blueprints (5 of 6): validation, repair and the debug view ===== */
const ERR854 = { missing: 1, floating: 1, groundInRoom: 1, doorBuried: 1, doorStep: 1, stepsFloat: 1, doorBlocked: 1, wallThroughTower: 1, socket: 1, overlap: 1, bridgeEnd: 1 };
function issue854(S, type, part, x, z, v, note) {
  const I = { uid: S ? S.uid : '-', bp: S ? S.bp : '-', part: part || '-', type, x: Math.round(x * 10) / 10, z: Math.round(z * 10) / 10, v: Math.round(v * 100) / 100, note: note || '', error: !!ERR854[type] };
  if (S) S.issues.push(I); G.check854.issues.push(I); return I;
}
function check854() {
  G.check854 = { issues: [], repaired: [], n: STRUCT854.length, t: 0 }; const t0 = performance.now();
  for (const S of STRUCT854) { S.issues.length = 0; for (const m of S.missing) issue854(S, 'missing', m, S.o.x, S.o.z, 0, 'no such part or blueprint'); if (!BP854[S.bp]) issue854(S, 'missing', S.bp, S.o.x, S.o.z, 0, 'no such blueprint'); }
  if (G.matMissing854) for (const id of G.matMissing854) issue854(null, 'missing', id, 0, 0, 0, 'no such material');
  for (const S of STRUCT854) {
    const o = S.o, H = S.H, bp = BP854[S.bp];
    if (S.foot && !S.whole) {   /* the foundation against the ground: built by the placement to meet it (checked anyway) */
      const fp = S.fp, G0 = ground854(o, fp, 0.5), foot = o.y - S.foot.depth;
      if (foot - G0.lo > 0.05) issue854(S, 'floating', bp.foundation.comp, o.x, o.z, foot - G0.lo, 'the foundation stops above the ground');
      if (S.foot.drop > S.foot.maxDrop) issue854(S, 'floating', bp.foundation.comp, o.x, o.z, S.foot.drop, 'the ground falls ' + S.foot.drop.toFixed(1) + ' m under it (its foundation is for ' + S.foot.maxDrop + ' m)');
      for (const r of bp.rooms(H)) { const Gr = ground854(o, r, 0.5); if (Gr.hi > o.y + 0.05 + (S.bp.startsWith('House') ? 0.12 : 0.15)) { const [x, z] = l2w854(o, (r[0] + r[1]) / 2, (r[2] + r[3]) / 2); issue854(S, 'groundInRoom', 'Floor', x, z, Gr.hi - o.y, 'the ground through its floor'); } }
    }
    for (const q of S.sockets) {
      if (q.kind !== 'door') continue;
      const [x, z] = l2w854(o, q.x, q.z + q.dir * 0.9), g = terrainH(x, z), thr = o.y + q.floor, st = q.steps;
      if (g > thr + 0.1) issue854(S, 'doorBuried', 'door', x, z, g - thr, 'the ground outside above the threshold');
      else if ((!st || !st.n) && thr - g > 0.45) issue854(S, 'doorStep', 'door', x, z, thr - g, 'a drop with no steps');
      if (st && st.n) { const [fx, fz] = l2w854(o, q.x, q.z + q.dir * (st.n * st.run + 0.1)), gf = terrainH(fx, fz), bot = thr - st.drop - 0.5; if (bot - gf > 0.1) issue854(S, 'stepsFloat', 'Steps_Stone_A', fx, fz, bot - gf, 'the steps end above the ground'); }
      /* the clear zone: nothing solid at knee to head height but the structure's own (a crate or barrel there is taken away) */
      const zx0 = q.x - q.clear[0] / 2 + 0.25, zx1 = q.x + q.clear[0] / 2 - 0.25, za = q.z + q.dir * 0.4, zb = q.z + q.dir * q.clear[1];
      const seen = new Set();
      for (let lx = zx0; lx <= zx1 + 1e-6; lx += 0.4) for (let lz = Math.min(za, zb); lz <= Math.max(za, zb) + 1e-6; lz += 0.4) {
        const [px, pz] = l2w854(o, lx, lz);
        forCols(px, pz, 0.3, c => { if (seen.has(c) || c.gone || c.bld === S.U || (c.piece && c.piece.U === S.U)) return; if (c.top < thr + 0.3 || c.bot > thr + 1.6 || !insideCol(c, px, pz, 0.15)) return; seen.add(c); });
      }
      for (const c of seen) {
        const P = c.piece;
        if (P && (P.kind === 'crate' || P.kind === 'barrel') && !P.U) { pieceZero76(P); P.alive = false; P.out854 = true; removeCol(c); G.check854.repaired.push({ uid: S.uid, what: P.kind + ' taken out of the doorway', x: Math.round(P.x), z: Math.round(P.z) }); continue; }
        issue854(S, 'doorBlocked', 'door', c.x, c.z, 0, c.piece ? 'a ' + c.piece.kind : c.tree ? 'a tree' : c.bld ? 'part of ' + (c.bld.s854 ? c.bld.s854.uid : c.bld.kind) : 'a post (r ' + (c.r || 0).toFixed(2) + ')');
      }
    }
    if (S.pad && S.fp) {   /* a pad the place's own builder stands on */
      const fp = S.fp.map(v => v * 0.8), G0 = ground854(o, fp, Math.max(1, (fp[1] - fp[0]) / 16));
      if (Math.max(G0.hi - o.y, o.y - G0.lo) > 0.35 && S.kind !== 'landmark') issue854(S, 'padUneven', 'pad', o.x, o.z, Math.max(G0.hi - o.y, o.y - G0.lo), 'its ground is not level');
    }
    if (S.bridge) { const B = S.bridge; for (const [s, top] of [[-B.a, B.top[0]], [B.b, B.top[B.top.length - 1]]]) { const x = B.x + B.vx * s, z = B.z + B.vz * s, g = terrainH(x, z); if (Math.abs(top - g) > 0.6) issue854(S, 'bridgeEnd', 'Bridge_Slabs_A', x, z, top - g, 'the deck ends away from the bank'); } }
  }
  /* ring walls: no segment inside a tower; each joint level and at the face */
  for (const ring of PLACE854.rings) {
    for (const T of ring.towers) { const U = T.S, IN = U.H.IN;
      for (const sg of ring.segs) { if (hyp(sg.x - U.o.x, sg.z - U.o.z) > sg.len / 2 + 8) continue;
        for (let k = -0.5; k <= 0.5; k += 0.05) { const c = Math.cos(sg.a), s = Math.sin(sg.a), px = sg.x + k * sg.len * c, pz = sg.z - k * sg.len * s, [lx, lz] = w2l854(U.o, px, pz);
          if (Math.abs(lx) < IN - 0.05 && Math.abs(lz) < IN - 0.05) { issue854(U, 'wallThroughTower', 'Wall_Ring_A', px, pz, 0, 'a wall segment inside the tower'); break; } } } }
    for (const J of ring.joints) { const S = STRUCT854.find(q => q.uid === J.tower); if (!S) continue;
      if (!J.seg) { issue854(S, 'socket', J.side === 'east' ? 'wallE' : 'wallW', S.o.x, S.o.z, 0, 'no wall meets its ' + J.side + ' face'); continue; }
      const walk = S.o.y + S.H.F[2], dTop = J.top - walk; if (Math.abs(dTop) > 0.05) issue854(S, 'socket', J.side === 'east' ? 'wallE' : 'wallW', J.sock ? J.sock.wx : S.o.x, J.sock ? J.sock.wz : S.o.z, dTop, 'the wall-walk is not level with its floor');   /* (a joint with no socket: reported, not a crash that stopped the island) */
      const ex = J.seg.x + (J.side === 'east' ? -1 : 1) * J.seg.len / 2 * Math.cos(J.seg.a), ez = J.seg.z - (J.side === 'east' ? -1 : 1) * J.seg.len / 2 * Math.sin(J.seg.a), [lx] = w2l854(S.o, ex, ez);
      const off = Math.abs(lx) - S.H.HW; if (off > 0.6 || off < -1.0) issue854(S, 'socket', J.side === 'east' ? 'wallE' : 'wallW', ex, ez, off, 'the wall ends away from its face'); }
  }
  /* footprints on each other (the part-built ones and the manors: the castle's parts adjoin by design) */
  const L = STRUCT854.filter(S => S.fp && (!S.whole || S.bp === 'Manor_01'));
  for (let i = 0; i < L.length; i++) for (let j = i + 1; j < L.length; j++) { const A = L[i], B = L[j]; if (hyp(A.o.x - B.o.x, A.o.z - B.o.z) > A.br + B.br) continue;
    let hit = null; for (let lx = A.fp[0]; lx <= A.fp[1] && !hit; lx += 0.5) for (let lz = A.fp[2]; lz <= A.fp[3]; lz += 0.5) { const [x, z] = l2w854(A.o, lx, lz), [qx, qz] = w2l854(B.o, x, z); if (qx > B.fp[0] + 0.05 && qx < B.fp[1] - 0.05 && qz > B.fp[2] + 0.05 && qz < B.fp[3] - 0.05) { hit = [x, z]; break; } }
    if (hit) issue854(A, 'overlap', '-', hit[0], hit[1], 0, 'stands on ' + B.uid); }
  for (const S of STRUCT854) S.valid = !S.issues.some(I => I.error);
  G.check854.t = performance.now() - t0; G.check854.errors = G.check854.issues.filter(I => I.error).length;
  G.check854.byType = G.check854.issues.reduce((a, I) => { a[I.type] = (a[I.type] || 0) + 1; return a; }, {});
  return G.check854;
}

/* ---------- the debug view (F8) ---------- */
addEventListener('keydown', e => { if (e.code === 'F8') { G.dbg854 = !G.dbg854; e.preventDefault(); } });
function drawDbg854() {
  if (!G.dbg854 || !STRUCT854.length) return;
  const far = 160, line = (o, ax, az, bx, bz, y, r, g, b) => { const [x0, z0] = l2w854(o, ax, az), [x1, z1] = l2w854(o, bx, bz), w = 0.18 + 0.004 * hyp(o.x - cam.x, o.z - cam.z); beam(x0, y, z0, x1, y, z1, w, r, g, b, 1); };   /* (wider with distance: a line stays a few pixels wide) */
  for (const S of STRUCT854) {
    if (!S.fp || hyp(S.o.x - cam.x, S.o.z - cam.z) > far) continue;
    const [r, g, b] = S.whole ? [0.7, 0.7, 0.75] : S.valid ? [0.3, 1, 0.45] : [1, 0.25, 0.2], o = S.o, f = S.fp, y = o.y + 0.25;
    line(o, f[0], f[2], f[1], f[2], y, r, g, b); line(o, f[1], f[2], f[1], f[3], y, r, g, b); line(o, f[1], f[3], f[0], f[3], y, r, g, b); line(o, f[0], f[3], f[0], f[2], y, r, g, b);
    for (const q of S.sockets) {
      if (q.kind === 'door') { sprite(q.wx, o.y + q.floor + 1.1, q.wz, 0.45, 0.3, 1, 1, 1); const z1 = q.z + q.dir * doorLen854(q);
        line(o, q.x - q.clear[0] / 2, q.z, q.x - q.clear[0] / 2, z1, o.y + q.floor + 0.08, 0.3, 0.9, 1); line(o, q.x + q.clear[0] / 2, q.z, q.x + q.clear[0] / 2, z1, o.y + q.floor + 0.08, 0.3, 0.9, 1); line(o, q.x - q.clear[0] / 2, z1, q.x + q.clear[0] / 2, z1, o.y + q.floor + 0.08, 0.3, 0.9, 1); }
      else sprite(q.wx, q.wy + 0.4, q.wz, 0.6, 1, 0.85, 0.2, 1);
    }
    for (const I of S.issues) { const h = terrainH(I.x, I.z); sprite(I.x, h + 3.2, I.z, 0.9, 1, 0.15, 0.1, 1); beam(I.x, h, I.z, I.x, h + 3, I.z, 0.1, 1, 0.2, 0.15, 0.9); }
  }
}
function hudCheck854() { if (G.dbg854 && G.check854 && (inGame() || G.state === 'menu')) {
    const C = G.check854; txt(`Structures ${C.n} · errors ${C.errors} · warnings ${C.issues.length - C.errors} · repaired ${C.repaired.length}  (F8)`, 14, 22, 12, C.errors ? '#ff9a8a' : '#9dffb5', 'left', 600); } }   /* (drawHUD) */
//# sourceURL=game/5-world/1600_v85_4_validation.js
