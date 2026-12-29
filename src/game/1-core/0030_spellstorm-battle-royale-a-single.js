/* ===== 0030_spellstorm-battle-royale-a-single.js · 1 Core ===== */ 'use strict';
/* ===== SPELLSTORM BATTLE ROYALE — a single-file 3D magic battle royale (drawn by three.js since v72) ===== */
const TAU = Math.PI * 2, MAP_HALF = 704;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const hyp = (x, z) => Math.sqrt(x * x + z * z);
/* lengths in 3D and 4D the same way. */
const hyp3 = (x, y, z) => Math.sqrt(x * x + y * y + z * z), hyp4 = (x, y, z, w) => Math.sqrt(x * x + y * y + z * z + w * w);
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const scl = (c, k) => [c[0] * k, c[1] * k, c[2] * k];
function angWrap(a) { a %= TAU; if (a > Math.PI) a -= TAU; else if (a < -Math.PI) a += TAU; return a; }
function approachAng(a, b, s) { const d = angWrap(b - a); return Math.abs(d) <= s ? b : a + Math.sign(d) * s; }
function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
/* the seven noise fields the terrain is made of, all from one seed (island and castle) */
function seedNoise(seed) { return { a: makeNoise(seed + 1), b: makeNoise(seed + 2), c: makeNoise(seed + 3), d: makeNoise(seed + 4), e: makeNoise(seed + 5), f: makeNoise(seed + 6), g: makeNoise(seed + 7) }; }
function makeNoise(seed) {
  const r = mulberry32(seed), p = new Uint8Array(512), q = new Uint8Array(256);
  for (let i = 0; i < 256; i++) q[i] = i;
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); const t = q[i]; q[i] = q[j]; q[j] = t; }
  for (let i = 0; i < 512; i++) p[i] = q[i & 255];
  const g = (h, x, y) => { switch (h & 7) { case 0: return x + y; case 1: return -x + y; case 2: return x - y; case 3: return -x - y; case 4: return x; case 5: return -x; case 6: return y; default: return -y; } };
  return function (x, y) {
    const fx = Math.floor(x), fy = Math.floor(y), X = fx & 255, Y = fy & 255; x -= fx; y -= fy;
    const u = x * x * x * (x * (x * 6 - 15) + 10), v = y * y * y * (y * (y * 6 - 15) + 10);
    const a = p[X] + Y, b = p[X + 1] + Y;
    return lerp(lerp(g(p[a], x, y), g(p[b], x - 1, y), u), lerp(g(p[a + 1], x, y - 1), g(p[b + 1], x - 1, y - 1), u), v);
  };
}
function fbm(n, x, y, o) { let s = 0, a = 1, f = 1, t = 0; for (let i = 0; i < o; i++) { s += a * n(x * f, y * f); t += a; a *= 0.5; f *= 2.03; } return s / t; }

/* ---------- 4x4 matrices (column-major, WebGL layout) ---------- */
const M4 = {
  create() { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; },
  ident(m) { m.fill(0); m[0] = m[5] = m[10] = m[15] = 1; return m; },
  copy(o, a) { o.set(a); return o; },
  _t: new Float32Array(16),
  mul(o, a, b) {
    const r = M4._t;
    for (let c = 0; c < 4; c++) for (let k = 0; k < 4; k++)
      r[c * 4 + k] = a[k] * b[c * 4] + a[4 + k] * b[c * 4 + 1] + a[8 + k] * b[c * 4 + 2] + a[12 + k] * b[c * 4 + 3];
    o.set(r); return o;
  },
  ortho(o, l, r, b, t, n, f) { o.fill(0); o[0] = 2 / (r - l); o[5] = 2 / (t - b); o[10] = -2 / (f - n); o[12] = -(r + l) / (r - l); o[13] = -(t + b) / (t - b); o[14] = -(f + n) / (f - n); o[15] = 1; return o; },
  persp(o, fovy, asp, n, f) { const t = 1 / Math.tan(fovy / 2); o.fill(0); o[0] = t / asp; o[5] = t; o[10] = (f + n) / (n - f); o[11] = -1; o[14] = 2 * f * n / (n - f); return o; },
  lookAt(o, ex, ey, ez, tx, ty, tz) {
    let zx = ex - tx, zy = ey - ty, zz = ez - tz; let l = hyp3(zx, zy, zz) || 1; zx /= l; zy /= l; zz /= l;
    let xx = zz, xz = -zx; l = hyp(xx, xz) || 1; xx /= l; xz /= l; const xy = 0;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    o[0] = xx; o[1] = yx; o[2] = zx; o[3] = 0; o[4] = xy; o[5] = yy; o[6] = zy; o[7] = 0;
    o[8] = xz; o[9] = yz; o[10] = zz; o[11] = 0;
    o[12] = -(xx * ex + xy * ey + xz * ez); o[13] = -(yx * ex + yy * ey + yz * ez); o[14] = -(zx * ex + zy * ey + zz * ez); o[15] = 1; return o;
  },
  translate(m, x, y, z) { m[12] += m[0] * x + m[4] * y + m[8] * z; m[13] += m[1] * x + m[5] * y + m[9] * z; m[14] += m[2] * x + m[6] * y + m[10] * z; m[15] += m[3] * x + m[7] * y + m[11] * z; return m; },
  rotY(m, a) { const c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < 4; i++) { const x = m[i], z = m[8 + i]; m[i] = x * c - z * s; m[8 + i] = x * s + z * c; } return m; },
  rotX(m, a) { const c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < 4; i++) { const y = m[4 + i], z = m[8 + i]; m[4 + i] = y * c + z * s; m[8 + i] = z * c - y * s; } return m; },
  rotZ(m, a) { const c = Math.cos(a), s = Math.sin(a); for (let i = 0; i < 4; i++) { const x = m[i], y = m[4 + i]; m[i] = x * c + y * s; m[4 + i] = y * c - x * s; } return m; },
  scale(m, x, y, z) { for (let i = 0; i < 4; i++) { m[i] *= x; m[4 + i] *= y; m[8 + i] *= z; } return m; }
};
function xf(m, x, y, z, out) { out.x = m[0] * x + m[4] * y + m[8] * z + m[12]; out.y = m[1] * x + m[5] * y + m[9] * z + m[13]; out.z = m[2] * x + m[6] * y + m[10] * z + m[14]; return out; }

/* ---------- WebGL ---------- */
const glc = document.getElementById('gl');
const GL_OPTS = { antialias: true, alpha: false, powerPreference: 'high-performance' };
const gl = typeof THREE !== 'undefined' && typeof WebGL2RenderingContext !== 'undefined' ? makeVGL(glc, GL_OPTS) : null;   /* three.js draws everything */
const GL2 = !!gl;
function fatal(msg) {
  if (window.__pieces99) window.__pieces99.loading = false;
  const e = document.getElementById('err'), m = document.getElementById('errMsg'), b = document.getElementById('errRetry');
  if (m) m.textContent = msg; else if (e) e.textContent = msg;
  if (b && !b.dataset.bound) { b.dataset.bound = '1'; b.addEventListener('click', () => location.reload()); }
  if (e) e.classList.remove('hidden');
  const n = document.getElementById('nav'); if (n) { n.classList.remove('load'); n.classList.add('out'); }
}
if (!gl) { fatal('Your browser could not start WebGL (3D graphics).\nTry a current Chrome, Edge or Firefox with hardware acceleration turned on.'); throw new Error('no webgl'); }
//# sourceURL=game/1-core/0030_spellstorm-battle-royale-a-single.js
