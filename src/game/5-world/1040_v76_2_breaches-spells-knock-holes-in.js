/* ===== 1040_v76_2_breaches-spells-knock-holes-in.js · 5 World ===== */ 'use strict';
/* ===== Breaches: spells knock holes in houses and manors ===== */
const BRK76 = { plaster: { hp: 90, mat: 'plaster' }, stone: { hp: 240, mat: 'stone' }, panel: 2.2 };
MAT15.plaster = { fire: 1.3, earth: 1.5, storm: 1.1, frost: 0.8, water: 0.8 };
const RUB76 = [], RUBMAX76 = 1600;
/* the wall wall72 would build, as breakable panels (called from wall72 while a building is being built) */
function brkWall76(o, x0, z0, x1, z1, y0, h, th, col, ops, opt, L, ux, uz, th0) {
  const U = BLD74.cur, B = opt.brk, R = opt.R || Math.random, kv = 1 + (R() - 0.5) * 0.05, cc = [col[0] * kv, col[1] * kv, col[2] * kv];
  const holes = ops.map(q => { const door = q.y <= 0.001, top = door ? Math.min(q.h, h - (q.arch ? q.w / 2 : 0) - 0.3) : Math.min(q.y + q.h, h - (q.arch ? q.w / 2 : 0) - 0.25); return { a: q.at - q.w / 2, b: q.at + q.w / 2, at: q.at, w: q.w, y0: door ? 0 : q.y, top, arch: !!q.arch }; });
  const xs = [...new Set([0, L].concat(...holes.map(q => [q.a, q.b])))].sort((a, b) => a - b), spans = [];
  for (let i = 0; i + 1 < xs.length; i++) {
    const s0 = xs[i], s1 = xs[i + 1], m = (s0 + s1) / 2; if (s1 - s0 < 0.02) continue;
    const open = holes.some(q => q.a < m && q.b > m), n = open ? 1 : Math.max(1, Math.round((s1 - s0) / BRK76.panel));
    for (let k = 0; k < n; k++) spans.push([s0 + (s1 - s0) * k / n, s0 + (s1 - s0) * (k + 1) / n]);
  }
  const M = new THREE.Matrix4().makeRotationY(th0).setPosition(x0, y0, z0), c = Math.cos(o.a), s = Math.sin(o.a), out = [];
  for (const [s0, s1] of spans) {
    const m = (s0 + s1) / 2, H0 = holes.filter(q => q.a < m && q.b > m).sort((a, b) => a.y0 - b.y0), shapes = [], cols = [];
    let yy = 0;
    const rect = (b, t) => { if (t - b < 0.02) return; const S = new THREE.Shape(); S.moveTo(s0, b); S.lineTo(s1, b); S.lineTo(s1, t); S.lineTo(s0, t); S.lineTo(s0, b); shapes.push(S); cols.push([b, t]); };
    for (let i = 0; i < H0.length; i++) {
      const q = H0[i]; rect(yy, Math.max(yy, q.y0));
      if (q.arch) {   /* (the stone over an arch keeps its round underside) */
        const Y1 = i + 1 < H0.length ? Math.max(q.top + q.w / 2, H0[i + 1].y0) : h, S = new THREE.Shape();
        S.moveTo(q.a, Y1); S.lineTo(q.a, q.top); S.absarc(q.at, q.top, q.w / 2, Math.PI, 0, true); S.lineTo(q.b, Y1); S.lineTo(q.a, Y1);
        shapes.push(S); cols.push([q.top + q.w * 0.3, Y1]); yy = Y1;
      } else yy = Math.max(yy, q.top);
    }
    rect(yy, h);
    if (!shapes.length) continue;
    const tri = [];
    for (const S of shapes) {
      const g0 = new THREE.ExtrudeGeometry(S, { depth: th, bevelEnabled: false, curveSegments: opt.seg || 5 }); g0.translate(0, 0, -th / 2); g0.applyMatrix4(M);
      const g = g0.index ? g0.toNonIndexed() : g0, P = g.attributes.position.array;
      for (let i = 0; i + 8 < P.length; i += 9) {
        const ax = P[i], ay = P[i + 1], az = P[i + 2], bx = P[i + 3], by = P[i + 4], bz = P[i + 5], qx = P[i + 6], qy = P[i + 7], qz = P[i + 8];
        const vx1 = bx - ax, vy1 = by - ay, vz1 = bz - az, wx = qx - ax, wy = qy - ay, wz = qz - az, nx = vy1 * wz - vz1 * wy, ny = vz1 * wx - vx1 * wz, nz = vx1 * wy - vy1 * wx;
        if (nx * nx + ny * ny + nz * nz < 1e-10) continue;
        tri.push(o.x + ax * c + az * s, o.y + ay, o.z - ax * s + az * c, o.x + bx * c + bz * s, o.y + by, o.z - bx * s + bz * c, o.x + qx * c + qz * s, o.y + qy, o.z - qx * s + qz * c);
      }
      if (g !== g0) g.dispose(); g0.dispose();
    }
    const T = new Float32Array(tri), wp = wp15(o, x0 + ux * m, z0 + uz * m); let P = null;
    const build = (b, cm) => { const k = cm ? scl(cc, cm) : cc; for (let i = 0; i < T.length; i += 9) b.triW(T[i], T[i + 1], T[i + 2], T[i + 3], T[i + 4], T[i + 5], T[i + 6], T[i + 7], T[i + 8], k, 0, 0, 0, 0); if (P && P.xk76) emit76(P, b, cm); };   /* (and what goes with it: its timbers, shutters, the door — own76) */
    const n0 = U.b.n; build(U.b, 0); GEO72.tris += T.length / 9;
    P = { x: wp[0], z: wp[1], y0: o.y + y0, y1: o.y + y0 + h, w: s1 - s0, h, d: th, a: o.a + th0, col: cc, mat: B.mat, hp: B.hp, maxHp: B.hp, U, start: n0, count: U.b.n - n0, alive: true, kids: [], build, kind: 'panel', onBreak: rubble76, cs76: [], T, s0, s1 };
    if (!opt.nocol) for (const [b, t] of cols) { const C = col72(o, x0 + ux * m, z0 + uz * m, (s1 - s0) / 2 + 0.02, th / 2, th0, y0 + b, y0 + t, Object.assign({ dyn: true, piece: P }, opt.colx || {})); C.bld = U; P.cs76.push(C); }
    PIECES15.push(P); out.push(P);
  }
  return out;
}
/* a piece's triangles: in its chunk, or (in a building) in its building's mesh — in one stretch, or several (rng: start, count, ...) */
function pieceUp76(P, arr) {
  if (!P.U) { upload15(P.ci, P.start, arr); return; } if (!P.U.mesh) return; _bb15(gl.ARRAY_BUFFER, P.U.mesh.buf);
  const R = P.rng; if (!R) { gl.bufferSubData(gl.ARRAY_BUFFER, P.start * 4, arr); return; }
  for (let i = 0, o = 0; i < R.length; o += R[i + 1], i += 2) gl.bufferSubData(gl.ARRAY_BUFFER, R[i] * 4, arr.subarray(o, o + R[i + 1]));
}
/* vertices kept from the build, put back (cm: darker) */
function putV76(bb, V, cm) { const n = bb.n; bb.grow(V.length); bb.f.set(V, n); if (cm) for (let i = n + 6; i < n + V.length; i += 11) { bb.f[i] *= cm; bb.f[i + 1] *= cm; bb.f[i + 2] *= cm; } bb.n += V.length; }
/* while a building is built: what lies on a panel goes with it (Q: a wall's panels, s: along the wall; bm: a timber's 13 numbers, to make it again — else its vertices are kept) */
function own76(Q, s, start, count, bm) { let P = Q[0], bd = 1e9; for (const q of Q) { const d = s < q.s0 ? q.s0 - s : s > q.s1 ? s - q.s1 : 0; if (d < bd) { bd = d; P = q; } } xs76(P, start, count, bm); }
function xs76(P, start, count, bm) { if (!(count > 0)) return; if (!P.xs76) { P.xs76 = []; P.xb76 = []; (P.U.own76 || (P.U.own76 = [])).push(P); } P.xs76.push(start, count); P.xb76.push(bm || 0); }
/* the building made: each panel keeps what goes with it — its timbers as numbers to make them again (13 floats each: their vertices were 30 MB on an island), anything else (the door) as vertices (before its builder is let go: 0060) */
function fin76(U) {
  if (!U.own76 || !U.b) return; const f = U.b.f;
  for (const P of U.own76) {
    const X = P.xs76, Bm = P.xb76, k = new Uint8Array(Bm.length); let nb = 0, nv = 0;
    for (let i = 0; i < Bm.length; i++) { if (Bm[i]) { k[i] = 1; nb++; } else nv += X[2 * i + 1]; }
    const bm = new Float32Array(nb * 13), V = nv ? new Float32Array(nv) : null; let ib = 0, iv = 0, n = 0;
    for (let i = 0; i < Bm.length; i++) { n += X[2 * i + 1]; if (k[i]) { bm.set(Bm[i], ib); ib += 13; } else { V.set(f.subarray(X[2 * i], X[2 * i] + X[2 * i + 1]), iv); iv += X[2 * i + 1]; } }
    P.xk76 = k; P.bm76 = bm; P.xv76 = V; P.rng = [P.start, P.count].concat(X); P.count += n; P.xs76 = P.xb76 = null;
  }
  U.own76 = null;
}
/* a panel's timbers and door, made again after its own triangles (in the order of its stretches: P.rng) */
function emit76(P, b, cm) {
  const k = P.xk76, bm = P.bm76, V = P.xv76, R = P.rng, o = P.U.o; let ib = 0, iv = 0;
  for (let i = 0; i < k.length; i++) {
    if (k[i]) { const c = [bm[ib + 10], bm[ib + 11], bm[ib + 12]]; beam74(o, bm[ib], bm[ib + 1], bm[ib + 2], bm[ib + 3], bm[ib + 4], bm[ib + 5], bm[ib + 6], bm[ib + 7], bm[ib + 8], bm[ib + 9], cm ? scl(c, cm) : c, b); ib += 13; }
    else { const n = R[2 * i + 3]; putV76(b, V.subarray(iv, iv + n), cm); iv += n; }
  }
}
function pieceZero76(P) { if (ZERO15F.length < P.count) ZERO15F = new Float32Array(P.count * 2); pieceUp76(P, ZERO15F.subarray(0, P.count)); }
/* the rubble a broken panel leaves at its foot, both sides (it stays until the next match) */
function rubble76(P) {
  if (P.U && P.U.s854 && P.U.s854.f76) P.U.s854.f76.dirty = true;   /* (v2.18: a house with too few walls left loses its roof: tickHouses76) */
  const c = Math.cos(P.a), s = Math.sin(P.a), n = Math.round(clamp(P.w * (P.mat === 'stone' ? 4 : 3), 4, 12)), dark = scl(P.col, 0.8);
  for (let i = 0; i < n; i++) {
    const lx = rnd(-0.5, 0.5) * P.w, lz = rnd(-1, 1) * (0.25 + 0.6 * Math.random()), x = P.x + lx * c + lz * s, z = P.z - lx * s + lz * c, sz = P.mat === 'stone' ? rnd(0.22, 0.45) : rnd(0.14, 0.3);
    const y = groundAt(x, z, P.y0 + 0.6);
    if (y < P.y0 - 1.5) continue;   /* (an upper floor's panel: its rubble lands on the floor below, not in mid-air) */
    RUB76.push({ x, y: y + sz * 0.25, z, s: sz, yaw: rnd(0, TAU), pitch: rnd(-0.6, 0.6), col: scl(Math.random() < 0.5 ? P.col : dark, rnd(0.85, 1.05)), sy: rnd(0.45, 0.8), at: P.fallAt || 0 });   /* (at: once a falling wall lands) */
  }
  while (RUB76.length > RUBMAX76) RUB76.shift();
  if (P.y0 - terrainH(P.x, P.z) < 0.8) scar48(P.x, P.z, Math.max(1.2, P.w * 0.6), 'crack', 900);   /* (cracked ground at a ground-floor breach, for the rest of the match) */
}
SOLID15.push(function (far) {
  const F = Math.min(far, 150);
  for (const r of RUB76) { const dx = r.x - cam.x, dz = r.z - cam.z; if (dx * dx + dz * dz > F * F || r.at > G.time) continue; instYaw15(P76ROCK(r), r.x, r.y, r.z, r.s, r.yaw, r.pitch, 0, r.col, 0, 1.2, r.sy, 1); }
});
const P76ROCK = (r) => r.s > 0.3 ? 'rock' : 'brick';

/* ---------- v2.18: houses burn, and fall in stages ----------
   A house's ceiling and roof are one piece (roof76): fire, blasts and lost walls bring it down, after a warning. Fire heats a
   house (heat76; thatch catches soonest). Burning, its flames grow, its walls and roof burn through, it spreads to trees and
   houses close by and burns who stands in it. Water douses it, Earth smothers it, Wind blows it out (sparks may fly), and a
   Fire mage at its door draws the flames in. The world task: two houses burn from the start of a match; put one out with its
   roof still on and a strongbox waits at its door, once. A house you set alight yourself pays nothing. */
MAT15.thatch = { fire: 1.2, earth: 1.2, water: 0.4 }; MAT15.tile = { fire: 0.35, earth: 1.4, wind: 0.8 }; MAT15.slate = MAT15.tile;
const FIRE76 = { ign: { thatch: 22, tile: 70, slate: 70 }, hp: { thatch: 110, tile: 190, slate: 210 }, floor: 240, furn: 30, roof: 3.5, wall: [1.2, 3.4], out: { water: 45, earth: 60, wind: 55 }, warn: 1.6, task: 200, tasks: 2,
  spread: { tree: 0.05, house: 1.2, ember: 0.15, treeHeat: 1 } };   /* (spread, each half second: a tree beside a burning house catches, a house beside it heats, a gust's sparks, a burning tree heats a house — slow, as Rodzell picked) */
const HOUSES76 = [], BURNH76 = [], WARN76 = [], HT76 = { t: 0 };   /* (HT76: the half-second clock of trees heating houses) */
function fire0_76() { return { heat: 0, st: 0, fl: 0, t: 0, by: null, task: false, tk: 0, out: 0, ch: 0, who: null, dirty: false, dying: false }; }   /* (st: 0 standing, 1 burning, 2 put out, 3 burnt out) */
/* the ceiling and the roof (the house's last two parts so far) as one piece; their colliders go with it */
function roof76(H, RF, p0, c0) {
  const S = H.S, U = H.U, P = S.parts, a = P[P.length - 2], b = P[P.length - 1]; if (!a || a.id !== 'Ceiling_A' || !b) return;
  const j = P[P.length - 3], start = j && j.id === 'Joists_A' && j.start + j.count === a.start ? j.start : a.start;   /* (v2.19: and the joists under the ceiling — they hung in the air) */
  const V = U.b.f.slice(start, b.start + b.count), mat = H.roofT, c = wp15(H.o, 0, H.J / 2);
  const R = { x: c[0], z: c[1], y0: H.o.y + H.hTot, y1: H.o.y + RF.top, w: 2 * H.X + H.t + 0.9, h: H.hTot, d: 2 * H.Z + H.J + H.t + 0.8, a: H.o.a, col: matCol854(H.M.roof), mat, hp: FIRE76.hp[mat], maxHp: FIRE76.hp[mat],
    U, start, count: V.length, alive: true, kids: [], kind: 'roof', cs76: WORLD.cols.slice(c0), S, onBreak: roofDown76,
    build: (bb, cm) => putV76(bb, V, cm) };
  for (const q of R.cs76) { q.piece = R; q.dyn = true; q.cells = colCells(q); }   /* (built solid; now it can be taken out) */
  PIECES15.push(R); S.roof76 = R; S.f76 = fire0_76(); S.panels76 = PIECES15.slice(p0).filter(q => q.U === U && q.kind === 'panel'); HOUSES76.push(S);
}
/* the door goes with the wall it stands in (it stood on after its wall had gone, and blocked the way) */
function door76(H, p0) {
  const S = H.S, U = H.U, D = S.parts[S.parts.length - 1]; if (!D || D.id !== 'Door_Oak_A') return;
  const cs = WORLD.cols.slice(D.c0, D.c1).filter(q => !q.dyn), q0 = cs[0]; if (!q0) return;
  let P = null, bd = 1e9; for (let i = p0; i < PIECES15.length; i++) { const Q = PIECES15[i]; if (Q.U !== U || Q.kind !== 'panel' || Q.y0 - H.o.y > 1) continue; const d = hyp(Q.x - q0.x, Q.z - q0.z); if (d < bd) { bd = d; P = Q; } }
  if (!P) return; xs76(P, D.start, D.count);
  for (const q of cs) { q.piece = P; q.dyn = true; q.cells = colCells(q); P.cs76.push(q); }
}
/* a table or a bed (n0, c0: where it began in the mesh and the colliders): it breaks too, as everything in a house does */
function furn76(H, n0, c0) {
  const U = H.U, cs = WORLD.cols.slice(c0).filter(q => !q.dyn), q0 = cs[0]; if (!q0 || !(U.b.n > n0)) return;
  const V = U.b.f.slice(n0, U.b.n), P = { x: q0.x, z: q0.z, y0: H.o.y, y1: q0.top, w: q0.hw * 2, h: q0.top - H.o.y, d: q0.hd * 2, a: H.o.a, col: WOOD72, mat: 'wood', hp: FIRE76.furn, maxHp: FIRE76.furn,
    U, start: n0, count: V.length, alive: true, kids: [], kind: 'furn', cs76: cs, build: (bb, cm) => putV76(bb, V, cm) };
  for (const q of cs) { q.piece = P; q.dyn = true; q.cells = colCells(q); }
  PIECES15.push(P);
}
/* the upper floor of two storeys — the joists under it, its boards, the stair, what stands on it — one piece; it stands on the walls under it (stand76) */
function floor76(H) {
  const S = H.S, U = H.U, i = S.parts.findIndex(q => q.id === 'Storey_Jettied_A'), J = S.parts[i - 1], St = S.parts[i]; if (i < 1 || J.id !== 'Joists_A' || !S.roof76) return;
  const lo = J.start, hi = St.start + St.count, up = S.panels76.filter(P => P.y0 - H.o.y >= 1), cut = [], rng = [];
  for (const P of up) { cut.push([P.start, P.count]); const X = P.xs76 || []; for (let k = 0; k < X.length; k += 2) cut.push([X[k], X[k + 1]]); }   /* (its walls are their own pieces) */
  cut.sort((p, q) => p[0] - q[0]); let at = lo;
  for (const [s0, n] of cut) { if (s0 > at) rng.push(at, s0 - at); at = Math.max(at, s0 + n); } if (hi > at) rng.push(at, hi - at);
  let n = 0; for (let k = 1; k < rng.length; k += 2) n += rng[k]; const V = new Float32Array(n);
  for (let k = 0, o = 0; k < rng.length; o += rng[k + 1], k += 2) V.set(U.b.f.subarray(rng[k], rng[k] + rng[k + 1]), o);
  const c = wp15(H.o, 0, H.J / 2), F = { x: c[0], z: c[1], y0: H.o.y + H.H1 - 0.45, y1: H.o.y + H.H1, w: 2 * H.X + H.t, h: H.H1, d: 2 * H.Z + H.J + H.t, a: H.o.a, col: slot854('floor', WOOD72), mat: 'wood', hp: FIRE76.floor, maxHp: FIRE76.floor,
    U, start: rng[0], count: n, rng, alive: true, kids: up.concat([S.roof76]), kind: 'floor', cs76: WORLD.cols.slice(St.c0, St.c1).filter(q => !q.dyn), S, onBreak: floorDown76, build: (bb, cm) => putV76(bb, V, cm) };
  for (const q of F.cs76) { q.piece = F; q.dyn = true; q.cells = colCells(q); }   /* (built solid; now it can be taken out) */
  PIECES15.push(F); S.floor76 = F;
}
/* the upper floor is down: what lay on it drops, its walls go over a storey lower, the roof comes down with them (its kids) */
function floorDown76(F) {
  const S = F.S, c = Math.cos(F.a), s = Math.sin(F.a), drop = F.y1 - S.o.y;
  for (const P of F.kids) if (P.kind === 'panel') P.drop76 = drop;
  const on = (x, y, z) => { const dx = x - F.x, dz = z - F.z; return Math.abs(dx * c - dz * s) < F.w / 2 && Math.abs(dx * s + dz * c) < F.d / 2 && y > F.y0 && y < F.y1 + 2.5; };
  for (const L of G.loot) if (L.alive && !L.fall && on(L.x, L.y, L.z)) { L.fall = true; L.vx = L.vy = L.vz = 0; L.ox = undefined; }
  for (const C of G.chests16) if (C.alive && on(C.x, C.y, C.z)) C.y = groundAt(C.x, C.z, C.y - 0.4);
  if (see16(F.x, F.z, 140)) { sfx('quake', { x: F.x, y: F.y0, z: F.z }); dust89(F.x, S.o.y + 0.5, F.z, 16, 2.5); }
}
/* what holds what (Fortnite's rule: nothing hangs in the air) — the upper floor on half the walls under it, the roof on half the walls under it */
function stand76(S) {
  const F = S.floor76, R = S.roof76, half = L => L.length > 0 && L.filter(P => P.alive).length / L.length < 0.5, g = S.panels76.filter(P => P.y0 - S.o.y < 1);
  if (F && F.alive && half(g)) warn76(S, F);
  if (R.alive && (F ? !F.alive || half(S.panels76.filter(P => P.y0 - S.o.y >= 1)) : half(g))) warn76(S, R);
}
/* the house a hit piece heats or puts out: its walls and roof (v2.18's numbers were walls and roof — not a table or the floor inside) */
function houseOf76(P) { return (P.kind === 'panel' || P.kind === 'roof') && P.U && P.U.s854 && P.U.s854.f76 ? P.U.s854 : null; }
function houses76(x, z, R, f) { for (const S of HOUSES76) if (hyp(S.o.x - x, S.o.z - z) < R + S.br) f(S); }
/* a hit on a house (envHit15, projProps15, zoneFire15): fire heats it, or feeds it while it burns; water, earth and wind put it out */
function heat76(S, d, el, src, mm) {
  const F = S.f76; if (!F || !(d > 0) || (!S.roof76.alive && F.st !== 1)) return;
  if (el === 'fire') { if (F.st === 1) F.fl = Math.min(1, F.fl + d / 300); else if (F.st === 0) { F.heat += d * (mm || 1); if (F.heat >= FIRE76.ign[S.roof76.mat]) burn76(S, src); } return; }
  const k = FIRE76.out[el]; if (!k || F.st !== 1) return;
  F.fl -= d / k; F.heat = 0;
  if (el === 'wind' && Math.random() < FIRE76.spread.ember) ember76(S, src);   /* (a gust blows it out, and sparks fly) */
  if (F.fl <= 0) out76(S, src, el);
}
function burn76(S, by) {
  const F = S.f76; if (F.st === 1) return; F.st = 1; F.fl = Math.max(F.fl, 0.35); F.t = 0; F.by = by || null; F.heat = 0;
  if (!BURNH76.includes(S)) BURNH76.push(S);
  for (const P of S.panels76) P.br76 = rnd(FIRE76.wall[0], FIRE76.wall[1]);   /* (each wall burns through at its own pace) */
  if (see16(S.o.x, S.o.z, 120)) sfx('fireball', { x: S.o.x, y: S.o.y + 3, z: S.o.z });
}
/* put out: steam (or dust, smothered); a task house with its roof still on leaves its strongbox */
function out76(S, by, el) {
  const F = S.f76; F.st = 2; F.fl = 0; F.out = G.time; F.who = null; S.U.emit76 = null;
  if (see16(S.o.x, S.o.z, 140)) look83(() => { if (el === 'earth') dust89(S.o.x, S.roof76.y0, S.o.z, 14, 2); else steam89(S.o.x, S.o.z, 16); });
  if (F.task && S.roof76.alive) reward76(S, by);
  F.task = false;
}
function ember76(S, by) { let best = null, bd = S.br + 9; forCols(S.o.x, S.o.z, bd, c => { const T = c.tree; if (T && T.st === 0) { const d = hyp(T.x - S.o.x, T.z - S.o.z); if (d < bd) { bd = d; best = T; } } }); if (best) ignite15(best, by); }
/* the roof gives warning before it falls: it creaks, dust sifts from the eaves, the floor shakes under who is inside */
function warn76(S, R) {
  R = R || S.roof76; if (!R.alive || R.warn76) return; R.warn76 = G.time; WARN76.push(R);
  if (see16(R.x, R.z, 120)) { sfx('thud', { x: R.x, y: R.y0, z: R.z }); look83(() => { const c = Math.cos(R.a), s = Math.sin(R.a); for (let i = 0; i < 6; i++) { const lx = rnd(-0.5, 0.5) * R.w, lz = (i % 2 ? 0.5 : -0.5) * R.d; dust89(R.x + lx * c + lz * s, R.y0, R.z - lx * s + lz * c, 3, 0.8); } }); }
  const p = G.player; if (p && p.state === 'alive' && hyp(p.pos.x - R.x, p.pos.z - R.z) < S.br + 3) G.shake = Math.max(G.shake || 0, 0.3);
}
/* the roof is down: beams and tiles in a heap on the floor; burning, a gust of sparks, and who stood under it is hit */
function roofDown76(R) {
  const S = R.S, F = S.f76, c = Math.cos(R.a), s = Math.sin(R.a), burnt = F.st === 1, dark = scl(R.col, burnt ? 0.45 : 0.8);
  for (let i = 0; i < 14; i++) { const lx = rnd(-0.42, 0.42) * R.w, lz = rnd(-0.42, 0.42) * R.d, sz = rnd(0.25, 0.55); RUB76.push({ x: R.x + lx * c + lz * s, y: S.o.y + 0.15 + sz * 0.25, z: R.z - lx * s + lz * c, s: sz, yaw: rnd(0, TAU), pitch: rnd(-0.5, 0.5), col: scl(i % 3 ? dark : WOOD72D, rnd(0.6, 1)), sy: rnd(0.35, 0.6), at: (R.fallAt || G.time) + 0.1 }); }
  while (RUB76.length > RUBMAX76) RUB76.shift();
  if (burnt) {
    for (const q of G.mages) if (q.state === 'alive' && hyp(q.pos.x - R.x, q.pos.z - R.z) < Math.min(R.w, R.d) * 0.5 && q.pos.y < R.y0 && q.pos.y > S.o.y - 1) damage(q, 12, F.by && F.by !== q ? F.by : null, 'wildfire', q.pos.x, q.pos.y + 1.5, q.pos.z);
    F.fl = Math.min(1, F.fl + 0.25); if (see16(R.x, R.z, 140)) look83(() => burst(R.x, R.y0, R.z, [1, 0.55, 0.15], 30, 7, 1.4, 0.25, -2));
  }
  F.task = false;   /* (too late: the strongbox is lost under it) */
}
/* burning houses, a frame at a time; a warned roof falls; a house that has lost its walls loses its roof */
function tickHouses76(dt) {
  for (let i = BURNH76.length - 1; i >= 0; i--) {
    const S = BURNH76[i], F = S.f76, R = S.roof76, U = S.U;
    if (F.st !== 1) { U.emit76 = null; if (G.time - F.out > 20) BURNH76.splice(i, 1); continue; }   /* (put out or burnt out: its smoke thins away) */
    const slow = F.task && G.mt < FIRE76.task; if (!slow) F.t += dt;   /* (a task house burns slowly for the match's first minutes; its clock waits) */
    if (!F.dying) F.fl = Math.min(slow ? 0.8 : 1, F.fl + dt / 8);
    F.ch = Math.max(F.ch, Math.min(0.85, F.t / 30)); U.tint76 = [1 - 0.62 * F.ch, 1 - 0.65 * F.ch, 1 - 0.68 * F.ch];
    const fk = F.fl * (0.75 + 0.25 * Math.sin(G.time * 9 + S.o.x)); U.emit76 = [0.2 * fk, 0.06 * fk, 0.01 * fk];
    F.tk += dt; if (F.tk < 0.5) continue; F.tk -= 0.5;
    for (const q of G.mages) if (q.state === 'alive' && q !== F.by && !(F.by && ally(q, F.by)) && hyp(q.pos.x - S.o.x, q.pos.z - S.o.z) < S.br * 0.8 && Math.abs(q.pos.y - S.o.y - 1) < 4) damage(q, 3, F.by && F.by !== q ? F.by : null, 'wildfire', q.pos.x, q.pos.y + 1, q.pos.z);
    if (!slow) {
      if (R.alive && !R.warn76) { const d = FIRE76.roof * F.fl * (R.mat === 'thatch' ? 1.2 : 0.8) * 0.5; if (R.hp - d > R.maxHp * 0.25) hurtPiece15(R, d, F.by); else warn76(S); }
      for (const P of S.panels76) if (P.alive) hurtPiece15(P, (P.br76 || 2) * F.fl * 0.5, F.by);
      if (F.fl > 0.6) { forCols(S.o.x, S.o.z, S.br + 4, c => { const T = c.tree; if (T && T.st === 0 && Math.random() < FIRE76.spread.tree) ignite15(T, F.by); }); houses76(S.o.x, S.o.z, S.br + 3, Q => { if (Q !== S && Q.f76.st === 0) heat76(Q, FIRE76.spread.house * F.fl, 'fire', F.by); }); }   /* (it spreads) */
      const left = S.panels76.filter(P => P.alive).length / Math.max(1, S.panels76.length);
      F.dying = (!R.alive && left < 0.3) || F.t > 75;   /* (nothing left to burn: it dies down) */
      if (F.dying) { F.fl -= 0.06; if (F.fl <= 0.05) { F.st = 3; F.fl = 0; F.out = G.time; F.who = null; F.task = false; continue; } }
    }
    absorb76(S);
  }
  for (let i = WARN76.length - 1; i >= 0; i--) { const R = WARN76[i]; if (!R.alive) { WARN76.splice(i, 1); continue; } if (G.time - R.warn76 >= FIRE76.warn) { WARN76.splice(i, 1); breakPiece15(R, R.x, R.z); } }
  for (const S of HOUSES76) if (S.f76.dirty) { S.f76.dirty = false; stand76(S); }
  if ((HT76.t += dt) >= 0.5) { HT76.t -= 0.5; for (const T of BURN15) houses76(T.x, T.z, 5 * T.s, S => heat76(S, FIRE76.spread.treeHeat, 'fire', T.by)); }   /* (a burning tree heats the house beside it) */
}
/* a Fire mage at the door draws the flames into itself (3 s), and its mana fills */
function absorb76(S) {
  const F = S.f76, door = S.door76 || (S.door76 = (S.sockets || []).find(q => q.kind === 'door') || { wx: S.o.x, wz: S.o.z });
  let who = null; for (const m of G.mages) if (m.state === 'alive' && !m.isMon && m.load && SP[m.load.basic] && SP[m.load.basic].el === 'fire' && hyp(m.pos.x - door.wx, m.pos.z - door.wz) < 2.6) { who = m; break; }
  F.who = who; if (!who) return;
  F.fl -= 0.5 / 3; who.mana = Math.min(who.maxMana || who.mana, who.mana + 5);
  if (F.fl <= 0) out76(S, who, 'fire');
}
/* the world task: a house burning since the start, put out with its roof still on: a strongbox at its door, once */
function reward76(S, by) {
  const door = S.door76 || (S.sockets || []).find(q => q.kind === 'door') || { wx: S.o.x, wz: S.o.z }, a = S.o.a, x = door.wx + Math.sin(a) * 1.4, z = door.wz + Math.cos(a) * 1.4, y = groundAt(x, z, S.o.y + 2);
  G.chests16.push({ x, y, z, tier: 2, yaw: a, prog: 0, alive: true, openT: -1, kind: 'chest', task76: true });
  if (see16(x, z, 150)) { burst(x, y + 0.8, z, CHEST16[2].trim, 26, 5, 0.7, 0.25, -3, 'plain'); flash(x, y + 1.2, z, 8, CHEST16[2].trim, 1.4); sfx('discover', { x, y, z }); }
  if (by && by.isPlayer) banner('A house saved', 'Its strongbox waits at the door', [1, 0.8, 0.4]);
}
/* the match's world tasks (startMatch): two houses still burn from the night's raid; their smoke can be seen from the skyship */
function worldTasks76() {
  const pool = HOUSES76.filter(S => S.roof76.alive && S.o.y > 1), out = [];
  while (out.length < FIRE76.tasks && pool.length) { const S = pool.splice(Math.floor(Math.random() * pool.length), 1)[0]; if (out.every(Q => hyp(Q.o.x - S.o.x, Q.o.z - S.o.z) > 200)) out.push(S); }
  for (const S of out) {
    burn76(S, null); S.f76.task = true; S.f76.fl = 0.8; S.f76.t = 20;
    let P = null, bd = 160; for (const q of WORLD.pois) { const d = hyp(q.x - S.o.x, q.z - S.o.z); if (q.name && d < bd) { bd = d; P = q; } }
    }
  return out;
}
/* a new match: every house whole, cold and unmarked (restoreWorld15 rebuilds the roofs) */
function resetHouses76() { BURNH76.length = 0; WARN76.length = 0; for (const S of HOUSES76) { S.f76 = fire0_76(); S.U.tint76 = S.U.emit76 = null; S.roof76.warn76 = 0; if (S.floor76) S.floor76.warn76 = 0; for (const P of S.panels76) P.drop76 = 0; } }
/* the look: flames on the roof (or out of the shell once it is down), smoke; a task's smoke rises high, seen from far */
function houseFx76() {
  let n = 0;
  for (const S of BURNH76) {
    const F = S.f76, R = S.roof76, d = hyp(S.o.x - cam.x, S.o.z - cam.z), k = F.st === 1 ? F.fl : 0, sm = F.st === 1 ? 1 : 1 - clamp((G.time - F.out) / 20, 0, 1);
    if (d > (F.task ? 420 : 200)) continue;
    const top = R.alive ? R.y1 : S.o.y + 2, H = F.task ? 60 : 18, N = F.task ? 11 : 7, big = F.task ? 1.7 : 1;   /* (a task's column: taller, thicker, darker — a beacon from the skyship) */
    for (let j = 0; j < N; j++) { const h = (G.time * 0.1 + j / N + S.o.x * 0.01) % 1, lit = k * Math.max(0, 1 - h * 4), g = (F.task ? 0.15 : 0.2) * (1 - 0.15 * h); sprite(S.o.x + Math.sin(h * 4 + j) * 1.5 + h * 8, top + h * H, S.o.z + Math.cos(h * 3 + j) * 1.5 + h * 4, (2 + h * 8) * big * (0.6 + 0.4 * sm), g + 0.5 * lit, g + 0.18 * lit, g, (F.task ? 0.55 : 0.42) * Math.pow(1 - h, 0.7) * sm, true, sh18(7, j * 0.31 + S.o.x * 0.001)); }   /* (its foot lit by the flames) */
    if (k <= 0 || d > 160 || n++ > 4) continue;
    const c = Math.cos(R.a), s = Math.sin(R.a), pts = R.alive ? 5 : 4;
    for (let p = 0; p < pts; p++) {
      const u = (p + 0.5) / pts - 0.5, lx = u * R.w * 0.8, lz = (p % 2 ? 0.18 : -0.18) * R.d, x = R.x + lx * c + lz * s, z = R.z - lx * s + lz * c;
      const y = R.alive ? R.y0 + (R.y1 - R.y0) * (0.55 + 0.3 * (p % 2)) : S.o.y + 0.4, sz = (R.alive ? 1.6 : 2.4) * k;
      for (let j = 0; j < 4; j++) { const hh = (G.time * 1.5 + j * 0.25 + p * 0.37) % 1, a2 = G.time * 2 + j * 1.7 + p; sprite(x + Math.cos(a2) * 0.6, y + hh * 2.6 * sz, z + Math.sin(a2) * 0.6, (1.6 - hh) * sz, 1, 0.8 - 0.55 * hh, 0.38 - 0.34 * hh, 0.9 * (1 - 0.5 * hh * hh), true, sh18(6, j * 0.21 + p * 0.37)); }   /* (tongues: white-hot low, red as they rise) */
      sprite(x, y + 0.8 * sz, z, 2.4 * sz, 1, 0.5, 0.12, 0.3 * k);
    }
    if (F.who) for (let j = 0; j < 6; j++) { const t = (G.time * 1.6 + j / 6) % 1, q = F.who.pos; sprite(lerp(S.o.x, q.x, t), lerp(R.y0, q.y + 1.2, t) + Math.sin(t * Math.PI) * 1.5, lerp(S.o.z, q.z, t), 0.9 * (1 - t * 0.5), 1, 0.6, 0.2, 0.8, true, sh18(6, j * 0.17)); }   /* (drawn into the Fire mage) */
  }
}
function houseLights76(add) { let n = 0; for (const S of BURNH76) { if (S.f76.st !== 1 || n++ > 3) continue; add(S.o.x, S.o.y + 3, S.o.z, 14, [1, 0.5, 0.15], 1.3 * S.f76.fl); } }
//# sourceURL=game/5-world/1040_v76_2_breaches-spells-knock-holes-in.js
