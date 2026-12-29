/* ===== 0640_v48_the-world-keeps-its-scars.js · 5 World ===== */ 'use strict';
/* ===== the world keeps its scars, Stone Wall can be broken, bots go into caves, road lamps ===== */

/* ---------- scars on the ground ---------- */
const SCAR48 = [], FLOE48 = [];
const SCOL48 = { burn: [0.035, 0.025, 0.02, 0.66], frost: [0.82, 0.9, 1.0, 0.5], crack: [0.1, 0.075, 0.06, 0.55], bloom: [0.36, 0.62, 0.24, 0.42], pit: [0.09, 0.06, 0.04, 0.85], soil: [0.32, 0.22, 0.13, 0.4], mana: [0.34, 0.2, 0.6, 0.55], wet: [0.08, 0.1, 0.14, 0.4], rot: [0.09, 0.03, 0.11, 0.55], sun: [0.98, 0.84, 0.45, 0.4], swept: [0.8, 0.76, 0.62, 0.34], shock: [0.07, 0.09, 0.17, 0.6] };   /* (bloom: where the fairies were; v2.5: each element's mark, Earth's pit and fresh soil) */
let scarBuf48 = null, scarN48 = 0, scarDirty48 = false, scarT48 = 0;
function scar48(x, z, R, k, life) {
  if (!(R > 0.5) || k === 'mana') return; R = Math.min(R, 14);
  if (terrainH(x, z) < -0.3) return;
  for (const s of SCAR48) if (s.k === k && hyp(s.x - x, s.z - z) < Math.min(s.R, R) * 0.55) { if (s.t > 0.3) s.t = 0.3; s.R = Math.min(14, Math.max(s.R, R)); s.life = Math.max(s.life, life); scarDirty48 = true; return; }
  if (SCAR48.length >= 160) { let wi = 0, wv = 1e9; for (let i = 0; i < SCAR48.length; i++) { const v = SCAR48[i].life - SCAR48[i].t; if (v < wv) { wv = v; wi = i; } } SCAR48.splice(wi, 1); }
  SCAR48.push({ x, z, R, k, t: 0, life, seed: FXR18() }); scarDirty48 = true;   /* (a scar's look rolls the look dice) */
}
function floe48(x, z, R) {
  R = clamp(R, 2.5, 5.5);
  for (const f of FLOE48) if (hyp(f.x - x, f.z - z) < f.R) { f.t = Math.min(f.t, 1); return; }
  if (FLOE48.length >= 12) { const o = FLOE48.shift(); removeCol(o.col); }
  const f = { x, z, R, t: 0, life: 16, a: Math.random() * TAU };
  f.col = addCol({ t: 1, x, z, hw: R * 0.8, hd: R * 0.8, cs: Math.cos(f.a), sn: Math.sin(f.a), top: 0.12, bot: -1.4, dyn: true, walk: true, ice48: true });
  FLOE48.push(f);
  if (hyp(x - cam.x, z - cam.z) < 120) { burst(x, 0.3, z, [0.8, 0.93, 1], 14, 4, 0.6, 0.3); sfx('frost', { x, y: 0, z }); }
}
function onGround48(x, y, z) { return y - groundAt(x, z, y + 1) < 3; }
/* each element's mark where it meets the ground: [scar, a small hit's size, seconds] (a blast's: its own size, twice as long; Earth tears pits);
   the first few seconds of it are a ground state (GND28: 1990) */
const MARK48 = { fire: ['burn', 0.8, 20], frost: ['frost', 0.9, 12.5], storm: ['shock', 0.6, 12], nature: ['bloom', 0.8, 16], water: ['wet', 1, 10], shadow: ['rot', 0.8, 14], light: ['sun', 0.7, 10], wind: ['swept', 0.9, 8] };
/* a big blast marks the ground under it in its element and shakes the trees and grass round it (a step of areaHit): Earth tears a pit,
   frost on water makes a floe */
function areaScar48(x, y, z, R, key, burn, by) {
  if (R < 1.8 || !onIsle89() || !onGround48(x, y, z)) return;
  const el = keyEl15(key, burn), M = MARK48[el];
  if (see16(x, z, 70) && WFX89.gust.filter(g => g.blast).length < 2) gust89({ x, z }, R * 3, Math.min(1.6, R / 3) * (el === 'wind' ? 1.6 : 1), 0.12, 0.08, 0.8).blast = true;
  gnd28(x, groundAt(x, z, y + 1), z, R * 0.6, el === 'earth' ? 'crack' : M && M[0], by);   /* (1990) */
  if (el === 'frost' && terrainH(x, z) < -0.35) { if (G.state === 'play' || G.state === 'prev') floe48(x, z, R); }   /* (a floe you can stand on: only while you play, as before) */
  else if (el === 'earth') { chip48(x, z, Math.min(2.2, R * 0.35)); if (R >= 3) scar48(x, z, R * 0.7, 'crack', 40); }
  else if (M && (el === 'fire' || el === 'frost' || see16(x, z, 160))) scar48(x, z, R * 0.75, M[0], M[2] * 2);
}
/* where a bolt meets the ground it leaves its element's mark (projWorld); Earth's tears a pit */
function mark48(p, x, y, z) {
  if (p.defl || !onIsle89()) return;
  const g = groundAt(x, z, y + 1); if (y - g > 0.9) return;   /* (the ground, not a wall) */
  const el = p.el || keyEl15(p.key, p.burn), M = MARK48[el], s = p.big ? 1.5 : p.small ? 0.7 : 1;
  gnd28(x, g, z, (M ? M[1] : 0.7) * s, el === 'earth' ? 'crack' : M && M[0], p.owner);   /* (what it leaves for a few seconds: 1990) */
  if (!see16(x, z, 90) || g - terrainH(x, z) > 0.3) return;   /* (its mark: on the island's own ground, near enough to see) */
  if (el === 'earth') chip48(x, z, 0.6 * s); else if (M) scar48(x, z, M[1] * s, M[0], M[2]);
}
/* torn-up earth: a dark pit, fresh soil round it, a rim of clods that sink away at the end (quiet: no grit thrown out) */
const CHIP48 = [], SOIL48 = [0.34, 0.24, 0.15], GATH48 = new WeakMap();
function chip48(x, z, R, quiet) {
  const h = terrainH(x, z); if (!onIsle89() || !see16(x, z, 110) || h < -0.3 || groundAt(x, z, h + 2) - h > 0.3) return;   /* (bare ground only: not a floor, a rock or the sea) */
  R = Math.max(0.55, R); const y = h, sd = FXR18(), life = 20 + 8 * Math.min(1, R / 2), c = mixc(gcol89(x, y, z), SOIL48, 0.65), n = R > 1.2 ? 9 : 6, P = [];
  scar48(x, z, R * 1.7, 'soil', life); scar48(x, z, R, 'pit', life);
  const old = CHIP48.find(C => hyp(C.x - x, C.z - z) < R * 0.8);
  if (old) { old.t = Math.min(old.t, 0.2); old.life = Math.max(old.life, life); }   /* (the same pit, dug again: it stays) */
  else {
    for (let i = 0; i < n; i++) { const a = (sd + i / n) * TAU + 0.3 * Math.sin(i * 2.7), r = R * (0.85 + 0.3 * ((i * 0.618 + sd) % 1)), px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; P.push(px, groundAt(px, pz, y + 1), pz, R * (0.2 + 0.14 * ((i * 0.37 + sd) % 1)), a); }
    if (CHIP48.length >= 40) CHIP48.shift();
    CHIP48.push({ x, z, t: 0, life, c, P });
  }
  if (!quiet) { chunks18(x, y + 0.15, z, R, n, 'rock', c, mixc(c, [0, 0, 0], 0.35), 0, 0.22); dust89(x, y, z, 6, Math.max(0.6, R)); }
}
/* an Earth cast tears its stone out of the ground before you: a pit (one a second at most), the grit flying up into your hand (pulse949) */
function gather48(m, big) {
  if (!m.pos || !onIsle89() || !see16(m.pos.x, m.pos.z, 80) || m.pos.y - groundAt(m.pos.x, m.pos.z, m.pos.y + 1) > 0.5) return;
  const fx = Math.sin(m.yaw), fz = Math.cos(m.yaw), x = m.pos.x + fx * 1.2 + fz * 0.4, z = m.pos.z + fz * 1.2 - fx * 0.4;
  let g = GATH48.get(m); if (!g || G.time - g.t > 1 || hyp(g.x - x, g.z - z) > 1.2) { GATH48.set(m, g = { t: G.time, x, z }); chip48(x, z, big > 1 ? 0.95 : 0.7, true); }
  const h = m.tip && m.tip.y ? m.tip : { x: m.pos.x, y: m.pos.y + 1.3, z: m.pos.z }, y = groundAt(g.x, g.z, m.pos.y + 1), x0 = g.x, z0 = g.z, hx = h.x, hy = h.y, hz = h.z, s = big > 1 ? 0.2 : 0.13, c = mixc(gcol89(x0, y, z0), SOIL48, 0.65);
  fx15(0.16, (e, k) => instYaw15('rock', x0 + (hx - x0) * k, y + (hy - y) * k + Math.sin(k * Math.PI) * 0.35, z0 + (hz - z0) * k, s * (1 - 0.5 * k), k * 6, k * 4, 0, c, 0), { x: x0, z: z0 });   /* (a clod lifts out into your hand) */
  for (let i = 0; i < (big > 1 ? 10 : 6); i++) { const ox = fr18(-0.3, 0.3), oz = fr18(-0.3, 0.3), T = fr18(0.12, 0.2); vp18(g.x + ox, y + 0.05, g.z + oz, (h.x - g.x - ox) / T, (h.y - y) / T + 4.5 * T, (h.z - g.z - oz) / T, T, fr18(0.05, 0.09), 0.04, C18.rock, C18.rockEnd, 1, 9, 0, 13, true); }
}
/* v2.6: dug earth is cover. Stand still and cast Earth: the earth you tear up is thrown up before you as a bank. It stops other mages'
   bolts (yours pass), rises with each cast, wears down as it is hit and bursts when it breaks, or sinks away after a while */
const BERM48 = [], BK48 = { at: 2.1, w: 2.6, d: 1.1, h: [1, 1.5], add: 0.25, hp: [30, 90], addHp: 15, life: 14, every: 0.35 };
MAT15.earth = { water: 1.4, wind: 1.3, earth: 0.5 };   /* (water and wind wash a bank away; Earth's own blows pack it) */
function berm48(m) {
  if (!onIsle89()) return;   /* (a match or the spell preview) */
  const K = BK48, s = Math.sin(m.yaw), c = Math.cos(m.yaw), x = m.pos.x + s * K.at, z = m.pos.z + c * K.at;
  const B = BERM48.find(b => b.by === m && b.alive && hyp(b.x - x, b.z - z) < 1.6);
  if (B) {   /* (dug again: it rises, up to its height) */
    if (G.time - B.tg < K.every) return; B.tg = G.time; B.end = G.time + K.life;
    B.maxHp = Math.min(K.hp[1], B.maxHp + K.addHp); B.hp = Math.min(B.maxHp, B.hp + K.addHp); B.H = Math.min(K.h[1], B.H + K.add); wear48(B);
    if (see16(x, z, 90)) look83(() => chunks18(B.x, B.y + B.h, B.z, 0.8, 4, 'rock', B.col, scl(B.col, 0.7), 0, 0.2));
    return;
  }
  if (hyp(m.vel.x, m.vel.z) > 2.5 || m.pos.y - groundAt(m.pos.x, m.pos.z, m.pos.y + 1) > 0.5) return;   /* (only standing on the ground) */
  const y = terrainH(x, z), ok = e => { const px = x + c * e, pz = z - s * e, h = terrainH(px, pz); return h > -0.3 && Math.abs(h - y) < 0.9 && groundAt(px, pz, h + 2) - h < 0.3 && !pointBlocked(px, h + 0.8, pz); };
  if (!ok(0) || !ok(-K.w / 2) || !ok(K.w / 2) || G.mages.some(q => q.state === 'alive' && Math.abs((q.pos.x - x) * c - (q.pos.z - z) * s) < K.w / 2 + 0.6 && Math.abs((q.pos.x - x) * s + (q.pos.z - z) * c) < K.d / 2 + 0.6)) return;   /* (bare ground: not the sea, a floor, a wall or a mage) */
  const mine = BERM48.filter(b => b.by === m && b.alive); if (mine.length > 1) gone48(mine[0]);   /* (two each at most) */
  const b = { berm: true, by: m, x, z, y, a: m.yaw, H: K.h[0], hp: K.hp[0], maxHp: K.hp[0], alive: true, kids: [], mat: 'earth', kind: 'berm', w: K.w, d: K.d, y0: y - 0.3, tg: G.time, tv: G.time, v0: 0, h: 0, end: G.time + K.life, col: mixc(gcol89(x, y, z), [0.3, 0.2, 0.12], 0.85) };
  b.c = addCol({ t: 1, x, z, hw: K.w * 0.38, hd: K.d * 0.4, cs: c, sn: s, top: y, bot: y - 0.6, dyn: true, piece: b, own48: m });
  BERM48.push(b); wear48(b);
  if (see16(x, z, 110)) { look83(() => { dust89(x, y, z, 8, 1.2); chunks18(x, y + 0.3, z, 1, 6, 'rock', b.col, scl(b.col, 0.7), 0, 0.22); }); sfx('thud', { x, y, z }); }
}
function wear48(B) { B.v0 = vis48(B); B.tv = G.time; B.h = B.H * (0.75 + 0.25 * B.hp / B.maxHp); B.y1 = B.c.top = B.y + B.h; }   /* (its height: what was dug, worn down a little by what hit it) */
function vis48(B) { return B.v0 + (B.h - B.v0) * Math.min(1, (G.time - B.tv) / 0.25); }   /* (as drawn: it eases to its height) */
function gone48(B, hx, hz) {   /* (broken: it bursts; else it sinks away) */
  B.alive = false; removeCol(B.c); B.gone = G.time; B.burst = hx !== undefined;
  if (B.burst && see16(B.x, B.z, 120)) look83(() => { for (let i = 0; i < 12; i++) { const lx = rnd(-0.45, 0.45) * B.w, x = B.x + lx * Math.cos(B.a), z = B.z - lx * Math.sin(B.a), l = hyp(x - hx, z - hz) || 1; bit15(x, B.y + rnd(0.2, 0.9) * B.h, z, (x - hx) / l * rnd(2, 5), rnd(1.5, 4), (z - hz) / l * rnd(2, 5), rnd(0.12, 0.25), scl(B.col, rnd(0.8, 1.1)), rnd(5, 8)); } dust89(B.x, B.y + 0.3, B.z, 10, 1.4); });
}
SOLID15.push(far => {   /* the banks: a ridge of fresh earth (three heaps), clods on it */
  for (const B of BERM48) {
    if (hyp(B.x - cam.x, B.z - cam.z) > Math.min(far, 120)) continue;
    const g = B.alive ? 1 : 1 - clamp((G.time - B.gone) / (B.burst ? 0.3 : 1.2), 0, 1), h = vis48(B) * g, ca = Math.cos(B.a), sa = Math.sin(B.a); if (h < 0.02) continue;
    for (let j = -1; j <= 1; j++) instYaw15('heap', B.x + j * 0.3 * B.w * ca, B.y - 0.05, B.z - j * 0.3 * B.w * sa, 1, B.a, 0, 0, B.col, 0, B.w * 0.34, h * (j ? 0.8 : 1), B.d * 0.6);
    if (!B.cl) { B.cl = []; for (let i = 0; i < 7; i++) { const lx = rnd(-0.42, 0.42), lz = rnd(-0.3, 0.3); B.cl.push(lx * B.w, lz * B.d, 0.92 * Math.sqrt(Math.max(0, 1 - 4 * lx * lx - 3.3 * lz * lz)), rnd(0.12, 0.22), rnd(0, TAU), scl(B.col, rnd(0.8, 1.1))); } }
    const q = B.cl; for (let i = 0; i < q.length; i += 6) instYaw15('rock', B.x + q[i] * ca + q[i + 1] * sa, B.y + h * q[i + 2], B.z - q[i] * sa + q[i + 1] * ca, q[i + 3] * g, q[i + 4], 0.3, 0, q[i + 5], 0, 1.3, 0.6, 1);
  }
});
/* chips knocked off what a bolt strikes: stone or wood, in its colour; Earth's knock off the most (projProps15) */
function chipFx48(x, y, z, wood, col, el) {
  if (!see16(x, z, 90)) return; const c = col || [0.66, 0.63, 0.58];
  chunks18(x, y, z, 0.55, el === 'earth' ? 7 : 3, wood ? 'brick' : 'rock', c, mixc(c, [0, 0, 0], 0.3), 0, 0.2); dust89(x, y - 0.2, z, 3, 0.5);
}
/* leaves shaken off a green tree a spell hit (n of them), fluttering down from its crown */
function leaves48(T, n) {
  if (!T || T.st !== 0 || !see16(T.x, T.z, 70)) return;
  for (let i = 0; i < n; i++) { const a = fr18(0, TAU), r = fr18(0.4, 1.6) * T.s; vp18(T.x + Math.cos(a) * r, T.y + fr18(2, 3.4) * T.s, T.z + Math.sin(a) * r, fr18(-0.8, 0.8), fr18(-0.4, 0.6), fr18(-0.8, 0.8), fr18(1.8, 2.8), fr18(0.14, 0.22), 0.12, FXR18() < 0.6 ? C18.leaf : C18.leafEnd, C18.leafEnd, 1, 1.6, 1.4, 10, true, 0, PF_GND | PF_FLUT); }
}
SOLID15.push(far => {   /* the pits' rims: clods of torn-up earth, sinking away at the end */
  for (const C of CHIP48) {
    if (hyp(C.x - cam.x, C.z - cam.z) > Math.min(far, 90)) continue;
    const k = Math.min(1, C.t / 0.2, (C.life - C.t) / 3), P = C.P;
    for (let i = 0; i < P.length; i += 5) instYaw15('rock', P[i], P[i + 1] - (1 - k) * P[i + 3], P[i + 2], P[i + 3], P[i + 4], 0.25, 0, C.c, 0, 1.3, 0.55, 1);
  }
});

let breathT48 = 0;
function dragonScar48(dt) {
  breathT48 -= dt; if (breathT48 > 0) return; breathT48 = 0.3;
  for (const m of G.mons) {
    if (m.state !== 'alive' || m.kind !== 'dragon' || m.phase !== 'breath') continue;
    const mo = mouthOf(m), fx = Math.sin(m.yaw), fz = Math.cos(m.yaw), K = m.sc || 1;
    for (const d of [6, 11, 16]) {
      const x = mo.x + fx * d * K, z = mo.z + fz * d * K, gy = groundAt(x, z, mo.y);
      if (mo.y - gy > 14 * K) continue;
      scar48(x, z, (2.4 + d * 0.16) * K, 'burn', 1e9);
      forCols(x, z, 4 * K, c => { if (c.tree && hyp(c.tree.x - x, c.tree.z - z) < 4 * K) ignite15(c.tree, m); });
    }
  }
}
function updScars48(dt) {
  let fading = false;
  for (let i = SCAR48.length - 1; i >= 0; i--) { const s = SCAR48[i]; s.t += dt; if (s.t >= s.life) { SCAR48.splice(i, 1); scarDirty48 = true; continue; } if (s.t < 0.35 || s.life - s.t < 6) fading = true; }
  for (let i = CHIP48.length - 1; i >= 0; i--) if ((CHIP48[i].t += dt) >= CHIP48[i].life) CHIP48.splice(i, 1);
  for (let i = BERM48.length - 1; i >= 0; i--) { const B = BERM48[i]; if (B.alive && G.time > B.end) gone48(B); else if (!B.alive && G.time - B.gone > 1.3) BERM48.splice(i, 1); }
  for (let i = FLOE48.length - 1; i >= 0; i--) { const f = FLOE48[i]; f.t += dt; if (f.t >= f.life) { removeCol(f.col); FLOE48.splice(i, 1); if (f.wfx89) melt89(f); else if (hyp(f.x - cam.x, f.z - cam.z) < 100) burst(f.x, 0.2, f.z, [0.75, 0.9, 1], 10, 3, 0.5, 0.25); } }   /* (WorldFX's floes melt on its own dice) */
  scarT48 -= dt; if ((scarDirty48 || fading) && scarT48 <= 0) { scarT48 = 0.25; scarDirty48 = false; rebuildScars48(); }
}
function rebuildScars48() {
  const A = [];
  for (const s of SCAR48) {
    const f = Math.min(1, s.t / 0.35) * Math.min(1, (s.life - s.t) / 6); if (f <= 0.01) continue;
    const c = SCOL48[s.k], R = s.R, n = R > 5 ? 3 : 2;
    if (s.k === 'pit') decal(A, s.x, s.z, R * 0.55, c[0], c[1], c[2], c[3] * f, 3, 1, 0.065);   /* (its depth: darker in the middle) */
    if (R < 1.3) { decal(A, s.x, s.z, R, c[0], c[1], c[2], c[3] * f, 3, 1, 0.06); continue; }   /* (a small mark: one soft patch) */
    decal(A, s.x, s.z, R, c[0], c[1], c[2], c[3] * f, 3, n, 0.06);
    for (let i = 0; i < 2; i++) { const a = s.seed * TAU + i * 2.4, o = R * 0.45; decal(A, s.x + Math.cos(a) * o, s.z + Math.sin(a) * o, R * 0.55, c[0], c[1], c[2], c[3] * f * 0.8, 3, 2, 0.07); }
  }
  scarN48 = A.length / 10; if (!scarN48) return;
  if (!scarBuf48) scarBuf48 = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, scarBuf48); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(A), gl.DYNAMIC_DRAW);
}
/* called from render() while the decal pass is set up (fx program, no depth writes, polygon offset) */
function drawScars48() {
  if (!scarN48 || !scarBuf48 || G.state === 'menu') return;
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindBuffer(gl.ARRAY_BUFFER, scarBuf48); fxPtr(); gl.drawArrays(gl.TRIANGLES, 0, scarN48);
}
/* called from render() in the world pass after the Stone Walls: ice floes */
function drawWorld48(u, far) {
  if (!FLOE48.length) return;
  if (!LM.ice48) { const b = new MB(); b.cyl(7, 1, 0.92, 1, [0.78, 0.92, 1.0], { cap1: true, e: 0.18, vary: 0.05 }); LM.ice48 = b.build(); }
  for (const f of FLOE48) {
    if (hyp(f.x - cam.x, f.z - cam.z) > far) continue;
    const k = Math.min(1, f.t / 0.25), e = clamp((f.life - f.t) / 1.2, 0, 1), s = f.R * Math.min(k, 0.6 + 0.4 * e);
    M4.ident(TM); M4.translate(TM, f.x, -0.32 - (1 - e) * 0.5, f.z); M4.rotY(TM, f.a); M4.scale(TM, s, 0.44, s);
    gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(LM.ice48);
  }
}

function castWall(m, ax, ay, az, lv) {
  return skin78(m, m._chg || 0);   /* an Earth line's right click is Stone Skin */
}

/* ---------- lamp posts along the roads and the town streets ---------- */
const ROADPTS48 = [], LAMP48 = [];
/* (the road points for the lamps: ROADPTS48, written by roads39) */
function lampFree48(x, z) { if (terrainH(x, z) < 0.5) return false; let hit = false; forCols(x, z, 2.5, c => { if (!hit && insideCol(c, x, z, 1.0)) hit = true; }); return !hit && !(PLACE854.gen && zone854(x, z, 0.5)); }
function lamp48(x, z) {
  const y = terrainH(x, z), b = bAt(x, z), iron = [0.11, 0.12, 0.16], glow = [1.0, 0.7, 0.32];
  /* ornate Victorian curved wrought-iron streetlamp */
  b.push().t(x, y - 0.3, z).cyl(8, 0.34, 0.24, 0.42, [0.28, 0.31, 0.36], { cap1: true }).pop();
  b.push().t(x, y + 0.12, z).cyl(8, 0.16, 0.085, 0.72, iron, { cap1: true }).pop();
  b.push().t(x, y + 0.84, z).cyl(8, 0.08, 0.058, 2.75, iron, { cap1: true }).pop();
  b.push().t(x, y + 3.55, z).sphere(0.085, iron, { lat: 4, lon: 6 }).pop();
  /* graceful curved scroll arm & warm hexagonal hanging lantern */
  b.tube([[x, y + 3.42, z, 0.048], [x + 0.16, y + 3.84, z, 0.04], [x + 0.46, y + 4.02, z, 0.036], [x + 0.76, y + 3.88, z, 0.032], [x + 0.82, y + 3.58, z, 0.024]], iron, { seg: 6 });
  b.tube([[x + 0.04, y + 2.88, z, 0.026], [x + 0.28, y + 3.24, z, 0.024], [x + 0.4, y + 3.68, z, 0.022], [x + 0.32, y + 3.92, z, 0.018]], iron, { seg: 5 });
  const lx = x + 0.82, ly = y + 3.22, lz = z;
  b.push().t(lx, ly + 0.36, lz).cyl(6, 0.28, 0.05, 0.22, iron, { cap0: true, cap1: true }).pop();
  b.push().t(lx, ly + 0.04, lz).cyl(6, 0.12, 0.18, 0.34, glow, { e: 1.0, cap0: true, cap1: true }).pop();
  b.push().t(lx, ly - 0.1, lz).cyl(6, 0.02, 0.13, 0.15, iron, { cap0: true, cap1: true }).pop();
  addCol({ t: 0, x, z, r: 0.25, top: y + 3.6 });
  LAMP48.push({ x: lx, y: ly + 0.22, z: lz }); TORCH15.push({ x: lx, y: ly + 0.22, z: lz });
}
function placeLamps48() {
  for (let i = 4; i < ROADPTS48.length - 1; i += 8) {
    if ((ROADPTS48[i][2] || 1) !== 1 || (ROADPTS48[i + 1][2] || 1) !== 1) continue;   /* lamps, mileposts & cairns line Tier 1 imperial highways only */
    const [x0, z0] = ROADPTS48[i], [x1, z1] = ROADPTS48[i + 1], L = hyp(x1 - x0, z1 - z0); if (L > 6 || L < 0.1) continue;
    const sd = (i / 8) % 2 < 1 ? 1 : -1, nx = -(z1 - z0) / L * sd, nz = (x1 - x0) / L * sd, x = x0 + nx * 3.8, z = z0 + nz * 3.8;
    if (lampFree48(x, z)) lamp48(x, z);
    if (i % 24 === 4) {
      const cx = x0 - nx * 4.2, cz = z0 - nz * 4.2;
      if (lampFree48(cx, cz)) {
        const cy = terrainH(cx, cz), bb = bAt(cx, cz);
        if ((i / 24) % 2 < 1) {
          bb.push().t(cx, cy, cz).box(0.18, 1.35, 0.18, PAL.wood).pop();
          bb.push().t(cx, cy + 1.15, cz).ry(Math.atan2(x1 - x0, z1 - z0)).box(0.58, 0.24, 0.08, [0.58, 0.44, 0.28]).pop();
        } else {
          bb.push().t(cx, cy + 0.14, cz).ico(0.45, PAL.stone, { jit: 0.22, sy: 0.55 }).pop();
          bb.push().t(cx, cy + 0.42, cz).ico(0.3, PAL.stoneB, { jit: 0.2, sy: 0.6 }).pop();
          bb.push().t(cx, cy + 0.64, cz).ico(0.17, PAL.stone, { jit: 0.18, sy: 0.6 }).pop();
        }
      }
    }
  }
}



/* ---------- weather ---------- */
const WX48 = { k: 'clear', base99: 'clear', hold99: 0, fire99: 0, snd: null, buf: null, arr: null, cast94: 0 };
/* spells drive local weather: storm/water → rain, frost → snow, wind/shadow → mist, fire → warm ember sky */
function spellWxTick99(dt) {
  if (G.state !== 'play' && G.state !== 'dead') { WX48.fire99 = 0; return; }
  let want = '', fireOn = 0;
  const near = (x, z, r) => x !== undefined && z !== undefined && hyp(x - cam.x, z - cam.z) < r;
  for (const c of SkyCast94.list) if (c.m && c.m.pos && near(c.m.pos.x, c.m.pos.z, 250)) { want = 'rain'; break; }
  for (const E of G.p66 || []) {
    if (E.dead || !near(E.x, E.z, 210)) continue;
    const k = E.k;
    if (k === 'snow949' || k === 'iceF89') { want = 'snow'; break; }
    if (!want && (k === 'zeus88' || k === 'wave88')) want = 'rain';
    else if (!want && (k === 'tor78' || k === 'mini19' || k === 'lichE88' || k === 'dorb76')) want = 'mist';
    if (k === 'fpool949') fireOn = Math.max(fireOn, 1 - smoothstep(90, 210, hyp(E.x - cam.x, E.z - cam.z)));
  }
  if (!want) for (const Z of G.zones || []) {
    if (!near(Z.x, Z.z, 200)) continue;
    if (Z.k === 'rain' || Z.k === 'healingRain' || Z.k === 'wrain88' || Z.k === 'wave' || Z.el === 'water') { want = 'rain'; break; }
    if (Z.k === 'snow' || Z.el === 'frost') { want = 'snow'; break; }
    if (Z.k === 'lava') fireOn = Math.max(fireOn, 0.85 * (1 - smoothstep(80, 190, hyp(Z.x - cam.x, Z.z - cam.z))));
  }
  for (const e of G.erupts || []) if (!e.done && near(e.x, e.z, 200)) fireOn = Math.max(fireOn, 0.8 * (1 - smoothstep(80, 200, hyp(e.x - cam.x, e.z - cam.z))));
  WX48.fire99 += (fireOn - WX48.fire99) * (1 - Math.exp(-(fireOn > WX48.fire99 ? 2.4 : 0.65) * dt));
  if (G.forceWx48) { WX48.k = G.forceWx48; return; }
  if (want) { WX48.k = want; WX48.hold99 = 10; }
  else if (WX48.hold99 > 0) { WX48.hold99 -= dt; if (WX48.hold99 <= 0) WX48.k = WX48.base99 || 'clear'; }
}
/* a Thunderstorm darkens the sky; spells drive weather around the battle */
const SkyCast94 = {
  list: [], k: 0,
  start(sec, m) { if (m && m.pos) this.list.push({ m, until: G.time + (sec || 1) }); },
  tick(dt) {
    let on = 0; this.list = this.list.filter(c => c.until > G.time);
    if (G.state === 'play' || G.state === 'dead') for (const c of this.list) on = Math.max(on, 1 - smoothstep(110, 260, hyp(c.m.pos.x - cam.x, c.m.pos.z - cam.z)));
    this.k += (on - this.k) * (1 - Math.exp(-(on > this.k ? 2.8 : 0.75) * dt)); WX48.cast94 = this.k;
    spellWxTick99(dt);
  },
  apply() {
    const k = this.k, f = WX48.fire99 || 0;
    if (k > 0.001) { TOD.fog = mixc(TOD.fog, [0.25, 0.28, 0.38], 0.62 * k); TOD.top = mixc(TOD.top, [0.06, 0.08, 0.16], 0.78 * k); TOD.glow = mixc(TOD.glow, [0.42, 0.48, 0.68], 0.68 * k); TOD.sc = TOD.sc.map(v => v * (1 - 0.48 * k)); }
    if (f > 0.001) { TOD.fog = mixc(TOD.fog, [0.76, 0.42, 0.24], 0.26 * f); TOD.glow = mixc(TOD.glow, [1.0, 0.52, 0.24], 0.32 * f); }
  }
};
const WXK48 = {
  clear: null,
  rain: { fog: [0.5, 0.55, 0.6], top: [0.26, 0.3, 0.36], glow: [0.6, 0.62, 0.66], sc: 0.55, far: 0.78 },
  snow: { fog: [0.82, 0.86, 0.92], top: [0.52, 0.58, 0.68], glow: [0.9, 0.9, 0.95], sc: 0.8, far: 0.72 },
  mist: { fog: [0.74, 0.78, 0.8], top: [0.46, 0.54, 0.62], glow: [0.85, 0.82, 0.75], sc: 0.75, far: 0.55 }
};
function wxOver48() { if (G.state !== 'play') return 0; const v = { rain: 1, snow: 0.75, mist: 0.6 }[WX48.k] || 0, a = ash88(); return a === null ? v : Math.max(v, 0.3 + 0.25 * a); }   /* (and the war's ash clouds: part overcast all match, 1860) */
function rollWeather48() {
  /* clear baseline unless seasonal Yulefrost snow; active spells dynamically shift weather in-match */
  WX48.k = event25() && Math.random() < 0.5 ? 'snow' : 'clear';
  if (G.forceWx48) WX48.k = G.forceWx48;
  WX48.base99 = WX48.k; WX48.hold99 = 0; WX48.fire99 = 0;
}


function render() {
  const W = (G.state === 'play' || G.state === 'menu' || G.state === 'prev') && WXK48[WX48.k], g = VISUAL_PROFILE, f = g.fog, e = WFX89.pe;
  g.fog = (e > 0.01 && WFX89.pf !== 1 ? f / (1 + (WFX89.pf - 1) * e) : f) * (W ? W.far : 1) * (1 - 0.24 * (WX48.cast94 || 0));   /* (a world pulse's fog: 1990) */
  vis81(true);   /* (bolts drawn from a held wand or orb) */
  try { renderBase(); } finally { g.fog = f; vis81(false); }
}
/* falling rain or snow in a box that moves with the camera (drops stay put in the world as you move) */
const WXQ63 = [0, 1, 2, 0, 2, 3], WXC63 = { rain: [0.72, 0.78, 0.86, 0.38], snow: [1, 1, 1, 0.85] };
function wrap48(v, lo, span) { return lo + (((v - lo) % span) + span) % span; }
function drawWeather48(near, far) {
  const k = WX48.k; if ((k !== 'rain' && k !== 'snow') || G.state !== 'play') return;
  if (groundAt(cam.x, cam.z, 999) > cam.y + 1.2) return;   /* indoors (a tower, a cave) */
  const N = VISUAL_PROFILE.weatherDensity * (k === 'rain' ? 700 : 450) | 0, B = 24, H = 26;
  if (!WX48.arr || WX48.arr.length < N * 60) { WX48.arr = new Float32Array(N * 60); WX48.seed = []; for (let i = 0; i < N; i++) WX48.seed.push([Math.random(), Math.random(), Math.random()]); }
  if (WX48.seed.length < N) for (let i = WX48.seed.length; i < N; i++) WX48.seed.push([Math.random(), Math.random(), Math.random()]);
  const A = WX48.arr, t = G.time, rain = k === 'rain', w = rain ? 0.018 : 0.12, len = rain ? 0.75 : 0.12, spd = rain ? 22 : 1.6;
  const c = rain ? WXC63.rain : WXC63.snow;
  let o = 0;
  for (let i = 0; i < N; i++) {
    const S = WX48.seed[i];
    let x = wrap48(S[0] * 2 * B * 7.3, cam.x - B, 2 * B), z = wrap48(S[1] * 2 * B * 5.1, cam.z - B, 2 * B);
    const y = wrap48(-t * spd * (0.85 + 0.3 * S[2]) + S[2] * H * 9.7, cam.y - 10, H);
    if (!rain) { x += Math.sin(t * 0.9 + S[2] * 20) * 0.6; z += Math.cos(t * 0.7 + S[0] * 20) * 0.6; }
    if (WFX89.squall.length) { const q = sqOff89(x, y, z, t); x += q[0]; z += q[1]; }   /* a squall swirls the drops round it (WorldFX) */
    if (Math.abs(x - cam.x) < 3 && Math.abs(z - cam.z) < 3) continue;   /* no giant drops right in front of the lens */
    let rx = cam.z - z, rz = x - cam.x; const rl = hyp(rx, rz) || 1; rx = rx / rl * w; rz = rz / rl * w;
    const uk = rain ? 0.3 : 1;   /* the six corners are written straight into the buffer (it built 5 small arrays for every drop, every frame) */
    for (let j = 0; j < 6; j++) { const q = WXQ63[j], sx = q === 1 || q === 2 ? 1 : -1, sy = q >= 2 ? 1 : -1;
      A[o++] = x + rx * sx; A[o++] = y + len * sy; A[o++] = z + rz * sx; A[o++] = c[0]; A[o++] = c[1]; A[o++] = c[2]; A[o++] = c[3]; A[o++] = sx * uk; A[o++] = sy * uk; A[o++] = 0; }
  }
  const u = useProg(PR.fx); gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far); gl.uniform1f(u.uTime, G.time % 1000); if (typeof fxSoftBind99 === 'function') fxSoftBind99(u, false);
  if (!WX48.buf) WX48.buf = gl.createBuffer();
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
  gl.bindBuffer(gl.ARRAY_BUFFER, WX48.buf); gl.bufferData(gl.ARRAY_BUFFER, A.subarray(0, o), gl.DYNAMIC_DRAW); fxPtr(); gl.drawArrays(gl.TRIANGLES, 0, o / 10);
  gl.depthMask(true);
}
function weatherSound48() {
  const A = SFX; if (!A.ctx || !A.on) return;
  if (!WX48.snd && A.ctx.state === 'running') WX48.snd = A.loop(3200, 'highpass', 0.4);
  if (!WX48.snd) return;
  const on = WX48.k === 'rain' && G.state === 'play' && G.player && G.player.state !== 'dead' && groundAt(cam.x, cam.z, 999) <= cam.y + 1.2;
  WX48.snd.g.gain.setTargetAtTime(on ? 0.07 : 0, A.ctx.currentTime, 0.6);
}

/* ---------- music for the final duel ---------- */
const MUS48 = { next: 0, step: 0, on: false };
const BASS48 = [73.42, 58.27, 65.41, 55.0], ARP48 = [[293.7, 349.2, 440], [233.1, 293.7, 349.2], [261.6, 329.6, 392], [220, 277.2, 329.6]];
function music48() {
  const A = SFX, want = G.duel46 && !G.over && G.state === 'play';
  if (!A.ctx || !A.on || A.ctx.state !== 'running') return;
  const now = A.ctx.currentTime;
  if (!want) { MUS48.on = false; return; }
  if (!MUS48.on) { MUS48.on = true; MUS48.next = now + 0.1; MUS48.step = 0; }
  if (MUS48.next < now) MUS48.next = now + 0.05;   /* after a pause or a hidden tab the beat picks up from now (the notes it missed were all played at once) */
  const e8 = 60 / 132 / 2;
  while (MUS48.next < now + 0.25) {
    const st = MUS48.step, bar = (st >> 3) % 4, s = st % 8, d = Math.max(0, MUS48.next - now), v = Math.min(1, st / 32 + 0.35);
    if (s === 0 || s === 3 || s === 5) { A.tone(110, 42, 0.22, 'sine', 0.22 * v, 0, d); }
    if (s === 4) A.noise(0.16, 0.08 * v, 2600, 900, 'bandpass', 0, d, 0.8);
    if (s % 2 === 0) A.tone(BASS48[bar], BASS48[bar] * 0.995, e8 * 1.8, 'sawtooth', 0.035 * v, 0, d);
    if (st >= 16) { const f = ARP48[bar][s % 3] * (s >= 4 ? 2 : 1); A.tone(f, f, e8 * 0.9, 'triangle', 0.025 * v, (s % 2) ? 0.3 : -0.3, d); }
    MUS48.next += e8; MUS48.step++;
  }
}

/* ---------- tick ---------- */
function tick48(dt) {
  weatherSound48();   /* (it fades the rain out after you fall or win, so it runs in every state) */
  if (onIsle89()) updScars48(dt);
  if (G.state !== 'play') return;
  dragonScar48(dt); music48();
}
function clear48() {
  SCAR48.length = 0; scarN48 = 0; scarDirty48 = false; CHIP48.length = 0; LAND27.length = 0;   /* (and the black holes' fallen rocks: 0910) */
  for (const f of FLOE48) removeCol(f.col); FLOE48.length = 0;
  for (const B of BERM48) removeCol(B.c); BERM48.length = 0;
  MUS48.on = false;
  if (WX48.snd && SFX.ctx) WX48.snd.g.gain.setTargetAtTime(0, SFX.ctx.currentTime, 0.2);
}
//# sourceURL=game/5-world/0640_v48_the-world-keeps-its-scars.js
