/* ===== 0310_v15_solid-effects.js · 3 Graphics & Effects ===== */ 'use strict';
/* ===== Solid effects ===== */
const VS_INST15 = `
attribute vec3 aPos;attribute vec3 aNor;attribute vec4 aCol;attribute float aSway;
attribute vec4 iPos;attribute vec4 iRot;attribute vec4 iCol;attribute vec3 iScl;
uniform mat4 uVP;uniform float uTime;uniform vec3 uCam;uniform vec2 uFog;uniform mat4 uLVP;
varying vec3 vNor;varying vec4 vCol;varying float vFog;varying float vY;varying float vSw;varying float vCD;varying vec3 vW;varying vec4 vLS;
vec3 qr(vec4 q,vec3 v){return v+2.0*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
  vec3 s=iScl*iPos.w;vec3 p=qr(iRot,aPos*s)+iPos.xyz;
  vNor=qr(iRot,aNor/max(abs(s),vec3(0.001)));float mt9=floor(aCol.a*0.5);vCol=vec4(aCol.rgb*iCol.rgb,2.0*mt9+clamp(aCol.a-2.0*mt9+iCol.a,0.0,1.0));vSw=0.0;
  vY=p.y;vW=p;vLS=uLVP*vec4(p,1.0);vCD=length(p-uCam);vFog=smoothstep(uFog.x,uFog.y,vCD);
  gl_Position=uVP*vec4(p,1.0);
}`;
PR.inst = mkProg(VS_INST15, FS_WORLD, ['aPos', 'aNor', 'aCol', 'aSway', 'iPos', 'iRot', 'iCol', 'iScl']);
const IT15 = {}, IT15_LIST = [];
let rs15 = 7; const RS15 = () => (rs15 = (rs15 * 16807) % 2147483647) / 2147483647;
function mkInst15(name, fn, cap) {
  const b = new MB(RS15); fn(b); const mesh = b.build();
  const T = { name, mesh, cap: cap || 256, d: null, n: 0, buf: gl.createBuffer(), vao: gl.createVertexArray() };
  T.d = new Float32Array(T.cap * 15);
  gl.bindVertexArray(T.vao); vaoOn15 = T.vao;
  _bb15(gl.ARRAY_BUFFER, mesh.buf); for (let i = 0; i < 4; i++) _eva15(i);
  _vap15(0, 3, gl.FLOAT, false, 44, 0); _vap15(1, 3, gl.FLOAT, false, 44, 12); _vap15(2, 4, gl.FLOAT, false, 44, 24); _vap15(3, 1, gl.FLOAT, false, 44, 40);
  _bb15(gl.ARRAY_BUFFER, T.buf); gl.bufferData(gl.ARRAY_BUFFER, T.d.byteLength, gl.DYNAMIC_DRAW);
  for (let i = 4; i < 8; i++) { _eva15(i); gl.vertexAttribDivisor(i, 1); }
  _vap15(4, 4, gl.FLOAT, false, 60, 0); _vap15(5, 4, gl.FLOAT, false, 60, 16); _vap15(6, 4, gl.FLOAT, false, 60, 32); _vap15(7, 3, gl.FLOAT, false, 60, 48);
  noVao15();
  IT15[name] = T; IT15_LIST.push(T); return T;
}
/* ---------- quaternions (x, y, z, w); forward is +z, yaw turns about +y like the mages' yaw ---------- */
const Q15 = [0, 0, 0, 1];
function qYPR15(yaw, pitch, roll, out) {
  const cy = Math.cos(yaw / 2), sy = Math.sin(yaw / 2), cp = Math.cos(pitch / 2), sp = Math.sin(pitch / 2), cr = Math.cos(roll / 2), sr = Math.sin(roll / 2);
  /* q = qYaw(y) * qPitch(x) * qRoll(z) */
  const ax = cy * sp, ay = sy * cp, az = -sy * sp, aw = cy * cp;
  out = out || Q15;
  out[0] = ax * cr + ay * sr; out[1] = ay * cr - ax * sr; out[2] = aw * sr + az * cr; out[3] = aw * cr - az * sr;
  return out;
}
/* rotate +z onto the direction (dx, dy, dz), then roll about it */
function qDir15(dx, dy, dz, roll, out) { const l = hyp3(dx, dy, dz) || 1; return qYPR15(Math.atan2(dx, dz), -Math.asin(clamp(dy / l, -1, 1)), roll || 0, out); }
function inst15(name, x, y, z, s, q, r, g, b, e, sx, sy, sz) {
  const T = IT15[name]; if (!T) return;
  if (T.n >= T.cap) { if (T.cap >= 8192) return; const d = new Float32Array(T.cap * 2 * 15); d.set(T.d); T.d = d; T.cap *= 2; _bb15(gl.ARRAY_BUFFER, T.buf); gl.bufferData(gl.ARRAY_BUFFER, T.d.byteLength, gl.DYNAMIC_DRAW); }
  const d = T.d, o = T.n * 15;
  d[o] = x; d[o + 1] = y; d[o + 2] = z; d[o + 3] = s; d[o + 4] = q[0]; d[o + 5] = q[1]; d[o + 6] = q[2]; d[o + 7] = q[3];
  d[o + 8] = r; d[o + 9] = g; d[o + 10] = b; d[o + 11] = e || 0; d[o + 12] = sx === undefined ? 1 : sx; d[o + 13] = sy === undefined ? 1 : sy; d[o + 14] = sz === undefined ? 1 : sz;
  T.n++;
}
/* shorthand: a shape pointing along a direction, coloured by an element colour */
function instDir15(name, x, y, z, s, dx, dy, dz, roll, col, e, sx, sy, sz) { qDir15(dx, dy, dz, roll, Q15); inst15(name, x, y, z, s, Q15, col[0], col[1], col[2], e, sx, sy, sz); }
function instYaw15(name, x, y, z, s, yaw, pitch, roll, col, e, sx, sy, sz) { qYPR15(yaw, pitch, roll, Q15); inst15(name, x, y, z, s, Q15, col[0], col[1], col[2], e, sx, sy, sz); }

/* ---------- the shape library (unit size, white so the instance colour decides) ---------- */
const W15 = [1, 1, 1];
function crescent15(b, A, rIn0, rIn1, th, e, off) {
  const n = A > 3 ? 20 : 14, pts = [], z0 = off === undefined ? 0.8 : off;
  for (let i = 0; i <= n; i++) { const a = -A + 2 * A * i / n, f = Math.abs(a) / A, ri = rIn0 + (rIn1 - rIn0) * f * f; pts.push([Math.sin(a), Math.cos(a) - z0, Math.sin(a) * ri, Math.cos(a) * ri - z0]); }
  for (let i = 0; i < n; i++) {
    const p = pts[i], q = pts[i + 1], O0 = [p[0], th, p[1]], O1 = [q[0], th, q[1]], I0 = [p[2], th, p[3]], I1 = [q[2], th, q[3]];
    const o0 = [p[0], -th, p[1]], o1 = [q[0], -th, q[1]], i0 = [p[2], -th, p[3]], i1 = [q[2], -th, q[3]];
    b.quad(O0, O1, I1, I0, W15, e); b.quad(o0, i0, i1, o1, W15, e); b.quad(o0, o1, O1, O0, W15, e); b.quad(i0, I0, I1, i1, W15, e * 0.8);
  }
}
function buildShapes15() {
  mkInst15('crescent', b => crescent15(b, 1.25, 0.88, 0.99, 0.02, 0.95), 128);   /* a thin edge, not a fat moon */
  mkInst15('disc', b => {
    crescent15(b, Math.PI, 0.62, 0.62, 0.035, 0.7, 0);
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU; b.push().ry(a).t(0, 0, 0.2).tri([-0.12, 0.03, 0.95], [0.12, 0.03, 0.95], [0, 0.03, 1.35], W15, 0.9); b.tri([0.12, -0.03, 0.95], [-0.12, -0.03, 0.95], [0, -0.03, 1.35], W15, 0.9); b.pop(); }
  }, 128);
  mkInst15('rock', b => b.ico(1, W15, { jit: 0.28, vary: 0.12 }), 1024);
  mkInst15('brick', b => b.push().t(0, -0.5, 0).box(1, 1, 1, W15, { vary: 0.1 }).pop(), 2048);
  mkInst15('shard', b => b.crystal(6, 0.22, 1.0, W15, { e: 0.55, hb: 0.25 }), 512);
  mkInst15('spike', b => b.cyl(7, 0.36, 0.0, 1.0, W15, { cap0: true, vary: 0.1 }), 512);
  mkInst15('blade', b => {
    b.push().t(0, 0.18, 0).box(0.11, 0.78, 0.022, W15, { e: 0.55 }).pop();
    b.tri([-0.055, 0.96, 0], [0.055, 0.96, 0], [0, 1.16, 0], W15, 0.6); b.tri([0.055, 0.96, 0], [-0.055, 0.96, 0], [0, 1.16, 0], W15, 0.6);
    b.push().t(0, 0.14, 0).box(0.3, 0.05, 0.06, [0.85, 0.7, 0.35]).pop(); b.push().t(0, -0.05, 0).box(0.04, 0.2, 0.04, [0.35, 0.24, 0.15]).pop();
  }, 256);
  mkInst15('ring', b => { const n = 18; for (let i = 0; i < n; i++) { const a = i / n * TAU; b.push().ry(-a).t(0, -0.04, 1).box(0.37, 0.08, 0.08, W15, { e: 0.9 }).pop(); } }, 128);
  mkInst15('pillar', b => b.cyl(12, 1, 1, 1, W15, { e: 1 }), 128);
  mkInst15('orb', b => b.ico(1, W15, { detail: 1, e: 1 }), 256);
  mkInst15('ball', b => b.ico(1, W15, { detail: 1 }), 512);
  mkInst15('ball3', b => { b.round = true; b.ico(1, W15, { detail: 3 }); }, 4);   /* (the black hole: round at 4 m, close up) */
  mkInst15('heap', b => { b.round = true; b.ico(1, W15, { detail: 2, jit: 0.06 }); }, 32);   /* (a bank of dug earth: 0640) */
  mkInst15('log', b => { b.cyl(7, 0.3, 0.26, 1, W15, { cap1: true, vary: 0.08 }); }, 256);
  mkInst15('leaf', b => { b.tri([0, 0, -0.5], [0.22, 0, 0], [0, 0, 0.5], W15, 0.2); b.tri([0, 0, -0.5], [0, 0, 0.5], [-0.22, 0, 0], W15, 0.2); b.tri([0, 0, 0.5], [0.22, 0, 0], [0, 0, -0.5], W15, 0.2); b.tri([0, 0, 0.5], [0, 0, -0.5], [-0.22, 0, 0], W15, 0.2); }, 512);
  mkInst15('cone', b => b.cyl(10, 1, 0.0, 1, W15, { e: 0.6 }), 128);
  mkInst15('tube', b => b.cyl(10, 1, 1, 1, W15, { e: 0.3 }), 128);
}
buildShapes15();

/* ---------- per-frame meshes (opaque and see-through) ---------- */
const DYN15 = new MB(), DYNT15 = new MB();
const DYNB15 = [{ B: DYN15, buf: null, vao: null }, { B: DYNT15, buf: null, vao: null }];
function dynReset15(B) { B.n = 0; B.st.length = 0; M4.ident(B.m); }
function dynDraw15(D) {
  const B = D.B; if (!B.n) return;
  if (!D.buf) { D.buf = gl.createBuffer(); D.vao = gl.createVertexArray(); gl.bindVertexArray(D.vao); vaoOn15 = D.vao; _bb15(gl.ARRAY_BUFFER, D.buf); for (let i = 0; i < 4; i++) _eva15(i); _vap15(0, 3, gl.FLOAT, false, 44, 0); _vap15(1, 3, gl.FLOAT, false, 44, 12); _vap15(2, 4, gl.FLOAT, false, 44, 24); _vap15(3, 1, gl.FLOAT, false, 44, 40); }
  _bb15(gl.ARRAY_BUFFER, D.buf); gl.bufferData(gl.ARRAY_BUFFER, B.f.subarray(0, B.n), gl.DYNAMIC_DRAW);
  if (vaoOn15 !== D.vao) { gl.bindVertexArray(D.vao); vaoOn15 = D.vao; }
  gl.drawArrays(gl.TRIANGLES, 0, B.n / 11);
}
/* a triangle in world space straight into a per-frame mesh */
function dtri15(B, ax, ay, az, bx, by, bz, cx, cy, cz, col, e) { B.triW(ax, ay, az, bx, by, bz, cx, cy, cz, col, e || 0, 0, 0, 0); }

/* ---------- visual-only timed effects: { t0, life, draw(e, k) } ---------- */
const FX15 = [];
function fx15(life, draw, o) { const e = Object.assign({ t0: G.time, life, draw }, o || {}); FX15.push(e); return e; }
/* timed effects that paint glow sprites */
const FXS15 = [];
function fxs15(life, draw, o) { const e = Object.assign({ t0: G.time, life, draw }, o || {}); FXS15.push(e); return e; }
function spritePass15(far) { for (let i = FXS15.length - 1; i >= 0; i--) { const e = FXS15[i], k = (G.time - e.t0) / e.life; if (k >= 1 || k < 0) { FXS15[i] = FXS15[FXS15.length - 1]; FXS15.pop(); continue; } if (e.x === undefined || hyp(e.x - cam.x, e.z - cam.z) < far + 40) e.draw(e, k); } }
let nL15 = 0;
/* systems that want to add solid shapes each frame register here: fn(far) */
const SOLID15 = [];
function solidPass15(far) {   /* the frame's solid shapes (v79's own bolts: mesh79) */
  const P = G.proj, Q = G.p66; PJ79.length = 0; EJ79.length = 0;
  for (const p of P) if (!p.st79) PJ79.push(p);
  if (Q) for (const E of Q) if (E.k !== 'roll78') EJ79.push(E);
  G.proj = PJ79; if (Q) G.p66 = EJ79;
  try {
    for (const p of G.proj) { const pk = PK[p.k]; if (pk && pk.solid && !(p.wait > 0)) { const dx = p.x - cam.x, dz = p.z - cam.z; if (dx * dx + dz * dz < far * far) pk.solid(p); } }
    for (let i = FX15.length - 1; i >= 0; i--) { const e = FX15[i], k = (G.time - e.t0) / e.life; if (k >= 1 || k < 0) { FX15[i] = FX15[FX15.length - 1]; FX15.pop(); continue; } if (e.x === undefined || hyp(e.x - cam.x, e.z - cam.z) < far + 40) e.draw(e, k); }
    for (const f of SOLID15) f(far);
  } finally { G.proj = P; if (Q) G.p66 = Q; }
  mesh79(P, Q, far);
}
function instUniforms15(u, far, alpha) {
  const fog = mixc(TOD.fog, [0.45, 0.3, 0.62], G.stormVis * 0.7);
  gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform1f(u.uTime, G.time); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, far * 0.32, far);
  gl.uniform3fv(u.uSun, TOD.sun); gl.uniform3fv(u.uSunCol, TOD.sc); gl.uniform3fv(u.uSky, TOD.sk); gl.uniform3fv(u.uGnd, TOD.gn); gl.uniform3fv(u.uFogCol, fog);
  gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); gl.uniform1f(u.uAlpha, alpha);
  gl.uniform1i(u.uShadow, 1); gl.uniformMatrix4fv(u.uLVP, false, SHD.lvp); gl.uniform4f(u.uShP, 1.1 / (SHD.size || 1), 0.0007, 1 - 0.9 * (SHD.on ? (SHD.fade !== undefined ? SHD.fade : 1) : 0), SHD.on ? 1 : 0);
  gl.uniform4fv(u['uLP[0]'], LPOS); gl.uniform4fv(u['uLC[0]'], LCOL); gl.uniform1f(u.uLN, nL15);
}
function drawInstAll15(far, alpha) {
  let any = false; for (const T of IT15_LIST) if (T.n) { any = true; break; } if (!any) return;
  noVao15(); gl.useProgram(PR.inst.p); curProg = PR.inst; instUniforms15(PR.inst.u, far, alpha);
  for (const T of IT15_LIST) {
    if (!T.n) continue;
    _bb15(gl.ARRAY_BUFFER, T.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, T.d.subarray(0, T.n * 15));
    gl.bindVertexArray(T.vao); vaoOn15 = T.vao;
    gl.drawArraysInstanced(gl.TRIANGLES, 0, T.mesh.count, T.n);
    T.n = 0;
  }
  noVao15();
}
/* opaque pass: right after the mages, with the world program and all its lights and shadows set */

/* see-through pass (water walls, ghostly blades): after the water, before the glow particles */
const TRANS15 = [], TRANSL15 = [];   /* TRANSL15: a lighter tier for panels you look through (barriers) */
function transInst15(name, x, y, z, s, q, r, g, b, e, sx, sy, sz, light) { (light ? TRANSL15 : TRANS15).push([name, x, y, z, s, q[0], q[1], q[2], q[3], r, g, b, e, sx, sy, sz]); }
function flushTrans15(L, far, alpha) {
  if (!L.length) return; const q = [0, 0, 0, 1];
  for (const a of L) { q[0] = a[5]; q[1] = a[6]; q[2] = a[7]; q[3] = a[8]; inst15(a[0], a[1], a[2], a[3], a[4], q, a[9], a[10], a[11], a[12], a[13], a[14], a[15]); }
  L.length = 0; drawInstAll15(far, alpha);
}
function transPass15(far) {
  if (DYNT15.n || TRANS15.length || TRANSL15.length) {
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
    if (DYNT15.n) { noVao15(); gl.useProgram(PR.world.p); curProg = PR.world; const u = PR.world.u; gl.uniformMatrix4fv(u.uModel, false, IDM); gl.uniform1f(u.uAlpha, 0.62); dynDraw15(DYNB15[1]); gl.uniform1f(u.uAlpha, 1); }
    flushTrans15(TRANS15, far, 0.55); flushTrans15(TRANSL15, far, 0.3);
    noVao15();
  }
  drawBub76();   /* the mana shields' bubbles */
}
//# sourceURL=game/3-graphics/0310_v15_solid-effects.js
