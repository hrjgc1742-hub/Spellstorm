/* ===== 2040_v90_cloth.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== A design's cloth in the game's own cloak engine ===== */
const CAPE90 = { still: false, drape: 90 };
/* a design's piece: its weight, stiffness and pins, worked out when the cloak is laid (capeReset74) */
function setup90(m, P) {
  const t = P.pc.tl90; if (!t) return;
  P.dmp90 = lerp(0.94, 0.975, t.weight); P.kw90 = lerp(1.7, 0.45, t.weight); P.fk90 = lerp(0.5, 1.7, t.stiff); P.kb90 = lerp(0.03, 0.5, t.stiff);
  const n = P.n, M = P.m, L = P.L, rb = new Float32Array(n * M);
  for (let a = 0; a + 2 * n < n * M; a++) rb[a] = hyp3(L[(a + 2 * n) * 3] - L[a * 3], L[(a + 2 * n) * 3 + 1] - L[a * 3 + 1], L[(a + 2 * n) * 3 + 2] - L[a * 3 + 2]);
  P.rb90 = rb; P.lk90 = null; P.cp90 = null;
  if (t.pins && t.pins.length) {   /* pinned by hand: its lengths are its flat cut's (a sheet hung from pins, not a cloak laid on the shoulders) */
    const F = flat90(P.pc, t, n, M), d = (a, b) => Math.hypot(F[a * 2] - F[b * 2], F[a * 2 + 1] - F[b * 2 + 1]);
    for (let j = 0; j < M; j++) for (let i = 0; i < n; i++) { const a = j * n + i; if (i < n - 1) P.rh[a] = d(a, a + 1); if (j < M - 1) P.rv[a] = d(a, a + n); if (i < n - 1 && j < M - 1) { P.rd[a * 2] = d(a, a + n + 1); P.rd[a * 2 + 1] = d(a + 1, a + n); } if (j < M - 2) rb[a] = d(a, a + 2 * n); }
    const mask = new Uint8Array(n * M), list = [];
    for (const pin of t.pins) { const i = clamp(Math.round(pin.u * (n - 1)), 0, n - 1), j = clamp(Math.round(pin.v * (M - 1)), 0, M - 1), idx = j * n + i; mask[idx] = 1; list.push({ idx, b: pin.b, at: pin.at }); }
    P.cp90 = { mask, list };
    layPins90(m, P, F);
    pinCp90(m, P, P.cp90);
  }
}
/* a piece's flat cut (metres, the top edge at 0) */
function flat90(pc, t, n, M) {
  const q = t.q || {}, L = pc.l90 || 1, full = q.full === undefined ? 0.5 : q.full, cut = q.cut || 'half', F = new Float32Array(n * M * 2);
  const kc = q.cols ? span97(q) / CUT90[cut].a : 1;   /* (its columns its width — the cut's own number, the cut's own width) */
  if (cut === 'rect') { const W = lerp(0.45, 1.5, full) * kc; for (let j = 0; j < M; j++) for (let i = 0; i < n; i++) { const a = (j * n + i) * 2; F[a] = -W / 2 + W * i / (n - 1); F[a + 1] = -L * j / (M - 1); } return F; }
  const base = cut === 'quarter' ? 0.5 : cut === 'full' ? 1.85 : 1, Th0 = Math.PI * base * lerp(0.7, 1.3, full), Th = Th0 * kc, rn = (cut === 'full' ? 0.62 : 0.56) / Th0;
  for (let j = 0; j < M; j++) for (let i = 0; i < n; i++) { const a = (j * n + i) * 2, th = -Th / 2 + Th * i / (n - 1), rho = rn + L * j / (M - 1); F[a] = rho * Math.sin(th); F[a + 1] = -rho * Math.cos(th); }
  return F;
}
/* a piece pinned by hand laid out from its pins */
function layPins90(m, P, F) {
  const n = P.n, M = P.m, top = new Array(n).fill(null), p = P.p, o = P.o, B = m.P.body, ax = B[12], az = B[14];
  for (const q of P.cp90.list) if (q.idx < n) { const Bq = m.P[q.b] || B; xf(Bq, q.at[0], q.at[1], q.at[2], _p90); top[q.idx] = [_p90.x, _p90.y, _p90.z]; }
  const known = []; for (let i = 0; i < n; i++) if (top[i]) known.push(i);
  if (known.length < 1) return;
  if (known.length === 1) {
    const k0 = known[0], A = top[k0], fx = F[k0 * 2];
    for (let i = 0; i < n; i++) if (!top[i]) top[i] = [A[0] + (F[i * 2] - fx), A[1], A[2]];
  } else for (let i = 0; i < n; i++) {
    if (top[i]) continue; let a = -1, b = -1; for (const k of known) { if (k < i) a = k; if (k > i && b < 0) b = k; }
    if (a < 0) { a = known[0]; b = known[1]; } else if (b < 0) { b = a; a = known[known.length - 2]; }
    const t = (i - a) / (b - a), A = top[a], Bp = top[b]; top[i] = [A[0] + (Bp[0] - A[0]) * t, A[1] + (Bp[1] - A[1]) * t, A[2] + (Bp[2] - A[2]) * t];
  }
  for (let j = 0; j < M; j++) for (let i = 0; i < n; i++) {
    const k = (j * n + i) * 3, T = top[i], dy = Math.abs(F[(j * n + i) * 2 + 1] - F[i * 2 + 1]);
    let x = T[0], y = T[1] - dy, z = T[2]; const dx = x - ax, dz = z - az, r = Math.hypot(dx, dz) || 1e-3, need = 0.26;
    if (y < T[1] - 0.05 && r < need) { x = ax + dx / r * need; z = az + dz / r * need; }
    p[k] = o[k] = x; p[k + 1] = o[k + 1] = Math.max(y, terrainH(x, z) + 0.05); p[k + 2] = o[k + 2] = z;
  }
}
/* the pins where they were put, following their bones (no speed: they are held) */
const _p90 = { x: 0, y: 0, z: 0 };
function pinCp90(m, P, cp) {
  const p = P.p, o = P.o;
  for (const q of cp.list) { const B = m.P[q.b] || m.P.body; xf(B, q.at[0], q.at[1], q.at[2], _p90); const k = q.idx * 3; p[k] = o[k] = _p90.x; p[k + 1] = o[k + 1] = _p90.y; p[k + 2] = o[k + 2] = _p90.z; }
}
/* a spring over two rows (bending), as strong as the cloth is stiff */
function bend90(p, a, b, rest, k, pinned) {
  if (!(rest > 0)) return; const pa = pinned(a), pb = pinned(b); if (pa && pb) return;
  const ka = a * 3, kb = b * 3, dx = p[kb] - p[ka], dy = p[kb + 1] - p[ka + 1], dz = p[kb + 2] - p[ka + 2], d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, df = (d - rest) / d * k;
  const wa = pa ? 0 : pb ? 1 : 0.5, wb = pb ? 0 : pa ? 1 : 0.5;
  p[ka] += dx * df * wa; p[ka + 1] += dy * df * wa; p[ka + 2] += dz * df * wa; p[kb] -= dx * df * wb; p[kb + 1] -= dy * df * wb; p[kb + 2] -= dz * df * wb;
}
/* a design's cloth never hangs longer than it is cut */
function lra97(P) {
  const p = P.p, n = P.n, M = P.m, rv = P.rv, pk = P.pk893; if (M < 3) return;
  let R = P.lr97; if (!R || P.lk97 !== pk) { R = P.lr97 = new Float32Array(n * M); P.la97 = new Int16Array(n); P.lk97 = pk;   /* (each column's anchor: its lowest held row; the most each point below may be from it) */
    for (let i = 0; i < n; i++) { let j0 = 1; if (pk) for (let j = 2; j * n + i < pk.length; j++) if (pk[j * n + i] === 1) j0 = j; P.la97[i] = j0; let s = 0; for (let j = j0 + 1; j < M; j++) { s += rv[(j - 1) * n + i]; R[j * n + i] = s * 1.02; } } }
  const A0 = P.la97;
  for (let i = 0; i < n; i++) { const a = (A0[i] * n + i) * 3, ax = p[a], ay = p[a + 1], az = p[a + 2];
    for (let j = A0[i] + 1; j < M; j++) { const k = (j * n + i) * 3, dx = p[k] - ax, dy = p[k + 1] - ay, dz = p[k + 2] - az, d = Math.sqrt(dx * dx + dy * dy + dz * dz), L = R[j * n + i]; if (d > L) { const f = L / d; p[k] = ax + dx * f; p[k + 1] = ay + dy * f; p[k + 2] = az + dz * f; } } }
}
/* a scarf over a cloak: the cloaks under it */
const UND97 = { gap: 0.015 };
function under97(m, C, P, c, s, cl, sl, by) {
  const U = P.u97 || (P.u97 = { L: [], top: -9 }); U.L.length = 0; U.top = -9;
  for (const Q of C.pcs) {
    if (Q === P) break; const t = Q.pc.tl90; if (!t || t.role !== 'cloak' || Q.cp90) continue;
    const n = Q.n, M = Q.m, p = Q.p, A = Q.a97 && Q.a97.length === n * M * 3 ? Q.a97 : (Q.a97 = new Float32Array(n * M * 3));
    for (let idx = 0; idx < n * M; idx++) { const k = idx * 3, dx = p[k] - m.pos.x, dz = p[k + 2] - m.pos.z, dy = p[k + 1] - by, lz0 = s * dx + c * dz, lx = c * dx - s * dz, ly = cl * dy + sl * lz0, lz = -sl * dy + cl * lz0;
      A[k] = Math.atan2(lx, -lz); A[k + 1] = ly; A[k + 2] = Math.sqrt(lx * lx + lz * lz); if (ly > U.top) U.top = ly; }
    U.L.push(Q);
  }
  return U.L.length ? U : null;
}
/* how far out the cloaks under a scarf reach at an angle round the body and a height */
function underAt97(U, th, y) {
  let best = 0;
  for (const Q of U.L) {
    const n = Q.n, M = Q.m, A = Q.a97; let pa = NaN, pr = 0;
    for (let i = 0; i < n; i++) {
      let ta = NaN, ra = 0;
      for (let j = 0; j + 1 < M; j++) { const a = (j * n + i) * 3, b = a + n * 3, ya = A[a + 1], yb = A[b + 1]; if ((ya - y) * (yb - y) <= 0 && ya !== yb) { const f = (y - ya) / (yb - ya); ta = A[a] + angWrap(A[b] - A[a]) * f; ra = A[a + 2] + (A[b + 2] - A[a + 2]) * f; break; } }
      if (ta === ta && pa === pa) { const d = angWrap(ta - pa), e = angWrap(th - pa); if (Math.abs(d) > 1e-5) { const f = e / d; if (f >= 0 && f <= 1) { const r = pr + (ra - pr) * f; if (r > best) best = r; } } }
      pa = ta; pr = ra;
    }
  }
  return best;
}
/* a design's piece in its own cloth, lining and trim (the cloak's own look otherwise) */
const CC90 = [0, 0, 0, 0];
function lookOf90(P, look) {
  const t = P.pc.tl90; if (!t) return look;
  if (!P.lk90) { const c = t.look.col; P.lk90 = { col: (i, j, sh) => { CC90[0] = c[0] * sh; CC90[1] = c[1] * sh; CC90[2] = c[2] * sh; CC90[3] = 0; return CC90; }, lin: t.look.lin, hem: t.look.hem, fur: false }; }
  return P.lk90;
}
/* laid afresh: a design's pieces set up */
/* hang a cloak still: no wind, no flutter, no fling, n steps */
function drape90(m, n) {
  const was = CAPE90.still; CAPE90.still = true;
  try { for (let i = 0; i < n; i++) capeStep(m, 1 / 60); } finally { CAPE90.still = was; }
}
/* the Tailor's design view: a mage held still */
//# sourceURL=game/4-mages/2040_v90_cloth.js
