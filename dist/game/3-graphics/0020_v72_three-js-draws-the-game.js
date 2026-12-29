/* ===== 0020_v72_three-js-draws-the-game.js · 3 Graphics & Effects ===== */ 'use strict';
/* ===== three.js draws the game ===== */
const VGL_FACT = () => ({ [WebGL2RenderingContext.ONE]: THREE.OneFactor, [WebGL2RenderingContext.ZERO]: THREE.ZeroFactor, [WebGL2RenderingContext.SRC_ALPHA]: THREE.SrcAlphaFactor, [WebGL2RenderingContext.ONE_MINUS_SRC_ALPHA]: THREE.OneMinusSrcAlphaFactor, [WebGL2RenderingContext.DST_ALPHA]: THREE.DstAlphaFactor, [WebGL2RenderingContext.ONE_MINUS_DST_ALPHA]: THREE.OneMinusDstAlphaFactor, [WebGL2RenderingContext.SRC_COLOR]: THREE.SrcColorFactor, [WebGL2RenderingContext.ONE_MINUS_SRC_COLOR]: THREE.OneMinusSrcColorFactor, [WebGL2RenderingContext.DST_COLOR]: THREE.DstColorFactor, [WebGL2RenderingContext.ONE_MINUS_DST_COLOR]: THREE.OneMinusDstColorFactor });
function makeVGL(canvas, opts) {
  let R;
  try { R = new THREE.WebGLRenderer({ canvas, antialias: !!opts.antialias, alpha: false, powerPreference: opts.powerPreference, stencil: false, depth: true }); }
  catch (e) { return null; }
  R.autoClear = false; R.sortObjects = false; R.setPixelRatio(1); R.outputColorSpace = THREE.LinearSRGBColorSpace; THREE.ColorManagement.enabled = false;   /* the game's shaders do their own colour */
  const X = R.getContext(), K = WebGL2RenderingContext, FACT = VGL_FACT();
  const DF = { [K.LEQUAL]: THREE.LessEqualDepth, [K.LESS]: THREE.LessDepth, [K.ALWAYS]: THREE.AlwaysDepth, [K.EQUAL]: THREE.EqualDepth, [K.GREATER]: THREE.GreaterDepth, [K.GEQUAL]: THREE.GreaterEqualDepth, [K.NOTEQUAL]: THREE.NotEqualDepth, [K.NEVER]: THREE.NeverDepth };
  const V = { three: R, canvas, drawingBufferWidth: 1, drawingBufferHeight: 1, ctxLost: false, onContextLost: null, onContextRestored: null };
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); V.ctxLost = true; if (typeof V.onContextLost === 'function') V.onContextLost(e); });
  canvas.addEventListener('webglcontextrestored', e => { V.ctxLost = false; if (typeof V.onContextRestored === 'function') V.onContextRestored(e); });
  for (const k in K) if (/^[A-Z][A-Z0-9_]*$/.test(k) && typeof K[k] === 'number') V[k] = K[k];
  /* a shader the card cannot build is reported, not drawn as nothing. */
  V.onBadProgram = null;
  R.debug.onShaderError = (g3, p3, vs3, fs3) => {
    const src = (X.getShaderSource(vs3) || '') + '\n' + (X.getShaderSource(fs3) || ''), cut = s => s.replace(/^#version 300 es\n/, '');
    const P = progs.find(q => q.vs && src.includes(cut(q.vs)) && (src.includes(cut(q.fs)) || src.includes(MFS97)));
    console.error('a shader could not be built:', (X.getProgramInfoLog(p3) || '') + (X.getShaderInfoLog(vs3) || '') + (X.getShaderInfoLog(fs3) || ''));
    if (P && !P.bad) { P.bad = true; if (V.onBadProgram) V.onBadProgram(P); }
  };
  /* ---------- state ---------- */
  const S = { blend: false, depth: false, cull: false, po: false, mask: true, cw: true, dfunc: K.LESS, bs: K.ONE, bd: K.ZERO, pf: 0, pu: 0, cc: new Float32Array(4), vp: new Int32Array([0, 0, canvas.width, canvas.height]) };
  let ids = 1, arrBuf = null, rbBound = null, prog = null, unit = 0, fbo = null, readFbo = null, passId = 1, seq = 0;
  const units = [], defVao = { attrs: [], elem: null };
  let vao = defVao;
  const CAM = new THREE.Camera(), SCN = new THREE.Scene(); SCN.matrixWorldAutoUpdate = false; SCN.matrixAutoUpdate = false;
  const items = [];
  let passTarget = null, passVp0 = -1, passVp1 = -1, passVp2 = -1, passVp3 = -1;
  /* ---------- buffers: a buffer has a backing (its current data); a pending draw pins the backing, a rewrite then gets a fresh one ---------- */
  let spareMaxBytes = 16 * 1024 * 1024, spareBufMax = 4 * 1024 * 1024;
  let spareBytes = 0;
  const toU8 = (src, bytes) => src instanceof Uint8Array ? src : ArrayBuffer.isView(src) ? new Uint8Array(src.buffer, src.byteOffset, bytes) : new Uint8Array(src, 0, bytes);
  const newBacking = (bytes, usage) => { const ab = new ArrayBuffer(Math.max(4, (bytes + 3) & ~3)); return { id: ids++, ab, f32: new Float32Array(ab), u8: new Uint8Array(ab), u16: null, u32: null, len: 0, usage: usage || 35048, ibs: new Map(), idx: new Map(), geos: [], keys: new Set(), pass: 0 }; };
  function setUsage(b, u) { if (b.usage === u) return; b.usage = u; for (const ib of b.ibs.values()) ib.setUsage(u); for (const a of b.idx.values()) a.setUsage(u); }
  function dropBacking(b) {   /* its geometries and their pool entries go with it (else the data stays reachable from the pools) */
    for (const k of b.keys) { const G = gpools.get(k); if (G) { for (const g of G.list) g.dispose(); gpools.delete(k); } }
    for (const g of b.geos) g.dispose(); b.geos.length = 0; b.keys.clear(); b.ibs.clear(); b.idx.clear();
  }
  const spared = new Set();   /* (the buffers keeping spare copies: capped mid-match and cleared at the menu, dropSpares3) */
  function trimSpares(B) {
    let bBytes = 0; for (const s of B.spare) bBytes += s.ab.byteLength;
    for (let si = 0; si < B.spare.length && (B.spare.length > 16 || bBytes > spareBufMax); ) {
      if (B.spare[si].pass !== passId) { const old = B.spare.splice(si, 1)[0]; bBytes -= old.ab.byteLength; spareBytes = Math.max(0, spareBytes - old.ab.byteLength); dropBacking(old); } else si++;
    }
    if (!B.spare.length) spared.delete(B);
    if (spareBytes > spareMaxBytes) {
      for (const OB of spared) {
        if (spareBytes <= spareMaxBytes) break;
        for (let si = 0; si < OB.spare.length && spareBytes > spareMaxBytes; ) {
          if (OB.spare[si].pass !== passId) { const old = OB.spare.splice(si, 1)[0]; spareBytes = Math.max(0, spareBytes - old.ab.byteLength); dropBacking(old); } else si++;
        }
        if (!OB.spare.length) spared.delete(OB);
      }
    }
  }
  function backingFor(B, bytes, keep) {
    let b = B.cur;
    if (b && b.pass === passId) {   /* pinned by a pending draw: rename (the old data stays with that draw) */
      const si = B.spare.findIndex(s => s.pass !== passId && s.ab.byteLength >= bytes && s.ab.byteLength <= Math.max(bytes * 4, 4096));
      const nb = si >= 0 ? B.spare.splice(si, 1)[0] : newBacking(bytes, B.usage);
      if (si >= 0) { spareBytes = Math.max(0, spareBytes - nb.ab.byteLength); setUsage(nb, B.usage); }
      if (keep) nb.u8.set(b.u8.subarray(0, Math.min(b.ab.byteLength, nb.ab.byteLength)));
      B.spare.push(b); spareBytes += b.ab.byteLength; spared.add(B);
      if (B.spare.length > 16 || spareBytes > spareMaxBytes) trimSpares(B);
      B.cur = b = nb;
    }
    if (!b || b.ab.byteLength < bytes) { if (b) dropBacking(b); B.cur = b = newBacking(bytes * (b ? 1.5 : 1), B.usage); }
    return b;
  }
  function touched(b, s, e) { s >>= 2; e = (e + 3) >> 2; for (const ib of b.ibs.values()) { ib.addUpdateRange(s, e - s); ib.needsUpdate = true; } for (const [t, a] of b.idx) { const k = t === K.UNSIGNED_INT ? 1 : 2; a.addUpdateRange(s * k, (e - s) * k); a.needsUpdate = true; } }
  V.createBuffer = () => ({ id: ids++, cur: null, spare: [], usage: 35048 });
  V.deleteBuffer = (B) => { if (!B) return; if (B.cur) dropBacking(B.cur); for (const s of B.spare) { spareBytes = Math.max(0, spareBytes - s.ab.byteLength); dropBacking(s); } B.cur = null; B.spare = []; spared.delete(B); };
  V.dropSpares3 = () => { for (const B of spared) { for (const s of B.spare) if (s.pass !== passId) { spareBytes = Math.max(0, spareBytes - s.ab.byteLength); dropBacking(s); } B.spare = B.spare.filter(s => s.pass === passId); if (!B.spare.length) spared.delete(B); } };   /* (at the menu: the copies kept for draws long done, Low 36) */
  V.bindBuffer = (t, B) => { if (t === K.ELEMENT_ARRAY_BUFFER) vao.elem = B; else arrBuf = B; };
  V.bufferData = (t, src, usage) => {
    const B = t === K.ELEMENT_ARRAY_BUFFER ? vao.elem : arrBuf; if (!B) return;
    if (usage) B.usage = usage;
    if (typeof src === 'number') { const b = backingFor(B, src, false); setUsage(b, B.usage); b.len = src; touched(b, 0, src); return; }
    const bytes = src.byteLength, b = backingFor(B, bytes, false);
    setUsage(b, B.usage); b.u8.set(toU8(src, bytes)); b.len = bytes; touched(b, 0, bytes);
  };
  V.bufferSubData = (t, off, src) => {
    const B = t === K.ELEMENT_ARRAY_BUFFER ? vao.elem : arrBuf; if (!B || !B.cur) return;
    const end = off + src.byteLength, b = backingFor(B, Math.max(end, B.cur.len), true);
    b.u8.set(toU8(src, src.byteLength), off); b.len = Math.max(b.len, end); touched(b, off, end);
  };
  /* ---------- vertex arrays ---------- */
  V.createVertexArray = () => ({ attrs: [], elem: null });
  V.deleteVertexArray = () => {};
  V.bindVertexArray = (a) => { vao = a || defVao; };
  const slot = (i) => vao.attrs[i] || (vao.attrs[i] = { on: false, buf: null, size: 4, stride: 0, off: 0, div: 0 });
  V.enableVertexAttribArray = (i) => { slot(i).on = true; };
  V.disableVertexAttribArray = (i) => { slot(i).on = false; };
  V.vertexAttribPointer = (i, size, type, norm, stride, off) => { const a = slot(i); a.buf = arrBuf; a.size = size; a.stride = stride || size * 4; a.off = off; };
  V.vertexAttribDivisor = (i, d) => { slot(i).div = d; };
  /* ---------- programs: the game's GLSL, as a RawShaderMaterial; uniforms keep their values per program, as in GL ---------- */
  const SIZE = { float: 1, int: 1, bool: 1, vec2: 2, vec3: 3, vec4: 4, ivec2: 2, ivec3: 3, ivec4: 4, mat2: 4, mat3: 9, mat4: 16, sampler2D: 1, samplerCube: 1 };
  V.createShader = (type) => ({ type, src: '' });
  V.shaderSource = (s, src) => { s.src = src; };
  V.compileShader = () => {};
  V.getShaderParameter = () => true;
  V.getShaderInfoLog = () => '';
  V.deleteShader = () => {};
  V.createProgram = () => ({ id: ids++, vs: '', fs: '', loc: [], uni: [], va: [], pool: [], used: 0 });   /* (va, a uniform's value at its place in uni) */
  V.attachShader = (p, s) => { if (s.type === K.VERTEX_SHADER) p.vs = s.src; else p.fs = s.src; };
  V.bindAttribLocation = (p, i, name) => { p.loc[i] = name; };
  V.linkProgram = (p) => {
    const seen = new Set(); p.uni = []; p.va = [];
    for (const m of (p.vs + '\n' + p.fs).matchAll(/uniform\s+(?:(?:lowp|mediump|highp)\s+)?(\w+)\s+([^;]+);/g)) {
      for (const part of m[2].split(',')) {
        const q = part.trim().match(/^(\w+)\s*(?:\[\s*(\d+)\s*\])?$/); if (!q || seen.has(q[1])) continue; seen.add(q[1]);
        const n = q[2] ? +q[2] : 0, e = SIZE[m[1]] || 1, U = { name: q[1], type: m[1], arr: n, e, sampler: m[1].startsWith('sampler') };
        U.i = p.uni.length; p.uni.push(U); p.va.push(U.sampler ? 0 : (n || e > 1) ? new Float32Array(e * Math.max(1, n)) : 0);
      }
    }
  };
  V.getProgramParameter = (p, w) => w === K.ACTIVE_UNIFORMS ? p.uni.length : true;
  V.getProgramInfoLog = () => '';
  V.getActiveUniform = (p, i) => { const U = p.uni[i]; return { name: U.arr ? U.name + '[0]' : U.name, size: U.arr || 1, type: 0 }; };
  V.getUniformLocation = (p, name) => { const q = name.match(/^(\w+)(?:\[(\d+)\])?$/); const U = q && p.uni.find(u => u.name === q[1]); return U ? { p, U, o: (q[2] ? +q[2] : 0) * U.e } : null; };
  V.useProgram = (p) => { prog = p; };
  V.deleteProgram = (p) => { if (prog === p) prog = null; };
  const setU = (L, a, b, c, d) => {
    if (!L) return; const v = L.p.va, n = L.U.i;
    if (typeof v[n] === 'number') { v[n] = a; return; }
    const A = v[n], o = L.o; A[o] = a; if (b !== undefined) A[o + 1] = b; if (c !== undefined) A[o + 2] = c; if (d !== undefined) A[o + 3] = d;
  };
  const setV = (L, arr) => { if (!L) return; const v = L.p.va, n = L.U.i; if (typeof v[n] === 'number') { v[n] = arr[0]; return; } const A = v[n], k = Math.min(arr.length, A.length - L.o); for (let i = 0; i < k; i++) A[L.o + i] = arr[i]; };
  V.uniform1f = V.uniform1i = (L, a) => setU(L, a);
  V.uniform2f = (L, a, b) => setU(L, a, b);
  V.uniform3f = (L, a, b, c) => setU(L, a, b, c);
  V.uniform4f = (L, a, b, c, d) => setU(L, a, b, c, d);
  V.uniform1fv = V.uniform2fv = V.uniform3fv = V.uniform4fv = (L, arr) => setV(L, arr);
  V.uniformMatrix4fv = V.uniformMatrix3fv = (L, tr, arr) => setV(L, arr);
  /* ---------- textures and render targets ---------- */
  V.createTexture = () => ({ id: ids++, t3: null, w: 0, h: 0, depth: false, rt: null, alias: null, minF: K.NEAREST_MIPMAP_LINEAR, magF: K.LINEAR, wrapS: K.REPEAT, wrapT: K.REPEAT });
  V.deleteTexture = (T) => { if (!T) return; if (T.t3) { T.t3.dispose(); T.t3 = null; } if (T.rt) { T.rt.dispose(); T.rt = null; } };
  V.activeTexture = (u) => { unit = u - K.TEXTURE0; };
  V.bindTexture = (t, T) => { units[unit] = T; };
  V.pixelStorei = () => {};
  const F3 = (f) => f === K.NEAREST || f === K.NEAREST_MIPMAP_NEAREST || f === K.NEAREST_MIPMAP_LINEAR ? THREE.NearestFilter : THREE.LinearFilter;
  function applyParams(T, t3) { if (!t3) return; t3.minFilter = F3(T.minF); t3.magFilter = F3(T.magF); t3.wrapS = T.wrapS === K.REPEAT ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t3.wrapT = T.wrapT === K.REPEAT ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t3.generateMipmaps = false; t3.needsUpdate = true; }
  V.texParameteri = (t, k, v) => { const T = units[unit]; if (!T) return; if (k === K.TEXTURE_MIN_FILTER) T.minF = v; else if (k === K.TEXTURE_MAG_FILTER) T.magF = v; else if (k === K.TEXTURE_WRAP_S) T.wrapS = v; else if (k === K.TEXTURE_WRAP_T) T.wrapT = v; applyParams(T, T.t3); if (T.rt) applyParams(T, T.depth ? T.rt.depthTexture : T.rt.texture); };
  V.texImage2D = (t, lvl, ifmt, w, h, border, fmt, type, data) => {
    const T = units[unit]; if (!T) return; T.w = w; T.h = h;
    if (fmt === K.DEPTH_COMPONENT || ifmt === K.DEPTH_COMPONENT24 || ifmt === K.DEPTH_COMPONENT16) { T.depth = true; return; }
    if (!data) return;   /* the colour of a render target: made when the framebuffer is */
    let px = data;
    if (fmt === K.LUMINANCE) { px = new Uint8Array(w * h * 4); for (let i = 0; i < w * h; i++) { const v = data[i]; px[i * 4] = px[i * 4 + 1] = px[i * 4 + 2] = v; px[i * 4 + 3] = 255; } }
    else if (!(px instanceof Uint8Array)) px = new Uint8Array(px.buffer, px.byteOffset, px.byteLength);
    if (T.t3) T.t3.dispose();
    T.t3 = new THREE.DataTexture(px, w, h, THREE.RGBAFormat, THREE.UnsignedByteType); T.t3.colorSpace = THREE.NoColorSpace; T.t3.flipY = false; T.t3.unpackAlignment = 1; applyParams(T, T.t3);
  };
  V.createRenderbuffer = () => ({ id: ids++, w: 0, h: 0, fmt: 0, samples: 0 });
  V.bindRenderbuffer = (t, rb) => { rbBound = rb; };
  V.renderbufferStorage = (t, fmt, w, h) => { Object.assign(rbBound, { fmt, w, h, samples: 0 }); };
  V.renderbufferStorageMultisample = (t, s, fmt, w, h) => { Object.assign(rbBound, { fmt, w, h, samples: s }); };
  V.deleteRenderbuffer = (rb) => { if (rbBound === rb) rbBound = null; };
  V.createFramebuffer = () => ({ id: ids++, col: null, dep: null, rt: null, key: '' });
  V.deleteFramebuffer = (F) => { if (F && F.rt) { F.rt.dispose(); F.rt = null; } };
  V.bindFramebuffer = (t, F) => { if (t === K.READ_FRAMEBUFFER) { readFbo = F; return; } fbo = F; if (t === K.FRAMEBUFFER) readFbo = F; };
  V.framebufferTexture2D = (t, att, tt, T) => { const F = t === K.READ_FRAMEBUFFER ? readFbo : fbo; if (F.rt && F.rt !== passTarget) F.rt.dispose(); if (att === K.DEPTH_ATTACHMENT) F.dep = T; else F.col = T; F.rt = null; };
  V.framebufferRenderbuffer = (t, att, rt, rb) => { const F = fbo; if (F.rt && F.rt !== passTarget) F.rt.dispose(); if (att === K.DEPTH_ATTACHMENT) F.dep = rb; else F.col = rb; F.rt = null; };
  V.checkFramebufferStatus = (t) => {   /* three.js builds the target and the card says whether it can draw into it (it was always 'complete') */
    const T = targetOf(t === K.READ_FRAMEBUFFER ? readFbo : fbo); if (!T) return K.FRAMEBUFFER_COMPLETE;
    flush3(); const was = R.getRenderTarget(); R.setRenderTarget(T); const s = X.checkFramebufferStatus(X.FRAMEBUFFER); R.setRenderTarget(was); return s;
  };
  V.drawBuffers = () => {}; V.readBuffer = () => {};
  function targetOf(F) {
    if (!F) return null;
    if (F.rt) return F.rt;
    const c = F.col, d = F.dep;
    if (c && c.w !== undefined && c.samples !== undefined && c.fmt !== undefined && !('t3' in c)) {   /* a multisampled colour renderbuffer */
      const o = { samples: c.samples, depthBuffer: !!d, stencilBuffer: false, type: THREE.UnsignedByteType }; if (F.dt97 && d) o.depthTexture = new THREE.DepthTexture(c.w, c.h, THREE.UnsignedIntType);   /* (the scene's depth, for the outlines: three resolves it with the picture) */
      F.rt = new THREE.WebGLRenderTarget(c.w, c.h, o);
    } else if (c) {
      F.rt = new THREE.WebGLRenderTarget(c.w, c.h, { depthBuffer: !!d, stencilBuffer: false, type: THREE.UnsignedByteType });
      c.rt = F.rt; applyParams(c, F.rt.texture);
    } else if (d && d.depth) {
      const dt = new THREE.DepthTexture(d.w, d.h, THREE.UnsignedIntType);
      F.rt = new THREE.WebGLRenderTarget(d.w, d.h, { depthBuffer: true, stencilBuffer: false, depthTexture: dt });
      d.rt = F.rt; applyParams(d, dt);
    }
    return F.rt;
  }
  V.depthTex97 = (F) => { const T = targetOf(F); return T && T.depthTexture ? T.depthTexture : null; };   /* (a framebuffer's depth as a texture: the outlines) */
  V.resolveDepth99 = (srcFbo, dstFbo) => {   /* copy MSAA/scene depth into a separate non-attached DepthTexture for soft particles (zero feedback loop) */
    flush3();
    const src = targetOf(srcFbo), dst = targetOf(dstFbo);
    if (!src || !dst) return false;
    let dp = R.properties.get(dst);
    if (!dp || !dp.__webglFramebuffer) { R.setRenderTarget(dst); dp = R.properties.get(dst); }
    const sp = R.properties.get(src);
    const sfb = sp && (src.samples > 0 ? sp.__webglMultisampledFramebuffer : sp.__webglFramebuffer);
    const dfb = dp && dp.__webglFramebuffer;
    if (!sfb || !dfb) { R.resetState(); passTarget = null; passVp0 = -1; return false; }
    while (X.getError() !== X.NO_ERROR) {}
    X.bindFramebuffer(X.READ_FRAMEBUFFER, sfb);
    X.bindFramebuffer(X.DRAW_FRAMEBUFFER, dfb);
    X.blitFramebuffer(0, 0, src.width, src.height, 0, 0, dst.width, dst.height, X.DEPTH_BUFFER_BIT, X.NEAREST);
    const ok = X.getError() === X.NO_ERROR;
    R.resetState(); passTarget = null; passVp0 = -1;
    return ok;
  };
  function tex3(T) { if (!T) return null; if (T.alias) return T.alias; if (T.rt) return T.depth ? T.rt.depthTexture : T.rt.texture; return T.t3; }
  V.blitFramebuffer = () => {   /* only the scene's multisampled picture into its texture: three resolves it, so the texture just shows that */
    flush3(); const src = targetOf(readFbo); if (!src || !fbo || !fbo.col) return; fbo.col.alias = src.texture;
  };
  /* ---------- state ---------- */
  V.enable = (c) => { if (c === K.BLEND) S.blend = true; else if (c === K.DEPTH_TEST) S.depth = true; else if (c === K.CULL_FACE) S.cull = true; else if (c === K.POLYGON_OFFSET_FILL) S.po = true; };
  V.disable = (c) => { if (c === K.BLEND) S.blend = false; else if (c === K.DEPTH_TEST) S.depth = false; else if (c === K.CULL_FACE) S.cull = false; else if (c === K.POLYGON_OFFSET_FILL) S.po = false; };
  V.isEnabled = (c) => c === K.BLEND ? S.blend : c === K.DEPTH_TEST ? S.depth : c === K.CULL_FACE ? S.cull : c === K.POLYGON_OFFSET_FILL ? S.po : false;
  V.blendFunc = (s, d) => { S.bs = s; S.bd = d; };
  V.depthMask = (m) => { S.mask = !!m; };
  V.colorMask = (r, g, b, a) => { S.cw = !!(r || g || b || a); };   /* (depth only, for a building drawn see-through) */
  V.depthFunc = (f) => { S.dfunc = f; };
  V.polygonOffset = (f, u) => { S.pf = f; S.pu = u; };
  V.cullFace = () => {}; V.frontFace = () => {};
  V.clearColor = (r, g, b, a) => { S.cc[0] = r; S.cc[1] = g; S.cc[2] = b; S.cc[3] = a; };
  V.viewport = (x, y, w, h) => { S.vp[0] = x; S.vp[1] = y; S.vp[2] = w; S.vp[3] = h; };
  V.getParameter = (p) => p === K.VIEWPORT ? Int32Array.from(S.vp) : p === K.COLOR_CLEAR_VALUE ? Float32Array.from(S.cc) : p === K.MAX_SAMPLES ? R.capabilities.maxSamples : X.getParameter(p);
  V.getExtension = (n) => X.getExtension(n);
  V.isContextLost = () => X.isContextLost();
  V.getError = () => X.getError();
  V.finish = () => { flush3(); X.finish(); };
  V.flush = () => flush3();
  /* ---------- passes ---------- */
  function beginPass() {
    const T = targetOf(fbo), v = S.vp;
    if (items.length && (T !== passTarget || v[0] !== passVp0 || v[1] !== passVp1 || v[2] !== passVp2 || v[3] !== passVp3)) flush3();
    passTarget = T; passVp0 = v[0]; passVp1 = v[1]; passVp2 = v[2]; passVp3 = v[3];
  }
  function flush3() {
    if (!items.length) return;
    if (V.ctxLost) {
      SCN.children.length = 0; items.length = 0; seq = 0; passId++;
      for (const P of progs) { P.used = 0; P.mused = 0; } for (const G of gpools.values()) G.used = 0; meshUsed = 0;
      return;
    }
    const T = passTarget;
    if (T) { T.viewport.set(passVp0, passVp1, passVp2, passVp3); T.scissorTest = false; }   /* (before binding it — three applies a target's viewport when it is bound: set after, a draw got the one the target had…) */
    R.setRenderTarget(T); if (!T) R.setViewport(passVp0, passVp1, passVp2, passVp3);
    SCN.children.length = 0; for (const o of items) SCN.children.push(o);
    R.render(SCN, CAM);
    SCN.children.length = 0; items.length = 0; seq = 0; passId++;
    for (const P of progs) { P.used = 0; P.mused = 0; } for (const G of gpools.values()) G.used = 0; meshUsed = 0;
  }
  V.clear = (bits) => {
    flush3();
    const T = targetOf(fbo);
    if (T) { T.viewport.set(S.vp[0], S.vp[1], S.vp[2], S.vp[3]); T.scissorTest = false; }   /* (before binding it, as flush3) */
    R.setRenderTarget(T); if (!T) R.setViewport(S.vp[0], S.vp[1], S.vp[2], S.vp[3]);
    R.setClearColor(_col.setRGB(S.cc[0], S.cc[1], S.cc[2], THREE.LinearSRGBColorSpace), S.cc[3]);
    R.state.buffers.depth.setMask(true);   /* (GL clears depth whatever the last material wrote) */
    R.clear(!!(bits & K.COLOR_BUFFER_BIT), !!(bits & K.DEPTH_BUFFER_BIT), false);
  };
  const _col = new THREE.Color();
  V.readPixels = (x, y, w, h, fmt, type, out) => { flush3(); const T = targetOf(readFbo || fbo); if (T) R.readRenderTargetPixels(T, x, y, w, h, out); else X.readPixels(x, y, w, h, fmt, type, out); };
  /* ---------- draws ---------- */
  const progs = [];
  function matOf(P) {
    if (!P.base) {
      const uniforms = {}; for (const U of P.uni) uniforms[U.name] = { value: null };
      const v3 = /^#version 300 es\n/.test(P.vs), cut = s => s.replace(/^#version 300 es\n/, '');   /* (a GLSL ES 3.00 program — the characters': three.js writes its #version line) */
      P.base = new THREE.RawShaderMaterial({ vertexShader: v3 ? cut(P.vs) : P.vs, fragmentShader: v3 ? cut(P.fs) : P.fs, uniforms, glslVersion: v3 ? '300 es' : null }); progs.push(P);
    }
    let M = P.pool[P.used];
    if (!M) {
      M = P.pool[P.used] = P.base.clone(); M.blending = THREE.NoBlending; M.transparent = false; M.premultipliedAlpha = false;
      for (const U of P.uni) M.uniforms[U.name] = { value: U.sampler ? null : typeof P.va[U.i] === 'number' ? 0 : new Float32Array(P.va[U.i].length) };
      M.uu = P.uni.map(U => M.uniforms[U.name]);   /* (its uniforms in the program's order: no look-up by name in every draw) */
    }
    P.used++;
    const va = P.va, uu = M.uu, uni = P.uni;
    for (let i = 0; i < uni.length; i++) {
      const U = uni[i], v = va[i], mu = uu[i];
      if (U.sampler) mu.value = tex3(units[v | 0]);
      else if (typeof v === 'number') mu.value = v;
      else mu.value.set(v);
    }
    if (S.blend) { M.blending = THREE.CustomBlending; M.blendSrc = FACT[S.bs]; M.blendDst = FACT[S.bd]; M.blendSrcAlpha = null; M.blendDstAlpha = null; } else M.blending = THREE.NoBlending;
    M.depthTest = S.depth; M.depthWrite = S.mask; M.colorWrite = S.cw; M.depthFunc = DF[S.dfunc] || THREE.LessEqualDepth;
    M.side = S.cull ? THREE.FrontSide : THREE.DoubleSide;
    M.polygonOffset = S.po; M.polygonOffsetFactor = S.pf; M.polygonOffsetUnits = S.pu;
    return M;
  }
  /* the character mask: a program's own vertex shader */
  const MFS97 = 'float z=gl_FragCoord.z*2.0-1.0,n=0.15,f=1200.0,l=2.0*n*f/(f+n-z*(f-n)),d=clamp(l/256.0,0.0,0.99998);';
  function maskOf97(P) {
    if (!P.mbase) {
      const uniforms = {}; for (const U of P.uni) uniforms[U.name] = { value: null };
      const v3 = /^#version 300 es\n/.test(P.vs), cut = s => s.replace(/^#version 300 es\n/, '');
      const fs = v3 ? 'precision highp float;out vec4 oMask97;void main(){' + MFS97 + 'oMask97=vec4(1.0,floor(d*255.0)/255.0,fract(d*255.0),1.0);}' : 'precision highp float;void main(){' + MFS97 + 'gl_FragColor=vec4(1.0,floor(d*255.0)/255.0,fract(d*255.0),1.0);}';
      P.mbase = new THREE.RawShaderMaterial({ vertexShader: v3 ? cut(P.vs) : P.vs, fragmentShader: fs, uniforms, glslVersion: v3 ? '300 es' : null }); P.mpool = []; P.mused = 0;
      if (!progs.includes(P)) progs.push(P);
    }
    let M = P.mpool[P.mused];
    if (!M) { M = P.mpool[P.mused] = P.mbase.clone(); for (const U of P.uni) M.uniforms[U.name] = { value: U.sampler ? null : typeof P.va[U.i] === 'number' ? 0 : new Float32Array(P.va[U.i].length) }; M.uu = P.uni.map(U => M.uniforms[U.name]); M.blending = THREE.NoBlending; M.transparent = false; M.depthTest = true; M.depthWrite = true; M.colorWrite = true; M.side = THREE.DoubleSide; }
    P.mused = (P.mused || 0) + 1;
    const va = P.va, uu = M.uu, uni = P.uni;
    for (let i = 0; i < uni.length; i++) { const U = uni[i], v = va[i], mu = uu[i]; if (U.sampler) mu.value = tex3(units[v | 0]); else if (typeof v === 'number') mu.value = v; else mu.value.set(v); }
    return M;
  }
  V.mask97 = false;
  const gpools = new Map(), SPH = new THREE.Sphere(new THREE.Vector3(), 1e9);
  /* what a draw's geometry is made of */
  const SIG = new Int32Array(256);
  const sameSig = (s, n) => { for (let i = 0; i < n; i++) if (s[i] !== SIG[i]) return false; return true; };
  const keyOf = (n) => { let key = '', i = 0; for (; i < n && SIG[i] !== -1; i += 6) key += SIG[i] + ':' + SIG[i + 1] + ':' + SIG[i + 2] + ':' + SIG[i + 3] + ':' + SIG[i + 4] + ':' + SIG[i + 5] + '|'; if (i < n) key += 'e' + SIG[i + 1] + ':' + SIG[i + 2]; return key; };
  function geoOf(P, first, count, inst, idxType, idxOff) {
    let n = 0;
    for (let i = 0; i < P.loc.length; i++) {
      const name = P.loc[i], a = vao.attrs[i]; if (!name || !a || !a.on || !a.buf || !a.buf.cur) continue;
      a.buf.cur.pass = passId; SIG[n++] = i; SIG[n++] = a.buf.cur.id; SIG[n++] = a.size; SIG[n++] = a.stride; SIG[n++] = a.off; SIG[n++] = a.div;
    }
    if (!n) return null;
    const E = idxType ? vao.elem && vao.elem.cur : null; if (idxType) { if (!E) return null; E.pass = passId; SIG[n++] = -1; SIG[n++] = E.id; SIG[n++] = idxType; }
    const KC = vao.kc83 || (vao.kc83 = new Map()); let kc = KC.get(P);
    if (!kc || kc.n !== n || !sameSig(kc.s, n)) { kc = { n, s: SIG.slice(0, n), key: keyOf(n) }; KC.set(P, kc); }
    const key = kc.key;
    let G = gpools.get(key);
    if (!G) {
      G = { list: [], used: 0 }; gpools.set(key, G);
      for (let i = 0; i < P.loc.length; i++) { const a = vao.attrs[i]; if (P.loc[i] && a && a.on && a.buf && a.buf.cur) a.buf.cur.keys.add(key); }
      if (E) E.keys.add(key);
    }
    let g = G.list[G.used];
    if (!g) {
      g = inst ? new THREE.InstancedBufferGeometry() : new THREE.BufferGeometry(); g.boundingSphere = SPH;
      for (let i = 0; i < P.loc.length; i++) {
        const name = P.loc[i], a = vao.attrs[i]; if (!name || !a || !a.on || !a.buf || !a.buf.cur) continue;
        const b = a.buf.cur, st = a.stride >> 2, k = st + ':' + a.div;
        let ib = b.ibs.get(k); if (!ib) { ib = a.div ? new THREE.InstancedInterleavedBuffer(b.f32, st, a.div) : new THREE.InterleavedBuffer(b.f32, st); ib.setUsage(b.usage || 35048); b.ibs.set(k, ib); }
        g.setAttribute(name, new THREE.InterleavedBufferAttribute(ib, a.size, a.off >> 2));
        b.geos.push(g);
      }
      if (idxType) { let ia = E.idx.get(idxType); if (!ia) { ia = idxType === K.UNSIGNED_INT ? new THREE.BufferAttribute(E.u32 || (E.u32 = new Uint32Array(E.ab)), 1) : new THREE.BufferAttribute(E.u16 || (E.u16 = new Uint16Array(E.ab)), 1); ia.setUsage(E.usage || 35048); E.idx.set(idxType, ia); } g.setIndex(ia); E.geos.push(g); }
      G.list[G.used] = g;
    }
    G.used++;
    g.setDrawRange(first, count); if (inst) g.instanceCount = inst;
    return g;
  }
  const meshPool = []; let meshUsed = 0;
  function draw(first, count, inst, idxType, idxOff) {
    if (!prog || count <= 0) return;
    beginPass();
    const g = geoOf(prog, first, count, inst, idxType, idxOff); if (!g) return;
    const M = V.mask97 ? maskOf97(prog) : matOf(prog);   /* (the outlines' mask pass draws the same shapes with the mask's fragment shader) */
    let o = meshPool[meshUsed]; if (!o) { o = meshPool[meshUsed] = new THREE.Mesh(); o.frustumCulled = false; o.matrixAutoUpdate = false; o.matrixWorldAutoUpdate = false; }
    meshUsed++;
    o.geometry = g; o.material = M; o.renderOrder = seq++;
    items.push(o);
  }
  V.drawArrays = (mode, first, count) => draw(first, count, 0, 0, 0);
  V.drawArraysInstanced = (mode, first, count, n) => { if (n > 0) draw(first, count, n, 0, 0); };
  V.drawElements = (mode, count, type, off) => draw(off / (type === K.UNSIGNED_INT ? 4 : 2), count, 0, type, off);
  V.endFrame3 = () => { flush3(); };
  V.flush3 = flush3;
  V.stats3 = () => ({ pools: gpools.size, meshes: meshPool.length, progs: progs.length, spareBytes });   /* (tests: these must stay flat) */
  V.setSpareCap99 = (maxB, bufB) => { spareMaxBytes = maxB || 16 * 1024 * 1024; spareBufMax = bufB || 4 * 1024 * 1024; if (spareBytes > spareMaxBytes) { for (const OB of spared) trimSpares(OB); } };
  V.resetCache99 = () => { prog = null; fbo = null; readFbo = null; passTarget = null; units.length = 0; unit = 0; rbBound = null; arrBuf = null; vao = defVao; defVao.attrs.length = 0; defVao.elem = null; items.length = 0; meshUsed = 0; seq = 0; passVp0 = passVp1 = passVp2 = passVp3 = -1; };
  return V;
}
'use strict';
//# sourceURL=game/3-graphics/0020_v72_three-js-draws-the-game.js
