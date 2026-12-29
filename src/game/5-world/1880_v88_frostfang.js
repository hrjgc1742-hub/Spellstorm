/* ===== 1880_v88_frostfang.js · 5 World ===== */ 'use strict';
/* ===== The Frostfang — a mountain of ice spikes ===== */
const FF88 = {
  name: 'The Frostfang', was: 'Frostpeak', off: false, fogK: 2.1, tipMax: 172, gap: 2.5,
  ice: { pale: [0.7, 0.88, 0.98], white: [0.88, 0.96, 1.0], mid: [0.44, 0.72, 0.94], deep: [0.15, 0.42, 0.8], snow: [0.93, 0.96, 1.0],
    crack: [0.5, 0.95, 1.0], ground: [0.8, 0.9, 0.98], glaze: [0.58, 0.78, 0.94] },
  w: null, core: null, spikes: [], fields: [], discs: [], zones: [], old: [], meshA: null, meshB: null, meshF: [], stats: null
};

/* ---------- the old peak (buildPOICore's 'peak'): built as before (its dice), its look taken out at once, its colliders after the trees ---------- */
function oldPeakFF88() { return BLD ? { n: BLD.map(b => b.n), c: WORLD.cols.length, a: DEC_A ? DEC_A.length : 0, b: DEC_B ? DEC_B.length : 0, s: DEC_S ? DEC_S.length : 0 } : null; }
function oldPeakOutFF88(o) {
  FF88.old = WORLD.cols.slice(o.c); for (const c of FF88.old) c.oldPeak88 = true;
  if (!FF88.off) { BLD.forEach((b, k) => { if (b.n > o.n[k]) b.n = o.n[k]; }); if (DEC_A) DEC_A.length = o.a; if (DEC_B) DEC_B.length = o.b; if (DEC_S) DEC_S.length = o.s; }   /* (and its fallback shadows, their own buffer since v94.2) */
}

function freeFF88() {
  for (const m of [FF88.meshA, FF88.meshB].concat(FF88.meshF.map(M => M.mesh))) if (m) freeMesh(m);
  Object.assign(FF88, { w: null, core: null, spikes: [], fields: [], discs: [], zones: [], meshA: null, meshB: null, meshF: [], stats: null });
}
/* a collider out of the world (addCol's own cells) */
function dropColFF88(c) {
  const GS = WORLD.GS, H = WORLD.HALF, GN = WORLD.GN;
  const i0 = Math.max(0, Math.floor((c.x - c.br + H) / GS)), i1 = Math.min(GN - 1, Math.floor((c.x + c.br + H) / GS));
  const j0 = Math.max(0, Math.floor((c.z - c.br + H) / GS)), j1 = Math.min(GN - 1, Math.floor((c.z + c.br + H) / GS));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const cell = WORLD.grid[j * GN + i], k = cell.indexOf(c); if (k >= 0) cell.splice(k, 1); }
  const k = WORLD.cols.lastIndexOf(c); if (k >= 0) WORLD.cols.splice(k, 1); c.gone = true;
}

/* ---------- a spike: root (x, y, z), height h (root to tip, straight up), radius r at the root ((1-t)^pw), lean (lx, lz) ---------- */
function axisFF88(S, t) { const k = S.h * (0.7 * t + 0.3 * t * t); return [S.x + S.lx * k, S.y + S.h * t, S.z + S.lz * k]; }
function radFF88(S, t) { return S.r * Math.pow(Math.max(0, 1 - t), S.pw); }
function xsecFF88(S, y) { const t = (y - S.y) / S.h; if (t < S.tb || t > S.cut) return null; const a = axisFF88(S, t), r = radFF88(S, t); return { x: a[0], z: a[2], rmax: r * 1.12, rmin: r * Math.cos(Math.PI / S.n) * S.fl * 0.9 }; }
function footFF88(x, z, r) { let lo = 1e9, hi = -1e9; for (let k = 0; k <= 8; k++) { const a = k / 8 * TAU, d = k === 8 ? 0 : r, h = terrainH(x + Math.cos(a) * d, z + Math.sin(a) * d); lo = Math.min(lo, h); hi = Math.max(hi, h); } return [lo, hi]; }
function newSpikeFF88(o) {
  const S = Object.assign({ pw: 0.9, n: 6, fl: 1, ang: 0, tw: 0, tb: 0, cut: 1, inset: 0, kind: 'small', cols: [] }, o);
  if (S.g === undefined) { const [lo] = footFF88(S.x, S.z, S.r); S.g = lo; S.y = lo - 0.7 - S.r * 0.12; S.tb = 0; }
  S.tip = axisFF88(S, S.cut)[1]; S.lean = hyp(S.lx, S.lz); return S;
}

/* ---------- may it stand here? ---------- */
function clearFF88(S, mine, strict) {
  const g = S.g, P = axisFF88(S, Math.max(S.tb, (g + 1 - S.y) / S.h));
  if (terrainH(P[0], P[2]) < 1.5) return false;
  for (const u of WORLD.ups) if (hyp(u.x - P[0], u.z - P[2]) < S.r + 9) return false;
  for (const s of WORLD.springs) if (hyp(s.x - P[0], s.z - P[2]) < S.r + 9) return false;
  for (const s of WORLD.sites) if (hyp(s.x - P[0], s.z - P[2]) < s.r * 1.6 + S.r + 8) return false;
  for (const q of ROADPTS48) if (Math.abs(q[0] - P[0]) < S.r + 10 && hyp(q[0] - P[0], q[1] - P[2]) < S.r + 10) return false;
  for (const c of WORLD.craters88 || []) if (hyp(c.x - P[0], c.z - P[2]) < c.r + S.r + 10) return false;
  for (const p of WORLD.pois) if (p.kind !== 'peak' && p.kind !== 'sky' && hyp(p.x - P[0], p.z - P[2]) < p.r * (strict ? 1 : 1.25) + S.r + (strict ? 40 : 6)) return false;
  for (const I of WORLD.isles) if (hyp(I.x - P[0], I.z - P[2]) < I.r + S.r + 20 && S.tip > I.y - 14) return false;
  const ys = [g + 0.7, g + 1.5], reach = S.r + S.h * S.lean + 8;
  let ok = true;
  forCols(P[0], P[2], reach, c => {
    if (c.ice88 || c.oldPeak88) return false;
    if (c.tree) {   /* a tree keeps its crown clear (none is cut or hidden) */
      const T = c.tree, cr = 2.3 * (T.s || 1) + 0.4;
      for (const y of [T.y + 0.5, T.y + 2.5 * (T.s || 1), T.y + 5 * (T.s || 1)]) { const X = xsecFF88(S, y); if (X && hyp(X.x - T.x, X.z - T.z) < X.rmax + (y < T.y + 1 ? 1.2 : cr)) { ok = false; return true; } }
      return false;
    }
    for (const y of ys) {
      if (c.bot > y || c.top < y) continue; const X = xsecFF88(S, y); if (!X) continue;
      const d = hyp(X.x - c.x, X.z - c.z), hi = d - X.rmax - (c.t === 0 ? c.r : c.br), lo = d - X.rmin - (c.t === 0 ? c.r : Math.min(c.hw, c.hd));
      if (c.bld || c.piece || c.dyn) { if (hi < FF88.gap + 2) { ok = false; return true; } continue; }
      if (hi < FF88.gap && lo > -0.4) { ok = false; return true; }
    }
    return false;
  });
  if (!ok) return false;
  for (const Q of mine) if (!pairFF88(S, Q)) return false;
  return true;
}
/* two spikes: where a mage walks between them they touch, or leave 2.5 m */
function pairFF88(A, B) {
  const a = axisFF88(A, Math.max(A.tb, (A.g + 1 - A.y) / A.h)), b = axisFF88(B, Math.max(B.tb, (B.g + 1 - B.y) / B.h));
  if (hyp(a[0] - b[0], a[2] - b[2]) > A.r + B.r + (A.h * A.lean + B.h * B.lean) * 0.2 + 6) return true;
  const g = terrainH((a[0] + b[0]) / 2, (a[2] + b[2]) / 2);
  let near = false, far = false;
  for (const y of [g + 0.6, g + 1.2, g + 1.9]) {
    const X = xsecFF88(A, y), Y = xsecFF88(B, y); if (!X || !Y) continue;
    const d = hyp(X.x - Y.x, X.z - Y.z);
    if (d - X.rmin - Y.rmin <= -0.4) near = true; else if (d - X.rmax - Y.rmax >= FF88.gap) far = true; else return false;
  }
  return !(near && far);
}

/* ---------- the formation ---------- */
function layoutPeakFF88(p, R, out) {
  const U = (a, b) => a + (b - a) * R(), cx = p.x, cz = p.z, summit = terrainH(cx, cz), sun = [Math.cos(SUN_AZ), Math.sin(SUN_AZ)];
  /* the colossal spike: its root deep in the mountain */
  const L = U(100, 130), lean = U(0.05, 0.12), la = R() * TAU, oa = R() * TAU, od = R() * 2.5, h = L / Math.sqrt(1 + lean * lean);
  const tipY = Math.min(summit + 0.8 * L, FF88.tipMax), y0 = tipY - h, rs = clamp(0.15 * (tipY - summit), 9.5, 12.5), ts = (summit - y0) / h, r0 = rs / Math.pow(1 - ts, 0.9);
  const C = newSpikeFF88({ kind: 'colossal', x: cx + Math.cos(oa) * od, z: cz + Math.sin(oa) * od, y: y0, g: summit, h, r: r0, lx: Math.cos(la) * lean, lz: Math.sin(la) * lean,
    n: 9, tw: U(-0.35, 0.35), tb: Math.max(0, (summit - 12 - y0) / h), inset: 0.13, ang: R() * TAU, len: L });
  out.push(C);
  /* the crown: 5-8 great spikes rooted in its flanks, leaning outward (a crown that touches its trunk shuts no pocket) */
  const want = 5 + Math.floor(R() * 4);
  for (let tries = 0; tries < 24; tries++) {
    const G0 = [], a0 = R() * TAU;
    for (let k = 0; k < want; k++) {
      for (let t = 0; t < 10; t++) {
        const a = a0 + k / want * TAU + U(-0.22, 0.22), hh = U(42, 80), rg = 0.115 * hh * U(0.9, 1.1), d = rs * 1.02 + rg * 0.45;
        const x = C.x + Math.cos(a) * d, z = C.z + Math.sin(a) * d, [lo] = footFF88(x, z, rg), yy = lo - 0.8 - rg * 0.12, H2 = Math.min(hh, FF88.tipMax - 3 - yy);
        const le = U(0.22, 0.45), lb = a + U(-0.2, 0.2);
        const S = newSpikeFF88({ kind: 'great', x, z, y: yy, g: lo, h: H2, r: rg, lx: Math.cos(lb) * le, lz: Math.sin(lb) * le, n: 7 + Math.floor(R() * 2), tw: U(-0.5, 0.5), inset: 0.12, ang: R() * TAU });
        if (H2 < 38) continue;
        if (G0.every(Q => pairFF88(S, Q)) && clearFF88(S, [])) { G0.push(S); break; }
      }
    }
    if (G0.length >= 5 || tries === 23) { out.push(...G0); break; }
  }
  /* the feet: rows of blades (penitentes: turned across the sun, leaning toward it) and lone spikes; serac blocks */
  const nS = 15 + Math.floor(R() * 16); let ns = 0;
  for (let t = 0; t < 1500 && ns < nS; t++) {
    const a = R() * TAU, d = U(27, 66), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, ox = Math.cos(a), oz = Math.sin(a);
    if (R() < 0.6) {   /* a row of 2-4 blades, east-west, across the sun */
      const m = 2 + Math.floor(R() * 3), ang = SUN_AZ + Math.PI / 2, ux = Math.cos(ang), uz = Math.sin(ang); let s = -1, hh = U(12, 30), placed = 0, prev = null;
      for (let k = 0; k < m && ns < nS; k++) {
        const r = 0.2 * hh, fl = U(0.36, 0.55), le = U(0.12, 0.3), step = prev ? prev.r + r + U(2.8, 4.2) : 0; s += step;
        const bx = x + ux * s, bz = z + uz * s;
        const S = newSpikeFF88({ kind: 'blade', x: bx, z: bz, h: hh, r, pw: 0.95, lx: sun[0] * le + ox * 0.08, lz: sun[1] * le + oz * 0.08, n: 6, fl, ang: ang + U(-0.15, 0.15), tw: U(-0.2, 0.2) });
        if (S.h >= 8 && clearFF88(S, out)) { out.push(S); ns++; placed++; prev = S; }
        hh = Math.max(8, hh * U(0.6, 0.9));
      }
    } else {
      const hh = U(8, 26), r = 0.13 * hh * U(0.9, 1.15), le = U(0.1, 0.35), lb = a + U(-0.5, 0.5);
      const S = newSpikeFF88({ kind: 'small', x, z, h: hh, r, lx: Math.cos(lb) * le, lz: Math.sin(lb) * le, n: 5 + Math.floor(R() * 2), fl: U(0.75, 1), ang: R() * TAU, tw: U(-0.4, 0.4) });
      if (clearFF88(S, out)) { out.push(S); ns++; }
    }
  }
  const nB = 6 + Math.floor(R() * 5);
  for (let t = 0, k = 0; t < 600 && k < nB; t++) {
    const a = R() * TAU, d = U(18, 62), x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, le = U(0.05, 0.22), lb = R() * TAU;
    const S = newSpikeFF88({ kind: 'serac', x, z, h: U(4, 7.5), r: U(1.7, 2.9), pw: 0.3, cut: U(0.55, 0.75), n: 4, fl: U(0.65, 1), ang: R() * TAU, lx: Math.cos(lb) * le, lz: Math.sin(lb) * le });
    if (clearFF88(S, out)) { out.push(S); k++; }
  }
  return C;
}
/* ---------- the fields ---------- */
function layoutFieldsFF88(R, p) {
  const U = (a, b) => a + (b - a) * R(), H = WORLD.HALF * 0.92, sun = [Math.cos(SUN_AZ), Math.sin(SUN_AZ)], F = [], want = 3 + Math.floor(R() * 4);
  for (let t = 0; t < 4000 && F.length < want; t++) {
    const x = U(-H, H), z = U(-H, H), h = terrainH(x, z); if (h < 5) continue;
    const bi = biomeAt(x, z, h); if (bi !== B_FROST && (h < 24 || bi === B_BAD)) continue;   /* (frost, or high ground — not the red badlands) */
    const fr = 15;
    if (WORLD.pois.some(q => q.kind !== 'sky' && hyp(q.x - x, q.z - z) < q.r + 40 + fr)) continue;
    if (p && hyp(p.x - x, p.z - z) < 170) continue;
    if (F.some(Q => hyp(Q.x - x, Q.z - z) < 140)) continue;
    if (WORLD.sites.some(s => hyp(s.x - x, s.z - z) < s.r * 1.6 + 12 + fr)) continue;
    if (ROADPTS48.some(q => hyp(q[0] - x, q[1] - z) < 12 + fr)) continue;
    if ((WORLD.craters88 || []).some(c => hyp(c.x - x, c.z - z) < c.r + 12 + fr)) continue;
    const [lo, hi] = footFF88(x, z, fr); if (lo < 2.5 || hi - lo > 13) continue;
    let trees = 0, built = false; forCols(x, z, fr + 3, c => { if (c.tree && hyp(c.x - x, c.z - z) < fr + 3) trees++; if ((c.bld || c.piece) && hyp(c.x - x, c.z - z) < fr + 8) built = true; });
    if (trees > 5 || built) continue;
    const S0 = [], k = 5 + Math.floor(R() * 8);
    const hc = U(25, 35), lb = R() * TAU, lc = U(0.04, 0.12);
    const C = newSpikeFF88({ kind: 'field', x, z, h: hc, r: 0.125 * hc, n: 7, ang: R() * TAU, tw: U(-0.4, 0.4), inset: 0.1, lx: Math.cos(lb) * lc, lz: Math.sin(lb) * lc });
    if (!clearFF88(C, [], true)) continue;
    S0.push(C);
    for (let q = 0; q < 60 && S0.length < k; q++) {
      const a = R() * TAU, d = U(5, 13), sx = x + Math.cos(a) * d, sz = z + Math.sin(a) * d, ox = Math.cos(a), oz = Math.sin(a), hh = U(10, 24);
      const blade = R() < 0.5, le = blade ? U(0.1, 0.28) : U(0.12, 0.38);
      const S = blade ? newSpikeFF88({ kind: 'field', x: sx, z: sz, h: hh, r: 0.19 * hh, pw: 0.95, lx: sun[0] * le + ox * 0.08, lz: sun[1] * le + oz * 0.08, n: 6, fl: U(0.38, 0.55), ang: SUN_AZ + Math.PI / 2 + U(-0.2, 0.2) })
        : newSpikeFF88({ kind: 'field', x: sx, z: sz, h: hh, r: 0.13 * hh, lx: ox * le, lz: oz * le, n: 5 + Math.floor(R() * 2), fl: U(0.75, 1), ang: R() * TAU, tw: U(-0.4, 0.4) });
      if (clearFF88(S, S0, true)) S0.push(S);
    }
    if (S0.length < 5) continue;
    F.push({ x, z, r: fr, spikes: S0 });
  }
  return F;
}

/* ---------- colliders: a stack along the axis, inside the ice; fine where mages walk ---------- */
function colsFF88(S) {
  const top = S.cut < 1 ? S.cut : 1, blade = S.fl < 0.75, kp = blade ? 0.8 : (1 + Math.cos(Math.PI / S.n)) / 2 * 0.95;
  let t = S.tb, first = true;
  while (t < top - 1e-4) {
    const rr = radFF88(S, t); if (rr < 0.3) break;
    const y = S.y + S.h * t, near = y < S.g + 4;
    let dt = Math.min(top - t, (1 - t) * (1 - Math.pow(0.8, 1 / S.pw)), 10 / S.h, 0.5 * rr / (S.lean * 1.3 * S.h + 1e-6));
    if (near) dt = Math.min(dt, 1.3 / S.h); dt = Math.max(dt, 0.3 / S.h); const tn = Math.min(top, t + dt);
    const a = axisFF88(S, (t + tn) / 2), rq = radFF88(S, t + 0.7 * (tn - t)), bot = first ? y - 2 : y, tp = S.y + S.h * tn;
    const c = blade ? { t: 1, x: a[0], z: a[2], hw: rq * kp, hd: rq * S.fl * kp, cs: Math.cos(S.ang), sn: -Math.sin(S.ang), bot, top: tp, walk: false, ice88: S }
      : { t: 0, x: a[0], z: a[2], r: rq * kp, bot, top: tp, walk: false, ice88: S };
    S.cols.push(addCol(c)); t = tn; first = false;
  }
}
/* where a mage fits (collideMage's own test) and no way out: a pocket. */
function pocketsFF88(cx, cz, R, cs) {
  cs = cs || 1; const n = Math.ceil(2 * R / cs), free = new Uint8Array(n * n), seen = new Uint8Array(n * n), x0 = cx - R, z0 = cz - R, Q = [];
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = x0 + (i + 0.5) * cs, z = z0 + (j + 0.5) * cs, g = groundAt(x, z, terrainH(x, z) + 0.3);
    if (g < WATER_FLOOR + 0.2) continue;
    free[j * n + i] = forCols(x, z, 1.4, c => c.top > g + STEP && c.bot <= g + 1.9 && insideCol(c, x, z, 0.42)) ? 0 : 1;
  }
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if ((i === 0 || j === 0 || i === n - 1 || j === n - 1) && free[j * n + i]) { seen[j * n + i] = 1; Q.push(j * n + i); }
  while (Q.length) { const k = Q.pop(), i = k % n, j = (k - i) / n; for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + di, jj = j + dj; if (ii < 0 || jj < 0 || ii >= n || jj >= n) continue; const kk = jj * n + ii; if (free[kk] && !seen[kk]) { seen[kk] = 1; Q.push(kk); } } }
  const out = []; for (let k = 0; k < n * n; k++) if (free[k] && !seen[k]) { const i = k % n, j = (k - i) / n; out.push([x0 + (i + 0.5) * cs, z0 + (j + 0.5) * cs]); }
  return out;
}
/* a pocket closed: blocks of ice in it */
function unpocketFF88(list, cx, cz, R, keep, base, rng) {
  for (let it = 0; it < 16; it++) {
    const P = pocketsFF88(cx, cz, R, 0.7).filter(q => !base.has(q[0].toFixed(1) + ',' + q[1].toFixed(1))); if (!P.length) return it;
    const seed = P[0], cl = P.filter(q => hyp(q[0] - seed[0], q[1] - seed[1]) < 3.2);   /* (a big pocket gets a block at a time) */
    const px = cl.reduce((a, q) => a + q[0], 0) / cl.length, pz = cl.reduce((a, q) => a + q[1], 0) / cl.length, ext = Math.max(...cl.map(q => hyp(q[0] - px, q[1] - pz)));
    if (it < 12) {
      const S = newSpikeFF88({ kind: 'serac', plug: true, x: px, z: pz, h: 4.5 + rng() * 2, r: 1.32 * (ext + 0.75), pw: 0.15, cut: 0.8, n: 5, fl: 1, ang: rng() * TAU, lx: 0, lz: 0 });
      colsFF88(S); list.push(S); FF88.plugs = (FF88.plugs || 0) + 1; continue;
    }
    let best = null, bd = 1e9; for (const S of list) { if (keep(S)) continue; const d = hyp(S.x - px, S.z - pz) - S.r; if (d < bd) { bd = d; best = S; } }
    if (!best) return -1; for (const c of best.cols) dropColFF88(c); best.cols = []; list.splice(list.indexOf(best), 1); FF88.removed = (FF88.removed || 0) + 1;
  }
  return -1;
}

/* ---------- the look ---------- */
function triFF88(b, A, B, C, cA, cB, cC, O, snow) {
  const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], vx = C[0] - A[0], vy = C[1] - A[1], vz = C[2] - A[2];
  let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = Math.hypot(nx, ny, nz); if (l < 1e-9) return;
  nx /= l; ny /= l; nz /= l;
  if (O && nx * ((A[0] + B[0] + C[0]) / 3 - O[0]) + ny * ((A[1] + B[1] + C[1]) / 3 - O[1]) + nz * ((A[2] + B[2] + C[2]) / 3 - O[2]) < 0) { let q = B; B = C; C = q; q = cB; cB = cC; cC = q; nx = -nx; ny = -ny; nz = -nz; }
  const k = snow ? smoothstep(0.4, 0.78, ny) * snow : 0, W = FF88.ice.snow;
  b.grow(33); const f = b.f; let n = b.n;
  for (let v = 0; v < 3; v++) { const P = v === 0 ? A : v === 1 ? B : C, c = v === 0 ? cA : v === 1 ? cB : cC;
    f[n++] = P[0]; f[n++] = P[1]; f[n++] = P[2]; f[n++] = nx; f[n++] = ny; f[n++] = nz;
    f[n++] = c[0] + (W[0] - c[0]) * k; f[n++] = c[1] + (W[1] - c[1]) * k; f[n++] = c[2] + (W[2] - c[2]) * k; f[n++] = c[3] * (1 - k); f[n++] = 0; }
  b.n = n;
}
function meshSpikeFF88(b, S, R) {
  const I = FF88.ice, n = S.n, ca = Math.cos(S.ang), sa = Math.sin(S.ang), jr = [], ja = [];
  for (let i = 0; i < n; i++) { jr.push(1 + (R() - 0.5) * 0.2); ja.push((R() - 0.5) * 0.3 * TAU / n); }
  const fr = S.kind === 'colossal' ? [0, 0.05, 0.12, 0.21, 0.31, 0.42, 0.54, 0.66, 0.77, 0.87, 0.94] : S.kind === 'great' ? [0, 0.07, 0.18, 0.32, 0.48, 0.64, 0.79, 0.91]
    : S.kind === 'serac' ? [0, 0.45, 1] : S.h > 18 ? [0, 0.1, 0.36, 0.64, 0.86] : [0, 0.14, 0.5, 0.82];
  const top = S.cut < 1 ? S.cut : 1, rings = fr.map((q, k) => {
    const t = S.tb + (top - S.tb) * q, a = axisFF88(S, t), band = k === 0 ? 1.05 : 1 + (R() - 0.5) * 0.12, rr = radFF88(S, t) * band, P = [];
    for (let i = 0; i < n; i++) { const w = i / n * TAU + S.tw * t + ja[i], u = Math.cos(w) * rr * jr[i], v = Math.sin(w) * rr * jr[i] * S.fl; P.push([a[0] + ca * u - sa * v, a[1] + (k && k < fr.length - 1 ? (R() - 0.5) * rr * 0.12 : 0), a[2] + sa * u + ca * v]); }
    return { P, a, t, rr };
  });
  const last = rings.length - 1, col = (k, i) => {
    if (k === 0) return [I.snow[0], I.snow[1], I.snow[2], 0.04];
    const f = k / last; let c = mixc(I.deep, I.pale, clamp(0.25 + 0.85 * f, 0, 1)); if (i % 2) c = mixc(c, I.white, 0.3); if (S.kind === 'serac') c = mixc(c, I.mid, 0.35);
    return [c[0], c[1], c[2], 0.1];
  };
  const deep = [I.deep[0], I.deep[1], I.deep[2], 0.3], cracks = new Set();
  if (S.kind === 'colossal' || S.kind === 'great') for (let q = 0; q < (S.kind === 'colossal' ? 12 : 3); q++) cracks.add((1 + Math.floor(R() * (last - 1))) * 64 + Math.floor(R() * n));
  for (let k = 0; k < last; k++) {
    const A0 = rings[k], A1 = rings[k + 1], O = axisFF88(S, (A0.t + A1.t) / 2);
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, A = A0.P[i], B = A0.P[j], C = A1.P[j], D = A1.P[i], cA = col(k, i), cB = col(k, j), cC = col(k + 1, j), cD = col(k + 1, i);
      if (S.inset && k > 0 && !cracks.has(k * 64 + i)) {   /* a flute up the face: the deep blue core seen through the ice, unbroken from ring to ring */
        const O0 = A0.a, O1 = A1.a, M0 = [0, 1, 2].map(q => { const m = (A[q] + B[q]) / 2; return m + (O0[q] - m) * S.inset * (q === 1 ? 0 : 1); }), M1 = [0, 1, 2].map(q => { const m = (D[q] + C[q]) / 2; return m + (O1[q] - m) * S.inset * (q === 1 ? 0 : 1); });
        const d0 = k === 1 ? cA : deep;
        triFF88(b, A, M0, M1, cA, d0, deep, O, 0.8); triFF88(b, A, M1, D, cA, deep, cD, O, 0.8); triFF88(b, M0, B, C, d0, cB, cC, O, 0.8); triFF88(b, M0, C, M1, d0, cC, deep, O, 0.8);
      } else {
        triFF88(b, A, B, C, cA, cB, cC, O, 0.9); triFF88(b, A, C, D, cA, cC, cD, O, 0.9);
        if (cracks.has(k * 64 + i)) crackFF88(b, A, B, C, D, O, R, S.kind === 'colossal' ? 0.45 : 0.28);
      }
    }
  }
  const L = rings[last], O = [L.a[0], L.a[1] - 1, L.a[2]];
  if (S.cut >= 1) { const T = axisFF88(S, 1), cT = [I.white[0], I.white[1], I.white[2], 0.14]; for (let i = 0; i < n; i++) triFF88(b, L.P[i], L.P[(i + 1) % n], T, col(last, i), col(last, (i + 1) % n), cT, O, 0.9); }
  else { const T = [L.a[0] + (R() - 0.5) * L.rr * 0.5, L.a[1] + L.rr * 0.3, L.a[2] + (R() - 0.5) * L.rr * 0.5], cS = [I.snow[0], I.snow[1], I.snow[2], 0.03]; for (let i = 0; i < n; i++) triFF88(b, L.P[i], L.P[(i + 1) % n], T, cS, cS, cS, O, 1); }
}
/* a crack: a thin glowing seam up the face, a little proud of it */
function crackFF88(b, A, B, C, D, O, R, w) {
  const m0 = [0, 1, 2].map(q => A[q] + (B[q] - A[q]) * (0.35 + R() * 0.3)), m1 = [0, 1, 2].map(q => D[q] + (C[q] - D[q]) * (0.35 + R() * 0.3));
  const sx = B[0] - A[0], sz = B[2] - A[2], sl = Math.hypot(sx, sz) || 1, ox = sx / sl, oz = sz / sl, j = (R() - 0.5) * sl * 0.3;
  const mid = [(m0[0] + m1[0]) / 2 + ox * j, (m0[1] + m1[1]) / 2, (m0[2] + m1[2]) / 2 + oz * j];
  const cx = (A[0] + C[0]) / 2 - O[0], cz = (A[2] + C[2]) / 2 - O[2], cl = Math.hypot(cx, cz) || 1, px = cx / cl * 0.12, pz = cz / cl * 0.12;
  const I = FF88.ice, c = [I.crack[0], I.crack[1], I.crack[2], 0.95], P = [m0, mid, m1].map(p => [p[0] + px, p[1], p[2] + pz]);
  for (let s = 0; s < 2; s++) { const p = P[s], q = P[s + 1], a = [p[0] - ox * w, p[1], p[2] - oz * w], bq = [p[0] + ox * w, p[1], p[2] + oz * w], cq = [q[0] + ox * w * 0.7, q[1], q[2] + oz * w * 0.7], d = [q[0] - ox * w * 0.7, q[1], q[2] - oz * w * 0.7];
    triFF88(b, a, bq, cq, c, c, c, O, 0); triFF88(b, a, cq, d, c, c, c, O, 0); }
}
/* snow drifts (low: a mage's feet in the snow, nothing to walk round) and shards at a spike's foot */
function footDecoFF88(b, S, R, nd, nsh) {
  const I = FF88.ice, P = axisFF88(S, Math.max(S.tb, (S.g + 0.5 - S.y) / S.h)), r = Math.max(1, radFF88(S, Math.max(S.tb, (S.g + 0.5 - S.y) / S.h)));
  for (let k = 0; k < nd; k++) {   /* (laid on the slope: tilted to the ground, sunk to show 0.4 m at most) */
    const a = R() * TAU, d = r * (0.85 + R() * 0.3), x = P[0] + Math.cos(a) * d, z = P[2] + Math.sin(a) * d, rad = Math.min(4.5, r * (0.3 + R() * 0.3) + 0.8), sy = 0.28, g = terrainH(x, z);
    const sx = (terrainH(x + 1, z) - terrainH(x - 1, z)) / 2, sz = (terrainH(x, z + 1) - terrainH(x, z - 1)) / 2, sp = R() * TAU;
    b.push().t(x, g - rad * sy * 1.15 + 0.4, z).rz(Math.atan(sx)).rx(-Math.atan(sz)).ry(sp).ico(rad, I.snow, { jit: 0.15, vary: 0.04, sy, sx: 1.25, e: 0.1 }).pop();
  }
  for (let k = 0; k < nsh; k++) {
    const a = R() * TAU, d = r + 0.6 + R() * 2.2, x = P[0] + Math.cos(a) * d, z = P[2] + Math.sin(a) * d, s = 0.35 + R() * 0.25;
    b.push().t(x, terrainH(x, z) - 0.12, z).ry(R() * TAU).rz((R() - 0.5) * 1.3).rx((R() - 0.5) * 1.3).crystal(5, s * 0.45, s * 1.1, R() < 0.5 ? I.mid : I.pale, { e: 0.18, hb: s * 0.2 }).pop();
  }
}

/* ---------- the ground round the ice: frozen (in place in the chunks; on the map through groundColor: frostFF88) ---------- */
function frostFF88(c, x, z) { return FF88.zones.length && frostTintFF88(c, x, z) || c; }
function frostTintFF88(c, x, z) {
  let w = 0; for (const Z of FF88.zones) { const dx = x - Z.x, dz = z - Z.z; if (Math.abs(dx) > Z.r1 || Math.abs(dz) > Z.r1) continue; const d = Math.hypot(dx, dz); if (d < Z.r1) w = Math.max(w, (1 - smoothstep(Z.r0, Z.r1, d)) * Z.k); }
  if (w <= 0.002) return null;
  const v = NZ.g(x * 0.06 + 3, z * 0.06 - 8) * 0.5 + 0.5, I = FF88.ice;
  return mixc(c, mixc(I.ground, I.glaze, smoothstep(0.42, 0.68, v)), w);
}
function frostGroundFF88() {
  const per = WORLD.N / CHN, nT = per * per * 2, cs = WORLD.HALF * 2 / CHN; let n = 0;
  for (let k = 0; k < BLD.length; k++) {
    const x0 = -WORLD.HALF + (k % CHN) * cs, z0 = -WORLD.HALF + Math.floor(k / CHN) * cs;
    if (!FF88.zones.some(Z => Z.x + Z.r1 > x0 && Z.x - Z.r1 < x0 + cs && Z.z + Z.r1 > z0 && Z.z - Z.r1 < z0 + cs)) continue;
    const f = BLD[k].f, m = Math.min(nT, Math.floor(BLD[k].n / 33));
    for (let q = 0; q < m; q++) {
      const o = q * 33, c = frostTintFF88([f[o + 6], f[o + 7], f[o + 8]], (f[o] + f[o + 11] + f[o + 22]) / 3, (f[o + 2] + f[o + 13] + f[o + 24]) / 3); if (!c) continue;
      for (const v of [0, 11, 22]) { f[o + v + 6] = c[0]; f[o + v + 7] = c[1]; f[o + v + 8] = c[2]; } n++;
    }
  }
  return n;
}
/* on the map: the spikes as small pale marks */
function mapFF88() {
  if (!WORLD.map || !FF88.spikes.length) return;
  const cx = WORLD.map.getContext('2d'), S = WORLD.map.width, H = WORLD.HALF, P = v => (v + H) / (2 * H) * S;
  cx.fillStyle = 'rgba(215,240,255,0.95)'; cx.strokeStyle = 'rgba(40,90,150,0.8)'; cx.lineWidth = 0.6;
  for (const Sp of FF88.spikes.slice().sort((a, b) => a.h - b.h)) { const w = clamp(Sp.r * S / (2 * H) * 1.4, 0.8, 4), hh = clamp(Sp.h * S / (2 * H) * 0.45, 1.5, 14), x = P(Sp.x), y = P(Sp.z);
    cx.beginPath(); cx.moveTo(x - w, y + w * 0.4); cx.lineTo(x, y - hh); cx.lineTo(x + w, y + w * 0.4); cx.closePath(); cx.fill(); cx.stroke(); }
}

/* ---------- the build (after the trees; before the chunks are made) ---------- */
function buildFF88() {
  freeFF88();
  const p = WORLD.pois.find(q => q.kind === 'peak'); if (!p || !BLD) return;
  for (const c of FF88.old) dropColFF88(c); FF88.old = []; FF88.removed = 0; const t0 = Date.now();
  const R = mulberry32((WORLD.seed * 977 + 88) | 0), all = [];
  const C = layoutPeakFF88(p, R, all), F = layoutFieldsFF88(R, p);
  const key = L => new Set(L.map(q => q[0].toFixed(1) + ',' + q[1].toFixed(1)));   /* (a pocket there before the ice is not the ice's) */
  const b0 = key(pocketsFF88(p.x, p.z, 84, 0.7)), bF = F.map(Fi => key(pocketsFF88(Fi.x, Fi.z, Fi.r + 12, 0.7)));
  for (const S of all) colsFF88(S); for (const Fi of F) for (const S of Fi.spikes) colsFF88(S);
  const core = S => S.kind === 'colossal' || S.kind === 'great';
  FF88.plugs = 0; const pk = [unpocketFF88(all, p.x, p.z, 84, core, b0, R)];
  F.forEach((Fi, i) => pk.push(unpocketFF88(Fi.spikes, Fi.x, Fi.z, Fi.r + 12, S => S === Fi.spikes[0], bF[i], R)));
  FF88.base = [b0].concat(bF);   /* (the pockets there before the ice: the tests leave them out) */
  FF88.basePockets = b0.size + bF.reduce((a, s) => a + s.size, 0);
  /* the meshes: the feet (A) and the crown (B), one a field */
  const A = new MB(R), B = new MB(R);
  for (const S of all) { const b = core(S) ? B : A; meshSpikeFF88(b, S, R); footDecoFF88(A, S, R, S.kind === 'colossal' ? 7 : core(S) ? 3 : S.kind === 'serac' ? 1 : 2, core(S) ? 4 : 1); }
  const triA = A.n / 33, triB = B.n / 33; FF88.meshA = A.build(); FF88.meshB = B.build();
  let triF = 0;
  for (const Fi of F) { const b = new MB(R); for (const S of Fi.spikes) { meshSpikeFF88(b, S, R); footDecoFF88(b, S, R, 2, 1); } triF += b.n / 33; let r = 0; for (const S of Fi.spikes) r = Math.max(r, hyp(S.x - Fi.x, S.z - Fi.z) + S.r + S.h * S.lean); FF88.meshF.push({ mesh: b.build(), x: Fi.x, z: Fi.z, r: r + 4 }); }
  let rA = 0, rB = 0, rc = 0; for (const S of all) { const e = hyp(S.x - p.x, S.z - p.z) + S.r + S.h * S.lean * 1.05; if (core(S)) { rB = Math.max(rB, e); rc = Math.max(rc, hyp(S.x - p.x, S.z - p.z) + radFF88(S, Math.max(S.tb, (S.g + 1 - S.y) / S.h))); } else rA = Math.max(rA, e); }
  FF88.core = { x: p.x, z: p.z, rA: rA + 8, rB: rB + 8, y: terrainH(p.x, p.z) };
  FF88.discs = [{ x: C.x, z: C.z, r: rc + 1 }].concat(F.map(Fi => { let r = 0; for (const S of Fi.spikes) r = Math.max(r, hyp(S.x - Fi.x, S.z - Fi.z) + S.r); return { x: Fi.x, z: Fi.z, r: r + 1 }; }));
  FF88.zones = [{ x: p.x, z: p.z, r0: 46, r1: 80, k: 0.8 }].concat(F.map(Fi => ({ x: Fi.x, z: Fi.z, r0: Fi.r * 0.7, r1: Fi.r + 12, k: 0.75 })));
  const recol = frostGroundFF88();
  FF88.spikes = all.concat(...F.map(Fi => Fi.spikes)); FF88.fields = F; FF88.p = p; FF88.w = WORLD.chunks;
  let h = 0; for (const S of FF88.spikes) for (const v of [S.x, S.z, S.y, S.h, S.r, S.lx, S.lz]) h = (h * 31 + Math.round(v * 1000)) | 0;
  const by = k => all.filter(S => S.kind === k);
  FF88.stats = { name: p.name, colossal: by('colossal').length, great: by('great').length, feet: by('small').length + by('blade').length, blades: by('blade').length, seracs: by('serac').filter(S => !S.plug).length,
    fields: F.map(Fi => Fi.spikes.length), colliders: FF88.spikes.reduce((a, S) => a + S.cols.length, 0), removed: FF88.removed, plugs: FF88.plugs, pockets: pk,
    tris: { crown: triB, feet: triA, fields: triF, all: triA + triB + triF }, recoloured: recol, digest: h,
    colossalLen: +C.len.toFixed(1), colossalTip: +C.tip.toFixed(1), summit: +terrainH(p.x, p.z).toFixed(1), clear: +(C.tip - terrainH(p.x, p.z)).toFixed(1), ms: Date.now() - t0 };
}

/* ---------- drawing: whole when in view; the crown far away through the haze ---------- */
function visFF88(x, z, r, lim) {
  const dx = x - cam.x, dz = z - cam.z, d = hyp(dx, dz); if (d - r > lim) return false;
  if (typeof inFrustCol99 === 'function') return inFrustCol99(x, z, r, -20, 260);
  if (d > r && Math.abs(cam.fy) < 0.8) { const hf = hyp(cam.fx, cam.fz) || 1, th = Math.tan(cam.fov / 2), half = Math.atan(th * glc.width / Math.max(1, glc.height)) + 0.15;
    const ang = Math.acos(clamp((dx * cam.fx / hf + dz * cam.fz / hf) / d, -1, 1)); if (ang > half + Math.asin(Math.min(1, r / d))) return false; }
  return true;
}
function drawFF88(u, far) {
  if (!FF88.meshB || FF88.w !== WORLD.chunks) return;
  const hk = clamp((cam.y - 45) / 160, 0, 1), fe = far * (1 + hk * 1.4), F = FF88.core;
  gl.uniformMatrix4fv(u.uModel, false, IDM); gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0);
  if (visFF88(F.x, F.z, F.rA, fe)) drawMesh(FF88.meshA);
  const k = Math.max(1, Math.min(1 + (FF88.fogK - 1) * smoothstep(0.5 * far, 1.2 * far, hyp(F.x - cam.x, F.z - cam.z)), 1150 / Math.max(1, fe)));
  if (visFF88(F.x, F.z, F.rB, fe * k)) { if (k > 1.001) gl.uniform2f(u.uFog, far * 0.32 * k, far * k); drawMesh(FF88.meshB); if (k > 1.001) gl.uniform2f(u.uFog, far * 0.32, far); }
  for (const M of FF88.meshF) if (visFF88(M.x, M.z, M.r, fe)) drawMesh(M.mesh);
}
hook83('draw.worldOpaque', (u, far) => drawFF88(u, far));
hook83('draw.shadows', g => {
  if (!SHD.on || !FF88.meshB || FF88.w !== WORLD.chunks) return;
  const lim = g.ext * 1.45 + 30, F = FF88.core, u = useProg(PR.shadow);
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.8, 3.5); gl.uniformMatrix4fv(u.uModel, false, IDM);
  if (hyp(F.x - cam.x, F.z - cam.z) - F.rB < lim + 60 && (typeof inShdCol99 !== 'function' || inShdCol99(F.x, F.z, F.rB, -20, 260))) { drawMesh(FF88.meshA); drawMesh(FF88.meshB); }
  for (const M of FF88.meshF) if (hyp(M.x - cam.x, M.z - cam.z) - M.r < lim + 20 && (typeof inShdCol99 !== 'function' || inShdCol99(M.x, M.z, M.r, -20, 260))) drawMesh(M.mesh);
  gl.disable(gl.POLYGON_OFFSET_FILL);
});

/* ---------- bots: round the crown and the fields, unless what they want is in there ---------- */
function goalFF88(b) {
  const ai = b.ai; if (ai.state === 'fight' || ai.state === 'flee') return 'skip';
  if (ai.state === 'loot') return ai.loot;
  if (ai.state === 'zone') return G.storm ? (ai.outside ? G.storm.cur : G.storm.guess) : null;
  return ai.roam;
}
function roundFF88(b, D) {
  const ai = b.ai; if (!ai) return;
  for (const Q of FF88.discs) {
    const dx = Q.x - b.pos.x, dz = Q.z - b.pos.z, d = hyp(dx, dz), R = Q.r + 2.5;
    if (ai.roam && hyp(ai.roam.x - Q.x, ai.roam.z - Q.z) < R + 2) ai.roam = null;
    if (d > R + 45 || d < Q.r * 0.7) continue;
    const g = goalFF88(b); if (g === 'skip' || (g && hyp(g.x - Q.x, g.z - Q.z) < R + 1)) continue;
    if (dx * D.x + dz * D.z <= 0 || Math.abs(dx * D.z - dz * D.x) >= R) continue;   /* behind it, or the way misses it */
    const s = (dx * D.z - dz * D.x) > 0 ? 1 : -1, a = s * (d > R ? Math.asin(Math.min(1, R / d)) : Math.PI / 2 + 0.2), ca = Math.cos(a), sa = Math.sin(a), ux = dx / d, uz = dz / d;
    D.x = ux * ca - uz * sa; D.z = ux * sa + uz * ca; return;
  }
}
//# sourceURL=game/5-world/1880_v88_frostfang.js
