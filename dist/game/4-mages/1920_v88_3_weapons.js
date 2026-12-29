/* ===== 1920_v88_3_weapons.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== Each element its own weapon, and its release ===== */
const SIG89 = {
  arcane: { name: 'Astral Orb', hold: 'orb', col: [0.66, 0.42, 1] },
  fire: { name: 'Ember Scepter', hold: 'wand', col: [1, 0.45, 0.1] },
  frost: { name: 'Frost Glaive', hold: 'staff', col: [0.6, 0.88, 1] },
  storm: { name: 'Thunder Fork', hold: 'wand', col: [0.55, 0.8, 1] },
  nature: { name: 'Living Bough', hold: 'staff', col: [0.55, 1, 0.45] },
  shadow: { name: 'Soul Reaper', hold: 'staff', col: [0.62, 0.3, 1] },
  light: { name: 'Sun Scepter', hold: 'wand', col: [1, 0.86, 0.45] },
  wind: { name: 'Gale Fan', hold: 'wand', col: [0.6, 1, 0.85] },
  water: { name: 'Tide Trident', hold: 'staff', col: [0.35, 0.75, 1] },
  earth: { name: 'Mountain Maul', hold: 'staff', col: [1, 0.62, 0.2] }
};
/* how long the released form lasts after an ultimate (about its own length) */
const RELT89 = { arcane: 4, fire: 8, frost: 10, storm: 15, nature: 20, shadow: 15, light: 10, wind: 8, water: 9, earth: 7 };
const WPN89 = {   /* each element's own moves for each action (the moves: AN15) */
  arcane: { quick: 'flick', release: 'push', ultimate: 'sing', block: 'guard' },
  fire: { quick: 'thrust', release: 'push', ultimate: 'meteor', block: 'parry', recoil: 0.2 },
  frost: { quick: 'point', release: 'thrust', ultimate: 'slam', block: 'parry' },
  storm: { quick: 'flick', release: 'point', ultimate: 'raise', block: 'parry', recoil: 0.18 },
  nature: { quick: 'flick', release: 'thrust', ultimate: 'sing', block: 'guard' },
  shadow: { quick: 'sweep', release: 'thrust', ultimate: 'slam', block: 'parry' },
  light: { quick: 'point', release: 'raise', ultimate: 'raise', block: 'parry' },
  wind: { quick: 'sweep', release: 'sweep', ultimate: 'twirl', block: 'guard' },   /* (v2.19: the staff spun overhead, then up at the sky) */
  water: { quick: 'flow', release: 'push', ultimate: 'sweep', block: 'parry' },   /* (v2.19: a swirl, then poured out) */
  earth: { quick: 'dig', release: 'slam', ultimate: 'stomp', block: 'parry', recoil: 0.3 }   /* (v2.19: dug up and spun at the foe; driven into the ground) */
};
function sigEl89(m) { const s = m && m.load && SP[m.load.basic]; return s && SIG89[s.el] ? s.el : 'arcane'; }
function hold89(m) { return SIG89[sigEl89(m)].hold; }

/* ---------- the shapes ---------- */
const IT89 = [], IT89M = {};
function mkInst89(name, fn, cap) {   /* (mkInst15's tables, drawn by the characters' program) */
  const b = new MB(mulberry32(8900 + IT89.length)); fn(b); const mesh = b.build();
  const T = { name, mesh, cap: cap || 64, d: null, n: 0, buf: gl.createBuffer(), vao: gl.createVertexArray() };
  T.d = new Float32Array(T.cap * 15);
  gl.bindVertexArray(T.vao); vaoOn15 = T.vao;
  _bb15(gl.ARRAY_BUFFER, mesh.buf); for (let i = 0; i < 4; i++) _eva15(i);
  _vap15(0, 3, gl.FLOAT, false, 44, 0); _vap15(1, 3, gl.FLOAT, false, 44, 12); _vap15(2, 4, gl.FLOAT, false, 44, 24); _vap15(3, 1, gl.FLOAT, false, 44, 40);
  _bb15(gl.ARRAY_BUFFER, T.buf); gl.bufferData(gl.ARRAY_BUFFER, T.d.byteLength, gl.DYNAMIC_DRAW);
  for (let i = 4; i < 8; i++) { _eva15(i); gl.vertexAttribDivisor(i, 1); }
  _vap15(4, 4, gl.FLOAT, false, 60, 0); _vap15(5, 4, gl.FLOAT, false, 60, 16); _vap15(6, 4, gl.FLOAT, false, 60, 32); _vap15(7, 3, gl.FLOAT, false, 60, 48);
  noVao15();
  IT89.push(T); IT89M[name] = T; return T;
}
const _T89 = M4.create(), _B96 = M4.create(), _N96 = M4.create(), _F96 = M4.create(), _q89 = [0, 0, 0, 1];
/* one instance from a matrix (the weapon's bone times the part's own move): its place, its turn, its size */
function instM89(name, T, e, col) {
  const I = IT89M[name]; if (!I) return;
  if (I.n >= I.cap) { if (I.cap >= 2048) return; const d = new Float32Array(I.cap * 2 * 15); d.set(I.d); I.d = d; I.cap *= 2; _bb15(gl.ARRAY_BUFFER, I.buf); gl.bufferData(gl.ARRAY_BUFFER, I.d.byteLength, gl.DYNAMIC_DRAW); }
  const sx = Math.hypot(T[0], T[1], T[2]) || 1e-6, sy = Math.hypot(T[4], T[5], T[6]) || 1e-6, sz = Math.hypot(T[8], T[9], T[10]) || 1e-6;
  const m00 = T[0] / sx, m10 = T[1] / sx, m20 = T[2] / sx, m01 = T[4] / sy, m11 = T[5] / sy, m21 = T[6] / sy, m02 = T[8] / sz, m12 = T[9] / sz, m22 = T[10] / sz, tr = m00 + m11 + m22, q = _q89;
  if (tr > 0) { const s = Math.sqrt(tr + 1) * 2; q[3] = 0.25 * s; q[0] = (m21 - m12) / s; q[1] = (m02 - m20) / s; q[2] = (m10 - m01) / s; }
  else if (m00 > m11 && m00 > m22) { const s = Math.sqrt(1 + m00 - m11 - m22) * 2; q[3] = (m21 - m12) / s; q[0] = 0.25 * s; q[1] = (m01 + m10) / s; q[2] = (m02 + m20) / s; }
  else if (m11 > m22) { const s = Math.sqrt(1 + m11 - m00 - m22) * 2; q[3] = (m02 - m20) / s; q[0] = (m01 + m10) / s; q[1] = 0.25 * s; q[2] = (m12 + m21) / s; }
  else { const s = Math.sqrt(1 + m22 - m00 - m11) * 2; q[3] = (m10 - m01) / s; q[0] = (m02 + m20) / s; q[1] = (m12 + m21) / s; q[2] = 0.25 * s; }
  const d = I.d, o = I.n * 15, c = col || W15;
  d[o] = T[12]; d[o + 1] = T[13]; d[o + 2] = T[14]; d[o + 3] = 1; d[o + 4] = q[0]; d[o + 5] = q[1]; d[o + 6] = q[2]; d[o + 7] = q[3];
  d[o + 8] = c[0]; d[o + 9] = c[1]; d[o + 10] = c[2]; d[o + 11] = e || 0; d[o + 12] = sx; d[o + 13] = sy; d[o + 14] = sz; I.n++;
}
const IRON89 = [0.2, 0.19, 0.2], GOLD89 = [0.95, 0.76, 0.32], BRASS89 = [0.78, 0.58, 0.26], SILVER89 = [0.78, 0.82, 0.86], LEATH89 = [0.33, 0.2, 0.12];
const band89 = (b, y0, y1, r, col, mat) => { b.mat = mat; b.lathe([[r, y0], [r * 1.06, (y0 + y1) / 2], [r, y1]], col, { seg: 12 }); };
/* the sealed weapons (the part that never moves), in the weapon bone's frame: +y along it, the hand at 0 */
const SIGB89 = {
  arcane(b) {   /* a faceted violet gem with a bright heart */
    b.mat = MAT89.gem; b.ico(0.115, [0.6, 0.38, 1], { detail: 1, e: 0.45 }); b.mat = MAT89.glow; b.sphere(0.055, [0.95, 0.85, 1], { e: 1, lat: 6, lon: 8 });
  },
  fire(b) {   /* black iron, a leather grip, gold bands, a brazier cup and its coal */
    b.mat = MAT89.metal; b.lathe([[0.021, -0.2], [0.026, -0.17], [0.024, 0.3], [0.021, 0.62], [0.026, 0.66]], IRON89, { seg: 10 });
    b.mat = MAT89.leather; b.lathe([[0.03, -0.13], [0.031, 0.0], [0.03, 0.12]], LEATH89, { seg: 10, rf: (a, y) => 1 + 0.06 * Math.max(0, Math.sin(y * 70 + a)) });
    band89(b, 0.12, 0.15, 0.029, GOLD89, MAT89.gold); band89(b, -0.17, -0.14, 0.03, GOLD89, MAT89.gold);
    b.mat = MAT89.metal; b.lathe([[0.026, 0.64], [0.05, 0.69], [0.068, 0.75], [0.064, 0.77], [0.04, 0.75], [0.0, 0.74]], IRON89, { seg: 12 });
    b.mat = MAT89.gold; b.lathe([[0.067, 0.745], [0.071, 0.765]], GOLD89, { seg: 12 });
    b.mat = MAT89.lava; b.push().t(0, 0.79, 0).ico(0.048, [0.42, 0.2, 0.14], { detail: 1, jit: 0.15, e: 0.15 }).pop();
  },
  frost(b) {   /* a pale shaft, leather wraps, silver fittings, a long blade of ice */
    b.mat = MAT89.wood; b.lathe([[0.022, -0.76], [0.026, -0.7], [0.026, 0.2], [0.024, 0.78]], [0.8, 0.82, 0.84], { seg: 10 });
    b.mat = MAT89.leather; for (const y of [-0.1, 0.02, 0.14]) b.lathe([[0.029, y], [0.031, y + 0.04], [0.029, y + 0.08]], [0.28, 0.3, 0.36], { seg: 10 });
    b.mat = MAT89.metal; b.lathe([[0.03, -0.78], [0.035, -0.75], [0.03, -0.7]], SILVER89, { seg: 10 }); b.lathe([[0.028, 0.76], [0.045, 0.8], [0.05, 0.84], [0.03, 0.87]], SILVER89, { seg: 12 });
    b.mat = MAT89.ice; b.push().t(0, 0.86, 0).s(1, 1, 0.42).crystal(6, 0.055, 0.52, [0.72, 0.9, 1], { e: 0.35, hb: 0.03 }).pop();
  },
  storm(b) {   /* a brass rod wound in copper, a grip, the yoke of the fork and its storm-blue core */
    b.mat = MAT89.gold; b.lathe([[0.02, -0.18], [0.024, -0.15], [0.022, 0.62], [0.03, 0.66]], BRASS89, { seg: 10 });
    b.mat = MAT89.leather; b.lathe([[0.027, -0.12], [0.028, 0.0], [0.027, 0.1]], [0.16, 0.14, 0.14], { seg: 10 });
    b.mat = MAT89.metal; for (let i = 0; i < 7; i++) { const y = 0.22 + i * 0.045; b.lathe([[0.025, y], [0.031, y + 0.012], [0.025, y + 0.024]], [0.82, 0.46, 0.26], { seg: 10 }); }
    b.mat = MAT89.gold; b.push().t(0, 0.66, 0).box(0.12, 0.035, 0.035, BRASS89).pop();
    b.mat = MAT89.gem; b.push().t(0, 0.72, 0).ico(0.03, [0.6, 0.85, 1], { detail: 1, e: 0.9 }).pop();
  },
  nature(b) {   /* a living branch with a bend in it, leaves, three twigs cradling the bud */
    b.mat = MAT89.bark; const P = []; for (let i = 0; i <= 12; i++) { const y = -0.76 + i * 1.62 / 12; P.push([0.018 * Math.sin(y * 4.1), y, 0.014 * Math.sin(y * 3.3 + 1), 0.031 - 0.009 * i / 12]); } b.tube(P, [0.38, 0.27, 0.16], { seg: 9 });
    for (const [a, y, l] of [[0.4, 0.55, 0.16], [2.6, 0.3, 0.12], [4.4, 0.65, 0.14]]) { b.push().t(0, y, 0).ry(a).rz(0.9).tube([[0, 0, 0, 0.012], [0, l * 0.6, 0.02, 0.009], [0, l, 0.05, 0.005]], [0.36, 0.26, 0.15], { seg: 6 }).pop(); }
    b.mat = MAT89.leaf; for (const [a, y, s] of [[0.4, 0.66, 1], [2.6, 0.4, 0.8], [4.4, 0.77, 0.9], [1.5, 0.12, 0.7], [3.5, -0.2, 0.75], [5.5, 0.84, 0.8]]) b.push().t(Math.cos(a) * 0.035, y, Math.sin(a) * 0.035).ry(-a).rz(-0.9).s(s).lathe([[0, 0], [0.025, 0.03], [0.022, 0.07], [0, 0.1]], [0.3, 0.62, 0.2], { seg: 4, sz: () => 0.25 }).pop();
    b.mat = MAT89.bark; for (let i = 0; i < 3; i++) { const a = i * TAU / 3; b.push().t(0, 0.84, 0).ry(a).tube([[0.02, 0, 0, 0.012], [0.06, 0.08, 0, 0.01], [0.055, 0.16, 0, 0.006]], [0.36, 0.25, 0.14], { seg: 6 }).pop(); }
  },
  shadow(b) {   /* a black shaft ringed with bone, a skull at its head, its eyes lit */
    b.mat = MAT89.wood; b.lathe([[0.022, -0.76], [0.026, -0.7], [0.025, 0.4], [0.023, 0.86]], [0.15, 0.12, 0.14], { seg: 10 });
    for (const y of [-0.5, 0.05, 0.5]) band89(b, y, y + 0.05, 0.03, [0.86, 0.82, 0.72], MAT89.bone);
    b.mat = MAT89.bone; b.push().t(0, 0.94, 0.0).sphere(0.062, [0.86, 0.82, 0.72], { sy: 1.1, lat: 8, lon: 12 }).pop(); b.push().t(0, 0.89, 0.022).box(0.06, 0.03, 0.045, [0.8, 0.76, 0.66]).pop();
    b.mat = MAT89.glow; for (const s of [-1, 1]) b.push().t(0.022 * s, 0.945, 0.052).sphere(0.013, [0.7, 0.35, 1], { e: 1, lat: 3, lon: 5 }).pop();
  },
  light(b) {   /* a gold scepter, an ivory grip, the sun-disc and its crystal heart */
    b.mat = MAT89.gold; b.lathe([[0.018, -0.16], [0.024, -0.13], [0.019, 0.3], [0.018, 0.62], [0.028, 0.66]], [0.97, 0.84, 0.5], { seg: 10 });
    b.mat = MAT89.bone; b.lathe([[0.025, -0.11], [0.027, 0.0], [0.025, 0.1]], [0.95, 0.92, 0.84], { seg: 10 });
    b.mat = MAT89.gold; b.push().t(0, 0.75, 0).rx(Math.PI / 2).lathe([[0, -0.012], [0.08, -0.008], [0.088, 0], [0.08, 0.008], [0, 0.012]], [1, 0.86, 0.45], { seg: 16 }).pop();
    b.mat = MAT89.gem; b.push().t(0, 0.75, 0).ico(0.034, [1, 0.97, 0.88], { detail: 1, e: 0.9 }).pop();
  },
  wind(b) {   /* the fan's lacquered guard and its jade pivot (the slats move) */
    b.mat = MAT89.wood; b.lathe([[0.018, -0.15], [0.022, -0.12], [0.02, 0.02]], [0.42, 0.1, 0.08], { seg: 8, sz: () => 0.55 });
    b.mat = MAT89.gem; b.push().rx(Math.PI / 2).lathe([[0.016, -0.02], [0.024, -0.01], [0.024, 0.01], [0.016, 0.02]], [0.4, 0.85, 0.6], { seg: 10 }).pop();
  },
  water(b) {   /* a silver-teal shaft, coral at its foot and below the head, a shell grip, the trident's head */
    b.mat = MAT89.metal; b.lathe([[0.02, -0.76], [0.024, -0.7], [0.024, 0.3], [0.022, 0.8]], [0.55, 0.7, 0.74], { seg: 10 });
    b.mat = MAT89.silk; b.lathe([[0.028, -0.12], [0.03, 0.0], [0.028, 0.12]], [0.88, 0.84, 0.78], { seg: 10, rf: (a, y) => 1 + 0.08 * Math.abs(Math.sin(y * 60)) });
    b.mat = MAT89.stone; b.push().t(0, -0.72, 0).ico(0.045, [0.92, 0.48, 0.42], { jit: 0.25 }).pop(); b.push().t(0, 0.74, 0).ico(0.04, [0.92, 0.5, 0.44], { jit: 0.25 }).pop();
    b.mat = MAT89.metal; b.push().t(0, 0.8, 0).box(0.2, 0.03, 0.03, SILVER89).pop();
    for (const [x, h] of [[-0.09, 0.26], [0, 0.34], [0.09, 0.26]]) { b.push().t(x, 0.8, 0).lathe([[0.012, 0], [0.011, h * 0.75], [0.02, h * 0.78], [0, h]], SILVER89, { seg: 6 }).pop(); }
  },
  earth(b) {   /* a thick haft bound in bronze, the stone head capped in bronze, amber set in its faces */
    b.mat = MAT89.wood; b.lathe([[0.03, -0.76], [0.034, -0.7], [0.032, 0.3], [0.03, 0.76]], [0.36, 0.24, 0.14], { seg: 10 });
    for (const y of [-0.72, -0.12, 0.1, 0.7]) band89(b, y, y + 0.045, 0.036, [0.72, 0.46, 0.22], MAT89.gold);
    b.mat = MAT89.stone; b.push().t(0, 0.76, 0).box(0.34, 0.26, 0.22, [0.5, 0.47, 0.42], { vary: 0.08 }).pop();
    b.mat = MAT89.gold; for (const s of [-1, 1]) b.push().t(0.17 * s, 0.75, 0).box(0.03, 0.28, 0.24, [0.7, 0.45, 0.2]).pop();
  }
};
function buildSig89(el) { const b = new MB(mulberry32(8890)); (SIGB89[el] || SIGB89.arcane)(b); return b.build(1); }

/* the moving parts */
function sigParts89() {
  if (IT89M.w89arcShard) return;
  mkInst89('w89arcShard', b => { b.mat = MAT89.gold; crescent15(b, 0.9, 0.82, 0.96, 0.012, 0.1, 0.8); }, 256);   /* (a thin gold crescent, 1 across) */
  mkInst89('w89fireClaw', b => { b.mat = MAT89.metal; b.tube([[0, 0, 0, 0.012], [0.012, 0.05, 0, 0.01], [0.006, 0.1, 0, 0.007], [-0.012, 0.14, 0, 0.002]], IRON89, { seg: 6 }); }, 256);
  mkInst89('w89flame', b => { b.mat = MAT89.flame; b.lathe([[0.0, -0.02], [0.045, 0.02], [0.04, 0.08], [0.02, 0.15], [0, 0.22]], [1, 0.5, 0.1], { seg: 10, e: 1 }); }, 256);
  mkInst89('w89iceSide', b => { b.mat = MAT89.ice; b.s(1, 1, 0.45).crystal(5, 0.035, 0.3, [0.72, 0.9, 1], { e: 0.35, hb: 0.02 }); }, 256);
  mkInst89('w89stormProng', b => { b.mat = MAT89.metal; b.lathe([[0.012, 0], [0.01, 0.2], [0.014, 0.23], [0, 0.29]], [0.82, 0.48, 0.28], { seg: 6 }); }, 256);
  mkInst89('w89petal', b => { b.mat = MAT89.leaf; b.lathe([[0, 0], [0.03, 0.035], [0.032, 0.08], [0.018, 0.12], [0, 0.135]], [0.97, 0.76, 0.86], { seg: 5, sz: () => 0.22 }); }, 256);
  mkInst89('w89glow', b => { b.mat = MAT89.glow; b.sphere(1, [1, 1, 1], { e: 1, lat: 6, lon: 8 }); }, 512);
  mkInst89('w89scythe', b => {   /* a scythe's curved blade, its heel at the origin, reaching along +x and curling forward (+z) */
    b.mat = MAT89.metal; const P = []; for (let i = 0; i <= 10; i++) { const u = i / 10, a = u * 1.25; P.push([Math.sin(a) * 0.5, -Math.cos(a) * 0.05 + 0.05 + 0.04 * u, (1 - Math.cos(a)) * 0.22]); }
    for (let i = 0; i < 10; i++) { const A = P[i], B2 = P[i + 1], w0 = 0.07 * (1 - i / 10) + 0.006, w1 = 0.07 * (1 - (i + 1) / 10) + 0.006;
      const a0 = [A[0], A[1], A[2]], b0 = [B2[0], B2[1], B2[2]], a1 = [A[0], A[1] - w0, A[2] - w0 * 0.3], b1 = [B2[0], B2[1] - w1, B2[2] - w1 * 0.3];
      b.quad(a0, b0, b1, a1, [0.24, 0.22, 0.26], 0); b.quad(a0, a1, b1, b0, [0.24, 0.22, 0.26], 0); }
    b.mat = MAT89.glow; for (let i = 0; i < 10; i++) { const A = P[i], B2 = P[i + 1]; b.quad([A[0], A[1] - 0.004, A[2]], [B2[0], B2[1] - 0.004, B2[2]], [B2[0], B2[1] + 0.006, B2[2]], [A[0], A[1] + 0.006, A[2]], [0.62, 0.3, 1], 0.9); b.quad([A[0], A[1] - 0.004, A[2]], [A[0], A[1] + 0.006, A[2]], [B2[0], B2[1] + 0.006, B2[2]], [B2[0], B2[1] - 0.004, B2[2]], [0.62, 0.3, 1], 0.9); }
  }, 256);
  mkInst89('w89ghost', b => {   /* the ghost blade: the scythe's own curve, wider, in spirit-light */
    b.mat = MAT89.spirit; const P = []; for (let i = 0; i <= 10; i++) { const u = i / 10, a = u * 1.25; P.push([Math.sin(a) * 0.5, -Math.cos(a) * 0.05 + 0.05 + 0.04 * u, (1 - Math.cos(a)) * 0.22]); }
    for (let i = 0; i < 10; i++) { const A = P[i], B2 = P[i + 1], w0 = 0.11 * (1 - i / 10) + 0.01, w1 = 0.11 * (1 - (i + 1) / 10) + 0.01;
      const a0 = [A[0], A[1] + 0.02, A[2]], b0 = [B2[0], B2[1] + 0.02, B2[2]], a1 = [A[0], A[1] - w0, A[2] - w0 * 0.3], b1 = [B2[0], B2[1] - w1, B2[2] - w1 * 0.3];
      b.quad(a0, b0, b1, a1, [0.6, 0.32, 1], 0.6); b.quad(a0, a1, b1, b0, [0.6, 0.32, 1], 0.6); }
  }, 256);
  mkInst89('w89ray', b => { b.mat = MAT89.gold; b.lathe([[0.012, 0], [0.008, 0.6], [0, 1]], [1, 0.86, 0.45], { seg: 4, sz: () => 0.35 }); }, 512);
  mkInst89('w89blade', b => { b.mat = MAT89.glow; b.push().s(1, 1, 0.3).lathe([[0.03, 0], [0.034, 0.1], [0.03, 0.8], [0, 1]], [1, 0.96, 0.82], { seg: 6, e: 1 }).pop(); }, 256);
  mkInst89('w89slat', b => {   /* a fan's slat: a lacquered rib, a paper and feather tip */
    b.mat = MAT89.wood; b.push().t(0, 0.0, 0).s(1, 1, 0.2).lathe([[0.008, 0], [0.007, 0.3]], [0.42, 0.1, 0.08], { seg: 4 }).pop();
    b.mat = MAT89.feather; b.quad([-0.03, 0.28, 0], [0.03, 0.28, 0], [0.026, 0.6, 0], [-0.026, 0.6, 0], [0.86, 0.98, 0.94], 0.05); b.quad([-0.03, 0.28, 0], [-0.026, 0.6, 0], [0.026, 0.6, 0], [0.03, 0.28, 0], [0.86, 0.98, 0.94], 0.05);
    b.mat = MAT89.silk; b.quad([-0.022, 0.06, 0.001], [0.022, 0.06, 0.001], [0.03, 0.29, 0.001], [-0.03, 0.29, 0.001], [0.3, 0.75, 0.62], 0.05); b.quad([-0.022, 0.06, -0.001], [-0.03, 0.29, -0.001], [0.03, 0.29, -0.001], [0.022, 0.06, -0.001], [0.3, 0.75, 0.62], 0.05);
  }, 1024);
  mkInst89('w89water', b => { b.mat = MAT89.water; b.sphere(1, [0.3, 0.62, 0.95], { lat: 10, lon: 14 }); }, 256);
  mkInst89('w89stream', b => { b.mat = MAT89.water; const P = []; for (let i = 0; i <= 14; i++) { const u = i / 14, a = u * TAU * 0.9; P.push([Math.cos(a), u * 0.6 - 0.3, Math.sin(a), 0.035 * Math.sin(Math.PI * u) + 0.004]); } b.tube(P, [0.35, 0.68, 0.98], { seg: 6 }); }, 256);
  mkInst89('w89rock', b => { b.mat = MAT89.stone; b.ico(1, [0.55, 0.5, 0.44], { jit: 0.3, detail: 1 }); }, 512);
}
/* ---------- the parts, each frame, from the weapon's bone ---------- */
function sigDraw89(m, S, r, t) {   /* S: the weapon bone (P.staff); r: rel89 (0 sealed … 1 released); t: the time */
  const el = sigEl89(m), c = SIG89[el].col, T = _T89, sm = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  switch (el) {
    case 'arcane': {
      const ch = m.chgSlot === 'basic' || m.lz85 ? clamp(m.chg || (m.lz85 ? 1 : 0), 0, 1) : 0, scale = 0.11 + 0.04 * Math.max(r, ch), B = _B96;
      /* the four original crescent strips are never replaced. */
      { const want = ch > 0.001 ? 1 : 0, now = G.time, dt = m.arcForm96T === undefined ? 1 / 60 : clamp(now - m.arcForm96T, 0, 0.1), rate = want > (m.arcForm96 || 0) ? 12 : 7;
        m.arcForm96T = now; m.arcForm96 = (m.arcForm96 || 0) + (want - (m.arcForm96 || 0)) * (1 - Math.exp(-rate * dt));
        if (!want && m.arcForm96 < 0.001) m.arcForm96 = 0;
        const form = m.arcForm96, O = m.tip, L = m.lz85, A = !L && m.st843 && m.st843.p; let tx, ty, tz;
        if (L) { tx = L.x1; ty = L.y1; tz = L.z1; } else if (A) { tx = A[0]; ty = A[1]; tz = A[2]; }
        if (O && tx !== undefined) { let dx = tx - O.x, dy = ty - O.y, dz = tz - O.z, n = hyp3(dx, dy, dz) || 1; dx /= n; dy /= n; dz /= n; M4.ident(B); M4.translate(B, O.x, O.y, O.z); M4.rotY(B, Math.atan2(dx, dz)); M4.rotX(B, Math.acos(clamp(dy, -1, 1))); } else M4.copy(B, S);
        const normalR = 0.2 + 0.14 * r, beamR = 0.15 + 0.08 * ch, normalSp = 1.1 + 3.4 * r + (m.echo27 > G.time ? 7 : 0), beamSp = 4.2 + 7.8 * ch;
        for (let i = 0; i < 4; i++) {
          const phase = i * TAU / 4;
          M4.copy(_N96, S); M4.rotY(_N96, t * normalSp + phase); M4.translate(_N96, normalR, 0.03 * Math.sin(t * 2 + i), 0); M4.rotZ(_N96, Math.PI / 2); M4.rotY(_N96, 0.4); M4.scale(_N96, scale, scale, scale);
          M4.copy(_F96, B); M4.rotY(_F96, t * beamSp + phase); M4.translate(_F96, beamR, 0, 0); M4.rotZ(_F96, Math.PI / 2); M4.rotY(_F96, 0.4); M4.scale(_F96, scale, scale, scale);
          for (let j = 0; j < 16; j++) T[j] = _N96[j] + (_F96[j] - _N96[j]) * form;
          instM89('w89arcShard', T, 0.2 + 0.5 * Math.max(r, ch) + (m.echo27 > G.time ? 0.5 : 0), GOLD89);
        }
      }
      M4.copy(T, S); const g = 0.05 + 0.05 * Math.max(r, ch) + 0.008 * Math.sin(t * 6); M4.scale(T, g, g, g); instM89('w89glow', T, 1, [0.9, 0.75, 1]);
      break; }
    case 'fire': {
      const op = 0.18 + 0.85 * r;
      for (let i = 0; i < 3; i++) { M4.copy(T, S); M4.translate(T, 0, 0.74, 0); M4.rotY(T, i * TAU / 3 + 0.4); M4.translate(T, 0.058, 0, 0); M4.rotZ(T, -op); instM89('w89fireClaw', T, 0); }
      const fl = 0.55 + 0.25 * Math.sin(t * 17) + 0.15 * Math.sin(t * 29) + 1.1 * r; M4.copy(T, S); M4.translate(T, 0, 0.77, 0); M4.scale(T, 0.7 + 0.3 * r, fl, 0.7 + 0.3 * r); instM89('w89flame', T, 1);
      const bl = sm(0.55, 1, r); if (bl > 0.01) { M4.copy(T, S); M4.translate(T, 0, 0.8, 0); M4.scale(T, 0.55 * bl, 3.1 * bl * (1 + 0.06 * Math.sin(t * 23)), 0.55 * bl); instM89('w89flame', T, 1, [1, 0.8, 0.5]); }
      break; }
    case 'frost': {
      const g = 0.55 + 0.45 * r;
      for (const s of [-1, 1]) { M4.copy(T, S); M4.translate(T, 0.035 * s, 0.88, 0); M4.rotZ(T, -s * (0.28 + 0.3 * r)); M4.scale(T, g, g, g); instM89('w89iceSide', T, 0.15 + 0.4 * r); }
      const cr = sm(0.45, 1, r); if (cr > 0.01) for (let i = 0; i < 4; i++) { M4.copy(T, S); M4.translate(T, 0, 0.92, 0); M4.rotY(T, i * TAU / 4 + 0.8); M4.translate(T, 0.05, 0, 0); M4.rotZ(T, -0.55); M4.scale(T, 0.7 * cr, 0.8 * cr, 0.7 * cr); instM89('w89iceSide', T, 0.5); }
      break; }
    case 'storm': {
      const sp = 0.1 + 0.35 * r;
      const P = m.prong89 || (m.prong89 = [{ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }]);
      for (const s of [-1, 1]) { M4.copy(T, S); M4.translate(T, 0.05 * s, 0.67, 0); M4.rotZ(T, -s * sp); instM89('w89stormProng', T, 0.1 + 0.3 * r); xf(T, 0, 0.28, 0, P[s < 0 ? 0 : 1]); }
      const mid = sm(0.45, 1, r); if (mid > 0.01) { M4.copy(T, S); M4.translate(T, 0, 0.67, 0); M4.scale(T, 1, mid, 1); instM89('w89stormProng', T, 0.4); xf(T, 0, 0.28, 0, P[2]); } else xf(S, 0, 0.72, 0, P[2]);
      M4.copy(T, S); M4.translate(T, 0, 0.72, 0); const g = 0.018 + 0.016 * r + 0.005 * Math.sin(t * 31); M4.scale(T, g, g, g); instM89('w89glow', T, 1, [0.6, 0.82, 1]); m.prT89 = G.time;
      break; }
    case 'nature': {
      const op = 0.15 + 1.15 * r;
      for (let i = 0; i < 5; i++) { M4.copy(T, S); M4.translate(T, 0, 0.98, 0); M4.rotY(T, i * TAU / 5 + 0.3); M4.translate(T, 0.012, 0, 0); M4.rotZ(T, -op); instM89('w89petal', T, 0.05 + 0.2 * r); }
      M4.copy(T, S); M4.translate(T, 0, 1.0, 0); const g = 0.018 + 0.03 * r; M4.scale(T, g, g, g); instM89('w89glow', T, 1, [1, 0.95, 0.5]);
      break; }
    case 'shadow': {
      const a = 0.75 + 0.85 * r;   /* the blade's swing out from the shaft (0 along it … 1.57 square to it) */
      M4.copy(T, S); M4.translate(T, 0, 0.99, 0.0); M4.rotZ(T, Math.PI / 2 - a); M4.rotY(T, Math.PI); instM89('w89scythe', T, 0.1 + 0.4 * r);
      const gh = sm(0.5, 1, r); if (gh > 0.01) { M4.copy(T, S); M4.translate(T, 0, 0.99, 0); M4.rotZ(T, Math.PI / 2 - a); M4.rotY(T, Math.PI); const k = (1.12 + 0.04 * Math.sin(t * 9)) * gh; M4.scale(T, k, k * 1.25, k); instM89('w89ghost', T, 0.6); }
      break; }
    case 'light': {
      const L = 0.035 + 0.11 * r;
      for (let i = 0; i < 8; i++) { M4.copy(T, S); M4.translate(T, 0, 0.75, 0); M4.rotZ(T, i * TAU / 8 + t * 0.4 * r); M4.translate(T, 0, 0.082, 0); M4.scale(T, 1, L, 1); instM89('w89ray', T, 0.3 + 0.6 * r); }
      const bl = sm(0.5, 1, r); if (bl > 0.01) { M4.copy(T, S); M4.translate(T, 0, 0.8, 0); M4.scale(T, 0.9 * bl, 0.75 * bl, 0.9 * bl); instM89('w89blade', T, 1); }
      break; }
    case 'wind': {
      const sp = 0.1 + 2.3 * r;
      for (let i = 0; i < 9; i++) { M4.copy(T, S); M4.rotZ(T, (i / 8 - 0.5) * sp); M4.translate(T, 0, 0, (i - 4) * 0.0025); instM89('w89slat', T, 0.05 * r); }
      break; }
    case 'water': {
      const g = 0.035 + 0.07 * r; M4.copy(T, S); M4.translate(T, 0, 1.02, 0); M4.scale(T, g, g * (1 + 0.05 * Math.sin(t * 5)), g); instM89('w89water', T, 0.1);
      const st = sm(0.4, 1, r); if (st > 0.01) for (let i = 0; i < 2; i++) { M4.copy(T, S); M4.translate(T, 0, 1.0, 0); M4.rotY(T, t * 3 + i * Math.PI); M4.scale(T, 0.16 * st, 0.5 * st, 0.16 * st); instM89('w89stream', T, 0.1); }
      break; }
    case 'earth': {
      const up = sm(0.25, 1, r);
      if (up > 0.01) for (let i = 0; i < 4; i++) { const a = t * 1.2 + i * TAU / 4; M4.copy(T, S); M4.translate(T, 0, 0.8 + 0.04 * Math.sin(t * 2 + i), 0); M4.rotY(T, a); M4.translate(T, 0.3 + 0.08 * r, 0, 0); M4.rotX(T, t + i); const s = 0.06 * up; M4.scale(T, s, s * 0.8, s); instM89('w89rock', T, 0); }
      for (const s of [-1, 1]) { M4.copy(T, S); M4.translate(T, 0, 0.89, 0.112 * s); const g = 0.025 + 0.012 * r; M4.scale(T, g, g, g * 0.4); instM89('w89glow', T, 0.5 + 0.5 * r, [1, 0.6, 0.15]); }
      break; }
  }
}
/* the release: wakes with a charge, opens at the ultimate (and a while after it) */
function relTick89(m) {
  const now = G.time, dt = clamp(now - (m.relT89 === undefined ? now : m.relT89), 0, 0.1); m.relT89 = now;
  let tg = 0; const c = m.chgSlot === 'basic' ? m.chg || 0 : 0; if (c > 0 || m.lz85) tg = 0.3 + 0.35 * Math.min(1, m.lz85 ? 1 : c);
  if (m.rcT89 > now) tg = Math.max(tg, 0.45);
  if (m.echo27 > now) tg = Math.max(tg, 0.9);   /* (Arcane's Echo running: the orb opens, its crescents spin) */
  if (m.ult89 > now) tg = 1;
  if (m.relKick94 > now) tg = Math.max(tg, 0.78);
  if (m.relTap949 > now) tg = Math.max(tg, 0.42);   /* (every cast flicks it open a moment — pulse949) */
  m.rel89 = (m.rel89 || 0) + (tg - (m.rel89 || 0)) * (1 - Math.exp(-(tg > (m.rel89 || 0) ? 7 : 2.5) * dt));
  return m.rel89;
}
/* the frame's moving parts (renderBase, in the characters' pass) */
function wpnPass89(near, far, fog) {
  if (!IT89M.w89arcShard) sigParts89();
  for (const m of G.mages) {
    if (m.isMon || m.dummy || m.state !== 'alive' || !m.load || !m.P || !m.P.staff || m.hideWpn15) continue;
    const d = hyp(m.pos.x - cam.x, m.pos.z - cam.z); if (d > 70) continue;
    if (m.isPlayer && cam.curDist < 0.55 && G.state === 'play') continue;
    if (d > 5 && typeof inFrust99 === 'function' && !inFrust99(m.pos.x, m.pos.y + 1.2, m.pos.z, 3.5)) continue;
    const S = m.P.staff; if (S[15] !== 1 || !(Math.abs(S[0]) + Math.abs(S[5]) + Math.abs(S[10]) > 0)) continue;
    sigDraw89(m, S, relTick89(m), G.time + (m.id || 0) * 0.37);
  }
  let any = false; for (const T of IT89) if (T.n) { any = true; break; } if (!any) return;
  noVao15(); gl.useProgram(PR.charI.p); curProg = PR.charI; charSet89(PR.charI.u, near, far, fog);
  for (const T of IT89) {
    if (!T.n) continue;
    _bb15(gl.ARRAY_BUFFER, T.buf); gl.bufferSubData(gl.ARRAY_BUFFER, 0, T.d.subarray(0, T.n * 15));
    gl.bindVertexArray(T.vao); vaoOn15 = T.vao; gl.drawArraysInstanced(gl.TRIANGLES, 0, T.mesh.count, T.n); T.n = 0;
  }
  noVao15(); gl.useProgram(PR.char.p); curProg = PR.char;
}
/* the release's light: embers, frost, sparks, pollen, wisps, motes, gusts, drops, grit (the effect dice: never the game's) */
function sigFx89(m) {
  const r = m.rel89 || 0; if (r < 0.15 || G.paused || m.dist > 45 || !m.tip || m.hideWpn15) return;
  const el = sigEl89(m), c = SIG89[el].col, T = m.tip, k = (r - 0.15) / 0.85;
  sprite(T.x, T.y, T.z, 0.25 + 0.55 * k, c[0], c[1], c[2], 0.25 + 0.35 * k);
  if (FXR18() > 0.25 + 0.6 * k) return;
  const v = el === 'fire' || el === 'nature' ? [0, fxr83(0.8, 2.2), 0] : el === 'frost' || el === 'water' ? [fxr83(-0.3, 0.3), fxr83(-1.4, -0.3), fxr83(-0.3, 0.3)] : el === 'wind' ? [fxr83(-2.5, 2.5), fxr83(-0.3, 0.6), fxr83(-2.5, 2.5)] : [fxr83(-0.6, 0.6), fxr83(-0.4, 0.9), fxr83(-0.6, 0.6)];
  part(T.x + fxr83(-0.12, 0.12), T.y + fxr83(-0.1, 0.12), T.z + fxr83(-0.12, 0.12), v[0], v[1], v[2], fxr83(0.4, 0.8), el === 'earth' ? 0.035 : 0.05, 0.01, c[0], c[1], c[2], 1, el === 'earth' ? 9 : 0, 0.2, true);
  if (el === 'storm' && m.prong89 && m.prT89 === G.time) {   /* lightning jumping between the prongs' tips, a crooked line each */
    const P = m.prong89, pairs = r > 0.6 ? [[0, 2], [2, 1], [0, 1]] : [[0, 1]];
    for (const [i, j] of pairs) { if (FXR18() > 0.35 + 0.5 * k) continue; const a = P[i], b = P[j], mx = (a.x + b.x) / 2 + fxr83(-0.04, 0.04), my = (a.y + b.y) / 2 + fxr83(-0.03, 0.06), mz = (a.z + b.z) / 2 + fxr83(-0.04, 0.04);
      beam(a.x, a.y, a.z, mx, my, mz, 0.014, 0.7, 0.88, 1, 1, 0, 1, true); beam(mx, my, mz, b.x, b.y, b.z, 0.014, 0.7, 0.88, 1, 1, 0, 1, true); }
    if (r > 0.6) for (const a of P) {   /* released: bolts leap out of the tips into the air (0.25-0.55 m, seen from the fight's distance) */
      if (FXR18() > 0.25 + 0.45 * k) continue; const L = fxr83(0.25, 0.55), h = fxr83(0, TAU), up = fxr83(-0.2, 0.9), fl = L * (1 - 0.5 * Math.abs(up));
      const ex = a.x + Math.cos(h) * fl, ey = a.y + up * L, ez = a.z + Math.sin(h) * fl, mx = (a.x + ex) / 2 + fxr83(-0.08, 0.08), my = (a.y + ey) / 2 + fxr83(-0.08, 0.08), mz = (a.z + ez) / 2 + fxr83(-0.08, 0.08);
      beam(a.x, a.y, a.z, mx, my, mz, 0.016, 0.7, 0.88, 1, 1, 0, 1, true); beam(mx, my, mz, ex, ey, ez, 0.011, 0.75, 0.9, 1, 0.85, 0, 1, true); sprite(ex, ey, ez, 0.14, 0.7, 0.88, 1, 0.7);
    }
  }
}

/* ---------- the wiring ---------- */
/* what a mage holds: its element's weapon (the hold its moves use: anim38), built for its element */
function equipWeapon11(m) {
  const w = weaponOf(m); if (!w || !m.mesh) return;
  const el = sigEl89(m); m.look66 = SIG89[el].hold; m.wpn = null;
  if (m.wpnObj && m.mesh.staff === m.wpnObj && m.wpnEl === el && m.wpnKind === 'sig89') return;
  if (m.mesh.staff) freeMesh(m.mesh.staff);
  m.mesh.staff = buildSig89(el); m.wpnObj = m.mesh.staff; m.wpnKind = 'sig89'; m.wpnEl = el; m.wpnDk = '';
}
function anim38(m) {
  if (!weaponOf(m)) return null;
  const h = hold89(m); return h === 'staff' ? AN15.staff : h === 'orb' ? AN15.orb : AN15.wand;
}
//# sourceURL=game/4-mages/1920_v88_3_weapons.js
