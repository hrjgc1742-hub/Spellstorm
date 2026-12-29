/* ===== 0300_v15_performance.js · 3 Graphics & Effects ===== */ 'use strict';
/* ===== Performance ===== */
let vaoOn15 = null;
const _vap15 = gl.vertexAttribPointer.bind(gl), _eva15 = gl.enableVertexAttribArray.bind(gl), _dva15 = gl.disableVertexAttribArray.bind(gl), _bb15 = gl.bindBuffer.bind(gl);
function noVao15() { if (vaoOn15) { gl.bindVertexArray(null); vaoOn15 = null; } }
gl.vertexAttribPointer = function (i, n, t, nm, st, of) { noVao15(); _vap15(i, n, t, nm, st, of); };
gl.enableVertexAttribArray = function (i) { noVao15(); _eva15(i); };
gl.disableVertexAttribArray = function (i) { noVao15(); _dva15(i); };
gl.bindBuffer = function (t, b) { if (t === gl.ELEMENT_ARRAY_BUFFER) noVao15(); _bb15(t, b); };
function drawMesh(m, n, from) {   /* (n vertices from vertex `from`; a mesh that keeps something before itself says where it begins — m.first: a ground…) */
  if (!m || !m.count) return;
  if (!m.vao) {
    m.vao = gl.createVertexArray(); gl.bindVertexArray(m.vao); vaoOn15 = m.vao; _bb15(gl.ARRAY_BUFFER, m.buf);
    for (let i = 0; i < 4; i++) _eva15(i);
    _vap15(0, 3, gl.FLOAT, false, 44, 0); _vap15(1, 3, gl.FLOAT, false, 44, 12); _vap15(2, 4, gl.FLOAT, false, 44, 24); _vap15(3, 1, gl.FLOAT, false, 44, 40);
  } else if (vaoOn15 !== m.vao) { gl.bindVertexArray(m.vao); vaoOn15 = m.vao; }
  gl.drawArrays(gl.TRIANGLES, from === undefined ? m.first || 0 : from, n === undefined ? m.count : n);
}


/* ---------- one draw per mage ---------- */
const BONES15 = new Float32Array(16 * NBONE855), ZERO15 = new Float32Array(16);   /* (0 body, 1 head, 2-3 arms, 4 staff, 5 off hand, 6-9 legs, 10-11 forearms, 12-15 the skirt's front, left, back and right panels, 16-17 sockets, 18-19 shoulders, 20 hood, 21-22 the sleeves' cuffs, 23-26 the skirt's front, left, back and right panels below the knee: v2.24) */
function skinOf15(m) {
  if (m.bare90 && !m.cl65on && m.mesh && m.mesh.bodyC) { const was = m.cl65on; m.cl65on = true; try { return skinOf15(m); } finally { m.cl65on = was; } }   /* (the Tailor's boots view: skinned as with cloth on) */
  const M = m.mesh; if (!M || !M.body || !M.body.cpu || !M.head || !M.head.cpu || !M.arm || !M.arm.cpu) return null;
  const st = M.staff && M.staff.cpu ? M.staff : null, leg = M.leg && M.leg.cpu ? M.leg : null, shin = M.shin && M.shin.cpu ? M.shin : null, off = M.off && M.off.cpu ? M.off : null, ex = M.extra15 || null;
  const cl = m.cl65on && (!m.cl65 || m.cl65.init || m.bare90), body = cl && M.bodyC ? M.bodyC : M.body, head = cl && M.headC ? M.headC : M.head, alt = body !== M.body || head !== M.head;   /* the cloth variant up close */
  const K = alt ? m._sk15c : m._sk15;
  if (K && K.body === body && K.head === head && K.arm === M.arm && K.staff === st && K.off === off && K.ex === ex && K.leg === leg && K.shin === shin) return K.mesh;
  if (K && K.mesh) freeMesh(K.mesh);
  const parts = [[body, 0], [head, 1], [M.arm, 2], [M.arm, 3]];
  if (leg) parts.push([leg, 6], [leg, 7]); if (shin) parts.push([shin, 8], [shin, 9]); if (st) parts.push([st, 4]); if (off) parts.push([off, 5]); if (ex) parts.push([ex.mesh, ex.bone]);
  let n = 0; for (const p of parts) n += p[0].cpu.length;
  const f = new Float32Array(n); let o = 0;
  for (const [mm, b] of parts) {
    f.set(mm.cpu, o); const e = o + mm.cpu.length;
    if (mm === M.arm && (b === 2 || b === 3)) { const fb = b === 2 ? 10 : 11, sb = b === 2 ? 16 : 17, cb = b === 2 ? 21 : 22, sl = sleeve855(M.arm), Rs = sl && hangs21(m.col) ? sl[2] : 0; for (let k = o; k < e; k += 11) f[k + 10] = f[k + 1] > SLV892.y0 ? sleeveW892(f[k + 1], b, sb) : (Rs && cuffW21(f[k], f[k + 1], f[k + 2], fb, cb, Rs)) || elbow855(f[k + 1], b, fb); }   /* below the elbow, the forearm's bone (blended across the elbow) */
    else if (b === 0) for (let k = o; k < e; k += 11) f[k + 10] = f[k + 10] === SHB893 ? shoulderW893(f[k], f[k + 1], f[k + 2]) : f[k + 10] === HDB893 ? hoodW893(f[k], f[k + 1], f[k + 2]) : skirtW855(f[k], f[k + 1], f[k + 2]);   /* (what lies over the shoulders follows the arms in part) */   /* (below the belt, the skirt's halves that follow the legs) */
    else for (let k = o; k < e; k += 11) f[k + 10] = -(b + 1);
    o = e;
  }
  const buf = gl.createBuffer(); _bb15(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
  const mesh = { buf, count: n / 11 };
  const R = { body, head, arm: M.arm, staff: st, off, ex, leg, shin, mesh }; if (alt) m._sk15c = R; else m._sk15 = R;
  return mesh;
}

//# sourceURL=game/3-graphics/0300_v15_performance.js
