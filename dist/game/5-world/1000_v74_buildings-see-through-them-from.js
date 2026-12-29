/* ===== 1000_v74_buildings-see-through-them-from.js · 5 World ===== */ 'use strict';
/* ===== Buildings: see through them from outside, stay inside them from within ===== */
const BLD74 = { cur: null }, CAM74 = { in: null }, _l74 = [0, 0];
function ext74(S) {   /* [reach from the origin across the ground, lowest, highest] */
  const B = S.b || S.g; if (B) return [hyp(Math.max(Math.abs(B[0]), Math.abs(B[1])), Math.max(Math.abs(B[4]), Math.abs(B[5]))), B[2], B[3]];
  const C = S.c || S.k; return [C[0], C[1], C[2]];
}
function beginBld74(kind, o, solids, rooms) {
  const U = { kind, o: { x: o.x, y: o.y, z: o.z, a: o.a }, c: Math.cos(o.a), s: Math.sin(o.a), solids: [], rooms: rooms || [], b: new MB(BLD[0].rng), mesh: null, fade: 0, vis: false, r: 0, y0: 1e9, y1: -1e9 };
  growBld74(U, ...solids);
  WORLD.blds.push(U); BLD74.cur = U; castReg854(kind, o, solids, U);   /* (a castle part: its blueprint, 1590) */
  return U;
}
function endBld74() { BLD74.cur = null; }
function loc74(U, x, z) { const dx = x - U.o.x, dz = z - U.o.z; _l74[0] = dx * U.c - dz * U.s; _l74[1] = dx * U.s + dz * U.c; return _l74; }
function in74(S, x, y, z) {
  const B = S.b || S.g;
  if (B) {
    if (!(x > B[0] && x < B[1] && y > B[2] && y < B[3] && z > B[4] && z < B[5])) return false;
    if (S.b) return true;
    const k = B[6] ? Math.abs(z - (B[4] + B[5]) / 2) / ((B[5] - B[4]) / 2) : Math.abs(x - (B[0] + B[1]) / 2) / ((B[1] - B[0]) / 2);
    return y < B[2] + (B[3] - B[2]) * (1 - k);
  }
  const C = S.c || S.k; if (y <= C[1] || y >= C[2]) return false;
  const r = S.k ? C[0] * (1 - (y - C[1]) / (C[2] - C[1])) : C[0]; return x * x + z * z < r * r;
}
/* the building whose rooms hold this point (you are inside it), or null */
function unitAt74(x, y, z) {
  for (const U of WORLD.blds) {
    if (!U.rooms.length || y < U.y0 - 1 || y > U.y1 + 1) continue;
    const dx = x - U.o.x, dz = z - U.o.z; if (dx * dx + dz * dz > U.r * U.r) continue;
    const l = loc74(U, x, z), ly = y - U.o.y; for (const S of U.rooms) if (in74(S, l[0], ly, l[1])) return U;
  }
  return null;
}
/* the building you stand on */
function standOn74(f) {
  if (!f.onGround) return null;
  const x = f.pos.x, y = f.pos.y - 0.25, z = f.pos.z;
  for (const U of WORLD.blds) {
    if (y < U.y0 || y > U.y1) continue;
    const dx = x - U.o.x, dz = z - U.o.z; if (dx * dx + dz * dz > U.r * U.r) continue;
    const l = loc74(U, x, z), ly = y - U.o.y; for (const S of U.solids) if (in74(S, l[0], ly, l[1])) return U;
  }
  return null;
}
/* does U stand between a and b? */
function hides74(U, ax, ay, az, bx, by, bz) {
  const L = hyp3(bx - ax, by - ay, bz - az);
  for (let s = 0; s < L - 0.3; s += 0.3) {
    const t = s / L, y = ay + (by - ay) * t - U.o.y, l = loc74(U, ax + (bx - ax) * t, az + (bz - az) * t);
    for (const S of U.solids) if (in74(S, l[0], y, l[1])) return true;
  }
  return false;
}
/* each frame, after the camera is placed: who you are inside of, and which buildings fade (about 0.15 s in or out) */
function fade74(dt, f) {
  const on = !!f && (G.state === 'play' || G.state === 'dead' || G.state === 'won'), k = 1 - Math.exp(-7 * dt);
  if (!on) CAM74.in = null;
  for (const U of WORLD.blds) {
    let tg = 0;
    if (on && U !== CAM74.in) {
      const sx = f.pos.x - cam.x, sz = f.pos.z - cam.z, t = clamp(((U.o.x - cam.x) * sx + (U.o.z - cam.z) * sz) / (sx * sx + sz * sz || 1e-6), 0, 1), qx = cam.x + sx * t - U.o.x, qz = cam.z + sz * t - U.o.z;
      if (qx * qx + qz * qz < (U.r + 0.5) * (U.r + 0.5) && (hides74(U, cam.x, cam.y, cam.z, f.pos.x, f.pos.y + 1.6, f.pos.z) || hides74(U, cam.x, cam.y, cam.z, f.pos.x, f.pos.y + 1.0, f.pos.z))) tg = 1;
    }
    U.fade += (tg - U.fade) * k; if (!tg && U.fade < 0.01) U.fade = 0;
  }
}
/* how far the camera may go from the pivot (p) along the unit direction (d) before it leaves the room the pivot is in */
function camRoom74(U, px, py, pz, dx, dy, dz, dist) {
  if (!U.rooms.length) return dist;
  const insideAny = t => {
    const l = loc74(U, px + dx * t, pz + dz * t), y = py + dy * t - U.o.y;
    for (let i = 0; i < U.rooms.length; i++) if (in74(U.rooms[i], l[0], y, l[1])) return true;
    return false;
  };
  if (!insideAny(0)) return dist;
  for (let t = 0.12; t <= dist; t += 0.12) if (!insideAny(t)) return Math.max(0.08, t - 0.18);
  return dist;
}
/* the faded buildings, after everything else: depth first (only their nearest faces will show), then the colour, blended */
function drawFaded74() { fadeBlds74(); }   /* what you see through: buildings (v76.11-then World Trees) */
function fadeBlds74() {
  if (!WORLD.blds.some(U => U.vis && U.fade >= 0.02)) return;
  const u = useProg(PR.world); gl.uniformMatrix4fv(u.uModel, false, IDM); gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); gl.uniform1f(u.uDet, VISUAL_PROFILE.detail);
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.CULL_FACE); gl.disable(gl.POLYGON_OFFSET_FILL);
  for (const U of WORLD.blds) {
    if (!U.vis || U.fade < 0.02) continue;
    gl.disable(gl.BLEND); gl.colorMask(false, false, false, false); gl.depthMask(true); gl.uniform1f(u.uAlpha, 1); drawMesh(U.mesh);
    gl.colorMask(true, true, true, true); gl.depthMask(false); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.uniform1f(u.uAlpha, 1 - 0.72 * U.fade); drawMesh(U.mesh);
  }
  gl.uniform1f(u.uAlpha, 1); gl.uniform1f(u.uDet, 0); gl.depthMask(true); gl.disable(gl.BLEND);
}
/* more shapes for a unit once they are known (a roof, a chimney): its reach and height grow with them */
function growBld74(U, ...L) { for (const S of L) { const [r, a, b] = ext74(S); U.solids.push(S); U.r = Math.max(U.r, r); U.y0 = Math.min(U.y0, U.o.y + a); U.y1 = Math.max(U.y1, U.o.y + b); } }
//# sourceURL=game/5-world/1000_v74_buildings-see-through-them-from.js
