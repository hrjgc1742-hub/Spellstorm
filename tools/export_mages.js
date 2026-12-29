/* Exports real Spellstorm 3D mage meshes + bone pivots + attachment/cloak pins into tools/mage_data.js
 * Packed as Base64 Int16-pos(mm) / Int8-norm / Uint8-col+emit (13 bytes/vertex? padded 16 bytes -> fast TypedArray decode).
 * Uses window.MAGE_DATA so tools/reviewer.html works both over HTTP and opened directly from disk (file://).
 */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'src/sections.json'), 'utf8'));

const noop = () => {};
function makeFakeCtx2D(cv) { return new Proxy({ canvas: cv, createImageData: (w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }), getImageData: (x, y, w, h) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }), measureText: s => ({ width: String(s || '').length * 7 }), createLinearGradient: () => ({ addColorStop: noop }), createRadialGradient: () => ({ addColorStop: noop }) }, { get: (t, p) => (p in t ? t[p] : noop), set: () => true }); }
function makeFakeEl(tag, id) { const cls = new Set(); const el = { tagName: (tag || 'DIV').toUpperCase(), id: id || '', style: new Proxy({}, { set: () => true, get: () => '' }), dataset: {}, children: [], innerHTML: '', textContent: '', value: '', width: 1280, height: 720, clientWidth: 1280, clientHeight: 720, offsetWidth: 100, offsetHeight: 40, isConnected: true, classList: { add: (...a) => a.forEach(c => cls.add(c)), remove: (...a) => a.forEach(c => cls.delete(c)), contains: c => cls.has(c), toggle: (c, v) => { const on = v === undefined ? !cls.has(c) : !!v; if (on) cls.add(c); else cls.delete(c); return on; } }, addEventListener: noop, removeEventListener: noop, setAttribute: noop, getAttribute: () => null, removeAttribute: noop, appendChild: c => { el.children.push(c); return c; }, removeChild: noop, remove: noop, insertBefore: noop, prepend: noop, querySelector: () => null, querySelectorAll: () => [], closest: () => null, contains: () => false, focus: noop, blur: noop, click: noop, getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 40, right: 100, bottom: 40 }), getContext: k => (k === 'webgl2' || k === 'webgl' ? fakeGL : makeFakeCtx2D(el)) }; return el; }
const els = new Map(), getEl = id => { if (!els.has(id)) els.set(id, makeFakeEl('div', id)); return els.get(id); };
let nextId = 1;
const fakeGL = new Proxy({ ARRAY_BUFFER: 34962, ELEMENT_ARRAY_BUFFER: 34963, STATIC_DRAW: 35044, DYNAMIC_DRAW: 35048, TEXTURE_2D: 3553, RGBA: 6408, LUMINANCE: 6409, UNSIGNED_BYTE: 5121, FLOAT: 5126, TRIANGLES: 4, VERTEX_SHADER: 35633, FRAGMENT_SHADER: 35632, COMPILE_STATUS: 35713, LINK_STATUS: 35714, MAX_TEXTURE_SIZE: 4096, MAX_VERTEX_UNIFORM_VECTORS: 1024, MAX_FRAGMENT_UNIFORM_VECTORS: 1024, DEPTH_COMPONENT24: 33190, FRAMEBUFFER_COMPLETE: 36053, getParameter: p => (p === 7938 ? 'WebGL 2.0' : p === 35724 ? 'WebGL GLSL ES 3.00' : p === 7936 ? 'Node' : p === 7937 ? 'Headless' : typeof p === 'number' ? 1024 : 0), getExtension: () => ({}), getShaderParameter: () => true, getProgramParameter: (pr, p) => (p === 35714 ? true : 0), getUniformLocation: () => ({}), getAttribLocation: () => 0, getActiveUniform: () => ({ name: 'u', type: 5126, size: 1 }), getActiveAttrib: () => ({ name: 'a', type: 5126, size: 1 }), createBuffer: () => ({ id: nextId++ }), createTexture: () => ({ id: nextId++ }), createProgram: () => ({ id: nextId++ }), createShader: () => ({ id: nextId++ }), createFramebuffer: () => ({ id: nextId++ }), createRenderbuffer: () => ({ id: nextId++ }), createVertexArray: () => ({ id: nextId++ }), checkFramebufferStatus: () => 36053, getShaderInfoLog: () => '', getProgramInfoLog: () => '', getShaderPrecisionFormat: () => ({ rangeMin: 127, rangeMax: 127, precision: 23 }), getContextAttributes: () => ({ alpha: false, antialias: true, depth: true, stencil: false }), getSupportedExtensions: () => [], isContextLost: () => false, canvas: getEl('gl') }, { get: (t, p) => (p in t ? t[p] : (p === 'then' ? undefined : noop)) });
const document = { body: makeFakeEl('body', 'body'), documentElement: makeFakeEl('html', 'html'), head: makeFakeEl('head', 'head'), pointerLockElement: null, hidden: false, visibilityState: 'visible', getElementById: getEl, createElement: tag => makeFakeEl(tag, ''), createTextNode: t => ({ nodeType: 3, nodeValue: t }), createDocumentFragment: () => makeFakeEl('frag', ''), querySelector: () => null, querySelectorAll: () => [], addEventListener: noop, removeEventListener: noop, exitPointerLock: noop };
const localStorage = { _m: new Map(), getItem(k) { return this._m.get(k) ?? null; }, setItem(k, v) { this._m.set(k, String(v)); }, removeItem(k) { this._m.delete(k); } };
const sandbox = { console: { log: noop, warn: noop, error: noop }, Math, Date, JSON, Object, Array, Map, Set, WeakMap, WeakSet, Number, String, Boolean, RegExp, Error, TypeError, RangeError, Symbol, Promise, Proxy, Reflect, parseInt, parseFloat, isNaN, isFinite, Float32Array, Float64Array, Int8Array, Uint8Array, Uint8ClampedArray, Int16Array, Uint16Array, Int32Array, Uint32Array, ArrayBuffer, DataView, performance: { now: () => Date.now() }, document, localStorage, sessionStorage: localStorage, location: { href: 'http://localhost/', search: '', pathname: '/', hostname: 'localhost', protocol: 'http:' }, navigator: { userAgent: 'node-export', hardwareConcurrency: 4, deviceMemory: 8 }, screen: { width: 1280, height: 720 }, innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1, requestAnimationFrame: () => 0, cancelAnimationFrame: noop, setTimeout: () => 0, clearTimeout: noop, setInterval: () => 0, clearInterval: noop, addEventListener: noop, removeEventListener: noop, dispatchEvent: noop, matchMedia: () => ({ matches: false, addEventListener: noop, removeEventListener: noop }), WebGL2RenderingContext: function() {}, WebGLRenderingContext: function() {}, AudioContext: null, webkitAudioContext: null, Blob: class {}, URL: { createObjectURL: () => '', revokeObjectURL: noop }, Image: class { set src(v) {} }, fetch: () => Promise.reject(new Error('offline')), AbortController: class { abort() {} }, crypto: { getRandomValues: arr => { for (let i = 0; i < arr.length; i++) arr[i] = (i * 1103515245) >>> 0; return arr; } }, structuredClone: x => JSON.parse(JSON.stringify(x)), getComputedStyle: () => new Proxy({}, { get: () => '' }), queueMicrotask: noop };
sandbox.window = sandbox; sandbox.self = sandbox; sandbox.globalThis = sandbox;
const ctx = vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(root, 'src/vendor/three.r186.js'), 'utf8'), ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'src/game', manifest.prelude), 'utf8'), ctx);
vm.runInContext(`if(typeof THREE!=='undefined'&&THREE.WebGLRenderer)THREE.WebGLRenderer=function(o){return{domElement:o&&o.canvas,capabilities:{isWebGL2:true,maxTextures:16,maxVertexUniforms:1024,maxAnisotropy:1},extensions:{get:()=>({})},getContext:()=>o&&o.canvas&&o.canvas.getContext('webgl2'),setSize:()=>{},setPixelRatio:()=>{},setViewport:()=>{},render:()=>{},dispose:()=>{},getRenderTarget:()=>null,setRenderTarget:()=>{},clear:()=>{},clearColor:()=>{},getDrawingBufferSize:t=>(t?(t.x=1280,t.y=720,t):{x:1280,y:720}),state:{reset:()=>{}},info:{reset:()=>{},render:{calls:0,triangles:0}},shadowMap:{enabled:false,type:0}};};`, ctx);
sandbox.__fakeGL = fakeGL;
for (const mod of manifest.modules.slice().sort((a, b) => a.name.localeCompare(b.name))) {
  try { vm.runInContext(fs.readFileSync(path.join(root, 'src/game', mod.path), 'utf8'), ctx, { filename: mod.path }); } catch (e) {}
  if (mod.path.includes('0020_v72_')) vm.runInContext(`const _oMV=makeVGL; makeVGL=(c,o)=>{try{return _oMV(c,o)||__fakeGL;}catch(e){return __fakeGL;}};`, ctx);
}

const exported = vm.runInContext(`(() => {
  terrainH = () => 0; groundAt = () => 0;
  const r3 = v => Math.round(v * 1000) / 1000;
  const cl = (v, a, b) => v < a ? a : v > b ? b : v;
  function appendPart(out, cpu, M, M1) {
    if (!cpu) return;
    for (let k = 0; k < cpu.length; k += 11) {
      const x = cpu[k], y = cpu[k + 1], z = cpu[k + 2];
      const a = cpu[k + 3], b = cpu[k + 4], c = cpu[k + 5];
      const A = M1 && y < -ELB15 ? M1 : M;
      const wx = A[0]*x + A[4]*y + A[8]*z + A[12];
      const wy = A[1]*x + A[5]*y + A[9]*z + A[13];
      const wz = A[2]*x + A[6]*y + A[10]*z + A[14];
      let nx = A[0]*a + A[4]*b + A[8]*c, ny = A[1]*a + A[5]*b + A[9]*c, nz = A[2]*a + A[6]*b + A[10]*c;
      const nl = Math.hypot(nx, ny, nz) || 1; nx /= nl; ny /= nl; nz /= nl;
      const r = cpu[k+6], g = cpu[k+7], bl = cpu[k+8], em = Math.max(0, cpu[k+9] - Math.floor(cpu[k+9] * 0.5 + 1e-4) * 2);
      out.push(wx, wy, wz, nx, ny, nz, r, g, bl, em);
    }
  }
  function packVerts(arr) {
    const n = arr.length / 10;
    const buf = new ArrayBuffer(n * 14);
    const dv = new DataView(buf);
    for (let i = 0; i < n; i++) {
      const s = i * 10, o = i * 14;
      dv.setInt16(o, cl(Math.round(arr[s] * 1000), -32767, 32767), true);
      dv.setInt16(o + 2, cl(Math.round(arr[s + 1] * 1000), -32767, 32767), true);
      dv.setInt16(o + 4, cl(Math.round(arr[s + 2] * 1000), -32767, 32767), true);
      dv.setInt8(o + 6, cl(Math.round(arr[s + 3] * 127), -127, 127));
      dv.setInt8(o + 7, cl(Math.round(arr[s + 4] * 127), -127, 127));
      dv.setInt8(o + 8, cl(Math.round(arr[s + 5] * 127), -127, 127));
      dv.setUint8(o + 9, cl(Math.round(arr[s + 6] * 255), 0, 255));
      dv.setUint8(o + 10, cl(Math.round(arr[s + 7] * 255), 0, 255));
      dv.setUint8(o + 11, cl(Math.round(arr[s + 8] * 255), 0, 255));
      dv.setUint8(o + 12, cl(Math.round(arr[s + 9] * 255), 0, 255));
      dv.setUint8(o + 13, 0);
    }
    return { n, bytes: new Uint8Array(buf) };
  }
  function buildEntry(id, label, desc, col, spellKey, opts) {
    const m = makeMage(id, !!opts.isPlayer, col);
    m.state = 'alive'; m.onGround = true; m.pos = { x: 0, y: 0, z: 0 }; m.vel = { x: 0, y: 0, z: 0 }; m.yaw = 0;
    m.gear16 = { hat: opts.hat ? 1 : 0, cape: opts.cape ? 1 : 0, boots: 1, relic: opts.relic ? 1 : 0 };
    m.load = { basic: spellKey };
    equipWeapon11(m);
    for (let i = 0; i < 45; i++) { animateMage(m, 1 / 60); computePose(m); stepStrands69(m, 1 / 60); }
    capeReset74(m);
    const P = m.P, M = m.mesh;
    const verts = [];
    appendPart(verts, M.body.cpu, P.body);
    appendPart(verts, M.head.cpu, P.head);
    appendPart(verts, M.arm.cpu, P.armL, P.foreL);
    appendPart(verts, M.arm.cpu, P.armR, P.foreR);
    appendPart(verts, M.leg.cpu, P.legL);
    appendPart(verts, M.leg.cpu, P.legR);
    appendPart(verts, M.shin.cpu, P.shinL);
    appendPart(verts, M.shin.cpu, P.shinR);
    if (M.staff && M.staff.cpu && opts.wpn !== false) appendPart(verts, M.staff.cpu, P.staff);
    // Include live Verlet flowing chevron hair & waist-sash ribbons (matches ribbon69 so side view is solid!)
    if (m.st69 && m.st69.S && m.st69.S.length) {
      for (const S of m.st69.S) {
        const p = S.p, n = S.n, w0 = S.s.r0, w1 = S.s.r1, c1 = S.s.col, c2 = S.s.col2 || c1;
        const B = m.P[S.s.bone] || m.P.body, sx = B[0], sy = B[1], sz = B[2], fx = -sz, fz = sx;
        let p0x,p0y,p0z, pmx,pmy,pmz, p1x,p1y,p1z;
        for (let i = 0; i < n; i++) {
          const u = i / Math.max(1, n - 1), k = i * 3, hw = (w0 + (w1 - w0) * u) * 0.5, th = 0.012 + 0.008 * (1 - u);
          const ax = p[k] - sx * hw, ay = p[k + 1] - sy * hw, az = p[k + 2] - sz * hw;
          const mx = p[k] + fx * th, my = p[k + 1], mz = p[k + 2] + fz * th;
          const bx = p[k] + sx * hw, by = p[k + 1] + sy * hw, bz = p[k + 2] + sz * hw;
          if (i > 0) {
            const cc0 = mixc(c1, c2, (i - 1) / Math.max(1, n - 1)), cc1 = mixc(c1, c2, u);
            const tri = (x0,y0,z0,x1,y1,z1,x2,y2,z2,cc) => {
              const ux=x1-x0,uy=y1-y0,uz=z1-z0,vx=x2-x0,vy=y2-y0,vz=z2-z0;
              let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx; const nl=Math.hypot(nx,ny,nz)||1; nx/=nl;ny/=nl;nz/=nl;
              verts.push(x0,y0,z0,nx,ny,nz,cc[0],cc[1],cc[2],0, x1,y1,z1,nx,ny,nz,cc[0],cc[1],cc[2],0, x2,y2,z2,nx,ny,nz,cc[0],cc[1],cc[2],0);
            };
            tri(p0x,p0y,p0z, ax,ay,az, mx,my,mz, cc1); tri(p0x,p0y,p0z, mx,my,mz, pmx,pmy,pmz, cc0);
            tri(pmx,pmy,pmz, mx,my,mz, bx,by,bz, cc1); tri(pmx,pmy,pmz, bx,by,bz, p1x,p1y,p1z, cc0);
          }
          p0x=ax;p0y=ay;p0z=az;pmx=mx;pmy=my;pmz=mz;p1x=bx;p1y=by;p1z=bz;
        }
      }
    }
    // Add simulated cloak mesh triangles (outer + darker lining)
    if (opts.cape && m.cape && m.cape.pcs) {
      const baseCol = col.cape || [0.5, 0.2, 0.2], linCol = scl(baseCol, 0.55);
      for (const pc of m.cape.pcs) {
        const p = pc.p, n = pc.n, rows = pc.m;
        for (let j = 0; j < rows - 1; j++) for (let i = 0; i < n - 1; i++) {
          const a = (j * n + i) * 3, b = a + 3, c = a + n * 3 + 3, d = a + n * 3;
          const q = (p0, p1, p2, col0, flip) => {
            const ux = p[p1]-p[p0], uy = p[p1+1]-p[p0+1], uz = p[p1+2]-p[p0+2];
            const vx = p[p2]-p[p0], vy = p[p2+1]-p[p0+1], vz = p[p2+2]-p[p0+2];
            let nx = uy*vz-uz*vy, ny = uz*vx-ux*vz, nz = ux*vy-uy*vx;
            const l = Math.hypot(nx,ny,nz)||1; nx/=l; ny/=l; nz/=l;
            if (flip) { nx=-nx; ny=-ny; nz=-nz; }
            for (const idx of (flip ? [p0,p2,p1] : [p0,p1,p2])) verts.push(p[idx],p[idx+1],p[idx+2],nx,ny,nz,col0[0],col0[1],col0[2],0);
          };
          const sh = 1 - j * 0.04;
          const oCol = [baseCol[0]*sh, baseCol[1]*sh, baseCol[2]*sh];
          q(a, b, c, oCol, false); q(a, c, d, oCol, false);
          q(a, b, c, linCol, true); q(a, c, d, linCol, true);
        }
      }
    }
    const packed = packVerts(verts);
    // Collect Pin & Pivot markers (for toggleable visual inspection!)
    const W = (mat, x, y, z) => { const o = xf(mat, x, y, z, {x:0,y:0,z:0}); return [r3(o.x), r3(o.y), r3(o.z)]; };
    const pins = [
      { kind: 'bone', label: 'Neck Pivot (y=1.45)', p: W(P.body, 0, 1.45, 0) },
      { kind: 'bone', label: 'Shoulder L (SHO74=0.27)', p: W(P.body, SHO74, 1.36, 0) },
      { kind: 'bone', label: 'Shoulder R (-SHO74=-0.27)', p: W(P.body, -SHO74, 1.36, 0) },
      { kind: 'bone', label: 'Elbow L', p: W(P.armL, 0, -ELB15, 0) },
      { kind: 'bone', label: 'Elbow R', p: W(P.armR, 0, -ELB15, 0) },
      { kind: 'grip', label: 'Hand L Grip (-0.66, 0.02)', p: [r3(m.handL.x), r3(m.handL.y), r3(m.handL.z)] },
      { kind: 'grip', label: 'Hand R Grip (-0.66, 0.02)', p: [r3(m.handR.x), r3(m.handR.y), r3(m.handR.z)] },
      { kind: 'bone', label: 'Hip L (HIP74=0.095)', p: W(P.body, HIP74, 0.9, 0) },
      { kind: 'bone', label: 'Hip R (-HIP74=-0.095)', p: W(P.body, -HIP74, 0.9, 0) },
      { kind: 'bone', label: 'Knee L', p: W(P.legL, 0, -KNEE59, 0) },
      { kind: 'bone', label: 'Knee R', p: W(P.legR, 0, -KNEE59, 0) },
      { kind: 'grip', label: 'Foot L Sole', p: W(P.shinL, 0, -0.45, 0.05) },
      { kind: 'grip', label: 'Foot R Sole', p: W(P.shinR, 0, -0.45, 0.05) },
    ];
    if (!opts.bespoke && opts.kind === 'nonrobe') {
      pins.push({ kind: 'acc', label: 'Pauldron L', p: W(P.body, 0.272, 1.388, 0) });
      pins.push({ kind: 'acc', label: 'Pauldron R', p: W(P.body, -0.272, 1.388, 0) });
      const Pprof = prof58(col), rSk = R58(Pprof, 0.79) * BODYK74, dSk = dep58(0.79);
      const aP = FRONT58 - 1.25, aV = FRONT58 + 1.25;
      pins.push({ kind: 'acc', label: 'Belt Pouch Pin', p: W(P.body, Math.cos(aP)*(rSk*1.05+0.01), 0.79, Math.sin(aP)*(rSk*dSk*1.05+0.01)) });
      pins.push({ kind: 'acc', label: 'Mana Vial Pin', p: W(P.body, Math.cos(aV)*(rSk*1.05+0.008), 0.79, Math.sin(aV)*(rSk*dSk*1.05+0.008)) });
    }
    const cf = capeFit59(m);
    if (opts.cape && m.cape && m.cape.pcs) {
      for (const pc of m.cape.pcs) {
        for (let i = 0; i < pc.n; i++) {
          const x = pc.p[i*3], y = pc.p[i*3+1], z = pc.p[i*3+2];
          const lx = pc.L[i*3], ly = pc.L[i*3+1], lz = pc.L[i*3+2];
          const hr = cf.hull893 ? hulAt893(cf.hull893, ly, lx, lz) : 0;
          const cl = Math.hypot(lx, lz) - hr;
          pins.push({ kind: cl >= 0 ? 'cloak' : 'warn', label: (pc.cp90 ? 'Manual Pin ' : 'Collar Pin ') + i + ' (clear ' + Math.round(cl*1000) + 'mm)', p: [r3(x), r3(y), r3(z)] });
        }
      }
    }
    if (m.st69 && m.st69.S) m.st69.S.forEach((S, idx) => pins.push({ kind: 'acc', label: 'Hair Strand ' + (idx + 1) + ' Root', p: [r3(S.p[0]), r3(S.p[1]), r3(S.p[2])] }));
    let soleMinY = 9; const sp0 = { x:0, y:0, z:0 };
    for (let k = 0; k < M.shin.cpu.length; k += 11) { xf(P.shinL, M.shin.cpu[k], M.shin.cpu[k+1], M.shin.cpu[k+2], sp0); if (sp0.y < soleMinY) soleMinY = sp0.y; }
    return {
      id, label, desc, tris: Math.round(packed.n / 3),
      metrics: { soleMinY: r3(soleMinY), cloakStyle: m.cape && m.cape.Dm ? m.cape.Dm.k : 'none', pinsOk: pins.filter(q => q.kind !== 'warn').length, pinsWarn: pins.filter(q => q.kind === 'warn').length },
      pins,
      bytes: Array.from(packed.bytes)
    };
  }
  const fireKey = Object.keys(SP).find(k => SP[k].el === 'fire') || 'fireBolt';
  const frostKey = Object.keys(SP).find(k => SP[k].el === 'frost') || 'iceShard';
  const stormKey = Object.keys(SP).find(k => SP[k].el === 'storm') || 'lightningBolt';
  const natureKey = Object.keys(SP).find(k => SP[k].el === 'nature') || 'vineWhip';
  const lightKey = Object.keys(SP).find(k => SP[k].el === 'light') || 'holyBeam';
  const shadowKey = Object.keys(SP).find(k => SP[k].el === 'shadow') || 'shadowBolt';
  const list = [];
  const entries = [
    ['starlight', 'Starlight Scholar', 'Cerulean academy coat, navy collar, cyan brooch, silver-blue→lavender waterfall hair, crown bow, 3 Verlet ribbons.', frostKey, true],
    ['crimson',   'Crimson Witch',     'Burgundy coat, scalloped velvet capelet, amber brooch, tilted wide-brim witch hat with ruby buckle.', fireKey, false],
    ['lunar',     'Lunar Oracle',      'Pearl-ivory bodice over indigo skirt, gold obi sash, hime bangs, golden crescent moon crown.', lightKey, false],
    ['verdant',   'Verdant Ranger',    'Emerald coat, chestnut leather mantle & cross-strap, honey-blonde bob, twin leaf hairpin.', natureKey, false],
    ['violet',    'Violet Arcanist',   'Royal plum coat, obsidian capelet, silver hem, lilac twin-tail Verlet ribbons & twin bows.', shadowKey, false],
    ['elfsage',   'Elfsage',           'White & gold mage coat, crimson-lined scarf, pointed elf ears, teal earrings, silver twin-tails.', frostKey, false],
    ['scarlet',   'Scarlet',           'Deep crimson corset coat, dark wine skirt, glowing chest gems, iconic crimson W-crown tiara.', fireKey, false],
    ['icequeen',  'Icequeen',          'Glacier-cyan crystal gown, frosted shoulder drape, snowflake tiara, platinum side braid & ice cape.', frostKey, false],
    ['sunpriest', 'Sunpriest',         'White haori over vermilion skirt, gold obi sash, raven hime hair, crimson shrine ribbon & gold pins.', lightKey, false],
    ['shadowcat', 'Shadowcat',         'Gothic black & crimson dress, sculpted cat-ear headband, silver-rose hair & twin dark ribbons.', shadowKey, false],
    ['greybeard', 'Greybeard',         'Tall storm-grey pointed wizard hat, flowing silver beard & mustache, slate robe & shoulder shawl.', stormKey, false],
    ['academy',   'Academy',           'Dark open robe over grey sweater & red tie, Verlet crimson/gold scarf, gold glasses, tousled black hair.', fireKey, false],
    ['blindfold', 'Blindfold',         'Sleek navy-black high-collar uniform & trousers, matte black blindfold, sharp upright spiky white hair.', stormKey, false],
    ['whitewolf', 'Whitewolf',         'Studded leather armor & waist tassets, wolf medallion, amber eyes, cheek scar, silver half-ponytail.', fireKey, false],
    ['shinobi',   'Shinobi',           'Olive flak vest, navy face mask, steel forehead plate, left-swept spiky silver hair, headband ties.', stormKey, false],
    ['sorcerer',  'Sorcerer',          'Deep-blue crossed mystic tunic, high-collar crimson cape, glowing Eye amulet, silver temples & goatee.', natureKey, false],
    ['windhero',  'Windhero',          'Emerald hero tunic, leather baldric, hip pouch, pointed elf ears & floppy pointed emerald cap.', natureKey, false],
    ['thunder',   'Thunder',           'White high-collar hero coat with flame hem trim, headband plate & golden spiky blade hair.', stormKey, false],
    ['flamealch', 'Flamealch',         'Crimson alchemy trench coat over black vest, pocket chain, blonde ahoge tuft & Verlet ponytail.', fireKey, false],
    ['darklord',  'Darklord',          'Matte obsidian armor & pauldrons, glowing crimson chest core, horned crested helm & red visor slit.', shadowKey, false],
    /* 12 New Headgear & Silhouette Showcases (representing the 84 expanded roster characters — 104 total live in-game!) */
    ['celestia',  'Celestia (Halo)',   'Glowing celestial halo above silver hair, ivory & gold dress, twin wing cape ribbons.', lightKey, false],
    ['valkyrie',  'Valkyrie (Wings)',  'Twin sculpted golden temple wings, warrior tunic, crimson/gold armor cape.', stormKey, false],
    ['empress',   'Empress (Crown)',   'Golden spiked royal crown, long burgundy & gold imperial gown, drop earrings.', fireKey, false],
    ['kitsune',   'Kitsune (Foxears)', 'Tall pointed orange fox ears with dark tips, shrine dress & fiery twin-tails.', fireKey, false],
    ['succubus',  'Succubus (Horns)',  'Curved demon horns, gothic obsidian & magenta short dress, violet twin-tails.', shadowKey, false],
    ['cleopatra', 'Cleopatra (Nemes)', 'Royal lapis & gold nemes circlet, ivory sun gown, emerald eyes & earrings.', lightKey, false],
    ['corsair',   'Corsair (Pirate)',  'Wide captain tricorn hat with gold trim, eyepatch, crimson tunic & scarf.', fireKey, false],
    ['musketeer', 'Musketeer (Beret)', 'Tilted academy beret with feather plume, royal blue tunic & flowing scarf.', stormKey, false],
    ['nightveil', 'Nightveil (Hood)',  'Draped open-face midnight battle hood, lower face mask & silver cape ribbons.', shadowKey, false],
    ['illusion',  'Illusion (Tophat)', 'Tall Victorian magician top hat with crimson band, gold glasses & long coat.', shadowKey, false],
    ['shogun',    'Shogun (Samurai)',  'Topknot samurai hair with golden horned kabuto crest, crimson armor & goatee.', fireKey, false],
    ['shaolin',   'Shaolin (Monk)',    'Clean temple monk head with sacred forehead mark & glowing prayer-bead collar.', natureKey, false],
  ];
  for (let i = 0; i < entries.length; i++) {
    const [sid, label, desc, sk, isP] = entries[i];
    const col = applyStyle99(mageColors(i, isP), sid);
    list.push(buildEntry(sid, label, desc, col, sk, { isPlayer: isP, hat: false, cape: false, relic: false }));
  }
  const clCol = applyStyle99(mageColors(0, true), 'starlight'); clCol.capeD = DES56['cloak:arcane:2'];
  list.push(buildEntry('starlight_cloak', 'Starlight + Cloak', 'Cloak pin clearance check on the clean stylized base model.', clCol, stormKey, { isPlayer: true, hat: false, cape: true, relic: false }));
  return list;
})()`, ctx);

// Convert byte arrays to compact base64 strings
const models = exported.map(e => {
  const b64 = Buffer.from(Uint8Array.from(e.bytes)).toString('base64');
  return { id: e.id, label: e.label, desc: e.desc, tris: e.tris, metrics: e.metrics, pins: e.pins, b64 };
});
const outPath = path.join(__dirname, 'mage_data.js');
fs.writeFileSync(outPath, 'window.MAGE_DATA=' + JSON.stringify({ generatedAt: new Date().toISOString(), models }) + ';\n');
const kb = Math.round(fs.statSync(outPath).size / 1024);
console.log(JSON.stringify({ ok: true, outPath, sizeKB: kb, models: models.map(m => ({ id: m.id, tris: m.tris, metrics: m.metrics })) }));
