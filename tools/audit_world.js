/* Executable headless world & structure audit for Spellstorm (used by tools/reviewer_server.py and CLI). */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/sections.json'), 'utf8'));

const noop = () => {};
function makeFakeCtx2D(cv) {
  return new Proxy({
    canvas: cv,
    createImageData: (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
    getImageData: (x, y, w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
    measureText: s => ({ width: String(s || '').length * 7 }),
    createLinearGradient: () => ({ addColorStop: noop }),
    createRadialGradient: () => ({ addColorStop: noop }),
  }, { get: (t, p) => (p in t ? t[p] : noop), set: () => true });
}
function makeFakeEl(tag, id) {
  const cls = new Set();
  const el = {
    tagName: (tag || 'DIV').toUpperCase(), id: id || '', style: new Proxy({}, { set: () => true, get: () => '' }),
    dataset: {}, children: [], innerHTML: '', textContent: '', value: '', width: 1280, height: 720,
    clientWidth: 1280, clientHeight: 720, offsetWidth: 100, offsetHeight: 40, isConnected: true,
    classList: { add: (...a) => a.forEach(c => cls.add(c)), remove: (...a) => a.forEach(c => cls.delete(c)), contains: c => cls.has(c), toggle: (c, v) => { const on = v === undefined ? !cls.has(c) : !!v; if (on) cls.add(c); else cls.delete(c); return on; } },
    addEventListener: noop, removeEventListener: noop, setAttribute: noop, getAttribute: () => null, removeAttribute: noop,
    appendChild: c => { el.children.push(c); return c; }, removeChild: noop, remove: noop, insertBefore: noop, prepend: noop,
    querySelector: () => null, querySelectorAll: () => [], closest: () => null, contains: () => false, focus: noop, blur: noop, click: noop,
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 40, right: 100, bottom: 40 }),
    getContext: (kind) => (kind === 'webgl2' || kind === 'webgl' ? fakeGL : makeFakeCtx2D(el)),
  };
  return el;
}
const els = new Map();
const getEl = id => { if (!els.has(id)) els.set(id, makeFakeEl('div', id)); return els.get(id); };
let nextId = 1;
const fakeGL = new Proxy({
  ARRAY_BUFFER: 34962, ELEMENT_ARRAY_BUFFER: 34963, STATIC_DRAW: 35044, DYNAMIC_DRAW: 35048,
  TEXTURE_2D: 3553, RGBA: 6408, LUMINANCE: 6409, UNSIGNED_BYTE: 5121, FLOAT: 5126, TRIANGLES: 4,
  VERTEX_SHADER: 35633, FRAGMENT_SHADER: 35632, COMPILE_STATUS: 35713, LINK_STATUS: 35714,
  MAX_TEXTURE_SIZE: 4096, MAX_VERTEX_UNIFORM_VECTORS: 1024, MAX_FRAGMENT_UNIFORM_VECTORS: 1024,
  DEPTH_COMPONENT24: 33190, FRAMEBUFFER_COMPLETE: 36053,
  getParameter: p => (p === 7938 ? 'WebGL 2.0' : p === 35724 ? 'WebGL GLSL ES 3.00' : p === 7936 ? 'Node' : p === 7937 ? 'Headless' : typeof p === 'number' ? 1024 : 0),
  getExtension: () => ({}),
  getShaderParameter: () => true,
  getProgramParameter: (pr, p) => (p === 35714 ? true : 0),
  getUniformLocation: () => ({}),
  getAttribLocation: () => 0,
  getActiveUniform: () => ({ name: 'u', type: 5126, size: 1 }),
  getActiveAttrib: () => ({ name: 'a', type: 5126, size: 1 }),
  createBuffer: () => ({ id: nextId++ }),
  createTexture: () => ({ id: nextId++ }),
  createProgram: () => ({ id: nextId++ }),
  createShader: () => ({ id: nextId++ }),
  createFramebuffer: () => ({ id: nextId++ }),
  createRenderbuffer: () => ({ id: nextId++ }),
  createVertexArray: () => ({ id: nextId++ }),
  checkFramebufferStatus: () => 36053,
  getShaderInfoLog: () => '',
  getProgramInfoLog: () => '',
  getShaderPrecisionFormat: () => ({ rangeMin: 127, rangeMax: 127, precision: 23 }),
  getContextAttributes: () => ({ alpha: false, antialias: true, depth: true, stencil: false }),
  getSupportedExtensions: () => [],
  isContextLost: () => false,
  canvas: getEl('gl'),
}, { get: (t, p) => (p in t ? t[p] : (p === 'then' ? undefined : noop)) });

const document = {
  body: makeFakeEl('body', 'body'), documentElement: makeFakeEl('html', 'html'), head: makeFakeEl('head', 'head'),
  pointerLockElement: null, hidden: false, visibilityState: 'visible',
  getElementById: id => getEl(id), createElement: tag => makeFakeEl(tag, ''),
  createTextNode: t => ({ nodeType: 3, nodeValue: t }), createDocumentFragment: () => makeFakeEl('frag', ''),
  querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, removeEventListener: noop, exitPointerLock: noop,
};
const localStorage = { _m: new Map(), getItem(k) { return this._m.get(k) ?? null; }, setItem(k, v) { this._m.set(k, String(v)); }, removeItem(k) { this._m.delete(k); } };
const location = { href: 'http://localhost/', search: '', pathname: '/', hostname: 'localhost', protocol: 'http:' };

const sandbox = {
  console: { log: noop, warn: noop, error: noop },
  Math, Date, JSON, Object, Array, Map, Set, WeakMap, WeakSet, Number, String, Boolean, RegExp, Error, TypeError, RangeError, Symbol, Promise, Proxy, Reflect, parseInt, parseFloat, isNaN, isFinite,
  Float32Array, Float64Array, Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, ArrayBuffer, DataView,
  performance: { now: () => Date.now() },
  document, localStorage, sessionStorage: localStorage, location,
  navigator: { userAgent: 'node-audit', hardwareConcurrency: 4, deviceMemory: 8 },
  screen: { width: 1280, height: 720 }, innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1,
  requestAnimationFrame: () => 0, cancelAnimationFrame: noop, setTimeout: () => 0, clearTimeout: noop, setInterval: () => 0, clearInterval: noop,
  addEventListener: noop, removeEventListener: noop, dispatchEvent: noop,
  matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop }),
  WebGL2RenderingContext: function() {}, WebGLRenderingContext: function() {},
  AudioContext: null, webkitAudioContext: null, Blob: class {}, URL: { createObjectURL: () => '', revokeObjectURL: noop },
  Image: class { set src(v) {} }, fetch: () => Promise.reject(new Error('offline')), AbortController: class { abort() {} },
  crypto: { getRandomValues: arr => { for (let i = 0; i < arr.length; i++) arr[i] = (i * 1103515245) >>> 0; return arr; } },
  structuredClone: x => JSON.parse(JSON.stringify(x)),
  getComputedStyle: () => new Proxy({}, { get: () => '' }), queueMicrotask: noop,
};
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
const ctx = vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'src/vendor/three.r186.js'), 'utf8'), ctx, { filename: 'three.r186.js' });
vm.runInContext(fs.readFileSync(path.join(root, 'src/game', manifest.prelude), 'utf8'), ctx, { filename: 'prelude.js' });
vm.runInContext(`
  if (typeof THREE !== 'undefined' && THREE.WebGLRenderer) {
    THREE.WebGLRenderer = function(o) {
      return {
        domElement: o && o.canvas, capabilities: { isWebGL2: true, maxTextures: 16, maxVertexUniforms: 1024, maxAnisotropy: 1 },
        extensions: { get: () => ({}) }, getContext: () => o && o.canvas && o.canvas.getContext('webgl2'),
        setSize: () => {}, setPixelRatio: () => {}, setViewport: () => {}, render: () => {}, dispose: () => {},
        getRenderTarget: () => null, setRenderTarget: () => {}, clear: () => {}, clearColor: () => {},
        getDrawingBufferSize: t => (t ? (t.x = 1280, t.y = 720, t) : { x: 1280, y: 720 }),
        state: { reset: () => {} }, info: { reset: () => {}, render: { calls: 0, triangles: 0 } }, shadowMap: { enabled: false, type: 0 },
      };
    };
  }
`, ctx);

sandbox.__fakeGL = fakeGL;
const ordered = manifest.modules.slice().sort((a, b) => a.name.localeCompare(b.name));
const loadErrors = [];
for (const mod of ordered) {
  try { vm.runInContext(fs.readFileSync(path.join(root, 'src/game', mod.path), 'utf8'), ctx, { filename: mod.path }); }
  catch (e) { loadErrors.push({ mod: mod.path, err: e.message }); }
  if (mod.path.includes('0020_v72_')) {
    vm.runInContext(`const _oMV=makeVGL; makeVGL=(c,o)=>{try{return _oMV(c,o)||__fakeGL;}catch(e){return __fakeGL;}};`, ctx);
  }
}

const t0 = Date.now();
const data = vm.runInContext(`(() => {
  buildWorld(1);
  const C = G.check854 || { issues: [], repaired: [], n: 0, byType: {}, errors: 0 };
  const pois = WORLD.pois.map(p => ({ name: p.name, kind: p.kind, x: Math.round(p.x), z: Math.round(p.z), r: p.r, h: Math.round((p.h ?? terrainH(p.x, p.z)) * 10) / 10 }));
  const houses = GEO72.list.map(h => ({ k: h.k, uid: h.uid || '', x: Math.round(h.x), y: Math.round(h.y * 10) / 10, z: Math.round(h.z), w: h.w || 18, d: h.d || 14, a: Math.round((h.a || 0) * 100) / 100, roof: h.roof || 'slate', ridge: h.ridge || 'x' }));
  const bridges = (SHAPE82.bridges || []).map(b => {
    const x0 = b.x - b.vx * b.a, z0 = b.z - b.vz * b.a, x1 = b.x + b.vx * b.b, z1 = b.z + b.vz * b.b;
    return { x: Math.round(b.x), z: Math.round(b.z), x0: Math.round(x0), z0: Math.round(z0), x1: Math.round(x1), z1: Math.round(z1), len: Math.round(b.a + b.b), h0: Math.round(terrainH(x0, z0) * 10) / 10, h1: Math.round(terrainH(x1, z1) * 10) / 10, top0: Math.round(b.top[0] * 10) / 10, top1: Math.round(b.top[b.top.length - 1] * 10) / 10 };
  });
  const falls = (WORLD.falls || []).map(F => ({ x: Math.round(F.x), y: Math.round(F.y * 10) / 10, z: Math.round(F.z), w: F.w }));
  const towers = (WORLD.towers || []).map(t => ({ x: Math.round(t.x), z: Math.round(t.z), y: Math.round(t.y * 10) / 10 }));
  const springs = (WORLD.springs || []).map(s => ({ x: Math.round(s.x), z: Math.round(s.z), kind: s.kind }));
  const roads = [];
  for (let i = 0; i < (ROADPTS48 || []).length; i += 2) { const q = ROADPTS48[i]; roads.push([Math.round(q[0]), Math.round(q[1]), q[2] || 1]); }
  // Downsampled 96x96 terrain grid for instant map rendering inside reviewer.html
  const GS = 96, H = WORLD.HALF, grid = [];
  for (let j = 0; j < GS; j++) for (let i = 0; i < GS; i++) {
    const x = -H + (i + 0.5) / GS * H * 2, z = -H + (j + 0.5) / GS * H * 2;
    grid.push(Math.round(terrainH(x, z) * 10) / 10);
  }
  const treeCount = typeof TREES15 !== 'undefined' ? TREES15.length : 0;
  let underWaterTrees = 0;
  if (typeof TREES15 !== 'undefined') for (const tr of TREES15) if (terrainH(tr.x, tr.z) < -0.2) underWaterTrees++;
  const matCopy = {}; for (const k in MAT854) matCopy[k] = MAT854[k].slice();
  return {
    generatedAt: new Date().toISOString(),
    modulesLoaded: ${ordered.length},
    loadErrors: ${JSON.stringify(loadErrors)},
    worldHalf: WORLD.HALF,
    worldR: WORLD.R,
    pois, houses, bridges, falls, towers, springs, roads,
    gridSize: GS, grid,
    stats: {
      pois: pois.length, houses: GEO72.houses, manors: GEO72.mansions, tris: GEO72.tris,
      structures: C.n, errors: C.errors, totalIssues: C.issues.length, byType: C.byType,
      trees: treeCount, underWaterTrees, bridges: bridges.length, waterfalls: falls.length, springs: springs.length,
      colliders: WORLD.cols.length, buildings: WORLD.blds.length, rejected: PLACE854.rejected.length
    },
    issues: C.issues.slice(0, 100),
    materials: matCopy,
    theme: THEME854.Highmoor,
    pitch: PITCH74
  };
})()`, ctx);
data.auditMs = Date.now() - t0;

const outPath = path.join(__dirname, 'world_data.json');
fs.writeFileSync(outPath, JSON.stringify(data));
console.log(JSON.stringify({ ok: true, outPath, auditMs: data.auditMs, stats: data.stats, loadErrors: loadErrors.length }));
