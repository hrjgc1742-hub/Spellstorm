/* ===== 0360_v15_effect-budgets-and-see-through.js · 3 Graphics & Effects ===== */ 'use strict';
/* ===== Effect budgets and see-through shapes ===== */

/* ---------- a budget for glowing sprites: big fights can't flood the screen ---------- */
const FXBUD15 = { add: 2.4, alpha: 1.5, last: 1 };
function fxShrink15(F, n, budget) {
  if (n < 60) return 1;
  const M = VPM; let tot = 0; const A = FXAREA15.length < n / 60 ? (FXAREA15 = new Float32Array(Math.ceil(n / 60) * 2)) : FXAREA15;
  for (let i = 0, q = 0; i + 60 <= n; i += 60, q++) {
    const s = F[i + 9]; A[q] = 0; if (s > 1.5 && s < 2.5) continue; /* ground rings keep their size */
    { const y0 = F[i + 1], y1 = F[i + 11], y2 = F[i + 21], y3 = F[i + 51]; if (Math.max(y0, y1, y2, y3) - Math.min(y0, y1, y2, y3) < 0.3 * Math.max(Math.abs(F[i] - F[i + 20]), Math.abs(F[i + 2] - F[i + 22])) + 1e-4) continue; }   /* ground marks (flat, or lying on the ground) show real areas: never shrink them */
    /* exact screen area of the quad: project its 4 corners (vertices 0, 1, 2, 5) */
    let ar = 0, behind = 0; const px = PX15, py = PY15;
    for (let c = 0; c < 4; c++) { const o = i + (c === 3 ? 50 : c * 10), x = F[o], y = F[o + 1], z = F[o + 2], w = M[3] * x + M[7] * y + M[11] * z + M[15]; if (w < 0.2) { behind++; continue; } px[c] = (M[0] * x + M[4] * y + M[8] * z + M[12]) / w; py[c] = (M[1] * x + M[5] * y + M[9] * z + M[13]) / w; }
    if (behind === 4) ar = 0; else if (behind) ar = behind === 1 ? 0.15 : 0.05; else { ar = Math.abs((px[0] * py[1] - px[1] * py[0]) + (px[1] * py[2] - px[2] * py[1]) + (px[2] * py[3] - px[3] * py[2]) + (px[3] * py[0] - px[0] * py[3])) / 8; if (ar > 1) ar = 1; }
    A[q] = ar; tot += ar;
  }
  if (tot <= budget) return 1;
  const f = Math.max(0.25, Math.sqrt(budget / tot));
  for (let i = 0, q = 0; i + 60 <= n; i += 60, q++) {
    const s = F[i + 9]; if (s > 1.5 && s < 2.5 || A[q] < 0.002) continue; /* tiny far sprites are cheap: leave them */
    if (s > 0.5 && s < 1.5) { /* beams and ribbons: narrow them toward their centre line, keep their length */
      const ax = (F[i] + F[i + 10]) * 0.5, ay = (F[i + 1] + F[i + 11]) * 0.5, az = (F[i + 2] + F[i + 12]) * 0.5, bx = (F[i + 20] + F[i + 50]) * 0.5, by = (F[i + 21] + F[i + 51]) * 0.5, bz = (F[i + 22] + F[i + 52]) * 0.5;
      for (let v = 0; v < 60; v += 10) { const near = v === 0 || v === 10 || v === 30, cx = near ? ax : bx, cy = near ? ay : by, cz = near ? az : bz; F[i + v] = cx + (F[i + v] - cx) * f; F[i + v + 1] = cy + (F[i + v + 1] - cy) * f; F[i + v + 2] = cz + (F[i + v + 2] - cz) * f; }
      continue;
    }
    const cx = (F[i] + F[i + 20]) * 0.5, cy = (F[i + 1] + F[i + 21]) * 0.5, cz = (F[i + 2] + F[i + 22]) * 0.5;
    for (let v = 0; v < 60; v += 10) { F[i + v] = cx + (F[i + v] - cx) * f; F[i + v + 1] = cy + (F[i + v + 1] - cy) * f; F[i + v + 2] = cz + (F[i + v + 2] - cz) * f; }
  }
  return f;
}
let FXAREA15 = new Float32Array(4096); const PX15 = [0, 0, 0, 0], PY15 = [0, 0, 0, 0];
/* the one effects-pass hook */

function buildFX(far) {   /* the frame's effects: v79's bits and Light's rays first */
  tick79(); drawP79(far);
  const S = G.streaks, own = S.some(s => s.st79);   /* (v79's streaks are drawn by drawP79) */
  if (own) G.streaks = S.filter(s => !s.st79);
  try { transPass15(far); spritePass15(far); buildFXBase(far); fxOver66(far); burnFx15(); houseFx76(); fxK17(); fxGear16(); fxItems25(); fxEvent25(far); fxFires16();
    const q = VISUAL_PROFILE.fxBudget;
    const sf = typeof spShrink99 === 'function' ? Math.min(spShrink99(SP99.arrA, SP99.nA, FXBUD15.add * q), spShrink99(SP99.arrB, SP99.nB, FXBUD15.alpha * q)) : 1;
    FXBUD15.last = Math.min(fxShrink15(FXA, fxAn, FXBUD15.add * q), fxShrink15(FXB, fxBn, FXBUD15.alpha * q), sf); }
  finally { if (own) G.streaks = S; }
}

/* ---------- big ground waves (zone edges, warnings): organic feathered terrain-hugging sh=15 strips (no rigid box hoops) ---------- */
const RINGQ15 = [];
mkInst15('ring16t', b => { const n = 48; for (let i = 0; i < n; i++) { const a = i / n * TAU; b.push().ry(-a).t(0, -0.008, 1).box(0.135, 0.016, 0.012, W15, { e: 1 }).pop(); } }, 256);
function drainRingFX99() {
  const Q = RINGQ15; if (!Q.length) return;
  const f = FXA;
  for (let i = 0; i + 8 <= Q.length; i += 8) {
    const x = Q[i], y = Q[i + 1], z = Q[i + 2], R = Q[i + 3], r = Q[i + 4], g = Q[i + 5], b = Q[i + 6], a = Q[i + 7];
    if (a <= 0.015 || R < 0.15) continue;
    const N = R > 8 ? 20 : 14;
    if (fxAn + N * 60 > f.length) break;
    const q = Math.max(0.56, 1 - Math.min(0.38, 1.45 / Math.max(R, 1.2))), sd = 15.04 + 0.9 * (((Math.sin(x * 12.9898 + z * 78.233) * 43758.5453) % 1 + 1) % 1);
    const aa = a * 0.56;
    let m = fxAn;
    for (let k = 0; k < N; k++) {
      const a0 = k / N * TAU, a1 = (k + 1) / N * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      const x0i = x + c0 * R * q, z0i = z + s0 * R * q, x0o = x + c0 * R, z0o = z + s0 * R;
      const x1o = x + c1 * R, z1o = z + s1 * R, x1i = x + c1 * R * q, z1i = z + s1 * R * q;
      const y0i = Math.max(terrainH(x0i, z0i), -0.25) + 0.12, y0o = Math.max(terrainH(x0o, z0o), -0.25) + 0.12;
      const y1o = Math.max(terrainH(x1o, z1o), -0.25) + 0.12, y1i = Math.max(terrainH(x1i, z1i), -0.25) + 0.12;
      fxV(f, m, x0i, y0i, z0i, r, g, b, aa, c0 * q, s0 * q, sd); fxV(f, m + 10, x0o, y0o, z0o, r, g, b, aa, c0, s0, sd); fxV(f, m + 20, x1o, y1o, z1o, r, g, b, aa, c1, s1, sd);
      fxV(f, m + 30, x0i, y0i, z0i, r, g, b, aa, c0 * q, s0 * q, sd); fxV(f, m + 40, x1o, y1o, z1o, r, g, b, aa, c1, s1, sd); fxV(f, m + 50, x1i, y1i, z1i, r, g, b, aa, c1 * q, s1 * q, sd);
      m += 60;
    }
    fxAn = m;
  }
  Q.length = 0;
}
//# sourceURL=game/3-graphics/0360_v15_effect-budgets-and-see-through.js
