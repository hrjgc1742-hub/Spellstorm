/* ===== 1180_v79_new-looks-for-the-ten.js · 7 Elements ===== */ 'use strict';
/* ===== New looks for the ten left clicks, step by step — and new spell icons ===== */
const R79 = mulberry32(7979), r79 = (a, b) => a + R79() * (b - a);
const LK79 = { arcaneBolt: ['bolt', 'arcane'], fireBolt: ['firebolt', 'fire'], iceShard: ['shard', 'frost'], spark: ['spark', 'storm'], thornDart: ['grass76', 'nature'], shadowBolt: ['dark76', 'shadow'], windBlade: ['windblade', 'wind'], waterJet: ['jet', 'water'], stoneBullet: ['pebble', 'earth'] };
function step79(m) { return clamp(slotT67(m, 'l')[1] | 0, 1, 3); }
function mark79(p, m, k, key, o) {   /* a left click's bolt carries its element and its step, for its look (spawnProj) */
  const L = LK79[key];
  if (L && L[0] === k && m && !m.isMon && m.load && m.load.basic === key) { p.el79 = L[1]; p.st79 = step79(m); p.ox79 = o.x; p.oy79 = o.y; p.oz79 = o.z; }
}
/* (drawProj, hands a marked bolt to look79) */
/* the solid pass: old hooks see the bolts without their marked ones */
const PJ79 = [], EJ79 = [];

/* ---------- drawing helpers ---------- */
/* a bolt's frame: u along its flight, s level and square to it, w square to both (up-ish) */
const U79 = [0, 0, 1, -1, 0, 0, 0, 1, 0], _a79 = [0, 0, 0], _c79 = [0, 0, 0];
function fr79(vx, vy, vz) {
  const l = hyp3(vx, vy, vz) || 1, ux = vx / l, uy = vy / l, uz = vz / l; let sx = -uz, sz = ux; const h = hyp(sx, sz);
  if (h < 1e-4) { sx = 1; sz = 0; } else { sx /= h; sz /= h; }
  U79[0] = ux; U79[1] = uy; U79[2] = uz; U79[3] = sx; U79[4] = 0; U79[5] = sz; U79[6] = -sz * uy; U79[7] = sz * ux - sx * uz; U79[8] = sx * uy;
  return U79;
}
/* a point round the axis through (x, y, z): r out, at angle an in the plane square to the flight, b back along it */
function rim79(x, y, z, F, r, an, b, o) { const c = Math.cos(an) * r, s = Math.sin(an) * r; o[0] = x + F[3] * c + F[6] * s - F[0] * b; o[1] = y + F[4] * c + F[7] * s - F[1] * b; o[2] = z + F[5] * c + F[8] * s - F[2] * b; return o; }
/* a quad in any plane: centre, half axes A and B (uv -1..1 along them), a shape of the effect shader */
function quad79(x, y, z, ax, ay, az, bx, by, bz, r, g, b, a, ab, sh) {
  a *= FXI; if (a < 0.008) return;
  const f = ab ? FXB : FXA, n = ab ? fxBn : fxAn; if (n + 60 > f.length) return;
  const k = FXS; ax *= k; ay *= k; az *= k; bx *= k; by *= k; bz *= k;
  fxV(f, n, x - ax - bx, y - ay - by, z - az - bz, r, g, b, a, -1, -1, sh); fxV(f, n + 10, x + ax - bx, y + ay - by, z + az - bz, r, g, b, a, 1, -1, sh); fxV(f, n + 20, x + ax + bx, y + ay + by, z + az + bz, r, g, b, a, 1, 1, sh);
  fxV(f, n + 30, x - ax - bx, y - ay - by, z - az - bz, r, g, b, a, -1, -1, sh); fxV(f, n + 40, x + ax + bx, y + ay + by, z + az + bz, r, g, b, a, 1, 1, sh); fxV(f, n + 50, x - ax + bx, y - ay + by, z - az + bz, r, g, b, a, -1, 1, sh);
  if (ab) fxBn = n + 60; else fxAn = n + 60;
}
/* a ring square to the frame's u: radius R, an effect shape (2 a ring, 12 a rune circle, 14 a swirl) */
function ring79(x, y, z, F, R, c, a, ab, sh) { quad79(x, y, z, F[3] * R, F[4] * R, F[5] * R, F[6] * R, F[7] * R, F[8] * R, c[0], c[1], c[2], a, ab, sh); }
/* a band between two edges (a b: bright edge, d c: the far edge it fades to) — crescents */
function band79(ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, r, g, bb, a) {
  a *= FXI; if (a < 0.008 || fxAn + 60 > FXA.length) return; const f = FXA, n = fxAn;
  fxV(f, n, ax, ay, az, r, g, bb, a, 0, 0, 1); fxV(f, n + 10, bx, by, bz, r, g, bb, a, 0, 0, 1); fxV(f, n + 20, cx, cy, cz, r, g, bb, a, 1, 0, 1);
  fxV(f, n + 30, ax, ay, az, r, g, bb, a, 0, 0, 1); fxV(f, n + 40, cx, cy, cz, r, g, bb, a, 1, 0, 1); fxV(f, n + 50, dx, dy, dz, r, g, bb, a, 1, 0, 1);
  fxAn = n + 60;
}
/* a streak back along the flight from (x, y, z): never longer than the bolt has flown */
function tail79(x, y, z, F, L, w, c, a, ab) { L = Math.min(L, D79); if (L < 0.05) return; beam(x, y, z, x - F[0] * L, y - F[1] * L, z - F[2] * L, w, c[0], c[1], c[2], a, 0, 1, ab); }
/* a waving tendril back along the flight: L long, amp its sway, ph its phase */
function wisp79(x, y, z, F, L, amp, ph, w, c, a, ab) {
  L = Math.min(L, D79); if (L < 0.1) return; let px = x, py = y, pz = z;
  for (let j = 1; j <= 5; j++) {
    const q = j / 5, b = q * L, s = Math.sin(ph + q * 5) * amp * q, t = Math.cos(ph * 0.7 + q * 4) * amp * q;
    const X = x - F[0] * b + F[3] * s + F[6] * t, Y = y - F[1] * b + F[4] * s + F[7] * t, Z = z - F[2] * b + F[5] * s + F[8] * t;
    beam(px, py, pz, X, Y, Z, w * (1 - 0.65 * q), c[0], c[1], c[2], a * (1 - 0.75 * q), 0, 0, ab); px = X; py = Y; pz = Z;
  }
}
/* a jagged electric arc from (x, y, z) along (dx, dy, dz) (unit), L long in n steps; a fork off its second step */
function arc79(x, y, z, dx, dy, dz, L, n, w, c, a, fork) {
  let px = x, py = y, pz = z; const j = L / n * 0.5;
  for (let i = 1; i <= n; i++) {
    const q = L * i / n, X = x + dx * q + r79(-j, j), Y = y + dy * q + r79(-j, j), Z = z + dz * q + r79(-j, j);
    beam(px, py, pz, X, Y, Z, w, c[0], c[1], c[2], 0.75 * a, 0, 0); beam(px, py, pz, X, Y, Z, w * 0.32, 1, 1, 1, a, 0, 0);
    if (fork && i === 2) { const ex = dx + r79(-0.9, 0.9), ey = dy + r79(-0.9, 0.9), ez = dz + r79(-0.9, 0.9), el = hyp3(ex, ey, ez) || 1; arc79(X, Y, Z, ex / el, ey / el, ez / el, L * 0.45, 2, w * 0.7, c, a * 0.8, false); }
    px = X; py = Y; pz = Z;
  }
}
function rdir79(o) { const a = r79(0, TAU), u = r79(-1, 1), s = Math.sqrt(1 - u * u); o[0] = Math.cos(a) * s; o[1] = u; o[2] = Math.sin(a) * s; return o; }
const sh79 = (n) => n + 0.04 + 0.9 * R79();

/* ---------- this file's bits: moved with game time when the frame is drawn (a paused game freezes them) ---------- */
const P79 = [], P79F = [];
let T79 = -1;
function pa79(x, y, z, vx, vy, vz, life, s0, s1, c, c2, a, grav, drag, sh, ab, st) {
  if (P79.length >= 1400) return null;
  const q = P79F.pop() || {};
  q.x = x; q.y = y; q.z = z; q.vx = vx; q.vy = vy; q.vz = vz; q.t = 0; q.life = life; q.s0 = s0; q.s1 = s1; q.c = c; q.c2 = c2 || c; q.a = a;
  q.g = grav || 0; q.dr = drag || 0; q.sh = sh || 0; q.ab = !!ab; q.st = st || 0; q.n = null; q.fl = 0;
  P79.push(q); return q;
}
function tick79() {
  const dt = G.time - T79; T79 = G.time;
  if (dt < 0 || dt > 2) { for (const q of P79) P79F.push(q); P79.length = 0; return; }
  if (!(dt > 0)) return;
  for (let i = P79.length - 1; i >= 0; i--) {
    const q = P79[i]; q.t += dt;
    if (q.t >= q.life) { P79[i] = P79[P79.length - 1]; P79.pop(); P79F.push(q); continue; }
    q.vy -= q.g * dt; if (q.dr) { const k = Math.max(0, 1 - q.dr * dt); q.vx *= k; q.vy *= k; q.vz *= k; }
    const w = q.fl ? Math.sin(q.t * 7 + q.s0 * 40) * q.fl : 0;
    q.x += (q.vx + w) * dt; q.y += q.vy * dt; q.z += (q.vz + w * 0.6) * dt;
  }
}
function drawP79(far) {
  const f2 = Math.min(far, 130) * Math.min(far, 130);
  for (const q of P79) {
    const dx = q.x - cam.x, dy = q.y - cam.y, dz = q.z - cam.z; if (dx * dx + dy * dy + dz * dz > f2) continue;
    const k = q.t / q.life, s = q.s0 + (q.s1 - q.s0) * k, a = q.a * (k < 0.1 ? k / 0.1 : 1 - (k - 0.1) / 0.9), c = q.c, d = q.c2;
    const r = c[0] + (d[0] - c[0]) * k, g = c[1] + (d[1] - c[1]) * k, b = c[2] + (d[2] - c[2]) * k;
    if (q.n) { const N = q.n; quad79(q.x, q.y, q.z, N[3] * s, N[4] * s, N[5] * s, N[6] * s, N[7] * s, N[8] * s, r, g, b, a, q.ab, q.sh); }
    else if (q.st) beam(q.x, q.y, q.z, q.x - q.vx * q.st, q.y - q.vy * q.st, q.z - q.vz * q.st, s, r, g, b, a, 0, 1, q.ab);
    else sprite0(q.x, q.y, q.z, s, r, g, b, a, q.ab, q.sh);
  }
}
/* how many bits a bolt sheds this frame */
const SH79 = [0, 0, 0, 0];
let SEG79 = 0;
function n79(rate) { return D79 > 0.3 ? Math.floor(SEG79 * rate / 30 * vq18() + R79()) : 0; }   /* (a paused frame: it has not moved, so none) */
function at79(p) { const f = R79(); SH79[0] = p.lx79 + (p.x - p.lx79) * f; SH79[1] = p.ly79 + (p.y - p.ly79) * f; SH79[2] = p.lz79 + (p.z - p.lz79) * f; SH79[3] = (1 - f) * DT79; return SH79; }
function age79(q, t) { if (!q) return q; q.t = Math.min(t, q.life * 0.9); q.x += q.vx * q.t; q.y += (q.vy - 0.5 * q.g * q.t) * q.t; q.z += q.vz * q.t; return q; }

/* ---------- a bolt's look ---------- */
let D79 = 0, DT79 = 0, CL79 = true;   /* the bolt being drawn: how far it has flown; game time since its last frame; within 30 m (full detail) */
const K79 = 1.25;   /* the new bodies are a quarter bigger than the old bolts' (seen from behind at 10-40 m); what they hit is unchanged */
const FAR79 = { arcane: [[0.72, 0.52, 1], [1, 0.95, 1]], fire: [[1, 0.5, 0.12], [1, 0.95, 0.7]], frost: [[0.5, 0.85, 1], [0.95, 1, 1]], storm: [[1, 0.9, 0.4], [1, 1, 0.92]], nature: [[0.45, 0.9, 0.35], [0.9, 1, 0.7]], shadow: [[0.55, 0.22, 0.85], [0.9, 0.7, 1]], wind: [[0.6, 1, 0.85], [0.95, 1, 0.98]], water: [[0.3, 0.6, 1], [0.9, 0.97, 1]], earth: [[0.62, 0.5, 0.36], [1, 0.85, 0.6]] };
function look79(p) {
  if (p.sd79 === undefined) p.sd79 = R79();
  FXS = (p.vs || 1) * clamp(Math.sqrt(hyp3(p.x - cam.x, p.y - cam.y, p.z - cam.z) / 14), 1, 2);   /* (v2.18: a bolt keeps a size you can see: up to twice as big at 56 m and beyond) */
  const F = fr79(p.vx, p.vy, p.vz), S = boltS18(p) * K79, A = p.defl ? 0.55 : 1, t0 = p.tk79;
  DT79 = tick18(p, 'tk79') && t0 !== undefined ? Math.min(0.3, G.time - t0) : 0;
  if (p.lx79 === undefined) { p.lx79 = p.ox79; p.ly79 = p.oy79; p.lz79 = p.oz79; }
  CL79 = near18(p.x, p.z, 30); D79 = hyp3(p.x - p.ox79, p.y - p.oy79, p.z - p.oz79); SEG79 = Math.min(12, hyp3(p.x - p.lx79, p.y - p.ly79, p.z - p.lz79));
  if (!near18(p.x, p.z, VFX_D18)) { const C = FAR79[p.el79], s = (0.55 + 0.12 * p.st79) * S, L = 3.2 * s; ori18(p.x, p.y, p.z, p.x - F[0] * L, p.y - F[1] * L, p.z - F[2] * L, 0.45 * s, C[0][0], C[0][1], C[0][2], 0.9 * A, false, 1); sprite(p.x, p.y, p.z, s, C[0][0], C[0][1], C[0][2], A); sprite(p.x, p.y, p.z, 0.4 * s, C[1][0], C[1][1], C[1][2], A); }   /* (far away: a streak along its flight in its element's colour, v2.18) */
  else {
    if (!p.mz79) { p.mz79 = 1; if (p.t < 0.25) muzzle79(p); }
    LOOK79[p.el79](p, p.st79, F, S, A, G.time, p.sd79);
  }
  if (p.lv >= 3 && !p.defl) sprite(p.x, p.y, p.z, 0.3, 1, 0.97, 0.8, 0.8);   /* (a rare scroll's spark) */
  p.lx79 = p.x; p.ly79 = p.y; p.lz79 = p.z;
  FXS = 1;
}
const C79 = {
  violet: [0.62, 0.38, 1], lilac: [0.86, 0.76, 1], deep: [0.42, 0.16, 0.92], white: [1, 1, 1],
  fglow: [1, 0.48, 0.1], flame: [1, 0.5, 0.1], hot: [1, 0.74, 0.28], crimson: [0.92, 0.2, 0.04], black: [0.05, 0.012, 0.01], smoke: [0.26, 0.22, 0.2], smoke2: [0.09, 0.08, 0.08], hsmoke: [0.12, 0.05, 0.04], ember: [1, 0.84, 0.42], emberEnd: [1, 0.24, 0.03],
  ice: [0.84, 0.96, 1], iceDeep: [0.4, 0.72, 1], mist: [0.86, 0.94, 1], snow: [0.95, 0.99, 1],
  spark: [1, 0.92, 0.45], plasma: [0.62, 0.62, 1], sparkEnd: [1, 0.66, 0.15],
  leaf: [0.38, 0.8, 0.24], leafD: [0.2, 0.5, 0.12], spore: [0.8, 1, 0.5], pollen: [1, 0.88, 0.38], petal: [1, 0.7, 0.85], vine: [0.22, 0.52, 0.14],
  dark: [0.09, 0.025, 0.13], darkEnd: [0.025, 0.01, 0.04], heart: [0.8, 0.4, 1], rune: [0.88, 0.55, 1], rot: [0.13, 0.15, 0.05], rotEnd: [0.04, 0.04, 0.03], bile: [0.72, 1, 0.45],
  gust: [0.72, 1, 0.9], gustW: [0.92, 1, 0.97],
  sea: [0.2, 0.52, 0.95], foam: [0.88, 0.96, 1], drop: [0.55, 0.8, 1],
  dust: [0.6, 0.5, 0.38], dustEnd: [0.45, 0.42, 0.38], grit: [0.5, 0.4, 0.3], magma: [1, 0.5, 0.12], magmaEnd: [0.7, 0.12, 0.02]
};
const FB949 = { fl: [1, 0.42, 0.06], deep: [0.72, 0.16, 0.02], hell: [0.9, 0.2, 0.03], hellD: [0.42, 0.04, 0.02], hot: [1, 0.78, 0.36] };   /* (the fireball's colours — flame, its deeper body; Hellfire's crimson) */
const LOOK79 = {
  arcane(p, st, F, S, A, T, sd) {   /* crystalline arcane comet: dark contrast shell, glowing star heart, twin tilted rings, helical ribbons */
    const x = p.x, y = p.y, z = p.z, C = C79, k = S * Math.max(ARC844.k, 0.92), Rb = ARC844.r * k, en = !!(p.owner && p.owner.echo27 > G.time);
    const cMain = en ? [0.95, 0.78, 1] : C.violet, cEdge = en ? [1, 0.86, 0.45] : [0.5, 0.86, 1];
    sprite0(x, y, z, 0.52 * k, 0.16, 0.04, 0.42, 0.68 * A, true);   /* deep contrast core so bolts stay crisp against bright skies */
    sprite0(x, y, z, 1.48 * k, cMain[0], cMain[1], cMain[2], 0.44 * A);
    sprite0(x, y, z, 0.72 * k, 0.84, 0.72, 1, 0.58 * A);
    const qx = cam.x - x, qy = cam.y - y, qz = cam.z - z, ql = hyp3(qx, qy, qz) || 1, o = Rb * FXS * 0.95 / ql, fx = x + qx * o, fy = y + qy * o, fz = z + qz * o;
    sprite0(fx, fy, fz, Rb * 1.55, cEdge[0], cEdge[1], cEdge[2], 0.8 * A, false, 5);
    sprite0(fx, fy, fz, Rb * 1.02, 1, 0.98, 1, A, false, 5);
    sprite0(fx, fy, fz, 0.15 * k, 1, 1, 1, A);
    /* sleek spinning rune ring perpendicular to travel + trailing shock ring */
    ring79(x, y, z, F, 0.62 * k, cMain, 0.8 * A, false, 12);
    ring79(x - F[0] * 0.34 * k, y - F[1] * 0.34 * k, z - F[2] * 0.34 * k, F, 0.46 * k, cEdge, 0.6 * A, false, 2);
    /* multi-layer core streak & dual helical energy wisps */
    tail79(x, y, z, F, 5.4 * k, 0.18 * k, cMain, 0.7 * A);
    tail79(x, y, z, F, 3.6 * k, 0.09 * k, cEdge, 0.64 * A);
    tail79(x, y, z, F, 2.5 * k, 0.042 * k, C.white, 0.98 * A);
    if (CL79) for (let i = 0; i < 2; i++) wisp79(x, y, z, F, 2.3 * k, 0.28 * k, T * 16 + i * Math.PI + sd * 6, 0.048 * k, i ? cEdge : C.lilac, 0.78 * A, false);
    for (let n = n79(en ? 36 : 26); n > 0; n--) { const P = at79(p); age79(pa79(P[0] + r79(-0.08, 0.08), P[1] + r79(-0.08, 0.08), P[2] + r79(-0.08, 0.08), r79(-0.35, 0.35), r79(-0.2, 0.35), r79(-0.35, 0.35), r79(0.32, 0.6), 0.15 * k, 0.025, (n & 1) ? C.lilac : cEdge, C.violet, 0.95, 0, 1.3, 5 + R79() * 0.9, false, 0), P[3]); }
  },
  fire(p, st, F, S, A, T, sd) {   /* drawn as Arcane's is — light */
    const x = p.x, y = p.y, z = p.z, C = C79, k = S * FIRE87.k, hell = st === 3, fl = hell ? FB949.hell : FB949.fl, dp = hell ? FB949.hellD : FB949.deep;
    /* the fire itself is laid over */
    sprite0(x, y, z, 0.66 * k, dp[0], dp[1], dp[2], 0.5 * A, true); sprite0(x, y, z, 0.46 * k, fl[0], fl[1], fl[2], 0.72 * A, true);
    for (let i = 0; i < 3; i++) { const b = 0.1 + 0.13 * i; sprite0(x - F[0] * b * k, y + (0.1 + 0.07 * i) * k - F[1] * b * k, z - F[2] * b * k, (0.6 - 0.1 * i) * k, fl[0], fl[1] * (1 - 0.15 * i), fl[2], (0.55 - 0.13 * i) * A, true, sh18(6, sd + i * 0.31)); }
    sprite0(x, y, z, 1.1 * k, 1, 0.4, 0.06, 0.2 * A);   /* its light */
    const qx = cam.x - x, qy = cam.y - y, qz = cam.z - z, ql = hyp3(qx, qy, qz) || 1, o = 0.3 * k / ql, fx = x + qx * o, fy = y + qy * o, fz = z + qz * o;   /* (its face toward you: its heart is drawn there) */
    if (st === 1) { sprite0(fx, fy, fz, 0.28 * k, 1, 0.7, 0.26, 0.85 * A); sprite0(fx, fy, fz, 0.1 * k, 1, 0.94, 0.7, A); }
    else if (st === 2) { sprite0(fx, fy, fz, 0.34 * k, 0.9, 0.24, 0.03, 0.9 * A, true); sprite0(fx, fy, fz, 0.2 * k, 1, 0.6, 0.16, A); sprite0(fx, fy, fz, 0.08 * k, 1, 0.92, 0.66, A); }   /* Ember: a glowing coal in its heart */
    else { sprite0(fx, fy, fz, 0.36 * k, 1, 0.62, 0.3, A); sprite0(fx, fy, fz, 0.15 * k, 1, 0.97, 0.88, A); }   /* Hellfire: white-hot within */
    tail79(x, y, z, F, (hell ? 4.2 : 1.6) * k, (hell ? 0.24 : 0.17) * k, fl, 0.5 * A, true); tail79(x, y, z, F, (hell ? 2.4 : 0.8) * k, 0.05 * k, FB949.hot, 0.55 * A);   /* its trail of flame, thinning out (Hellfire's long) */
    if (st === 2) for (let i = 0; i < 3; i++) {   /* Ember: three embers circling it — points of light */
      const P = rim79(x, y, z, F, 0.52 * k, T * 9 + i * TAU / 3 + sd * 6, 0, _a79);
      sprite0(P[0], P[1], P[2], 0.14 * k, 1, 0.42, 0.08, 0.8 * A, true); sprite0(P[0], P[1], P[2], 0.06 * k, 1, 0.9, 0.6, A);
    }
    for (let n = n79(hell ? 26 : 16); n > 0; n--) { const P = at79(p); age79(pa79(P[0] + r79(-0.06, 0.06), P[1] + r79(-0.06, 0.06), P[2] + r79(-0.06, 0.06), r79(-0.5, 0.5), r79(0.2, 1.1), r79(-0.5, 0.5), hell ? r79(0.45, 0.75) : r79(0.3, 0.55), 0.06, 0.02, C.ember, C.emberEnd, 1, 1.5, 1, 0, false, 0.05), P[3]); }   /* sparks of ember left behind it, rising */
  },
  frost(p, st, F, S, A, T, sd) {
    const x = p.x, y = p.y, z = p.z, C = C79;
    if (st === 1) {   /* a spinning icicle (icicle79) in a breath of frost mist */
      sprite0(x, y, z, 0.6 * S, 0.3, 0.62, 0.95, 0.4 * A, true); sprite0(x, y, z, 0.8 * S, 0.45, 0.78, 1, 0.3 * A); sprite0(x + F[0] * 0.32 * S, y + F[1] * 0.32 * S, z + F[2] * 0.32 * S, 0.5 * S, 0.9, 0.98, 1, 0.75 * A, false, 5);
      tail79(x, y, z, F, 2 * S, 0.1 * S, C.iceDeep, 0.35 * A);
      for (let k = n79(16); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.25, 0.25), r79(-0.1, 0.25), r79(-0.25, 0.25), r79(0.45, 0.65), 0.14 * S, 0.5 * S, C.mist, C.mist, 0.3, 0, 1.5, sh79(7), true, 0), P[3]); }
      for (let k = n79(10); k > 0; k--) { const P = at79(p), q = age79(pa79(P[0] + r79(-0.15, 0.15), P[1] + r79(-0.15, 0.15), P[2] + r79(-0.15, 0.15), r79(-0.4, 0.4), r79(-0.2, 0.3), r79(-0.4, 0.4), r79(0.7, 1.1), 0.1, 0.06, C.snow, C.ice, 1, 1.2, 1.5, sh79(8), false, 0), P[3]); if (q) q.fl = 0.6; }
    } else if (st === 2) {   /* v87 Black Ice: the icicle, its heart dark, frost dripping off it to the ground (where it lands, the ground ices) */
      sprite0(x, y, z, 0.7 * S, 0.2, 0.42, 0.85, 0.45 * A, true); sprite0(x, y, z, 0.95 * S, 0.4, 0.7, 1, 0.32 * A); sprite0(x + F[0] * 0.32 * S, y + F[1] * 0.32 * S, z + F[2] * 0.32 * S, 0.45 * S, 0.9, 0.98, 1, 0.7 * A, false, 5);
      tail79(x, y, z, F, 2.2 * S, 0.12 * S, C.iceDeep, 0.4 * A);
      for (let k = n79(12); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.25, 0.25), r79(-0.1, 0.25), r79(-0.25, 0.25), r79(0.45, 0.65), 0.15 * S, 0.5 * S, C.mist, C.mist, 0.28, 0, 1.5, sh79(7), true, 0), P[3]); }
      for (let k = n79(14); k > 0; k--) { const P = at79(p), q = age79(pa79(P[0] + r79(-0.1, 0.1), P[1] - 0.05, P[2] + r79(-0.1, 0.1), r79(-0.15, 0.15), r79(-1.2, -0.4), r79(-0.15, 0.15), r79(0.5, 0.8), 0.09, 0.05, C.snow, C.iceDeep, 1, 9, 0.4, sh79(8), false, 0), P[3]); if (q) q.fl = 0.5; }   /* (frost drips, falling) */
    } else {   /* Ice Spikes (v76.9's Frostbite look, kept): a jagged ice spear (icespear79) in a ring of swirling snow */
      sprite0(x, y, z, 0.8 * S, 0.22, 0.5, 0.95, 0.42 * A, true); sprite0(x, y, z, 1.3 * S, 0.3, 0.6, 1, 0.34 * A);
      for (let i = 0; i < 10; i += CL79 ? 1 : 2) { const q = i / 10, P = rim79(x, y, z, F, (0.42 + 0.22 * q) * S, T * 7 + i * 2.4 + sd * 6, (q * 1.8 - 0.2) * S, _a79); sprite0(P[0], P[1], P[2], (0.22 - 0.08 * q) * S, 0.95, 0.99, 1, (1 - 0.6 * q) * A, false, sh18(8, sd + i * 0.09)); }
      ring79(x - F[0] * 0.2 * S, y - F[1] * 0.2 * S, z - F[2] * 0.2 * S, F, 0.85 * S, C.ice, 0.5 * A, false, sh18(14, sd));
      tail79(x, y, z, F, 2.8 * S, 0.16 * S, C.iceDeep, 0.4 * A); tail79(x, y, z, F, 2.2 * S, 0.04 * S, C.white, 0.7 * A);
      for (let k = n79(14); k > 0; k--) { const P = at79(p), q = age79(pa79(P[0] + r79(-0.3, 0.3), P[1] + r79(-0.3, 0.3), P[2] + r79(-0.3, 0.3), r79(-0.6, 0.6), r79(-0.2, 0.4), r79(-0.6, 0.6), r79(0.8, 1.3), 0.12, 0.07, C.snow, C.ice, 1, 1.2, 1.5, sh79(8), false, 0), P[3]); if (q) q.fl = 0.8; }
      for (let k = n79(18); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.3, 0.3), r79(-0.1, 0.3), r79(-0.3, 0.3), r79(0.5, 0.75), 0.2 * S, 0.7 * S, C.mist, C.mist, 0.3, 0, 1.4, sh79(7), true, 0), P[3]); }
    }
  },
  storm(p, st, F, S, A, T, sd) {
    const x = p.x, y = p.y, z = p.z, C = C79, D = _c79;
    if (st < 3) {   /* a plasma orb throwing forked arcs; Conduct: two arcs circle it */
      const K = st === 2 ? 1.12 * S : S, fk = 0.85 + 0.3 * R79();
      sprite0(x, y, z, 1.55 * K, 0.6, 0.6, 1, 0.22 * A); sprite0(x, y, z, 1.05 * K * fk, 1, 0.92, 0.45, 0.85 * A); sprite0(x, y, z, 0.36 * K, 1, 1, 0.95, A);
      tail79(x, y, z, F, 4.4 * K, 0.22 * K, C.spark, 0.66 * A); tail79(x, y, z, F, 3.4 * K, 0.068 * K, C.white, 0.95 * A);
      for (let i = 0; i < (st === 2 || !CL79 ? 1 : 3); i++) { rdir79(D); arc79(x + D[0] * 0.15 * K, y + D[1] * 0.15 * K, z + D[2] * 0.15 * K, D[0], D[1], D[2], r79(0.55, 0.95) * K, 3, 0.05 * K, C.spark, A, true); }
      if (st === 2) for (let i = 0; i < 2; i++) {
        const a = T * 5 + i * Math.PI * 0.5 + sd * 6, ca = Math.cos(a), sa = Math.sin(a), ex = F[3] * ca + F[6] * sa, ey = F[4] * ca + F[7] * sa, ez = F[5] * ca + F[8] * sa, R = 0.5 * K, ph = T * 14 * (i ? -1 : 1);
        let px = 0, py = 0, pz = 0;
        for (let j = 0; j <= 7; j++) {   /* (an open arc racing round it, brightest at its head) */
          const th = ph + j / 9 * TAU, c = Math.cos(th) * R, s = Math.sin(th) * R, J = 0.09 * K, X = x + ex * c + F[0] * s + r79(-J, J), Y = y + ey * c + F[1] * s + r79(-J, J), Z = z + ez * c + F[2] * s + r79(-J, J), q = j / 7;
          if (j) { beam(px, py, pz, X, Y, Z, 0.07 * K, 1, 0.88, 0.4, (0.3 + 0.5 * q) * A, 0, 0); beam(px, py, pz, X, Y, Z, 0.022 * K, 1, 1, 1, (0.4 + 0.6 * q) * A, 0, 0); }
          px = X; py = Y; pz = Z;
        }
        sprite0(px, py, pz, 0.2 * K, 1, 0.97, 0.7, A);
      }
      for (let k = n79(26); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-4, 4), r79(-2, 4), r79(-4, 4), r79(0.2, 0.45), 0.045, 0.02, C.spark, C.sparkEnd, 1, 9, 0.6, 0, false, 0.03), P[3]); }
    } else {   /* Live: a lightning javelin (javelin79) branching as it flies */
      beam(x + F[0] * 0.55 * S, y + F[1] * 0.55 * S, z + F[2] * 0.55 * S, x - F[0] * 1.3 * S, y - F[1] * 1.3 * S, z - F[2] * 1.3 * S, 0.22 * S, 1, 0.88, 0.4, 0.5 * A, 0, 0);
      sprite0(x + F[0] * 0.6 * S, y + F[1] * 0.6 * S, z + F[2] * 0.6 * S, 1.0 * S, 1, 0.95, 0.7, 0.55 * A, false, 5); sprite0(x, y, z, 1.3 * S, 0.62, 0.62, 1, 0.14 * A);
      for (let i = 0; i < (CL79 ? 3 : 1); i++) { const b = r79(-0.1, 1.2) * S; rdir79(D); const ox = D[0] - F[0] * 0.7, oy = D[1] - F[1] * 0.7, oz = D[2] - F[2] * 0.7, l = hyp3(ox, oy, oz) || 1; arc79(x - F[0] * b, y - F[1] * b, z - F[2] * b, ox / l, oy / l, oz / l, r79(0.6, 1.1) * S, 3, 0.05 * S, C.spark, A, true); }
      tail79(x, y, z, F, 5 * S, 0.12 * S, C.spark, 0.55 * A); tail79(x, y, z, F, 4 * S, 0.035 * S, C.white, 0.9 * A);
      for (let k = n79(34); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-5, 5), r79(-2, 5), r79(-5, 5), r79(0.2, 0.5), 0.05, 0.02, C.spark, C.sparkEnd, 1, 9, 0.6, 0, false, 0.03), P[3]); }
    }
  },
  nature(p, st, F, S, A, T, sd) {
    const x = p.x, y = p.y, z = p.z, C = C79;
    if (st === 1) {   /* a blade of grass spinning as it flies (leafblade79), leaves torn off behind it */
      sprite0(x, y, z, 0.9 * S, 0.72, 1, 0.3, 0.45 * A); ring79(x, y, z, F, 0.48 * S, [0.92, 1, 0.62], 0.6 * A, false, sh18(14, sd)); tail79(x, y, z, F, 2.4 * S, 0.14 * S, [0.8, 1, 0.48], 0.6 * A); tail79(x, y, z, F, 1.6 * S, 0.04 * S, C.white, 0.6 * A);
      for (let k = n79(8); k > 0; k--) { const P = at79(p), q = age79(pa79(P[0], P[1], P[2], r79(-0.8, 0.8), r79(-0.1, 0.6), r79(-0.8, 0.8), r79(1, 1.6), 0.14 * S, 0.1, C.leaf, C.leafD, 0.95, 2.2, 1.6, sh79(10), true, 0), P[3]); if (q) q.fl = 1.2; }
    } else if (st === 2) {   /* Bud: a seed pod (pod79) trailing curling tendrils, spores drifting off it */
      sprite0(x, y, z, 1.0 * S, 0.8, 1, 0.38, 0.45 * A);
      for (let i = 0; i < 3; i++) { const ph = T * 5 + i * 2.1 + sd * 6, bx = x - F[0] * 0.25 * S, by = y - F[1] * 0.25 * S, bz = z - F[2] * 0.25 * S; wisp79(bx, by, bz, F, 2.1 * S, 0.26 * S, ph, 0.075 * S, C.vine, 0.9 * A, true); wisp79(bx, by, bz, F, 2.1 * S, 0.26 * S, ph, 0.05 * S, [0.7, 1, 0.35], 0.95 * A, false); }
      for (let k = n79(12); k > 0; k--) { const P = at79(p); age79(pa79(P[0] + r79(-0.2, 0.2), P[1] + r79(-0.2, 0.2), P[2] + r79(-0.2, 0.2), r79(-0.3, 0.3), r79(0, 0.5), r79(-0.3, 0.3), r79(0.8, 1.3), 0.08, 0.03, C.spore, C.leaf, 1, -0.2, 1, 0, false, 0), P[3]); }
      for (let k = n79(4); k > 0; k--) { const P = at79(p), q = age79(pa79(P[0], P[1], P[2], r79(-0.8, 0.8), r79(-0.1, 0.6), r79(-0.8, 0.8), r79(1, 1.5), 0.12 * S, 0.08, C.leaf, C.leafD, 0.95, 2.2, 1.6, sh79(10), true, 0), P[3]); if (q) q.fl = 1.2; }
    } else {   /* Bloom: a flower (flower79) that opens as it flies, trailing pollen and the odd petal */
      const open = clamp(p.t * 4, 0, 1);
      sprite0(x, y, z, (0.75 + 0.6 * open) * S, 1, 0.72, 0.86, 0.32 * A); sprite0(x - F[0] * 0.12 * S, y - F[1] * 0.12 * S, z - F[2] * 0.12 * S, 0.28 * S, 1, 0.9, 0.45, 0.9 * A);
      tail79(x, y, z, F, 1.6 * S, 0.08 * S, C.petal, 0.3 * A);
      for (let k = n79(30); k > 0; k--) { const P = at79(p), Q = rim79(P[0], P[1], P[2], F, r79(0.15, 0.45) * S, T * 5 + r79(0, TAU), 0, _a79); age79(pa79(Q[0], Q[1], Q[2], (Q[0] - P[0]) * 0.8, r79(0.1, 0.5), (Q[2] - P[2]) * 0.8, r79(0.7, 1.2), 0.11, 0.04, C.pollen, C.pollen, 1, -0.3, 1.2, 0, false, 0), P[3]); }
      for (let k = n79(4); k > 0; k--) { const P = at79(p), q = age79(pa79(P[0], P[1], P[2], r79(-0.8, 0.8), r79(-0.1, 0.6), r79(-0.8, 0.8), r79(1, 1.6), 0.14 * S, 0.1, C.petal, [0.95, 0.5, 0.72], 0.95, 1.6, 1.6, sh79(10), true, 0), P[3]); if (q) q.fl = 1.4; }
    }
  },
  shadow(p, st, F, S, A, T, sd) {
    const x = p.x, y = p.y, z = p.z, C = C79;
    if (st < 3) {   /* a churning orb of black smoke round a violet heart, violet wisps behind it; Curse: a circlet of runes turns round it */
      const K = st === 2 ? 1.12 * S : S, pu = 0.85 + 0.15 * Math.sin(T * 9 + sd * 20);
      for (let i = 0; i < 4; i++) { const P = rim79(x, y, z, F, 0.14 * K, T * 4.5 + i * TAU / 4 + sd * 6, 0.06 * K * i, _a79); sprite0(P[0], P[1], P[2], 0.52 * K, C.dark[0], C.dark[1], C.dark[2], 0.72 * A, true, sh18(7, sd + i * 0.21)); }
      sprite0(x, y, z, 0.44 * K, 0.035, 0.01, 0.06, 0.85 * A, true);
      sprite0(x, y, z, 0.36 * K * pu, C.heart[0], C.heart[1], C.heart[2], 0.95 * A); sprite0(x, y, z, 0.11 * K, 1, 0.92, 1, A);
      for (let i = 0; i < 2; i++) wisp79(x, y, z, F, 1.7 * K, 0.22 * K, T * 6 + i * 3.1 + sd * 6, 0.05 * K, C.heart, 0.6 * A, false);
      if (st === 2) {
        for (let i = 0; i < 6; i++) { const P = rim79(x, y, z, F, 0.66 * K, T * 3 + i * TAU / 6 + sd * 6, 0, _a79); sprite0(P[0], P[1], P[2], 0.22 * K, C.rune[0], C.rune[1], C.rune[2], 0.95 * A, false, sh18(12, sd + i * 0.13)); }
        ring79(x, y, z, F, 0.8 * K, [0.6, 0.28, 0.95], 0.5 * A, false, 2);
      }
      for (let k = n79(18); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.3, 0.3), r79(-0.4, 0), r79(-0.3, 0.3), r79(0.6, 0.9), 0.28 * K, 0.75 * K, C.dark, C.darkEnd, 0.6, 0.3, 1.2, sh79(7), true, 0), P[3]); }
    } else {   /* Decay: a wraith — a dark hooded wisp with sickly eyes, a tattered tail, rot sinking off it */
      const W = S * 1.1, hx = x + F[0] * 0.38 * W, hy = y + F[1] * 0.38 * W, hz = z + F[2] * 0.38 * W;
      ori18(hx + F[0] * 0.1 * W, hy + F[1] * 0.1 * W, hz + F[2] * 0.1 * W, x - F[0] * 1.7 * W, y - F[1] * 1.7 * W + 0.1 * W, z - F[2] * 1.7 * W, 0.78 * W, 0.5, 0.85, 0.4, 0.3 * A, false, 11.5);   /* (a sickly ghost-light round it) */
      ori18(hx, hy, hz, x - F[0] * 1.25 * W, y - F[1] * 1.25 * W + 0.1 * W, z - F[2] * 1.25 * W, 0.44 * W, 0.05, 0.02, 0.07, 0.88 * A, true, 11.5);
      for (let i = 0; i < 3; i++) wisp79(x - F[0] * 0.6 * W, y - F[1] * 0.6 * W, z - F[2] * 0.6 * W, F, 2.3 * W, 0.32 * W, T * 5 + i * 2.2 + sd * 6, 0.11 * W, [0.06, 0.03, 0.08], 0.7 * A, true);
      wisp79(x, y, z, F, 2 * W, 0.25 * W, T * 7 + sd * 6, 0.04 * W, C.bile, 0.55 * A, false);
      const ex = CR[0] * 0.11 * W, ey = CR[1] * 0.11 * W, ez = CR[2] * 0.11 * W, gy = 0.05 * W;
      sprite0(x + F[0] * 0.2 * W, y + F[1] * 0.2 * W + gy, z + F[2] * 0.2 * W, 0.55 * W, 0.45, 0.9, 0.3, 0.35 * A);
      for (const k of [-1, 1]) { sprite0(x + F[0] * 0.2 * W + ex * k, y + F[1] * 0.2 * W + gy + ey * k, z + F[2] * 0.2 * W + ez * k, 0.2 * W, 0.6, 1, 0.4, 0.6 * A); sprite0(x + F[0] * 0.2 * W + ex * k, y + F[1] * 0.2 * W + gy + ey * k, z + F[2] * 0.2 * W + ez * k, 0.1 * W, 0.92, 1, 0.75, A); }
      for (let k = n79(22); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.3, 0.3), r79(-0.7, -0.2), r79(-0.3, 0.3), r79(0.7, 1.1), 0.25 * W, 0.9 * W, C.rot, C.rotEnd, 0.55, 0.5, 1, sh79(7), true, 0), P[3]); }
      for (let k = n79(8); k > 0; k--) { const P = at79(p); age79(pa79(P[0] + r79(-0.2, 0.2), P[1], P[2] + r79(-0.2, 0.2), r79(-0.3, 0.3), r79(-0.9, -0.3), r79(-0.3, 0.3), r79(0.6, 1), 0.07, 0.03, C.bile, [0.3, 0.4, 0.15], 1, 1, 1, 0, false, 0), P[3]); }
    }
  },
  wind(p, st, F, S, A, T, sd) {
    const x = p.x, y = p.y, z = p.z, C = C79, R = (st === 2 ? 1.0 : 0.8) * S, cr = Math.cos(0.62), sr = Math.sin(0.62);
    const e0 = F[3] * cr + F[6] * sr, e1 = F[4] * cr + F[7] * sr, e2 = F[5] * cr + F[8] * sr, nx = -F[3] * sr + F[6] * cr, ny = -F[4] * sr + F[7] * cr, nz = -F[5] * sr + F[8] * cr;
    if (st < 3) cres79(x, y, z, e0, e1, e2, F, R, T * 15 + sd * 6, C.gust, A, CL79);
    else {   /* Shear: twin crescents turning against each other, cutting streaks off their tips */
      const o = 0.16 * S;
      cres79(x + nx * o, y + ny * o, z + nz * o, e0, e1, e2, F, R, T * 16 + sd * 6, C.gust, A, CL79); cres79(x - nx * o, y - ny * o, z - nz * o, e0, e1, e2, F, R * 0.92, -T * 16 + sd * 6 + 1.3, C.gustW, A, CL79);
      for (let i = 0; i < 4; i++) { const sg = i & 1 ? 1 : -1, ph = (i & 2 ? -1 : 1) * T * 16 + sd * 6 + (i & 2 ? 1.3 : 0), co = Math.cos(ph), si = Math.sin(ph), t = 2.25 * sg, st2 = Math.sin(t), ct = Math.cos(t), ax = e0 * co + F[0] * si, ay = e1 * co + F[1] * si, az = e2 * co + F[2] * si, bx = -e0 * si + F[0] * co, by = -e1 * si + F[1] * co, bz = -e2 * si + F[2] * co, oo = i & 2 ? -o : o;
        tail79(x + (ax * st2 - bx * ct) * R + nx * oo, y + (ay * st2 - by * ct) * R + ny * oo, z + (az * st2 - bz * ct) * R + nz * oo, F, 3.4 * S, 0.022 * S, C.white, 0.9 * A); }
      sprite0(x, y, z, 0.8 * S, 0.9, 1, 0.95, 0.5 * A, false, 5);
    }
    for (let i = -1; i <= 1; i += 2) tail79(x + e0 * R * 0.85 * i, y + e1 * R * 0.85 * i, z + e2 * R * 0.85 * i, F, 2.4 * S, 0.03 * S, C.gustW, 0.35 * A);
    if (st === 2) {   /* Gust: a little whirlwind wrapped round the blade */
      ring79(x, y, z, F, 1.15 * S, C.gust, 0.55 * A, false, sh18(14, sd)); ring79(x - F[0] * 0.8 * S, y - F[1] * 0.8 * S, z - F[2] * 0.8 * S, F, 0.85 * S, C.gustW, 0.4 * A, false, sh18(14, sd + 0.5));
      let px = 0, py = 0, pz = 0;
      for (let j = 0; j <= (CL79 ? 10 : 5); j++) { const P = rim79(x, y, z, F, 0.5 * S, T * 18 + j * 0.75 + sd * 6, (j * 0.19 - 0.3) * S, _a79); if (j) beam(px, py, pz, P[0], P[1], P[2], 0.04 * S, C.gustW[0], C.gustW[1], C.gustW[2], 0.6 * A * (1 - j / 12), 0, 0); px = P[0]; py = P[1]; pz = P[2]; }
    }
    for (let k = n79(12); k > 0; k--) { const P = at79(p), an = r79(0, TAU), Q = rim79(P[0], P[1], P[2], F, 0.5 * S, an, 0, _a79), vx = (Q[1] - P[1]) * F[2] - (Q[2] - P[2]) * F[1], vy = (Q[2] - P[2]) * F[0] - (Q[0] - P[0]) * F[2], vz = (Q[0] - P[0]) * F[1] - (Q[1] - P[1]) * F[0]; age79(pa79(Q[0], Q[1], Q[2], vx * 16, vy * 16, vz * 16, r79(0.15, 0.25), 0.03, 0.015, C.gustW, null, 0.9, 0, 1.5, 0, false, 0.06), P[3]); }
  },
  water(p, st, F, S, A, T, sd) {
    if (!p.press78 && !p.drop78) {   /* a jet of water, not an orb (v88); Splash's droplets and Pressure's jet look as before, below */
      const x = p.x, y = p.y, z = p.z, C = C79, L = 1.7 * S;
      tail79(x, y, z, F, L * 1.15, 0.28 * S, C.sea, 0.3 * A, true);    /* a sheath of spray */
      tail79(x, y, z, F, L, 0.13 * S, C.drop, 0.8 * A, true);          /* the body of water, stretched behind its head */
      tail79(x, y, z, F, L * 0.7, 0.045 * S, C.white, 0.85 * A);       /* a glint along it */
      sprite0(x, y, z, 0.38 * S, 0.5, 0.8, 1, 0.55 * A, true);         /* its head: a round of water */
      sprite0(x + CU[0] * 0.06 * S, y + CU[1] * 0.06 * S, z + CU[2] * 0.06 * S, 0.15 * S, 0.95, 1, 1, 0.95 * A);   /* foam on its head */
      for (let k = n79(16); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.7, 0.7), r79(-0.1, 0.9), r79(-0.7, 0.7), r79(0.35, 0.6), r79(0.05, 0.09) * S, 0.03, C.drop, C.foam, 0.85, 9, 0.2, sh79(11), true, 0), P[3]); }   /* spray falling off behind */
      return;
    }
    const x = p.x, y = p.y, z = p.z, C = C79;
    if (p.press78) {   /* Pressure: a thin jet with a white core; mist rings burst off it as it goes */
      const L = 7 * S;
      tail79(x, y, z, F, L * 1.1, 0.3 * S, C.sea, 0.22 * A); tail79(x, y, z, F, L, 0.15 * S, C.drop, 0.6 * A); tail79(x, y, z, F, L * 0.9, 0.05 * S, C.white, A);
      sprite0(x, y, z, 0.55 * S, 0.5, 0.8, 1, 0.5 * A); sprite0(x, y, z, 0.26 * S, 1, 1, 1, A);
      if (DT79 > 0 && D79 > 1) { const seg = hyp3(p.x - p.lx79, p.y - p.ly79, p.z - p.lz79), n = Math.min(8, Math.floor(seg / 1.3 + R79())); for (let k = 0; k < n; k++) { const P = at79(p), q = age79(pa79(P[0], P[1], P[2], 0, 0.2, 0, 0.42, 0.14 * S, 0.8 * S, C.foam, C.mist, 0.6, 0, 1, 2, false, 0), P[3]); if (q) q.n = F.slice(); } }
      for (let k = n79(10); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-1, 1), r79(0, 1.2), r79(-1, 1), r79(0.4, 0.7), 0.06, 0.03, C.foam, C.drop, 0.9, 9, 0.3, sh79(11), true, 0), P[3]); }
    } else if (p.drop78) {   /* Splash: each one a real droplet (drop79), a glint on it, a thread of spray behind */
      sprite0(x + CU[0] * 0.07 * S - CR[0] * 0.05 * S, y + CU[1] * 0.07 * S - CR[1] * 0.05 * S, z + CU[2] * 0.07 * S - CR[2] * 0.05 * S, 0.08 * S, 1, 1, 1, 0.9 * A);
      sprite0(x, y, z, 0.42 * S, 0.45, 0.75, 1, 0.3 * A); tail79(x, y, z, F, 1.2 * S, 0.05 * S, C.foam, 0.5 * A);
      for (let k = n79(10); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.6, 0.6), r79(0, 0.8), r79(-0.6, 0.6), r79(0.4, 0.7), 0.06, 0.03, C.drop, C.foam, 0.9, 9, 0.3, sh79(11), true, 0), P[3]); }
    } else {   /* a water orb (wball79) wobbling as it flies, two tendrils of water whipping behind it, drops falling off */
      sprite0(x, y, z, 0.66 * S, 0.4, 0.7, 1, 0.3 * A);
      sprite0(x + CU[0] * 0.09 * S - CR[0] * 0.07 * S, y + CU[1] * 0.09 * S - CR[1] * 0.07 * S, z + CU[2] * 0.09 * S - CR[2] * 0.07 * S, 0.09 * S, 1, 1, 1, 0.9 * A);
      for (let i = 0; i < 2; i++) { const ph = T * 9 + i * Math.PI + sd * 6, bx = x - F[0] * 0.15 * S, by = y - F[1] * 0.15 * S, bz = z - F[2] * 0.15 * S; wisp79(bx, by, bz, F, 2.0 * S, 0.2 * S, ph, 0.17 * S, [0.3, 0.6, 1], 0.6 * A, true); wisp79(bx, by, bz, F, 2.0 * S, 0.2 * S, ph, 0.05 * S, C.foam, 0.65 * A, false); }
      for (let k = n79(14); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.6, 0.6), r79(-0.2, 0.8), r79(-0.6, 0.6), r79(0.5, 0.9), r79(0.08, 0.12) * S, 0.06, C.drop, C.drop, 0.9, 9, 0.2, sh79(11), true, 0), P[3]); }
    }
  },
  earth(p, st, F, S, A, T) {
    const x = p.x, y = p.y, z = p.z, C = C79;
    if (st === 3) {   /* Aftershock: the stone (magma79) glows through its seams, sparks fly off it */
      sprite0(x, y, z, 0.9 * S, 1, 0.42, 0.08, (0.32 + 0.1 * Math.sin(T * 9)) * A);
      for (let k = n79(24); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-2.5, 2.5), r79(0, 3), r79(-2.5, 2.5), r79(0.35, 0.7), 0.05, 0.02, C.magma, C.magmaEnd, 1, 7, 0.4, 0, false, 0.05), P[3]); }
      for (let k = n79(8); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.3, 0.3), r79(0.4, 0.8), r79(-0.3, 0.3), r79(0.6, 0.9), 0.2 * S, 0.6 * S, C.smoke, C.smoke2, 0.4, -0.3, 1.2, sh79(7), true, 0), P[3]); }
    }
    /* a spinning faceted stone (facet79); Roll: a round boulder (boulder79) — dust and grit off it */
    tail79(x, y, z, F, 1.5 * S, 0.12 * S, C.dust, 0.3 * A, true);
    for (let k = n79(st === 2 ? 20 : 15); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-0.4, 0.4), r79(-0.1, 0.5), r79(-0.4, 0.4), r79(0.55, 0.85), 0.2 * S, (st === 2 ? 0.85 : 0.7) * S, C.dust, C.dustEnd, 0.5, 0.3, 1.4, sh79(7), true, 0), P[3]); }
    for (let k = n79(st === 2 ? 8 : 5); k > 0; k--) { const P = at79(p); age79(pa79(P[0], P[1], P[2], r79(-1.2, 1.2), r79(0, 1.5), r79(-1.2, 1.2), r79(0.6, 1), 0.08 * S, 0.05, C.grit, C.dustEnd, 1, 10, 0.3, sh79(13), true, 0), P[3]); }
  }
};
/* a crescent of air in the plane of e and the flight round */
function cres79(x, y, z, e0, e1, e2, F, R, phi, c, a, echo) {
  for (let pass = echo ? 2 : 0; pass >= 0; pass--) {
    const ph = phi - pass * 0.38, aa = a * (pass ? 0.42 / pass : 1), co = Math.cos(ph), si = Math.sin(ph);
    const ax = e0 * co + F[0] * si, ay = e1 * co + F[1] * si, az = e2 * co + F[2] * si, bx = -e0 * si + F[0] * co, by = -e1 * si + F[1] * co, bz = -e2 * si + F[2] * co;
    let o0 = 0, o1 = 0, o2 = 0, i0 = 0, i1 = 0, i2 = 0;
    for (let i = 0; i <= 10; i++) {
      const t = -2.25 + 0.45 * i, k = Math.cos(t / 2.25 * Math.PI / 2), r = R * (1 - 0.36 * k * k), st = Math.sin(t), ct = Math.cos(t), dx = ax * st - bx * ct, dy = ay * st - by * ct, dz = az * st - bz * ct;
      const O0 = x + dx * R, O1 = y + dy * R, O2 = z + dz * R, I0 = x + dx * r, I1 = y + dy * r, I2 = z + dz * r;
      if (i) { band79(o0, o1, o2, O0, O1, O2, I0, I1, I2, i0, i1, i2, c[0], c[1], c[2], aa); if (!pass) beam(o0, o1, o2, O0, O1, O2, 0.032 * R, 1, 1, 1, a, 0, 0); }
      o0 = O0; o1 = O1; o2 = O2; i0 = I0; i1 = I1; i2 = I2;
    }
  }
}

/* ---------- the cast at the hand: nothing bursts there any more; your weapon answers (shot844 → pulse949) ---------- */
function muzzle79(p) { shot844(p); }


/* ---------- the bodies (lit, in the solid pass: unit size, along +z) ---------- */
function lathe79(b, P, n, col, a0) {   /* a surface turned round +z: P = [[r, z], …] front to back; col(side, band) → [colour, glow] */
  for (let j = 0; j + 1 < P.length; j++) for (let i = 0; i < n; i++) {
    const t0 = (a0 || 0) + i / n * TAU, t1 = t0 + TAU / n, r0 = P[j][0], z0 = P[j][1], r1 = P[j + 1][0], z1 = P[j + 1][1], K = col(i, j);
    const A = [Math.cos(t0) * r0, Math.sin(t0) * r0, z0], B = [Math.cos(t1) * r0, Math.sin(t1) * r0, z0], C = [Math.cos(t1) * r1, Math.sin(t1) * r1, z1], D = [Math.cos(t0) * r1, Math.sin(t0) * r1, z1];
    if (r0 > 1e-4) b.tri(A, B, C, K[0], K[1]); if (r1 > 1e-4) b.tri(A, C, D, K[0], K[1]);
  }
}
function icoF79(b, r, jit, col) {   /* a ball of 80 faces, each its own colour: col(centre x, y, z, face) → [colour, glow] */
  const M = ICO[1], V = M.v.map(p => { const k = r * (1 + (b.rng() - 0.5) * 2 * jit); return [p[0] * k, p[1] * k, p[2] * k]; });
  M.f.forEach(([i, j, k], n) => { const A = V[i], B = V[j], C = V[k], K = col((A[0] + B[0] + C[0]) / 3 / r, (A[1] + B[1] + C[1]) / 3 / r, (A[2] + B[2] + C[2]) / 3 / r, n); b.tri(A, B, C, K[0], K[1]); });
}
function icoS79(b, r, col) {   /* a ball of 320 faces — the 80-face one, each face cut in four and pushed out to the sphere; col(x, y, z) → [colour, glow] */
  const M = ICO[1], n = (p) => { const l = hyp3(p[0], p[1], p[2]); return [p[0] / l * r, p[1] / l * r, p[2] / l * r]; }, m = (a, c) => n([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2]);
  for (const [i, j, k] of M.f) { const A = n(M.v[i]), B = n(M.v[j]), C = n(M.v[k]), AB = m(A, B), BC = m(B, C), CA = m(C, A);
    for (const [p, q, s] of [[A, AB, CA], [B, BC, AB], [C, CA, BC], [AB, BC, CA]]) { const K = col((p[0] + q[0] + s[0]) / 3 / r, (p[1] + q[1] + s[1]) / 3 / r, (p[2] + q[2] + s[2]) / 3 / r); b.tri(p, q, s, K[0], K[1]); } }
}
function mk79(name, fn) { mkInst15(name, b => { b.rng = mulberry32(7900 + name.charCodeAt(0) * 7 + name.length); fn(b); }, 128); }   /* (their own random numbers: the other shapes stay as they were) */
const ICI79 = [[0, 0.62], [0.13, 0.18], [0.15, 0], [0.12, -0.18], [0, -0.42]];
mk79('star79', b => {   /* four long and four short points, faceted */
  const pt = i => { const an = i * Math.PI / 8, R = i % 2 ? 0.27 : i % 4 ? 0.55 : 1; return [Math.sin(an) * R, Math.cos(an) * R, 0]; }, Fr = [0, 0, 0.2], Bk = [0, 0, -0.2];
  for (let i = 0; i < 16; i++) { const A = pt(i), B = pt(i + 1); b.tri(Fr, A, B, (i >> 1) % 2 ? [0.8, 0.66, 1] : [1, 0.95, 1], 0.9); b.tri(Bk, B, A, [0.66, 0.52, 0.95], 0.75); }
});
mk79('aorb79', b => icoS79(b, 1, (x, y, z) => [mixc([0.4, 0.16, 0.9], [0.62, 0.42, 1], clamp(0.5 + 0.5 * y, 0, 1)), 0.6]));   /* an orb of light, deep violet (its rim, swirl and heart are light: LOOK79) */
mk79('shell79', b => icoS79(b, 1, () => [[0.45, 0.3, 0.9], 0.12]));   /* Breaker's glass: a faint violet see-through ball (its rim and rings are light: LOOK79) */
mk79('forb949', b => icoS79(b, 1, (x, y, z) => [mixc([1, 0.5, 0.1], [1, 0.9, 0.55], clamp(0.5 + 0.5 * y, 0, 1)), 1]));   /* Fire's heart — a smooth ball of light, gold above, orange below (as Arcane's aorb79) */
mk79('hcore79', b => icoF79(b, 1, 0.14, (x, y, z) => Math.abs(Math.sin(x * 4.3 + y * 2.9) + Math.sin(z * 3.7 - y * 2.3)) < 0.42 ? [[1, 0.36, 0.06], 1] : [[0.14, 0.035, 0.03], 0.12]));
mk79('icicle79', b => lathe79(b, ICI79, 6, (i, j) => [i % 2 ? [0.8, 0.95, 1] : [0.45, 0.76, 1], j === 0 ? 0.65 : 0.5]));
mk79('cluster79', b => {   /* a crystal with a dark crack round it, four smaller ones splayed off it */
  lathe79(b, ICI79, 6, (i, j) => [j === 1 ? [0.36, 0.6, 0.86] : i % 2 ? [0.92, 0.99, 1] : [0.62, 0.85, 1], j === 1 ? 0.15 : 0.45]);
  for (let k = 0; k < 4; k++) { b.push().rz(k * TAU / 4 + 0.4).rx(0.55 + 0.12 * k).t(0, 0, -0.08).s(0.5 + 0.06 * k); lathe79(b, ICI79, 5, (i) => [i % 2 ? [0.85, 0.96, 1] : [0.52, 0.78, 1], 0.4]); b.pop(); }
});
mk79('icespear79', b => {   /* a long spear of ice, barbs jutting back along its shaft */
  lathe79(b, [[0, 1.15], [0.19, 0.5], [0.08, 0.3], [0.07, -1.35], [0, -1.5]], 6, (i, j) => [j < 2 ? (i % 2 ? [0.92, 0.99, 1] : [0.62, 0.86, 1]) : (i % 2 ? [0.55, 0.8, 1] : [0.42, 0.68, 0.95]), j < 2 ? 0.6 : 0.4]);
  for (let j = 0; j < 3; j++) for (let k = 0; k < 3; k++) { b.push().t(0, 0, 0.15 - j * 0.5).rz(k * TAU / 3 + j * 1.1).rx(2.3).s(0.3 - 0.04 * j); lathe79(b, ICI79, 5, (i) => [i % 2 ? [0.88, 0.97, 1] : [0.55, 0.8, 1], 0.45]); b.pop(); }
});
mk79('javelin79', b => {   /* a bolt of lightning made a javelin: an arrowhead, a zigzag shaft (in two crossed planes) */
  const Z = [[0, 0.62], [0.12, 0.22], [-0.07, 0.12], [0.1, -0.38], [-0.06, -0.48], [0.05, -1.1]], W = [0.05, 0.05, 0.05, 0.045, 0.04, 0.02];
  for (const pl of [0, 1]) {
    const P = (a, z) => pl ? [0, a, z] : [a, 0, z];
    b.tri(P(0, 1.05), P(-0.17, 0.55), P(0.17, 0.55), [1, 1, 0.92], 1);
    for (let i = 0; i + 1 < Z.length; i++) b.quad(P(Z[i][0] - W[i], Z[i][1]), P(Z[i][0] + W[i], Z[i][1]), P(Z[i + 1][0] + W[i + 1], Z[i + 1][1]), P(Z[i + 1][0] - W[i + 1], Z[i + 1][1]), [1, 0.96, 0.7], 1);
  }
});
mk79('leafblade79', b => {   /* a long blade of grass, folded along its rib */
  const w = z => 0.13 * Math.pow(Math.sin(Math.PI * (z + 0.5)), 0.75) * (1 - 0.35 * (z + 0.5)), cy = z => 0.09 * (z + 0.5) * (z + 0.5);
  for (let i = 0; i < 8; i++) {
    const z0 = -0.5 + i / 8, z1 = z0 + 1 / 8, L0 = [-w(z0), cy(z0), z0], M0 = [0, cy(z0) + 0.025, z0], R0 = [w(z0), cy(z0), z0], L1 = [-w(z1), cy(z1), z1], M1 = [0, cy(z1) + 0.025, z1], R1 = [w(z1), cy(z1), z1];
    b.quad(L0, M0, M1, L1, [0.58, 0.92, 0.28], 0.7); b.quad(M0, R0, R1, M1, [0.82, 1, 0.48], 0.8);
  }
});
mk79('pod79', b => lathe79(b, [[0, 0.6], [0.08, 0.5], [0.17, 0.3], [0.21, 0.05], [0.19, -0.2], [0.12, -0.38], [0.05, -0.46], [0.035, -0.6], [0, -0.62]], 8,
  (i, j) => j >= 6 ? [[0.42, 0.3, 0.16], 0] : i % 4 === 1 ? [[0.92, 1, 0.5], 1] : [i % 2 ? [0.62, 0.9, 0.32] : [0.4, 0.7, 0.2], 0.35]));
mk79('flower79', b => {   /* six petals in a cup opening toward +z, a golden heart, green sepals behind */
  for (let k = 0; k < 6; k++) {
    const ph = k / 6 * TAU, rx = Math.cos(ph), ry = Math.sin(ph), tx = -ry, ty = rx; let pl = null, pr = null;
    for (let i = 0; i <= 5; i++) {
      const q = i / 5, R = 0.06 + 0.62 * q, Zq = 0.04 + 0.5 * q - 0.16 * q * q, hw = 0.2 * Math.pow(Math.sin(Math.PI * Math.min(q, 0.97)), 0.7) + 0.015;
      const L = [rx * R - tx * hw, ry * R - ty * hw, Zq], Rr = [rx * R + tx * hw, ry * R + ty * hw, Zq];
      if (i) b.quad(pl, pr, Rr, L, mixc([0.95, 0.4, 0.66], [1, 0.88, 0.94], q), 0.35);
      pl = L; pr = Rr;
    }
  }
  b.push().t(0, 0, 0.06); b.ico(0.13, [1, 0.82, 0.3], { e: 0.9 }); b.pop();
  for (let k = 0; k < 5; k++) { const ph = (k + 0.5) / 5 * TAU, rx = Math.cos(ph), ry = Math.sin(ph); b.tri([rx * 0.03 - ry * 0.07, ry * 0.03 + rx * 0.07, 0], [rx * 0.03 + ry * 0.07, ry * 0.03 - rx * 0.07, 0], [rx * 0.2, ry * 0.2, -0.26], [0.3, 0.62, 0.22], 0.15); }
});
mk79('wball79', b => icoF79(b, 1, 0, (x, y) => [mixc([0.14, 0.42, 0.9], [0.62, 0.86, 1], clamp(y * 0.5 + 0.5, 0, 1)), 0.4]));
mk79('drop79', b => lathe79(b, [[0, 0.55], [0.3, 0.48], [0.46, 0.25], [0.5, 0], [0.42, -0.28], [0.26, -0.55], [0.1, -0.82], [0, -1.0]], 8, (i, j) => [j < 2 ? [0.7, 0.9, 1] : i % 2 ? [0.42, 0.72, 1] : [0.3, 0.6, 0.98], 0.45]));
mk79('facet79', b => lathe79(b, [[0, 0.62], [0.3, 0.3], [0.43, 0.02], [0.38, -0.3], [0.24, -0.5], [0, -0.56]], 6, (i, j) => [i % 2 ? [0.7, 0.58, 0.43] : [0.54, 0.41, 0.29], j === 0 ? 0.08 : 0.03], 0.3));
mk79('boulder79', b => icoF79(b, 1, 0.06, (x, y, z, n) => [Math.abs(z) < 0.22 ? [0.4, 0.33, 0.25] : n % 7 === 0 ? [0.68, 0.6, 0.48] : [0.56, 0.48, 0.38], 0]));
mk79('magma79', b => icoF79(b, 1, 0.16, (x, y, z) => Math.abs(Math.sin(x * 5.1 + y * 2.3) + 0.8 * Math.sin(z * 4.2 - x * 1.7)) < 0.36 ? [[1, 0.45, 0.1], 1] : [[0.22, 0.16, 0.13], 0]));
const MESH79 = {
  arcane(p, st, s, T, sd) {   /* one ball of violet light at every step (aorb79, a quarter smaller, glowing); Breaker's star shines on its face (LOOK79) */
    qYPR15(0, 0, 0, Q15); inst15('aorb79', p.x, p.y, p.z, ARC844.r * ARC844.k * s, Q15, 0.88, 0.8, 1, 0.55);   /* (a touch bluer: violet, not pink) */
  },
  fire(p, st, s, T, sd) {
    qYPR15(T * 3 + sd * 6, T * 4, 0, Q15);   /* a smooth ball of light at every step (v87-a lumpy molten core) — a coal for Ember, white-hot for Hellfire */
    inst15('forb949', p.x, p.y, p.z, (st === 3 ? 0.2 : 0.17) * s * FIRE87.k, Q15, 1, st === 2 ? 0.46 : st === 3 ? 0.6 : 0.62, st === 2 ? 0.14 : st === 3 ? 0.3 : 0.22, 1);   /* (orange and gold: white, it read as a lamp) */
  },
  frost(p, st, s, T, sd) { instDir15(st === 3 ? 'icespear79' : 'icicle79', p.x, p.y, p.z, (st === 1 ? 0.74 : st === 2 ? 0.8 : 0.82) * s, p.vx, p.vy, p.vz, T * (st === 3 ? 3 : st === 2 ? 9 : 12) + sd * 6, W15, st === 2 ? 0.25 : 0.1); },   /* (Black Ice flies as a darker-hearted icicle) */
  storm(p, st, s, T) { if (st === 3) instDir15('javelin79', p.x, p.y, p.z, 0.9 * s, p.vx, p.vy, p.vz, T * 2, W15, 1); },
  nature(p, st, s, T, sd) {
    if (st === 1) instDir15('leafblade79', p.x, p.y, p.z, 0.95 * s, p.vx, p.vy, p.vz, T * 20 + sd * 6, W15, 0.15);
    else if (st === 2) instDir15('pod79', p.x, p.y, p.z, 0.62 * s, p.vx, p.vy, p.vz, T * 5 + sd * 6, W15, 0.1);
    else { const o = clamp(p.t * 4, 0, 1); instDir15('flower79', p.x, p.y, p.z, 0.75 * s, -p.vx, -p.vy, -p.vz, T * 2.5 + sd * 6, W15, 0.1, 0.55 + 0.6 * o, 0.55 + 0.6 * o, 1.3 - 0.75 * o); }
  },
  shadow(p) { if (p.orb76 && !p.defl) instYaw15('ball', p.x, p.y, p.z, 0.2, 0, 0, 0, p.blood76 ? [0.3, 0.02, 0.08] : VOID76, 0.15); },   /* (an orb riding the bolt, as before) */
  wind() {},
  water(p, st, s, T, sd) {
    if (p.press78) return;
    const w = Math.sin(T * 22 + sd * 9) * 0.12; qDir15(p.vx, p.vy, p.vz, 0, Q15);
    if (p.drop78) transInst15('drop79', p.x, p.y, p.z, 0.23 * s, Q15, 0.8, 0.92, 1, 0.5, 1, 1, 1.15);
    else transInst15('wball79', p.x, p.y, p.z, 0.26 * s, Q15, 1, 1, 1, 0.45, 1 - w * 0.5, 1 - w * 0.5, 1 + w);
  },
  earth(p, st, s, T, sd) {
    if (st === 1) instDir15('facet79', p.x, p.y, p.z, 0.44 * s, p.vx, p.vy, p.vz, T * 16 + sd * 6, W15, 0);
    else { qYPR15(Math.atan2(p.vx, p.vz), T * 14 + sd * 6, 0, Q15); inst15(st === 2 ? 'boulder79' : 'magma79', p.x, p.y, p.z, (st === 2 ? 0.34 : 0.32) * s, Q15, 1, 1, 1, 0); }
  }
};
function mesh79(P, Q, far) {
  const T = G.time;
  for (const p of P) {
    if (!p.st79 || p.wait > 0 || !near18(p.x, p.z, VFX_D18)) continue;
    if (p.sd79 === undefined) p.sd79 = R79();
    MESH79[p.el79](p, p.st79, boltS18(p) * K79 * (p.vs || 1), T, p.sd79);
  }
  if (Q) for (const E of Q) if (E.k === 'roll78' && hyp(E.x - cam.x, E.z - cam.z) < Math.min(far, 140)) { qYPR15(Math.atan2(E.ux, E.uz), E.spin, 0, Q15); inst15('boulder79', E.x, E.y + E.s * 0.85, E.z, E.s, Q15, 1, 1, 1, 0); }   /* (Roll's stone rolls on as the same boulder) */
}
/* (legacy ICON79 painters removed — all 30 spell icons live in SIMPLE_ICON99) */
//# sourceURL=game/7-elements/1180_v79_new-looks-for-the-ten.js
