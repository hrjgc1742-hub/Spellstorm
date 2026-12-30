/* ===== 1250_graphics-glow-colour-grade-sun.js · 3 Graphics & Effects ===== */ 'use strict';
/* ===== graphics: glow & colour grade, sun shadows, spell lights ===== */
const PP = { ok: GL2, w: 0, h: 0, mw97: 0, mh97: 0, msFbo: null, msCol: null, msDep: null, softFbo99: null, softTex99: null, softOk99: GL2, softReady99: false, fxaaOk99: GL2, fxaaW: 0, fxaaH: 0, fxaaFbo99: null, fxaaTex99: null, fxaaDep99: null, scene: null, b: [], samples: 0 };
const _outMages99 = [];
const FX99_UI = { lowHp: 0, freeze: 0, dash: 0, ult: 0, ur: 1, ug: 0.85, ub: 0.45, t: 0 };
function calcFx99() {
  const now = performance.now(), d = Math.min(0.1, (now - (FX99_UI.t || now)) / 1000); FX99_UI.t = now;
  const k = 1 - Math.exp(-8 * d), p = G.player, rm = G.opts && G.opts.rm, fl = (G.opts && G.opts.flash !== undefined) ? G.opts.flash : 1;
  let tLow = 0, tFrz = 0, tDsh = 0, tUlt = 0;
  if (p && p.state === 'alive' && G.state === 'play') {
    const hpR = p.hp / Math.max(1, p.maxHp);
    if (hpR < 0.35) tLow = clamp((0.35 - hpR) / 0.25, 0, 1) * (rm ? 0.65 : 0.72 + 0.28 * Math.sin(G.time * 5.2));
    if (p.rootKind === 'ice' && p.rootT > 0) tFrz = 1;
    else if (p.chillT76 > 0) tFrz = 0.45;
    const sp = hyp(p.vel.x, p.vel.z);
    if (!rm && (p.dash14 > G.time || sp > 10.5 || p.gliding)) tDsh = p.dash14 > G.time ? 0.9 : clamp((sp - 10) / 8, 0.2, 0.65);
    if (p.ult89 > G.time) {
      tUlt = clamp((p.ult89 - G.time) / 0.6, 0, 1) * (rm ? 0.55 : 0.8 + 0.2 * Math.sin(G.time * 7));
      const el = typeof bookOf38 === 'function' ? bookOf38(p) : 'arcane';
      const ec = (typeof ELEM !== 'undefined' && ELEM[el] && ELEM[el].col) || [1, 0.85, 0.45];
      FX99_UI.ur = ec[0]; FX99_UI.ug = ec[1]; FX99_UI.ub = ec[2];
    }
  }
  const sc = clamp(fl, 0.25, 1);
  FX99_UI.lowHp += (tLow * sc - FX99_UI.lowHp) * k;
  FX99_UI.freeze += (tFrz * sc - FX99_UI.freeze) * k;
  FX99_UI.dash += (tDsh * sc - FX99_UI.dash) * k;
  FX99_UI.ult += (tUlt * sc - FX99_UI.ult) * k;
}
function ensureFxaa99(w, h) {
  if (!PP.fxaaOk99 || !GL2 || !PR.fxaa99) return false;
  if (PP.fxaaFbo99 && PP.fxaaW === w && PP.fxaaH === h) return true;
  try {
    if (PP.fxaaFbo99) { gl.deleteFramebuffer(PP.fxaaFbo99); gl.deleteTexture(PP.fxaaTex99); gl.deleteRenderbuffer(PP.fxaaDep99); PP.fxaaFbo99 = null; }
    const t = mkTex(w, h), f = gl.createFramebuffer(), d = gl.createRenderbuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
    gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h);
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('fxaa target incomplete');
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    PP.fxaaFbo99 = f; PP.fxaaTex99 = t; PP.fxaaDep99 = d; PP.fxaaW = w; PP.fxaaH = h;
    return true;
  } catch (e) { PP.fxaaOk99 = false; gl.bindFramebuffer(gl.FRAMEBUFFER, null); return false; }
}
function postFxaa99(W, H) {
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H);
  gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(false);
  const u = useProg(PR.fxaa99);
  gl.bindBuffer(gl.ARRAY_BUFFER, WORLD.sky); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, PP.fxaaTex99); gl.uniform1i(u.uScene, 0);
  gl.uniform2f(u.uPx, 1 / W, 1 / H);
  gl.uniform4f(u.uFx99, FX99_UI.lowHp, FX99_UI.freeze, FX99_UI.dash, FX99_UI.ult);
  gl.uniform3f(u.uUltC, FX99_UI.ur, FX99_UI.ug, FX99_UI.ub);
  gl.uniform1f(u.uTime, G.time % 1000);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.depthMask(true); gl.enable(gl.DEPTH_TEST);
}
function mkTex(w, h) { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); return t; }
function mkTarget(w, h) { const t = mkTex(w, h), f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return { t, f, w, h }; }
function freeTarget(r) { if (r) { gl.deleteTexture(r.t); gl.deleteFramebuffer(r.f); } }
function ensurePost(w, h) {
  if (!PP.ok) return false;
  const mg = VISUAL_PROFILE, ms = mg.msaa | 0;
  const wantS = ms > 0 ? Math.min(w * h > (mg.msaaPx || 2.6e6) ? 2 : ms, gl.getParameter(gl.MAX_SAMPLES) || 0) : 0;
  if (PP.w === w && PP.h === h && PP.msFbo && PP.samples === wantS) return true;
  try {
    if (PP.msFbo) { gl.deleteFramebuffer(PP.msFbo); gl.deleteRenderbuffer(PP.msCol); gl.deleteRenderbuffer(PP.msDep); freeTarget(PP.scene); PP.b.forEach(freeTarget); PP.b = []; }
    if (PP.softFbo99) { gl.deleteFramebuffer(PP.softFbo99); PP.softFbo99 = null; }
    if (PP.softTex99) { gl.deleteTexture(PP.softTex99); PP.softTex99 = null; }
    PP.softReady99 = false;
    PP.samples = wantS;   /* 0x on Minimum, 2x/4x on Recommended, full 4x on Max */
    PP.msFbo = gl.createFramebuffer(); PP.msFbo.dt97 = true; gl.bindFramebuffer(gl.FRAMEBUFFER, PP.msFbo);   /* (its depth is a texture: the outlines) */
    PP.msCol = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, PP.msCol); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, PP.samples, gl.RGBA8, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, PP.msCol);
    PP.msDep = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, PP.msDep); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, PP.samples, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, PP.msDep);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('scene target incomplete');
    PP.scene = mkTarget(w, h);
    if (PP.softOk99 && gl.resolveDepth99) {
      const st = gl.createTexture(); st.depth = true; st.w = w; st.h = h;
      gl.bindTexture(gl.TEXTURE_2D, st);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      const sf = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, sf);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, st, 0);
      PP.softTex99 = st; PP.softFbo99 = sf;
    }
    const w2 = Math.max(1, w >> 1), h2 = Math.max(1, h >> 1), w4 = Math.max(1, w >> 2), h4 = Math.max(1, h >> 2), w8 = Math.max(1, w >> 3), h8 = Math.max(1, h >> 3);
    PP.b = [mkTarget(w2, h2), mkTarget(w4, h4), mkTarget(w4, h4), mkTarget(w8, h8), mkTarget(w8, h8)];
    outlineTargets97(w, h);   /* the characters' mask and the scene's depth (outline97) */
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); PP.w = w; PP.h = h; PP.fails = 0; return true;
  } catch (e) { PP.fails = (PP.fails || 0) + 1; gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (PP.fails >= 3) { PP.ok = false; console.warn('glow effects turned off:', e.message); gfxOff83('glow'); } return false; }   /* (and a note says so: GPU83) */
}

/* ---------- character outlines ("a subtle black outline around characters … capes, robes … bosses … about 1–2) ---------- */
const OUT97 = { on: true, far: 90, px: 0.85, fade: [38, 85], a: 0.22, R: [0, 0, 1, 1] };   /* whisper-soft crisp silhouette edge with zero pixel crawl */
/* the box on screen (0-1) round a character */
function outBox97(m, R) {
  const M = VPM, x = m.pos.x, y = m.pos.y + (m.isMon ? (m.hitY || 1) : 1.0), z = m.pos.z, rr = m.isMon ? (m.hitR || 1) * 2.2 + (m.hitY || 1) * 1.2 + 1 : 1.9;
  const cw = M[3] * x + M[7] * y + M[11] * z + M[15]; if (cw < rr + 0.5) { R[0] = R[1] = 0; R[2] = R[3] = 1; return; }   /* (near the camera: the whole screen) */
  const cx = (M[0] * x + M[4] * y + M[8] * z + M[12]) / cw * 0.5 + 0.5, cy = (M[1] * x + M[5] * y + M[9] * z + M[13]) / cw * 0.5 + 0.5;
  const rx = rr * PROJ[0] / cw * 0.5 * 1.15 + 0.004, ry = rr * PROJ[5] / cw * 0.5 * 1.15 + 0.006;
  R[0] = Math.min(R[0], cx - rx); R[1] = Math.min(R[1], cy - ry); R[2] = Math.max(R[2], cx + rx); R[3] = Math.max(R[3], cy + ry);
}
function outlineTargets97(w, h) {
  PP.dep97 = { alias: gl.depthTex97 ? gl.depthTex97(PP.msFbo) : null };   /* (a texture handle on the scene target's depth) */
  if (PP.mFbo97) { gl.deleteFramebuffer(PP.mFbo97); PP.mFbo97 = null; }
  if (PP.mTex97) { gl.deleteTexture(PP.mTex97); PP.mTex97 = null; }
  if (PP.mDep97) { gl.deleteRenderbuffer(PP.mDep97); PP.mDep97 = null; }
  const mw = Math.max(1, w >> 1), mh = Math.max(1, h >> 1);
  const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, mw, mh, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  const d = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, d); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, mw, mh); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
  PP.mFbo97 = f; PP.mTex97 = t; PP.mDep97 = d; PP.mw97 = mw; PP.mh97 = mh; PP.mN97 = 0;
}
function outline97(near, far, fog) {
  PP.mN97 = 0; if (!OUT97.on || OUT97.a <= 0.001 || !PP.mFbo97 || !PP.dep97 || !PP.dep97.alias || !gl.depthTex97) return;
  _outMages99.length = 0;
  for (const m of G.mages) {
    if ((m.state !== 'alive' && m.state !== 'drop') || m.fall60 || m.dist > OUT97.far || m.ghost62) continue;
    if (m.isPlayer && cam.curDist < 0.55 && G.state === 'play') continue;
    if (m.dist >= 6 && !inFrust99(m.pos.x, m.pos.y + (m.isMon ? (m.hitY || 2) * 0.5 : 1.0), m.pos.z, m.isMon ? (m.hitR || 2) * 2.85 + (m.hitY || 2) * 1.2 + 2.5 : 3.2)) continue;
    if (!_outMages99.length) { OUT97.R[0] = OUT97.R[1] = 1; OUT97.R[2] = OUT97.R[3] = 0; } outBox97(m, OUT97.R);
    _outMages99.push(m);
  }
  const n = _outMages99.length; if (!n) return;   /* early-skip clear + pass when no mages are in outline range */
  gl.bindFramebuffer(gl.FRAMEBUFFER, PP.mFbo97); gl.viewport(0, 0, PP.mw97, PP.mh97); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.disable(gl.BLEND); gl.colorMask(true, true, true, true);
  gl.mask97 = true;
  try {
    let u = charPass89(near, far, fog);
    for (let i = 0; i < n; i++) drawMage(_outMages99[i], u);
    /* the cloaks as the scene drew them this frame (capeBuf still holds them: no second build), the skirts, the long hair */
    u = charPass89(near, far, fog); gl.uniform1f(u.uWO, 1);   /* (the cloth is in world space: no mage's matrix, capes or none) */
    if (CE74.n && capeBuf) { gl.bindBuffer(gl.ARRAY_BUFFER, capeBuf); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 44, 12); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 44, 24); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 44, 40); gl.drawArrays(gl.TRIANGLES, 0, CE74.n / 11); }
    drawCloth65();
    if (N69M97 && CB69) { useProg(PR.world); gl.bindBuffer(gl.ARRAY_BUFFER, CB69); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 44, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 44, 12); gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 44, 24); gl.vertexAttribPointer(3, 1, gl.FLOAT, false, 44, 40); gl.drawArrays(gl.TRIANGLES, 0, N69M97 / 11); }
  } finally { gl.mask97 = false; useProg(PR.world); }
  PP.mN97 = n;
  gl.bindFramebuffer(gl.FRAMEBUFFER, PP.msFbo);
}
function postFX(W, H) {
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, PP.msFbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, PP.scene.f);
  gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);
  gl.bindFramebuffer(gl.READ_FRAMEBUFFER, null); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null);
  gl.disable(gl.DEPTH_TEST); gl.disable(gl.BLEND); gl.depthMask(false);
  const b = PP.b;
  const pass = (prog, tgt, setup) => { const u = useProg(prog); gl.bindFramebuffer(gl.FRAMEBUFFER, tgt ? tgt.f : null); gl.viewport(0, 0, tgt ? tgt.w : W, tgt ? tgt.h : H); gl.bindBuffer(gl.ARRAY_BUFFER, WORLD.sky); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.activeTexture(gl.TEXTURE0); setup(u); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  pass(PR.bright, b[0], u => { gl.bindTexture(gl.TEXTURE_2D, PP.scene.t); gl.uniform1i(u.uTex, 0); gl.uniform2f(u.uPx, 0.5 / W, 0.5 / H); gl.uniform1f(u.uTh, G.state === 'menu' ? 0.92 : EFFECT_PROFILE.th); });
  pass(PR.blur, b[1], u => { gl.bindTexture(gl.TEXTURE_2D, b[0].t); gl.uniform1i(u.uTex, 0); gl.uniform2f(u.uDir, 1 / b[0].w, 0); });
  pass(PR.blur, b[2], u => { gl.bindTexture(gl.TEXTURE_2D, b[1].t); gl.uniform1i(u.uTex, 0); gl.uniform2f(u.uDir, 0, 1 / b[1].h); });
  pass(PR.blur, b[3], u => { gl.bindTexture(gl.TEXTURE_2D, b[2].t); gl.uniform1i(u.uTex, 0); gl.uniform2f(u.uDir, 1.5 / b[2].w, 0); });
  pass(PR.blur, b[4], u => { gl.bindTexture(gl.TEXTURE_2D, b[3].t); gl.uniform1i(u.uTex, 0); gl.uniform2f(u.uDir, 0, 1.5 / b[3].h); });
  let bhX = 0.5, bhY = 0.5, bhR = 0.05, bhW = 0, bhSw = 0, bhCw = 0;
  if (typeof G !== 'undefined' && G.p66 && typeof BH97 !== 'undefined' && typeof bhY97 === 'function') {
    let bestD = 240;
    for (const E of G.p66) {
      if (E.k !== 'arcUlt76') continue;
      const d = hyp(E.x - cam.x, E.z - cam.z); if (d >= bestD) continue;
      const y = bhY97(E), M = VPM, cw = M[3] * E.x + M[7] * y + M[11] * E.z + M[15];
      if (cw <= 0.5) continue;
      const cx = (M[0] * E.x + M[4] * y + M[8] * E.z + M[12]) / cw * 0.5 + 0.5;
      const cy = (M[1] * E.x + M[5] * y + M[9] * E.z + M[13]) / cw * 0.5 + 0.5;
      if (cx < -0.5 || cx > 1.5 || cy < -0.5 || cy > 1.5) continue;
      const t = E.t, B = BH97, sz = Math.max(0.05, bhSize97(t) || (t < B.boomT ? B.size * clamp(t / B.warn, 0, 1) * 0.35 : B.size));
      const ry = clamp(sz * PROJ[5] / cw * 0.5, 0.014, 0.34);
      let str = 0, sw = 0;
      if (t < B.boomT) {
        const g = clamp(t / B.warn, 0, 1);
        const pu = t > B.unst ? (t - B.unst) / (B.boomT - B.unst) : 0;
        const pulse = pu > 0 ? 1 + 0.35 * Math.sin(pu * Math.PI) : 1;
        str = g * pulse * clamp(1 - d / 240, 0.1, 1);
      } else if (t < B.boomT + 0.95) {
        sw = clamp((t - B.boomT) / 0.95, 0, 1);
        str = Math.max(0, 1 - sw * 3.5) * clamp(1 - d / 240, 0.1, 1);
      }
      if (str > 0.001 || sw > 0.001) { bestD = d; bhX = cx; bhY = cy; bhR = ry; bhW = str; bhSw = sw; bhCw = cw; }
    }
  }
  const hasBh = bhW > 0.001 || bhSw > 0.001, bhDep = hasBh && PP.dep97 && PP.dep97.alias;
  pass(PR.comp, null, u => { gl.bindTexture(gl.TEXTURE_2D, PP.scene.t); gl.uniform1i(u.uScene, 0); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b[2].t); gl.uniform1i(u.uB1, 1); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, b[4].t); gl.uniform1i(u.uB2, 2); gl.uniform3f(u.uBl, 0.7 * EFFECT_PROFILE.bloom, 0.85 * EFFECT_PROFILE.bloom, 0.5); gl.uniform1f(u.uHurt, 0);
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, PP.mN97 ? PP.mTex97 : null); gl.uniform1i(u.uMask, 3); gl.activeTexture(gl.TEXTURE4); gl.bindTexture(gl.TEXTURE_2D, (PP.mN97 || bhDep) ? PP.dep97 : null); gl.uniform1i(u.uDepth, 4);
    gl.uniform4f(u.uOut, PP.mN97 ? OUT97.a : 0, OUT97.px / W, OUT97.px / H, bhDep ? 1 : 0); gl.uniform2f(u.uOutF, OUT97.fade[0], OUT97.fade[1]); { const R = OUT97.R; gl.uniform4f(u.uOutR, R[0], R[1], R[2], R[3]); }
    if (u.uBH) gl.uniform4f(u.uBH, bhX, bhY, bhR, bhW);
    if (u.uBH2) gl.uniform4f(u.uBH2, W / Math.max(1, H), G.time || 0, bhSw, bhCw);
    if (u.uSharp) gl.uniform1f(u.uSharp, VISUAL_PROFILE.sharp !== undefined ? VISUAL_PROFILE.sharp : 0.56);
    if (u.uFx99) gl.uniform4f(u.uFx99, FX99_UI.lowHp, FX99_UI.freeze, FX99_UI.dash, FX99_UI.ult);
    if (u.uUltC) gl.uniform3f(u.uUltC, FX99_UI.ur, FX99_UI.ug, FX99_UI.ub); });
  gl.activeTexture(gl.TEXTURE0); gl.depthMask(true); gl.enable(gl.DEPTH_TEST);
}
const SHD = { ok: GL2, size: 0, fbo: null, tex: null, lvp: M4.create(), view: M4.create(), proj: M4.create(), on: false, fade: 0, fails: 0, dummy: null, valid: false, frame: 0, lastCx: 0, lastCy: 0, lastCz: 0, lastSunY: -9, lastSz: 0 };
/* 6-plane Gribb-Hartmann frustum extractor (5 floats/plane: nx, ny, nz, d, hypot(nx, nz)) */
const FRUST99 = new Float32Array(30), SFRUST99 = new Float32Array(25);
let _frustOk99 = false, _shdFrustOk99 = false;
function extractPlanes99(M, out, nPlanes) {
  const set = (p, a, b, c, d) => { const l = Math.hypot(a, b, c) || 1, o = p * 5, na = a / l, nc = c / l; out[o] = na; out[o + 1] = b / l; out[o + 2] = nc; out[o + 3] = d / l; out[o + 4] = Math.hypot(na, nc); };
  set(0, M[3] + M[0], M[7] + M[4], M[11] + M[8], M[15] + M[12]);
  set(1, M[3] - M[0], M[7] - M[4], M[11] - M[8], M[15] - M[12]);
  set(2, M[3] + M[1], M[7] + M[5], M[11] + M[9], M[15] + M[13]);
  set(3, M[3] - M[1], M[7] - M[5], M[11] - M[9], M[15] - M[13]);
  set(4, M[3] - M[2], M[7] - M[6], M[11] - M[10], M[15] - M[14]);   /* Far */
  if (nPlanes > 5) set(5, M[3] + M[2], M[7] + M[6], M[11] + M[10], M[15] + M[14]);   /* Near (skipped for shadow casters) */
}
function inFrust99(x, y, z, r) {
  if (!_frustOk99) return true;
  const F = FRUST99;
  for (let i = 0; i < 30; i += 5) if (F[i] * x + F[i + 1] * y + F[i + 2] * z + F[i + 3] < -r) return false;
  return true;
}
function inFrustCol99(x, z, r, y0, y1) {
  if (!_frustOk99) return true;
  const F = FRUST99;
  for (let i = 0; i < 30; i += 5) { const b = F[i + 1]; if (F[i] * x + F[i + 2] * z + F[i + 3] + b * (b >= 0 ? y1 : y0) + r * F[i + 4] < 0) return false; }
  return true;
}
function inShd99(x, y, z, r) {
  if (!_shdFrustOk99) return true;
  const F = SFRUST99;
  for (let i = 0; i < 25; i += 5) if (F[i] * x + F[i + 1] * y + F[i + 2] * z + F[i + 3] < -r) return false;
  return true;
}
function inShdCol99(x, z, r, y0, y1) {
  if (!_shdFrustOk99) return true;
  const F = SFRUST99;
  for (let i = 0; i < 25; i += 5) { const b = F[i + 1]; if (F[i] * x + F[i + 2] * z + F[i + 3] + b * (b >= 0 ? y1 : y0) + r * F[i + 4] < 0) return false; }
  return true;
}
function ensureShadow(size) {
  if (!SHD.ok) return false;
  if (SHD.size === size && SHD.fbo) return true;
  try {
    if (SHD.fbo) { gl.deleteFramebuffer(SHD.fbo); gl.deleteTexture(SHD.tex); }
    SHD.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, SHD.tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, size, size, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    SHD.fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, SHD.fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, SHD.tex, 0);
    gl.drawBuffers([gl.NONE]); gl.readBuffer(gl.NONE);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) throw new Error('shadow target incomplete');
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); SHD.size = size; SHD.fails = 0; SHD.valid = false; return true;
  } catch (e) { SHD.fails = (SHD.fails || 0) + 1; gl.bindFramebuffer(gl.FRAMEBUFFER, null); if (SHD.fails >= 3) { SHD.ok = false; console.warn('sun shadows turned off:', e.message); gfxOff83('shadow'); } return false; }
}
function renderShadows(g) {
  SHD.on = false; SHD.fade = 0;
  const maxSz = (gl.getParameter && gl.getParameter(gl.MAX_TEXTURE_SIZE)) || 2048;
  const shSz = Math.min(g.shadow, maxSz);
  if (!shSz || TOD.sun[1] < 0.05 || !ensureShadow(shSz)) return false;
  SHD.fade = clamp((TOD.sun[1] - 0.05) / 0.1, 0, 1);
  const f = focusMage(), fx = f ? f.pos.x : cam.x, fy = f ? f.pos.y : cam.y - 2, fz = f ? f.pos.z : cam.z, ext = g.ext;
  const hf = hyp(cam.fx, cam.fz) || 1, s = TOD.sun, D = 300, tx = 2 * ext / shSz;
  let cx = fx + cam.fx / hf * ext * 0.35, cz = fz + cam.fz / hf * ext * 0.35, cy = fy;
  /* snap the box to whole shadow texels in the sun's frame so shadows don't shimmer while you move */
  let rx = s[2], rz = -s[0]; const rl = hyp(rx, rz) || 1; rx /= rl; rz /= rl; const ux = -s[1] * rz, uy = s[2] * rx - s[0] * rz, uz = s[1] * rx;
  const pr = cx * rx + cz * rz, pu = cx * ux + cy * uy + cz * uz, dr = Math.round(pr / tx) * tx - pr, du = Math.round(pu / tx) * tx - pu;
  cx += rx * dr + ux * du; cy += uy * du; cz += rz * dr + uz * du;
  /* smart throttling: reuse cached shadow map unless sun/box shifted noticeably or cadence elapsed (35-50% lower GPU shadow cost) */
  SHD.frame = (SHD.frame + 1) | 0;
  const every = g.post ? 2 : 3;
  const needRedraw = !SHD.valid || SHD.lastSz !== shSz || Math.abs(s[1] - SHD.lastSunY) > 0.004 || hyp(cx - SHD.lastCx, cz - SHD.lastCz) > tx * 4 || Math.abs(cy - SHD.lastCy) > 1.0 || (SHD.frame % every === 0);
  if (!needRedraw) { SHD.on = true; return false; }
  SHD.valid = true; SHD.lastSz = shSz; SHD.lastSunY = s[1]; SHD.lastCx = cx; SHD.lastCy = cy; SHD.lastCz = cz;
  M4.lookAt(SHD.view, cx + s[0] * D, cy + s[1] * D, cz + s[2] * D, cx, cy, cz);
  M4.ortho(SHD.proj, -ext, ext, -ext, ext, 1, D + 260);
  M4.mul(SHD.lvp, SHD.proj, SHD.view);
  extractPlanes99(SHD.lvp, SFRUST99, 5); _shdFrustOk99 = true;
  gl.bindFramebuffer(gl.FRAMEBUFFER, SHD.fbo); gl.viewport(0, 0, SHD.size, SHD.size);
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.8, 3.5);
  const u = useProg(PR.shadow); gl.uniformMatrix4fv(u.uLVP, false, SHD.lvp); gl.uniform1f(u.uTime, G.time); gl.uniformMatrix4fv(u.uModel, false, IDM);
  const R = ext * 1.45 + 30;
  for (const c of WORLD.chunks) if (c && c.mesh && hyp(c.x - cx, c.z - cz) - c.r < R && inShdCol99(c.x, c.z, c.r + 2, -20, 200)) drawMesh(c.mesh);
  for (const U of WORLD.blds) if (U && U.mesh && hyp(U.o.x - cx, U.o.z - cz) - U.r < R && inShdCol99(U.o.x, U.o.z, U.r + 2, U.y0 !== undefined ? U.y0 - 2 : -20, U.y1 !== undefined ? U.y1 + 4 : 200)) drawMesh(U.mesh);   /* (buildings cast their shadows even when faded) */
  for (const m of G.mages) if ((m.state === 'alive' || m.state === 'drop' || m.fall60) && hyp(m.pos.x - cx, m.pos.z - cz) < ext * 1.45 && inShd99(m.pos.x, m.pos.y + (m.isMon ? (m.hitY || 2) * 0.5 : 1.0), m.pos.z, m.isMon ? (m.hitR || 2) * 2.85 + (m.hitY || 2) * 1.2 + 2.5 : 3.5)) drawMage(m, u);
  gl.uniformMatrix4fv(u.uModel, false, IDM); drawCloth65(); draw69();   /* the moving cloth casts its shadow too (strands, flags, ropes) */
  gl.uniformMatrix4fv(u.uModel, false, IDM);
  gl.disable(gl.POLYGON_OFFSET_FILL);
  SHD.on = true; return true;
}
const LPOS = new Float32Array(32), LCOL = new Float32Array(32), _LPOOL99 = [];
let _LCOUNT99 = 0;
function gatherLights(maxN) {
  _LCOUNT99 = 0; const cx = cam.x, cz = cam.z, lim = Math.min(8, maxN);
  const add = (x, y, z, r, col, inten) => {
    inten *= FXL; const d2 = (x - cx) * (x - cx) + (z - cz) * (z - cz); if (d2 > 19600 || inten <= 0.02) return;
    const vis = inFrust99(x, y, z, r) ? 1.0 : 0.25;
    let o = _LPOOL99[_LCOUNT99]; if (!o) o = _LPOOL99[_LCOUNT99] = { x: 0, y: 0, z: 0, r: 0, cr: 0, cg: 0, cb: 0, i: 0, s: 0 };
    o.x = x; o.y = y; o.z = z; o.r = r; o.cr = col[0]; o.cg = col[1]; o.cb = col[2]; o.i = inten; o.s = vis * inten * r / (1 + d2 / 900);
    _LCOUNT99++;
  };
  for (const p of G.proj) { if (p.wait > 0) continue; const k = p.k, big = k === 'fireball'; add(p.x, p.y, p.z, big ? 11 : k === 'ember' ? 4 : 7, p.col, k === 'fireball' || k === 'firebolt' ? 1.7 : 1.15); }
  for (const f of G.flashes) { const k = 1 - f.t / f.life; add(f.x, f.y, f.z, f.R, f.col, f.i * k * k); }
  for (const z of G.zones) add(z.x, z.y + 1.5, z.z, z.R * 1.5, z.col || (z.k === 'lava' ? [1, 0.42, 0.08] : [0.85, 0.92, 1]), (z.k === 'lava' || z.k === 'firewall' || z.k === 'firestorm') ? 1.6 : 0.9);
  lights2(add); lights4(add); lights5(add); lights9(add); lightsM15(add);
  const n = Math.min(lim, _LCOUNT99);
  for (let i = 0; i < n; i++) {
    let best = i;
    for (let j = i + 1; j < _LCOUNT99; j++) if (_LPOOL99[j].s > _LPOOL99[best].s) best = j;
    if (best !== i) { const tmp = _LPOOL99[i]; _LPOOL99[i] = _LPOOL99[best]; _LPOOL99[best] = tmp; }
    const L = _LPOOL99[i], k = i * 4;
    LPOS[k] = L.x; LPOS[k + 1] = L.y; LPOS[k + 2] = L.z; LPOS[k + 3] = L.r;
    LCOL[k] = L.cr; LCOL[k + 1] = L.cg; LCOL[k + 2] = L.cb; LCOL[k + 3] = L.i;
  }
  return nL15 = n;
}
/* effects use the single fixed profile above; there is no effects selector. */
let FXL = EFFECT_PROFILE.light;
function flash(x, y, z, R, col, i) { R *= 0.75; i = (i || 2.2) * 0.45; if (hyp(x - cam.x, z - cam.z) > 200) return; G.flashes.push({ x, y, z, R, col, i, t: 0, life: 0.5 }); }   /* (dimmer, smaller: v20) */
/* the canvas size comes from the size the resize event saved (HW, HH): reading innerWidth every frame forced a page layout */
function resizeGL() {
  const g = VISUAL_PROFILE, cw = HW || innerWidth, ch = HH || innerHeight;
  let d = Math.min(window.devicePixelRatio || 1, g.dpr); if (d > 1 && cw * ch * d * d > g.px) d = Math.max(1, Math.sqrt(g.px / (cw * ch)));   /* a pixel budget for hi-DPI screens (a 4K laptop on High drew 8 million pixels, 4x anti-aliased) */
  const s = d * g.scale * dynScale;
  const w = Math.max(1, Math.round(cw * s)), h = Math.max(1, Math.round(ch * s));
  if (glc.width !== w || glc.height !== h) { glc.width = w; glc.height = h; }
}
function fxPtr() { gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 40, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 40, 12); gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 40, 28); }
function buildFXBase(far) {
  drawParts(far);
  for (const m of G.mages) {
    if (m.state !== 'alive' || m.dist > 70) continue;
    const hA = m.pos.y - m.groundY; if (hA > 12) continue;
    const onT = m.groundY <= terrainH(m.pos.x, m.pos.z) + 0.15;
    /* the contact blob fades smoothly as dynamic sun shadows fade in (never double-darkening at dawn/dusk). */
    const bA = SHD.on ? 1 - SHD.fade : 1;
    if (bA > 0.02 && (m.dist < 6 || inFrust99(m.pos.x, m.groundY + 0.2, m.pos.z, 1.5))) groundQuad(m.pos.x, m.pos.z, 0.6 + hA * 0.04, onT ? undefined : m.groundY + 0.06, 0.5 * (1 - hA / 12) * bA);
  }
  for (const p of G.proj) { if (p.wait > 0 || inFrust99(p.x, p.y, p.z, 12)) drawProj(p); }
  for (const m of G.mages) { if ((m.state !== 'alive' && m.state !== 'drop') || m.dist > 70 || m.isMon) continue; if (m.dist >= 5 && !inFrust99(m.tip.x, m.tip.y, m.tip.z, 1.5)) continue; const c = m.col.orb; sprite(m.tip.x, m.tip.y, m.tip.z, 0.2 + Math.max(0, m.castT) * 0.7, c[0], c[1], c[2], 0.55); }
    /* (the Reflect Ward's glow is gone — nothing raises one) */
  for (const m of G.mages) {
    const shield94 = m.shield + (m.jdShield94 || 0); if (m.state !== 'alive' || shield94 <= 0.5 || m.dist > 60) continue;
    if (m.dist >= 5 && !inFrust99(m.pos.x, m.pos.y + 1.0, m.pos.z, 2.0)) continue;
    const n = clamp(Math.ceil(shield94 / 20), 1, 10);
    for (let j = 0; j < n; j++) { const a = G.time * 2.3 + j / n * TAU + m.id, yy = m.pos.y + 0.55 + (j % 3) * 0.42 + Math.sin(G.time * 3 + j) * 0.1; sprite(m.pos.x + Math.cos(a) * 0.8, yy, m.pos.z + Math.sin(a) * 0.8, 0.1, 0.62, 0.92, 1, 0.9); }
  }
  for (const r of G.ripples) { const k = r.t / r.life; flatQuad0(r.x, r.y + 0.06, r.z, r.s * (0.35 + k * 0.95), 0.58, 0.9, 1, (1 - k) * 0.65, 4.04 + ((r.x * 0.37 + r.z * 0.61) % 1 + 1) % 1 * 0.9); }
  for (const b of G.bolts) bolt18(b);   /* forked */
  for (const s of G.streaks) { const a = 1 - s.t / s.life, w = (s.w || 0.55) * 0.5;   /* feathered tapered flashes */ beam(s.x0, s.y0, s.z0, s.x1, s.y1, s.z1, w * a + 0.03, s.col[0], s.col[1], s.col[2], 0.58 * a, -1, 1); beam(s.x0, s.y0, s.z0, s.x1, s.y1, s.z1, 0.05 * a, 1, 0.98, 0.95, 0.65 * a, -1, 1); }
  for (const r of G.rings) ringWave18(r);   /* waves */
  buildFX2(far); buildFX4(far); buildFX5(far); buildFX62(far); fx97(far); buildFX8(far); buildFX9(far);
  for (const g of G.geysers) { const k = g.t / g.life, h = 7.5 * (g.big ? 2.2 : 1) * Math.min(1, g.t * 9) * (1 - 0.35 * k), w = 1.3 * (g.big ? 2.2 : 1) * (1 - 0.7 * k), a = 1 - k * k; beam(g.x, g.y, g.z, g.x, g.y + h, g.z, w, 1, 0.36, 0.04, 0.72 * a, 0, 1); beam(g.x, g.y, g.z, g.x, g.y + h * 0.92, g.z, w * 0.42, 1, 0.68, 0.25, 0.62 * a, 0, 1); sprite0(g.x, g.y + h * 0.75, g.z, 2.2 * (1 - 0.3 * k), 1, 0.5, 0.12, 0.72 * a, false, 6.13); sprite(g.x, g.y + 0.3, g.z, 3.0, 1, 0.45, 0.1, 0.52 * a); }
  for (const e of G.erupts) { const k = clamp(e.t / 0.6, 0, 1); flatQuad0(e.x, e.y + 0.08, e.z, 4.2 * k, 1, 0.35, 0.05, 0.28 * (1 - 0.35 * k), 3.04 + ((e.x * 0.29 + e.z * 0.53) % 1 + 1) % 1 * 0.9); }
  for (const Z of G.zones) {
    if (hyp(Z.x - cam.x, Z.z - cam.z) > far || !inFrust99(Z.x, Z.y + 0.5, Z.z, Z.R + 1)) continue; const f = 1 - Z.t / Z.life;
    if (Z.k === 'lava') { const fa = Math.min(1, f * 3); flatQuad0(Z.x, Z.y + 0.08, Z.z, Z.R * 1.05, 1, 0.34, 0.05, 0.52 * fa, 3.17); flatQuad0(Z.x, Z.y + 0.09, Z.z, Z.R * 0.58, 1, 0.7, 0.18, 0.32 * fa, 3.63); if (FXR18() < 0.25) sprite0(Z.x + fxr83(-Z.R * 0.5, Z.R * 0.5), Z.y + 0.45, Z.z + fxr83(-Z.R * 0.5, Z.R * 0.5), fxr83(0.45, 0.95), 1, 0.48, 0.08, 0.48 * fa, true, 6.04 + FXR18() * 0.9); }
  }
  for (const L of G.loot) {   /* no beams of light over items — a thin rim on the item itself (drawLoot56) and a soft shadow under it */
    if (!L.alive || L.fall || L.kind === 'book' || L.kind === 'tome') continue;
    const dx = L.x - cam.x, dz = L.z - cam.z; if (dx * dx + dz * dz < 2025 && (dx * dx + dz * dz < 25 || inFrust99(L.x, L.y + 0.5, L.z, 2.0))) groundQuad(L.x, L.z, 0.4, L.y > terrainH(L.x, L.z) + 0.3 ? L.y + 0.06 : undefined, 0.3);
  }
  for (const u of WORLD.ups) {
    if (hyp(u.x - cam.x, u.z - cam.z) > far || !inFrustCol99(u.x, u.z, 4.5, u.y - 1, u.top + 1)) continue;
    const H = u.top - u.y;
    flatQuad0(u.x, u.y + 0.16, u.z, 2.6, 0.65, 0.95, 1, 0.22, 14.17);
    for (let i = 0; i < 4; i++) { const f = (G.time * 0.38 + i / 4) % 1, a = f * 9.5 + i * 1.57, x0 = u.x + Math.cos(a) * 1.9, z0 = u.z + Math.sin(a) * 1.9, a1 = a + 1.1, x1 = u.x + Math.cos(a1) * 1.4, z1 = u.z + Math.sin(a1) * 1.4; ori18(x0, u.y + f * H, z0, x1, u.y + (f + 0.2) * H, z1, 0.42, 0.68, 0.94, 1, 0.26 * Math.sin(f * Math.PI), false, 18.04 + i * 0.23); }
    for (let i = 0; i < 8; i++) { const f = (G.time * 0.35 + i / 8) % 1, a = f * 12 + i; sprite(u.x + Math.cos(a) * 1.5, u.y + f * H, u.z + Math.sin(a) * 1.5, 0.18, 0.72, 1, 1, 0.68 * (1 - f)); }
  }
  for (const F of WORLD.falls) {
    if (hyp(F.x - cam.x, F.z - cam.z) > far) continue;
    const w = F.w || 2.6, H = F.y - F.y1;
    if (!inFrustCol99(F.x, F.z, w * 2 + 2, F.y1 - 2, F.y + 2)) continue;
    ori18(F.x, F.y + 0.3, F.z, F.x, F.y1 - 0.2, F.z, w * 1.05, 0.74, 0.9, 1.0, 0.46, true, 18.17);
    ori18(F.x, F.y + 0.2, F.z, F.x, F.y1, F.z, w * 0.56, 0.93, 0.98, 1.0, 0.52, false, 18.63);
    for (let s = 0; s < 4; s++) {
      const f = (G.time * 0.85 + s * 0.25) % 1;
      sprite(F.x + Math.sin(s * 2.1 + G.time) * w * 0.28, F.y - f * H, F.z + Math.cos(s * 1.9) * w * 0.22, 0.95 + f * 1.35, 0.9, 0.96, 1.0, 0.34 * (1 - f * 0.45), true, 7.04 + s * 0.23);
    }
    sprite(F.x, F.y1 + 1.2, F.z, w * 1.8, 0.92, 0.96, 1.0, 0.38, true, 7.41);
    sprite(F.x, F.y + 0.4, F.z, w * 1.0, 0.88, 0.95, 1.0, 0.32, true, 7.81);
  }
  /* biome ambient motes (blossom petals, autumn leaves, frost dust, ember sparks, twilight fireflies) */
  if (WORLD.hm && G.state !== 'boot' && !G.opts.rm) {
    const bi = biomeAt(cam.x, cam.z, terrainH(cam.x, cam.z)), tw = TOD.st > 0.25, nMote = Math.max(6, Math.round(18 * (VISUAL_PROFILE.vfx || 0.8) * (VISUAL_PROFILE.vfx >= 1 ? 1.4 : 1)));
    for (let i = 0; i < nMote; i++) {
      const sd = i * 17.31, px = cam.x + Math.sin(G.time * 0.21 + sd) * 19 + (i % 5 - 2) * 3.2, pz = cam.z + Math.cos(G.time * 0.17 + sd * 1.3) * 19;
      const py = Math.max(terrainH(px, pz), 0) + 0.7 + ((G.time * (bi === B_BAD ? 0.65 : -0.35) + i * 0.41) % 6 + 6) % 6;
      if (bi === B_BLOSSOM) sprite(px, py, pz, 0.22, 1.0, 0.72, 0.84, 0.65, true, 9);
      else if (bi === B_AUTUMN) sprite(px, py, pz, 0.24, 0.94, 0.52, 0.18, 0.68, true, 9);
      else if (bi === B_FROST) sprite(px, py, pz, 0.14, 0.94, 0.97, 1.0, 0.55, false, 0);
      else if (bi === B_BAD) sprite(px, py, pz, 0.16, 1.0, 0.52, 0.18, 0.72, false, 0);
      else if (tw && i < 10) sprite(px, py * 0.4 + Math.max(terrainH(px, pz), 0) * 0.6 + 0.8, pz, 0.18 + 0.08 * Math.sin(G.time * 4 + i), 0.92, 1.0, 0.45, 0.78, false, 0);
    }
    /* volumetric diagonal sunbeams anchored to world cells (no jump on cell crossings; smooth distance fade) */
    if (TOD.sun[1] > 0.12 && !(typeof wxOver48 === 'function' && wxOver48() > 0.35) && typeof ori18 === 'function') {
      const s = TOD.sun, sc = TOD.sc, rayBase = 0.095 * clamp((TOD.sun[1] - 0.12) / 0.28, 0, 1) * (G.opts.flash !== undefined ? clamp(G.opts.flash, 0.25, 1) : 1);
      const gx0 = Math.floor(cam.x / 24), gz0 = Math.floor(cam.z / 24);
      for (let dz = -1; dz <= 1; dz++) for (let dx = -1; dx <= 1; dx++) {
        const ix = gx0 + dx, iz = gz0 + dz, h1 = ((Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453) % 1 + 1) % 1, h2 = ((Math.sin(ix * 269.5 + iz * 183.3) * 43758.5453) % 1 + 1) % 1;
        const bx = (ix + 0.2 + h1 * 0.6) * 24, bz = (iz + 0.2 + h2 * 0.6) * 24, d = hyp(bx - cam.x, bz - cam.z);
        const df = clamp(1 - (d - 18) / 28, 0, 1); if (df < 0.04) continue;
        const gy = Math.max(terrainH(bx, bz), 0);
        if (!inFrust99(bx, gy + 12, bz, 16)) continue;
        const sway = Math.sin(G.time * 0.28 + h1 * 12.0) * 0.7;
        const pulse = 0.75 + 0.25 * Math.sin(G.time * 0.65 + h2 * 12.0);
        ori18(bx + s[0] * 30 + sway, gy + 1.5 + s[1] * 32, bz + s[2] * 30, bx + sway, gy - 0.5, bz, 3.6 + h1 * 1.8, sc[0], sc[1], sc[2], rayBase * df * pulse, false, 18 + h1 * 0.8);
      }
    }
    /* wind-stream gust ribbons skimming low across clear meadows (hidden during rainstorms/previews so drops read cleanly) */
    const nearStorm99 = (typeof SKY882 !== 'undefined' && SKY882.near > 0.05) || (G.p66 && G.p66.some(e => (e.k === 'tstorm88' || e.k === 'wrain88') && hyp(e.x - cam.x, e.z - cam.z) < (e.R || 20) + 55)) || (G.zones && G.zones.some(z => z.k === 'wrain88' && hyp(z.x - cam.x, z.z - cam.z) < (z.R || 20) + 55));
    if (typeof ori18 === 'function' && G.wind && !(typeof wxOver48 === 'function' && wxOver48() > 0.35) && !nearStorm99) {
      const wx = G.wind.x || 1, wz = G.wind.z || 0, wl = hyp(wx, wz) || 1, ux = wx / wl, uz = wz / wl;
      for (let i = 0; i < 4; i++) {
        const raw = G.time * (0.45 + (i % 2) * 0.14) + i * 0.41, slot = Math.floor(raw), ph = raw - slot;
        const fade = Math.sin(ph * Math.PI); if (fade < 0.1) continue;
        const ox = cam.x + Math.sin(i * 5.3 + slot * 1.9) * 26 + ux * (ph - 0.5) * 22;
        const oz = cam.z + Math.cos(i * 4.1 + slot * 2.3) * 26 + uz * (ph - 0.5) * 22;
        if (hyp(ox - cam.x, oz - cam.z) < 10) continue;
        const oy = Math.max(terrainH(ox, oz), 0.2) + 1.2 + (i % 3) * 0.85 + Math.sin(G.time * 2.4 + i) * 0.35;
        if (!inFrust99(ox, oy, oz, 4)) continue;
        ori18(ox - ux * 1.8, oy - 0.08, oz - uz * 1.8, ox + ux * 1.8, oy + 0.08, oz + uz * 1.8, 0.16, 0.9, 0.96, 1.0, 0.085 * fade, true, 18.04 + (i * 0.19));
      }
    }
    /* NEW: elemental charge/ultimate helix aura around casting mages */
    for (const m of G.mages) {
      if (m.state !== 'alive' || m.isMon || m.dist > 65) continue;
      const pow = Math.max(m.ult89 > G.time ? 1 : 0, m.lz85 ? 0.85 : 0, m.chg > 0.18 ? clamp(m.chg, 0, 1) : 0);
      if (pow <= 0.18 || (m.dist >= 5 && !inFrust99(m.pos.x, m.pos.y + 1.2, m.pos.z, 2.5))) continue;
      const el = typeof bookOf38 === 'function' ? bookOf38(m) : 'arcane';
      const ec = (typeof ELEM !== 'undefined' && ELEM[el] && ELEM[el].col) || m.col.orb;
      const nS = pow > 0.7 ? 5 : 3;
      for (let k = 0; k < nS; k++) {
        const f = (G.time * 1.65 + k / nS + (m.id || 0) * 0.17) % 1;
        const ang = G.time * 6.5 + k * (TAU / nS) + f * 3.4, rad = (0.78 - 0.28 * f) * (0.85 + 0.25 * pow);
        sprite(m.pos.x + Math.cos(ang) * rad, m.pos.y + 0.2 + f * 2.15, m.pos.z + Math.sin(ang) * rad, 0.12 + 0.1 * pow * Math.sin(f * Math.PI), ec[0], ec[1], ec[2], 0.75 * pow * Math.sin(f * Math.PI), false, 5);
      }
    }
    /* NEW: ground-matched sprint / dash footstep puffs for nearby mages */
    if (G.state === 'play' && typeof part0 === 'function') {
      for (const m of G.mages) {
        if (m.state !== 'alive' || m.isMon || !m.onGround || m.dist > 28) continue;
        const sp = hyp(m.vel.x, m.vel.z); if (sp < 6.8) continue;
        if (m.dist >= 5 && !inFrust99(m.pos.x, m.pos.y + 0.2, m.pos.z, 1.5)) continue;
        const iv = sp > 10 ? 0.11 : 0.18;
        if ((m.stepFx99 || 0) <= G.time) {
          m.stepFx99 = G.time + iv;
          const gy = Math.max(terrainH(m.pos.x, m.pos.z), -0.2);
          const wet = gy < 0.18, b = biomeAt(m.pos.x, m.pos.z, gy);
          const col = wet ? [0.85, 0.94, 1] : b === B_FROST ? [0.94, 0.97, 1] : b === B_BAD ? [0.62, 0.48, 0.34] : [0.76, 0.7, 0.56];
          part0(m.pos.x + (FXR18() - 0.5) * 0.25, m.pos.y + 0.08, m.pos.z + (FXR18() - 0.5) * 0.25, (FXR18() - 0.5) * 1.1, wet ? 1.5 : 0.7 + FXR18() * 0.5, (FXR18() - 0.5) * 1.1, wet ? 0.32 : 0.42, wet ? 0.16 : 0.2, wet ? 0.36 : 0.52, col[0], col[1], col[2], wet ? 0.65 : 0.32, wet ? 6 : -0.4, 2.2, true);
        }
      }
    }
    /* NEW: crackling vertical lightning arcs along the closest face of the closing storm wall */
    if (G.storm && G.storm.cur && G.storm.cur.r > 2) {
      const sc9 = G.storm.cur, dx = cam.x - sc9.x, dz = cam.z - sc9.z, d = hyp(dx, dz) || 1;
      const ba = Math.atan2(dz, dx);
      if (Math.abs(d - sc9.r) < 150) {
        for (let k = 0; k < 2; k++) {
          const slot = Math.floor(G.time * 4.2 + k * 0.53), ph = (G.time * 4.2 + k * 0.53) - slot;
          if (ph > 0.38) continue;
          const R = mulberry32((slot * 313 + k * 97) | 0);
          const ang = ba + (R() - 0.5) * 1.1, bx = sc9.x + Math.cos(ang) * sc9.r, bz = sc9.z + Math.sin(ang) * sc9.r;
          const y0 = Math.max(terrainH(bx, bz), 0);
          if (!inFrust99(bx, y0 + 28, bz, 36)) continue;
          const fa = (1 - ph / 0.38) * 0.92;
          let lx = bx, ly = y0, lz = bz;
          for (let s = 1; s <= 5; s++) {
            const nx = bx + (R() - 0.5) * 7, ny = y0 + s * 11, nz = bz + (R() - 0.5) * 7;
            beam(lx, ly, lz, nx, ny, nz, 0.35 + (s < 3 ? 0.12 : 0), 0.92, 0.72, 1.0, fa, 0, 0);
            lx = nx; ly = ny; lz = nz;
          }
          sprite(bx, y0 + 1.0, bz, 3.2, 0.88, 0.55, 1.0, fa * 0.55, false, 5);
        }
      }
    }
  }
  /* winged V-quad birds replacing thin black lines */
  for (const B of WORLD.birds) {
    const sg = Math.sign(B.sp);
    for (let j = 0; j < B.n; j++) {
      const a = B.ph + G.time * B.sp - j * 0.12 * sg, rad = B.R * (1 + 0.05 * (j % 3)), x = B.cx + Math.cos(a) * rad, z = B.cz + Math.sin(a) * rad, y = B.y + Math.sin(G.time * 0.7 + j) * 1.5 + (j % 2) * 1.2;
      if (hyp(x - cam.x, z - cam.z) > 290 || !inFrust99(x, y, z, 2.5)) continue;
      const hx2 = -Math.sin(a) * sg, hz2 = Math.cos(a) * sg, fl = Math.sin(G.time * 9.5 + j * 1.7) * 0.62;
      const wx = hz2 * 0.98 - hx2 * 0.25, wz = -hx2 * 0.98 - hz2 * 0.25;
      if (fxBn + 60 <= FXB.length) {
        fxV(FXB, fxBn, x, y, z, 0.16, 0.15, 0.19, 0.95, 0, 0, 0);
        fxV(FXB, fxBn + 10, x + hx2 * 0.52, y + 0.04, z + hz2 * 0.52, 0.2, 0.19, 0.23, 0.95, 0, 0, 0);
        fxV(FXB, fxBn + 20, x + wx, y + fl * 0.65, z + wz, 0.14, 0.13, 0.17, 0.95, 0, 0, 0);
        fxV(FXB, fxBn + 30, x, y, z, 0.16, 0.15, 0.19, 0.95, 0, 0, 0);
        fxV(FXB, fxBn + 40, x - wx, y + fl * 0.65, z - wz, 0.12, 0.11, 0.15, 0.95, 0, 0, 0);
        fxV(FXB, fxBn + 50, x + hx2 * 0.52, y + 0.04, z + hz2 * 0.52, 0.18, 0.17, 0.21, 0.95, 0, 0, 0);
        fxBn += 60;
      }
    }
  }
}
/* forward-biased swaying curved meadow grass tufts (4 arching 2-seg blades/clump, seamless ground-matched roots, same 19.8k-vert budget) */
const RCELL99 = 8, RGRID99 = { seed: -1, len: -1, map: new Map() };
function roadGrid99() {
  if (RGRID99.seed === WORLD.seed && RGRID99.len === ROADPTS48.length) return RGRID99.map;
  const mp = new Map();
  RGRID99.seed = WORLD.seed; RGRID99.len = ROADPTS48.length; RGRID99.map = mp;
  for (let r = 0; r < ROADPTS48.length; r++) {
    const q = ROADPTS48[r], rad = q[2] === 1 ? 4.0 : 2.5;
    const x0 = Math.floor((q[0] - rad) / RCELL99), x1 = Math.floor((q[0] + rad) / RCELL99);
    const z0 = Math.floor((q[1] - rad) / RCELL99), z1 = Math.floor((q[1] + rad) / RCELL99);
    for (let gz = z0; gz <= z1; gz++) for (let gx = x0; gx <= x1; gx++) {
      const k = (gx + 4096) * 8192 + (gz + 4096);
      let b = mp.get(k); if (!b) { b = []; mp.set(k, b); }
      b.push(q);
    }
  }
  return mp;
}
function initNoiseFX99() {
  if (PP.noiseTex99 || typeof gl === 'undefined' || !gl) return PP.noiseTex99;
  const N = 128, data = new Uint8Array(N * N * 4);
  const ht = (ix, iy, p) => {
    const x = ((ix % p) + p) % p, y = ((iy % p) + p) % p;
    return ((Math.sin(x * 127.1 + y * 311.7 + p * 74.7) * 43758.5453) % 1 + 1) % 1;
  };
  const vt = (u, v, p) => {
    const x = u * p, y = v * p, ix = Math.floor(x), iy = Math.floor(y);
    let fx = x - ix, fy = y - iy; fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const a = ht(ix, iy, p), b = ht(ix + 1, iy, p), c = ht(ix, iy + 1, p), d = ht(ix + 1, iy + 1, p);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const u = x / N, v = y / N, o = (y * N + x) * 4;
    const r = vt(u, v, 8) * 0.72 + vt(u, v, 16) * 0.28;
    const g = vt(u, v, 16) * 0.58 + vt(u, v, 32) * 0.28 + vt(u, v, 64) * 0.14;
    const w0 = Math.abs(vt(u + 0.17, v + 0.31, 16) * 2 - 1), w1 = Math.abs(vt(u + 0.43, v + 0.11, 32) * 2 - 1);
    const b = clamp(1 - (w0 * 0.6 + w1 * 0.4) * 1.15, 0, 1);
    const a = ht(x, y, N);
    data[o] = Math.round(r * 255); data[o + 1] = Math.round(g * 255); data[o + 2] = Math.round(b * 255); data[o + 3] = Math.round(a * 255);
  }
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
  gl.bindTexture(gl.TEXTURE_2D, null);
  return (PP.noiseTex99 = tex);
}
function fxSoftBind99(u, on) {   /* bind tileable FX noise on unit 6 + resolved scene depth on unit 5 for soft particles (zero feedback loop) */
  if (!u) return;
  if (u.uNoiseFX) {
    const ntex = PP.noiseTex99 || initNoiseFX99();
    gl.activeTexture(gl.TEXTURE6);
    gl.bindTexture(gl.TEXTURE_2D, ntex || SHD.dummy);
    gl.uniform1i(u.uNoiseFX, 6);
    gl.activeTexture(gl.TEXTURE0);
  }
  if (!u.uSoftP) return;
  const ok = !!(on && PP.softReady99 && PP.softTex99 && PP.w > 0 && PP.h > 0);
  if (u.uDepthFX) {
    gl.activeTexture(gl.TEXTURE5);
    gl.bindTexture(gl.TEXTURE_2D, ok ? PP.softTex99 : SHD.dummy);
    gl.uniform1i(u.uDepthFX, 5);
    gl.activeTexture(gl.TEXTURE0);
  }
  gl.uniform3f(u.uSoftP, ok ? 1 : 0, ok ? 1 / PP.w : 0, ok ? 1 / PP.h : 0);
}
const GRASS99 = { prog: null, qbuf: null, ibuf: null, vao: null, count: 0, cx: 1e9, cz: 1e9, seed: -1, st: -1, arr: new Float32Array(2200 * 12) };
const VS_GRASS99 = `attribute vec3 aPos;attribute vec3 aNor;attribute vec2 aSw;attribute vec4 iPos;attribute vec4 iRoot;attribute vec4 iTip;
uniform mat4 uVP;uniform float uTime;uniform vec3 uCam;uniform vec2 uFog;uniform mat4 uLVP;uniform vec4 uGust[4];uniform float uGustN;
varying vec3 vNor;varying vec3 vCol;varying float vFog;varying float vCD;varying vec3 vW;varying vec4 vLS;varying float vH;
void main(){
  float cs=cos(iPos.w),sn=sin(iPos.w);
  vec3 lp=vec3(aPos.x*iRoot.w,aPos.y*iTip.w,aPos.z*iRoot.w);
  vec3 wp=vec3(iPos.x+lp.x*cs-lp.z*sn,iPos.y+lp.y,iPos.z+lp.x*sn+lp.z*cs);
  float sw=aSw.y*iTip.w;
  if(sw>0.0){float t=uTime*1.6+wp.x*0.11+wp.z*0.07;wp.x+=sin(t)*sw*0.3;wp.z+=cos(t*0.83)*sw*0.22;
    for(int i=0;i<4;i++){if(float(i)>=uGustN)break;vec2 gd=wp.xz-uGust[i].xy;float gq=length(gd),gk=uGust[i].w*(1.0-smoothstep(0.0,uGust[i].z,gq));if(gk>0.0)wp.xz+=gd/max(gq,0.5)*gk*sw*(0.9+0.35*sin(uTime*7.0+gq*0.8));}}
  vec3 ln=vec3(aNor.x*cs-aNor.z*sn,aNor.y,aNor.x*sn+aNor.z*cs);
  vNor=normalize(ln);
  float h=aSw.x;vH=h;
  vec3 midC=mix(iRoot.rgb,iTip.rgb,0.58);
  vec3 tipC=min(vec3(1.0),mix(iRoot.rgb,iTip.rgb,0.72)*1.22+vec3(0.03,0.04,0.02));
  vCol=h<0.55?mix(iRoot.rgb,midC,h/0.55):mix(midC,tipC,(h-0.55)/0.45);
  vW=wp;vLS=uLVP*vec4(wp+vec3(0.0,0.14,0.0),1.0);
  vCD=length(wp-uCam);float hk=clamp((uCam.y-45.0)/160.0,0.0,1.0);
  float df99=smoothstep(uFog.x*(1.0+hk*1.4),uFog.y*(1.0+hk*1.4),vCD);
  float hf99=exp(-max(0.0,wp.y+0.5)*0.085)*smoothstep(26.0,210.0,vCD)*0.36*(1.0-hk*0.65);
  vFog=clamp(max(df99,hf99+df99*hf99*0.25),0.0,1.0);
  gl_Position=uVP*vec4(wp,1.0);
}`;
const FS_GRASS99 = FSP + `uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uSky;uniform vec3 uGnd;uniform vec3 uFogCol;uniform vec3 uCam;
uniform sampler2D uShadow;uniform vec4 uShP;uniform vec4 uLP[8];uniform vec4 uLC[8];uniform float uLN;
varying vec3 vNor;varying vec3 vCol;varying float vFog;varying float vCD;varying vec3 vW;varying vec4 vLS;varying float vH;
float shG99(vec3 n){
  if(uShP.w<0.5)return 1.0;
  vec3 p=vLS.xyz/vLS.w*0.5+0.5;
  if(p.x<=0.001||p.x>=0.999||p.y<=0.001||p.y>=0.999||p.z>=1.0)return 1.0;
  float ndl=max(dot(n,uSun),0.0);
  float b=uShP.y*(1.0+3.2*(1.0-ndl)),o=uShP.x*1.55,s=0.0,z=p.z-b;
  float rot=mod(floor(gl_FragCoord.x)*5.0+floor(gl_FragCoord.y)*11.0,16.0)*0.3926991;
  float ca=cos(rot),sa=sin(rot);mat2 R=mat2(ca,-sa,sa,ca);
  for(int i=0;i<9;i++){float fi=float(i)+0.5,r=sqrt(fi/9.0)*o,th=fi*2.3999632;s+=step(z,texture2D(uShadow,p.xy+R*vec2(cos(th)*r,sin(th)*r)).r);}
  float e=max(abs(p.x-0.5),abs(p.y-0.5));
  return mix(s*(1.0/9.0),1.0,smoothstep(0.4,0.49,e));
}
void main(){
  /* never flip grass normals downward on back faces — real foliage catches sky & moonlit wrap from both sides */
  vec3 n=normalize(vec3(vNor.x,max(abs(vNor.y),0.78),vNor.z));
  float d=clamp(dot(n,uSun)*0.55+0.45,0.0,1.0);
  d*=mix(uShP.z,1.0,shG99(n));
  vec3 amb=mix(uGnd,uSky,0.58+0.42*vH)*vec3(0.92,0.98,1.08);
  vec3 sunc=uSunCol*vec3(0.96,1.0,1.05);
  vec3 c=vCol*(amb+sunc*d)*mix(0.94,1.16,vH);
  vec3 Vw=normalize(uCam-vW+vec3(0.0,1e-5,0.0));
  float rf=clamp(1.0-max(dot(n,Vw),0.0),0.0,1.0);
  c+=vCol*mix(uSky,vec3(0.46,0.76,0.96),0.55)*(rf*rf*rf*(0.1+0.14*vH)*(1.0-vFog));
  vec3 lt=vec3(0.0);
  for(int i=0;i<8;i++){if(float(i)>=uLN)break;vec3 L=uLP[i].xyz-vW;float dd=length(L);float at=clamp(1.0-dd/uLP[i].w,0.0,1.0);at=at*at*(1.18-0.18*at);lt+=uLC[i].rgb*(uLC[i].a*at*(0.52+0.48*max(dot(n,L/max(dd,0.001)),0.0)));}
  c+=vCol*lt;
  c=mix(c,uFogCol,vFog);
  gl_FragColor=vec4(c,1.0);
}`;
function grassReady99() { return typeof GL2 !== 'undefined' && GL2 && typeof gl !== 'undefined' && gl && typeof gl.drawArraysInstanced === 'function' && typeof gl.createVertexArray === 'function'; }
function initGrass99() {
  if (GRASS99.prog || !grassReady99()) return GRASS99.prog;
  GRASS99.prog = mkProg(VS_GRASS99, FS_GRASS99, ['aPos', 'aNor', 'aSw', 'iPos', 'iRoot', 'iTip']);
  /* shared 4-blade arching tuft template (36 verts total, uploaded once!) */
  const tpl = [];
  const pv = (x, y, z, nx, ny, nz, h, sw) => { tpl.push(x, y, z, nx, ny, nz, h, sw); };
  for (let k = 0; k < 4; k++) {
    const a = k * 1.57 + ((k & 1) ? 0.22 : -0.18), ca = Math.cos(a), sa = Math.sin(a), fx = -sa, fz = ca;
    const rad = 0.04 + (k % 3) * 0.045, px = fx * rad, pz = fz * rad;
    const hw0 = 0.043, hw1 = hw0 * 0.62;
    const ht = k === 0 ? 1.08 : k === 3 ? 0.68 : 0.88;
    const lean = ht * (0.58 + 0.28 * ((k * 0.37) % 1));
    const mx = px + fx * lean * 0.34, mz = pz + fz * lean * 0.34, my = ht * 0.56;
    const tx = px + fx * lean, tz = pz + fz * lean, ty = ht * (k === 3 ? 0.78 : 0.92);
    const sw1 = 0.03 * (ht / 0.36) * 0.36, sw2 = 0.095 * (ht / 0.36) * 0.36;
    const nbx = fx * 0.12, nbz = fz * 0.12, nmx = fx * 0.28, nmz = fz * 0.28;
    const blx = px - ca * hw0, blz = pz - sa * hw0, brx = px + ca * hw0, brz = pz + sa * hw0;
    const mlx = mx - ca * hw1, mlz = mz - sa * hw1, mrx = mx + ca * hw1, mrz = mz + sa * hw1;
    pv(blx, -0.035, blz, nbx, 0.98, nbz, 0, 0);
    pv(brx, -0.035, brz, nbx, 0.98, nbz, 0, 0);
    pv(mrx, my, mrz, nmx, 0.92, nmz, 0.55, sw1);
    pv(blx, -0.035, blz, nbx, 0.98, nbz, 0, 0);
    pv(mrx, my, mrz, nmx, 0.92, nmz, 0.55, sw1);
    pv(mlx, my, mlz, nmx, 0.92, nmz, 0.55, sw1);
    pv(mlx, my, mlz, nmx, 0.92, nmz, 0.55, sw1);
    pv(mrx, my, mrz, nmx, 0.92, nmz, 0.55, sw1);
    pv(tx, ty, tz, fx * 0.42, 0.86, fz * 0.42, 1.0, sw2);
  }
  GRASS99.qbuf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, GRASS99.qbuf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(tpl), gl.STATIC_DRAW);
  GRASS99.ibuf = gl.createBuffer();
  GRASS99.vao = gl.createVertexArray(); gl.bindVertexArray(GRASS99.vao); vaoOn15 = GRASS99.vao;
  _bb15(gl.ARRAY_BUFFER, GRASS99.qbuf);
  _eva15(0); _vap15(0, 3, gl.FLOAT, false, 32, 0); gl.vertexAttribDivisor(0, 0);
  _eva15(1); _vap15(1, 3, gl.FLOAT, false, 32, 12); gl.vertexAttribDivisor(1, 0);
  _eva15(2); _vap15(2, 2, gl.FLOAT, false, 32, 24); gl.vertexAttribDivisor(2, 0);
  _bb15(gl.ARRAY_BUFFER, GRASS99.ibuf);
  _eva15(3); _vap15(3, 4, gl.FLOAT, false, 48, 0); gl.vertexAttribDivisor(3, 1);
  _eva15(4); _vap15(4, 4, gl.FLOAT, false, 48, 16); gl.vertexAttribDivisor(4, 1);
  _eva15(5); _vap15(5, 4, gl.FLOAT, false, 48, 32); gl.vertexAttribDivisor(5, 1);
  noVao15();
  return GRASS99.prog;
}
function updateGrass99() {
  if (!WORLD.hm) return;
  const hf = hyp(cam.fx, cam.fz), fxh = hf > 0.05 ? cam.fx / hf : 0, fzh = hf > 0.05 ? cam.fz / hf : 1, fwdSh = hf > 0.05 ? 12 * hf : 0;
  const cx = Math.floor((cam.x + fxh * fwdSh) / 2.0) * 2.0, cz = Math.floor((cam.z + fzh * fwdSh) / 2.0) * 2.0, st = G.state === 'menu' ? 1 : 0;
  if (GRASS99.seed === WORLD.seed && GRASS99.st === st && hyp(cx - GRASS99.cx, cz - GRASS99.cz) < 2.5) return;
  GRASS99.cx = cx; GRASS99.cz = cz; GRASS99.seed = WORLD.seed; GRASS99.st = st;
  const rg = ROADPTS48 && ROADPTS48.length ? roadGrid99() : null, useCone = hf > 0.35;
  const R0 = VISUAL_PROFILE.grassR || 24, cell = VISUAL_PROFILE.grassCell || 1.52, needLen = (VISUAL_PROFILE.grassCap || 2200) * 12;
  if (GRASS99.arr.length < needLen) GRASS99.arr = new Float32Array(needLen);
  const f = GRASS99.arr; let n = 0;
  const hasGcol = typeof gcol89 === 'function';
  for (let gz = -R0; gz <= R0; gz += cell) for (let gx = -R0; gx <= R0; gx += cell) {
    if (n + 12 > f.length) break;
    const ix = Math.round((cx + gx) / cell), iz = Math.round((cz + gz) / cell);
    const h1 = ((Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453) % 1 + 1) % 1;
    const h2 = ((Math.sin(ix * 269.5 + iz * 183.3) * 43758.5453) % 1 + 1) % 1;
    if (h1 > 0.88) continue;   /* natural breathing patches instead of uniform spikes */
    const x = ix * cell + (h1 - 0.5) * cell * 0.92, z = iz * cell + (h2 - 0.5) * cell * 0.92;
    const dcx = x - cx, dcz = z - cz; if (dcx * dcx + dcz * dcz > R0 * R0) continue;
    const rx = x - cam.x, rz = z - cam.z, cd = hyp(rx, rz); if (cd < (st ? 3.2 : 1.6)) continue;
    if (useCone && cd > 8 && rx * fxh + rz * fzh < -cd * 0.45) continue;
    if (st && typeof STAGE57 !== 'undefined' && hyp(x - STAGE57.x, z - STAGE57.z) < 2.8) continue;
    const y = terrainH(x, z); if (y < 1.25 || y > 32) continue;
    if (Math.abs(terrainH(x + 0.65, z) - y) > 0.5 || Math.abs(terrainH(x, z + 0.65) - y) > 0.5) continue;
    const bi = biomeAt(x, z, y); if (bi === B_FROST && h1 > 0.25) continue;
    if (bi === B_BAD && h2 > 0.35) continue;
    if (blockedNear(x, z, 0.7)) continue;
    let onRd = false;
    if (rg) {
      const rb = rg.get((Math.floor(x / RCELL99) + 4096) * 8192 + (Math.floor(z / RCELL99) + 4096));
      if (rb) for (let r = 0; r < rb.length; r++) { const q = rb[r]; if (hyp(q[0] - x, q[1] - z) < (q[2] === 1 ? 3.9 : 2.3)) { onRd = true; break; } }
    }
    if (onRd) continue;
    const tc = TUFTS[bi], col = tc[h1 < 0.5 ? 0 : 1], sh = 0.92 + h2 * 0.16;
    const gc = hasGcol ? gcol89(x, y, z) : col;
    const cr = (gc[0] * 0.52 + col[0] * 0.48) * sh, cg = (gc[1] * 0.52 + col[1] * 0.48) * sh, cb = (gc[2] * 0.52 + col[2] * 0.48) * sh;
    const br = gc[0] * 0.92, bg = gc[1] * 0.92, bb = gc[2] * 0.92;
    const scW = 0.84 + h2 * 0.36, scH = 0.24 + h1 * 0.16 + h2 * 0.08;
    f[n++] = x; f[n++] = y; f[n++] = z; f[n++] = h1 * TAU;
    f[n++] = br; f[n++] = bg; f[n++] = bb; f[n++] = scW;
    f[n++] = cr; f[n++] = cg; f[n++] = cb; f[n++] = scH;
  }
  GRASS99.count = n / 12;
  if (!GRASS99.ibuf && grassReady99()) initGrass99();
  if (GRASS99.count && GRASS99.ibuf) {
    gl.bindBuffer(gl.ARRAY_BUFFER, GRASS99.ibuf);
    gl.bufferData(gl.ARRAY_BUFFER, f.subarray(0, n), gl.DYNAMIC_DRAW);
  }
}
function drawGrass99(near, far, fog, nL) {
  if (!grassReady99()) return;
  if (!GRASS99.prog && !initGrass99()) return;
  updateGrass99();
  if (!GRASS99.count || !GRASS99.ibuf) return;
  gl.disable(gl.CULL_FACE);
  const u = useProg(GRASS99.prog);
  gl.uniformMatrix4fv(u.uVP, false, VPM);
  gl.uniform1f(u.uTime, G.time);
  gl.uniform3f(u.uCam, cam.x, cam.y, cam.z);
  gl.uniform2f(u.uFog, near, far);
  if (typeof wfxWorld89 === 'function') wfxWorld89(u);
  gl.uniform3fv(u.uSun, TOD.sun); gl.uniform3fv(u.uSunCol, TOD.sc); gl.uniform3fv(u.uSky, TOD.sk); gl.uniform3fv(u.uGnd, TOD.gn);
  gl.uniform3fv(u.uFogCol, fog);
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, SHD.on ? SHD.tex : SHD.dummy); gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(u.uShadow, 1); gl.uniformMatrix4fv(u.uLVP, false, SHD.lvp); gl.uniform4f(u.uShP, 1.25 / (SHD.size || 1), 0.00035, 1 - 0.88 * (SHD.on ? SHD.fade : 0), SHD.on ? 1 : 0);
  gl.uniform4fv(u['uLP[0]'], LPOS); gl.uniform4fv(u['uLC[0]'], LCOL); gl.uniform1f(u.uLN, nL);
  gl.bindVertexArray(GRASS99.vao); vaoOn15 = GRASS99.vao;
  gl.drawArraysInstanced(gl.TRIANGLES, 0, 36, GRASS99.count);
  noVao15();
}
const STORM83 = { t: 0 };   /* (when the storm's tint last eased) */
/* the camera's view and projection (render; and shipAt57, between frames — a card picture may have drawn with its own) */
function camVP(asp) { M4.persp(PROJ, cam.fov, asp, 0.15, 1200); M4.lookAt(VIEW, cam.x, cam.y, cam.z, cam.x + cam.fx, cam.y + cam.fy, cam.z + cam.fz); M4.mul(VPM, PROJ, VIEW); extractPlanes99(VPM, FRUST99, 6); _frustOk99 = true; }
function renderBase() {
  { const o = EFFECT_PROFILE; FXI = o.fx; FXG = o.ground; FXL = o.light; }
  resizeGL();
  const GQ = VISUAL_PROFILE, W = glc.width, H = glc.height, asp = W / H, far = GQ.fog, near = far * 0.32;
  if (renderShadows(GQ)) run83('draw.shadows', GQ);   /* (only redraw extra shadow casters like Frostfang when SHD.fbo actually refreshed) */
  const post = GQ.post && ensurePost(W, H);
  const fxaa = !post && PP.fxaaOk99 && ensureFxaa99(W, H);
  calcFx99();
  gl.bindFramebuffer(gl.FRAMEBUFFER, post ? PP.msFbo : fxaa ? PP.fxaaFbo99 : null);
  camVP(asp);
  CR[0] = VIEW[0]; CR[1] = VIEW[4]; CR[2] = VIEW[8]; CU[0] = VIEW[1]; CU[1] = VIEW[5]; CU[2] = VIEW[9];
  const inStorm = G.player && G.player.state === 'alive' && outsideZone(G.player) ? 1 : 0;
  { const t = performance.now(), d = Math.min(0.1, (t - (STORM83.t || t)) / 1000); STORM83.t = t; G.stormVis += (inStorm - G.stormVis) * (1 - Math.exp(-3.08 * d));
    const rainTarget = (G.state === 'play' && typeof WX48 !== 'undefined' && WX48.k === 'rain') ? 1 : 0;
    G.wet99 = (G.wet99 || 0) + (rainTarget - (G.wet99 || 0)) * (1 - Math.exp(-(rainTarget > (G.wet99 || 0) ? 0.18 : 0.08) * d)); }   /* smooth rain wetness ramp & dry */
  const wet99 = G.wet99 || 0;
  const fog = mixc(TOD.fog, [0.45, 0.3, 0.62], G.stormVis * 0.7);
  gl.viewport(0, 0, W, H); gl.clearColor(fog[0], fog[1], fog[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(true); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
  let u = useProg(PR.world);
  gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniformMatrix4fv(u.uModel, false, IDM);
  gl.uniform1f(u.uTime, G.time); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far);
  wfxWorld89(u);   /* the gusts that bend what sways */
  gl.uniform3fv(u.uSun, TOD.sun); gl.uniform3fv(u.uSunCol, TOD.sc); gl.uniform3fv(u.uSky, TOD.sk); gl.uniform3fv(u.uGnd, TOD.gn);
  gl.uniform3fv(u.uFogCol, fog); gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); gl.uniform1f(u.uAlpha, 1);
  if (!SHD.dummy) { SHD.dummy = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, SHD.dummy); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 255, 255, 255])); }
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, SHD.on ? SHD.tex : SHD.dummy); gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(u.uShadow, 1); gl.uniformMatrix4fv(u.uLVP, false, SHD.lvp); gl.uniform4f(u.uShP, 1.25 / (SHD.size || 1), 0.00035, 1 - 0.88 * (SHD.on ? SHD.fade : 0), SHD.on ? 1 : 0);
  const nL = gatherLights(GQ.lights); gl.uniform4fv(u['uLP[0]'], LPOS); gl.uniform4fv(u['uLC[0]'], LCOL); gl.uniform1f(u.uLN, nL);
  const stLvl = VISUAL_PROFILE.story !== undefined ? VISUAL_PROFILE.story : 0.55;
  gl.uniform1f(u.uDet, VISUAL_PROFILE.detail); if (u.uStory) gl.uniform1f(u.uStory, stLvl); if (u.uWet) gl.uniform1f(u.uWet, wet99);   /* (the storybook shading's strength — scales by tier) */ const farC = far * (1 + 1.4 * clamp((cam.y - 45) / 160, 0, 1));   /* surface detail; see farther from high up */
  const inView = (x, z, r, y0, y1) => {
    const dx = x - cam.x, dz = z - cam.z, d = hyp(dx, dz);
    if (d - r > farC) return false;
    return inFrustCol99(x, z, r, y0 !== undefined ? y0 : -20, y1 !== undefined ? y1 : 200);
  };
  drawChunks86(inView);   /* the ground chunks — far ones without their trees */
  drawTreeImp86(near, far, fog);
  drawGrass99(near, far, fog, nL);   /* GPU-instanced arching meadow grass tufts (48 B/tuft vs 1,584 B) */
  u = useProg(PR.world); gl.uniformMatrix4fv(u.uModel, false, IDM); gl.uniform1f(u.uDet, VISUAL_PROFILE.detail); if (u.uStory) gl.uniform1f(u.uStory, stLvl);
  for (const U of WORLD.blds) { U.vis = !!U.mesh && inView(U.o.x, U.o.z, U.r, U.y0 !== undefined ? U.y0 - 2 : -20, U.y1 !== undefined ? U.y1 + 4 : 200); if (!U.vis || U.fade >= 0.02) continue; if (U.tint76) { gl.uniform3fv(u.uTint, U.tint76); if (U.emit76) gl.uniform3fv(u.uEmit, U.emit76); } drawMesh(U.mesh); if (U.tint76) { gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); } }   /* buildings (one fading is drawn last: drawFaded74); a burnt house charred, a burning one glowing (v2.18) */
  gl.uniform1f(u.uDet, 0);
  for (const w of WORLD.mills) { if (hyp(w.x - cam.x, w.z - cam.z) > far || !inFrust99(w.x, w.y, w.z, 12)) continue; M4.ident(TM); M4.translate(TM, w.x, w.y, w.z); M4.rotY(TM, w.a); M4.rotZ(TM, G.time * 0.7); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(WORLD.blades); }
  const vis = [];
  u = charPass89(near, far, fog);   /* mages, summons and monsters by the characters' program, their materials */
  for (const m of G.mages) { if ((m.state !== 'alive' && m.state !== 'drop' && !m.fall60) || m.dist > far) continue;
    if (m.isPlayer && cam.curDist < 0.55 && G.state === 'play') continue;   /* (the camera is at your eyes: your own body is not drawn) */
    if (m.dist >= 6 && !inFrust99(m.pos.x, m.pos.y + (m.isMon ? (m.hitY || 2) * 0.5 : 1.0), m.pos.z, m.isMon ? (m.hitR || 2) * 2.85 + (m.hitY || 2) * 1.2 + 2.5 : (m.fall60 ? 4.0 : 3.2))) continue;
    drawMage(m, u); if (m.fall60) { if (m.dist < 90 && m.mo60 && m.mo60.dead && m.mo60.dead.t < (m.rd69 && m.rd69.D === m.mo60.dead ? RDT69 - 0.45 : 1)) vis.push(m); continue; } if (m.dist < 90 && !m.isMon) vis.push(m); }
  drawGh19(u);                                       /* (a dash's afterimages: 0150) */
  drawSleigh25(u, far);                              /* (the Yule Thief's sleigh: 0795) */
  drawPortals62(u, far);                             /* (the figures waiting in a portal) */
  wpnPass89(near, far, fog);   /* (the weapons' moving parts) */
  facePass99(near, far, fog);  /* (live blinking eyelids, eye gleam, shout mouth) */
  u = useProg(PR.world);
  gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); drawOverlays2(u, far);
  gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); gl.uniformMatrix4fv(u.uModel, false, IDM);
  u = charPass89(near, far, fog); gl.uniform1f(u.uWO, 1); gl.uniform1f(u.uMat, MAT89.cloth); drawCapes(vis); gl.uniform1f(u.uMat, 0); drawCloth65(); u = useProg(PR.world);   /* (the cloaks and skirts in cloth — moving in the world, so no pattern on them that would slide) */
  draw69();   /* skirts and long hair */
  drawLoot56(u);   /* gear, scrolls and weapons lying about: the item itself, outlined in its rarity */
  for (const s of G.spikes) { if (hyp(s.x - cam.x, s.z - cam.z) > 120 || !inFrust99(s.x, s.y + s.s, s.z, s.s * 3 + 2)) continue; const k = s.t < 0.08 ? s.t / 0.08 : s.t > s.life - 0.3 ? Math.max(0, (s.life - s.t) / 0.3) : 1; M4.ident(TM); M4.translate(TM, s.x, s.y - 0.25 - (1 - k) * 1.3, s.z); M4.rotY(TM, s.yaw); M4.rotX(TM, 0.16); M4.scale(TM, s.s, s.s, s.s); gl.uniformMatrix4fv(u.uModel, false, TM); drawMesh(s.nat ? LM.thornSpike : LM.spike); }
  gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0);
  drawWorld48(u, far); gl.uniformMatrix4fv(u.uModel, false, IDM); run83('draw.worldOpaque', u, far);
  /* early-Z sky pass: rendered at far plane (z=1) after all opaque geometry so covered pixels are skipped */
  gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.depthMask(false); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
  u = useProg(PR.sky);
  gl.uniform3f(u.uF, cam.fx, cam.fy, cam.fz); gl.uniform3f(u.uR, CR[0], CR[1], CR[2]); gl.uniform3f(u.uU, CU[0], CU[1], CU[2]);
  const th = Math.tan(cam.fov / 2); gl.uniform2f(u.uTan, th * asp, th);
  gl.uniform3fv(u.uSun, TOD.sun); gl.uniform3fv(u.uFogCol, fog); gl.uniform1f(u.uTime, G.time); gl.uniform1f(u.uStorm, G.stormVis);
  gl.uniform3fv(u.uTop, TOD.top); gl.uniform3fv(u.uGlow, TOD.glow); gl.uniform1f(u.uStars, TOD.st); if (u.uOver) gl.uniform1f(u.uOver, wxOver48()); skySet882(u);   /* (the storms' clouds in the sky) */
  gl.bindBuffer(gl.ARRAY_BUFFER, WORLD.sky); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.depthMask(true); u = useProg(PR.world); gl.uniformMatrix4fv(u.uModel, false, IDM);
  run83('draw.world', u, far);
  gl.uniformMatrix4fv(u.uModel, false, IDM);
  gl.enable(gl.BLEND);
  const D = WORLD.decal;
  if (D) {
    u = useProg(PR.fx); gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far); gl.uniform1f(u.uTime, G.time % 1000); if (u.uFxA) gl.uniform1f(u.uFxA, 1); fxSoftBind99(u, false);
    gl.depthMask(false); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(-2, -4);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    /* static prop blobs crossfade smoothly as dynamic sun shadows ramp in at dawn/dusk. */
    const sBlobA = SHD.on ? 1 - SHD.fade : 1;
    if (sBlobA > 0.02 && D.nS) { if (u.uFxA) gl.uniform1f(u.uFxA, sBlobA); gl.bindBuffer(gl.ARRAY_BUFFER, D.bS); fxPtr(); gl.drawArrays(gl.TRIANGLES, 0, D.nS); if (u.uFxA) gl.uniform1f(u.uFxA, 1); }
    if (D.nB) { gl.bindBuffer(gl.ARRAY_BUFFER, D.bB); fxPtr(); gl.drawArrays(gl.TRIANGLES, 0, D.nB); }
    if (D.nA) { gl.blendFunc(gl.ONE, gl.ONE); gl.bindBuffer(gl.ARRAY_BUFFER, D.bA); fxPtr(); gl.drawArrays(gl.TRIANGLES, 0, D.nA); }
    drawScars48();
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.depthMask(true);
  }
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  drawWeather48(near, far);
  u = useProg(PR.water);
  gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform1f(u.uTime, G.time); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far); gl.uniform3fv(u.uSun, TOD.sun); gl.uniform3fv(u.uSunCol, TOD.sc); gl.uniform3fv(u.uFogCol, fog); gl.uniform3fv(u.uSkyTop, TOD.top); if (u.uWet) gl.uniform1f(u.uWet, wet99);
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, WORLD.htex); gl.uniform1i(u.uHgt, 0); gl.uniform1f(u.uHalf, WORLD.HALF);
  wfxWater89(u);   /* rings across the water */
  gl.bindBuffer(gl.ARRAY_BUFFER, WORLD.water.vb); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, WORLD.water.ib); gl.drawElements(gl.TRIANGLES, WORLD.water.count, gl.UNSIGNED_SHORT, 0);
  PP.softReady99 = false;
  if (post && PP.softOk99 && PP.softFbo99 && gl.resolveDepth99) {
    if (gl.resolveDepth99(PP.msFbo, PP.softFbo99)) PP.softReady99 = true;
    else PP.softOk99 = false;
    gl.bindFramebuffer(gl.FRAMEBUFFER, PP.msFbo); gl.viewport(0, 0, W, H);
  }
  gl.depthMask(false);
  if (G.storm) {
    u = useProg(PR.storm);
    gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform3f(u.uZone, G.storm.cur.x, G.storm.cur.z, Math.max(0.5, G.storm.cur.r)); gl.uniform1f(u.uTime, G.time); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z);
    gl.bindBuffer(gl.ARRAY_BUFFER, WORLD.storm.buf); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0); gl.drawArrays(gl.TRIANGLES, 0, WORLD.storm.count);
  }
  fxAn = 0; fxBn = 0; if (typeof SP99 !== 'undefined') { SP99.nA = 0; SP99.nB = 0; }
  buildFX(far); run83('draw.fx', far);
  if (typeof drainRingFX99 === 'function') drainRingFX99();
  u = useProg(PR.fx); gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far); gl.uniform1f(u.uTime, G.time % 1000); if (u.uFxA) gl.uniform1f(u.uFxA, 1); fxSoftBind99(u, true);
  if (!fxBufA) { fxBufA = gl.createBuffer(); fxBufB = gl.createBuffer(); }
  const x855 = !!G.dbg855; if (x855) gl.disable(gl.DEPTH_TEST);   /* (the character view, F7, draws through the bodies) */
  if (fxBn) { gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindBuffer(gl.ARRAY_BUFFER, fxBufB); gl.bufferData(gl.ARRAY_BUFFER, FXB.subarray(0, fxBn), gl.DYNAMIC_DRAW); fxPtr(); gl.drawArrays(gl.TRIANGLES, 0, fxBn / 10); }
  if (typeof drawSp99 === 'function') drawSp99(near, far, true);
  if (fxAn) {
    if (curProg !== PR.fx) { u = useProg(PR.fx); gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far); gl.uniform1f(u.uTime, G.time % 1000); if (u.uFxA) gl.uniform1f(u.uFxA, 1); fxSoftBind99(u, true); }
    gl.blendFunc(gl.ONE, gl.ONE); gl.bindBuffer(gl.ARRAY_BUFFER, fxBufA); gl.bufferData(gl.ARRAY_BUFFER, FXA.subarray(0, fxAn), gl.DYNAMIC_DRAW); fxPtr(); gl.drawArrays(gl.TRIANGLES, 0, fxAn / 10);
  }
  if (typeof drawSp99 === 'function') drawSp99(near, far, false);
  if (x855) gl.enable(gl.DEPTH_TEST);
  gl.depthMask(true); gl.disable(gl.BLEND);
  if (post) outline97(near, far, fog);   /* (mask runs before faded walls so outlines stay visible behind see-through buildings) */
  drawFaded74(); run83('draw.faded');   /* buildings between the camera and you, see-through */
  if (post) postFX(W, H);   /* (outline composite, glow and grade) */
  else if (fxaa) postFxaa99(W, H);   /* (lightweight FXAA + reactive cues on Minimum tier) */
}

/* ---------- menus, Spell Forge & screens ---------- */
const PAUSE99 = { tickTO: 0, hideTO: 0, sec: -1, secDeg: 0 };
function stopPauseClock99() {
  if (PAUSE99.tickTO) { clearTimeout(PAUSE99.tickTO); PAUSE99.tickTO = 0; }
}
function syncPauseClock99(snap) {
  const now = new Date(), s = now.getSeconds(), m = now.getMinutes(), h = now.getHours() % 12;
  const hEl = $('pcHandH'), mEl = $('pcHandM'), sEl = $('pcHandS');
  if (snap || PAUSE99.sec < 0) { PAUSE99.sec = s; PAUSE99.secDeg = s * 6; }
  else { let d = s - PAUSE99.sec; if (d < 0) d += 60; PAUSE99.sec = s; PAUSE99.secDeg += d * 6; }
  if (hEl) hEl.style.transform = `rotate(${((h + m / 60 + s / 3600) * 30).toFixed(2)}deg)`;
  if (mEl) mEl.style.transform = `rotate(${((m + s / 60) * 6).toFixed(2)}deg)`;
  if (sEl) {
    if (snap) { const prev = sEl.style.transition; sEl.style.transition = 'none'; sEl.style.transform = `rotate(${PAUSE99.secDeg}deg)`; void sEl.getBoundingClientRect(); sEl.style.transition = prev; }
    else sEl.style.transform = `rotate(${PAUSE99.secDeg}deg)`;
  }
  stopPauseClock99();
  if (G.paused) PAUSE99.tickTO = setTimeout(() => syncPauseClock99(false), 1000 - now.getMilliseconds() + 14);
}
function hideAll() {
  PAP89.all = true;   /* (the papers' window goes with everything) */
  stopPauseClock99();
  if (PAUSE99.hideTO) { clearTimeout(PAUSE99.hideTO); PAUSE99.hideTO = 0; }
  try { closeModal53(); eqClose54(false); for (const id of ['pause', 'end']) { const el = $(id); el.classList.add('hidden'); el.classList.remove('stopping', 'resuming'); } if ($('toasts')) $('toasts').classList.remove('hidden'); if ($('banner')) $('banner').classList.remove('hidden'); }
  finally { PAP89.all = false; }
}
/* back to the menu: a new island if the next map is another (the loading screen), and the skyship waits over it */
function toMenu() {
  hideAll(); if (document.pointerLockElement) document.exitPointerLock();
  clearMatch(); G.state = 'menu';
  board85(wait57);
}
function togglePause(on) {
  if (!inGame() || G.endShown) return;
  const was = G.paused, pe = $('pause'); G.paused = on;
  if (PAUSE99.hideTO) { clearTimeout(PAUSE99.hideTO); PAUSE99.hideTO = 0; }
  if (on) {
    pe.classList.remove('resuming', 'hidden'); pe.classList.remove('stopping');
    if (!(G.opts && G.opts.rm)) { void pe.offsetWidth; pe.classList.add('stopping'); }
    syncPauseClock99(true);
  } else {
    stopPauseClock99(); closeModal53();
    if (!was || pe.classList.contains('hidden')) pe.classList.add('hidden');
    else if (G.opts && G.opts.rm) { pe.classList.remove('stopping', 'resuming'); pe.classList.add('hidden'); }
    else { pe.classList.remove('stopping'); void pe.offsetWidth; pe.classList.add('resuming'); PAUSE99.hideTO = setTimeout(() => { PAUSE99.hideTO = 0; if (!G.paused) pe.classList.add('hidden'); pe.classList.remove('resuming'); }, 390); }
  }
  if ($('toasts')) $('toasts').classList.toggle('hidden', on);
  if ($('banner')) $('banner').classList.toggle('hidden', on);
  if (on && document.pointerLockElement) document.exitPointerLock();
  if (on && !was) { focusSave83('pause'); const b = $('resumeBtn'); if (b) try { b.focus(); } catch (x) { /* not focusable */ } }
  else if (!on && was) focusBack83('pause');
  if (on) { for (const k in keys) keys[k] = false; mouse.l = mouse.r = mouse.lPress = mouse.rPress = false; ultPress = spacePress = usePress = wDouble = runLatch = false; if (typeof BELT25 !== 'undefined') BELT25.press = BELT25.aim = -1; }
}
function showEnd(victory) {
  evoEnd89();   /* the rivals' evolution sums up the match (1980) */
  const E = PAP89.early, back = !!(E && E.p === G.player && !REC862.on && REC862.recs.get(E.p) === E.r);   /* papers saved early: this match still counts (1975) */
  if (back) REC862.on = true;
  try {
    G.endShown = true; G.endHidden = false;
    if (document.pointerLockElement) document.exitPointerLock();
    const p = G.player, total = G.mages.filter(q => !q.isMon).length;   /* (mages: no monsters, no summons) */
    const endEl = $('end'); if (endEl) { endEl.classList.toggle('win99', !!victory); endEl.classList.toggle('loss99', !victory); }
    $('endTitle').textContent = victory ? 'ARCHMAGE SUPREME' : 'SPELLBROKEN';
    $('endSub').textContent = victory ? 'The Spellstorm bows to you' : `Your light faded · #${p.place} of ${total}${G.killer ? ' · ' + G.killer : ''}${G.over && G.winner ? ' · Victor: ' + G.winner.name : ''}`;
    const rows = [['Placement', victory ? '#1 ★' : `#${p.place} of ${total}`], ['Eliminations', p.kills], ['Element · scroll', `${ELEM[bookOf38(p)].name} · ${upLine76(p)}`], ['Damage dealt', Math.round(p.dmgDealt)], ['Damage your bubble absorbed', Math.round(p.deflected)], ['Shield capacity reached', `${p.shieldMax} / ${SHIELD_CAP}`], ['Dashes', p.blinks || 0], ['Ultimates unleashed', p.ults || 0], ['Survived', fmtT(victory ? G.mt : p.diedAt)]];
    $('endStats').innerHTML = rows.map(r => `<span>${esc(r[0])}</span><span>${esc(r[1])}</span>`).join('');
    $('specBtn').classList.toggle('hidden', !!victory || G.over);
    $('end').classList.remove('hidden');
    const r = rec862(G.player);
    if (r && G.landed && !(r.secs < 20)) {
      const pc = (a, b) => b > 0 ? Math.round(a / b * 100) + '%' : '-', H = r.dist, tot = H.reduce((s, v) => s + v, 0);
      let med = '-'; if (tot) { let a = 0; for (let i = 0; i < 10; i++) { if (a + H[i] >= tot / 2) { med = Math.round((i + 0.5) * REC862.bin) + ' m'; break; } a += H[i]; } }
      $('endStats').insertAdjacentHTML('beforeend', `<span class="mind41h">Your gameplay data · +1 match</span><span class="mind41h"></span>` +
        [['Bolts that hit', pc(r.hits, r.shots)], ['You hit from', med], ['Casts a second in a fight', r.comb > 5 ? (r.castsC / r.comb).toFixed(2) : '-']].map(x => `<span>${esc(x[0])}</span><span>${esc(x[1])}</span>`).join(''));
    }
  } finally { if (back) REC862.on = false; }
  papSync89(); evoShow89();
}
function updateMuteBtn() { uiSelSync('sound'); }
const CVD_MAT99 = [
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0],
  [0.567, 0.433, 0, 0, 0, 0.558, 0.442, 0, 0, 0, 0, 0.242, 0.758, 0, 0, 0, 0, 0, 1, 0],
  [0.625, 0.375, 0, 0, 0, 0.7, 0.3, 0, 0, 0, 0, 0.3, 0.7, 0, 0, 0, 0, 0, 1, 0],
  [0.95, 0.05, 0, 0, 0, 0, 0.433, 0.567, 0, 0, 0, 0.475, 0.525, 0, 0, 0, 0, 0, 1, 0]
];
function applyAccess99() {
  const o = G.opts, rm = !!o.rm;
  document.body.classList.toggle('rm', rm);
  const mode = clamp(o.cvd | 0, 0, 3), str = clamp(Number.isFinite(o.cvdStr) ? o.cvdStr : 0.85, 0, 1);
  const glEl = document.getElementById('gl'), hudEl = document.getElementById('hud'), mat = document.getElementById('cvdMatrix');
  const on = mode > 0 && str > 0.01;
  if (on && mat) {
    const I = CVD_MAT99[0], M = CVD_MAT99[mode];
    mat.setAttribute('values', M.map((v, i) => (I[i] + (v - I[i]) * str).toFixed(4)).join(' '));
  }
  if (glEl) glEl.classList.toggle('cvd', on);
  if (hudEl) hudEl.classList.toggle('cvd', on);
  const hs = clamp(Number.isFinite(o.hudSc) ? o.hudSc : 1, 0.75, 1.35);
  document.documentElement.style.setProperty('--hud-sc', String(hs));
}
function loadOpts() {
  let hasRm = false;
  try {
    const o = JSON.parse(localStorage.getItem('spellstorm_opts') || '{}');
    hasRm = typeof o.rm === 'number' && Number.isFinite(o.rm);
    for (const k of ['sens', 'sfxVol', 'ambVol', 'aim', 'bag', 'fps', 'rm', 'shake', 'flash', 'cvd', 'cvdStr', 'hudSc']) if (typeof o[k] === 'number' && Number.isFinite(o[k])) G.opts[k] = optVal83(k, o[k]);   /* (legacy wx/gearHud/gfx/fx/ablk/cine/seeds keys ignored) */
    if (typeof o.startEl === 'string') G.opts.startEl = o.startEl;   /* your starting element */
    if (typeof o.style99 === 'string' && typeof STYLES99 !== 'undefined' && STYLES99[o.style99]) G.opts.style99 = o.style99;   /* your character design */
    if (o.tier === 'auto' || o.tier === 'min' || o.tier === 'rec' || o.tier === 'max') G.opts.tier = o.tier;
    G.opts.bots = MAGES99;   /* no Mages setting — every match is 100 mages; a save's old 25, 50 or 75 is not read (v53-Settings › Play › Mages) */
    SFX.setVol(G.opts.sfxVol); SFX.setAmbVol(G.opts.ambVol);
    if (o.mute) SFX.on = false;
  } catch (e) { /* storage unavailable */ }
  if (!hasRm) try { G.opts.rm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 0; } catch (e) { /* no matchMedia */ }
  if (typeof applyTier99 === 'function') applyTier99(G.opts.tier || 'auto');
  applyAccess99();
}
/* the rivals in a match (100 mages with you) — one number, no setting: change it here if 100 is ever too heavy */
function saveOpts() { try { localStorage.setItem('spellstorm_opts', JSON.stringify(Object.assign({ mute: !SFX.on }, G.opts))); } catch (e) { /* storage unavailable */ } }
function newIsland() { buildWorld(REALM99.seed); SEC85.map = REALM99; }   /* (rebuilds the single handcrafted realm) */
function setupUI() {
  setupMenu53();   /* the main menu, the pause screen's settings, How to play, Controls */
  setupModes57();  /* the menu's panel and panes, the waiting skyship */
  setupEquip54();  /* the equipment page and its two settings */
  setupWard56();   /* the Wardrobe */
  $('resumeBtn').addEventListener('click', () => { togglePause(false); requestLock(); });
  $('quitBtn').addEventListener('click', toMenu);
  $('menuBtn').addEventListener('click', toMenu);
  $('againBtn').addEventListener('click', () => { use862('again'); hideAll(); G.endShown = false; startMatch(); sail57(); requestLock(); });   /* (counted before the match you leave is recorded) */
  $('specBtn').addEventListener('click', () => { use862('spectate'); G.endHidden = true; $('end').classList.add('hidden'); });
}

/* ---------- main loop (fixed 60 Hz simulation accumulator + decoupled render) ---------- */
const FIXED_DT83 = 1 / 60, MAX_SUB83 = 3;
let lastT = 0, acc83 = 0, ema = 16, errCount = 0;
/* the render scale steps between a few fixed levels, and only when the frame rate has been off for a while. */
const DYN63 = { lv: [1, 0.85, 0.72, 0.6], i: 0, slow: 0, fast: 0, t: 0, fail: [-1e9, -1e9, -1e9, -1e9], nf: [0, 0, 0, 0] };
function dynTick63(dt) {
  const D = DYN63; D.t += dt;
  if (ema > 25) { D.slow += dt; D.fast = 0; } else if (ema < 17.5) { D.fast += dt; D.slow = Math.max(0, D.slow - dt); } else { D.slow = Math.max(0, D.slow - dt); D.fast = 0; }
  if (D.slow > 2 && D.i < D.lv.length - 1) { D.fail[D.i] = D.t; D.nf[D.i]++; D.i++; D.slow = 0; }
  else if (D.fast > 8 && D.i > 0 && D.t - D.fail[D.i - 1] > Math.min(300, 45 * 2 ** Math.max(0, D.nf[D.i - 1] - 1))) { D.i--; D.fast = 0; }
  dynScale = D.lv[D.i];
}
/* the frame-rate counter (Settings, Screen, Frame rate) */
const FPS63 = { n: 0, t: 0, fps: 0, worst: 0, w: 0 };
function fpsTick63(ms) { const F = FPS63; F.n++; F.t += ms; F.w = Math.max(F.w, ms); if (F.t >= 1000) { F.fps = Math.round(F.n * 1000 / F.t); F.worst = Math.round(F.w); F.n = 0; F.t = 0; F.w = 0; } }
function drawFps63() {
  const F = FPS63, c = F.fps >= 55 ? '#9dffb5' : F.fps >= 40 ? '#ffe08a' : '#ff9a8a';
  txt(`${F.fps ? F.fps + ' fps · ' + F.worst + ' ms' : 'measuring…'} · ${Math.round(dynScale * 100)}%`, HW - 14, HH - 12, 11, F.fps ? c : '#cfc6ef', 'right', 700);
}
let errLastMsg = '', errNoteT = 0;
function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - lastT) / 1000; lastT = now; const t0 = performance.now(), rawDt = dt;
  if (G.building78 || gl.ctxLost) return;   /* (an island is being built, or WebGL context is lost) */
  if (rawDt > 0 && rawDt < 1) fpsTick63(rawDt * 1000);   /* (longer gaps are stalls or tab returns, not representative frames) */
  if (!(dt > 0)) dt = 0; if (dt > 0.25) dt = 0.25;   /* clamp huge pauses to prevent spiral of death */
  /* adaptive render scale may ease resolution, but the fixed visual profile never changes. */
  try {
    const sc = G.scene83 = scene83();
    let hudDt = Math.min(dt, 0.05);
    if (sc === 'match' && rawDt < 0.25) { ema = ema * 0.94 + Math.min(dt, 0.05) * 1000 * 0.06; dynTick63(Math.min(dt, 0.05)); }
    trail863();              /* a new state or element joins the trail an error report keeps */
    if (sc === 'match' || sc === 'prev') {
      acc83 = Math.min(acc83 + dt, FIXED_DT83 * MAX_SUB83);
      let steps = 0;
      while (acc83 >= FIXED_DT83 && steps < MAX_SUB83) {
        SCENES83[sc](FIXED_DT83, cineDt17(FIXED_DT83));
        acc83 -= FIXED_DT83; steps++;
      }
    } else {
      acc83 = 0;
      const stepDt = Math.min(dt, 0.05);
      SCENES83[sc](stepDt, stepDt);   /* menu/lobby/still scenes step once per frame */
    }
    sound83(sc);             /* the sound follows the scene (SOUND83) */
    { const R0 = Math.random; Math.random = FXR18; try { const back = carry83(); try { render(); gl.endFrame3(); } finally { if (back) back(); } drawHUD(hudDt); } finally { Math.random = R0; } }   /* (three.js renders what is left of the frame.) */
    jobs83(t0);              /* background work in the time the frame has left: the Wardrobe's pictures (JOBS83) */
  } catch (e) { if (errCount++ < 3) console.error(e); errNote59(e); useErr862(e); }
}
/* an error in a frame no longer passes silently — a small note (bottom left) says so, how often, and what */
function errNote59(e) {
  const msg = String(e && e.message || e).slice(0, 120), isNew = msg !== errLastMsg, now = performance.now();
  if (!isNew && now - errNoteT < 250) return;   /* throttle repeated per-frame DOM writes */
  errNoteT = now; errLastMsg = msg;
  let N = $('errNote'); if (!N) { N = document.createElement('div'); N.id = 'errNote'; N.setAttribute('role', 'alert'); N.setAttribute('aria-live', 'assertive'); uiTip(N, () => 'Click to hide'); N.addEventListener('click', () => N.classList.add('hidden')); document.body.appendChild(N); }
  N.textContent = `Something went wrong ${errCount > 1 ? errCount + ' times' : ''} — the game kept going. ${msg}`;
  if (isNew || errCount === 1) N.classList.remove('hidden');
  const W = where992(e); if (W) { N.textContent += ` — in ${W.sec}/${W.piece}, line ${W.line}`; N.dataset.where = `${W.sec}/${W.piece}:${W.line}`; } else delete N.dataset.where;   /* (where: 2280) */
}
function prewarmShaders99() {   /* compile lazy VFX & billboard shaders under the loading screen so first casts don't stutter */
  if (!GL2 || !gl || gl.ctxLost) return;
  try { if (typeof TOR19 !== 'undefined' && !TOR19.prog && typeof initTor19 === 'function') initTor19(); } catch (e) {}
  try { if (typeof BUBM76 !== 'undefined' && !BUBM76 && typeof initBub76 === 'function') initBub76(); } catch (e) {}
  try { if (typeof RIFT97 !== 'undefined' && !RIFT97.prog && typeof init97 === 'function') init97(); } catch (e) {}
  try { if (typeof SP99 !== 'undefined' && !SP99.prog && typeof initSp99 === 'function') initSp99(); } catch (e) {}
  try { if (typeof IMP86 !== 'undefined' && !IMP86.prog && typeof initImp86 === 'function') initImp86(); } catch (e) {}
  try { if (typeof GRASS99 !== 'undefined' && !GRASS99.prog && typeof initGrass99 === 'function') initGrass99(); } catch (e) {}
  if (typeof noVao15 === 'function') noVao15();
  curProg = null;
}
function boot() {
  gl.onContextLost = () => {
    if (typeof keys !== 'undefined') for (const k in keys) keys[k] = false;
    if (typeof mouse !== 'undefined') { mouse.l = false; mouse.r = false; }
    if (inGame() && !G.paused && !G.endShown && G.state !== 'dead' && G.state !== 'won') togglePause(true);
    fatal('WebGL graphics context was lost.\nWaiting for your browser to restore it (or reload the page).');
  };
  gl.onContextRestored = () => {
    const e = document.getElementById('err'); if (e) e.classList.add('hidden');
    PP.w = 0; PP.h = 0; SHD.size = 0; SHD.valid = false; PP.fails = 0; SHD.fails = 0; PP.softFbo99 = null; PP.softTex99 = null; PP.softOk99 = GL2; PP.softReady99 = false; PP.noiseTex99 = null; PP.fxaaFbo99 = null; PP.fxaaTex99 = null; PP.fxaaDep99 = null; PP.fxaaOk99 = GL2; PP.fxaaW = 0; PP.fxaaH = 0;
    if (gl.resetCache99) gl.resetCache99();
    if (typeof SP99 !== 'undefined') { SP99.prog = null; SP99.qbuf = null; SP99.bufA = null; SP99.bufB = null; SP99.vaoA = null; SP99.vaoB = null; }
    if (typeof IMP86 !== 'undefined') { IMP86.prog = null; IMP86.qbuf = null; IMP86.ibuf = null; IMP86.vao = null; IMP86.dirty = true; }
    if (typeof GRASS99 !== 'undefined') { GRASS99.prog = null; GRASS99.qbuf = null; GRASS99.ibuf = null; GRASS99.vao = null; GRASS99.cx = 1e9; }
    if (typeof RIFT97 !== 'undefined') { RIFT97.prog = null; RIFT97.fxBufA = null; RIFT97.fxBufB = null; RIFT97.spA = null; RIFT97.spB = null; }
    curProg = null; vaoOn15 = null;
    if (!OFF83.glow) PP.ok = GL2;
    if (!OFF83.shadow) SHD.ok = GL2;
    hudResize();
    acc83 = 0;
    lastT = performance.now();
  };
  try {
    ssr98(); loadOpts(); setupUI(); checkTrees74(); SpellPhase94.validate();
    buildStatic(); buildExtras(); hudResize(); setTOD(0.5);
  } catch (e) { console.error(e); fatal('Something went wrong while building the island:\n' + (e && e.message)); return; }
  board85(() => {   /* the island built one step a frame under the loading screen; then the skyship waits over it */
    prewarmShaders99(); wait57(); requestAnimationFrame(t => { lastT = t; frame(t); });
  });
}
addEventListener('resize', hudResize);
/* test & debug hooks: exposed only locally or with ?debug=1 */
function ssr98() {
  const local = typeof location !== 'undefined' && (location.protocol === 'file:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1' || /[?&]debug=1\b/.test(location.search || ''));
  if (!local) return;
  window.SSR = { G, WORLD, cam, TOD, setTOD, startMatch, update, updateCamera, render, castSlot, damage, newIsland, SP, BASICS, COMBOS, AIM, computeAim, PS, SHIELD_CAP, LV_DMG, blinkMage, segMage, mageR, castWard, later, addMini, VS, makeMonster, openPortal62, descend62, MON, monsterDeath, VISUAL_PROFILE, EFFECT_PROFILE, TIERS99, HW99, applyTier99, chargedSpell, releaseCharge, holdCast, CHG_FULL, botChargeTick, castUlt, ally, aimAssistTick, assistAim, ASSIST };
}
/* (afterPaint78(boot) — the loading screen on screen and turning before the island is built) */
//# sourceURL=game/3-graphics/1250_graphics-glow-colour-grade-sun.js
