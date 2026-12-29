/* ===== 2010_v89_3_tailor.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Every costume re-cut from real dress ===== */

/* ---------- the robe's shoulders: the torso above the chest, cut as a real robe's (YK893) ---------- */
const YK893 = {
  y0: 1.06, rows: 18, seg: 32,
  /* (each meridian the same 13 points, from the chest to the neck: the cross-section at a point mixes the three) */
  side: [[0.2288, 1.06], [0.2408, 1.17], [0.2374, 1.25], [0.247, 1.30], [0.272, 1.335], [0.29, 1.36], [0.297, 1.376], [0.29, 1.388], [0.27, 1.395], [0.225, 1.405], [0.17, 1.417], [0.115, 1.428], [0.07, 1.438]],
  front: [[0.1418, 1.06], [0.1493, 1.17], [0.1472, 1.25], [0.1415, 1.30], [0.131, 1.335], [0.118, 1.36], [0.107, 1.376], [0.097, 1.388], [0.089, 1.395], [0.08, 1.402], [0.072, 1.407], [0.067, 1.41], [0.064, 1.412]],
  back: [[0.1418, 1.06], [0.1493, 1.17], [0.1472, 1.25], [0.1445, 1.30], [0.138, 1.335], [0.13, 1.36], [0.122, 1.376], [0.114, 1.388], [0.107, 1.396], [0.096, 1.408], [0.085, 1.42], [0.074, 1.43], [0.064, 1.436]],
  sq: 0.7   /* (how square the cross-section is across the shoulders: an exponent 2 + sq at its most) */
};
/* a meridian at u (0 the chest, 1 the neck): Catmull-Rom through its points */
function ykMer893(M, u, o) {
  const n = M.length - 1, f = clamp(u, 0, 1) * n, i = Math.min(n - 1, Math.floor(f)), t = f - i;
  const p0 = M[Math.max(0, i - 1)], p1 = M[i], p2 = M[i + 1], p3 = M[Math.min(n, i + 2)], t2 = t * t, t3 = t2 * t;
  for (let k = 0; k < 2; k++) o[k] = 0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3);
  return o;
}
const _ys893 = [0, 0], _yf893 = [0, 0];
/* a point of the yoke at u (0-1, chest to neck) and angle a */
function ykAt893(u, a, o) {
  const Y = YK893, c = Math.cos(a), s = Math.sin(a);
  ykMer893(Y.side, u, _ys893); ykMer893(s >= 0 ? Y.front : Y.back, u, _yf893);
  const w = clamp((u - 0.25) / 0.75, 0, 1), n = 2 + Y.sq * Math.sin(Math.PI * w), e = 2 / n;   /* (an ellipse up to the chest, as the lathe) */
  o[0] = _ys893[0] * Math.sign(c) * Math.pow(Math.abs(c), e); o[2] = _yf893[0] * Math.sign(s) * Math.pow(Math.abs(s), e);
  o[1] = _ys893[1] * c * c + _yf893[1] * s * s; return o;
}
/* the yoke drawn on the body's builder */
function yoke893(B, col) {
  const Y = YK893, S = Y.seg, R = Y.rows, k = 1 / BODYK74, P = [], q = [0, 0, 0];
  for (let i = 0; i <= R; i++) {
    const u = i / R, row = [];
    for (let j = 0; j <= S; j++) {
      if (i === 0 && j % 2) { const a0 = (j - 1) / S * TAU, a1 = (j + 1) / S * TAU, A = ykAt893(0, a0, [0, 0, 0]), C = ykAt893(0, a1, [0, 0, 0]); row.push([(A[0] + C[0]) / 2 * k, (A[1] + C[1]) / 2, (A[2] + C[2]) / 2 * k]); continue; }
      ykAt893(u, j / S * TAU, q); row.push([q[0] * k, q[1], q[2] * k]);
    }
    row[S] = row[0].slice(); P.push(row);
  }
  const n0 = B.n; B.grid(P, (i, j) => col(P[i][j][1], j / S * TAU), { wrap: true });
  for (let x = n0 + 10; x < B.n; x += 11) B.f[x] = SHB893;   /* (its cap over the sleeve moves with the arm, in part, as all that lies there does — drape893, a cloak's yoke: yokeXf893) */
  return B;
}
/* the torso's lathe stops at the chest; the yoke goes on from there */
const TORSO893 = TORSO58.filter(r => r[1] <= YK893.y0 + 1e-6);

/* ---------- the body as a cloak meets it, standing (HUL893) ---------- */
const HUL893 = { K: 64, y0: 0, y1: 1.56, dy: 0.01, rest: 0.12 };
const HULN893 = Math.round((HUL893.y1 - HUL893.y0) / HUL893.dy) + 1;
const _hv893 = new Float64Array(9);
/* a mesh's triangles (posed by M if given) into the rows' point lists */
function hulMesh893(rows, cpu, M) {
  const V = _hv893, Y0 = HUL893.y0, dy = HUL893.dy, put = (x, y, z) => { const r = Math.round((y - Y0) / dy); if (r >= 0 && r < HULN893) rows[r].push(x, z); };
  for (let t = 0; t + 33 <= cpu.length; t += 33) {
    if (cpu[t + 10] === HDB893) continue;   /* (a hood's cape lies over the cloak: hoodFit893) */
    for (let v = 0; v < 3; v++) { const k = t + v * 11, x = cpu[k], y = cpu[k + 1], z = cpu[k + 2];
      if (M) { V[v * 3] = M[0] * x + M[4] * y + M[8] * z + M[12]; V[v * 3 + 1] = M[1] * x + M[5] * y + M[9] * z + M[13]; V[v * 3 + 2] = M[2] * x + M[6] * y + M[10] * z + M[14]; }
      else { V[v * 3] = x; V[v * 3 + 1] = y; V[v * 3 + 2] = z; }
      put(V[v * 3], V[v * 3 + 1], V[v * 3 + 2]); }
    const lo = Math.min(V[1], V[4], V[7]), hi = Math.max(V[1], V[4], V[7]), r0 = Math.max(0, Math.ceil((lo - Y0) / dy)), r1 = Math.min(HULN893 - 1, Math.floor((hi - Y0) / dy));
    for (let r = r0; r <= r1; r++) {
      const y = Y0 + r * dy;
      for (let e = 0; e < 3; e++) { const a = e * 3, b = ((e + 1) % 3) * 3, ya = V[a + 1], yb = V[b + 1]; if ((ya - y) * (yb - y) > 0 || ya === yb) continue;
        const f = (y - ya) / (yb - ya); rows[r].push(V[a] + (V[b] - V[a]) * f, V[a + 2] + (V[b + 2] - V[a + 2]) * f); }
    }
  }
}
/* each row's points wrapped */
function hulWrap893(rows) {
  const K = HUL893.K, R = new Float32Array(K * HULN893), ca = new Float64Array(K), sa = new Float64Array(K), H = [], cr = (O, A, B) => (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]);
  for (let k = 0; k < K; k++) { ca[k] = Math.cos(k / K * TAU); sa[k] = Math.sin(k / K * TAU); }
  const NB = 192, bx = new Float64Array(NB), bz = new Float64Array(NB), bd = new Float64Array(NB);
  for (let r = 0; r < HULN893; r++) {
    const L = rows[r]; if (L.length < 6) continue;
    /* (first the furthest point in each of 192 narrow directions — the hull's corners are among them, to a millimetre) */
    bd.fill(-1); for (let i = 0; i < L.length; i += 2) { const x = L[i], z = L[i + 1], d = x * x + z * z; let q = Math.floor((Math.atan2(z, x) / TAU + 0.5) * NB); if (q >= NB) q = NB - 1; if (d > bd[q]) { bd[q] = d; bx[q] = x; bz[q] = z; } }
    const pts = []; for (let q = 0; q < NB; q++) if (bd[q] >= 0) pts.push([bx[q], bz[q]]);
    if (pts.length < 3) continue;
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]); H.length = 0;
    for (const p of pts) { while (H.length >= 2 && cr(H[H.length - 2], H[H.length - 1], p) <= 0) H.pop(); H.push(p); }
    for (let i = pts.length - 2, t = H.length + 1; i >= 0; i--) { const p = pts[i]; while (H.length >= t && cr(H[H.length - 2], H[H.length - 1], p) <= 0) H.pop(); H.push(p); }
    H.pop();
    /* each edge (counter-clockwise round the middle) answers the directions between its two ends (the middle is inside) */
    const o = r * K, step = TAU / K;
    for (let e = 0; e < H.length; e++) { const A = H[e], B = H[(e + 1) % H.length], ex = B[0] - A[0], ez = B[1] - A[1];
      let a0 = Math.atan2(A[1], A[0]), a1 = Math.atan2(B[1], B[0]); if (a0 < 0) a0 += TAU; if (a1 < 0) a1 += TAU; if (a1 < a0) a1 += TAU;
      for (let q = Math.ceil(a0 / step - 1e-9); q * step <= a1 + 1e-9; q++) { const k = q % K, dx = ca[k], dz = sa[k], den = dx * ez - dz * ex; if (Math.abs(den) < 1e-12) continue;
        const t = (A[0] * ez - A[1] * ex) / den; if (t > R[o + k]) R[o + k] = t; } }
  }
  return R;
}
/* a mesh's fingerprint (its size and a sample of its points): outfits built alike are measured once */
function meshKey893(cpu) { let h = cpu.length; for (let k = 0; k + 2 < cpu.length; k += 77) h = (((h * 31 + Math.round(cpu[k] * 4096)) * 31 + Math.round(cpu[k + 1] * 4096)) * 31 + Math.round(cpu[k + 2] * 4096)) | 0; return h; }   /* (positions only, every 7th vertex: rivals of another skin share it) */
const HULC893 = new Map();
/* the outfit's hull: its robe as built (m.mesh.body) and its sleeves (m.mesh.arm) as they hang at rest */
function hull893(m) {
  const M = m.mesh; if (!M || !M.body || !M.body.cpu) return null;
  const key = meshKey893(M.body.cpu) + ':' + (M.arm && M.arm.cpu ? meshKey893(M.arm.cpu) : 0); m.hk893 = key; let R = HULC893.get(key); if (R) return R;
  const rows = []; for (let r = 0; r < HULN893; r++) rows.push([]);
  hulMesh893(rows, M.body.cpu, null);
  if (M.arm && M.arm.cpu) for (const sx of [1, -1]) { const A = M4.create(); M4.translate(A, sx * SHO74, 1.36, 0); M4.rotZ(A, sx * HUL893.rest); hulMesh893(rows, M.arm.cpu, A); }
  R = hulWrap893(rows); HULC893.set(key, R); if (HULC893.size > 200) HULC893.delete(HULC893.keys().next().value);   /* (200: every set in every dye, hood up and hat found, the player's too) */
  return R;
}
/* how far the hull reaches at height y in the direction (x, z) (between the two nearest of its 64) */
function hulAt893(H, y, x, z) {
  const r = clamp(Math.round((y - HUL893.y0) / HUL893.dy), 0, HULN893 - 1), K = HUL893.K;
  let f = Math.atan2(z, x) / TAU * K; f = ((f % K) + K) % K; const k0 = Math.floor(f) % K, k1 = (k0 + 1) % K, t = f - Math.floor(f);
  return H[r * K + k0] * (1 - t) + H[r * K + k1] * t;
}

/* ---------- a cloak's rest shape: hanging on the hull (layout893, for layout892) ---------- */
const LAY893 = { clear: 0.018, cell: 0.01, top: 1.36, w0: 1.28, fold: 0.04, flare: [0.07, 0.11], neck: { back: 1.438, side: 1.442, front: 1.404, rx: 0.094, rz: 0.088 } };
const CELL893 = [[0.5, 0.5], [0.25, 0.25], [0.75, 0.25], [0.25, 0.75], [0.75, 0.75]];   /* (a cell's middle and quarters) */
function A0893(c) { return Math.atan2(c.dz, c.dx); }
const LAYC893 = new Map();   /* (outfit as built + cloak + piece -> its columns: rivals in one costume share them; a cloak laid out afresh — a mage…) */
function layCols893(pc, Dm, F) {
  const PL = pc.l90 || Dm.l, PF = pc.fl90 === undefined ? Dm.fl : pc.fl90;   /* (a design's piece has its own length and flare, and lies a layer further out) */
  const key = (F.hk893 || F.fk892 || F.key) + '|' + F.py + '|' + Dm.k + '|' + PL.toFixed(3) + '|' + PF.toFixed(3) + '|' + Dm.S.pcs.indexOf(pc);
  let C = LAYC893.get(key); if (C) return C;
  const H = F.hull893, E = F.env892, N = LAY893.neck, n = pc.n, cols = [], yh = Math.max(0.06, F.py - PL), tanF = LAY893.flare[0] + (LAY893.flare[1] - LAY893.flare[0]) * clamp(PF / 0.5, 0, 1), cl = LAY893.clear + (pc.lay90 || 0);
  /* 1 each column's direction and its collar */
  const A = [], C0 = [], AS = Dm.S.sash ? null : colAngles893(pc, H);
  for (let i = 0; i < n; i++) {
    const a = AS ? AS[i] : pc.a0 + (pc.a1 - pc.a0) * i / Math.max(1, n - 1), dx = Math.sin(a), dz = -Math.cos(a), fr = (1 - Math.cos(a)) / 2, side = Math.abs(dx);
    let c0 = [dx * N.rx, (fr < 0.5 ? N.back + (N.side - N.back) * side : N.front + (N.side - N.front) * side), dz * N.rz];
    if (Dm.S.sash) c0 = sashTop893(Dm.S.sash, pc, a, H);
    else if (E && envPush892(E, c0[0], c0[1], c0[2], _e892, ENV892.yoke, NECK892.lift)) { c0[0] = _e892.x; c0[1] = _e892.y; c0[2] = _e892.z; }
    if (!Dm.S.sash && H) { const rC = Math.hypot(c0[0], c0[2]), hC = hulAt893(H, c0[1], dx, dz) + 0.012; if (rC > 1e-4 && rC < hC) { c0[0] *= hC / rC; c0[2] *= hC / rC; } }
    A.push(Math.atan2(dz, dx)); C0.push(c0);
  }
  /* 2 at every centimetre from the highest collar to the hem */
  let yTop = -9; for (const c0 of C0) yTop = Math.max(yTop, c0[1]);
  const NY = Math.max(2, Math.round((yTop + 0.03 - (yh - 0.03)) / 0.01) + 1), Y = new Float64Array(NY); for (let q = 0; q < NY; q++) Y[q] = yTop + 0.03 - q * 0.01;
  const nc = Math.round(cl / 0.01), RH = [];
  for (let i = 0; i < n; i++) { const dx = Math.cos(A[i]), dz = Math.sin(A[i]), hr = new Float64Array(NY), hd = new Float64Array(NY);
    for (let q = 0; q < NY; q++) hr[q] = hulAt893(H, Y[q], dx, dz);
    for (let q = 0; q < NY; q++) { let v = 0; for (let d = -nc; d <= nc; d++) { const w = q + d; if (w < 0 || w >= NY || hr[w] <= 0) continue; const e = Math.sqrt(Math.max(0, cl * cl - (d * 0.01) * (d * 0.01))); if (hr[w] + e > v) v = hr[w] + e; } hd[q] = v; }
    RH.push(hd); }
  for (let pass = 0; pass < 3; pass++) for (let i = 0; i + 1 < n; i++) {
    const a0 = A[i], a1 = A[i + 1]; let da = a1 - a0; da -= Math.round(da / TAU) * TAU; if (Math.abs(da) < 1e-4 || Math.abs(da) > 2) continue;
    for (let q = 0; q < NY; q++) { if (Y[q] > C0[i][1] || Y[q] > C0[i + 1][1] || Y[q] > LAY893.top) continue;   /* (over the shoulders' top the cloth between two columns is lifted onto it, not stood out past it: 4) */
      const r0 = RH[i][q], r1 = RH[i + 1][q]; if (!(r0 > 0 && r1 > 0)) continue;
      const px = Math.cos(a0) * r0, pz = Math.sin(a0) * r0, ex = Math.cos(a1) * r1 - px, ez = Math.sin(a1) * r1 - pz; let k = 1;
      for (let t = 1; t < 6; t++) { const th = a0 + da * t / 6, ux = Math.cos(th), uz = Math.sin(th), den = ux * ez - uz * ex; if (Math.abs(den) < 1e-9) continue;
        const rr = (px * ez - pz * ex) / den, need = hulAt893(H, Y[q], ux, uz) + cl; if (rr > 1e-4 && need / rr > k) k = need / rr; }
      if (k > 1) { RH[i][q] = r0 * k; RH[i + 1][q] = r1 * k; } }
  }
  /* 3 each column a curve down from its collar */
  for (let i = 0; i < n; i++) {
    const c0 = C0[i], hd = RH[i], dx = Math.cos(A[i]), dz = Math.sin(A[i]), hAt = y => hd[clamp(Math.round((Y[0] - y) / 0.01), 0, NY - 1)];
    const pts = [[Math.hypot(c0[0], c0[2]), c0[1], 0]]; let rh = pts[0][0], s = 0, wMax = 0, yW = c0[1];
    for (let y = c0[1] - 0.01; y >= yh - 1e-6; y -= 0.01) { const r = hAt(y); if (r > rh) rh = r; if (y >= LAY893.w0 && rh > wMax + 0.002) { wMax = rh; yW = y; }
      const p = pts[pts.length - 1]; let rr = rh; if (y < yW) rr += tanF * (yW - y); s += Math.hypot(rr - p[0], 0.01); pts.push([rr, y, s]); }
    if (pts.length < 2) pts.push([pts[0][0] + 0.02, yh, 0.03]);
    let sw = 0, iw = 1; for (let q = 0; q < pts.length; q++) { const p = pts[q]; if (p[1] >= LAY893.w0 && p[0] >= wMax * 0.985) { sw = p[2]; iw = q; break; } }
    /* (the yoke's rows between the collar and the widest: at the curve's corners — where it turns from the shoulder's slope…) */
    const yk = Dm.S.yk || YOKE892, cut = [0, Math.max(1, iw)];
    const far = (a, b) => { const P = pts[a], B = pts[b], ex = B[0] - P[0], ey = B[1] - P[1], l = Math.hypot(ex, ey) || 1e-6; let best = -1, bi = -1;
      for (let q = a + 1; q < b; q++) { const d = ((pts[q][1] - P[1]) * ex - (pts[q][0] - P[0]) * ey) / l; if (d > best) { best = d; bi = q; } } return [best, bi]; };
    for (let k = 0; k < yk - 2; k++) { let pick = null; for (let q = 0; q < cut.length - 1; q++) { const f = far(cut[q], cut[q + 1]); if (f[1] > 0 && (!pick || f[0] > pick[0])) pick = f; }
      if (!pick) break; cut.push(pick[1]); cut.sort((x, y) => x - y); }
    while (cut.length < yk) cut.splice(cut.length - 1, 0, Math.round((cut[cut.length - 2] + cut[cut.length - 1]) / 2));
    cols.push({ dx, dz, pts, sw: Math.max(0.05, sw), send: pts[pts.length - 1][2], sy: cut.map(q => pts[q][2]), kr: new Float64Array(yk).fill(1), ky: new Float64Array(yk) });
  }
  /* 4 the yoke's cells clear the hull too */
  { const yk = Dm.S.yk || YOKE892, cc = LAY893.cell, A = [0, 0, 0], Bq = [0, 0, 0], Cq = [0, 0, 0], Dq = [0, 0, 0];
    const at = (c, j, o) => { layAtS893(c, j === 0 ? 0 : c.sy[j], _ly893); const r = _ly893[0] * c.kr[j]; o[0] = c.dx * r; o[1] = _ly893[1] + c.ky[j]; o[2] = c.dz * r; return o; };
    const need = (x, y, z) => { const d = Math.hypot(x, z) || 1e-6; let v = 0; for (let e = -cc; e <= cc + 1e-9; e += 0.005) v = Math.max(v, hulAt893(H, y + e, x / d, z / d) + Math.sqrt(Math.max(0, cc * cc - e * e))); return v; };
    for (let pass = 0; pass < 6 && yk >= 3; pass++) { let moved = false;
      for (let i = 0; i + 1 < n; i++) { let da = A0893(cols[i + 1]) - A0893(cols[i]); da -= Math.round(da / TAU) * TAU; if (Math.abs(da) < 1e-4 || Math.abs(da) > 2) continue;
        for (let j = 0; j + 1 < yk; j++) { const jp = j + 1 <= yk - 2 ? j + 1 : j; if (jp < 1) continue;
          at(cols[i], j, A); at(cols[i + 1], j, Bq); at(cols[i], j + 1, Cq); at(cols[i + 1], j + 1, Dq); let dy = 0, kr = 1;
          for (const [u, v] of CELL893) { const f = (o) => (A[o] * (1 - u) + Bq[o] * u) * (1 - v) + (Cq[o] * (1 - u) + Dq[o] * u) * v, x = f(0), y = f(1), z = f(2), r = Math.hypot(x, z), nd = need(x, y, z);
            if (nd <= r) continue;
            const w = Math.max(0.2, jp === j + 1 ? v : 1 - v), E = jp === j + 1 ? [Cq, Dq] : [A, Bq], base = Math.hypot(E[0][0] * (1 - u) + E[1][0] * u, E[0][2] * (1 - u) + E[1][2] * u);
            let up = -1; for (let t = 0.002; t <= 0.04 + 1e-9; t += 0.002) if (need(x, y + t, z) <= r) { up = t; break; }
            if (up > 0 && up < nd - r) dy = Math.max(dy, up / w); else kr = Math.max(kr, 1 + (nd - r) / Math.max(0.02, w * base)); }
          if (dy > 0.0005 || kr > 1.0005) { for (const c of [cols[i], cols[i + 1]]) { c.ky[jp] = Math.min(0.04, c.ky[jp] + Math.min(0.012, dy)); c.kr[jp] = Math.min(1.2, c.kr[jp] * Math.min(1.06, kr)); } moved = true; } } }
      if (!moved) break; } }
  LAYC893.set(key, cols); if (LAYC893.size > 240) LAYC893.delete(LAYC893.keys().next().value); return cols;
}
/* the columns' directions: spaced along the shoulders' outline */
const COLA893 = { by: 0.85 };
function colAngles893(pc, H) {
  const n = pc.n, a0 = pc.a0, a1 = pc.a1; if (!H || n < 4 || Math.abs(a1 - a0) < 0.8) return null;
  let ys = 1.36, best = 0; for (let y = 1.25; y <= 1.42 + 1e-9; y += 0.01) { const r = Math.max(hulAt893(H, y, 1, 0), hulAt893(H, y, -1, 0)); if (r > best) { best = r; ys = y; } }
  const K = 240, L = new Float64Array(K + 1), at = (a) => hulAt893(H, ys, Math.sin(a), -Math.cos(a)) + LAY893.clear;
  let px = 0, pz = 0; for (let k = 0; k <= K; k++) { const a = a0 + (a1 - a0) * k / K, r = at(a), x = Math.sin(a) * r, z = -Math.cos(a) * r; L[k] = k ? L[k - 1] + Math.hypot(x - px, z - pz) : 0; px = x; pz = z; }
  const out = []; for (let i = 0; i < n; i++) { const t = i / (n - 1), want = L[K] * t; let k = 0; while (k < K - 1 && L[k + 1] < want) k++;
    const f = clamp((want - L[k]) / Math.max(1e-9, L[k + 1] - L[k]), 0, 1), ap = a0 + (a1 - a0) * (k + f) / K, au = a0 + (a1 - a0) * t; out.push(au + (ap - au) * COLA893.by); }
  return out;
}
function layAtS893(Cc, s, out) {
  const P = Cc.pts; let lo = 0, hi = P.length - 1; if (s <= 0) { out[0] = P[0][0]; out[1] = P[0][1]; return out; } if (s >= P[hi][2]) { out[0] = P[hi][0]; out[1] = P[hi][1]; return out; }
  while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (P[mid][2] < s) lo = mid; else hi = mid; }
  const t = (s - P[lo][2]) / Math.max(1e-6, P[hi][2] - P[lo][2]); out[0] = P[lo][0] + (P[hi][0] - P[lo][0]) * t; out[1] = P[lo][1] + (P[hi][1] - P[lo][1]) * t; return out;
}
const _ly893 = [0, 0];
function layout893(pc, Dm, F, i, j, out) {
  if (!F.hull893) return layout892(pc, Dm, F, i, j, out);
  const cols = layCols893(pc, Dm, F), Cc = cols[i], m1 = pc.m - 1, yk = Dm.S.yk || YOKE892;
  let s; if (j === 0) s = 0; else if (j < yk) s = Cc.sy[j];   /* (the yoke at the curve's corners: layCols893) */
  else { const s0 = Math.min(Cc.sw, Cc.send * 0.6), v = (j - (yk - 1)) / Math.max(1, m1 - (yk - 1)); s = s0 + (Cc.send - s0) * v; }
  layAtS893(Cc, s, _ly893); let r = _ly893[0] * (j < yk && Cc.kr ? Cc.kr[j] : 1); if (j < yk && Cc.ky) _ly893[1] += Cc.ky[j];
  if (j >= yk && i > 0 && i < pc.n - 1) { const v = (j - (yk - 1)) / Math.max(1, m1 - (yk - 1)); r += (i % 2 ? 1 : -0.55) * LAY893.fold * (0.6 + (pc.fl90 === undefined ? Dm.fl : pc.fl90)) * v; }   /* (the folds) */
  out[0] = Cc.dx * r; out[1] = _ly893[1]; out[2] = Cc.dz * r; return out;
}
/* the outfit's measure gains its hull (once per robe mesh, with ENV892) */

/* ---------- a cloak drawn as cloth, not as boards (capeSmooth893) ---------- */
const SM893 = { near: 16, sub: 2, max: 4 };   /* (v2.24: two steps a cell, not three — a jointed cloak needs fewer) */
let SMQ893 = new Float32Array(0), SMR893 = new Float32Array(0), SMC893 = new Float32Array(0);
/* Catmull-Rom's four weights at a fraction t of a span */
function crw893(t) { const t2 = t * t, t3 = t2 * t; return [0.5 * (-t + 2 * t2 - t3), 0.5 * (2 - 5 * t2 + 3 * t3), 0.5 * (t + 4 * t2 - 3 * t3), 0.5 * (-t2 + t3)]; }
const SMW893 = [0, 1, 2, 3].map(k => crw893(k / 3)), SMWH893 = [0, 0.41, 0.82, 1].map(crw893), SMWF893 = [0, 0.4, 0.8, 1].map(crw893);
/* the floats a cloak drawn smooth takes in the frame's buffer */
function smNeed893(C) { let k = 12000; for (const P of C.pcs) k += (P.n - 1) * 3 * (P.m - 1) * 3 * 12 * 11; return k; }
function capeSmooth893(C, look, E) {
  if (!C.sm893) return false;
  const f = capeArr, S = SM893.sub;
  const look0 = look;
  for (const P of C.pcs) {
    const p = P.p, N = P.N, n = P.n, M = P.m, sgn = P.sgn || 1, FC = (n - 1) * S + 1, look = lookOf90(P, look0), fw = sgn < 0 && !!P.pc.tl90;   /* (a design's piece in its own cloth, lining and trim; wound by which way is out) */
    if (SMQ893.length < M * FC * 6) SMQ893 = new Float32Array(M * FC * 6 + 600);
    if (SMR893.length < 4 * FC * 6) SMR893 = new Float32Array(4 * FC * 6 + 600);
    if (SMC893.length < (n - 1) * 4) SMC893 = new Float32Array((n - 1) * 4 + 16);
    const Q = SMQ893, Rr = SMR893, CC = SMC893;
    /* across: each row through its columns (positions Catmull-Rom, normals linear) */
    for (let j = 0; j < M; j++) { const r0 = j * n;
      for (let q = 0; q < FC; q++) {
        const i = Math.min(n - 2, (q / S) | 0), u = q - i * S, W = SMW893[u], o = (j * FC + q) * 6, t = u / S;
        const k0 = (r0 + (i > 0 ? i - 1 : 0)) * 3, k1 = (r0 + i) * 3, k2 = k1 + 3, k3 = (r0 + (i + 2 < n ? i + 2 : n - 1)) * 3;
        Q[o] = W[0] * p[k0] + W[1] * p[k1] + W[2] * p[k2] + W[3] * p[k3]; Q[o + 1] = W[0] * p[k0 + 1] + W[1] * p[k1 + 1] + W[2] * p[k2 + 1] + W[3] * p[k3 + 1]; Q[o + 2] = W[0] * p[k0 + 2] + W[1] * p[k1 + 2] + W[2] * p[k2 + 2] + W[3] * p[k3 + 2];
        Q[o + 3] = N[k1] + (N[k2] - N[k1]) * t; Q[o + 4] = N[k1 + 1] + (N[k2 + 1] - N[k1 + 1]) * t; Q[o + 5] = N[k1 + 2] + (N[k2 + 2] - N[k1 + 2]) * t;
      } }
    let o = E.n;
    for (let j = 0; j < M - 1; j++) {
      const hemRow = j === M - 2 && look.hem, furRow = j === 0 && look.fur, WT = hemRow ? SMWH893 : furRow ? SMWF893 : SMW893, T = hemRow ? 0.81 : furRow ? 0.79 : 2;
      const a0 = (j > 0 ? j - 1 : 0) * FC * 6, a1 = j * FC * 6, a2 = (j + 1) * FC * 6, a3 = (j + 2 < M ? j + 2 : M - 1) * FC * 6;
      /* down: the four sub-rows of this row of cells; the normals made unit once */
      for (let sI = 0; sI < 4; sI++) { const W = WT[sI], tt = hemRow ? [0, 0.41, 0.82, 1][sI] : furRow ? [0, 0.4, 0.8, 1][sI] : sI / 3, ro = sI * FC * 6;
        for (let q = 0, c6 = 0; q < FC; q++, c6 += 6) { const d = ro + c6;
          Rr[d] = W[0] * Q[a0 + c6] + W[1] * Q[a1 + c6] + W[2] * Q[a2 + c6] + W[3] * Q[a3 + c6];
          Rr[d + 1] = W[0] * Q[a0 + c6 + 1] + W[1] * Q[a1 + c6 + 1] + W[2] * Q[a2 + c6 + 1] + W[3] * Q[a3 + c6 + 1];
          Rr[d + 2] = W[0] * Q[a0 + c6 + 2] + W[1] * Q[a1 + c6 + 2] + W[2] * Q[a2 + c6 + 2] + W[3] * Q[a3 + c6 + 2];
          let nx = Q[a1 + c6 + 3] + (Q[a2 + c6 + 3] - Q[a1 + c6 + 3]) * tt, ny = Q[a1 + c6 + 4] + (Q[a2 + c6 + 4] - Q[a1 + c6 + 4]) * tt, nz = Q[a1 + c6 + 5] + (Q[a2 + c6 + 5] - Q[a1 + c6 + 5]) * tt;
          const l = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1, k = sgn / l; Rr[d + 3] = nx * k; Rr[d + 4] = ny * k; Rr[d + 5] = nz * k; } }
      const sh = 1 - j * 0.045;
      for (let i = 0; i < n - 1; i++) { const c = look.col(i, j, sh); CC[i * 4] = c[0]; CC[i * 4 + 1] = c[1]; CC[i * 4 + 2] = c[2]; CC[i * 4 + 3] = c[3] || 0; }
      const lin = look.lin, L0 = lin ? lin[0] : 0, L1 = lin ? lin[1] : 0, L2 = lin ? lin[2] : 0, L3 = lin ? lin[3] || 0 : 0;
      for (let sI = 0; sI < 3; sI++) {
        const band = (hemRow || furRow) && [0, 0.41, 0.82, 1][sI] >= T - 0.001 ? (hemRow ? look.hem : GOLD74F) : null;
        for (let q = 0; q < FC - 1; q++) {
          const ci = Math.min(n - 2, (q / S) | 0) * 4, c0 = band ? band[0] : CC[ci], c1 = band ? band[1] : CC[ci + 1], c2 = band ? band[2] : CC[ci + 2], c3 = band ? band[3] || 0 : CC[ci + 3];
          const A = (sI * FC + q) * 6, B = A + 6, Cq = A + FC * 6 + 6, D = A + FC * 6;
          /* the outside (A B C, A C D: outward along the cloth's outer normal), then the lining (reversed, the normal turned in) */
          for (let v = 0; v < 6; v++) { const X = (fw ? v === 0 || v === 3 ? A : v === 1 || v === 5 ? Cq : v === 2 ? B : D : v === 0 || v === 3 ? A : v === 1 ? B : v === 2 || v === 4 ? Cq : D);
            f[o++] = Rr[X]; f[o++] = Rr[X + 1]; f[o++] = Rr[X + 2]; f[o++] = Rr[X + 3]; f[o++] = Rr[X + 4]; f[o++] = Rr[X + 5]; f[o++] = c0; f[o++] = c1; f[o++] = c2; f[o++] = c3; f[o++] = 0; }
          if (lin) for (let v = 0; v < 6; v++) { const X = fw ? (v === 0 || v === 3 ? A : v === 1 ? B : v === 2 || v === 4 ? Cq : D) : v === 0 || v === 3 ? A : v === 1 || v === 5 ? Cq : v === 2 ? B : D;
            f[o++] = Rr[X]; f[o++] = Rr[X + 1]; f[o++] = Rr[X + 2]; f[o++] = -Rr[X + 3]; f[o++] = -Rr[X + 4]; f[o++] = -Rr[X + 5]; f[o++] = L0; f[o++] = L1; f[o++] = L2; f[o++] = L3; f[o++] = 0; }
        }
      }
    }
    E.n = o;
  }
  return true;
}

/* ---------- folds that stay folds (fold893) ---------- */
const FLD893 = { k: 0.33, it: n => 1 - Math.pow(1 - FLD893.k, 1 / n) };   /* (k: a step's pull back to the fold; it: the same spread over a step's passes, worked out once) */
function foldRest893(P) {
  const n = P.n, M = P.m, L = P.L, f = new Float32Array(n * M);
  for (let j = 0; j < M; j++) for (let i = 1; i < n - 1; i++) { const k = (j * n + i) * 3, a = k - 3, b = k + 3, rx = L[k], rz = L[k + 2], rl = Math.hypot(rx, rz) || 1;
    f[j * n + i] = ((L[k] - (L[a] + L[b]) / 2) * rx + (L[k + 2] - (L[a + 2] + L[b + 2]) / 2) * rz) / rl; }
  P.f893 = f; return P;
}
function fold893(m, P, nY, k) {
  const p = P.p, n = P.n, M = P.m, F = P.f893, cx = m.P.body[12], cz = m.P.body[14]; if (!F) return;
  for (let j = 0; j < M; j++) { if ((j + 1) * n <= nY) continue;
    for (let i = 1; i < n - 1; i++) { const idx = j * n + i; if (idx < nY) continue; const q = idx * 3, a = q - 3, b = q + 3;
      let rx = p[q] - cx, rz = p[q + 2] - cz; const rl = Math.hypot(rx, rz) || 1; rx /= rl; rz /= rl;
      const d = (F[idx] - ((p[q] - (p[a] + p[b]) / 2) * rx + (p[q + 2] - (p[a + 2] + p[b + 2]) / 2) * rz)) * k; p[q] += rx * d; p[q + 2] += rz * d; } }
}

/* ---------- what lies on the shoulders, laid on them (drape893) ---------- */
const HB893 = (() => {
  const K = 64, Y0 = 0.9, NR = 61, R = new Float32Array(K * NR), q = [0, 0, 0], put = (x, y, z) => { const r = Math.round((y - Y0) / 0.01); if (r < 0 || r >= NR) return; let s = Math.round(Math.atan2(z, x) / TAU * K) % K; if (s < 0) s += K; const d = Math.hypot(x, z); if (d > R[r * K + s]) R[r * K + s] = d; };
  for (let i = 0; i <= 100; i++) for (let j = 0; j < 128; j++) { ykAt893(i / 100, j / 128 * TAU, q); put(q[0], q[1], q[2]); }
  for (let y = Y0; y < YK893.y0; y += 0.005) { const r = R58(TORSO58, y) * BODYK74, d = r * dep58(y); for (let j = 0; j < 128; j++) { const a = j / 128 * TAU; put(Math.cos(a) * r, y, Math.sin(a) * d); } }
  for (const sx of [1, -1]) for (let t = 0; t <= 0.62; t += 0.005) {   /* the arms as they hang: the sleeve a little wider toward the elbow */
    const ax = sx * (SHO74 + Math.sin(HUL893.rest) * t), ay = 1.36 - Math.cos(HUL893.rest) * t, ra = 0.068 + 0.02 * clamp(t / 0.31, 0, 1);
    for (let j = 0; j < 48; j++) { const a = j / 48 * TAU; put(ax + Math.cos(a) * ra, ay + Math.sin(a) * ra * 0.2, Math.sin(a) * ra); }
    if (t === 0) for (let j = 0; j <= 12; j++) { const a = j / 12 * Math.PI; put(ax + Math.cos(a) * ra, 1.36 + Math.sin(a) * 0.085 * SLV892.flat, 0); }   /* (the sleeve's dome, over the joint) */
  }
  hulWrapN893(R, K, NR);
  return { K, Y0, NR, R };
})();
function hulWrapN893(R, K, NR) {   /* (a table of K directions by NR heights, wrapped in place) */
  const ca = [], sa = []; for (let k = 0; k < K; k++) { ca.push(Math.cos(k / K * TAU)); sa.push(Math.sin(k / K * TAU)); }
  const pts = [], H = [], out = new Float32Array(K), cr = (O, A, B) => (A[0] - O[0]) * (B[1] - O[1]) - (A[1] - O[1]) * (B[0] - O[0]);
  for (let r = 0; r < NR; r++) {
    const o = r * K; pts.length = 0; for (let k = 0; k < K; k++) if (R[o + k] > 0.005) pts.push([R[o + k] * ca[k], R[o + k] * sa[k]]);
    if (pts.length < 3) continue;
    pts.sort((a, b) => a[0] - b[0] || a[1] - b[1]); H.length = 0;
    for (const p of pts) { while (H.length >= 2 && cr(H[H.length - 2], H[H.length - 1], p) <= 0) H.pop(); H.push(p); }
    for (let i = pts.length - 2, t = H.length + 1; i >= 0; i--) { const p = pts[i]; while (H.length >= t && cr(H[H.length - 2], H[H.length - 1], p) <= 0) H.pop(); H.push(p); }
    H.pop();
    for (let k = 0; k < K; k++) { let best = R[o + k]; const dx = ca[k], dz = sa[k];
      for (let e = 0; e < H.length; e++) { const A = H[e], B = H[(e + 1) % H.length], ex = B[0] - A[0], ez = B[1] - A[1], den = dx * ez - dz * ex; if (Math.abs(den) < 1e-9) continue;
        const t = (A[0] * ez - A[1] * ex) / den, u = (A[0] * dz - A[1] * dx) / den; if (t > 0 && u >= -1e-6 && u <= 1 + 1e-6 && t > best) best = t; }
      out[k] = best; }
    for (let k = 0; k < K; k++) R[o + k] = out[k];
  }
}
function hb893(y, a) {
  const T = HB893, r = clamp(Math.round((y - T.Y0) / 0.01), 0, T.NR - 1); let f = a / TAU * T.K; f = ((f % T.K) + T.K) % T.K;
  const k0 = Math.floor(f) % T.K, k1 = (k0 + 1) % T.K, t = f - Math.floor(f); return T.R[r * T.K + k0] * (1 - t) + T.R[r * T.K + k1] * t;
}
/* bones 18 and 19: each arm's turn about its own shoulder since its rest */
const ARM893 = [M4.create(), M4.create()];
function arms893(P) { const r = HUL893.rest; M4.copy(ARM893[0], P.armL); M4.rotZ(ARM893[0], -r); M4.translate(ARM893[0], -SHO74, -1.36, 0); M4.copy(ARM893[1], P.armR); M4.rotZ(ARM893[1], r); M4.translate(ARM893[1], SHO74, -1.36, 0); }
const SHB893 = 893;   /* (a body vertex's spare float: this point lies over the shoulders — skinned with the arm, in part) */
/* a piece laid on the shoulders */
function drape893(B, o) {
  const seg = o.seg || 28, rows = o.rows || 7, a0 = o.a0 === undefined ? 0 : o.a0, a1 = o.a1 === undefined ? TAU : o.a1, full = o.a1 === undefined, off = o.off === undefined ? 0.012 : o.off, k = 1 / BODYK74, q = [0, 0, 0];
  const T = []; for (let j = 0; j <= rows; j++) T.push(j / rows); if (o.edge) T.splice(rows, 0, 1 - 0.06);
  const G = [], Gi = [];
  for (let c = 0; c <= seg; c++) {
    const a = a0 + (a1 - a0) * c / seg, ca = Math.cos(a), sa = Math.sin(a), y1 = typeof o.y1 === 'function' ? o.y1(a) : o.y1;
    ykAt893(1, a, q); let y = q[1] + 0.004, r = Math.hypot(q[0], q[2]) + off * 0.6;
    const P = [[r, y, 0]]; let s = 0;
    for (y -= 0.005; y >= y1 - 1e-6; y -= 0.005) { const h = hb893(y, a) + off; if (h > r) r = h; const p = P[P.length - 1]; s += Math.hypot(r - p[0], 0.005); P.push([r, y, s]); }
    const send = P[P.length - 1][2], col = [];
    for (let j = 0; j < T.length; j++) {
      const v = T[j], st = v * send; let i = 0; while (i < P.length - 2 && P[i + 1][2] < st) i++;
      const A = P[i], Bq = P[Math.min(P.length - 1, i + 1)], t = clamp((st - A[2]) / Math.max(1e-6, Bq[2] - A[2]), 0, 1);
      let rr = A[0] + (Bq[0] - A[0]) * t; const yy = A[1] + (Bq[1] - A[1]) * t;
      if (o.fold) rr += o.fold * Math.pow(v, 1.4) * Math.sin((o.nf || 10) * a + 0.7);
      col.push([ca * rr * k, yy, sa * rr * k]);
    }
    G.push(col); Gi.push(a);
  }
  const P = []; for (let j = 0; j < T.length; j++) { const row = []; for (let c = 0; c <= seg; c++) row.push(G[c][j]); P.push(row); }
  if (full) for (const row of P) row[seg] = row[0].slice();
  const n0 = B.n;
  B.grid(P, (j, c) => (o.edge && j >= T.length - 2) ? o.edge : o.col(j, Gi[c], P[j][c][1]), { wrap: full, e: o.e || 0 });
  if (o.th) {   /* the hem turned under: a narrow band inside, so the edge has a thickness */
    const H = [P[T.length - 1], P[T.length - 1].map(p => [p[0] * (1 - o.th / Math.max(0.05, Math.hypot(p[0], p[2]) * BODYK74)), p[1] + 0.004, p[2] * (1 - o.th / Math.max(0.05, Math.hypot(p[0], p[2]) * BODYK74))])];
    B.grid(H, () => o.edge || o.col(T.length - 1, 0, H[0][0][1]), { wrap: full });
  }
  for (let x = n0 + 10; x < B.n; x += 11) B.f[x] = SHB893;   /* (marked: skinned with the arms, in part — skinOf15) */
  return B;
}
/* a marked vertex (body frame) */
function shW893(x, y) { const u = clamp((Math.abs(x) - 0.235) / 0.1, 0, 1); return u * u * (3 - 2 * u) * clamp((1.46 - y) / 0.06, 0, 1); }
function shoulderW893(x, y, z) { void z; return enc855(0, x > 0 ? 18 : 19, shW893(x, y)); }
/* a cloak's yoke point (body frame) placed as the pieces it lies on are skinned */
const _yk893 = new Float64Array(16);
function yokeXf893(P, x, y, z, o) {
  const q = Math.round(shW893(x, y) * 64) / 64;
  if (q <= 0) return xf(P.body, x, y, z, o);
  const A = P.body, Bm = ARM893[x > 0 ? 0 : 1], M = _yk893; for (let i = 0; i < 16; i++) M[i] = A[i] * (1 - q) + Bm[i] * q;
  return xf(M, x, y, z, o);
}

/* ---------- a wide sleeve's mouth: open, lined, the arm inside (bellMouth893) ---------- */
function bellMouth893(A, r0, y0, lin, inner, o) {
  o = o || {}; const dep = o.depth || 0.16, rw = o.rw || 0.058, sz = o.sz, wy = o.wrist === undefined ? -0.6 : o.wrist;
  A.lathe([[rw + 0.008, y0 + dep], [r0 * 0.94, y0 + 0.012], [r0 * 0.97, y0 + 0.002]], (i) => scl(lin, 0.55 + 0.25 * i / 2), { seg: o.seg || 10, sz: sz ? () => sz : undefined });   /* (top first: it faces in) */
  if (inner) A.lathe([[rw, wy], [rw + 0.004, wy + 0.05], [rw + 0.006, y0 + dep + 0.02]], (i) => scl(inner, 0.85 + 0.15 * i / 2), { seg: 9 });   /* the undersleeve to the wrist */
}

/* ---------- a hood lying on the back, on the cloak (hoodOn893) ---------- */
const HD893 = { w: 0.17, h: 0.34, bulge: 0.06, lip: 0.03, NU: 10, NV: 7 };
function gridAt893(P, fi, fj, o, nO) {   /* the cloth at a fractional column and row (bilinear), and its outward normal */
  const n = P.n, M = P.m, i0 = clamp(Math.floor(fi), 0, n - 2), j0 = clamp(Math.floor(fj), 0, M - 2), u = clamp(fi - i0, 0, 1), v = clamp(fj - j0, 0, 1);
  const a = (j0 * n + i0) * 3, b = a + 3, c = a + n * 3, d = c + 3, p = P.p, N = P.N, s = P.sgn || 1;
  for (let k = 0; k < 3; k++) { o[k] = (p[a + k] * (1 - u) + p[b + k] * u) * (1 - v) + (p[c + k] * (1 - u) + p[d + k] * u) * v; nO[k] = ((N[a + k] * (1 - u) + N[b + k] * u) * (1 - v) + (N[c + k] * (1 - u) + N[d + k] * u) * v) * s; }
  const l = Math.hypot(nO[0], nO[1], nO[2]) || 1; nO[0] /= l; nO[1] /= l; nO[2] /= l; return o;
}
function hoodOn893(C, main, ci, look, E) {
  const f = capeArr, H = HD893, NU = H.NU, NV = H.NV, q = [0, 0, 0], nn = [0, 0, 0], col = look.col(ci, 0, 0.8), c0 = [col[0] * 0.92, col[1] * 0.92, col[2] * 0.92, col[3] || 0], lin = look.lin || c0;
  const n = main.n, p = main.p, at = (i, j) => (j * n + i) * 3, ci0 = Math.round(ci), m1 = main.m - 1;
  /* the cloth's row at a fractional height */
  const rowAt = (fj, out) => { const j0 = clamp(Math.floor(fj), 0, m1 - 1), v = clamp(fj - j0, 0, 1); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) out[i * 3 + k] = p[at(i, j0) + k] * (1 - v) + p[at(i, j0 + 1) + k] * v; return out; };
  const colAt = (R, dist) => { let i = ci0, left = Math.abs(dist); const s = dist >= 0 ? 1 : -1;
    while (left > 0) { const i2 = i + s; if (i2 < 0 || i2 > n - 1) return i; const d = Math.hypot(R[i2 * 3] - R[i * 3], R[i2 * 3 + 1] - R[i * 3 + 1], R[i2 * 3 + 2] - R[i * 3 + 2]) || 1e-4; if (d >= left) return i + s * left / d; left -= d; i = i2; }
    return i; };
  /* how far down the back the hood reaches: H.h along the middle column, from just under the collar */
  let J = m1, acc = 0, j = 0; for (; j < m1; j++) { const d = Math.hypot(p[at(ci0, j + 1)] - p[at(ci0, j)], p[at(ci0, j + 1) + 1] - p[at(ci0, j) + 1], p[at(ci0, j + 1) + 2] - p[at(ci0, j) + 2]); if (acc + d >= H.h) { J = j + (H.h - acc) / Math.max(1e-4, d); break; } acc += d; }
  const J0 = Math.min(0.35, J * 0.1), Rw = new Float32Array(n * 3), V = new Float32Array((NV + 1) * (NU + 1) * 6);
  for (let v = 0; v <= NV; v++) { const t = v / NV, fj = J0 + t * (J - J0), w = H.w * Math.pow(1 - t, 0.8) + 0.01; rowAt(fj, Rw);
    for (let u = 0; u <= NU; u++) { const x = u / NU * 2 - 1, o = (v * (NU + 1) + u) * 6; gridAt893(main, colAt(Rw, x * w), fj, q, nn);
      const b = 0.01 + H.bulge * Math.sin(Math.PI * Math.min(1, t * 1.25)) * (1 - x * x); V[o] = q[0] + nn[0] * b; V[o + 1] = q[1] + nn[1] * b; V[o + 2] = q[2] + nn[2] * b; V[o + 3] = nn[0]; V[o + 4] = nn[1]; V[o + 5] = nn[2]; } }
  /* (each triangle through the emitter: the frame's buffer in a match, a mesh builder for a Wardrobe card) */
  const tri = (P0, P1, P2, s, cl) => { const T = TV74; for (let v = 0; v < 3; v++) { const k = [P0, P1, P2][v]; T[v * 3] = V[k]; T[v * 3 + 1] = V[k + 1]; T[v * 3 + 2] = V[k + 2]; T[9 + v * 3] = V[k + 3] * s; T[10 + v * 3] = V[k + 4] * s; T[11 + v * 3] = V[k + 5] * s; } E.out(cl); };
  for (let v = 0; v < NV; v++) for (let u = 0; u < NU; u++) {
    const A = (v * (NU + 1) + u) * 6, Bq = A + 6, Cq = A + (NU + 1) * 6 + 6, D = A + (NU + 1) * 6;
    /* (wound so it faces out along its normal: A-B-C faces along (B-A) x (D-A)) */
    const ux = V[Bq] - V[A], uy = V[Bq + 1] - V[A + 1], uz = V[Bq + 2] - V[A + 2], wx = V[D] - V[A], wy = V[D + 1] - V[A + 1], wz = V[D + 2] - V[A + 2];
    const fw = (uy * wz - uz * wy) * V[A + 3] + (uz * wx - ux * wz) * V[A + 4] + (ux * wy - uy * wx) * V[A + 5] < 0;
    const xm = (u + 0.5) / NU * 2 - 1, tm = (v + 0.5) / NV, cc = tm < 0.24 * Math.sqrt(Math.max(0, 1 - xm * xm)) ? lin : c0;   /* (the opening at the top: its lining seen) */
    if (!fw) { tri(A, Bq, Cq, 1, cc); tri(A, Cq, D, 1, cc); if (E.lin) { tri(A, Cq, Bq, -1, lin); tri(A, D, Cq, -1, lin); } }
    else { tri(A, Cq, Bq, 1, cc); tri(A, D, Cq, 1, cc); if (E.lin) { tri(A, Bq, Cq, -1, lin); tri(A, Cq, D, -1, lin); } }
  }
  /* the opening: its edge turned up a little at the collar, the lining showing */
  const L = new Float32Array(12);
  for (let u = 0; u < NU; u++) { const A = u * 6, Bq = A + 6, up = H.lip, T = TV74;
    const P = [[V[A], V[A + 1], V[A + 2]], [V[Bq], V[Bq + 1], V[Bq + 2]], [V[Bq] + V[Bq + 3] * up, V[Bq + 1] + up, V[Bq + 2] + V[Bq + 5] * up], [V[A] + V[A + 3] * up, V[A + 1] + up, V[A + 2] + V[A + 5] * up]], Nn = [V[A + 3], V[A + 4], V[A + 5]];
    for (const [a, b2, c2] of [[0, 1, 2], [0, 2, 3]]) { for (let v = 0; v < 3; v++) { const q = P[[a, b2, c2][v]]; T[v * 3] = q[0]; T[v * 3 + 1] = q[1]; T[v * 3 + 2] = q[2]; T[9 + v * 3] = Nn[0]; T[10 + v * 3] = Nn[1]; T[11 + v * 3] = Nn[2]; } E.out(lin); } }
  void L; void f;
}

/* ---------- the sleeve's top: a round shoulder cap (TOP893) ---------- */
const TOP893 = [[0.0889, 0.022], [0.0797, 0.0425], [0.0651, 0.06], [0.046, 0.0736], [0.0238, 0.082], [0, 0.085]];   /* (2.6 cm high once pressed: SLV892.flat) */

/* ---------- a sheet over one shoulder (sashTop893) ---------- */
function sashTop893(Z, pc, a, H) {
  const top = Math.PI / 2, y = a <= top ? Z.lo + (Z.hi - Z.lo) * Math.pow(clamp((a - pc.a0) / (top - pc.a0), 0, 1), 1.4) : Z.hi + (Z.fr - Z.hi) * clamp((a - top) / Math.max(0.1, pc.a1 - top), 0, 1);
  const dx = Math.sin(a), dz = -Math.cos(a), cl = LAY893.clear; let r = 0;
  for (let d = -cl; d <= cl + 1e-9; d += 0.005) r = Math.max(r, hulAt893(H, y + d, dx, dz) + Math.sqrt(Math.max(0, cl * cl - d * d)));   /* (clear of the shoulder's slope, not only beside it: a disc rolled over the hull, as layCols893) */
  return [dx * r, y, dz * r];
}

/* ---------- a great sleeve that hangs from the arm (pc.arm: +1 the left arm, -1 the right) ---------- */
const SLV893 = { y0: -0.04, y1: -0.6, r: 0.07, depth: 0.42 };
function armLayout893(pc, F, i, j, out) {
  const s = pc.arm, u = i / Math.max(1, pc.n - 1), v = j / Math.max(1, pc.m - 1), y = SLV893.y0 + (SLV893.y1 - SLV893.y0) * u, SF = F.sf893;
  let cx = 0, cz = 0, r = SLV893.r;
  if (SF) {   /* (the arm as the cloth meets it there — armCaps892's shapes: the sleeve's own width and middle, and the margin) */
    const mg = CLK892.margin, w = (q) => Math.max(0.06, SF[q][2]), dn = Math.max(SHL892.down, w(0) + mg - 0.005);
    if (y > -ELB15) { const t = clamp((-y - dn) / (ELB15 - dn), 0, 1); cx = SF[0][0] + (SF[1][0] - SF[0][0]) * t; cz = SF[0][1] + (SF[1][1] - SF[0][1]) * t; r = w(0) + mg + (w(1) - w(0)) * t; }
    else { const t = clamp((-y - ELB15) / (0.6 - ELB15), 0, 1), r0 = Math.max(w(1), w(2)) + mg + 0.005, r1 = Math.max(w(2), w(3)) + mg + 0.005; cx = SF[1][0] + (SF[3][0] - SF[1][0]) * t; cz = SF[1][1] + (SF[3][1] - SF[1][1]) * t; r = r0 + (r1 - r0) * t; }
  }
  out[0] = cx + s * 0.005; out[1] = y; out[2] = cz - (r + 0.004) - SLV893.depth * v; return out;   /* (its top along the back of the sleeve; the cloth falls from there) */
}
/* a sleeve point (arm coordinates) to the world: the upper arm's bone above the elbow, the forearm's below */
function armXf893(P, pc, x, y, z, o) { const U = pc.arm > 0 ? P.armL : P.armR, F = (pc.arm > 0 ? P.foreL : P.foreR) || U; return xf(y > -ELB15 ? U : F, x, y, z, o); }

/* ---------- the yoke drapes down the arm (pins893) ---------- */
const PIN893 = { y: 1.33 };
function pins893(P, yk) {
  if (P.pk893 && P.pkL893 === P.L && P.pkY893 === yk) return P.pk893;
  const n = P.n, nY = n * yk, pk = new Uint8Array(nY);
  for (let idx = 0; idx < nY; idx++) { const x = P.L[idx * 3], y = P.L[idx * 3 + 1], w = shW893(x, y); pk[idx] = idx < 2 * n || y >= PIN893.y || (w > 0.02 && w < 0.98) ? 1 : 0; }   /* (and where the robe under it moves partly with the arm — shW893 — it is carried as the robe is: the robe's measure,…) */
  P.pk893 = pk; P.pkL893 = P.L; P.pkY893 = yk; return pk;
}

/* a cloth point (world) pushed out of the robe again */
function envAgain893(m, F, p, k, c, s, cl, sl, by) {
  const dx = p[k] - m.pos.x, dz = p[k + 2] - m.pos.z, dy = p[k + 1] - by, lz0 = s * dx + c * dz, lx = c * dx - s * dz, ly = cl * dy + sl * lz0, lz = -sl * dy + cl * lz0;
  if (ly < ENV892.y0 || !envOut892(F.hang892, lx, ly, lz, _e892)) return;
  const wy = cl * _e892.y - sl * _e892.z, wz0 = sl * _e892.y + cl * _e892.z;
  p[k] = m.pos.x + c * _e892.x + s * wz0; p[k + 1] = by + wy; p[k + 2] = m.pos.z - s * _e892.x + c * wz0;
}

/* ---------- a yoke of four rows (YOKE893) ---------- */
const YOKE893 = 4;
for (const k in CAPE74) { const S = CAPE74[k]; if (S.band || S.sash || S.yk) continue; S.yk = YOKE893; for (const pc of S.pcs) if (!pc.arm) pc.m += 1; }

/* v89.2's fine measure of the robe */

/* ---------- a hat that falls onto the shoulders (hoodFit893) ---------- */
const HDB893 = 894, HCUT893 = -0.02, HFIT893 = { out: 0.04, flare: 0.12, y1: 1.44, band: 0.06, drop: 1 };   /* (drop: a cape standing out past the shoulders lies down them, as long from the neck as it was) */
/* bone 20: the head, for points in the body's frame */
const HEADB893 = M4.create();
function headB893(P) { M4.copy(HEADB893, P.head); M4.translate(HEADB893, 0, -1.45, 0); }
function hoodW893(x, y, z) {
  void z; const u = clamp((y - 1.3) / 0.12, 0, 1), wh = u * u * (3 - 2 * u), wa = shW893(x, y);   /* (all the head's from 1.42 m up: the hood's own seam with the head turns as one) */
  return wa > wh ? enc855(0, x > 0 ? 18 : 19, wa) : enc855(0, 20, wh);
}
function hoodFit893(body, head, arm, c, h0) {
  if ((!c.hatT && !cowl90(c)) || head.n <= h0) return;   /* (the cowl too) */
  const S = c.hatD && c.hatD.set && SETS84[c.hatD.set], tuck = !!(S && S.hatFit === 'tuck' && c.hatT), hf = head.f, move = [];   /* (a set's own hat tucked in; its cowl, before the hat is found, lies on the shoulders like any other) */
  let w = h0;
  for (let t = h0; t + 33 <= head.n; t += 33) { if (Math.min(hf[t + 1], hf[t + 12], hf[t + 23]) < HCUT893) move.push(hf.slice(t, t + 33)); else { if (w !== t) hf.copyWithin(w, t, t + 33); w += 33; } }
  if (!move.length) return;
  head.n = w;
  const Hh = tuck ? null : hull893({ mesh: { body: { cpu: body.f.subarray(0, body.n) }, arm: { cpu: arm.f.subarray(0, arm.n) } } }), n0 = body.n, F = HFIT893;
  const need = (x, y, z) => hulAt893(Hh, y, x, z) + F.out + (y < 1.3 ? F.flare * (1.3 - y) : 0), laid = [], stand = !!(S && S.hatFit === 'stand' && c.hatT);   /* (stand: a set's stiff hood cape keeps its own shape over the cloak) */
  body.grow(move.length * 33); const bf = body.f;   /* (after it grows: grow() may give it a new array) */
  for (const T of move) {
    let lay = false;
    for (let v = 0; v < 3; v++) {
      const k = v * 11; let x = T[k], y = T[k + 1] + 1.45, z = T[k + 2];
      if (Hh && y < F.y1) { const r = Math.hypot(x, z); if (r > 1e-4) {
        const f = clamp((F.y1 - y) / F.band, 0, 1), n1 = need(x, y, z);
        if (r < n1) { const s = (r + (n1 - r) * f) / r; x *= s; z *= s; }   /* (inside the shoulders: out onto them) */
        else if (f > 0 && !stand) { const d = Math.max(0, F.y1 - y), y2 = y - (Math.hypot(d, r - n1) - d) * F.drop * f, s = (r + (need(x, y2, z) - r) * f) / r; x *= s; z *= s; y = y2; lay = true; }   /* (standing off them: laid on them, its reach from the neck kept) */
      } }
      const o = body.n; bf.set(T.subarray(k, k + 11), o); bf[o] = x; bf[o + 1] = y; bf[o + 2] = z; bf[o + 10] = HDB893; body.n += 11;
    }
    if (lay) laid.push(body.n - 33);
  }
  if (laid.length) {   /* the laid cape's normals from its new shape (smooth across its shared points, still facing out) */
    const N = new Map(), key = o => Math.round(bf[o] * 1e4) + ',' + Math.round(bf[o + 1] * 1e4) + ',' + Math.round(bf[o + 2] * 1e4);
    for (const t of laid) {
      const ux = bf[t + 11] - bf[t], uy = bf[t + 12] - bf[t + 1], uz = bf[t + 13] - bf[t + 2], vx = bf[t + 22] - bf[t], vy = bf[t + 23] - bf[t + 1], vz = bf[t + 24] - bf[t + 2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      if (nx * (bf[t + 3] + bf[t + 14] + bf[t + 25]) + ny * (bf[t + 4] + bf[t + 15] + bf[t + 26]) + nz * (bf[t + 5] + bf[t + 16] + bf[t + 27]) < 0) { nx = -nx; ny = -ny; nz = -nz; }
      for (let v = 0; v < 3; v++) { const kk = key(t + v * 11), a = N.get(kk); if (a) { a[0] += nx; a[1] += ny; a[2] += nz; } else N.set(kk, [nx, ny, nz]); }
    }
    for (const t of laid) for (let v = 0; v < 3; v++) { const o = t + v * 11, a = N.get(key(o)), l = Math.hypot(a[0], a[1], a[2]); if (l > 1e-12 && a[0] * bf[o + 3] + a[1] * bf[o + 4] + a[2] * bf[o + 5] > -0.2 * l) { bf[o + 3] = a[0] / l; bf[o + 4] = a[1] / l; bf[o + 5] = a[2] / l; } }
  }
  if (c.keep84 && c.keep84[1] === n0) c.keep84[1] = body.n; else if (!c.keep84) c.keep84 = [n0, body.n];   /* (never cut away with a moving skirt: cut65) */
}
//# sourceURL=game/4-mages/2010_v89_3_tailor.js
