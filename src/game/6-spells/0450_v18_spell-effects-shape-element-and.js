/* ===== 0450_v18_spell-effects-shape-element-and.js · 6 Spell Engine ===== */ 'use strict';
/* ===== v18 → Spell effects: shape, element and physics ===== */
const VFX_D18 = 70;
const FXR18 = mulberry32(1818);
function fr18(a, b) { return a + FXR18() * (b - a); }
function vq18() { return VISUAL_PROFILE.vfx; }
function near18(x, z, d) { const dx = x - cam.x, dz = z - cam.z; return dx * dx + dz * dz < d * d; }
/* drawing happens every frame */
function tick18(o, k) { k = k || 'tk18'; if (o[k] === G.time) return false; o[k] = G.time; return true; }
function sh18(n, seed) { return n + 0.04 + 0.9 * (((seed % 1) + 1) % 1); }   /* a drawn shape with its seed (see FS_FX) */
/* particle physics flags (updateParts) */
const PF_GND = 1, PF_SPLASH = 2, PF_FLUT = 4, PF_CURL = 8;
/* a shaped particle: c → c2 over its life */
function vp18(x, y, z, vx, vy, vz, life, s0, s1, c, c2, a, grav, drag, sh, alpha, st, fl) {
  if (FXR18() < 0.12) return; if (sh === 12 || sh === 4) sh = null;   /* (v2.18: 88% kept, not 58%, at full strength; the swirl is back — no rune or circle) */   /* (the look dice — a particle never rolls the match's: the old leak through blinkFx18 and the auras) */   /* (fewer, and no rune shapes — this was a wrapper that also dropped fl, so the v61 physics flags never arrived: v63 fixed) */
  if (PS.length >= PCAP || (alpha && PSA >= PACAP)) return;
  const p = newP63(); p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.t = 0; p.life = life; p.s0 = s0 * FXS; p.s1 = s1 * FXS; p.r = c[0]; p.g = c[1]; p.b = c[2]; p.c2 = c2 || null; p.a = alpha ? a : a * FXI;
  p.grav = grav || 0; p.drag = drag || 0; p.al = alpha ? 1 : 0; p.sh = sh === null || sh === undefined ? undefined : sh18(sh, FXR18()); p.st = st || 0; p.f = fl === undefined ? (grav >= 5 ? PF_GND : 0) : fl;
  p.ph = FXR18() * TAU; p.gy = undefined; p.rest = 0; PS.push(p); if (alpha) PSA++;   /* (the shape's seed before the phase: the same order of random numbers as before) */
}
/* an oriented shaped quad: v = -1 at its head (x0..), +1 at its tail (x1..), facing the camera round its own axis */
function ori18(x0, y0, z0, x1, y1, z1, w, r, g, b, a, ab, shape) {
  w *= FXS; a *= FXI;
  const f = ab ? FXB : FXA, n = ab ? fxBn : fxAn; if (n + 60 > f.length || a < 0.008) return;
  const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, mx = cam.x - (x0 + x1) * 0.5, my = cam.y - (y0 + y1) * 0.5, mz = cam.z - (z0 + z1) * 0.5;
  let sx = dy * mz - dz * my, sy = dz * mx - dx * mz, sz = dx * my - dy * mx; const l = hyp3(sx, sy, sz) || 1; sx *= w / l; sy *= w / l; sz *= w / l;
  const s = shape || 0;
  fxV(f, n, x0 - sx, y0 - sy, z0 - sz, r, g, b, a, -1, -1, s); fxV(f, n + 10, x0 + sx, y0 + sy, z0 + sz, r, g, b, a, 1, -1, s); fxV(f, n + 20, x1 + sx, y1 + sy, z1 + sz, r, g, b, a, 1, 1, s);
  fxV(f, n + 30, x0 - sx, y0 - sy, z0 - sz, r, g, b, a, -1, -1, s); fxV(f, n + 40, x1 + sx, y1 + sy, z1 + sz, r, g, b, a, 1, 1, s); fxV(f, n + 50, x1 - sx, y1 - sy, z1 - sz, r, g, b, a, -1, 1, s);
  if (ab) fxBn = n + 60; else fxAn = n + 60;
}
/* which element an effect is, from its colour (impacts only know a colour): exact colours only, so tints stay plain */
const ELC18 = new Map();
function c3k18(c) { return Math.round(c[0] * 1000) + ',' + Math.round(c[1] * 1000) + ',' + Math.round(c[2] * 1000); }
function elOfCol18(c) {
  if (!c || c.length < 3) return null;
  if (!ELC18.size) { for (const el of EL11) ELC18.set(c3k18(ELEM[el].col), el); for (const [k, el] of [[ICE_COL, 'frost'], [DARK, 'shadow'], [LGT_W, 'light'], [WND_W, 'wind']]) ELC18.set(c3k18(k), el); }
  const exact = ELC18.get(c3k18(c)); if (exact) return exact;
  const hi = Math.max(c[0], c[1], c[2]), lo = Math.min(c[0], c[1], c[2]);
  if (!(hi > 0.24) || hi - lo < 0.11) return null;   /* dust, white and grey remain plain world effects */
  let best = null, bd = 0.075;
  for (const el of EL11) { const q = ELEM[el] && ELEM[el].col; if (!q) continue; const d = (c[0] - q[0]) ** 2 + (c[1] - q[1]) ** 2 + (c[2] - q[2]) ** 2; if (d < bd) { bd = d; best = el; } }
  return best;
}
function els18(p) { return p.els18 || (p.els18 = keyEls(p.key).filter(e => VFX18[e])); }
/* the palette (v51's fire colours folded in: flames start orange-gold, never white, and cool to deep red) */
const C18 = {
  fire: [1, 0.7, 0.26], fireEnd: [0.75, 0.13, 0.02], ember: [1, 0.86, 0.45], emberEnd: [1, 0.26, 0.04], smoke: [0.24, 0.2, 0.19], smokeEnd: [0.1, 0.1, 0.1],
  ice: [0.82, 0.96, 1], iceDeep: [0.42, 0.74, 1], mist: [0.8, 0.9, 1],
  spark: [1, 0.98, 0.75], sparkEnd: [1, 0.72, 0.18],
  leaf: [0.46, 0.88, 0.3], leafEnd: [0.24, 0.5, 0.12], petal: [1, 0.72, 0.86], spore: [0.82, 1, 0.55], bark: [0.42, 0.3, 0.16],
  dark: [0.24, 0.07, 0.3], darkEnd: [0.04, 0.02, 0.07], violet: [0.92, 0.45, 1],
  glint: [1, 0.97, 0.86], warm: [1, 0.84, 0.48],
  gust: [0.76, 1, 0.93], dust: [0.66, 0.61, 0.53], dustEnd: [0.48, 0.45, 0.4],
  steel: [0.84, 0.88, 0.96], grind: [1, 0.86, 0.45], grindEnd: [1, 0.38, 0.06],
  drop: [0.6, 0.84, 1], foam: [0.9, 0.96, 1], deep: [0.12, 0.42, 0.95],
  rock: [0.52, 0.4, 0.28], rockEnd: [0.4, 0.31, 0.22], earthDust: [0.62, 0.5, 0.36],
  rune: [0.8, 0.62, 1], mote: [0.93, 0.84, 1], arc: [0.5, 0.2, 0.95]
};
const W18 = [1, 1, 1];
/* the hit flash's colour: the element of the last hit, half white (drawMage) */
const FLC18 = {};
function flashCol18(m) { const el = keyEls(m.lastHitKey)[0], k = el && ELEM[el] && ELEM[el].col; return k ? FLC18[el] || (FLC18[el] = mixc(k, W18, 0.5)) : W18; }
function out18(R) { const a = fr18(0, TAU), u = fr18(-0.3, 1); return [Math.cos(a) * R, u * R, Math.sin(a) * R]; }   /* a direction outward and mostly up */
/* solid bits a spell throws (tumble, bounce, rest, sink away): earth rocks, ice shards, steel slivers */
function chunks18(x, y, z, R, n, mesh, c, c2, e, sz) {
  n = Math.max(1, Math.round(n * 0.5));   /* (fewer solid bits) */
  for (let i = 0; i < n; i++) { const [vx, vy, vz] = out18(fr18(2.5, 5.5) * R); DEBRIS15.push({ x, y, z, vx, vy: Math.abs(vy) + 3, vz, rx: fr18(0, 6), ry: fr18(0, 6), wx: fr18(-9, 9), wy: fr18(-9, 9), s: fr18(0.6, 1.2) * sz * R, sx: fr18(0.8, 1.3), sy: fr18(0.6, 1), col: mixc(c, c2, FXR18()), t: 0, life: fr18(2.4, 3.4), rest: false, mesh, e: e || 0 }); }
  if (DEBRIS15.length > 420) DEBRIS15.splice(0, DEBRIS15.length - 420);
}
/* a mark on the ground that fades: scorch (dark), or a tinted patch (frost, wet, a stain) */
function scorch18(x, y, z, R) { if (y - terrainH(x, z) > 2.5) return; fxs15(3.2, (e, k) => groundQuad(x, z, R, undefined, 0.42 * (1 - k)), { x, z }); }
function patch18(x, y, z, R, c, a, life) { const g = Math.max(terrainH(x, z), -0.25); if (y - g > 2.5) return; fxs15(life, (e, k) => flatQuad(x, g + 0.07, z, R * (0.85 + 0.15 * Math.min(1, k * 6)), c[0], c[1], c[2], a * (1 - k) * (1 - k), 3), { x, z }); }
/* two axes square to a direction (for things that circle a bolt's path) */
function frame18(ux, uy, uz) { let ax = -uz, ay = 0, az = ux, l = hyp(ax, az); if (l < 1e-3) { ax = 1; ay = 0; az = 0; l = 1; } ax /= l; az /= l; return [ax, ay, az, uy * az - uz * ay, uz * ax - ux * az, ux * ay - uy * ax]; }
const _fr18 = [0, 0, 0, 0, 0, 0];
function circ18(x, y, z, ux, uy, uz, r, an, out) { const F = frame18(ux, uy, uz), c = Math.cos(an) * r, s = Math.sin(an) * r; out[0] = x + F[0] * c + F[3] * s; out[1] = y + F[1] * c + F[4] * s; out[2] = z + F[2] * c + F[5] * s; return out; }
/* jagged electric arcs round a point (seeded per frame, so they flicker) */
function arcs18(x, y, z, L, n, a, c, w) {
  const R = mulberry32(Math.floor(G.time * 30) * 7 + Math.floor(x * 13 + z * 7));
  for (let k = 0; k < n; k++) { let px = x, py = y, pz = z; for (let i = 1; i <= 3; i++) { const qx = x + (R() - 0.5) * 2 * i * L, qy = y + (R() - 0.5) * 2 * i * L, qz = z + (R() - 0.5) * 2 * i * L; beam(px, py, pz, qx, qy, qz, w || 0.035, c[0], c[1], c[2], a, 0, 0); px = qx; py = qy; pz = qz; } }
}

/* ---------- the elements ---------- */
const VFX18 = {
  fire: {
    head(x, y, z, ux, uy, uz, a, s, sd) {
      const L = 1.7 * s; ori18(x + ux * 0.3 * s, y + uy * 0.3 * s, z + uz * 0.3 * s, x - ux * L, y - uy * L + 0.25 * s, z - uz * L, 0.46 * s, 1, 0.42, 0.07, 0.85 * a, true, sh18(6, sd));
      ori18(x + ux * 0.18 * s, y + uy * 0.18 * s, z + uz * 0.18 * s, x - ux * L * 0.55, y - uy * L * 0.55 + 0.1 * s, z - uz * L * 0.55, 0.28 * s, 1, 0.78, 0.3, 0.9 * a, false, sh18(6, sd + 0.37));
      sprite(x, y, z, 0.95 * s, 1, 0.42, 0.08, 0.22 * a); sprite(x, y, z, 0.24 * s, 1, 0.95, 0.72, a);
    },
    core(x, y, z, a, s, sd) {
      for (let i = 0; i < 2; i++) { const o = (i - 0.5) * 0.14; sprite0(x + o, y + 0.06, z - o * 0.4, (0.42 - Math.abs(o)) * s, 1, 0.5 + 0.12 * i, 0.12, 0.8 * a, true, sh18(6, sd + i * 0.31)); }
      sprite0(x, y, z, 0.2 * s, 1, 0.88, 0.6, 0.9 * a); sprite0(x, y, z, 0.7 * s, 1, 0.3, 0.05, 0.22 * a);
    },   /* (the calm v20 look the game has shown — moved here from; the v61 version it hid is deleted) */
    trail(x, y, z, q) {
      if (Math.random() < 0.7 * q) vp18(x, y, z, rnd(-0.3, 0.3), rnd(0.3, 0.9), rnd(-0.3, 0.3), rnd(0.18, 0.3), 0.3, 0.08, [1, 0.62, 0.22], [0.7, 0.1, 0.02], 0.85, -2, 1.6, 6, true);
      if (Math.random() < 0.3 * q) vp18(x, y, z, rnd(-1, 1), rnd(0.6, 2), rnd(-1, 1), rnd(0.35, 0.6), 0.04, 0.02, C18.ember, C18.emberEnd, 1, -1, 0.6, null, false, 0.04);
      if (Math.random() < 0.06 * q) vp18(x, y + 0.2, z, rnd(-0.2, 0.2), rnd(0.4, 0.9), rnd(-0.2, 0.2), rnd(0.8, 1.1), 0.25, 0.7, C18.smoke, C18.smokeEnd, 0.3, -0.4, 0.9, 7, true);
    },   /* (the calm v20 look the game has shown — moved here from; the v61 version it hid is deleted) */
    hit(x, y, z, R, n) {
      sprite(x, y, z, 1.6 * R, 1, 0.6, 0.2, 0.5);
      for (let i = 0; i < n; i++) { const [vx, vy, vz] = out18(fr18(1.6, 4.2) * R); vp18(x, y, z, vx, Math.abs(vy) + 1.2 * R, vz, fr18(0.3, 0.55), fr18(0.45, 0.8) * R, 0.15 * R, C18.fire, C18.fireEnd, 0.95, -3, 2.6, 6, true, 0, PF_CURL); }
      for (let i = 0; i < n; i++) { const [vx, vy, vz] = out18(fr18(3, 8.5) * R); vp18(x, y, z, vx, Math.abs(vy) + 2 * R, vz, fr18(0.9, 1.5), 0.05, 0.02, C18.ember, C18.emberEnd, 1, 9, 0.5, null, false, 0.035, PF_GND); }
      for (let i = 0; i < 1 + n / 4; i++) vp18(x + fr18(-0.4, 0.4) * R, y + 0.3 * R, z + fr18(-0.4, 0.4) * R, fr18(-0.6, 0.6), fr18(0.9, 1.9), fr18(-0.6, 0.6), fr18(1.4, 2.2), 0.48 * R, 1.55 * R, C18.smoke, C18.smokeEnd, 0.48, -0.8, 0.8, 7, true, 0, PF_CURL);
      const g = terrainH(x, z); if (y - g < 1.5) for (let i = 0; i < 2 + n / 6; i++) vp18(x + fr18(-0.7, 0.7) * R, g + 0.15, z + fr18(-0.7, 0.7) * R, 0, fr18(0.2, 0.6), 0, fr18(0.6, 1.1), 0.35 * R, 0.1, C18.fire, C18.fireEnd, 0.85, -1, 2, 6, true, 0, 0);   /* (flames left licking the ground) */
      { const sd9 = FXR18(); fxs15(0.22, (e, k) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + sd9 * 6, r0 = (0.18 + 0.9 * k) * R, r1 = r0 + 0.65 * R * (1 - k); ori18(x + Math.cos(a) * r0, y + 0.15 * k * R, z + Math.sin(a) * r0, x + Math.cos(a) * r1, y + (0.28 + 0.45 * k) * R, z + Math.sin(a) * r1, 0.055 * R * (1 - k * 0.5), 1, 0.82, 0.36, 0.82 * (1 - k), false, 1); } }, { x, z }); }   /* crisp brief ember crown rays */
      scorch18(x, y, z, 1.2 * R);
    },
    kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux * 1.5, fr18(1.5, 3), uz * 1.5, fr18(0.3, 0.5), 0.55, 0.12, C18.fire, C18.fireEnd, 0.9 * a, -2.5, 1.5, 6, true, 0, PF_CURL); },
  },
  frost: {
    core(x, y, z, a, s, sd) { sprite(x, y, z, 0.8 * s, 0.3, 0.68, 1, 0.55 * a, true); sprite(x, y, z, 0.6 * s, 0.75, 0.93, 1, 0.9 * a, false, sh18(8, sd)); sprite(x, y, z, 0.42 * s, 0.85, 0.97, 1, 0.75 * a, true, sh18(9, sd + 0.5)); },
    trail(x, y, z, q) {
      if (Math.random() < 0.35 * q) vp18(x, y, z, rnd(-0.3, 0.3), rnd(-0.3, 0.2), rnd(-0.3, 0.3), rnd(0.35, 0.5), rnd(0.08, 0.14), 0.03, C18.ice, C18.iceDeep, 0.9, 0.5, 1.2, 8, false);
      if (Math.random() < 0.25 * q) vp18(x, y, z, rnd(-0.2, 0.2), rnd(-0.1, 0.1), rnd(-0.2, 0.2), rnd(0.6, 0.9), 0.15, 0.5, C18.mist, C18.mist, 0.18, 0, 1, 7, true);
    },   /* (the calm v20 look the game has shown — moved here from; the v61 version it hid is deleted) */
    hit(x, y, z, R, n) {
      R *= 0.8; n = Math.max(2, Math.round(n * 0.45));   /* (a smaller hit; folded in, v63) */
      chunks18(x, y, z, R, Math.min(4, 1 + Math.round(n / 4)), 'shard', C18.ice, C18.iceDeep, 0.35, 0.5);   /* ice shards that stay a moment */
      sprite(x, y, z, 1.2 * R, 0.6, 0.85, 1, 0.45);
      for (let i = 0; i < n; i++) { const [vx, vy, vz] = out18(fr18(3, 7) * R); vp18(x, y, z, vx, vy + 2, vz, fr18(0.7, 1.2), fr18(0.16, 0.3) * R, 0.08, C18.ice, C18.iceDeep, 0.95, 9, 0.6, 9, true, 0, PF_GND); }
      for (let i = 0; i < n / 2; i++) { const [vx, vy, vz] = out18(fr18(1, 3) * R); vp18(x, y, z, vx, vy, vz, fr18(1, 1.6), fr18(0.14, 0.24), 0.06, C18.ice, C18.iceDeep, 1, 1.2, 1.6, 8, false, 0, PF_GND | PF_FLUT); }
      for (let i = 0; i < 3; i++) { const a = fr18(0, TAU); vp18(x, y, z, Math.cos(a) * 2.2 * R, fr18(-0.2, 0.3), Math.sin(a) * 2.2 * R, fr18(1, 1.4), 0.4 * R, 1.5 * R, C18.mist, C18.mist, 0.3, 0.3, 1.8, 7, true, 0, PF_CURL); }
      patch18(x, y, z, 1.3 * R, [0.82, 0.93, 1], 0.5, 3);   /* (frost on the ground) */
      { const sd9 = FXR18(); fxs15(0.28, (e, k) => { sprite0(x, y, z, (0.55 + 0.95 * k) * R, 0.86, 0.96, 1, 0.72 * (1 - k) * (1 - k), false, sh18(8, sd9)); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + sd9 * 3, r0 = 0.25 * k * R, r1 = r0 + 0.72 * R * (1 - k * 0.65); ori18(x + Math.cos(a) * r0, y + 0.05, z + Math.sin(a) * r0, x + Math.cos(a) * r1, y + 0.12, z + Math.sin(a) * r1, 0.036 * R * (1 - k * 0.5), 0.78, 0.95, 1, 0.75 * (1 - k), false, 1); } }, { x, z }); }   /* crisp 6-point ice crystal star glint */
    },
    kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux, fr18(0.5, 1.8), uz, fr18(0.5, 0.8), 0.25, 0.06, C18.ice, C18.iceDeep, a, 1.5, 1, 8, false, 0, PF_GND | PF_FLUT); if (FXR18() < 0.4) vp18(x, y, z, ux * 2, 0.4, uz * 2, 0.9, 0.3, 1.1, C18.mist, C18.mist, 0.25 * a, 0, 1.5, 7, true); },
  },
  storm: {
    core(x, y, z, a, s) { arcs18(x, y, z, Math.min(s, 1.2) * 0.3, 3, a, [1, 0.95, 0.6], 0.04); sprite(x, y, z, 0.7 * s, 1, 0.92, 0.45, 0.8 * a, false, 5); sprite(x, y, z, 0.28 * s, 1, 1, 0.9, a); },
    trail(x, y, z, q) {
      if (FXR18() < 0.7 * q) vp18(x, y, z, fr18(-5, 5), fr18(-3, 5), fr18(-5, 5), fr18(0.25, 0.5), 0.05, 0.02, C18.spark, C18.sparkEnd, 1, 9, 0.6, null, false, 0.03, PF_GND);
      if (FXR18() < 0.08 * q) { const g = terrainH(x, z); if (y - g < 3.5 && y > g) G.bolts.push({ pts: [x, y, z, x + fr18(-1, 1), g, z + fr18(-1, 1)], t: 0, life: 0.1, seed: FXR18() * 99, w: 0.35 }); }   /* (flying low, it arcs to the ground) */
        },
        hit(x, y, z, R, n) {
      const rA = Math.min(1.6, R);
      for (let i = 0; i < 4; i++) { const [dx, dy, dz] = out18(fr18(0.8, 1.5) * rA), ex = x + dx, ez = z + dz; G.bolts.push({ pts: [x, y, z, x + dx * 0.5 + fr18(-0.2, 0.2), Math.max(groundAt(x + dx * 0.5, z + dz * 0.5, y + 2) + 0.12, y + dy * 0.25), z + dz * 0.5, ex, Math.max(groundAt(ex, ez, y + 2) + 0.08, y + dy * 0.45), ez], t: 0, life: 0.15, seed: FXR18() * 99, w: 0.58 }); }
      for (let i = 0; i < n; i++) { const [vx, vy, vz] = out18(fr18(4, 10) * R); vp18(x, y, z, vx, vy + 2, vz, fr18(0.5, 0.9), 0.05, 0.02, C18.spark, C18.sparkEnd, 1, 12, 0.4, null, false, 0.03, PF_GND); }
      for (let i = 0; i < 3; i++) vp18(x + fr18(-0.6, 0.6) * R, y + fr18(-0.3, 0.6) * R, z + fr18(-0.6, 0.6) * R, 0, 0, 0, fr18(0.12, 0.25), 0.7 * R, 0.1, C18.spark, null, 1, 0, 0, 5, false);
      vp18(x, y, z, 0, 0.4, 0, 0.7, 0.45 * R, 1.45 * R, [0.7, 0.76, 1], [0.55, 0.62, 0.88], 0.22, -0.3, 1, 7, true);   /* (an ozone haze) */
      { const sd9 = FXR18(); fxs15(0.16, (e, k) => { sprite0(x, y, z, (0.7 + 0.55 * k) * rA, 1, 0.98, 0.72, 0.85 * (1 - k), false, sh18(5, sd9)); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + sd9 * 6, r0 = 0.18 * rA, r1 = (0.55 + 0.85 * k) * rA; ori18(x + Math.cos(a) * r0, y, z + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a * 3) * 0.2 * rA, z + Math.sin(a) * r1, 0.034 * rA, 0.78, 0.92, 1, 0.85 * (1 - k), false, 1); } }, { x, z }); }   /* sharp brief ion flash needles */
      scorch18(x, y, z, 0.6 * R);
        },
        kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux * 3 + fr18(-2, 2), fr18(2, 5), uz * 3 + fr18(-2, 2), 0.4, 0.05, 0.02, C18.spark, C18.sparkEnd, a, 12, 0.5, null, false, 0.03, PF_GND); },
      },
      nature: {
        head(x, y, z, ux, uy, uz, a, s, sd) {
      ori18(x, y, z, x - ux * 1.6 * s, y - uy * 1.6 * s, z - uz * 1.6 * s, 0.24 * s, 0.35, 0.85, 0.2, 0.35 * a, false, 1); ori18(x, y, z, x - ux * 1.4 * s, y - uy * 1.4 * s, z - uz * 1.4 * s, 0.09 * s, 0.7, 1, 0.5, 0.6 * a, false, 1);
      const P = _fr18; for (let i = 0; i < 2; i++) { circ18(x - ux * 0.15 * s, y - uy * 0.15 * s, z - uz * 0.15 * s, ux, uy, uz, 0.3 * s, G.time * 9 + i * Math.PI + sd * 6, P); sprite(P[0], P[1], P[2], 0.22 * s, 0.42, 0.85, 0.26, a, true, sh18(10, sd + i * 0.5)); }
      sprite(x, y, z, 0.5 * s, 0.5, 1, 0.35, 0.3 * a);
        },
        core(x, y, z, a, s, sd) { for (let i = 0; i < 2; i++) { const an = G.time * 7 + i * Math.PI + sd * 6; sprite(x + Math.cos(an) * 0.32 * s, y + Math.sin(an * 1.3) * 0.12 * s, z + Math.sin(an) * 0.32 * s, 0.24 * s, 0.45, 0.88, 0.28, a, true, sh18(10, sd + i * 0.5)); } sprite(x, y, z, 0.5 * s, 0.32, 0.72, 0.14, 0.55 * a, true); sprite(x, y, z, 0.38 * s, 0.6, 1, 0.45, 0.6 * a); },
    trail(x, y, z, q) {
      if (FXR18() < 0.45 * q) vp18(x, y, z, fr18(-1, 1), fr18(-0.2, 0.8), fr18(-1, 1), fr18(1.4, 2.2), fr18(0.15, 0.22), 0.12, FXR18() < 0.5 ? C18.leaf : C18.leafEnd, C18.leafEnd, 0.95, 2, 1.5, 10, true, 0, PF_GND | PF_FLUT);   /* (leaves flutter down and settle) */
      if (FXR18() < 0.3 * q) vp18(x, y, z, fr18(-0.5, 0.5), fr18(0, 0.6), fr18(-0.5, 0.5), fr18(0.8, 1.3), 0.06, 0.02, C18.spore, null, 1, -0.2, 1, null, false, 0, PF_CURL);   /* (pollen drifts) */
        },
        hit(x, y, z, R, n) {
      for (let i = 0; i < n; i++) { const [vx, vy, vz] = out18(fr18(2, 5) * R); vp18(x, y, z, vx, vy + 1.5, vz, fr18(1.4, 2.4), fr18(0.18, 0.3) * R, 0.14, FXR18() < 0.6 ? C18.leaf : C18.leafEnd, C18.leafEnd, 1, 2.4, 1.8, 10, true, 0, PF_GND | PF_FLUT); }
      for (let i = 0; i < n / 2; i++) { const [vx, vy, vz] = out18(fr18(3, 7) * R); vp18(x, y, z, vx, vy + 2, vz, fr18(0.6, 1), 0.04, 0.02, C18.bark, C18.bark, 1, 12, 0.3, null, false, 0.04, PF_GND); }   /* (splinters) */
      for (let i = 0; i < n / 4; i++) { const [vx, vy, vz] = out18(fr18(2, 4) * R); vp18(x, y, z, vx, vy + 1, vz, fr18(1.4, 2.2), 0.16, 0.1, C18.petal, C18.petal, 1, 1.8, 1.8, 10, true, 0, PF_GND | PF_FLUT); }
      vp18(x, y, z, 0, 0.3, 0, 1.1, 0.5 * R, 1.7 * R, C18.spore, C18.leaf, 0.26, -0.2, 0.5, 7, true, 0, PF_CURL);
      { const sd9 = FXR18(); fxs15(0.28, (e, k) => { for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + sd9 * 6 + k * 0.65, r = (0.28 + 0.95 * k) * R; sprite0(x + Math.cos(a) * r, y + 0.25 * k * R, z + Math.sin(a) * r, 0.14 * R * (1 - k * 0.4), i & 1 ? 1 : 0.72, i & 1 ? 0.78 : 1, i & 1 ? 0.9 : 0.48, 0.78 * (1 - k), false, 0); } }, { x, z }); }   /* crisp spiral pollen glints */
        },
        kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux * 2, fr18(1, 2.5), uz * 2, fr18(1, 1.6), 0.2, 0.12, C18.leaf, C18.leafEnd, a, 2.4, 1.8, 10, true, 0, PF_GND | PF_FLUT); },
        muzzle(x, y, z, ux, uy, uz, s) { for (let i = 0; i < 5; i++) { const an = i / 5 * TAU; vp18(x, y, z, ux * 2 + Math.cos(an) * 1.5, fr18(0, 1.2), uz * 2 + Math.sin(an) * 1.5, fr18(0.8, 1.3), 0.16, 0.1, C18.leaf, C18.leafEnd, 1, 2, 2, 10, true, 0, PF_GND | PF_FLUT); } sprite(x, y, z, 0.5 * s, 0.5, 1, 0.35, 0.5); }
      },
      shadow: {
        head(x, y, z, ux, uy, uz, a, s, sd) {
      const T = G.time * 6 + sd * 20;
      for (let i = 0; i < 3; i++) { const P = circ18(x, y, z, ux, uy, uz, 0.16 * s * Math.sin(T + i * 2.1), i * 2.1 + T * 0.3, _fr18); ori18(x, y, z, P[0] - ux * 1.5 * s, P[1] - uy * 1.5 * s, P[2] - uz * 1.5 * s, 0.09 * s, 0.2, 0.05, 0.3, 0.65 * a, true, 1); }   /* (tendrils) */
      sprite(x - ux * 0.3 * s, y - uy * 0.3 * s, z - uz * 0.3 * s, 0.8 * s, 0.12, 0.03, 0.18, 0.7 * a, true, sh18(7, sd + 0.5));
      sprite(x, y, z, 1.0 * s, 0.1, 0.02, 0.16, 0.8 * a, true, sh18(7, sd));
      sprite(x, y, z, 0.42 * s, 0.75, 0.35, 1, 0.9 * a); sprite(x, y, z, 0.17 * s, 0.03, 0, 0.06, 0.95 * a, true);   /* (a violet heart round a black eye) */
        },
    core(x, y, z, a, s, sd) {
      sprite(x, y, z, 1.05 * s, 0.1, 0.02, 0.16, 0.75 * a, true, sh18(7, sd || 0));
      sprite(x, y, z, 0.7 * s, 0.22, 0.05, 0.35, 0.8 * a, true);
      sprite(x, y, z, 0.3 * s, 0.6, 0.25, 0.95, 0.9 * a);
        },
    trail(x, y, z, q) {
      if (FXR18() < 0.6 * q) vp18(x, y, z, fr18(-0.4, 0.4), fr18(-0.3, 0.2), fr18(-0.4, 0.4), fr18(0.6, 0.9), 0.3, 0.8, C18.dark, C18.darkEnd, 0.6, 0.6, 1.2, 7, true, 0, PF_CURL);   /* (shadow sinks) */
      if (FXR18() < 0.3 * q) { const [dx, dy, dz] = out18(0.8); vp18(x + dx, y + dy, z + dz, -dx * 3, -dy * 3, -dz * 3, 0.26, 0.07, 0.02, C18.violet, null, 1, 0, 0, null, false); }   /* (motes pulled into it) */
        },
        hit(x, y, z, R, n) {
      for (let i = 0; i < n; i++) { const [dx, dy, dz] = out18(1.5 * R); vp18(x + dx, y + dy * 0.6, z + dz, -dx * 3.2, -dy * 2, -dz * 3.2, 0.36, 0.5 * R, 0.15, C18.dark, C18.darkEnd, 0.7, 0, 0, 7, true); }   /* darkness pulled in */
      for (let i = 0; i < n / 2; i++) { const [vx, vy, vz] = out18(fr18(4, 8) * R); vp18(x, y, z, vx, vy, vz, fr18(0.3, 0.55), 0.06, 0.02, C18.violet, C18.dark, 1, 2, 1, null, false, 0.04); }
      for (let i = 0; i < 4; i++) { const an = i / 4 * TAU + fr18(0, 1); vp18(x, y, z, Math.cos(an) * 2.5 * R, -0.5, Math.sin(an) * 2.5 * R, fr18(1, 1.5), 0.4 * R, 1.4 * R, C18.dark, C18.darkEnd, 0.5, 1, 1.6, 7, true, 0, PF_GND | PF_CURL); }   /* (then it spills out, low) */
      patch18(x, y, z, 1.1 * R, [0.16, 0.04, 0.22], 0.5, 2.5);
      { const sd9 = FXR18(); fxs15(0.22, (e, k) => { sprite0(x, y, z, (0.62 + 0.5 * k) * R, 0.88, 0.48, 1, 0.72 * (1 - k), false, sh18(5, sd9)); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + sd9 * 4, r0 = (1.15 - 0.75 * k) * R, r1 = Math.max(0.12 * R, r0 - 0.55 * R * (1 - k * 0.5)); ori18(x + Math.cos(a) * r0, y + 0.08 * Math.sin(a * 2), z + Math.sin(a) * r0, x + Math.cos(a) * r1, y, z + Math.sin(a) * r1, 0.042 * R, 0.72, 0.28, 1, 0.78 * (1 - k), false, 1); } }, { x, z }); }   /* sharp inward void needles + violet star */
        },
        kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux, fr18(0.2, 0.8), uz, fr18(0.6, 0.9), 0.3, 0.9, C18.dark, C18.darkEnd, 0.55 * a, 0.6, 1.2, 7, true, 0, PF_CURL); },
        muzzle(x, y, z, ux, uy, uz, s) { vp18(x, y, z, ux, 0.2, uz, 0.6, 0.3 * s, 0.9 * s, C18.dark, C18.darkEnd, 0.6, 0.5, 2, 7, true, 0, PF_CURL); for (let i = 0; i < 6; i++) { const [dx, dy, dz] = out18(0.7); vp18(x + dx, y + dy, z + dz, -dx * 3.5, -dy * 3.5, -dz * 3.5, 0.2, 0.06, 0.02, C18.violet, null, 1, 0, 0, null, false); } }
      },
      light: {
        core(x, y, z, a, s) {
      sprite(x, y, z, 1.5 * s, 1, 0.78, 0.3, 0.35 * a);
      sprite(x, y, z, 1.1 * s, 1, 0.86, 0.45, 0.9 * a, false, 5);
      sprite(x, y, z, 0.45 * s, 1, 0.97, 0.85, 0.8 * a);
        },
    trail(x, y, z, q) {
      if (FXR18() < 0.45 * q) vp18(x, y, z, fr18(-0.3, 0.3), fr18(-0.2, 0.3), fr18(-0.3, 0.3), fr18(0.35, 0.6), fr18(0.18, 0.3), 0.04, C18.glint, C18.warm, 1, 0, 4, 5, false);   /* (glints hang in the air) */
      if (FXR18() < 0.3 * q) vp18(x, y, z, fr18(-0.3, 0.3), fr18(0.3, 0.9), fr18(-0.3, 0.3), fr18(0.6, 1), 0.06, 0.02, C18.warm, null, 1, -0.4, 1, null, false);
        },
        hit(x, y, z, R, n) {
      const sd = FXR18();
      fxs15(0.38, (e, k) => { for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + sd * 3, L = (0.8 + 2.6 * k) * R * (i % 2 ? 0.7 : 1); beam(x, y, z, x + Math.cos(a) * L, y + Math.sin(a * 2 + sd) * 0.4 * R, z + Math.sin(a) * L, 0.09 * R, 1, 0.92, 0.6, 0.85 * (1 - k), 0, 1); } sprite(x, y, z, (1 + k) * R, 1, 0.9, 0.6, 0.6 * (1 - k)); }, { x, z });
      const g = terrainH(x, z); if (y - g < 3) fxs15(0.45, (e, k) => beam(x, g, z, x, g + (2 + 3 * k) * R, z, 0.35 * R * (1 - k), 1, 0.9, 0.6, 0.6 * (1 - k), 0, 1), { x, z });   /* (a pillar of light where it lands) */
      for (let i = 0; i < n / 2; i++) { const [vx, vy, vz] = out18(fr18(1.5, 4) * R); vp18(x, y, z, vx, vy, vz, fr18(0.4, 0.7), fr18(0.2, 0.35), 0.04, C18.glint, C18.warm, 1, 0, 3, 5, false); }
      for (let i = 0; i < n / 2; i++) { const [vx, vy, vz] = out18(fr18(1, 3) * R); vp18(x, y, z, vx, vy + 1, vz, fr18(0.8, 1.3), 0.07, 0.02, C18.warm, null, 1, -0.5, 1.2, null, false); }
      { const sd9 = FXR18(); fxs15(0.24, (e, k) => sprite0(x, y, z, (0.72 + 1.05 * k) * R, 1, 0.96, 0.76, 0.74 * (1 - k) * (1 - k), false, sh18(5, sd9)), { x, z }); }   /* crisp golden star prism glint */
      patch18(x, y, z, 1.2 * R, [1, 0.88, 0.55], 0.45, 0.9);
        },
        kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux, fr18(0.8, 2), uz, 0.45, 0.22, 0.04, C18.glint, C18.warm, a, 0, 2, 5, false); },
      },
      wind: {
    core(x, y, z, a, s, sd) {
      for (let i = 0; i < 2; i++) { const an = G.time * 12 + i * Math.PI + (sd || 0) * 6; sprite(x + Math.cos(an) * 0.22 * s, y + Math.sin(an) * 0.22 * s, z, 0.62 * s, 0.62, 0.94, 0.84, 0.48 * a, true, sh18(14, (sd || 0) + i * 0.5)); }
      sprite(x, y, z, 0.72 * s, 0.42, 0.78, 0.66, 0.26 * a, true); sprite(x, y, z, 0.55 * s, 0.72, 0.96, 0.88, 0.18 * a);
        },
    trail(x, y, z, q) {
      if (FXR18() < 0.6 * q) { const a = fr18(0, TAU); vp18(x + Math.cos(a) * 0.4, y + fr18(-0.4, 0.4), z + Math.sin(a) * 0.4, -Math.sin(a) * 9, fr18(-0.5, 0.5), Math.cos(a) * 9, fr18(0.15, 0.25), 0.032, 0.012, C18.gust, null, 0.72, 0, 1.5, null, false, 0.065); }   /* wind lines whipping round it */
      if (FXR18() < 0.28 * q) { const g = terrainH(x, z); if (y - g < 2) vp18(x, g + 0.12, z, fr18(-1.5, 1.5), fr18(0.6, 1.6), fr18(-1.5, 1.5), fr18(0.8, 1.3), 0.26, 0.95, C18.dust, C18.dustEnd, 0.34, 0.4, 1.2, 7, true, 0, PF_CURL); }   /* (it whips up dust when it skims the ground) */
        },
        hit(x, y, z, R, n) {
      for (let i = 0; i < 2 + n / 4; i++) { const a = fr18(0, TAU), v = fr18(2, 4.5) * R; vp18(x, y, z, Math.cos(a) * v, fr18(0, 1.4), Math.sin(a) * v, fr18(0.4, 0.6), 0.35 * R, 1.15 * R, C18.gust, C18.dust, 0.48, 0, 1.6, 14, true); }
      for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = 0.5 * R; vp18(x + Math.cos(a) * r, y, z + Math.sin(a) * r, -Math.sin(a) * 6 * R + Math.cos(a) * 1.5, fr18(1, 3), Math.cos(a) * 6 * R + Math.sin(a) * 1.5, fr18(0.3, 0.45), 0.036, 0.015, C18.gust, null, 0.68, 0, 1.2, null, false, 0.075); }
      for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + fr18(0, 1); vp18(x, y, z, Math.cos(a) * 4 * R, fr18(0, 0.6), Math.sin(a) * 4 * R, fr18(0.85, 1.3), 0.38 * R, 1.5 * R, C18.dust, C18.dustEnd, 0.34, 0.25, 2.0, 7, true, 0, PF_CURL); }
      { const sd9 = FXR18(); fxs15(0.22, (e, k) => { for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + sd9 * 5 + k * 0.9, r = (0.35 + 1.15 * k) * R; ori18(x + Math.cos(a) * r, y + 0.1 * k * R, z + Math.sin(a) * r, x + Math.cos(a + 0.45) * (r + 0.35 * R), y + 0.14 * k * R, z + Math.sin(a + 0.45) * (r + 0.35 * R), 0.045 * R * (1 - k * 0.4), 0.88, 1, 0.96, 0.72 * (1 - k), false, 1); } }, { x, z }); }   /* tapered slipstream wind arcs */
        },
        kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux * 3, fr18(0.3, 1.5), uz * 3, 0.45, 0.32, 0.8, C18.gust, C18.dust, 0.42 * a, 0, 1.2, 14, true); },
      },
      water: {
        core(x, y, z, a, s, sd) { sprite(x, y, z, 0.75 * s, 0.12, 0.42, 0.95, 0.6 * a, true); sprite(x, y, z, 0.62 * s, 0.35, 0.68, 1, 0.6 * a); for (let i = 0; i < 2; i++) { const an = G.time * 9 + i * Math.PI + sd * 6; sprite(x + Math.cos(an) * 0.35 * s, y + Math.sin(an) * 0.35 * s, z, 0.16 * s, 0.6, 0.85, 1, a, true, sh18(11, sd + i * 0.5)); } sprite(x - 0.08 * s, y + 0.08 * s, z, 0.14 * s, 1, 1, 1, 0.8 * a); },
    trail(x, y, z, q) {
      if (FXR18() < 0.6 * q) vp18(x, y, z, fr18(-0.6, 0.6), fr18(-0.2, 0.8), fr18(-0.6, 0.6), fr18(0.6, 0.9), fr18(0.1, 0.16), 0.08, C18.drop, C18.drop, 0.9, 11, 0.2, 11, true, 0, PF_SPLASH);   /* (drops fall and splash) */
      if (FXR18() < 0.2 * q) vp18(x, y, z, fr18(-0.3, 0.3), fr18(0, 0.3), fr18(-0.3, 0.3), fr18(0.6, 0.9), 0.18, 0.6, C18.foam, C18.foam, 0.2, 0, 1, 7, true);
        },
        hit(x, y, z, R, n) {
      for (let i = 0; i < n; i++) { const a = i / n * TAU + fr18(0, 0.4), v = fr18(1.5, 3.5) * R; vp18(x, y, z, Math.cos(a) * v, fr18(3.5, 7) * R, Math.sin(a) * v, fr18(0.9, 1.3), fr18(0.12, 0.2) * R, 0.08, C18.drop, C18.drop, 0.95, 13, 0.2, 11, true, 0, PF_SPLASH); }   /* a splash crown */
      for (let i = 0; i < 3; i++) { const a = fr18(0, TAU); vp18(x, y, z, Math.cos(a) * 1.6 * R, fr18(0.2, 0.8), Math.sin(a) * 1.6 * R, fr18(0.6, 1), 0.3 * R, 1.2 * R, C18.foam, C18.foam, 0.3, 0, 1.6, 7, true); }
      for (let i = 0; i < n / 2; i++) { const [vx, vy, vz] = out18(fr18(2, 5) * R); vp18(x, y, z, vx, vy + 1, vz, 0.5, 0.05, 0.02, C18.foam, null, 1, 8, 0.5, null, false, 0.03, PF_SPLASH); }
      const g = terrainH(x, z); if (y - g < 2.5) { if (g < -0.2) G.ripples.push({ x, y: -0.2, z, t: 0, life: 0.5, s: 1.5 * R }); else patch18(x, y, z, 1.2 * R, [0.1, 0.16, 0.24], 0.35, 3); }   /* (a ripple on water, a wet patch on land) */
      { const sd9 = FXR18(); fxs15(0.24, (e, k) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + sd9 * 4, r0 = (0.14 + 0.55 * k) * R, r1 = r0 + 0.48 * R * (1 - k * 0.5); ori18(x + Math.cos(a) * r0, y + (0.15 + 0.65 * k) * R, z + Math.sin(a) * r0, x + Math.cos(a) * r1, y + (0.55 + 0.35 * k) * R, z + Math.sin(a) * r1, 0.042 * R * (1 - k * 0.45), 0.82, 0.96, 1, 0.78 * (1 - k), false, 1); } }, { x, z }); }   /* crisp water crown spray needles */
        },
        kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux * 1.5, fr18(2.5, 4.5), uz * 1.5, 0.7, 0.14, 0.08, C18.drop, C18.drop, 0.9 * a, 12, 0.2, 11, true, 0, PF_SPLASH); },
      },
      earth: {
        head(x, y, z, ux, uy, uz, a, s, sd) {   /* (the rock itself is solid: PK.pebble.solid) */
      sprite(x - ux * 0.35 * s, y - uy * 0.35 * s, z - uz * 0.35 * s, 0.75 * s, 0.55, 0.45, 0.32, 0.3 * a, true, sh18(7, sd));
      for (let i = 0; i < 3; i++) { const P = circ18(x, y, z, ux, uy, uz, 0.36 * s, G.time * 7 + i * TAU / 3 + sd * 6, _fr18); sprite(P[0], P[1], P[2], 0.12 * s, 0.55, 0.43, 0.3, a, true, sh18(13, sd + i * 0.3)); }
        },
        core(x, y, z, a, s, sd) { for (let i = 0; i < 3; i++) { const an = G.time * 6 + i * TAU / 3 + sd * 6; sprite(x + Math.cos(an) * 0.4 * s, y + Math.sin(an * 1.7) * 0.15 * s, z + Math.sin(an) * 0.4 * s, 0.17 * s, 0.6, 0.47, 0.32, a, true, sh18(13, sd + i * 0.3)); } sprite(x, y, z, 0.6 * s, 0.45, 0.3, 0.16, 0.6 * a, true); sprite(x, y, z, 0.8 * s, 0.62, 0.5, 0.36, 0.22 * a, true, sh18(7, sd)); },
    trail(x, y, z, q) {
      if (FXR18() < 0.4 * q) vp18(x, y, z, fr18(-1, 1), fr18(0, 1.5), fr18(-1, 1), fr18(0.9, 1.4), fr18(0.07, 0.12), 0.07, C18.rock, C18.rockEnd, 1, 12, 0.3, 13, true, 0, PF_GND);   /* (grit falls and bounces) */
      if (FXR18() < 0.3 * q) vp18(x, y, z, fr18(-0.3, 0.3), fr18(-0.2, 0.2), fr18(-0.3, 0.3), fr18(0.9, 1.3), 0.2, 0.8, C18.earthDust, C18.dustEnd, 0.3, 0.4, 1, 7, true, 0, PF_CURL);
        },
        hit(x, y, z, R, n) {
      chunks18(x, y, z, R, Math.min(5, 2 + Math.round(n / 3)), 'rock', C18.rock, C18.rockEnd, 0, 0.22);   /* real rocks, tumbling */
      for (let i = 0; i < n / 2; i++) { const [vx, vy, vz] = out18(fr18(2.5, 6) * R); vp18(x, y, z, vx, vy + 3, vz, fr18(1, 1.6), fr18(0.08, 0.16) * R, 0.06, C18.rock, C18.rockEnd, 1, 13, 0.3, 13, true, 0, PF_GND); }
      for (let i = 0; i < 2 + n / 4; i++) { const a = fr18(0, TAU); vp18(x + Math.cos(a) * 0.4 * R, y + 0.2, z + Math.sin(a) * 0.4 * R, Math.cos(a) * 1.6 * R, fr18(0.5, 1.4), Math.sin(a) * 1.6 * R, fr18(1.3, 2), 0.52 * R, 2.0 * R, C18.earthDust, C18.dustEnd, 0.52, 0.2, 1.1, 7, true, 0, PF_CURL); }
      for (let i = 0; i < 4; i++) { const [vx, vy, vz] = out18(fr18(3.2, 6.5) * R); vp18(x, y + 0.1, z, vx, Math.abs(vy) + 1.8 * R, vz, fr18(0.45, 0.75), 0.095 * R, 0.04 * R, C18.rock, C18.rockEnd, 0.95, 16, 0.25, 13, true, 0, PF_GND); }   /* crisp fast stone splinters */
      scorch18(x, y, z, 0.9 * R);   /* (a small crater) */
        },
        kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux * 1.5, fr18(2, 4), uz * 1.5, 0.9, 0.14, 0.08, C18.rock, C18.rockEnd, a, 12, 0.3, 13, true, 0, PF_GND); if (FXR18() < 0.5) vp18(x, y, z, ux * 1.2, 0.8, uz * 1.2, 1, 0.3, 1.1, C18.earthDust, C18.dustEnd, 0.35 * a, 0, 1.2, 7, true); },
        muzzle(x, y, z, ux, uy, uz, s) { vp18(x, y, z, ux, 0.3, uz, 0.8, 0.25 * s, 0.8 * s, C18.earthDust, C18.dustEnd, 0.4, 0.3, 2, 7, true, 0, PF_CURL); for (let i = 0; i < 5; i++) vp18(x, y, z, ux * fr18(2, 4) + fr18(-1, 1), fr18(0.5, 2), uz * fr18(2, 4) + fr18(-1, 1), 1, 0.07, 0.05, C18.rock, C18.rockEnd, 1, 12, 0.3, 13, true, 0, PF_GND); }
      },
      arcane: {
        core(x, y, z, a, s) { sprite0(x, y, z, 0.7 * s, 0.7, 0.5, 1, 0.45 * a); sprite0(x, y, z, 0.28 * s, 0.95, 0.9, 1, 0.9 * a); },   /* (the calm v20 look the game has shown — moved here from; the v61 version it hid is deleted) */
        trail(x, y, z, q) { if (Math.random() < 0.5 * q) vp18(x, y, z, rnd(-0.6, 0.6), rnd(-0.4, 0.6), rnd(-0.6, 0.6), rnd(0.3, 0.5), rnd(0.08, 0.14), 0.02, C18.mote, C18.rune, 0.9, 0, 1, null, false); },   /* (the calm v20 look the game has shown — moved here from; the v61 version it hid is deleted) */
        hit(x, y, z, R, n) { for (let i = 0; i < n; i++) { const a = rnd(0, TAU), v = rnd(2, 4.5) * R; vp18(x, y, z, Math.cos(a) * v, rnd(-0.5, 2), Math.sin(a) * v, rnd(0.3, 0.5), rnd(0.1, 0.18), 0.02, C18.mote, C18.rune, 0.9, 0, 1.6, null, false); } vp18(x, y, z, 0, 0.35, 0, 0.65, 0.4 * R, 1.2 * R, C18.rune, C18.arc, 0.22, -0.2, 1.2, 7, true, 0, PF_CURL);
          { const sd9 = FXR18(); fxs15(0.22, (e, k) => { sprite0(x, y, z, (0.65 + 0.7 * k) * R, 0.95, 0.88, 1, 0.78 * (1 - k), false, sh18(5, sd9)); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + sd9 * 5, r0 = (0.18 + 0.45 * k) * R, r1 = r0 + 0.6 * R * (1 - k * 0.45); ori18(x + Math.cos(a) * r0, y, z + Math.sin(a) * r0, x + Math.cos(a) * r1, y + Math.sin(a * 2 + sd9) * 0.2 * R, z + Math.sin(a) * r1, 0.036 * R, i & 1 ? 0.55 : 0.92, i & 1 ? 0.9 : 0.62, 1, 0.82 * (1 - k), false, 1); } }, { x, z }); } },   /* sharp geometric mana star & needles */
        kick(x, y, z, ux, uz, a) { vp18(x, y, z, ux, fr18(0.5, 1.5), uz, 0.4, 0.14, 0.03, C18.mote, C18.rune, a, 0, 1, 5, false); },
      }
    };

    /* ===== one environment-effects route ===== */
    const EnvironmentFX18 = {
      element(el, col) { if (el === 'plain') return null; return el && VFX18[el] ? el : elOfCol18(col); },   /* ('plain' — a burst that is no spell: loot, chests, the fairies, a ward) */
      visible(x, z, range) { return near18(x, z, range === undefined ? VFX_D18 : range); },
      visual(fn) { const r0 = Math.random; Math.random = FXR18; try { return fn(); } finally { Math.random = r0; } },
      surfaceAt(x, y, z) {
        const g = groundAt(x, z, (y === undefined ? terrainH(x, z) : y) + 3);
        if ((typeof wet88 === 'function' && wet88(x, z)) || g < -0.18) return 'water';
        const b = biomeAt(x, z, g);
        if (b === B_FROST) return 'snow';
        if (b === B_MEADOW || b === B_BLOSSOM || b === B_AUTUMN) return 'grass';
        return 'stone';
      },
      reaction(el, x, y, z, R, ux, uz) {
        const g = groundAt(x, z, y + 3); if (y - g > 2.5) return;
        const sf = this.surfaceAt(x, y, z), a = 0.26 + 0.18 * Math.min(2, R || 1), dx = ux || 0, dz = uz || 0;
        if (sf === 'water') {
          if (el === 'fire') { VFX18.water.kick(x, g + 0.08, z, dx, dz, a); VFX18.fire.kick(x, g + 0.12, z, dx, dz, a * 0.55); }
          else if (el === 'frost' || el === 'storm' || el === 'light' || el === 'wind') VFX18[el].kick(x, g + 0.08, z, dx, dz, a);
          else VFX18.water.kick(x, g + 0.08, z, dx, dz, a);
        } else if (sf === 'snow') VFX18.frost.kick(x, g + 0.08, z, dx, dz, a);
        else if (sf === 'grass') VFX18.nature.kick(x, g + 0.08, z, dx, dz, a);
        else if (el === 'earth' || el === 'fire' || el === 'storm') VFX18.earth.kick(x, g + 0.08, z, dx, dz, a * 0.8);
      },
      impact(o) {
        o = o || {}; const el = this.element(o.element, o.color), x = o.x, y = o.y, z = o.z, range = o.range === undefined ? VFX_D18 : o.range;
        if (!this.visible(x, z, range)) return false;
        return this.visual(() => {
          if (o.base) burst0(x, y, z, o.color, o.base.n, o.base.spd, o.base.life, o.base.size, o.base.grav);
          if (el) {
            const R = o.radius === undefined ? 1 : o.radius, n = o.count === undefined ? 10 : o.count, c = ELEM[el] && ELEM[el].col;
            if (o.flash !== false && c) { fxs15(0.24, (e, k) => { sprite(x, y, z, (1.0 + 1.8 * k) * R, c[0], c[1], c[2], (1 - k)); sprite(x, y, z, (0.5 + 0.5 * k) * R, 1, 1, 1, (1 - k) * (1 - k)); if (k < 0.4) sprite0(x, y, z, (1.7 - k) * R, 1, 0.97, 0.9, 0.9 * (1 - k / 0.4), false, sh18(5, e.sd)); }, { x, z, sd: FXR18() }); flash(x, y + 0.3, z, 5 * R, c, 1.1); }   /* (v2.18: bigger and brighter, a star's pop, its light on what is round it) */
            VFX18[el].hit(x, y, z, R, n); if (o.surface !== false) this.reaction(el, x, y, z, R, o.ux, o.uz); if (o.flash !== false) wave18(x, y, z, R, el);
          }
          if (o.sound) sfx(o.sound, o.soundAt || { x, y, z });
          if (o.extraSounds) for (const q of o.extraSounds) sfx(q, o.soundAt || { x, y, z });
          return true;
        });
      },
      call(kind, o) {
        o = o || {}; const el = this.element(o.element, o.color), V = el && VFX18[el]; if (!V || !V[kind] || !this.visible(o.x, o.z, o.range)) return false;
        return this.visual(() => { V[kind].apply(V, o.args || []); if (o.sound) sfx(o.sound, o.soundAt || { x: o.x, y: o.y, z: o.z }); return true; });
      },
      cast(o) { return this.call('muzzle', o); }, head(o) { return this.call('head', o); }, core(o) { return this.call('core', o); }, trail(o) { return this.call('trail', o); }, kick(o) { return this.call('kick', o); },
      footstep(m, x, y, z, sp) {
        if (!m || G.paused || !(sp > 2.5) || !this.visible(x, z, m.isPlayer ? 36 : 28)) return;
        const sf = this.surfaceAt(x, y, z), el = sf === 'water' ? 'water' : sf === 'snow' ? 'frost' : sf === 'grass' ? 'nature' : null;
        if (el) this.kick({ element: el, x, y: groundAt(x, z, y + 1) + 0.06, z, range: 36, args: [x, groundAt(x, z, y + 1) + 0.06, z, -(m.vel.x || 0) * 0.06, -(m.vel.z || 0) * 0.06, 0.2] });
      },
      land(m) {
        if (!m) return; const x = m.pos.x, y = m.pos.y + 0.08, z = m.pos.z, sf = this.surfaceAt(x, y, z), el = sf === 'water' ? 'water' : sf === 'snow' ? 'frost' : sf === 'grass' ? 'nature' : 'earth';
        this.impact({ element: el, x, y, z, radius: 0.55, count: 6, range: 48, flash: false, surface: false, sound: m.dist < 40 ? 'land' : null, soundAt: m.pos });
      }
    };

    /* steel sparks — Metal is no longer an element */
    /* a wave with no element: dust where it meets the ground, a soft mote in the air */
    function kick18(x, y, z, ux, uz, a) {
      if (y - terrainH(x, z) < 1.2) vp18(x, y, z, ux * 1.4, fr18(0.4, 1.2), uz * 1.4, fr18(0.7, 1), 0.3, 1.0, C18.dust, C18.dustEnd, 0.32 * a, 0, 1.4, 7, true, 0, PF_CURL);
      else vp18(x, y, z, ux, 0.5, uz, 0.4, 0.12, 0.03, W18, null, 0.8 * a, 0, 1, null, false);
    }
    
    /* ---------- projectiles: the plain bolts are drawn by their element alone; other spells keep their own look ---------- */
    const BOLT18 = { bolt: 1, firebolt: 1, shard: 1, spark: 1, thorn: 1, windblade: 1, jet: 1, pebble: 1 };
    function dir18(p) { const v = hyp3(p.vx, p.vy, p.vz) || 1; return [p.vx / v, p.vy / v, p.vz / v]; }
    function boltS18(p) { return clamp((p.r || 0.3) / 0.3, 0.7, 2.2) * 1.25 * (p.big ? 1.35 : 1); }
    function projTrail(p, dt) { trail81(p, () => { if (!p.st79) projTrailBase(p, dt); }); }   /* (a left click's bolt draws its own trail) */
    function projTrailBase(p, dt) {
      FXS = p.vs || 1;
      const E = els18(p), bolt = BOLT18[p.k] && E.length, near = near18(p.x, p.z, VFX_D18);
      if (!bolt) {
        const x = p.x, y = p.y, z = p.z, c = p.col;
        if (p.defl) { if (Math.random() < 0.6) part(x, y, z, 0, 0, 0, 0.25, 0.13, 0.02, c[0], c[1], c[2], 0.8, 0, 0); }
        else if (PK[p.k] && PK[p.k].trail) PK[p.k].trail(p, dt);
        else switch (p.k) {
          case 'fireball': { part(x, y, z, rnd(-1, 1), rnd(0, 1.5), rnd(-1, 1), rnd(0.25, 0.55), 0.6, 0.08, 1, rnd(0.35, 0.65), 0.1, 1, -2, 1); if (Math.random() < 0.25) part(x, y, z, rnd(-0.5, 0.5), rnd(0.5, 1.5), rnd(-0.5, 0.5), 0.8, 0.35, 0.9, 0.25, 0.22, 0.24, 0.4, -0.5, 1, true); break; }
          case 'ember': part(x, y, z, rnd(-0.5, 0.5), rnd(0, 1), rnd(-0.5, 0.5), rnd(0.2, 0.4), 0.28, 0.05, 1, rnd(0.45, 0.7), 0.15, 1, -1, 1); break;
          case 'missile': part(x, y, z, rnd(-0.4, 0.4), rnd(-0.4, 0.4), rnd(-0.4, 0.4), 0.35, 0.22, 0.02, c[0], c[1], c[2], 1, 0, 2); break;
          default: if (Math.random() < 0.75) part(x, y, z, rnd(-0.6, 0.6), rnd(-0.6, 0.6), rnd(-0.6, 0.6), 0.32, p.k === 'shard' ? 0.15 : 0.2, 0.02, c[0], c[1], c[2], 1, 0, 2);
        }
      }
      else if (p.defl) { if (near && FXR18() < 0.6) vp18(p.x, p.y, p.z, 0, 0, 0, 0.25, 0.13, 0.02, p.col, null, 0.8, 0, 0); }
      if (p.lv >= 3 && !p.defl && near && FXR18() < 0.5) vp18(p.x, p.y, p.z, fr18(-0.6, 0.6), fr18(-0.6, 0.6), fr18(-0.6, 0.6), 0.3, 0.16, 0.02, [1, 0.92, 0.65], null, 1, 0, 1);   /* (a rare scroll's spark) */
      if (!p.defl && !(p.wait > 0) && near && E.length) {
        const [ux, uy, uz] = dir18(p), el = E.length > 1 && FXR18() < 0.5 ? E[1] : E[0], V = VFX18[el];
        if (!p.mz18 && p.owner && p.owner.dist < VFX_D18) { p.mz18 = 1; if (!p.owner.isMon) pulse949(p.owner, el); else if (V.muzzle) EnvironmentFX18.cast({ element: el, x: p.x, y: p.y, z: p.z, range: VFX_D18, args: [p.x, p.y, p.z, ux, uy, uz, Math.min(1.6, boltS18(p))] }); }   /* (a mage's cast pulses its weapon — no flash at the hand; a monster's keeps its flash) */
        EnvironmentFX18.trail({ element: el, x: p.x, y: p.y, z: p.z, range: VFX_D18, args: [p.x, p.y, p.z, vq18() * Math.min(1, dt * 60) * (bolt ? 1 : 0.7), ux, uy, uz] });
      }
      FXS = 1;
    }
    function drawProj(p) {
      if (p.st79) { if (!(p.wait > 0)) look79(p); return; }   /* a left click's bolt: its step's look */
      if (p.wait > 0) return;
      FXS = p.vs || 1;
      const E = els18(p), near = near18(p.x, p.z, VFX_D18), a = p.defl ? 0.55 : 1;
      if (p.sd18 === undefined) p.sd18 = FXR18();
      if (BOLT18[p.k] && E.length) {
        const [ux, uy, uz] = dir18(p), s = boltS18(p);
        if (near) { EnvironmentFX18.head({ element: E[0], x: p.x, y: p.y, z: p.z, range: VFX_D18, args: [p.x, p.y, p.z, ux, uy, uz, a, s, p.sd18] }); if (E[1] && E[1] !== E[0]) EnvironmentFX18.core({ element: E[1], x: p.x, y: p.y, z: p.z, range: VFX_D18, args: [p.x, p.y, p.z, 0.6 * a, 0.7 * s, p.sd18 + 0.5] }); }
        else { const c = p.col; sprite(p.x, p.y, p.z, 0.7 * s, c[0], c[1], c[2], a); sprite(p.x, p.y, p.z, 0.3 * s, 1, 1, 1, a); }   /* (far away: a bright point in its colour) */
      } else {
        const c = p.col, x = p.x, y = p.y, z = p.z, pk = PK[p.k];
        if (pk && pk.draw) pk.draw(p, x, y, z, a);
        else switch (p.k) {
          case 'ember': sprite(x, y, z, 0.42, 1, 0.6, 0.2, a); sprite(x, y, z, 0.18, 1, 0.95, 0.7, a); break;
          case 'fireball': sprite(x, y, z, 1.0, 1, 0.5, 0.12, a); sprite(x, y, z, 0.45, 1, 0.95, 0.7, a); break;
          case 'missile': sprite(x, y, z, 0.42, c[0], c[1], c[2], a); sprite(x, y, z, 0.16, 1, 1, 1, a); break;
          default: sprite(x, y, z, 0.62, c[0], c[1], c[2], 0.95 * a); sprite(x, y, z, 0.24, 1, 1, 1, a); beam(x, y, z, x - p.vx * 0.03, y - p.vy * 0.03, z - p.vz * 0.03, 0.16, c[0], c[1], c[2], 0.8 * a, 0, 0);
        }
        if (near && E.length) {
          const s = clamp((p.r || 0.3) / 0.3, 0.7, 2.2) * 1.25;
          EnvironmentFX18.core({ element: E[0], x: p.x, y: p.y, z: p.z, range: VFX_D18, args: [p.x, p.y, p.z, a, s, p.sd18] });
          if (E[1] && E[1] !== E[0]) EnvironmentFX18.core({ element: E[1], x: p.x, y: p.y, z: p.z, range: VFX_D18, args: [p.x, p.y, p.z, 0.6 * a, 0.75 * s, p.sd18 + 0.5] });   /* a spell of two elements wears both */
        }
      }
      if (p.lv >= 3 && !p.defl) sprite(p.x, p.y, p.z, 0.3, 1, 0.97, 0.8, 0.8);
      FXS = 1;
    }
    /* ---------- impacts: a burst in an element's own colour becomes that element (a few glowing dots stay as its spark) ---------- */
    function burst18(x, y, z, col, n, spd, life, size, grav, element) {
      n = Math.max(1, Math.round(n * 0.5));   /* (half as many) */
      const el = n >= 4 && EnvironmentFX18.element(element, col);
      if (!el || !near18(x, z, VFX_D18)) return burst0(x, y, z, col, n, spd, life, size, grav);
      const R = (clamp(size / 0.18, 0.6, 2.2) * 0.5 + (spd || 4) / 12) * 1.4;
      EnvironmentFX18.impact({ element: el, color: col, x, y, z, radius: R, count: Math.max(6, Math.round(n * 0.9 * vq18())), range: VFX_D18,
        base: { n: Math.ceil(n * 0.45), spd, life, size, grav } });
    }
    function burst(x, y, z, col, n, spd, life, size, grav, element) { return EnvironmentFX18.visual(() => burst18(x, y, z, col, n, spd, life, size, grav, element)); }   /* (a burst is only seen — the look dice: DICE83) */
    
    /* ---------- shock rings become waves: crisp 3D expanding shockwave rings (when shock99) plus elemental edge kicks ---------- */
    function ringWave18(r) {
      const k = clamp(r.t / r.life, 0, 1), far = r.far99 || VFX_D18;
      if (!near18(r.x, r.z, far)) return;
      const e = r.shock99 ? 0.14 + 0.86 * Math.pow(k, 0.68) : 0.3 + k, R = r.R * e, c = r.col || [1, 1, 1];
      if (r.shock99 && typeof RINGQ15 !== 'undefined' && RINGQ15.length < 400 && (typeof inFrust99 !== 'function' || inFrust99(r.x, r.y + 0.25, r.z, R + 1))) {
        const a = Math.min(0.85, 0.78 * (1 - k) * (1 - 0.38 * k));
        const ry = r.y + (r.hy99 || 0.12);
        if (a > 0.015) RINGQ15.push(r.x, ry, r.z, Math.max(0.35, R), c[0], c[1], c[2], a);
        if (r.dbl99 && k < 0.78 && RINGQ15.length < 392) {
          const k2 = k / 0.78, a2 = Math.min(0.75, 0.56 * (1 - k2));
          if (a2 > 0.02) RINGQ15.push(r.x, ry + 0.05, r.z, Math.max(0.3, R * 0.72), Math.min(1, c[0] * 1.12 + 0.1), Math.min(1, c[1] * 1.12 + 0.08), Math.min(1, c[2] * 1.1 + 0.06), a2);
        }
      }
      if (!tick18(r) || FXR18() < (r.shock99 ? 0.3 : 0.5)) return;
      if (r.el18 === undefined) r.el18 = elOfCol18(c);
      const K = r.el18 ? VFX18[r.el18].kick : kick18, an = fr18(0, TAU); K(r.x + Math.cos(an) * R, r.y + 0.1, r.z + Math.sin(an) * R, Math.cos(an), Math.sin(an), (1 - k) * (r.shock99 ? 0.75 : 0.5));
    }
    /* ---------- each element's mark: the shape it is drawn with (the effect shader's), its colour, see-through (1) or glowing ----------
   (an impact's wave swells from it; a cast flashes it at the weapon, shotPulse844 — Arcane has none since v2.9: no circles) */
const WAVE18 = { fire: [15, [1, 0.55, 0.15]], frost: [8, [0.8, 0.94, 1]], storm: [5, [1, 0.95, 0.65]], nature: [14, [0.5, 0.95, 0.35]],
  shadow: [15, [0.16, 0.04, 0.24], 1], light: [4, [1, 0.92, 0.62]], wind: [14, [0.86, 1, 0.95]], water: [15, [0.45, 0.75, 1]], earth: [15, [0.5, 0.38, 0.26], 1] };
function wave18(x, y, z, R, el) {   /* the wave: it swells and fades in a third of a second */
  const W = WAVE18[el]; if (!W) return; const sh = sh18(W[0], FXR18()), c = W[1], ab = !!W[2];
  fxs15(0.3, (e, k) => sprite0(x, y, z, (0.35 + 0.85 * Math.sqrt(k)) * R, c[0], c[1], c[2], (ab ? 0.6 : 0.7) * (1 - k) * (1 - k), ab, sh), { x, z });
}
/* ---------- lightning: a forked, flickering bolt ---------- */
    function bolt18(b) {   /* lightning: a jagged white-hot core in a wide glow, a short fork now and then */
      const a = (1 - b.t / b.life) * (0.8 + 0.2 * FXR18()), P = b.pts, R = mulberry32(b.seed + Math.floor(G.time * 30)), w = (b.w || 1) * 0.7;
      const C = b.dark ? [0.72, 0.28, 0.85] : b.cold ? [0.6, 0.9, 1] : [1, 0.85, 0.3];
      for (let i = 0; i + 5 < P.length; i += 3) {
        const x0 = P[i], y0 = P[i + 1], z0 = P[i + 2], x1 = P[i + 3], y1 = P[i + 4], z1 = P[i + 5], L = hyp3(x1 - x0, y1 - y0, z1 - z0), n = Math.max(2, Math.ceil(L / 3.5)), j = Math.min(0.7, L * 0.04);
        let px = x0, py = y0, pz = z0;
        for (let k = 1; k <= n; k++) {
      const t = k / n, jj = k === n ? 0 : j, qx = lerp(x0, x1, t) + (R() - 0.5) * 2 * jj, qy = lerp(y0, y1, t) + (R() - 0.5) * 2 * jj, qz = lerp(z0, z1, t) + (R() - 0.5) * 2 * jj;
      beam(px, py, pz, qx, qy, qz, (0.58 - 0.18 * t) * w, C[0], C[1], C[2], 0.38 * a, 0, 0); beam(px, py, pz, qx, qy, qz, (0.14 - 0.04 * t) * w, 1, 1, 0.95, a, 0, 0);
      if (k < n && R() < 0.35) { const fx = qx + (R() - 0.5) * L * 0.3, fy = qy - R() * L * 0.15, fz = qz + (R() - 0.5) * L * 0.3; beam(qx, qy, qz, fx, fy, fz, 0.22 * w, C[0], C[1], C[2], 0.3 * a, 0, 0); beam(qx, qy, qz, fx, fy, fz, 0.06 * w, 1, 1, 0.95, 0.75 * a, 0, 0); }
      px = qx; py = qy; pz = qz;
        }
      }
    }
    
    /* the frost shard and the thorn have real bodies (lit, shadowed, in the opaque pass) */
    SOLID15.push(far => {
      for (const p of G.proj) {
        if ((p.k !== 'shard' && p.k !== 'thorn') || p.wait > 0) continue;
        const dx = p.x - cam.x, dz = p.z - cam.z; if (dx * dx + dz * dz > far * far * 0.25) continue;
        const v = hyp3(p.vx, p.vy, p.vz) || 1, s = boltS18(p) * (p.vs || 1), ux = p.vx / v, uy = p.vy / v, uz = p.vz / v; qUp16(ux, uy, uz, Q15);
        if (p.k === 'shard') inst15('shard', p.x - ux * 0.25 * s, p.y - uy * 0.25 * s, p.z - uz * 0.25 * s, 0.42 * s, Q15, 0.78, 0.93, 1, 0.45, 0.8, 1, 0.8);
        else inst15('spike', p.x - ux * 0.4 * s, p.y - uy * 0.4 * s, p.z - uz * 0.4 * s, 0.5 * s, Q15, 0.36, 0.5, 0.14, 0.2, 0.3, 1, 0.3);
      }
    });
    
    /* v61 → a spell cast on yourself rises round you in its element */
    function aura18(m, el) {
      const V = VFX18[el]; if (!V) return; const x = m.pos.x, y = m.pos.y, z = m.pos.z;
      for (let i = 0; i < 9; i++) { const a = fr18(0, TAU), r = fr18(0.2, 0.8); V.kick(x + Math.cos(a) * r, y + 0.15, z + Math.sin(a) * r, Math.cos(a) * 1.2, Math.sin(a) * 1.2, 1); }
      for (let i = 0; i < 5; i++) { const a = fr18(0, TAU); V.trail(x + Math.cos(a) * 0.5, y + fr18(0.3, 1.7), z + Math.sin(a) * 0.5, 1, 0, 1, 0); }
    }
//# sourceURL=game/6-spells/0450_v18_spell-effects-shape-element-and.js
