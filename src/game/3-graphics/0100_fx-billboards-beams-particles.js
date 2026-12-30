/* ===== 0100_fx-billboards-beams-particles.js · 3 Graphics & Effects ===== */ 'use strict';
/* ===== FX: billboards, beams, particles ===== */
const FXA = new Float32Array(9000 * 60), FXB = new Float32Array(6000 * 60);
let fxAn = 0, fxBn = 0, fxBufA = null, fxBufB = null;
const CR = [1, 0, 0], CU = [0, 1, 0];
/* GPU-expanded instanced FX billboards: 9 floats/sprite (36 B) vs 60 floats (240 B) — 6.67x smaller CPU writes & upload bandwidth */
const SP99 = {
  capA: 9000, capB: 6000,
  arrA: new Float32Array(9000 * 9), arrB: new Float32Array(6000 * 9),
  nA: 0, nB: 0,
  prog: null, qbuf: null, bufA: null, bufB: null, vaoA: null, vaoB: null
};
const VS_SP99 = `attribute vec2 aQ;attribute vec4 iPos;attribute vec4 iCol;attribute float iSh;
uniform mat4 uVP;uniform vec3 uCam;uniform vec3 uRight;uniform vec3 uUp;uniform vec2 uFog;
varying vec4 vCol;varying vec3 vUV;varying float vF;
void main(){vec3 wp=iPos.xyz+(uRight*aQ.x+uUp*aQ.y)*iPos.w;vCol=iCol;vUV=vec3(aQ,iSh);
float d99=length(wp-uCam),hk99=clamp((uCam.y-45.0)/160.0,0.0,1.0);
float df99=smoothstep(uFog.x*(1.0+hk99*1.4),uFog.y*(1.0+hk99*1.4)*1.05,d99);
float hf99=exp(-max(0.0,wp.y+0.5)*0.085)*smoothstep(26.0,210.0,d99)*0.36*(1.0-hk99*0.65);
vF=1.0-clamp(max(df99,hf99+df99*hf99*0.25),0.0,1.0);gl_Position=uVP*vec4(wp,1.0);}`;
function spReady99() { return typeof GL2 !== 'undefined' && GL2 && typeof gl !== 'undefined' && gl && typeof gl.drawArraysInstanced === 'function' && typeof gl.createVertexArray === 'function'; }
function initSp99() {
  if (SP99.prog || !spReady99()) return SP99.prog;
  SP99.prog = mkProg(VS_SP99, FS_FX, ['aQ', 'iPos', 'iCol', 'iSh']);
  SP99.qbuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, SP99.qbuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, 1, 1, -1, -1, 1, 1, -1, 1]), gl.STATIC_DRAW);
  SP99.bufA = gl.createBuffer(); SP99.bufB = gl.createBuffer();
  const mkV = buf => {
    const v = gl.createVertexArray(); gl.bindVertexArray(v); vaoOn15 = v;
    _bb15(gl.ARRAY_BUFFER, SP99.qbuf); _eva15(0); _vap15(0, 2, gl.FLOAT, false, 8, 0); gl.vertexAttribDivisor(0, 0);
    _bb15(gl.ARRAY_BUFFER, buf);
    _eva15(1); _vap15(1, 4, gl.FLOAT, false, 36, 0); gl.vertexAttribDivisor(1, 1);
    _eva15(2); _vap15(2, 4, gl.FLOAT, false, 36, 16); gl.vertexAttribDivisor(2, 1);
    _eva15(3); _vap15(3, 1, gl.FLOAT, false, 36, 32); gl.vertexAttribDivisor(3, 1);
    noVao15();
    return v;
  };
  SP99.vaoA = mkV(SP99.bufA); SP99.vaoB = mkV(SP99.bufB);
  return SP99.prog;
}
function spMakePair99() {
  if (!spReady99()) return null;
  if (!SP99.prog) initSp99();
  const buf = gl.createBuffer(), v = gl.createVertexArray();
  gl.bindVertexArray(v); vaoOn15 = v;
  _bb15(gl.ARRAY_BUFFER, SP99.qbuf); _eva15(0); _vap15(0, 2, gl.FLOAT, false, 8, 0); gl.vertexAttribDivisor(0, 0);
  _bb15(gl.ARRAY_BUFFER, buf);
  _eva15(1); _vap15(1, 4, gl.FLOAT, false, 36, 0); gl.vertexAttribDivisor(1, 1);
  _eva15(2); _vap15(2, 4, gl.FLOAT, false, 36, 16); gl.vertexAttribDivisor(2, 1);
  _eva15(3); _vap15(3, 1, gl.FLOAT, false, 36, 32); gl.vertexAttribDivisor(3, 1);
  noVao15();
  return { buf, vao: v };
}
function spShrink99(arr, n, budget) {
  if (n < 18) return 1;
  const M = VPM, px = PROJ[0], py = PROJ[5];
  let tot = 0;
  for (let i = 0; i < n; i += 9) {
    const x = arr[i], y = arr[i + 1], z = arr[i + 2], sz = arr[i + 3];
    const w = M[3] * x + M[7] * y + M[11] * z + M[15];
    if (w < 0.2) continue;
    const ar = (sz * px / w) * (sz * py / w);
    tot += ar > 1 ? 1 : ar;
  }
  if (tot <= budget) return 1;
  const f = Math.max(0.25, Math.sqrt(budget / tot));
  for (let i = 0; i < n; i += 9) arr[i + 3] *= f;
  return f;
}
function drawSp99(near, far, alphaOnly, customBuf, customVao) {
  const n = alphaOnly ? SP99.nB : SP99.nA; if (!n || !spReady99()) return;
  if (!SP99.prog && !initSp99()) return;
  const arr = alphaOnly ? SP99.arrB : SP99.arrA;
  const buf = customBuf || (alphaOnly ? SP99.bufB : SP99.bufA);
  const vao = customVao || (alphaOnly ? SP99.vaoB : SP99.vaoA);
  if (!buf || !vao) return;
  const u = useProg(SP99.prog);
  gl.uniformMatrix4fv(u.uVP, false, VPM);
  gl.uniform3f(u.uCam, cam.x, cam.y, cam.z);
  gl.uniform3f(u.uRight, CR[0], CR[1], CR[2]);
  gl.uniform3f(u.uUp, CU[0], CU[1], CU[2]);
  gl.uniform2f(u.uFog, near, far);
  gl.uniform1f(u.uTime, G.time % 1000);
  if (u.uFxA) gl.uniform1f(u.uFxA, 1);
  if (typeof fxSoftBind99 === 'function') fxSoftBind99(u, !customBuf);
  gl.blendFunc(gl.ONE, alphaOnly ? gl.ONE_MINUS_SRC_ALPHA : gl.ONE);
  gl.bindVertexArray(vao); vaoOn15 = vao;
  _bb15(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, arr.subarray(0, n), gl.DYNAMIC_DRAW);
  gl.drawArraysInstanced(gl.TRIANGLES, 0, 6, n / 9);
  noVao15();
}
function fxV(f, n, x, y, z, r, g, b, a, u, v, s) { f[n] = x; f[n + 1] = y; f[n + 2] = z; f[n + 3] = r; f[n + 4] = g; f[n + 5] = b; f[n + 6] = a; f[n + 7] = u; f[n + 8] = v; f[n + 9] = s; }
let FXS = 1, FXI = 0.75, FXG = 0.55;
/* one sprite, one flatQuad, one part */
function sprite(x, y, z, sz, r, g, b, a, alphaBlend, shape) {
  if (shape === 2) return;                                                       /* a ring sprite only ever outlined an area */
  if (!alphaBlend && sz > 6) { sz = 6 + (sz - 6) * 0.5; a *= 0.85; }             /* a big glow stays a glow round the spell (v2.18: from 6 m, not 4) */
  if (shape === 4 || shape === 12) { shape = undefined; sz *= 0.5; a *= 0.5; }   /* rune and circle shapes: a soft glow (the swirl is drawn again: v2.18) */
  if (!alphaBlend) a *= sz > 3 ? 0.55 : sz > 1.5 ? 0.75 : 1;                    /* added glows kept low, so they never white out (v2.18: less low) */
  sprite0(x, y, z, sz, r, g, b, a, alphaBlend, shape);
}
function sprite0(x, y, z, sz, r, g, b, a, alphaBlend, shape) {
  sz *= FXS; a *= FXI;
  { /* a sprite never covers more than about a third of the view, and fades right in front of the camera (overdraw) */
    const qx = x - cam.x, qy = y - cam.y, qz = z - cam.z, d = Math.sqrt(qx * qx + qy * qy + qz * qz), lim = d * 0.3 + 0.05;
    if (sz > lim) { a *= Math.sqrt(lim / sz); sz = lim; }
    if (d < 2.4) a *= Math.max(0, (d - 0.7) / 1.7);
    if (a < 0.008) return;
  }
  const s = shape || 0;
  if (spReady99()) {
    const arr = alphaBlend ? SP99.arrB : SP99.arrA, n = alphaBlend ? SP99.nB : SP99.nA;
    if (n + 9 > arr.length) return;
    arr[n] = x; arr[n + 1] = y; arr[n + 2] = z; arr[n + 3] = sz;
    arr[n + 4] = r; arr[n + 5] = g; arr[n + 6] = b; arr[n + 7] = a; arr[n + 8] = s;
    if (alphaBlend) SP99.nB = n + 9; else SP99.nA = n + 9;
    return;
  }
  const f = alphaBlend ? FXB : FXA, n = alphaBlend ? fxBn : fxAn;
  if (n + 60 > f.length) return;
  const rx = CR[0] * sz, ry = CR[1] * sz, rz = CR[2] * sz, ux = CU[0] * sz, uy = CU[1] * sz, uz = CU[2] * sz;
  fxV(f, n, x - rx - ux, y - ry - uy, z - rz - uz, r, g, b, a, -1, -1, s); fxV(f, n + 10, x + rx - ux, y + ry - uy, z + rz - uz, r, g, b, a, 1, -1, s);
  fxV(f, n + 20, x + rx + ux, y + ry + uy, z + rz + uz, r, g, b, a, 1, 1, s); fxV(f, n + 30, x - rx - ux, y - ry - uy, z - rz - uz, r, g, b, a, -1, -1, s);
  fxV(f, n + 40, x + rx + ux, y + ry + uy, z + rz + uz, r, g, b, a, 1, 1, s); fxV(f, n + 50, x - rx + ux, y - ry + uy, z - rz + uz, r, g, b, a, -1, 1, s);
  if (alphaBlend) fxBn = n + 60; else fxAn = n + 60;
}
function beam(x0, y0, z0, x1, y1, z1, w, r, g, b, a, v0, v1, ab) {
  w *= FXS; a *= FXI;
  const f = ab ? FXB : FXA, n = ab ? fxBn : fxAn;
  if (n + 60 > f.length) return;
  const dx = x1 - x0, dy = y1 - y0, dz = z1 - z0, mx = cam.x - (x0 + x1) * 0.5, my = cam.y - (y0 + y1) * 0.5, mz = cam.z - (z0 + z1) * 0.5;
  let sx = dy * mz - dz * my, sy = dz * mx - dx * mz, sz = dx * my - dy * mx; const l = hyp3(sx, sy, sz) || 1; sx *= w / l; sy *= w / l; sz *= w / l;
  const sd = 1.04 + 0.88 * (((Math.sin(x0 * 12.9898 + z0 * 78.233 + x1 * 37.719 + z1 * 19.31) * 43758.5453) % 1 + 1) % 1);
  fxV(f, n, x0 - sx, y0 - sy, z0 - sz, r, g, b, a, -1, v0, sd); fxV(f, n + 10, x0 + sx, y0 + sy, z0 + sz, r, g, b, a, 1, v0, sd); fxV(f, n + 20, x1 + sx, y1 + sy, z1 + sz, r, g, b, a, 1, v1, sd);
  fxV(f, n + 30, x0 - sx, y0 - sy, z0 - sz, r, g, b, a, -1, v0, sd); fxV(f, n + 40, x1 + sx, y1 + sy, z1 + sz, r, g, b, a, 1, v1, sd); fxV(f, n + 50, x1 - sx, y1 - sy, z1 - sz, r, g, b, a, -1, v1, sd);
  if (ab) fxBn = n + 60; else fxAn = n + 60;
}
function flatQuad(x, y, z, R, r, g, b, a, shape) {   /* ground shapes: rings (2), magic circles */
  const s = shape === undefined ? 2 : shape;
  if (s === 2 || s === 4 || s === 5 || s === 12 || s === 14 || s >= 15 || ((s === 0 || s === 3) && R > 2.5)) return;
  flatQuad0(x, y, z, R, r, g, b, a * (s === 0 ? 0.55 : 0.8), s);
}
function flatQuad0(x, y, z, R, r, g, b, a, shape, ab) {   /* (map markers draw rings through this: fqKeep20; ab=true writes to alpha-blended FXB) */
  const f = ab ? FXB : FXA; let n = ab ? fxBn : fxAn;
  if (n + 60 > f.length) return; a *= FXG;
  const s = shape === undefined ? 2 : shape;
  if (!ab && s === 2 && R > 1.8 && typeof RINGQ15 !== 'undefined' && RINGQ15.length < 400) { RINGQ15.push(x, y, z, R, r, g, b, a); return; } /* big rings become organic feathered terrain waves */
  if (!ab && (s === 2 || s >= 15) && R > 1.5 && n + 960 <= f.length) { /* organic feathered wave strip (no opaque box hoops) */
    let m = n; const N = 16, ss = (s === 2 ? 15 : s) + 0.04 + 0.9 * (((Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1 + 1) % 1);
    for (let i = 0; i < N; i++) { const a0 = i / N * TAU, a1 = (i + 1) / N * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1), q = 0.64, Q = 1.0;
      fxV(f, m, x + c0 * R * q, y, z + s0 * R * q, r, g, b, a, c0 * q, s0 * q, ss); fxV(f, m + 10, x + c0 * R * Q, y, z + s0 * R * Q, r, g, b, a, c0 * Q, s0 * Q, ss); fxV(f, m + 20, x + c1 * R * Q, y, z + s1 * R * Q, r, g, b, a, c1 * Q, s1 * Q, ss);
      fxV(f, m + 30, x + c0 * R * q, y, z + s0 * R * q, r, g, b, a, c0 * q, s0 * q, ss); fxV(f, m + 40, x + c1 * R * Q, y, z + s1 * R * Q, r, g, b, a, c1 * Q, s1 * Q, ss); fxV(f, m + 50, x + c1 * R * q, y, z + s1 * R * q, r, g, b, a, c1 * q, s1 * q, ss); m += 60; }
    fxAn = m; return;
  }
  fxV(f, n, x - R, y, z - R, r, g, b, a, -1, -1, s); fxV(f, n + 10, x + R, y, z - R, r, g, b, a, 1, -1, s); fxV(f, n + 20, x + R, y, z + R, r, g, b, a, 1, 1, s);
  fxV(f, n + 30, x - R, y, z - R, r, g, b, a, -1, -1, s); fxV(f, n + 40, x + R, y, z + R, r, g, b, a, 1, 1, s); fxV(f, n + 50, x - R, y, z + R, r, g, b, a, -1, 1, s);
  if (ab) fxBn = n + 60; else fxAn = n + 60;
}
function groundQuad(x, z, R, y, a) {
  if (fxBn + 60 > FXB.length) return;
  const h = (px, pz) => y !== undefined ? y : Math.max(terrainH(px, pz), WATER_FLOOR) + 0.08;
  const f = FXB, n = fxBn, y00 = h(x - R, z - R), y10 = h(x + R, z - R), y11 = h(x + R, z + R), y01 = h(x - R, z + R), c = 0.02;
  fxV(f, n, x - R, y00, z - R, c, c, c, a, -1, -1, 3); fxV(f, n + 10, x + R, y10, z - R, c, c, c, a, 1, -1, 3); fxV(f, n + 20, x + R, y11, z + R, c, c, c, a, 1, 1, 3);
  fxV(f, n + 30, x - R, y00, z - R, c, c, c, a, -1, -1, 3); fxV(f, n + 40, x + R, y11, z + R, c, c, c, a, 1, 1, 3); fxV(f, n + 50, x - R, y01, z + R, c, c, c, a, -1, 1, 3);
  fxBn = n + 60;
}
const PS = []; let PSA = 0;
/* particles are reused. */
const PSF = [];
function newP63() { return PSF.length ? PSF.pop() : { x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, t: 0, life: 0, s0: 0, s1: 0, r: 0, g: 0, b: 0, c2: null, a: 0, grav: 0, drag: 0, al: 0, sh: undefined, st: 0, f: 0, ph: 0, gy: undefined, rest: 0 }; }
function killP63(i) { const p = PS[i]; if (p.al) PSA--; PS[i] = PS[PS.length - 1]; PS.pop(); if (PSF.length < PCAP) PSF.push(p); }
const PCAP = 5200, PACAP = 1800;   /* particles at most (the drawn shapes in use them), and how many of them are blended (smoke, flame bodies) */
/* (a particle rolls the look dice, FXR18 — how many are on screen, or how far, never shifts the match's dice: DICE83) */
function part(x, y, z, vx, vy, vz, life, s0, s1, r, g, b, a, grav, drag, alpha) { if (FXR18() < 0.25) return; part0(x, y, z, vx, vy, vz, life, s0, s1, r, g, b, a * 0.95, grav, drag, alpha); }   /* (crisper denser particles) */
function part0(x, y, z, vx, vy, vz, life, s0, s1, r, g, b, a, grav, drag, alpha) {
  if (PS.length >= PCAP || (alpha && PSA >= PACAP)) return; s0 *= FXS; s1 *= FXS; if (!alpha) a *= FXI;
  const cdx = x - cam.x, cdz = z - cam.z, cd2 = cdx * cdx + cdz * cdz; if (cd2 > 25600) return; /* nobody sees effects 160 m+ away */
  if (cd2 > 4900 && FXR18() < (cd2 > 12100 ? 0.7 : 0.45)) return; /* far bursts spawn fewer particles */
  const p = newP63(); p.x = x; p.y = y; p.z = z; p.vx = vx; p.vy = vy; p.vz = vz; p.t = 0; p.life = life; p.s0 = s0; p.s1 = s1; p.r = r; p.g = g; p.b = b; p.c2 = null; p.a = a;
  p.grav = grav || 0; p.drag = drag || 0; p.al = alpha ? 1 : 0; p.sh = undefined; p.st = 0; p.f = grav >= 5 ? 1 : 0; p.ph = 0; p.gy = undefined; p.rest = 0; PS.push(p); if (alpha) PSA++;   /* (anything heavy lands: updateParts) */
}
/* particles have physics — flags in p.f */
const WIND18 = { x: 0, z: 0 };
let pfN18 = 0;
function updateParts(dt) {
  const T = G.time; pfN18++;
  WIND18.x = 0.7 * Math.sin(T * 0.031 + 1) + 0.35 * Math.sin(T * 0.13); WIND18.z = 0.6 * Math.cos(T * 0.027) + 0.3 * Math.sin(T * 0.11 + 2);
  for (let i = PS.length - 1; i >= 0; i--) {
    const p = PS[i]; p.t += dt;
    if (p.t >= p.life) { killP63(i); continue; }
    const f = p.f;
    if (p.rest) { const k = Math.exp(-8 * dt); p.vx *= k;   /* (exact at any frame rate — 1 - 8·dt slowed them twice as fast at 30 fps as at 144) */ p.vz *= k; p.x += p.vx * dt; p.z += p.vz * dt; continue; }
    p.vy -= p.grav * dt;
    if (f & 8) { const k = p.t * 2.1 + p.ph; p.vx += (Math.sin(k * 1.7 + p.y * 0.8) * 1.8 + (WIND18.x - p.vx) * 0.6) * dt; p.vz += (Math.cos(k * 1.3 + p.x * 0.7) * 1.8 + (WIND18.z - p.vz) * 0.6) * dt; }
    if (f & 4) { const w = Math.sin(p.t * 6.5 + p.ph); p.vx += Math.cos(p.ph) * w * 6 * dt; p.vz += Math.sin(p.ph) * w * 6 * dt; if (p.vy < -1.3) p.vy += (-1.3 - p.vy) * Math.min(1, 6 * dt); }
    if (p.drag) { const k = Math.exp(-p.drag * dt); p.vx *= k; p.vy *= k; p.vz *= k; }
    p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
    if (f & 3) {
      if (p.gy === undefined || ((i + pfN18) & 3) === 0) p.gy = Math.max(terrainH(p.x, p.z), -0.25);
      if (p.y < p.gy) {
        if (f & 2) {   /* a drop splashes */
          if (p.s0 > 0.05 && PS.length < PCAP - 2) for (let k = 0; k < 2; k++) { const an = p.ph + k * 3.1; const d = newP63(); d.x = p.x; d.y = p.gy + 0.02; d.z = p.z; d.vx = Math.cos(an) * 1.2; d.vy = 1.6 + k * 0.6; d.vz = Math.sin(an) * 1.2; d.t = 0; d.life = 0.28; d.s0 = p.s0 * 0.45; d.s1 = p.s0 * 0.2; d.r = p.r; d.g = p.g; d.b = p.b; d.c2 = null; d.a = p.a; d.grav = 12; d.drag = 0; d.al = 0; d.sh = undefined; d.st = 0; d.f = 0; d.ph = 0; d.gy = undefined; d.rest = 0; PS.push(d); }
          killP63(i); continue;
        }
        p.y = p.gy;
        if (p.vy < 0) { p.vy = -p.vy * (p.st ? 0.42 : 0.28); p.vx *= 0.6; p.vz *= 0.6; if (p.vy < 0.9) { p.vy = 0; p.rest = 1; } }
      }
    }
  }
}
function drawParts(far) {
  const f2 = far * far;
  for (let i = 0; i < PS.length; i++) {
    const p = PS[i], dx = p.x - cam.x, dy = p.y - cam.y, dz = p.z - cam.z;
    if (dx * dx + dy * dy + dz * dz > f2) continue;
    const f = p.t / p.life, s = p.s0 + (p.s1 - p.s0) * f, a = p.a * (f < 0.08 ? f / 0.08 : 1 - (f - 0.08) / 0.92), C = p.c2;
    const r = C ? p.r + (C[0] - p.r) * f : p.r, g = C ? p.g + (C[1] - p.g) * f : p.g, b = C ? p.b + (C[2] - p.b) * f : p.b;   /* a colour it cools or fades to */
    if (p.st) { beam(p.x, p.y, p.z, p.x - p.vx * p.st, p.y - p.vy * p.st, p.z - p.vz * p.st, s, r, g, b, a, 0, 1, p.al); continue; }   /* a streak along its motion (sparks, embers) */
    sprite(p.x, p.y, p.z, s, r, g, b, a, p.al, p.sh !== undefined ? p.sh : p.al ? 7.04 + (i % 23) * 0.039 : 0);   /* smoke billows (shape 7, its seed from its slot) */
  }
}
function burst0(x, y, z, col, n, spd, life, size, grav) {   /* (the plain spray; burst, turns an element's burst into that element) */
  for (let i = 0; i < n; i++) {
    const u = fxr83(-1, 1), th = fxr83(0, TAU), s = Math.sqrt(1 - u * u), v = spd * fxr83(0.35, 1);
    part(x, y, z, Math.cos(th) * s * v, u * v, Math.sin(th) * s * v, life * fxr83(0.6, 1.2), size, size * 0.15, col[0], col[1], col[2], 1, grav || 0, 1.6);
  }
}
//# sourceURL=game/3-graphics/0100_fx-billboards-beams-particles.js
