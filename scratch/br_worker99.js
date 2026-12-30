'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { parentPort, workerData } = require('worker_threads');

const ROOT = workerData.root;

function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoopProxy() {
  const fn = function () { return proxy; };
  const proxy = new Proxy(fn, {
    get(_, prop) {
      if (prop === 'length') return 0;
      if (prop === Symbol.toPrimitive) return () => 0;
      if (prop === 'toString' || prop === 'valueOf') return () => '';
      if (prop === 'then') return undefined;
      return proxy;
    },
    set() { return true; },
    construct() { return proxy; },
  });
  return proxy;
}

function makeDOMStub() {
  const els = new Map();
  function mkEl(tag, id) {
    const classSet = new Set();
    const el = {
      tagName: String(tag || 'DIV').toUpperCase(),
      id: id || '',
      style: new Proxy({ setProperty() {}, removeProperty() {}, getPropertyValue() { return ''; } }, { get(t, p) { return p in t ? t[p] : ''; }, set() { return true; } }),
      dataset: {},
      children: [],
      childNodes: [],
      parentElement: null,
      parentNode: null,
      textContent: '',
      innerHTML: '',
      value: '',
      checked: false,
      disabled: false,
      width: 300,
      height: 150,
      clientWidth: 1280,
      clientHeight: 720,
      offsetWidth: 1280,
      offsetHeight: 720,
      className: '',
      classList: {
        add(...cs) { for (const c of cs) classSet.add(c); },
        remove(...cs) { for (const c of cs) classSet.delete(c); },
        toggle(c, f) { const on = f === undefined ? !classSet.has(c) : !!f; if (on) classSet.add(c); else classSet.delete(c); return on; },
        contains(c) { return classSet.has(c); },
      },
      appendChild(c) { if (c) { c.parentElement = c.parentNode = el; el.children.push(c); el.childNodes.push(c); } return c; },
      removeChild(c) { const i = el.children.indexOf(c); if (i >= 0) el.children.splice(i, 1); return c; },
      remove() {},
      setAttribute() {},
      getAttribute() { return null; },
      hasAttribute() { return false; },
      removeAttribute() {},
      addEventListener() {},
      removeEventListener() {},
      dispatchEvent() { return true; },
      querySelector() { return null; },
      querySelectorAll() { return []; },
      closest() { return null; },
      focus() {},
      blur() {},
      click() {},
      getBoundingClientRect() { return { left: 0, top: 0, right: 1280, bottom: 720, width: 1280, height: 720 }; },
      getContext(type) {
        if (type === '2d') return make2dCtx();
        return makeGLStub();
      },
      requestPointerLock() { return Promise.resolve(); },
      createElement: null,
    };
    return el;
  }
  function make2dCtx() {
    const grad = { addColorStop() {} };
    return new Proxy({}, {
      get(_, prop) {
        if (prop === 'createLinearGradient' || prop === 'createRadialGradient' || prop === 'createPattern') return () => grad;
        if (prop === 'measureText') return s => ({ width: String(s || '').length * 7 });
        if (prop === 'getImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(Math.max(4, w * h * 4)), width: w, height: h });
        if (prop === 'createImageData') return (w, h) => ({ data: new Uint8ClampedArray(Math.max(4, w * h * 4)), width: w, height: h });
        return () => {};
      },
      set() { return true; },
    });
  }
  function makeGLStub() {
    let nextId = 1;
    const obj = new Proxy({}, {
      get(target, prop) {
        if (prop in target) return target[prop];
        if (prop === 'getParameter') return p => (p === 0x0D33 || p === 0x8869 ? 4096 : p === 0x8B8C ? 'WebGL2' : 0);
        if (prop === 'getExtension') return () => ({});
        if (prop === 'getShaderParameter' || prop === 'getProgramParameter') return () => true;
        if (prop === 'getShaderInfoLog' || prop === 'getProgramInfoLog') return () => '';
        if (prop === 'getUniformLocation') return () => ({});
        if (prop === 'getAttribLocation') return () => 0;
        if (prop === 'createBuffer' || prop === 'createTexture' || prop === 'createFramebuffer' || prop === 'createRenderbuffer' || prop === 'createShader' || prop === 'createProgram' || prop === 'createVertexArray') return () => ({ id: nextId++ });
        if (prop === 'checkFramebufferStatus') return () => 0x8CD5;
        if (prop === 'canvas') return glCanvas;
        if (prop === 'drawingBufferWidth') return 1280;
        if (prop === 'drawingBufferHeight') return 720;
        if (typeof prop === 'string' && /^[A-Z0-9_]+$/.test(prop)) return 1;
        return () => {};
      },
      set(target, prop, val) { target[prop] = val; return true; },
    });
    return obj;
  }
  const glCanvas = mkEl('canvas', 'gl');
  const hudCanvas = mkEl('canvas', 'hud');
  els.set('gl', glCanvas);
  els.set('hud', hudCanvas);
  const body = mkEl('body', '');
  const docEl = mkEl('html', '');
  const document = {
    body,
    documentElement: docEl,
    head: mkEl('head', ''),
    hidden: false,
    pointerLockElement: null,
    activeElement: body,
    getElementById(id) {
      if (!els.has(id)) els.set(id, mkEl('div', id));
      return els.get(id);
    },
    createElement(tag) { return mkEl(tag, ''); },
    createElementNS(_, tag) { return mkEl(tag, ''); },
    createTextNode(t) { return { textContent: t }; },
    createDocumentFragment() { return mkEl('frag', ''); },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    addEventListener() {},
    removeEventListener() {},
    exitPointerLock() {},
  };
  return { document, glCanvas, hudCanvas };
}

// Parse exact script order from dist/index.html
const distHtml = fs.readFileSync(path.join(ROOT, 'dist', 'index.html'), 'utf8');
const scriptPaths = [...distHtml.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]);

const { document } = makeDOMStub();
const store = new Map();
let simTimeMs = 1000;
const noop = () => {};
let curRng = mulberry32(12345);

const sandbox = {
  document,
  console,
  Math,
  Date,
  Object,
  Array,
  String,
  Number,
  Boolean,
  RegExp,
  Error,
  TypeError,
  RangeError,
  SyntaxError,
  JSON,
  Map,
  Set,
  WeakMap,
  WeakSet,
  Symbol,
  Promise,
  Proxy,
  Reflect,
  Float32Array,
  Float64Array,
  Int8Array,
  Uint8Array,
  Uint8ClampedArray,
  Int16Array,
  Uint16Array,
  Int32Array,
  Uint32Array,
  ArrayBuffer,
  DataView,
  isFinite,
  isNaN,
  parseFloat,
  parseInt,
  encodeURIComponent,
  decodeURIComponent,
  btoa: s => Buffer.from(s, 'binary').toString('base64'),
  atob: s => Buffer.from(s, 'base64').toString('binary'),
  setTimeout: () => 0,
  clearTimeout: noop,
  setInterval: () => 0,
  clearInterval: noop,
  requestAnimationFrame: () => 0,
  cancelAnimationFrame: noop,
  queueMicrotask: fn => fn(),
  performance: { now: () => simTimeMs },
  localStorage: {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => { store.set(k, String(v)); },
    removeItem: k => { store.delete(k); },
    clear: () => { store.clear(); },
  },
  location: { protocol: 'http:', hostname: '127.0.0.1', search: '', href: 'http://127.0.0.1/spellstorm-v2.html' },
  navigator: { userAgent: 'NodeHeadless', hardwareConcurrency: 4, maxTouchPoints: 0 },
  innerWidth: 1280,
  innerHeight: 720,
  devicePixelRatio: 1,
  screen: { width: 1280, height: 720 },
  matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop, addListener: noop, removeListener: noop }),
  addEventListener: noop,
  removeEventListener: noop,
  dispatchEvent: () => true,
  Path2D: class Path2D { constructor() {} moveTo() {} lineTo() {} closePath() {} arc() {} bezierCurveTo() {} quadraticCurveTo() {} rect() {} },
  Image: class Image { set src(_) {} },
  MutationObserver: class MutationObserver { observe() {} disconnect() {} },
  ResizeObserver: class ResizeObserver { observe() {} disconnect() {} },
  AudioContext: class AudioContext {},
  webkitAudioContext: class webkitAudioContext {},
  WebGL2RenderingContext: class WebGL2RenderingContext {},
  WebGLRenderingContext: class WebGLRenderingContext {},
  URL: { createObjectURL: () => '', revokeObjectURL: noop },
  Blob: class Blob {},
  Event: class Event { constructor(t) { this.type = t; } },
  CustomEvent: class CustomEvent { constructor(t) { this.type = t; } },
  crypto: { getRandomValues: arr => { for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(curRng() * 256); return arr; } },
  self: null,
  globalThis: null,
  window: null,
};
sandbox.window = sandbox;
sandbox.self = sandbox;
sandbox.globalThis = sandbox;
// Suppress heavy unused graphics/UI hooks during simulation
sandbox.makeHeadlessGL = function () {
  let id = 1;
  const fns = {
    getParameter: p => (p === 0x0D33 || p === 0x8869 ? 4096 : p === 0x8B8C ? 'WebGL2' : 0),
    getExtension: () => ({}),
    getShaderParameter: () => true,
    getProgramParameter: () => true,
    getActiveUniform: () => ({ name: 'uDummy', type: 0, size: 1 }),
    getActiveAttrib: () => ({ name: 'aDummy', type: 0, size: 1 }),
    getShaderInfoLog: () => '',
    getProgramInfoLog: () => '',
    getUniformLocation: () => ({}),
    getAttribLocation: () => 0,
    createBuffer: () => ({ id: id++ }),
    createTexture: () => ({ id: id++ }),
    createFramebuffer: () => ({ id: id++ }),
    createRenderbuffer: () => ({ id: id++ }),
    createShader: () => ({ id: id++ }),
    createProgram: () => ({ id: id++ }),
    createVertexArray: () => ({ id: id++ }),
    checkFramebufferStatus: () => 0x8CD5,
    dropSpares3: () => {},
    endFrame3: () => {},
    resetCache99: () => {},
    isContextLost: () => false,
    canvas: { width: 1280, height: 720, clientWidth: 1280, clientHeight: 720 },
    drawingBufferWidth: 1280,
    drawingBufferHeight: 720,
    onBadProgram: null,
    onContextLost: null,
    onContextRestored: null,
  };
  return new Proxy(fns, {
    get(t, p) {
      if (p in t) return t[p];
      if (typeof p === 'string' && /^[A-Z0-9_]+$/.test(p)) return 1;
      return () => {};
    },
    set(t, p, v) { t[p] = v; return true; },
  });
};
const ctx = vm.createContext(sandbox);

// Boot all scripts (skip start.js auto-booting rAF; we invoke headless boot directly)
let loadErrors = 0;
for (const rel of scriptPaths) {
  if (rel.endsWith('start.js')) continue;
  const full = path.join(ROOT, 'dist', rel);
  let src = fs.readFileSync(full, 'utf8');
  if (rel.endsWith('0030_spellstorm-battle-royale-a-single.js')) {
    src = src.replace(/const gl = [^;]+;/, 'const gl = makeHeadlessGL();');
  }
  try {
    vm.runInContext(src, ctx, { filename: rel });
  } catch (e) {
    loadErrors++;
    throw new Error('Load error in ' + rel + ': ' + e.message + '\n' + e.stack);
  }
}

// Install headless boot + fast stubs for visual-only functions
vm.runInContext(`
  'use strict';
  // Prevent audio/DOM/particle bloat while preserving 100% real simulation math
  SFX.init = () => {}; SFX.setOn = () => {}; SFX.ambience = () => {};
  sfx = () => {};
  toast = () => {}; banner = () => {};
  errNote59 = () => {};
  // Stub purely cosmetic effects so GC & CPU focus on real physics/combat/AI
  burst = () => {}; part = () => {}; part0 = () => {}; vp18 = () => {}; vp89 = () => {};
  sprite = () => {}; sprite0 = () => {}; beam = () => {}; ori18 = () => {};
  chunks18 = () => {}; spikesFx16 = () => {}; scar48 = () => {}; chip48 = () => {};
  flash = () => {}; EnvironmentFX18.impact = () => {}; EnvironmentFX18.kick = () => {}; EnvironmentFX18.trail = () => {};
  bloom89 = () => {}; wfxClear89 = () => {}; pulse949 = () => {};
  clothMark83 = () => {}; detail83 = () => {}; pick65 = () => {}; step69 = () => {};
  capeStep = () => {}; step65 = () => {}; animateMage = () => {}; computePose = () => {};
  ambientFX = () => {}; checkDiscovery = () => {};
  freeMage = () => {};
  // Stub botDress56 / restyle56 mesh construction to avoid allocating unused vertex buffers
  botDress56 = () => {}; restyle56 = () => {}; equipWeapon11 = () => {};
  buildMageMeshes = () => ({});
  // Disable persistence noise across matches
  endRec862 = () => {}; startRec862 = () => {};
  // Headless initialization
  loadOpts(); G.opts.sound = false; G.opts.bots = 99;
  setupUI = () => {};
  checkTrees74(); SpellPhase94.validate();
  buildStatic(); buildExtras(); setTOD(0.5);
  island85();
  // Ensure 100% clean deterministic rng swap
  window.__setRng = fn => { Math.random = fn; };
  // Provide fast headless world restore & match start
  window.__simEls = EL11.slice();
`, ctx);

const ELS = vm.runInContext('window.__simEls', ctx);

function classifyKey(m, key) {
  if (!key) return 'other';
  if (key === 'storm') return 'storm';
  if (key === 'burn' || key === 'curse76' || key === 'decay76' || key === 'slip87' || key === 'snow949' || key === 'fpool949' || key === 'gburn28' || key === 'gzap28' || key === 'grot28') return 'dot';
  if (key === 'wire28' || key === 'fskin28' || key === 'thorn28' || key === 'bud76' || key === 'arcEcho27' || key === 'ash78') return 'passive';
  if (key === 'tree99' || key === 'fae88' || key === 'undead76' || key === 'wight76' || key === 'lich88' || key === 'wdrg88' || key === 'worm88') return 'summon';
  if (m && m.isMon && m.owner) return 'summon';
  if (key === 'p6echo' || key === 'p6orbit' || key === 'p6frost' || key === 'overcharge' || key === 'regrowth' || key === 'p6dorb' || key === 'drain76' || key === 'holyShield' || key === 'lsword88' || key === 'tailwind' || key === 'tailcut88' || key === 'healingRain' || key === 'stoneWall' || key === 'aval78') return 'support';
  if (key.startsWith('u66') || key === 'zeus88' || key === 'dome76' || key === 'judge88' || key === 'jsword89' || key === 'gsword88' || key === 'sunfire88' || key === 'tornado78' || key === 'debris78' || key === 'wave88' || key === 'qsand88' || key === 'sink88') return 'ult';
  if (key === 'sunbeam88' || key === 'mini19') return 'hold';
  return 'basic';
}

// Wrap telemetry hooks cleanly inside VM once
vm.runInContext(`
  window.__SIMT = null;
  const _origDamage = damage;
  const _origElim = eliminate;
  const _origHeal9 = heal9;
  const _origHeal9q = heal9q76;
  const _origCastSlotRun = castSlotRun;
  const _origCastUlt = castUlt;
  const _origStartBooks38 = startBooks38;

  startBooks38 = function() {
    const T = window.__SIMT;
    if (!T || !T.assign) return _origStartBooks38();
    const list = T.assign.slice();
    let idx = 0;
    for (const m of G.mages) {
      if (m.isMon || !m.load) continue;
      const el = list[idx++ % list.length];
      m.book = m.book0 = el; m.bookT = 1; m.wpn = null; m.load = bookLoad38(el);
      if (m.col) m.col.orb = ELEM[el].col;
      prefR38(m);
    }
  };

  damage = function(t, amt, src, key, x, y, z) {
    const T = window.__SIMT;
    if (!T || !t || t.state !== 'alive' || !(amt > 0) || G.over) return _origDamage(t, amt, src, key, x, y, z);
    const s = ownerOf(src);
    const sh0 = (t.shield || 0) + (t.jdShield94 || 0) + (t.barrier || 0);
    const hp0 = t.hp;
    const r = _origDamage(t, amt, src, key, x, y, z);
    const shLost = Math.max(0, sh0 - ((t.shield || 0) + (t.jdShield94 || 0) + (t.barrier || 0)));
    const hpLost = Math.max(0, hp0 - (t.state === 'alive' ? t.hp : 0));
    const total = shLost + hpLost;
    if (total > 0) {
      const tEl = !t.isMon ? bookOf38(t) : null;
      if (tEl && T.els[tEl]) {
        T.els[tEl].dmgTaken += total;
        T.els[tEl].bubbleSoaked += shLost;
      }
      if (s && s !== t && !s.isMon) {
        const sEl = bookOf38(s);
        if (T.els[sEl]) {
          T.els[sEl].dmgDealt += total;
          let cls = window.__classifyKey(src, key);
          if (cls === 'basic' && ((s.lz85 && key === 'arcaneBolt') || (s.ft87 && key === 'fireBolt') || (s.wj88 && key === 'waterJet'))) cls = 'hold';
          T.els[sEl].dmgSrc[cls] = (T.els[sEl].dmgSrc[cls] || 0) + total;
          T.keyDmg[sEl + ':' + key] = (T.keyDmg[sEl + ':' + key] || 0) + total;
        }
      }
    }
    return r;
  };

  eliminate = function(m, src, key) {
    const T = window.__SIMT;
    const wasAlive = m && m.state === 'alive' && !m.isMon;
    const s = ownerOf(src);
    const aliveBefore = G.alive;
    const r = _origElim(m, src, key);
    if (T && wasAlive && m.state !== 'alive') {
      const vEl = bookOf38(m);
      const V = T.els[vEl];
      if (V) {
        const place = m.place || aliveBefore;
        V.deaths++;
        V.placeSum += place;
        V.survivalSum += G.mt;
        if (place <= 5) V.top5++;
        if (place <= 10) V.top10++;
        V.scrollTierSum += (m.bookT | 0);
        if (key === 'storm') { V.stormDeaths++; T.stormElims++; }
        if (src && src.isBoss) T.bossElims++;
      }
      T.totalElims++;
      if (s && s !== m && !s.isMon) {
        const kEl = bookOf38(s);
        if (T.els[kEl]) {
          T.els[kEl].kills++;
          T.matchups[kEl][vEl] = (T.matchups[kEl][vEl] || 0) + 1;
          const cls = window.__classifyKey(src, key);
          T.els[kEl].killSrc[cls] = (T.els[kEl].killSrc[cls] || 0) + 1;
        }
      }
    }
    return r;
  };

  heal9 = function(m, x) {
    const got = _origHeal9(m, x);
    const T = window.__SIMT;
    if (T && got > 0 && m && !m.isMon) { const el = bookOf38(m); if (T.els[el]) T.els[el].healDone += got; }
    return got;
  };
  heal9q76 = function(m, x) {
    const got = _origHeal9q(m, x);
    const T = window.__SIMT;
    if (T && got > 0 && m && !m.isMon) { const el = bookOf38(m); if (T.els[el]) T.els[el].healDone += got; }
    return got;
  };

  castSlotRun = function(m, slot, ax, ay, az) {
    const r = _origCastSlotRun(m, slot, ax, ay, az);
    const T = window.__SIMT;
    if (T && r && m && !m.isMon) {
      const el = bookOf38(m), E = T.els[el];
      if (E) {
        if (slot === 'combo') E.castsR++;
        else if ((m._chg || 0) >= CHG_MIN) E.castsH++;
        else E.castsL++;
      }
    }
    return r;
  };

  castUlt = function(m, ax, ay, az) {
    const r = _origCastUlt(m, ax, ay, az);
    const T = window.__SIMT;
    if (T && r && m && !m.isMon) { const el = bookOf38(m); if (T.els[el]) T.els[el].castsQ++; }
    return r;
  };

  // Headless fast tick (exact match logic from updateCore, minus rendering/cloth/ambient FX)
  window.__simTick = function(dt) {
    G.time += dt; G.mt += dt;
    if (G.hitT > 0) G.hitT -= dt; if (G.breakT > 0) G.breakT -= dt;
    SkyCast94.tick(dt);
    for (const m of G.mages) if (m.isBot && m.state === 'alive') botUpdate(m, dt);
    for (const m of G.mages) {
      if (m.state === 'drop') updateDrop(m, dt);
      else if (m.state === 'alive') { if (!m.isMon) { moveMage(m, dt); updraftCheck(m); } updateStatus(m, dt); }
      m.in.jump = false;
    }
    separate60();
    updateStorm(dt); updateProj(dt); updateZones(dt); updateTraps(dt); updateNature(dt); updateLater(dt); updateMinis(dt); updateMonsters(dt); updateUlts(dt);
    tickLaser85(dt);
    updateR17(dt); updateChests16(dt); tickItems25(dt);
    updateBurn15(dt); updateDebris15(dt); zoneFire15(dt);
    tickPortals62(dt);
    updateLoot(dt);
    tickOmen47(dt);
    tickPaths66(dt); tickPicks67(dt);
    tickIce87();
    tick48(dt);
    if (DROP54.length) tickDrop54();
    if (G.flashes.length) { for (const f of G.flashes) f.t += dt; keep97(G.flashes, f => f.t < f.life); }
    if (G.bolts.length) { for (const b of G.bolts) b.t += dt; keep97(G.bolts, b => b.t < b.life); }
    if (G.streaks.length) { for (const s of G.streaks) s.t += dt; keep97(G.streaks, s => s.t < s.life); }
    if (G.rings.length) { for (const r of G.rings) r.t += dt; keep97(G.rings, r => r.t < r.life); }
    if (G.ripples.length) { for (const r of G.ripples) r.t += dt; keep97(G.ripples, r => r.t < r.life); }
    if (G.dnums.length > 20) G.dnums.length = 0;
    if (G.p66 && G.p66.length > 1200) G.p66.length = 1200;
  };
`, ctx);
sandbox.__classifyKey = classifyKey;

function runMatch(matchId, seed, maxSec, dt) {
  curRng = mulberry32(seed);
  sandbox.__setRng(curRng);

  // Build exact balanced assignment: 10 mages of each of the 10 elements (100 total)
  const assign = [];
  for (let c = 0; c < 10; c++) for (const el of ELS) assign.push(el);
  for (let i = assign.length - 1; i > 0; i--) { const j = Math.floor(curRng() * (i + 1)); const tmp = assign[i]; assign[i] = assign[j]; assign[j] = tmp; }

  const els = {};
  const matchups = {};
  for (const el of ELS) {
    els[el] = {
      count: 10, wins: 0, top5: 0, top10: 0, placeSum: 0, kills: 0, deaths: 0, stormDeaths: 0,
      survivalSum: 0, dmgDealt: 0, dmgTaken: 0, healDone: 0, bubbleSoaked: 0, scrollTierSum: 0,
      castsL: 0, castsH: 0, castsR: 0, castsQ: 0,
      dmgSrc: {}, killSrc: {},
    };
    matchups[el] = {};
  }

  sandbox.__SIMT = { assign, els, matchups, keyDmg: {}, stormElims: 0, bossElims: 0, totalElims: 0 };

  const t0 = Date.now();
  let errMsg = null;
  try {
    vm.runInContext(`
      startMatch();
      // Convert mage #0 (default player slot) into an active AI bot so all 100 mages play identically
      {
        const _p0 = G.player;
        if (_p0) {
          _p0.isPlayer = false;
          _p0.isBot = true;
          initAI(_p0);
          prefR38(_p0);
        }
      }
      G.state = 'play';
    `, ctx);

    const maxTicks = Math.ceil(maxSec / dt);
    let ticks = 0;
    for (; ticks < maxTicks; ticks++) {
      simTimeMs += dt * 1000;
      vm.runInContext(`window.__simTick(${dt});`, ctx);
      if (ticks % 20 === 0 && vm.runInContext('G.over', ctx)) break;
    }

    // Finalize survivors (winner or time-cap survivors ranked by HP+shield)
    const meta = vm.runInContext(`(() => {
      const T = window.__SIMT;
      const alive = G.mages.filter(m => m.state === 'alive' && !m.isMon);
      alive.sort((a, b) => (b.hp + b.shield) - (a.hp + a.shield));
      alive.forEach((m, i) => {
        const el = bookOf38(m), E = T.els[el];
        const place = i + 1;
        m.place = place;
        if (E) {
          if (place === 1) E.wins++;
          if (place <= 5) E.top5++;
          if (place <= 10) E.top10++;
          E.placeSum += place;
          E.survivalSum += G.mt;
          E.scrollTierSum += (m.bookT | 0);
        }
      });
      const w = G.winner || alive[0] || null;
      return {
        durationSec: +G.mt.toFixed(2),
        over: !!G.over,
        aliveEnd: alive.length,
        stormPhase: G.storm ? G.storm.phase : 0,
        stormR: G.storm && G.storm.cur ? +G.storm.cur.r.toFixed(1) : 0,
        winnerEl: w ? bookOf38(w) : null,
        winnerName: w ? w.name : null,
        winnerKills: w ? (w.kills || 0) : 0,
        winnerDmg: w ? Math.round(w.dmgDealt || 0) : 0,
        winnerScroll: w ? (w.bookT | 0) : 1,
        bossesSpawned: G.portI62 || 0,
      };
    })()`, ctx);

    return {
      matchId,
      seed,
      wallMs: Date.now() - t0,
      ...meta,
      stormElims: sandbox.__SIMT.stormElims,
      bossElims: sandbox.__SIMT.bossElims,
      totalElims: sandbox.__SIMT.totalElims,
      els,
      matchups,
      keyDmg: sandbox.__SIMT.keyDmg,
      err: null,
    };
  } catch (e) {
    errMsg = e.message + '\n' + (e.stack || '').split('\n').slice(0, 6).join('\n');
    return { matchId, seed, wallMs: Date.now() - t0, err: errMsg };
  }
}

const { jobs, maxSec, dt } = workerData;
const results = [];
for (const j of jobs) {
  const res = runMatch(j.matchId, j.seed, maxSec, dt);
  parentPort.postMessage({ type: 'progress', matchId: j.matchId, wallMs: res.wallMs, durationSec: res.durationSec, winnerEl: res.winnerEl, totalElims: res.totalElims, over: res.over, err: res.err });
  results.push(res);
}
parentPort.postMessage({ type: 'done', results });
