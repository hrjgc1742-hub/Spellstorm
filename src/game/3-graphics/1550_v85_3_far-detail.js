/* ===== 1550_v85_3_far-detail.js · 3 Graphics & Effects ===== */ 'use strict';
/* ===== Far away, hybrid billboard tree impostors (2-tri vertical + 2-tri overhead canopy = 4 tris/tree) ===== */
const LOD86 = { on: true, veg: null, rocks: null, at: null, d: 0, full: 0, far: 0, saved: 0, stand: 0 };
const IMP86 = {
  prog: null, qbuf: null, ibuf: null, vao: null,
  data: new Float32Array(12), vis: new Float32Array(12),
  count: 0, visCount: 0, byChunk: [], dirty: true, sig: -1
};
const VS_IMP86 = `attribute vec2 aUV;attribute float aCard;attribute vec4 iPos;attribute vec4 iDim;attribute vec4 iCol;
uniform mat4 uVP;uniform vec3 uCam;uniform vec2 uFog;
varying vec2 vUV;varying float vCard;varying vec4 vDim;varying vec4 vCol;varying float vFog;varying float vElev;varying float vSide;
void main(){
  float h=iDim.x,w=iPos.w,tr=iCol.w;
  vec3 c=iPos.xyz;
  vec3 toC=uCam-vec3(c.x,c.y+h*0.5,c.z);
  float dl=length(toC);
  vec3 vd=dl>0.001?toC/dl:vec3(0.0,0.0,1.0);
  vElev=abs(vd.y);
  vec2 hd=vec2(vd.x,vd.z);
  float hl=length(hd);
  hd=hl>0.001?hd/hl:vec2(0.0,1.0);
  vec3 rt=vec3(-hd.y,0.0,hd.x);
  vec3 wp;
  if(aCard<0.5){
    wp=vec3(c.x,c.y+aUV.y*h,c.z)+rt*(aUV.x*w);
    vSide=aUV.x;
  }else{
    float cy=c.y+h*mix(tr,1.0,0.58);
    wp=vec3(c.x+aUV.x*w*0.96,cy,c.z+aUV.y*w*0.96);
    vSide=aUV.x;
  }
  vUV=aUV;vCard=aCard;vDim=iDim;vCol=iCol;
  float hk=clamp((uCam.y-45.0)/160.0,0.0,1.0);
  float df99=smoothstep(uFog.x*(1.0+hk*1.4),uFog.y*(1.0+hk*1.4),dl);
  float hf99=exp(-max(0.0,wp.y+0.5)*0.085)*smoothstep(26.0,210.0,dl)*0.36*(1.0-hk*0.65);
  vFog=clamp(max(df99,hf99+df99*hf99*0.25),0.0,1.0);
  gl_Position=uVP*vec4(wp,1.0);
}`;
const FS_IMP86 = FSP + `uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uSky;uniform vec3 uGnd;uniform vec3 uFogCol;
varying vec2 vUV;varying float vCard;varying vec4 vDim;varying vec4 vCol;varying float vFog;varying float vElev;varying float vSide;
float hh86(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn86(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hh86(i),hh86(i+vec2(1.0,0.0)),f.x),mix(hh86(i+vec2(0.0,1.0)),hh86(i+vec2(1.0,1.0)),f.x),f.y);}
void main(){
  float kind=vDim.y,sd=vDim.z,em=vDim.w,tr=vCol.w;
  vec3 col=vCol.rgb;
  bool isTrunk=false;
  float ao=1.0;
  float litBias=0.65;
  if(vCard>0.5){
    if(vElev<0.28||kind>2.5)discard;
    float d=length(vUV);
    float n=vn86(vUV*3.4+sd*17.0);
    float lim=kind>0.5&&kind<1.5?0.78+0.18*sin(atan(vUV.y,vUV.x)*7.0+sd*6.0):0.84+0.16*n;
    if(d>lim)discard;
    float fade=smoothstep(0.28,0.56,vElev);
    if(fade<0.95&&hh86(floor(gl_FragCoord.xy))>fade)discard;
    ao=0.72+0.35*(1.0-d)+0.18*n;
    litBias=0.88;
  }else{
    if(vElev>0.92)discard;
    if(vElev>0.68&&hh86(floor(gl_FragCoord.xy))>smoothstep(0.92,0.68,vElev))discard;
    float x=vUV.x,y=vUV.y;
    float ax=abs(x);
    float n=vn86(vec2(x*3.6+sd*11.0,y*5.2-sd*7.0));
    if(kind>2.5){
      float hw=mix(0.22,0.03,y);
      float branch=step(0.45,y)*step(y,0.72)*exp(-abs(y-(0.48+ax*0.42))*28.0)*(1.0-smoothstep(0.32,0.58,ax));
      if(ax>hw&&branch<0.5)discard;
      isTrunk=true;
      ao=0.65+0.3*y;
    }else if(kind>0.5&&kind<1.5){
      float tk=y<tr+0.12?0.12*(1.0-y*0.4):0.0;
      float yn=clamp((y-tr)/max(0.05,1.0-tr),0.0,1.0);
      float tier=fract(yn*3.2);
      float cone=(1.0-yn)*(0.86+0.24*(1.0-tier));
      cone*=0.88+0.22*n;
      bool inCrown=y>=tr&&ax<=cone;
      if(inCrown){ao=0.58+0.42*yn*(0.65+0.35*tier)+0.12*(n-0.5);litBias=0.45+0.5*yn;}
      else if(ax<=tk&&y<tr+0.15){isTrunk=true;ao=0.6+0.25*y;}
      else discard;
    }else{
      float yn=(y-tr)/max(0.08,1.0-tr);
      vec2 cp=vec2(x*1.05,(yn-0.52)*1.9);
      float ang=atan(cp.y,cp.x);
      float lobe=0.9+0.15*sin(ang*5.0+sd*19.0)+0.12*(n-0.5);
      bool inCrown=y>=tr-0.06&&length(cp)<lobe;
      float tk=mix(0.14,0.07,clamp(y/max(0.1,tr+0.25),0.0,1.0));
      if(inCrown){
        ao=0.55+0.48*clamp(yn,0.0,1.0)+0.14*(n-0.5);
        litBias=0.38+0.62*clamp(yn,0.0,1.0);
        if(kind>1.5&&n>0.68)col=mix(col,vec3(1.0,0.9,0.96),0.32);
      }else if(ax<=tk&&y<tr+0.26){isTrunk=true;ao=0.62+0.22*y;}
      else discard;
    }
  }
  vec3 base=isTrunk?mix(vec3(0.24,0.16,0.11),col,0.35):col;
  float sdLit=clamp(0.55+0.45*(vSide*(uSun.x-uSun.z)*0.7)+0.35*litBias*uSun.y,0.0,1.0);
  vec3 amb=mix(uGnd,uSky,0.35+0.65*litBias);
  vec3 c=base*(amb+uSunCol*sdLit*0.95)*ao+base*em*0.8;
  c=mix(c,uFogCol,vFog);
  gl_FragColor=vec4(c,1.0);
}`;
function impReady86() { return typeof GL2 !== 'undefined' && GL2 && typeof gl !== 'undefined' && gl && typeof gl.drawArraysInstanced === 'function' && typeof gl.createVertexArray === 'function'; }
function initImp86() {
  if (IMP86.prog || !impReady86()) return IMP86.prog;
  IMP86.prog = mkProg(VS_IMP86, FS_IMP86, ['aUV', 'aCard', 'iPos', 'iDim', 'iCol']);
  /* 4 tris per tree: vertical card (aCard=0) + overhead canopy card (aCard=1) */
  const q = new Float32Array([
    -1, 0, 0,  1, 0, 0,  1, 1, 0,  -1, 0, 0,  1, 1, 0,  -1, 1, 0,
    -1, -1, 1,  1, -1, 1,  1, 1, 1,  -1, -1, 1,  1, 1, 1,  -1, 1, 1
  ]);
  IMP86.qbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, IMP86.qbuf); gl.bufferData(gl.ARRAY_BUFFER, q, gl.STATIC_DRAW);
  IMP86.ibuf = gl.createBuffer();
  IMP86.vao = gl.createVertexArray(); gl.bindVertexArray(IMP86.vao); vaoOn15 = IMP86.vao;
  _bb15(gl.ARRAY_BUFFER, IMP86.qbuf);
  _eva15(0); _vap15(0, 2, gl.FLOAT, false, 12, 0); gl.vertexAttribDivisor(0, 0);
  _eva15(1); _vap15(1, 1, gl.FLOAT, false, 12, 8); gl.vertexAttribDivisor(1, 0);
  _bb15(gl.ARRAY_BUFFER, IMP86.ibuf);
  _eva15(2); _vap15(2, 4, gl.FLOAT, false, 48, 0); gl.vertexAttribDivisor(2, 1);
  _eva15(3); _vap15(3, 4, gl.FLOAT, false, 48, 16); gl.vertexAttribDivisor(3, 1);
  _eva15(4); _vap15(4, 4, gl.FLOAT, false, 48, 32); gl.vertexAttribDivisor(4, 1);
  noVao15();
  return IMP86.prog;
}
/* the vegetation's start in each chunk (placeVegetation, after the farms: the lamps and farms stay whole far away) */
function lodMark86() { LOD86.veg = BLD ? BLD.map(b => b.n) : null; LOD86.rocks = []; }
/* a big boulder placed with the vegetation gets a stand-in (propRock, propSnowRock: s from 2.4 m) */
function lodRock86(x, y, z, s, col) { if (LOD86.rocks && s >= 2.4 && !treeRegen15) LOD86.rocks.push([x, y, z, s, col]); }

/* ---------- the tree descriptors: extracted once from each tree's triangles ---------- */
function kind86(T) { return T.fn === propPineBase ? 'pine' : T.fn === propTreeBase ? 'tree' : T.fn === propCherryBase ? 'cherry' : 'dead'; }
function kindCode86(k) { return k === 'pine' ? 1 : k === 'cherry' ? 2 : k === 'dead' ? 3 : 0; }
function leaves86(f, n) {
  const L = { a: 0, c: [0, 0, 0], e: 0, au: 0, cu: [0, 0, 0], x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9, z0: 1e9, z1: -1e9 }, W = { a: 0, c: [0, 0, 0], x: 0, z: 0, y0: 1e9, y1: -1e9, r: 0 };
  for (let k = 0; k + 33 <= n; k += 33) {
    const ux = f[k + 11] - f[k], uy = f[k + 12] - f[k + 1], uz = f[k + 13] - f[k + 2], vx = f[k + 22] - f[k], vy = f[k + 23] - f[k + 1], vz = f[k + 24] - f[k + 2];
    const ny = uz * vx - ux * vz, A = 0.5 * Math.hypot(uy * vz - uz * vy, ny, ux * vy - uy * vx); if (!(A > 1e-6)) continue;
    const leaf = f[k + 10] > 0.01 || f[k + 21] > 0.01 || f[k + 32] > 0.01, P = leaf ? L : W;
    P.a += A; for (let i = 0; i < 3; i++) P.c[i] += (f[k + 6 + i] + f[k + 17 + i] + f[k + 28 + i]) / 3 * A;
    if (leaf) { L.e += (f[k + 9] + f[k + 20] + f[k + 31]) / 3 * A; const up = Math.max(0, ny / (2 * A)) * A; if (up > 0) { L.au += up; for (let i = 0; i < 3; i++) L.cu[i] += (f[k + 6 + i] + f[k + 17 + i] + f[k + 28 + i]) / 3 * up; } }
    for (let v = k; v < k + 33; v += 11) {
      if (leaf) { L.x0 = Math.min(L.x0, f[v]); L.x1 = Math.max(L.x1, f[v]); L.y0 = Math.min(L.y0, f[v + 1]); L.y1 = Math.max(L.y1, f[v + 1]); L.z0 = Math.min(L.z0, f[v + 2]); L.z1 = Math.max(L.z1, f[v + 2]); }
      else { W.x += f[v] * A / 3; W.z += f[v + 2] * A / 3; W.y0 = Math.min(W.y0, f[v + 1]); W.y1 = Math.max(W.y1, f[v + 1]); }
    }
  }
  if (L.a > 0) { L.c = L.au > 0 ? L.cu.map(v => v / L.au) : L.c.map(v => v / L.a); L.e /= L.a; }
  if (W.a > 0) { W.c = W.c.map(v => v / W.a); W.x /= W.a; W.z /= W.a; W.r = Math.min(0.5, W.a / (TAU * Math.max(0.5, W.y1 - W.y0))); }
  return { L, W };
}
function writeImp86(out, off, T, f, n) {
  const k = kind86(T), { L, W } = leaves86(f, n);
  let cx = T.x, y0 = T.y, cz = T.z, h = 4, hw = 1.4, kc = kindCode86(k), tr = 0.25, em = 0, cr = 0.2, cg = 0.35, cb = 0.18;
  if (L.a > 0.05 && k !== 'dead') {
    cx = (L.x0 + L.x1) * 0.5; cz = (L.z0 + L.z1) * 0.5;
    hw = Math.max(0.8, Math.max(L.x1 - L.x0, L.z1 - L.z0) * 0.52);
    y0 = W.a > 0 ? Math.min(W.y0, L.y0) : L.y0;
    h = Math.max(1.2, L.y1 - y0);
    tr = clamp((L.y0 - y0) / h, 0.08, 0.65);
    cr = L.c[0]; cg = L.c[1]; cb = L.c[2]; em = L.e;
  } else if (W.a > 0 || L.a > 0) {
    const P = W.a > 0 ? W : { x: (L.x0 + L.x1) * 0.5, z: (L.z0 + L.z1) * 0.5, y0: L.y0, y1: L.y1, r: 0.35, c: L.c };
    cx = P.x; cz = P.z; y0 = P.y0; h = Math.max(1.0, P.y1 - P.y0); hw = Math.max(0.7, P.r * 2.2);
    kc = 3; tr = 1.0; cr = P.c[0]; cg = P.c[1]; cb = P.c[2]; em = 0;
  } else {
    h = 0.01; hw = 0.01;
  }
  const sd = ((T.seed || 1) % 997) * 0.001;
  out[off] = cx; out[off + 1] = y0; out[off + 2] = cz; out[off + 3] = hw;
  out[off + 4] = h; out[off + 5] = kc; out[off + 6] = sd; out[off + 7] = em;
  out[off + 8] = cr; out[off + 9] = cg; out[off + 10] = cb; out[off + 11] = tr;
  T.f86 = Object.assign(T.f86 || {}, { look: [kc === 1 ? 'cone' : kc === 3 ? 'spike' : 'crown', L.a > 0.05 ? L.c.map(v => +v.toFixed(3)) : null, +em.toFixed(3)] });
}
/* each chunk's rock stand-ins into SB; all trees into compact IMP86 billboard instances */
function standIns86() {
  const V = LOD86.veg; LOD86.at = null;
  IMP86.count = 0; IMP86.byChunk = BLD ? BLD.map(() => []) : []; IMP86.dirty = true; IMP86.sig = -1;
  if (!V || !BLD) return null;
  const B = BLD.map(() => new MB()); LOD86.at = new Map();
  let cap = Math.max(128, TREES15.length);
  if (IMP86.data.length < cap * 12) IMP86.data = new Float32Array(cap * 12);
  if (IMP86.vis.length < cap * 12) IMP86.vis = new Float32Array(cap * 12);
  for (const T of TREES15) {
    const src = BLD[T.ci], b = B[T.ci]; if (!src || !b || T.start < V[T.ci]) continue;
    const idx = IMP86.count++;
    if (idx * 12 + 12 > IMP86.data.length) {
      const next = new Float32Array(IMP86.data.length * 2); next.set(IMP86.data); IMP86.data = next;
      IMP86.vis = new Float32Array(next.length);
    }
    writeImp86(IMP86.data, idx * 12, T, src.f.subarray(T.start, T.start + T.count), T.count);
    T.f86.imp = idx;
    IMP86.byChunk[T.ci].push(idx);
    LOD86.at.set(T.ci * 4294967296 + T.start, T);
  }
  for (const [x, y, z, s, col] of LOD86.rocks || []) { const b = B[chunkIdx(x, z)]; if (b) b.push().t(x, y + s * 0.2, z).ico(s * 0.96, col || PAL.rock, { jit: 0.18, sy: 0.68 }).pop(); }
  return B;
}
/* a chunk's mesh: its rock stand-ins (first), then the chunk itself (mesh.first: where the chunk itself begins) */
function chunkMesh86(k, SB) {
  const b = BLD[k], s = SB && SB[k];
  if (!s || !s.n) return b.build();
  const f = new Float32Array(s.n + b.n); f.set(s.f.subarray(0, s.n)); f.set(b.f.subarray(0, b.n), s.n);
  const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
  return { buf, count: b.n / 11, first: s.n / 11 };
}
/* after the chunks are made: where each one's trees begin (in its own vertices), its height, near to start with */
function farChunks86() {
  const V = LOD86.veg;
  WORLD.chunks.forEach((c, k) => { c.veg = V ? V[k] / 11 : (c.mesh ? c.mesh.count : 0); c.h = terrainH(c.x, c.z); c.lod86 = false; });
  LOD86.veg = null; LOD86.rocks = null;
}
/* a tree rewritten (upload15: burning, burnt, withered, whole again): update its billboard instance slot */
function lodTree86(ci, start, arr) {
  const T = LOD86.at && LOD86.at.get(ci * 4294967296 + start);
  if (!T || !T.f86 || T.f86.imp === undefined) return;
  writeImp86(IMP86.data, T.f86.imp * 12, T, arr, arr.length);
  IMP86.dirty = true; LOD86.re = (LOD86.re || 0) + 1;
}

/* ---------- drawing (renderBase's chunks + 1 instanced billboard pass for all far trees) ---------- */
function lodD86() { return clamp(0.5 * VISUAL_PROFILE.fog, 150, 240); }
function drawChunks86(inView) {
  const d = LOD86.d = lodD86(); LOD86.full = LOD86.far = LOD86.saved = LOD86.stand = 0;
  let sig = 2166136261 | 0, visChunks = 0;
  for (let i = 0; i < WORLD.chunks.length; i++) {
    const c = WORLD.chunks[i];
    if (!c || !c.mesh || !inView(c.x, c.z, c.r)) { if (c) c.vis86 = false; continue; }
    c.vis86 = true;
    if (!LOD86.on || c.veg === undefined || c.veg >= c.mesh.count) { c.lod86 = false; drawMesh(c.mesh); LOD86.full++; continue; }
    const dh = hyp(c.x - cam.x, c.z - cam.z) - c.r, dv = cam.y - c.h, lim = c.lod86 ? d - 15 : d;
    c.lod86 = dh > 0 && dh * dh + dv * dv > lim * lim;
    if (!c.lod86) { drawMesh(c.mesh); LOD86.full++; continue; }
    const S = c.mesh.first || 0; drawMesh(c.mesh, S + c.veg, 0);   /* rocks + terrain/lamps/farms; far trees drawn as billboards below */
    sig = Math.imul(sig ^ (i + 1), 16777619) | 0; visChunks++;
    LOD86.far++; LOD86.saved += (c.mesh.count - c.veg) / 3;
  }
  if (visChunks === 0) sig = 0;
  if (sig !== IMP86.sig) { IMP86.sig = sig; IMP86.dirty = true; }
}
function drawTreeImp86(near, far, fog) {
  if (!LOD86.on || !IMP86.count || !impReady86()) return;
  if (!IMP86.prog && !initImp86()) return;
  if (IMP86.dirty) {
    let m = 0; const src = IMP86.data, dst = IMP86.vis;
    for (let ci = 0; ci < WORLD.chunks.length; ci++) {
      const c = WORLD.chunks[ci]; if (!c || !c.vis86 || !c.lod86) continue;
      const list = IMP86.byChunk[ci]; if (!list || !list.length) continue;
      for (let j = 0; j < list.length; j++) {
        const o = list[j] * 12;
        if (src[o + 4] < 0.1) continue;
        for (let t = 0; t < 12; t++) dst[m++] = src[o + t];
      }
    }
    IMP86.visCount = m / 12;
    if (IMP86.visCount) {
      _bb15(gl.ARRAY_BUFFER, IMP86.ibuf);
      gl.bufferData(gl.ARRAY_BUFFER, dst.subarray(0, m), gl.DYNAMIC_DRAW);
    }
    IMP86.dirty = false;
  }
  if (!IMP86.visCount) return;
  LOD86.stand += IMP86.visCount * 4;
  gl.disable(gl.CULL_FACE);
  const u = useProg(IMP86.prog);
  gl.uniformMatrix4fv(u.uVP, false, VPM);
  gl.uniform3f(u.uCam, cam.x, cam.y, cam.z);
  gl.uniform2f(u.uFog, near, far);
  gl.uniform3fv(u.uSun, TOD.sun);
  gl.uniform3fv(u.uSunCol, TOD.sc);
  gl.uniform3fv(u.uSky, TOD.sk);
  gl.uniform3fv(u.uGnd, TOD.gn);
  gl.uniform3fv(u.uFogCol, fog);
  gl.bindVertexArray(IMP86.vao); vaoOn15 = IMP86.vao;
  gl.drawArraysInstanced(gl.TRIANGLES, 0, 12, IMP86.visCount);
  noVao15();
}
//# sourceURL=game/3-graphics/1550_v85_3_far-detail.js
