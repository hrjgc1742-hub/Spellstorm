/* ===== 0930_v69_verlet-everywhere-it-fits.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Verlet everywhere it fits ===== */

/* ---------- the shared buffer (the cloth's vertex layout: position, normal, colour + glow, sway) ---------- */
let CA69 = new Float32Array(32 * 1024), CB69 = null, N69 = 0, BUILT69 = -1, F69 = 0;
function room69(k) { if (N69 + k <= CA69.length) return; let L = CA69.length; while (L < N69 + k) L *= 2; const g = new Float32Array(L); g.set(CA69.subarray(0, N69)); CA69 = g; }
function v69(x, y, z, nx, ny, nz, c, e) {
  const dx = cam.x - x, dy = cam.y - y, dz = cam.z - z; if (nx * dx + ny * dy + nz * dz < 0) { nx = -nx; ny = -ny; nz = -nz; }   /* (lit from the side you see) */
  const f = CA69; let n = N69; f[n++] = x; f[n++] = y; f[n++] = z; f[n++] = nx; f[n++] = ny; f[n++] = nz; f[n++] = c[0]; f[n++] = c[1]; f[n++] = c[2]; f[n++] = e || 0; f[n++] = 0; N69 = n;
}
function tri69(ax, ay, az, bx, by, bz, cx, cy, cz, c, e) {
  room69(33); let nx = (by - ay) * (cz - az) - (bz - az) * (cy - ay), ny = (bz - az) * (cx - ax) - (bx - ax) * (cz - az), nz = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax); const l = hyp3(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
  v69(ax, ay, az, nx, ny, nz, c, e); v69(bx, by, bz, nx, ny, nz, c, e); v69(cx, cy, cz, nx, ny, nz, c, e);
}
/* a tube through n points (p: x,y,z...) with radius r0 at the root to r1 at the tip, 6 sides, smooth normals */
const R69A = new Float32Array(36), R69B = new Float32Array(36);
function tube69(p, n, r0, r1, c, c2) {
  room69((n - 1) * 6 * 6 * 11);
  let ux = 0, uy = 0, uz = 1;
  const ring = (i, out) => {
    const k = i * 3, a = Math.max(0, i - 1) * 3, b = Math.min(n - 1, i + 1) * 3;
    let tx = p[b] - p[a], ty = p[b + 1] - p[a + 1], tz = p[b + 2] - p[a + 2]; const tl = hyp3(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
    let sx = uy * tz - uz * ty, sy = uz * tx - ux * tz, sz = ux * ty - uy * tx; let sl = hyp3(sx, sy, sz); if (sl < 1e-4) { sx = 1; sy = 0; sz = 0; sl = 1; } sx /= sl; sy /= sl; sz /= sl;
    const vx = ty * sz - tz * sy, vy = tz * sx - tx * sz, vz = tx * sy - ty * sx; ux = vx; uy = vy; uz = vz;
    const r = r0 + (r1 - r0) * i / (n - 1);
    for (let s = 0; s < 6; s++) { const an = s / 6 * TAU, ca = Math.cos(an), sa = Math.sin(an), nx = sx * ca + vx * sa, ny = sy * ca + vy * sa, nz = sz * ca + vz * sa; out[s * 6] = p[k] + nx * r; out[s * 6 + 1] = p[k + 1] + ny * r; out[s * 6 + 2] = p[k + 2] + nz * r; out[s * 6 + 3] = nx; out[s * 6 + 4] = ny; out[s * 6 + 5] = nz; }
  };
  const A = R69A, B = R69B; ring(0, A);
  for (let i = 1; i < n; i++) {
    ring(i, B); const cc = mixc(c, c2 || c, i / (n - 1)), cp = mixc(c, c2 || c, (i - 1) / (n - 1));
    for (let s = 0; s < 6; s++) {
      const t = (s + 1) % 6, a = s * 6, b = t * 6;
      vtx69(A, a, cp); vtx69(B, a, cc); vtx69(B, b, cc);
      vtx69(A, a, cp); vtx69(B, b, cc); vtx69(A, b, cp);
    }
    A.set(B);
  }
}
/* a softly bowed 3D ribbon (shallow chevron cross-section so it reads solidly even edge-on from side view!) */
function ribbon69(p, n, w0, w1, c, c2, side) {
  room69((n - 1) * 12 * 11 * 2);
  const sx = side ? side[0] : 1, sz = side ? side[2] : 0;
  let px0, py0, pz0, pmx, pmy, pmz, px1, py1, pz1;
  for (let i = 0; i < n; i++) {
    const u = i / Math.max(1, n - 1), k = i * 3;
    const hw = (w0 + (w1 - w0) * u) * 0.5, th = 0.012 + 0.008 * (1 - u);
    const fx = -sz, fz = sx;
    const ax = p[k] - sx * hw, ay = p[k + 1], az = p[k + 2] - sz * hw;
    const mx = p[k] + fx * th, my = p[k + 1], mz = p[k + 2] + fz * th;
    const bx = p[k] + sx * hw, by = p[k + 1], bz = p[k + 2] + sz * hw;
    if (i > 0) {
      const cc = mixc(c, c2 || c, u), cp = mixc(c, c2 || c, (i - 1) / Math.max(1, n - 1));
      tri69(px0, py0, pz0, ax, ay, az, mx, my, mz, cc); tri69(px0, py0, pz0, mx, my, mz, pmx, pmy, pmz, cp);
      tri69(pmx, pmy, pmz, mx, my, mz, bx, by, bz, cc); tri69(pmx, pmy, pmz, bx, by, bz, px1, py1, pz1, cp);
    }
    px0 = ax; py0 = ay; pz0 = az; pmx = mx; pmy = my; pmz = mz; px1 = bx; py1 = by; pz1 = bz;
  }
}
function vtx69(R, o, c) { const f = CA69; let n = N69; f[n++] = R[o]; f[n++] = R[o + 1]; f[n++] = R[o + 2]; f[n++] = R[o + 3]; f[n++] = R[o + 4]; f[n++] = R[o + 5]; f[n++] = c[0]; f[n++] = c[1]; f[n++] = c[2]; f[n++] = 0; f[n++] = 0; N69 = n; }
/* a square post from (x, y, z) up h, r wide, with a small finial */
function post69(x, y, z, h, r, c) {
  const C = [[-r, -r], [r, -r], [r, r], [-r, r]];
  for (let i = 0; i < 4; i++) { const a = C[i], b = C[(i + 1) % 4]; tri69(x + a[0], y, z + a[1], x + b[0], y, z + b[1], x + b[0], y + h, z + b[1], c); tri69(x + a[0], y, z + a[1], x + b[0], y + h, z + b[1], x + a[0], y + h, z + a[1], c); }
  const s = scl(c, 1.2); tri69(x - r * 1.6, y + h, z - r * 1.6, x + r * 1.6, y + h, z - r * 1.6, x, y + h + r * 3, z, s, 0.2); tri69(x - r * 1.6, y + h, z + r * 1.6, x + r * 1.6, y + h, z + r * 1.6, x, y + h + r * 3, z, s, 0.2);
}
/* the frame's Verlet geometry, built once and drawn twice (shadow map and screen) */
let N69M97 = 0;   /* (the mages' part of draw69's buffer — skirts, long hair, strands — for the outlines' mask) */
function draw69() {
  if (BUILT69 !== F69) { N69 = 0; buildMages69(); N69M97 = N69; buildWorld69(); BUILT69 = F69; if (N69) { if (!CB69) CB69 = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, CB69); gl.bufferData(gl.ARRAY_BUFFER, CA69.subarray(0, N69), gl.DYNAMIC_DRAW); } }
  if (!N69) return;
  gl.bindBuffer(gl.ARRAY_BUFFER, CB69);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 44, 12);
  gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 44, 24); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 44, 40);
  gl.drawArrays(gl.TRIANGLES, 0, N69 / 11);
}
/* a match ends (clearMatch): nothing of it is drawn in the menu (the skirts' buffer too, v65) */
function clear69() { N69 = 0; BUILT69 = F69; ACT69.f.length = 0; ACT69.sf.length = 0; ST69.list.length = 0; CL65.n = 0; CL65.built = CL65.f; CL65.list.length = 0; }

/* ---------- a chain of points: integrate, keep lengths, push out of spheres and capsules ---------- */
function integrate69(p, o, from, n, dt, damp, grav, wx, wz) {
  const g = grav * dt * dt, ax = wx * dt * dt, az = wz * dt * dt;
  for (let i = from; i < n; i++) {
    const k = i * 3, vx = (p[k] - o[k]) * damp, vy = (p[k + 1] - o[k + 1]) * damp, vz = (p[k + 2] - o[k + 2]) * damp;
    o[k] = p[k]; o[k + 1] = p[k + 1]; o[k + 2] = p[k + 2];
    p[k] += vx + ax; p[k + 1] += vy - g; p[k + 2] += vz + az;
  }
}
function link69(p, a, b, rest, wa, wb) {
  const ka = a * 3, kb = b * 3, dx = p[kb] - p[ka], dy = p[kb + 1] - p[ka + 1], dz = p[kb + 2] - p[ka + 2];
  const d = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1e-6, f = (d - rest) / d;
  p[ka] += dx * f * wa; p[ka + 1] += dy * f * wa; p[ka + 2] += dz * f * wa; p[kb] -= dx * f * wb; p[kb + 1] -= dy * f * wb; p[kb + 2] -= dz * f * wb;
}
function sphere69(p, k, cx, cy, cz, R) { const dx = p[k] - cx, dy = p[k + 1] - cy, dz = p[k + 2] - cz, d2 = dx * dx + dy * dy + dz * dz; if (d2 >= R * R) return; const d = Math.sqrt(d2) || 1e-4, s = R / d; p[k] = cx + dx * s; p[k + 1] = cy + dy * s; p[k + 2] = cz + dz * s; }
function capsule69(p, k, ax, ay, az, bx, by, bz, R) {
  const vx = bx - ax, vy = by - ay, vz = bz - az, l2 = vx * vx + vy * vy + vz * vz || 1e-6, t = clamp(((p[k] - ax) * vx + (p[k + 1] - ay) * vy + (p[k + 2] - az) * vz) / l2, 0, 1);
  sphere69(p, k, ax + vx * t, ay + vy * t, az + vz * t, R);
}
//# sourceURL=game/4-mages/0930_v69_verlet-everywhere-it-fits.js
