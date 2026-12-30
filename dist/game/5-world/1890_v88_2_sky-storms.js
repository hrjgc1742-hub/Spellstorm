/* ===== 1890_v88_2_sky-storms.js · 5 World ===== */ 'use strict';
/* ===== The storms gather the sky's own clouds ===== */
const SKY882 = { altT: 36, altR: 34, band: 15, cell: new Float32Array(16), col: new Float32Array(16), sw: new Float32Array(16), n: 0, near: 0, rain: 0, flash: 0, t: 0, L: [],
  thunder: [0.2, 0.21, 0.27], wet: [0.38, 0.41, 0.47], lit: [0.5, 0.55, 0.75] };

const EMBL949 = [0.45, 0.18, 0.05];   /* (what lights a burning cloud as a meteor leaves it: fire, not lightning) */
/* ---------- the clouds (once a frame, from the sky's pass in 1250) ---------- */
function skyCells882() {
  const S = SKY882, L = S.L, dt = clamp(G.time - S.t, 0, 0.25); let n = 0;
  S.t = G.time; S.flash *= Math.exp(-7 * dt);
  /* the cells are WorldFX's cloud claims */
  wfxAdopt89(); if (wfxLive89()) cloudTick89(dt);
  for (const c of WFX89.clouds) { if (!(c.k > 0.01)) continue; const e = L[n] || (L[n] = {}); e.x = c.x; e.z = c.z; e.R = c.R; e.alt = c.alt; e.c = c.col; e.k = c.k; e.o = c.o; e.sw = c.ang; e.wet = c.wet; e.em = (c.ember || 0) * c.k; e.d = hyp(c.x - cam.x, c.z - cam.z); n++; }
  L.length = n; if (n > 1) L.sort((a, b) => a.d - b.d);
  S.n = Math.min(4, n); S.near = 0; S.rain = 0; S.hot = 0;
  for (let i = 0; i < S.n; i++) {
    const e = L[i], fl = e.o.fl882 || 0; if (fl > 0) e.o.fl882 = Math.max(0, fl - dt * 6);
    S.cell[i * 4] = e.x; S.cell[i * 4 + 1] = e.z; S.cell[i * 4 + 2] = e.R; S.cell[i * 4 + 3] = e.alt; S.sw[i * 4] = e.sw || 0; S.sw[i * 4 + 1] = e.em * (1 + 0.3 * fl);   /* (a burning cloud glows from below, brighter as a meteor leaves it) */
    for (let c = 0; c < 3; c++) S.col[i * 4 + c] = e.c[c] + (e.em > 0 ? EMBL949[c] : S.lit[c]) * fl * 0.9;
    S.col[i * 4 + 3] = e.k;
    const over = e.k * (1 - smoothstep(e.R * 0.7, e.R * 1.5, e.d));   /* (how much it is over you) */
    if (over > S.near) { S.near = over; S.rain = e.wet ? 1 : 0; S.hot = e.em > 0 ? over : 0; }   /* (hot: how much a burning cloud is over you — its colour is WorldFX's) */
  }
}
function skySet882(u) {
  skyCells882(); const S = SKY882;
  if (u['uCell[0]']) { gl.uniform4fv(u['uCell[0]'], S.cell); gl.uniform4fv(u['uCellC[0]'], S.col); if (u['uCellS[0]']) gl.uniform4fv(u['uCellS[0]'], S.sw); }
  if (u.uCamS) gl.uniform4f(u.uCamS, cam.x, cam.y, cam.z, S.n);
  if (u.uNear) gl.uniform4f(u.uNear, S.near, Math.min(1, S.flash), S.rain, VISUAL_PROFILE.cloudSteps);   /* (w: fixed steps through a cloud) */
}
/* under a storm the sun dims and the light greys (setTOD: read by every lit thing through TOD) */
function stormSky882() {
  const k = inGame() ? SKY882.near : 0; if (!(k > 0.01)) return;
  const w = SKY882.hot || 0;   /* (under a burning cloud the light goes red, not grey) */
  TOD.sc = TOD.sc.map((v, i) => v * (1 - 0.45 * k) * (1 + w * [0.25, -0.12, -0.35][i])); TOD.sk = mixc(TOD.sk, w > 0 ? [0.5, 0.28, 0.2] : [0.42, 0.45, 0.52], 0.35 * k); TOD.glow = TOD.glow.map((v, i) => v * (1 - 0.5 * k) * (1 + w * [0.5, 0, -0.4][i]));
}

/* ---------- lightning out of the cloud ---------- */
/* a channel from the cloud's base */
function skyBolt882(x, gy, z, top, w, life, o) {
  if (o) o.fl882 = 1;
  const d = hyp(x - cam.x, z - cam.z); if (d < 140) SKY882.flash = Math.max(SKY882.flash, 1 - d / 140);
  if (d > 240) return;
  w = (w || 1) * clamp(d / 35, 1, 3.5);   /* (lightning is bright: from afar it stays a few pixels wide) */
  const n = 8, sx = x + fxr83(-5, 5), sz = z + fxr83(-5, 5), P = [], lf = life || 0.28;
  for (let i = 0; i <= n; i++) { const t = i / n, k = Math.sin(t * Math.PI) * 2.4; P.push(lerp(sx, x, t) + fxr83(-1, 1) * k, lerp(top, gy + 0.05, t), lerp(sz, z, t) + fxr83(-1, 1) * k); }
  G.bolts.push({ pts: P, t: 0, life: lf, seed: Math.floor(FXR18() * 1e5), w });
  const nf = 1 + (FXR18() < 0.6 ? 1 : 0);
  for (let f = 0; f < nf; f++) {
    const i = 1 + Math.floor(FXR18() * 4), bx = P[i * 3], by = P[i * 3 + 1], bz = P[i * 3 + 2], a = fxr83(0, TAU), L = fxr83(4, 9), Q = [bx, by, bz];
    for (let j = 1; j <= 3; j++) { const u = j / 3; Q.push(bx + Math.cos(a) * L * u + fxr83(-0.8, 0.8), by - L * 0.9 * u, bz + Math.sin(a) * L * u + fxr83(-0.8, 0.8)); }
    G.bolts.push({ pts: Q, t: 0, life: lf * 0.6, seed: Math.floor(FXR18() * 1e5), w: w * 0.45 });
  }
}

/* ---------- rain out of the sky ---------- */
/* the streaks: world-fixed (a grid of 1.9 m cells round the point of it nearest the camera, each its own drop) */
function rainFall882(Z, f, o) {
  const T = G.time, top = Z.y + SKY882.band, wx = o.wx, wz = o.wz, c = o.c;
  const dc = hyp(cam.x - Z.x, cam.z - Z.z), k = dc > Z.R - 6 ? (Z.R - 6) / (dc || 1) : 1, cx = Z.x + (cam.x - Z.x) * Math.max(0, k), cz = Z.z + (cam.z - Z.z) * Math.max(0, k);
  const RR = Math.min(Z.R, VISUAL_PROFILE.rainRadius), g = 1.9, i0 = Math.floor((cx - RR) / g), i1 = Math.floor((cx + RR) / g), j0 = Math.floor((cz - RR) / g), j1 = Math.floor((cz + RR) / g);
  const sp = 16, fall = SKY882.band / sp;
  for (let i = i0; i <= i1; i++) for (let j = j0; j <= j1; j++) for (let q = 0; q < 3; q++) {   /* (three drops a cell near the camera, one farther off) */
    const h1 = rainHash88(i + 31 * q, j, Z.sd); if (h1 > f) continue;   /* (it thickens as it starts and thins as it ends) */
    const x = (i + rainHash88(j, i + 31 * q, Z.sd)) * g, z = (j + rainHash88(i + 17 + 31 * q, j - 9, Z.sd)) * g;
    if (hyp(x - cx, z - cz) > (q ? RR * (q === 1 ? 0.7 : 0.45) : RR) || hyp(x - Z.x, z - Z.z) > Z.R) continue;
    const key = i * 100003 + j * 3 + q; let gy = Z.gy.get(key); if (gy === undefined) { if (Z.gy.size > 4000) Z.gy.clear(); gy = Math.max(groundAt(x, z, top), -0.05); Z.gy.set(key, gy); }
    const ph = (T / fall + h1 * 7.3) % 1, y = top - ph * (top - gy) * 1.08;
    if (y > gy + 0.05) {
      const rx = x + (top - y) * wx, rz = z + (top - y) * wz;
      const cdx = rx - cam.x, cdy = y - cam.y, cdz = rz - cam.z;
      if (cdx * cdx + cdy * cdy + cdz * cdz < 16) continue;   /* (no giant drops slicing right across the lens) */
      const L = 1.15 + 0.55 * h1; beam(rx, y, rz, rx - wx * L, y + L, rz - wz * L, o.w || 0.03, c[0], c[1], c[2], o.a || 0.6, 0, 1, true);
    }
    else { const s = (gy + 0.05 - y) / ((top - gy) * 0.08), sx = x + (top - gy) * wx, sz = z + (top - gy) * wz; sprite0(sx, gy + 0.06 + 0.12 * s, sz, 0.2 + 0.4 * s, 0.85, 0.92, 1, 0.7 * (1 - s), true, 3); }   /* (a splash where it lands) */
  }
}
/* from outside it: grey shafts of rain hanging from the cloud to the ground */
function rainShafts882(Z, f, top, c) {
  const k = clamp((hyp(cam.x - Z.x, cam.z - Z.z) - Z.R * 0.8) / 30, 0, 1) * f; if (k < 0.02) return;
  const n = clamp(Math.round(Z.R / 2.5), 6, 18);
  for (let i = 0; i < n; i++) {
    const u = rainHash88(i, 13, Z.sd), v = rainHash88(i, 17, Z.sd), a = u * TAU + G.time * 0.02, r = Z.R * 0.8 * Math.sqrt(v), x = Z.x + Math.cos(a) * r, z = Z.z + Math.sin(a) * r;
    const gy = groundAt(x, z, top), w = 2.4 + 3 * rainHash88(i, 19, Z.sd), mid = lerp(top, gy, 0.35), al = (0.22 + 0.14 * rainHash88(i, 23, Z.sd)) * k;
    beam(x, mid, z, x, top, z, w, c[0], c[1], c[2], al, 0, 1, true);                       /* (fading up into the cloud) */
    beam(x, mid, z, x + 1.6, gy, z + 0.9, w * 0.9, c[0], c[1], c[2], al, 0, 0.6, true);     /* (and toward the ground, slanting) */
  }
}
//# sourceURL=game/5-world/1890_v88_2_sky-storms.js
