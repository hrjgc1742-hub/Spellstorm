/* ===== 1990_v89_worldfx.js · 5 World ===== */ 'use strict';
/* ===== WorldFX: spells borrow the world ===== */

const WFX89 = { clouds: [], rip: [], gust: [], squall: [], pulse: [], timed: [], adopted: new Map(), stamp: 0, pe: 0, pf: 1,
  ripU: new Float32Array(24), gustU: new Float32Array(16), PALE: [0.74, 0.76, 0.82] };
const WFXR89 = rng89(8989);   /* (WorldFX's own dice) */
const wr89 = (a, b) => a + WFXR89() * (b - a);
/* a game function that rolls Math.random (a scar, a floe, a sound) — rolled on WorldFX's dice */
function lookDice89(fn, a, b, c, d, e) { const R0 = Math.random; Math.random = WFXR89; try { return fn(a, b, c, d, e); } finally { Math.random = R0; } }
/* a particle (vp18's, on WorldFX's dice) */
function vp89(x, y, z, vx, vy, vz, life, s0, s1, c, c2, a, grav, drag, sh, alpha, st, fl) {
  if (PS.length >= PCAP || (alpha && PSA >= PACAP)) return;
  const p = newP63(); p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.t = 0; p.life = life; p.s0 = s0 * FXS; p.s1 = s1 * FXS; p.r = c[0]; p.g = c[1]; p.b = c[2]; p.c2 = c2 || null; p.a = alpha ? a : a * FXI;
  p.grav = grav || 0; p.drag = drag || 0; p.al = alpha ? 1 : 0; p.sh = sh === null || sh === undefined ? undefined : sh18(sh, WFXR89()); p.st = st || 0; p.f = fl === undefined ? (grav >= 5 ? PF_GND : 0) : fl;
  p.ph = WFXR89() * TAU; p.gy = undefined; p.rest = 0; PS.push(p); if (alpha) PSA++;
}
function wfxLive89() { return WFX89.clouds.length > 0 || WFX89.adopted.size > 0; }
const onIsle89 = () => inGame() || G.state === 'prev';   /* (water and ground: the island's, in a match or the spell preview) */

/* ---------- CLOUDS: the sky's cells each effect gathers (v88.2 / v88.3's numbers) ---------- */
const CLOUD89 = {
  tstorm88: { c: () => SKY882.thunder, R: E => E.R * 2 + 8, alt: E => E.y + SKY882.altT, k: E => clamp(Math.min(E.t * 1.5, (E.dur + 0.8 - E.t) * 1.2), 0, 1) },
  iceF89: { c: () => SKY882.snow, R: E => E.R * 1.6 + 8, alt: E => E.y + 32, k: E => 0.9 * clamp(Math.min(E.t * 1.5, E.end ? 1 - (E.t - E.end) / 1.6 : 1), 0, 1) },
  wrain88: { c: () => SKY882.wet, R: Z => Z.R * 1.3 + 6, alt: Z => Z.y + SKY882.altR, k: Z => 0.92 * clamp(Math.min(Z.t * 1.2, Z.life - Z.t), 0, 1), wet: true },
  tor78: { c: E => (E.fire19 || 0) > 0.5 ? SKY882.ember : [0.24, 0.27, 0.34], em: E => E.fire19 || 0, R: E => (E.R1 || E.R || 6) * 2.8 + 10, alt: E => E.y + WND78.tor.vh + 2, k: E => 0.78 * clamp(Math.min(E.t * 1.2, (E.dur - E.t) * 1.0), 0, 1) },
  timed89: { c: o => o.c, R: o => o.R, alt: o => o.y + 34, k: o => clamp(Math.min(o.t * 1.5, (o.dur - o.t) * 1.2), 0, 1) }
};
SKY882.ember = [0.3, 0.14, 0.1];
function tint89(t) { return typeof t === 'string' ? (SKY882[t] || SKY882.thunder) : Array.isArray(t) ? t : null; }
function claim89(o, opt) {
  const D = CLOUD89[o.k]; if (!D) return null;
  const rad = opt.radius || 35;
  /* a fading cloud nearby is taken over (it drifts across); one another spell holds is left to it */
  let c = null, bd = rad;
  for (const q of WFX89.clouds) if (q.rel) { const d = hyp(q.x - o.x, q.z - o.z); if (d < bd) { bd = d; c = q; } }
  if (!c) { c = { x: o.x, z: o.z, R: 1, alt: D.alt(o) + 6, col: D.c(o).slice(), k: 0, ang: 0 }; WFX89.clouds.push(c); }
  Object.assign(c, { o, D, rel: 0, drift: c.k > 0.01, swell: opt.swell || 1, lowerY: opt.lowerY || 0, spin: opt.spin || 0, tint: tint89(opt.tint), wet: !!D.wet, ember: D.ember || opt.ember || 0 });
  return c;
}
function release89(c) { if (!c || c.rel) return; c.rel = G.time; c.k0 = c.k; c.alt0 = c.alt; c.R0 = c.R; }
function cloudTick89(dt) {
  const L = WFX89.clouds;
  for (let i = L.length - 1; i >= 0; i--) {
    const c = L[i];
    if (!c.rel) {
      const o = c.o, D = c.D, k = dt > 0 ? Math.min(1, dt * 2.5) : 0;
      if (c.drift) { c.x += (o.x - c.x) * k; c.z += (o.z - c.z) * k; if (hyp(o.x - c.x, o.z - c.z) < 1) c.drift = false; } else { c.x = o.x; c.z = o.z; }
      c.R = D.R(o) * c.swell; c.alt = D.alt(o) - c.lowerY; c.k = D.k(o); if (D.em) c.ember = D.em(o);   /* (a firenado's cloud glows from below: v2.19) */
      const tc = c.tint || D.c(o); for (let j = 0; j < 3; j++) c.col[j] += (tc[j] - c.col[j]) * Math.min(1, dt * 4 + (c.k < 0.05 ? 1 : 0));
    } else {   /* released: fades, rises back to the sky's height and pales (1.6 s) */
      const f = clamp((G.time - c.rel) / 1.6, 0, 1);
      c.k = c.k0 * (1 - f); c.alt = c.alt0 + c.lowerY * f; c.R = c.R0 * (1 - 0.25 * f); c.spin *= Math.exp(-2 * dt);
      for (let j = 0; j < 3; j++) c.col[j] += (WFX89.PALE[j] - c.col[j]) * Math.min(1, dt * 2);
      if (f >= 1 || c.k <= 0.005) { L.splice(i, 1); continue; }
    }
    c.ang += c.spin * dt;
  }
}

/* ---------- WATER ---------- */
function water89(x, z, y) { return onIsle89() && terrainH(x, z) < -0.3 && groundAt(x, z, (y === undefined ? 1 : y) + 1) < 0.15; }
function ripple89(x, z, R, s, life) {
  const L = WFX89.rip; if (L.length >= 24) L.shift();
  L.push({ x, z, R: clamp(R || 4, 1, 40), s: clamp(s === undefined ? 0.8 : s, 0.05, 0.999), t0: G.time, life: life || 3.2 });
}
function steam89(x, z, n) {
  if (!see16(x, z, 140)) return; n = Math.round((n || 10) * vq18());
  for (let i = 0; i < n; i++) vp89(x + wr89(-1.2, 1.2), 0.35, z + wr89(-1.2, 1.2), wr89(-0.6, 0.6), wr89(1.4, 3.2), wr89(-0.6, 0.6), wr89(1.4, 2.4), 0.5, 2.2, [0.86, 0.88, 0.9], [0.95, 0.96, 0.98], 0.42, -0.25, 1.4, null, true);
}
function spray89(x, z, n, up) {
  if (!see16(x, z, 140)) return; n = Math.round((n || 12) * vq18());
  for (let i = 0; i < n; i++) { const a = wr89(0, TAU), s = wr89(1.5, 4.5); vp89(x + Math.sin(a) * 0.8, 0.3, z + Math.cos(a) * 0.8, Math.sin(a) * s, wr89(3, up || 7), Math.cos(a) * s, wr89(0.6, 1.1), 0.16, 0.08, [0.72, 0.88, 0.98], [0.9, 0.97, 1], 0.75, 9, 0.4, null, false, 0, PF_SPLASH); }
}
function floe89(x, z, R) {
  R = clamp(R, 2.5, 5.5);
  for (const f of FLOE48) if (hyp(f.x - x, f.z - z) < f.R) { f.t = Math.min(f.t, 1); return null; }
  if (FLOE48.length >= 12) { const o = FLOE48.shift(); removeCol(o.col); }
  const f = { x, z, R, t: 0, life: 16, a: WFXR89() * TAU, wfx89: 1 };
  f.col = addCol({ t: 1, x, z, hw: R * 0.8, hd: R * 0.8, cs: Math.cos(f.a), sn: Math.sin(f.a), top: 0.12, bot: -1.4, dyn: true, walk: true, ice48: true });
  FLOE48.push(f);
  if (see16(x, z, 120)) { for (let i = 0; i < 10 * vq18(); i++) vp89(x + wr89(-R, R) * 0.6, 0.3, z + wr89(-R, R) * 0.6, wr89(-1, 1), wr89(1, 3), wr89(-1, 1), wr89(0.4, 0.8), 0.22, 0.1, [0.8, 0.93, 1], null, 0.8, 6, 0.6); lookDice89(sfx, 'frost', { x, y: 0, z }); }
  return f;
}
function melt89(f) { if (see16(f.x, f.z, 100)) for (let i = 0; i < 8 * vq18(); i++) vp89(f.x + wr89(-f.R, f.R) * 0.5, 0.2, f.z + wr89(-f.R, f.R) * 0.5, wr89(-1, 1), wr89(0.6, 2), wr89(-1, 1), wr89(0.4, 0.7), 0.2, 0.08, [0.75, 0.9, 1], null, 0.7, 5, 0.5); }

/* ---------- TERRAIN ---------- */
function gcol89(x, y, z) { return typeof NZ !== 'object' || !NZ.g ? [0.52, 0.5, 0.47] : groundColor(x, y, z, 1); }   /* (the Academy: its flagstones) */
function dust89(x, y, z, n, s) {
  if (!see16(x, z, 140)) return; const c = gcol89(x, y, z), c2 = mixc(c, [0.8, 0.78, 0.72], 0.35); n = Math.round((n || 10) * vq18()); s = s || 1;
  for (let i = 0; i < n; i++) { const a = wr89(0, TAU), v = wr89(1, 3.5) * s; vp89(x + Math.sin(a) * 0.6 * s, y + 0.3, z + Math.cos(a) * 0.6 * s, Math.sin(a) * v, wr89(0.8, 2.6) * s, Math.cos(a) * v, wr89(0.9, 1.6), 0.5 * s, 1.9 * s, c, c2, 0.5, 0.6, 1.2, null, true); }
}
function bloom89(x, z, R) {
  if (!onIsle89()) return;
  lookDice89(scar48, x, z, R, 'bloom', 30);
  if (!see16(x, z, 140)) return; const C = [[1, 0.72, 0.86], [1, 0.95, 0.98], [1, 0.9, 0.42], [0.85, 0.7, 1]];
  for (let i = 0; i < 26 * vq18(); i++) { const a = wr89(0, TAU), r = Math.sqrt(WFXR89()) * R, c = C[(WFXR89() * C.length) | 0]; vp89(x + Math.sin(a) * r, terrainH(x, z) + wr89(1.5, 4), z + Math.cos(a) * r, wr89(-0.5, 0.5), wr89(-0.2, 0.4), wr89(-0.5, 0.5), wr89(2.5, 4), 0.14, 0.12, c, null, 0.95, 0.9, 0.9, null, false, 0, PF_FLUT | PF_GND); }
}
function gust89(o, R, s, life, rise, fade) { const g = { o: o && o.k ? o : null, x: o.x, z: o.z, R, s, t0: G.time, life: life || 0, rise: rise || 0.8, fade: fade || 1.2 }; WFX89.gust.push(g); if (WFX89.gust.length > 8) WFX89.gust.shift(); return g; }

/* ---------- SNOW on the ground (Rodzell, 30 Nov: Ice's charge "splash ice or snow field into the place of hit, a bit) ---------- */
const SNOW949 = [0.88, 0.94, 1];
function snowLit949() { const c = TOD.sc, k = TOD.sk; return clamp(0.62 * (c[0] + c[1] + c[2]) / 3 + 1.05 * (k[0] + k[1] + k[2]) / 3, 0.3, 1); }
function snowCover949(E, x, y, z, R, a, key, sd) {   /* (0.625 m a cell within 45 m of the camera — at 1.25 m the ground showed through every cell's edge up close: a white…) */
  const fine = hyp(x - cam.x, z - cam.z) < 45 + R, st = fine ? 0.625 : 1.25, i0 = Math.floor((x - R) / st), i1 = Math.ceil((x + R) / st), j0 = Math.floor((z - R) / st), j1 = Math.ceil((z + R) / st), F = FXB; let o = fxBn;
  if (!(a > 0.01) || !(R > 0.2) || o + 60 * (i1 - i0) * (j1 - j0) > F.length) return;
  const hk = fine ? key + 'f' : key, H = E[hk] || (E[hk] = new Map()); if (H.size > 6000) H.clear();
  const hAt = (i, j) => { const k = i * 65536 + j; let h = H.get(k); if (h === undefined) { const px = i * st, pz = j * st; h = Math.max(groundAt(px, pz, y + 2), terrainH(px, pz)) + 0.12; H.set(k, h); } return h; };
  const L = snowLit949(), r = SNOW949[0] * L, g = SNOW949[1] * L, b = SNOW949[2] * L, sh = sh18(16, sd || 0), iR = 1 / R;
  for (let j = j0; j < j1; j++) for (let i = i0; i < i1; i++) {
    const xa = i * st, za = j * st, xb = xa + st, zb = za + st;
    const ccx = Math.max(xa, Math.min(x, xb)) - x, ccz = Math.max(za, Math.min(z, zb)) - z; if (ccx * ccx + ccz * ccz > R * R) continue;   /* (a cell wholly outside the drift) */
    const ua = (xa - x) * iR, ub = (xb - x) * iR, va = (za - z) * iR, vb = (zb - z) * iR, ya = hAt(i, j), yb = hAt(i + 1, j), yc = hAt(i + 1, j + 1), yd = hAt(i, j + 1);
    fxV(F, o, xa, ya, za, r, g, b, a, ua, va, sh); fxV(F, o + 10, xb, yb, za, r, g, b, a, ub, va, sh); fxV(F, o + 20, xb, yc, zb, r, g, b, a, ub, vb, sh);
    fxV(F, o + 30, xa, ya, za, r, g, b, a, ua, va, sh); fxV(F, o + 40, xb, yc, zb, r, g, b, a, ub, vb, sh); fxV(F, o + 50, xa, yd, zb, r, g, b, a, ua, vb, sh); o += 60;
  }
  fxBn = o;
}
/* fresh snow thrown or settling */
const FLAKE949 = [0.96, 0.98, 1];
function snowPuff949(x, y, z, n, out, up, life) {
  if (!see16(x, z, 140)) return; n = Math.round(n * vq18());
  for (let i = 0; i < n; i++) {
    const a = wr89(0, TAU), v = wr89(0.35, 1) * out, s = wr89(0.07, 0.13);
    vp89(x + Math.cos(a) * 0.2, y + wr89(0, 0.25), z + Math.sin(a) * 0.2, Math.cos(a) * v, wr89(0.4, 1) * up, Math.sin(a) * v, wr89(0.7, 1.1) * (life || 1.3), s, s * 0.8, FLAKE949, null, 0.95, 1.2, 1.5, 8, false, 0, PF_FLUT | PF_GND);
    if (i % 3 === 0) vp89(x, y + 0.1, z, Math.cos(a) * v * 0.6, wr89(0.2, 0.6) * up, Math.sin(a) * v * 0.6, wr89(0.35, 0.55), 0.1, 0.28, FLAKE949, null, 0.32, 0.3, 2.2, null, true);
  }
}

/* ---------- ATMOSPHERE: a pulse of tint and light (the strongest at a time) ---------- */
function pulse89(o) { WFX89.pulse.push({ tint: o.tint || o.lightTint || [1, 1, 1], fog: o.fog || o.fogDensityMult || 1, sun: o.sun || o.sunIntensityMult || 1, dur: o.dur || o.duration || 1.2, t0: G.time }); if (WFX89.pulse.length > 6) WFX89.pulse.shift(); }
function pulseNow89() {
  let best = null, be = 0;
  for (const p of WFX89.pulse) { const f = (G.time - p.t0) / p.dur; if (f < 0 || f > 1) continue; const e = f < 0.15 ? f / 0.15 : 1 - (f - 0.15) / 0.85; const w = e * (Math.abs(p.sun - 1) + Math.abs(p.fog - 1) + 0.3); if (w > be) { be = w; best = p; best.e = e; } }
  return best;
}
/* a world pulse's light (setTOD) */
function pulseSky89() {
  WFX89.pe = 0; WFX89.pf = 1; if (!inGame()) return;
  const p = pulseNow89(); if (!p) return;
  const e = p.e * 0.85, s = 1 + (p.sun - 1) * e;
  TOD.sc = TOD.sc.map((v, i) => v * s * (1 + (p.tint[i] - 1) * 0.5 * e)); TOD.sk = mixc(TOD.sk, p.tint.map(v => v * 0.6), 0.3 * e);
  TOD.fog = mixc(TOD.fog, p.tint.map(v => v * (p.fog > 1 ? 0.45 : 0.85)), 0.35 * e); TOD.glow = TOD.glow.map((v, i) => v * (1 + (p.tint[i] * s - 1) * 0.4 * e));
  WFX89.pe = e; WFX89.pf = p.fog;
}

/* ---------- WEATHER: a squall — the world's drops swirl round it; its own where the sky is clear ---------- */
const SQ89 = [0, 0];
function squall89(o, opt) { const q = { o: o && o.k ? o : null, x: o.x, y: o.y || 0, z: o.z, R: opt.radius || 20, swirl: opt.swirl || 1, kind: opt.kind || 'rain', k: 0, t0: G.time, life: opt.duration || 0, rel: 0, acc: 0 }; WFX89.squall.push(q); return q; }
function sqOff89(x, y, z, t) {   /* (drawWeather48: a drop's offset — turned round each squall it is in, more near the middle) */
  let ox = 0, oz = 0;
  for (const q of WFX89.squall) {
    if (!(q.k > 0.01)) continue; const dx = x - q.x, dz = z - q.z, d = hyp(dx, dz); if (d > q.R) continue;
    const f = (1 - d / q.R) * q.k, a = q.swirl * f * (1.1 + 0.06 * (y - q.y)) + t * q.swirl * 0.9 * f, cs = Math.cos(a), sn = Math.sin(a);
    ox += cs * dx - sn * dz - dx - dx * 0.25 * f; oz += sn * dx + cs * dz - dz - dz * 0.25 * f;
  }
  SQ89[0] = ox; SQ89[1] = oz; return SQ89;
}
const SQK89 = { rain: { c: [0.72, 0.78, 0.86], s: 0.05, st: 1, grav: 14, life: [0.5, 0.8] }, snow: { c: [1, 1, 1], s: 0.1, grav: 0.6, life: [1.6, 2.6] },
  leaves: { c: [[0.36, 0.55, 0.22], [0.62, 0.52, 0.24], [0.5, 0.36, 0.2]], s: 0.13, grav: 0.4, life: [1.4, 2.2], fl: PF_FLUT } };
function drawSquall89(q, dt) {   /* its own drops, flakes or leaves (fewer where the world's own rain or snow already swirls) */
  if (!see16(q.x, q.z, 120) || !(q.k > 0.05)) return;
  const K = SQK89[q.kind] || SQK89.rain, own = (WX48.k === 'rain' && q.kind === 'rain') || (WX48.k === 'snow' && q.kind === 'snow') ? 0.25 : 1;
  q.acc += dt * (q.kind === 'leaves' ? 26 : 34) * vq18() * q.k * own;
  for (; q.acc >= 1; q.acc--) {
    const a = wr89(0, TAU), r = Math.sqrt(WFXR89()) * q.R * 0.9, x = q.x + Math.sin(a) * r, z = q.z + Math.cos(a) * r, sp = q.swirl * (2.5 + 5 * (1 - r / q.R));
    const c = Array.isArray(K.c[0]) ? K.c[(WFXR89() * K.c.length) | 0] : K.c, y = (q.kind === 'leaves' ? terrainH(x, z) + wr89(0.3, 3) : q.y + wr89(3, 9));
    vp89(x, y, z, Math.cos(a) * sp, q.kind === 'leaves' ? wr89(0.5, 2.5) : -wr89(0.5, 2), -Math.sin(a) * sp, wr89(K.life[0], K.life[1]), K.s, K.s * 0.8, c, null, q.kind === 'rain' ? 0.45 : 0.85, K.grav, 0.4, null, q.kind !== 'leaves', K.st || 0, K.fl);
  }
}

/* ---------- ADOPTION: an effect a recipe names, from its first frame to its last ---------- */
function adopt89(E, rc) {
  const a = { rc, k: E.k, clouds: [], gust: null, sq: null, s: 0, acc: 0, b1: !!E.b1 };
  for (const h of rc.worldHook || []) {
    if (h.system === 'clouds' && CLOUD89[E.k]) a.clouds.push(claim89(E, h.action === 'vortexPull' ? Object.assign({ spin: h.spin || 4 }, h) : h));
    else if (h.system === 'weather') a.sq = squall89(E, h);
    else if (h.system === 'terrain' && h.action === 'gust') a.gust = gust89(E, h.radius || 18, h.strength || 1);
    else if (h.system === 'terrain' && h.action === 'imprint' && h.type === 'bloom') bloom89(E.x, E.z, h.radius || 7);
    else if (h.system === 'atmosphere' && E.k !== 'fireUlt76') pulse89(h);
  }
  return a;
}
function tickAdopt89(E, a, dt) {
  for (const h of a.rc.worldHook || []) {
    if (h.system === 'water' && onIsle89()) {
      a.acc += dt;
      if (h.type === 'floe' && a.acc >= 0.45) { a.acc = 0; const R = (E.R || 8) * 0.9; for (let i = 0; i < 3; i++) { const ang = wr89(0, TAU), r = Math.sqrt(WFXR89()) * R, x = E.x + Math.sin(ang) * r, z = E.z + Math.cos(ang) * r; if (water89(x, z)) floe89(x, z, wr89(3, 5)); } }
      else if (h.type === 'ripple' && a.acc >= 0.18) { a.acc = 0; const R = E.R || 10; for (let i = 0; i < 2; i++) { const ang = wr89(0, TAU), r = Math.sqrt(WFXR89()) * R, x = E.x + Math.sin(ang) * r, z = E.z + Math.cos(ang) * r; if (water89(x, z)) ripple89(x, z, wr89(3, 5.5), 0.75, 2.8); } }
      else if (h.type === 'spray' && a.acc >= 0.15) { a.acc = 0; if (water89(E.x, E.z, E.y)) { spray89(E.x, E.z, 8, 8); ripple89(E.x, E.z, 9, 0.9, 3.5); } }
      else if (h.type === 'steam' && E.b1 && !a.b1 && water89(E.x, E.z, E.y)) { steam89(E.x, E.z, 26); ripple89(E.x, E.z, 14, 0.95, 4); }
    }
    else if (h.system === 'terrain' && h.action === 'sample' && onIsle89()) { a.acc += dt; if (a.acc >= 0.3) { a.acc = 0; const R = (E.R || 6) * 0.8, ang = wr89(0, TAU), r = Math.sqrt(WFXR89()) * R, x = E.x + Math.sin(ang) * r, z = E.z + Math.cos(ang) * r; if (!water89(x, z)) dust89(x, terrainH(x, z), z, 5, 0.9); } }
    else if (h.system === 'terrain' && h.action === 'imprint' && h.type === 'scorch' && E.b1 && !a.b1 && onIsle89() && !water89(E.x, E.z, E.y)) lookDice89(scar48, E.x, E.z, h.radius || 9, 'burn', 40);
    else if (h.system === 'atmosphere' && E.k === 'fireUlt76' && E.b1 && !a.b1) pulse89(h);
  }
  a.b1 = !!E.b1;
}
/* who is here: a new effect adopted */
function wfxAdopt89() {
  if (!RC89.anchor) recipes89();
  const R = RC89.rec, ad = WFX89.adopted, stamp = ++WFX89.stamp;
  const visit = (E) => { const id = RC89.anchor[E.k]; if (!id || !R[id]) return; let a = ad.get(E); if (!a) { a = adopt89(E, R[id]); ad.set(E, a); } a.s = stamp; };
  if (G.p66) for (const E of G.p66) if (E && E.k) visit(E);
  if (G.zones) for (const Z of G.zones) if (Z && Z.k) visit(Z);
  for (const [E, a] of ad) if (a.s !== stamp) { for (const c of a.clouds) release89(c); if (a.sq) a.sq.rel = G.time; if (a.gust) a.gust.rel = G.time; ad.delete(E); }
}
function wfxTick89(dt) {
  wfxAdopt89();
  for (const [E, a] of WFX89.adopted) tickAdopt89(E, a, dt);
  /* rings age out; gusts and squalls follow their effect, then ease off (1.2 s) */
  const now = G.time;
  for (let i = WFX89.timed.length - 1; i >= 0; i--) { const o = WFX89.timed[i]; o.t += dt; if (o.t >= o.dur) { for (const c of WFX89.clouds) if (c.o === o) release89(c); WFX89.timed.splice(i, 1); } }   /* (a timed cloud: claimNearest with no effect behind it) */
  for (let i = WFX89.rip.length - 1; i >= 0; i--) if (now - WFX89.rip[i].t0 > WFX89.rip[i].life || now < WFX89.rip[i].t0) WFX89.rip.splice(i, 1);
  for (let i = WFX89.gust.length - 1; i >= 0; i--) { const g = WFX89.gust[i]; if (g.o && !g.rel) { g.x = g.o.x; g.z = g.o.z; } const end = g.rel || (g.life ? g.t0 + g.life : 0); g.k = clamp((now - g.t0) / g.rise, 0, 1) * (end ? clamp(1 - (now - end) / g.fade, 0, 1) : 1); if (end && now - end > g.fade) WFX89.gust.splice(i, 1); }
  for (let i = WFX89.squall.length - 1; i >= 0; i--) { const q = WFX89.squall[i]; if (q.o && !q.rel) { q.x = q.o.x; q.z = q.o.z; q.y = q.o.y || q.y; } const end = q.rel || (q.life ? q.t0 + q.life : 0); q.k = clamp((now - q.t0) / 1.0, 0, 1) * (end ? clamp(1 - (now - end) / 1.2, 0, 1) : 1); if (end && now - end > 1.2) { WFX89.squall.splice(i, 1); continue; } drawSquall89(q, dt); }
  for (let i = WFX89.pulse.length - 1; i >= 0; i--) if (now - WFX89.pulse[i].t0 > WFX89.pulse[i].dur || now < WFX89.pulse[i].t0) WFX89.pulse.splice(i, 1);
}
/* a new match or the Academy again: nothing borrowed is carried over */
function wfxClear89() { WFX89.adopted.clear(); WFX89.clouds.length = WFX89.rip.length = WFX89.gust.length = WFX89.squall.length = WFX89.pulse.length = WFX89.timed.length = 0; }   /* (clearFx57) */

/* ---------- the shaders' share (from the passes in 1250 and the sky's in 1890) ---------- */
function wfxWater89(u) {
  if (!u['uRip[0]']) return; const L = WFX89.rip, U = WFX89.ripU; let n = 0;
  const near = L.length > 6 ? L.slice().sort((a, b) => hyp(a.x - cam.x, a.z - cam.z) - hyp(b.x - cam.x, b.z - cam.z)) : L;
  for (const r of near) { if (n >= 6) break; U[n * 4] = r.x; U[n * 4 + 1] = r.z; U[n * 4 + 2] = Math.max(0, G.time - r.t0); U[n * 4 + 3] = Math.floor(r.R) + Math.min(0.999, r.s * (1 - (G.time - r.t0) / r.life)); n++; }
  gl.uniform4fv(u['uRip[0]'], U); if (u.uRipN) gl.uniform1f(u.uRipN, n);
}
function wfxWorld89(u) {
  if (!u['uGust[0]']) return; const U = WFX89.gustU; let n = 0;
  for (const g of WFX89.gust) { if (n >= 4 || !(g.k > 0.01)) continue; U[n * 4] = g.x; U[n * 4 + 1] = g.z; U[n * 4 + 2] = g.R; U[n * 4 + 3] = g.s * g.k; n++; }
  gl.uniform4fv(u['uGust[0]'], U); if (u.uGustN) gl.uniform1f(u.uGustN, n);
}
/* a bolt hits the world (projWorld): fire steams on water, any bolt rings it; Earth's raises dust the colour of the ground */
function worldFxProj89(p, x, y, z) {
  if (!p || !onIsle89() || !see16(x, z, 110)) return;
  const id = RC89.byKey && RC89.byKey[p.key], el = id ? id.slice(0, id.indexOf('_')) : (SP[p.key] && SP[p.key].el) || null;
  if (y < 1.5 && water89(x, z, y)) { ripple89(x, z, el === 'water' ? 6 : 4, el === 'water' ? 0.85 : 0.6, 2.8); if (el === 'fire') steam89(x, z, 8); }
  else if (el === 'earth') dust89(x, y, z, 8, 0.9);
}

/* ---------- the registry, as the spec names it ---------- */
const WorldFX = {
  clouds: {
    claimNearest(target, o = {}) { const src = target && CLOUD89[target.k] ? target : Object.assign({ k: 'timed89', t: 0, dur: o.duration || 2.5, R: o.radius ? o.radius * 0.4 : 14, c: tint89(o.tint) || SKY882.thunder, y: 0 }, target); const c = claim89(src, o); if (src.k === 'timed89') WFX89.timed.push(src); return c; },
    vortexPull(target, o = {}) { return WorldFX.clouds.claimNearest(target, Object.assign({ spin: o.spinSpeed || o.spin || 4 }, o)); },
    release: release89
  },
  water: {
    sample(p) { const on = water89(p.x, p.z, p.y); return { onWater: on, surfaceY: on ? 0 : null }; },
    disturb(p, o = {}) { const t = o.type || 'ripple'; if (t === 'ripple') ripple89(p.x, p.z, o.radius || 6, o.strength, o.duration); else if (t === 'steam') steam89(p.x, p.z, 10 * (o.strength || 1)); else if (t === 'geyser' || t === 'spray') { spray89(p.x, p.z, 14 * (o.strength || 1), t === 'geyser' ? 12 : 7); ripple89(p.x, p.z, o.radius || 6, 0.9); } else if (t === 'floe' && water89(p.x, p.z)) return floe89(p.x, p.z, o.radius || 4); return null; }
  },
  terrain: {
    sample(p) { const h = terrainH(p.x, p.z); return { h, col: gcol89(p.x, h, p.z), onWater: water89(p.x, p.z, p.y) }; },
    imprint(p, o = {}) { const t = o.type || 'scorch'; if (t === 'bloom') return bloom89(p.x, p.z, o.radius || 6); if (onIsle89()) lookDice89(scar48, p.x, p.z, o.radius || 5, t === 'scorch' ? 'burn' : t === 'frost' ? 'frost' : 'crack', o.duration || 30); },
    gust(p, o = {}) { return gust89(p, o.radius || 18, o.strength || 1, o.duration || 2); },
    dust(p, s) { dust89(p.x, p.y === undefined ? terrainH(p.x, p.z) : p.y, p.z, 10, s || 1); }
  },
  atmosphere: { pulse: pulse89 },
  weather: { amplifyLocal(p, o = {}) { return squall89(p, Object.assign({ duration: o.duration || 3 }, o)); } }
};

/* ===== the ground remembers (v2.11): where a spell meets the ground it leaves a state for a few seconds — one table, one effect ===== */
/* f: what it does to whoever is not its caster's (dmg every ½ s, spd ×, soak); a: to its caster and friends (heal every ½ s, spd ×,
   mana ×). c: its colour on the ground, o: how strongly, v: its motes' rise; d: seconds; key: the name of its damage */
const GND28 = {
  burn: { f: { dmg: 2 }, c: [0.95, 0.32, 0.04], o: 0.42, v: 1.8, d: 4, key: 'gburn28' },
  shock: { f: { dmg: 3 }, c: [0.45, 0.72, 1], o: 0.36, v: 0, d: 3, key: 'gzap28' },
  rot: { f: { dmg: 1.5 }, c: [0.18, 0.04, 0.22], o: 0.5, v: 0.6, d: 6, key: 'grot28' },
  frost: { f: { spd: 0.8 }, c: [0.84, 0.94, 1], o: 0.42, v: 0.3, d: 5 },
  crack: { f: { spd: 0.8 }, c: [0.26, 0.18, 0.11], o: 0.45, v: 0.4, d: 6 },
  bloom: { f: { spd: 0.85 }, a: { heal: 1 }, c: [0.38, 0.72, 0.26], o: 0.4, v: 0.6, d: 6 },
  wet: { f: { soak: 1 }, c: [0.22, 0.48, 0.78], o: 0.36, v: 0, d: 6 },
  sun: { a: { heal: 1.5 }, c: [1, 0.86, 0.42], o: 0.32, v: 1.2, d: 6 },
  swept: { a: { spd: 1.15 }, c: [0.88, 0.84, 0.7], o: 0.26, v: 0.2, d: 4 },
  mana: { a: { mana: 1.3 }, c: [0.58, 0.34, 0.98], o: 0.36, v: 0.9, d: 8 }
};
/* a new state on one already there ('new>old'): what the old one becomes — '' gone, '-' the new one is put out instead */
const RX28 = { 'wet>burn': '', 'burn>wet': '-', 'burn>frost': 'wet', 'frost>wet': 'frost', 'shock>wet': 'shock2', 'bloom>rot': '', 'sun>rot': '', 'swept>burn': 'spread' };
Object.assign(WULT_EL, { gburn28: ['fire'], gzap28: ['storm'], grot28: ['shadow'] });
Object.assign(WULT_NAME, { gburn28: 'Burning ground', gzap28: 'Charged ground', grot28: 'Rot' });
function gnd28(x, y, z, R, k, by) {
  const D = GND28[k]; if (!D || !onIsle89() || y < -0.25) return;   /* (not on water) */
  R = clamp(R, 0.6, 4); let n = 0, old = null; const sp = [];
  for (const E of G.p66 || (G.p66 = [])) {
    if (k === 'wet' && E.k === 'fpool949' && E.t < E.life && hyp(E.x - x, E.z - z) < E.R + R * 0.7) { E.life = E.t; puff28(E.x, E.y, E.z, [0.9, 0.92, 0.95]); continue; }   /* (v2.16: water puts out a Meteor's burning ground too: steam) */
    if (E.k !== 'gnd28' || E.t >= E.life) continue; n++; if (!old || E.t0 < old.t0) old = E;
    if (Math.abs(E.y - y) > 1.5 || hyp(E.x - x, E.z - z) > E.R + R * 0.7) continue;
    const r = RX28[k + '>' + E.g];
    if (r === '-') { puff28(x, y, z, [0.9, 0.92, 0.95]); return; }   /* (fire on wet ground: steam) */
    if (r === '') { E.life = E.t; puff28(E.x, E.y, E.z, k === 'wet' ? [0.9, 0.92, 0.95] : D.c); continue; }
    if (r === 'spread') { if (!E.sp) { E.sp = 1; sp.push(E); } continue; }   /* (wind fans a fire on, a step away from it) */
    if (r) { E.g = r === 'shock2' ? 'shock' : r; E.x2 = r === 'shock2' ? 2 : 1; E.t = 0; E.life = GND28[E.g].d; if (by) E.by = by; puff28(E.x, E.y, E.z, GND28[E.g].c); return; }
    if (E.g === k && hyp(E.x - x, E.z - z) < Math.max(E.R, R) * 0.6) { E.life = E.t + D.d; E.R = Math.min(4, Math.max(E.R, R)); if (by) E.by = by; return; }   /* (the same again: it lasts on) */
  }
  if (n >= 96 && old) old.life = old.t;
  G.p66.push({ k: 'gnd28', g: k, x, y, z, R, by: by || null, t: 0, life: D.d, nx: 0, x2: 1, t0: G.time, sd: FXR18() });
  for (const E of sp) { const dx = E.x - x, dz = E.z - z, d = hyp(dx, dz) || 1, nx = E.x + dx / d * E.R * 1.4, nz = E.z + dz / d * E.R * 1.4;
    G.p66.push({ k: 'gnd28', g: 'burn', x: nx, y: groundAt(nx, nz, E.y + 2), z: nz, R: E.R, by: E.by, t: 0, life: GND28.burn.d, nx: 0, x2: 1, t0: G.time, sd: FXR18(), sp: 1 }); }
}
function puff28(x, y, z, c) { if (see16(x, z, 120)) burst(x, y + 0.3, z, c, 12, 2, 1, 0.35, -1.5); }
FX66.gnd28 = (E, dt) => {   /* every ½ s: whoever stands in it — each kind once a ½ s, however many patches of it overlap there */
  if ((E.nx -= dt) > 0) return; E.nx += 0.5;
  const D = GND28[E.g];
  for (const q of G.mages) {
    if (q.state !== 'alive' || Math.abs(q.pos.y - E.y) > 1.6 || hyp(q.pos.x - E.x, q.pos.z - E.z) > E.R + 0.3) continue;
    const X = E.by && (q === E.by || ally(q, E.by)) ? D.a : D.f; if (!X) continue;
    const T = q.gt28 || (q.gt28 = {}); if (T[E.g] > G.time) continue; T[E.g] = G.time + 0.45;
    if (X.dmg) damage(q, X.dmg * E.x2, E.by, D.key, q.pos.x, q.pos.y + 0.3, q.pos.z);
    if (X.heal) heal9q76(q, X.heal);
    if (X.spd) { q.gs28 = G.time + 0.6; q.gk28 = X.spd; }
    if (X.soak) q.soakT = Math.max(q.soakT || 0, 1);
    if (X.mana) q.gm28 = G.time + 0.6;
  }
};
DRAW66.gnd28 = (E) => {   /* its colour on the ground; flames, sparks or motes over it */
  if (!see66(E.x, E.z, 110) || E.g === 'mana') return;
  const D = GND28[E.g], c = D.c, f = Math.min(1, E.t / 0.25, (E.life - E.t) / 0.6); if (!(f > 0)) return;
  groundDisc89(E, E.x, E.y, E.z, E.R, c[0], c[1], c[2], D.o * f, 'gd');
  if (E.g === 'burn') for (let i = 0; i < 3; i++) { const a = E.sd * 20 + i * 2.4, r = E.R * 0.45 * (i + 1) / 3, x = E.x + Math.cos(a) * r, z = E.z + Math.sin(a) * r;
    sprite0(x, E.y + 0.3 + 0.12 * Math.sin(G.time * 9 + i), z, (0.5 + 0.2 * Math.sin(G.time * 7 + i)) * Math.min(1.2, E.R), 1, 0.42, 0.06, 0.5 * f, true, sh18(6, E.sd + i * 0.19)); }
  else if (E.g === 'shock' && !G.paused && FXR18() < 0.12 * E.x2) { const a = fxr83(0, TAU), r = E.R * fxr83(0.4, 1);
    G.bolts.push({ pts: [E.x, E.y + 0.08, E.z, E.x + Math.cos(a) * r * 0.5 + fxr83(-0.2, 0.2), E.y + 0.3, E.z + Math.sin(a) * r * 0.5 + fxr83(-0.2, 0.2), E.x + Math.cos(a) * r, E.y + 0.05, E.z + Math.sin(a) * r], t: 0, life: 0.12, seed: Math.floor(FXR18() * 1e5), w: 0.3 }); }
  if (FXR18() < 0.3 * f) { const a = fxr83(0, TAU), r = E.R * Math.sqrt(FXR18()) * 0.9;
    part(E.x + Math.cos(a) * r, E.y + 0.1, E.z + Math.sin(a) * r, E.g === 'swept' ? fxr83(-1.5, 1.5) : 0, D.v * fxr83(0.6, 1.2), E.g === 'swept' ? fxr83(-1.5, 1.5) : 0, fxr83(0.6, 1.1), 0.09, 0.02, c[0], c[1], c[2], 0.85, 0, 0.5); }
};
//# sourceURL=game/5-world/1990_v89_worldfx.js
