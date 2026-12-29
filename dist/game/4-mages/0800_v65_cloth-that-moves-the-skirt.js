/* ===== 0800_v65_cloth-that-moves-the-skirt.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Cloth that moves: the skirt, and long hair ===== */

const CL65 = { kinds: { robe: 1, gown: 1, royal: 1, habit: 1, coat: 1, duster: 1, tunic: 1 }, Y0: 0.83, CUT: 0.8, list: [], f: 0, built: -1, n: 0, pull: [0.045, 0.32], damp: 0.96, air: 0.3 };   /* f: bumped by each pick and step; built: the f the buffer was built at; pull: a row's pull back to its shape, at the hem and more toward the belt; air: as the cloak's (CLK892.air) */
const _v65 = { x: 0, y: 0, z: 0 }, _w65 = { x: 0, y: 0, z: 0 };

/* ---------- the rigid body without its skirt (or the head without its long hair) ---------- */
/* keep a triangle if its centre is at or above the cut, or it is the trousers' seat */
function cut65(cpu, cut, keepCol, keep) {   /* (keep [from, to): a set's parts that hang below the waist */
  const out = new Float32Array(cpu.length); let n = 0;
  for (let k = 0; k < cpu.length; k += 33) {
    const cy = (cpu[k + 1] + cpu[k + 12] + cpu[k + 23]) / 3;
    const on = cy >= cut || (keepCol && cpu[k + 6] === keepCol[0] && cpu[k + 7] === keepCol[1] && cpu[k + 8] === keepCol[2]) || (keep && k >= keep[0] && k < keep[1]);
    if (on) { out.set(cpu.subarray(k, k + 33), n); n += 33; }
  }
  return out.subarray(0, n);
}
function meshOf65(f) { const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW); return { buf, count: f.length / 11, cpu: f }; }
/* called by buildMageMeshes: the cloth variants of the body and the head (or nothing) */
function clothMeshes65(all, c, hairCut) {
  const S = skirtSpec65(c);
  if (S && all.body.cpu) {
    const pk = pants58(c), f32 = new Float32Array(pk);   /* (the seat's colour as the vertex stores it) */
    all.bodyC = meshOf65(cut65(all.body.cpu, CL65.CUT, f32, c.keep84)); all.bodyC.cl65 = S;
  }
  if (hairCut && all.head.cpu) {
    const h = all.head.cpu, f = new Float32Array(h.length - (hairCut[1] - hairCut[0]));
    f.set(h.subarray(0, hairCut[0]), 0); f.set(h.subarray(hairCut[1]), hairCut[0]);
    all.headC = meshOf65(f); all.headC.hr65 = hairSpec65(c);
  }
  return all;
}

/* ---------- the skirt's shape: columns round the waist, rows down to the hem, springs, and the painted render grid ---------- */
function skirtSpec65(c) {
  const k = kind58(c); if (JNT24.on || !CL65.kinds[k]) return null;   /* (v2.24: jointed, not free cloth — the skirt's panels bend at the belt and the knee: 1620) */
  const K = KIND58[k], P = prof58(c), hem = P[0][1], fold = K.fold || 0, Y0 = CL65.Y0;
  const robe = c.robe, trim = c.trim, inner = c.inner || mixc(robe, [0.93, 0.89, 0.8], 0.55), mantle = c.mantle || scl(robe, 0.68);
  const closed = !K.open, pw = k === 'habit' ? 0.26 : (k === 'robe' || k === 'royal' || k === 'gown') ? 0.2 : 0;
  /* the columns (angles; FRONT58 is +z) — a closed skirt puts two columns exactly on its front panel */
  const A = [];
  if (!closed) { const a0 = FRONT58 + K.open, a1 = FRONT58 - K.open + TAU; for (let i = 0; i <= 14; i++) A.push(a0 + (a1 - a0) * i / 14); }
  else if (pw) { const a0 = FRONT58 + pw, a1 = FRONT58 - pw + TAU; for (let i = 0; i <= 14; i++) A.push(a0 + (a1 - a0) * i / 14); A.push(FRONT58 + TAU); }
  else for (let i = 0; i < 16; i++) A.push(FRONT58 + Math.PI + i / 16 * TAU);
  const NCp = A.length, NC = closed ? NCp : NCp - 1, NR = hem < 0.3 ? 7 : 5, NP = NCp * NR;
  const ys = []; for (let j = 0; j < NR; j++) ys.push(Y0 + (hem - Y0) * j / (NR - 1));
  const rf = (a, y) => 1 + fold * fa58(y) * fold53(a);
  const rl = new Float32Array(NP * 3);
  for (let j = 0; j < NR; j++) for (let i = 0; i < NCp; i++) {
    const a = A[i], y = ys[j], r = R58(P, y) * BODYK74 * rf(a, y) * 1.012, q = (j * NCp + i) * 3;
    rl[q] = Math.cos(a) * r; rl[q + 1] = y; rl[q + 2] = Math.sin(a) * r * dep58(y);
  }
  /* springs: across, down, the two diagonals, and skipping one each way (bending) */
  const cs = [], at = (i, j) => j * NCp + (closed ? i % NCp : i), inI = i => closed || i < NCp;
  for (let j = 0; j < NR; j++) for (let i = 0; i < NCp; i++) {
    const a = at(i, j), add = (x, y) => { if (x < NCp && y < NCp) return; cs.push(x, y); };
    if (inI(i + 1)) add(a, at(i + 1, j));
    if (j + 1 < NR) add(a, at(i, j + 1));
    if (j + 1 < NR && inI(i + 1)) { add(a, at(i + 1, j + 1)); add(at(i + 1, j), at(i, j + 1)); }
    if (inI(i + 2)) add(a, at(i + 2, j));
    if (j + 2 < NR) add(a, at(i, j + 2));
  }
  const cons = new Int16Array(cs), crest = new Float32Array(cs.length / 2);
  for (let q = 0; q < crest.length; q++) { const a = cons[q * 2] * 3, b = cons[q * 2 + 1] * 3; crest[q] = hyp3(rl[b] - rl[a], rl[b + 1] - rl[a + 1], rl[b + 2] - rl[a + 2]); }
  /* how hard each row is pulled back to its shape, and how far it may stray */
  const pull = new Float32Array(NR), stray = new Float32Array(NR);
  for (let j = 0; j < NR; j++) { const v = j / (NR - 1); pull[j] = CL65.pull[0] + CL65.pull[1] * (1 - v) * (1 - v); stray[j] = 0.05 + 0.24 * v; }
  /* the paint: patches in (angle, height), drawn in order (later on top) */
  const uOf = (a) => {   /* an angle as a column coordinate */
    if (!closed) { if (a <= A[0]) return 0; for (let i = 1; i < NCp; i++) if (a <= A[i]) return i - 1 + (a - A[i - 1]) / (A[i] - A[i - 1]); return NC; }
    let x = a - A[0]; x -= Math.floor(x / TAU) * TAU; const b = x + A[0];
    for (let i = 1; i <= NCp; i++) { const ai = i < NCp ? A[i] : A[0] + TAU; if (b <= ai + 1e-9) return i - 1 + (b - A[i - 1]) / (ai - A[i - 1]); }
    return NC;
  };
  const vOf = (y) => clamp((Y0 - y) / (Y0 - hem) * (NR - 1), 0, NR - 1);
  const pats = [];   /* [u0, u1, v0, v1, colour, emission] (u0 > u1: wraps past the seam) */
  const band = (y0, y1, col, e) => { if (y0 >= Y0 || y1 <= hem - 1e-6) return; pats.push([0, NC, vOf(Math.min(y1, Y0)), vOf(Math.max(y0, hem)), col, e || 0]); };
  const arc = (a0, a1, col, e) => pats.push([uOf(a0), uOf(a1), 0, NR - 1, col, e || 0]);
  if (pw && k !== 'habit') { arc(FRONT58 - pw, FRONT58 + pw, 'inner'); arc(FRONT58 - pw - 0.017, FRONT58 - pw + 0.017, trim); arc(FRONT58 + pw - 0.017, FRONT58 + pw + 0.017, trim); }
  if (k === 'habit') arc(FRONT58 - pw, FRONT58 + pw, scl(mantle, 0.95));
  if (!closed) { arc(A[0], A[0] + 0.035, trim); arc(A[NCp - 1] - 0.035, A[NCp - 1], trim); }
  paintPats84(c, (a0, a1, y0, y1, col, e) => {   /* (a set's paint, under the hem's bands; all the way round is the whole width) */
    if (y0 >= Y0 || y1 <= hem) return; const full = a1 - a0 >= TAU - 1e-3;
    pats.push([full ? 0 : uOf(a0), full ? NC : uOf(a1), vOf(Math.min(y1, Y0)), vOf(Math.max(y0, hem)), col, e]);
  });
  const d = c.robeD;
  if (k === 'royal') band(hem, hem + 0.09, [0.93, 0.92, 0.89]); else if (K.hem !== false) band(hem, hem + 0.06, trim);   /* (a design's own: its paint) */
  if (d) for (const [y, h, col, e] of robeBands74(d)) band(hem + y, hem + y + h, col, e);   /* (the same bands as the stiff robe: robeBands74) */
  /* the render grid: every column and row of the cloth, and every edge of the paint */
  const uniq = (arr) => { arr.sort((a, b) => a - b); const o = []; for (const x of arr) if (!o.length || x - o[o.length - 1] > 1e-3) o.push(x); return o; };
  const us = [], vs = []; for (let i = 0; i <= NC; i++) { us.push(i); if (i < NC) us.push(i + 0.5); }   /* (each column halved: a rounder skirt) */ for (let j = 0; j < NR; j++) vs.push(j);
  for (const p of pats) { if (p[0] > 0 && p[0] < NC) us.push(p[0]); if (p[1] > 0 && p[1] < NC) us.push(p[1]); if (p[2] > 0) vs.push(p[2]); if (p[3] < NR - 1) vs.push(p[3]); }
  const ru = new Float32Array(uniq(us)), rv = new Float32Array(uniq(vs)), nu = ru.length, nv = rv.length;
  const cc = new Float32Array((nu - 1) * (nv - 1) * 4);
  const angOf = (u) => { const i = Math.min(NC - 1, Math.floor(u)), f = u - i, a0 = A[i], a1 = i + 1 < NCp ? A[i + 1] : A[0] + TAU; return a0 + (a1 - a0) * f; };
  for (let jv = 0; jv < nv - 1; jv++) for (let iu = 0; iu < nu - 1; iu++) {
    const um = (ru[iu] + ru[iu + 1]) / 2, vm = (rv[jv] + rv[jv + 1]) / 2, a = angOf(um), y = Y0 + (hem - Y0) * vm / (NR - 1);
    let col = scl(robe, (0.84 + 0.16 * clamp(y / 1.1, 0, 1)) * (1 + 0.18 * fold * fold53(a) * fa58(y) / 0.05)), e = 0;
    for (const p of pats) {
      const inU = p[0] <= p[1] ? um >= p[0] && um <= p[1] : um >= p[0] || um <= p[1];
      if (inU && vm >= p[2] && vm <= p[3]) { col = p[4] === 'inner' ? scl(inner, 0.9 + 0.1 * y / 0.82) : p[4]; e = p[5]; }
    }
    const q = (jv * (nu - 1) + iu) * 4; cc[q] = col[0]; cc[q + 1] = col[1]; cc[q + 2] = col[2]; cc[q + 3] = e;
  }
  return { k, closed, NC, NCp, NR, NP, rl, cons, crest, pull, stray, ru, rv, cc };
}

/* ---------- long hair: rows 0-2 on the head (pinned), rows 3-6 hanging; head coordinates (the head is built at 0.84) ---------- */
function hairSpec65(c) {
  const HW = 5, HR = 7, NP = HW * HR, rl = new Float32Array(NP * 3), S = 0.84, T = [0.3, 0.55, 0.8];
  for (let j = 0; j < HR; j++) for (let i = 0; i < HW; i++) {
    const u = i / (HW - 1) - 0.5, ph = u * 2.6 * (j < 3 ? 1 : 1 - 0.12 * (j - 2)), q = (j * HW + i) * 3, tip = j < 3 ? 0 : 0.035 * (1 - 2 * Math.abs(u)) * (j - 2);   /* (tapering to a soft point) */
    if (j < 3) { const t = Math.PI * T[j], hr = Math.sin(t) * 0.245; rl[q] = Math.sin(ph) * hr * S; rl[q + 1] = (0.215 + Math.cos(t) * 0.245) * S; rl[q + 2] = (-Math.cos(ph) * hr - 0.006) * S; }
    else { const t = Math.PI * T[2], hr = Math.sin(t) * 0.245 * (1 - 0.07 * (j - 2)); rl[q] = Math.sin(ph) * hr * S; rl[q + 1] = (0.215 + Math.cos(t) * 0.245 - 0.1 * (j - 2) - tip) * S; rl[q + 2] = (-Math.cos(ph) * hr - 0.006 - 0.012 * (j - 2)) * S; }
  }
  const cs = [];
  for (let j = 0; j < HR; j++) for (let i = 0; i < HW; i++) {
    const a = j * HW + i, add = b => { if (j < 3 && b < 3 * HW) return; cs.push(a, b); };
    if (i + 1 < HW) add(a + 1);
    if (j + 1 < HR) add(a + HW);
    if (i + 1 < HW && j + 1 < HR) { add(a + HW + 1); if (!(j < 2)) cs.push(a + 1, a + HW); }
    if (i + 2 < HW && j >= 3) add(a + 2);
    if (j + 2 < HR) add(a + 2 * HW);
  }
  const cons = new Int16Array(cs), crest = new Float32Array(cs.length / 2);
  for (let q = 0; q < crest.length; q++) { const a = cons[q * 2] * 3, b = cons[q * 2 + 1] * 3; crest[q] = hyp3(rl[b] - rl[a], rl[b + 1] - rl[a + 1], rl[b + 2] - rl[a + 2]); }
  const hair = scl(c.hair || [0.3, 0.2, 0.12], 0.92), CU = (HW - 1) * 2, cc = new Float32Array(CU * (HR - 1) * 4);   /* (drawn with each column halved: HRU65) */
  for (let j = 0; j < HR - 1; j++) for (let i = 0; i < CU; i++) { const q = (j * CU + i) * 4, s = 1.06 - 0.05 * j - 0.06 * Math.abs((i + 0.5) / CU - 0.5) + (i % 2 ? 0 : 0.03); cc[q] = hair[0] * s; cc[q + 1] = hair[1] * s; cc[q + 2] = hair[2] * s; cc[q + 3] = 0; }   /* (alternate strands a shade apart) */
  return { HW, HR, NP, rl, cons, crest, cc };
}

/* ---------- which mages wear moving cloth this frame (the nearest, up close) ---------- */
function pick65() {
  const L = CL65.list; L.length = 0; CL65.f++;
  const max = clothMax83();   /* (one budget, DETAIL83) */
  for (const m of G.mages) {
    const ok = !m.isMon && !m.dummy && m.mesh && (m.mesh.bodyC || m.mesh.headC) && m.P && m.P.legL && (m.state === 'alive' || m.state === 'drop' || m.fall60) &&
      m.vis83 && m.dist < (m.cl65on ? DETAIL83.far : DETAIL83.near) ;
    if (ok) L.push(m); else if (m.cl65on) off65(m);
  }
  if (L.length > max) { L.sort((a, b) => a.dist - b.dist); for (let i = max; i < L.length; i++) if (L[i].cl65on) off65(L[i]); L.length = max; }
  for (const m of L) if (!m.cl65on) on65(m);
}
function on65(m) {
  const bS = m.mesh.bodyC ? m.mesh.bodyC.cl65 : null, hS = m.mesh.headC ? m.mesh.headC.hr65 : null;
  let C = m.cl65;
  if (!C || C.bS !== bS || C.hS !== hS) {
    C = m.cl65 = { bS, hS, p: null, o: null, r: null, hp: null, ho: null, hr: null, init: false, y60: NaN, v0: 0, v1: 0 };
    if (bS) { C.p = new Float32Array(bS.NP * 3); C.o = new Float32Array(bS.NP * 3); C.r = new Float32Array(bS.NP * 3); }
    if (hS) { C.hp = new Float32Array(hS.NP * 3); C.ho = new Float32Array(hS.NP * 3); C.hr = new Float32Array(hS.NP * 3); }
  }
  C.init = false; m.cl65on = true;
}
function off65(m) { m.cl65on = false; if (m.cl65) m.cl65.init = false; }

/* ---------- the step (60 a second, with the capes) ---------- */
function push65(p, k, ax, ay, az, bx, by, bz, R) {   /* a point out of a capsule */
  const vx = bx - ax, vy = by - ay, vz = bz - az, l2 = vx * vx + vy * vy + vz * vz || 1e-6;
  const t = clamp(((p[k] - ax) * vx + (p[k + 1] - ay) * vy + (p[k + 2] - az) * vz) / l2, 0, 1);
  const cx = ax + vx * t, cy = ay + vy * t, cz = az + vz * t, dx = p[k] - cx, dy = p[k + 1] - cy, dz = p[k + 2] - cz, d2 = dx * dx + dy * dy + dz * dz;
  if (d2 < R * R) { const d = Math.sqrt(d2) || 1e-4, s = R / d; p[k] = cx + dx * s; p[k + 1] = cy + dy * s; p[k + 2] = cz + dz * s; }
}
/* a skirt point out of a leg by moving it straight OUT from the body */
function pushOut65(p, k, ax, ay, az, bx, by, bz, R, rx, rz) {
  for (let t2 = 0; t2 < 2; t2++) {
    const vx = bx - ax, vy = by - ay, vz = bz - az, l2 = vx * vx + vy * vy + vz * vz || 1e-6;
    const t = clamp(((p[k] - ax) * vx + (p[k + 1] - ay) * vy + (p[k + 2] - az) * vz) / l2, 0, 1);
    const dx = p[k] - (ax + vx * t), dy = p[k + 1] - (ay + vy * t), dz = p[k + 2] - (az + vz * t), d2 = dx * dx + dy * dy + dz * dz;
    if (d2 >= R * R) return;
    const d = Math.sqrt(d2) || 1e-4, c = Math.max(0.35, (dx * rx + dz * rz) / d), s = Math.min(0.2, (R - d) / c + 0.002);
    p[k] += rx * s; p[k + 2] += rz * s;
  }
}
function solve65(p, cons, crest, nPin) {
  for (let q = 0, n = crest.length; q < n; q++) {
    const a = cons[q * 2], b = cons[q * 2 + 1], pa = a < nPin, pb = b < nPin; if (pa && pb) continue;
    const ka = a * 3, kb = b * 3, dx = p[kb] - p[ka], dy = p[kb + 1] - p[ka + 1], dz = p[kb + 2] - p[ka + 2];
    const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, f = (d - crest[q]) / d, wa = pa ? 0 : pb ? 1 : 0.5, wb = pb ? 0 : pa ? 1 : 0.5;
    p[ka] += dx * f * wa; p[ka + 1] += dy * f * wa; p[ka + 2] += dz * f * wa;
    p[kb] -= dx * f * wb; p[kb + 1] -= dy * f * wb; p[kb + 2] -= dz * f * wb;
  }
}
/* rest positions through a bone; a fresh start when they jumped (a blink, a respawn) */
function rest65(M, rl, r, p, o, n, force) {
  for (let q = 0; q < n; q++) { xf(M, rl[q * 3], rl[q * 3 + 1], rl[q * 3 + 2], _v65); r[q * 3] = _v65.x; r[q * 3 + 1] = _v65.y; r[q * 3 + 2] = _v65.z; }
  if (force || hyp3(r[0] - p[0], r[1] - p[1], r[2] - p[2]) > 1.2) { p.set(r); o.set(r); return true; }
  return false;
}
/* verlet: rows below nPin move (gravity, wind, damping, a pull toward the shape); the pinned rows sit on the body */
function move65(p, o, r, n, nPin, dt, pull, rowW, damp, dy, AN, ka) {   /* (AN, ka: the air, square to the cloth — airN74) */
  const g = -15 * dt * dt, wx = G.wind.x * dt * dt * 0.55, wz = G.wind.z * dt * dt * 0.55;
  for (let q = 0; q < nPin; q++) { const k = q * 3; p[k] = o[k] = r[k]; p[k + 1] = o[k + 1] = r[k + 1]; p[k + 2] = o[k + 2] = r[k + 2]; }
  for (let q = nPin; q < n; q++) {
    const k = q * 3, s = pull[(q / rowW) | 0];
    if (dy) { p[k + 1] += dy; o[k + 1] += dy; }
    const vx = (p[k] - o[k]) * damp, vy = (p[k + 1] - o[k + 1]) * damp, vz = (p[k + 2] - o[k + 2]) * damp;
    o[k] = p[k]; o[k + 1] = p[k + 1]; o[k + 2] = p[k + 2];
    p[k] += vx + wx + (r[k] - p[k]) * s; p[k + 1] += vy + g + (r[k + 1] - p[k + 1]) * s; p[k + 2] += vz + wz + (r[k + 2] - p[k + 2]) * s;
    if (AN) { const nx = AN[k], ny = AN[k + 1], nz = AN[k + 2], vn = nx * vx + ny * vy + nz * vz, d = clamp(-ka * vn * Math.abs(vn), -CLK892.airMax, CLK892.airMax); p[k] += nx * d; p[k + 1] += ny * d; p[k + 2] += nz * d; }
  }
}
const B65 = new Float32Array(30);   /* the legs as capsules: thigh L/R, shin L/R, foot L/R (a sphere): 5 points each side */
function legs65(T, S, b) {
  xf(T, 0, 0.02, 0, _v65); B65[b] = _v65.x; B65[b + 1] = _v65.y; B65[b + 2] = _v65.z;
  xf(T, 0, -KNEE59, 0, _v65); B65[b + 3] = _v65.x; B65[b + 4] = _v65.y; B65[b + 5] = _v65.z;
  xf(S, 0, -0.36, 0.01, _v65); B65[b + 6] = _v65.x; B65[b + 7] = _v65.y; B65[b + 8] = _v65.z;
  xf(S, 0, -0.4, 0.075, _v65); B65[b + 9] = _v65.x; B65[b + 10] = _v65.y; B65[b + 11] = _v65.z;
}
const BX65 = new Float32Array(6);   /* the legs' bounds, grown by the largest radius */
function box65() {
  BX65[0] = BX65[1] = BX65[2] = 1e9; BX65[3] = BX65[4] = BX65[5] = -1e9;
  for (let L = 0; L < 30; L += 15) for (let q = 0; q < 12; q += 3) for (let x = 0; x < 3; x++) { const v = B65[L + q + x]; if (v < BX65[x]) BX65[x] = v; if (v > BX65[x + 3]) BX65[x + 3] = v; }
  for (let x = 0; x < 3; x++) { BX65[x] -= 0.14; BX65[x + 3] += 0.14; }
}
function step65(m, dt) {
  const C = m.cl65; if (!C || !m.cl65on) return;
  if (!m._skSub94) { const n94 = ClothCollision94.substeps(m, dt); if (n94 > 1) { m._skSub94 = 1; try { for (let i94 = 0; i94 < n94; i94++) step65(m, dt / n94); } finally { m._skSub94 = 0; } return; } }
  const P = m.P, fresh = !C.init;
  const dy = Number.isFinite(C.y60) && !fresh ? (m.pos.y - C.y60) * 0.88 : 0; C.y60 = m.pos.y;
  const bS = C.bS, hS = C.hS;
  if (bS) {
    const p = C.p, o = C.o, r = C.r, n = bS.NP, w = bS.NCp;
    rest65(P.body, bS.rl, r, p, o, n, fresh);
    move65(p, o, r, n, w, dt, bS.pull, w, CL65.damp, dy, CL65.air ? airN74(p, w, bS.NR, bS.closed) : null, CL65.air);
    legs65(P.legL, P.shinL, 0); legs65(P.legR, P.shinR, 15); box65();
    const st = bS.stray;
    for (let it = 0; it < 3; it++) {
      solve65(p, bS.cons, bS.crest, w);
      for (let q = w; q < n; q++) {
        const k = q * 3, lim = st[(q / w) | 0];
        let dx = p[k] - r[k], dyy = p[k + 1] - r[k + 1], dz = p[k + 2] - r[k + 2]; const d2 = dx * dx + dyy * dyy + dz * dz;
        if (d2 > lim * lim) { const s = lim / Math.sqrt(d2); p[k] = r[k] + dx * s; p[k + 1] = r[k + 1] + dyy * s; p[k + 2] = r[k + 2] + dz * s; }
        if (p[k] < BX65[0] || p[k] > BX65[3] || p[k + 1] < BX65[1] || p[k + 1] > BX65[4] || p[k + 2] < BX65[2] || p[k + 2] > BX65[5]) continue;   /* (nowhere near a leg) */
        let rx = r[k] - P.body[12], rz = r[k + 2] - P.body[14]; const rl = Math.sqrt(rx * rx + rz * rz) || 1; rx /= rl; rz /= rl;   /* (out from the body, as the point's place on the outfit) */
        for (let L = 0; L < 30; L += 15) {
          pushOut65(p, k, B65[L], B65[L + 1], B65[L + 2], B65[L + 3], B65[L + 4], B65[L + 5], 0.13, rx, rz);           /* the thigh */
          pushOut65(p, k, B65[L + 3], B65[L + 4], B65[L + 5], B65[L + 6], B65[L + 7], B65[L + 8], 0.108, rx, rz);       /* the shin */
          pushOut65(p, k, B65[L + 9], B65[L + 10], B65[L + 11], B65[L + 9], B65[L + 10], B65[L + 11], 0.095, rx, rz);   /* the shoe */
        }
      }
    }
    for (let q = w; q < n; q++) { const k = q * 3, g = terrainH(p[k], p[k + 2]) + 0.03; if (p[k + 1] < g) p[k + 1] = g; }
  }
  if (hS) {
    const p = C.hp, o = C.ho, r = C.hr, n = hS.NP, w = hS.HW * 3;
    rest65(P.head, hS.rl, r, p, o, n, fresh);
    move65(p, o, r, n, w, dt, HPULL65, hS.HW, 0.93, dy);
    xf(P.head, 0, 0.2 * 0.84, 0, _w65);
    const F = capeFit59(m), cape = m.gear16 && m.gear16.cape > 0, c = Math.cos(m.yaw), s = Math.sin(m.yaw), cl = Math.cos(m.lean), sl = Math.sin(m.lean);
    const by = m.pos.y + (Number.isFinite(m.ry60) ? m.ry60 : m.bob);
    for (let it = 0; it < 3; it++) {
      solve65(p, hS.cons, hS.crest, w);
      for (let q = w; q < n; q++) {
        const k = q * 3;
        push65(p, k, _w65.x, _w65.y, _w65.z, _w65.x, _w65.y, _w65.z, 0.2);   /* off the head */
        if (m.fall60) continue;
        const dx = p[k] - m.pos.x, dz = p[k + 2] - m.pos.z, dyy = p[k + 1] - by, lz0 = s * dx + c * dz;   /* off the back (and over a cape) */
        let lx = c * dx - s * dz, ly = cl * dyy + sl * lz0, lz = -sl * dyy + cl * lz0;
        const hi = Math.max(0, Math.min(15, Math.round(ly * 10))), R = F.R[hi] + (cape && hi < 14 ? 0.07 : 0.015), RZ = F.R[hi] * F.D[hi] + (cape && hi < 14 ? 0.07 : 0.015);
        const ex = lx / R, ez = lz / RZ, r2 = ex * ex + ez * ez;
        if (r2 < 1 && ly < 1.42) {
          const rr = Math.sqrt(r2) || 1e-4; lx = ex / rr * R; lz = ez / rr * RZ;
          const wy = cl * ly - sl * lz, wz0 = sl * ly + cl * lz;
          p[k] = m.pos.x + c * lx + s * wz0; p[k + 1] = by + wy; p[k + 2] = m.pos.z - s * lx + c * wz0;
        }
      }
    }
    for (let q = w; q < n; q++) { const k = q * 3, g = terrainH(p[k], p[k + 2]) + 0.02; if (p[k + 1] < g) p[k + 1] = g; }
  }
  C.init = true; CL65.f++;
}
const HPULL65 = new Float32Array([0, 0, 0, 0.1, 0.06, 0.035, 0.02]);   /* (enough that running hair streams back a little, not flat out) */

/* ---------- drawing: smooth normals on the points, then the render grid (bilinear) with each cell's paint ---------- */
let CA65 = new Float32Array(64 * 1024), CB65 = null, NR65 = new Float32Array(512 * 3), RP65 = new Float32Array(2048 * 6);
function normals65(p, w, h, closed, N) {   /* averaged face normals, in the same turn as the triangles drawn (a, b, c), (a, c, d) */
  N.fill(0, 0, w * h * 3);
  const cols = closed ? w : w - 1;
  for (let j = 0; j < h - 1; j++) for (let i = 0; i < cols; i++) {
    const a = (j * w + i) * 3, b = (j * w + (i + 1) % w) * 3, c = ((j + 1) * w + (i + 1) % w) * 3, d = ((j + 1) * w + i) * 3;
    acc65(p, N, a, b, c); acc65(p, N, a, c, d);
  }
  for (let q = 0; q < w * h; q++) { const k = q * 3, l = hyp3(N[k], N[k + 1], N[k + 2]) || 1; N[k] /= l; N[k + 1] /= l; N[k + 2] /= l; }
}
function acc65(p, N, X, Y, Z) {
  const ux = p[Y] - p[X], uy = p[Y + 1] - p[X + 1], uz = p[Y + 2] - p[X + 2], vx = p[Z] - p[X], vy = p[Z + 1] - p[X + 1], vz = p[Z + 2] - p[X + 2];
  const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
  N[X] += nx; N[X + 1] += ny; N[X + 2] += nz; N[Y] += nx; N[Y + 1] += ny; N[Y + 2] += nz; N[Z] += nx; N[Z + 1] += ny; N[Z + 2] += nz;
}
function grow65(n) { if (n > CA65.length) { let L = CA65.length; while (L < n) L *= 2; const g = new Float32Array(L); g.set(CA65); CA65 = g; } }
/* emit one cloth: points p (w across, h down), the render grid ru x rv (in point units), cell colours cc; tint t */
function emit65(f, n, p, N, w, h, closed, ru, rv, cc, t) {
  const nu = ru.length, nv = rv.length; if (RP65.length < nu * nv * 6) RP65 = new Float32Array(nu * nv * 6);
  const R = RP65;
  for (let jv = 0; jv < nv; jv++) {
    const v = rv[jv], j = Math.min(h - 2, Math.floor(v)), fv = v - j;
    for (let iu = 0; iu < nu; iu++) {
      const u = ru[iu], cols = closed ? w : w - 1, i = Math.min(cols - 1, Math.floor(u)), fu = u - i, i1 = (i + 1) % w;
      const a = (j * w + i) * 3, b = (j * w + i1) * 3, c = ((j + 1) * w + i1) * 3, d = ((j + 1) * w + i) * 3;
      const ka = (1 - fu) * (1 - fv), kb = fu * (1 - fv), kc = fu * fv, kd = (1 - fu) * fv, o = (jv * nu + iu) * 6;
      for (let x = 0; x < 3; x++) R[o + 3 + x] = N[a + x] * ka + N[b + x] * kb + N[c + x] * kc + N[d + x] * kd;
      if (fu < 1e-4) for (let x = 0; x < 3; x++) R[o + x] = p[a + x] * (1 - fv) + p[d + x] * fv;
      else {   /* round the cloth between its columns (Catmull-Rom across, straight down): a curve, not a polygon */
        const i0 = closed ? (i + w - 1) % w : Math.max(0, i - 1), i2 = closed ? (i + 2) % w : Math.min(w - 1, i + 2);
        const t1 = fu, t2 = fu * fu, t3 = t2 * fu, k0 = -0.5 * t3 + t2 - 0.5 * t1, k1 = 1.5 * t3 - 2.5 * t2 + 1, k2 = -1.5 * t3 + 2 * t2 + 0.5 * t1, k3 = 0.5 * t3 - 0.5 * t2;
        const r0 = j * w, r1 = (j + 1) * w;
        for (let x = 0; x < 3; x++) {
          const top = p[(r0 + i0) * 3 + x] * k0 + p[a + x] * k1 + p[b + x] * k2 + p[(r0 + i2) * 3 + x] * k3;
          const bot = p[(r1 + i0) * 3 + x] * k0 + p[d + x] * k1 + p[c + x] * k2 + p[(r1 + i2) * 3 + x] * k3;
          R[o + x] = top * (1 - fv) + bot * fv;
        }
      }
      if (LEG65.on) out65(R, o, LEG65.cx, LEG65.cz);   /* (the drawn surface too stays off the legs) */
    }
  }
  grow65(n + (nu - 1) * (nv - 1) * 66);
  f = CA65;
  for (let jv = 0; jv < nv - 1; jv++) for (let iu = 0; iu < nu - 1; iu++) {
    const q = (jv * (nu - 1) + iu) * 4, fl = t[3] || 0, cr = lerp(cc[q] * t[0], 1, fl), cg = lerp(cc[q + 1] * t[1], 0.95, fl), cb = lerp(cc[q + 2] * t[2], 0.95, fl), e = Math.max(cc[q + 3], fl * 0.8);   /* (a hit's flash) */
    const A = (jv * nu + iu) * 6, B = A + 6, C = ((jv + 1) * nu + iu + 1) * 6, D = ((jv + 1) * nu + iu) * 6;
    n = vtx65(f, n, R, A, cr, cg, cb, e); n = vtx65(f, n, R, B, cr, cg, cb, e); n = vtx65(f, n, R, C, cr, cg, cb, e);
    n = vtx65(f, n, R, A, cr, cg, cb, e); n = vtx65(f, n, R, C, cr, cg, cb, e); n = vtx65(f, n, R, D, cr, cg, cb, e);
  }
  return n;
}
/* the legs as drawn (a little inside the ones the points collide with): a drawn vertex is moved straight out from the body */
const LEG65 = { on: false, cx: 0, cz: 0 };
function out65(R, o, cx, cz) {
  if (R[o] < BX65[0] || R[o] > BX65[3] || R[o + 1] < BX65[1] || R[o + 1] > BX65[4] || R[o + 2] < BX65[2] || R[o + 2] > BX65[5]) return;
  let rx = R[o] - cx, rz = R[o + 2] - cz; const rl = Math.sqrt(rx * rx + rz * rz) || 1; rx /= rl; rz /= rl;
  for (let L = 0; L < 30; L += 15) {
    pushOut65(R, o, B65[L], B65[L + 1], B65[L + 2], B65[L + 3], B65[L + 4], B65[L + 5], 0.118, rx, rz);
    pushOut65(R, o, B65[L + 3], B65[L + 4], B65[L + 5], B65[L + 6], B65[L + 7], B65[L + 8], 0.096, rx, rz);
    pushOut65(R, o, B65[L + 9], B65[L + 10], B65[L + 11], B65[L + 9], B65[L + 10], B65[L + 11], 0.085, rx, rz);
  }
}
function vtx65(f, n, R, V, cr, cg, cb, e) { f[n++] = R[V]; f[n++] = R[V + 1]; f[n++] = R[V + 2]; f[n++] = R[V + 3]; f[n++] = R[V + 4]; f[n++] = R[V + 5]; f[n++] = cr; f[n++] = cg; f[n++] = cb; f[n++] = e; f[n++] = 0; return n; }
const T65 = [1, 1, 1, 0];   /* (the 4th, how white the hit flash makes it) */
function tint65(m) {   /* the body's tint (drawMage), baked into the cloth's colour */
  if (m.slowT > 0 || m.chillT76 > 0) { T65[0] = 0.75; T65[1] = 0.9; T65[2] = 1.3; }
  else if (m.berserkT > 0) { T65[0] = 1.35; T65[1] = 0.8; T65[2] = 0.7; } else { T65[0] = 1; T65[1] = 1; T65[2] = 1; }
  { const f = Math.min(1, Math.max(0, m.flash) / 0.12); T65[3] = f * f * 0.35; }   /* (the hit flash, as soft as drawMage's) */
  return T65;
}
function drawCloth65() {
  if (CL65.built !== CL65.f) { CL65.n = build65(CL65.list); CL65.built = CL65.f; }
  const n = CL65.n; if (!n) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, CB65);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 44, 12);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 44, 24); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 44, 40);
  gl.drawArrays(gl.TRIANGLES, 0, n / 11);
}
function build65(list) {
  let n = 0;
  for (const m of list) {
    const C = m.cl65; if (!m.cl65on || !C || !C.init) continue;
    if (m.isPlayer && cam.curDist < 0.55 && G.state === 'play') continue;   /* (the camera is at your eyes — your own body, cloth and all, is not drawn) */
    const t = tint65(m);
    C.v0 = n;
    if (C.bS) {
      const S = C.bS; normals65(C.p, S.NCp, S.NR, S.closed, NR65);
      legs65(m.P.legL, m.P.shinL, 0); legs65(m.P.legR, m.P.shinR, 15); box65(); LEG65.on = !m.fall60; LEG65.cx = m.P.body[12]; LEG65.cz = m.P.body[14];
      const g = m.px83 < DETAIL83.fine ? lo83(S, S.ru, S.rv, S.cc, 'lo83') : S;   /* (under 120 px tall, fewer facets) */
      n = emit65(CA65, n, C.p, NR65, S.NCp, S.NR, S.closed, g.ru, g.rv, g.cc, t); LEG65.on = false;
    }
    if (C.hS) { const S = C.hS, g = m.px83 < DETAIL83.fine ? lo83(S, HRU65, HRV65, S.cc, 'hlo83') : null; normals65(C.hp, S.HW, S.HR, false, NR65); n = emit65(CA65, n, C.hp, NR65, S.HW, S.HR, false, g ? g.ru : HRU65, g ? g.rv : HRV65, g ? g.cc : S.cc, t); }
    C.v1 = n;   /* (where this mage's cloth sits in the buffer: the tests read it) */
  }
  if (!n) return 0;
  if (!CB65) CB65 = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, CB65); gl.bufferData(gl.ARRAY_BUFFER, CA65.subarray(0, n), gl.DYNAMIC_DRAW);
  return n;
}
const HRU65 = new Float32Array([0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4]), HRV65 = new Float32Array([0, 1, 2, 3, 4, 5, 6]);
//# sourceURL=game/4-mages/0800_v65_cloth-that-moves-the-skirt.js
