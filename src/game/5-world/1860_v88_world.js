/* ===== 1860_v88_world.js · 5 World ===== */ 'use strict';
/* ===== The world at war: the Rift, craters, ruins and the last strongholds ===== */
const W88 = { drain: 0.04, crater: { n: 8, r: [14, 26], depth: 0.36, rim: 0.13, pad: 45, townPad: 95 }, field: { n: 4, r: [62, 95] } };
const RIFT88 = { towers: 7, ringR: 20, spireH: 46, portalY: 200, portalR: 66, corrupt: 175, deep: 70 };
const BASALT88 = [0.15, 0.14, 0.17], BASALT88B = [0.22, 0.2, 0.24], OBSID88 = [0.07, 0.05, 0.09], VIOLET88 = [0.66, 0.3, 1.0], IRON88 = [0.2, 0.19, 0.21];
const SCORCH88 = [0.12, 0.095, 0.08], ASH88 = [0.3, 0.28, 0.27], MUD88 = [0.34, 0.27, 0.19], CORR88 = [0.16, 0.13, 0.18];
const STONE88 = [0.43, 0.47, 0.52], SOOT88 = [0.11, 0.12, 0.15], CHAR88 = [0.14, 0.11, 0.1], WOOD88 = [0.3, 0.23, 0.17], BONE88 = [0.8, 0.78, 0.72], MARBLE88 = [0.56, 0.6, 0.66];
const SMOKE88 = [];
function rng88(k) { return mulberry32(((((WORLD.seed | 0) * 7919) ^ (k * 104729 + 88)) >>> 0) || 88); }
function rift88() { return WORLD.rift88 || null; }

/* ---------- where the war hit: craters and battlefields (placed once the island's places and biomes are: placeBiomes82's end) ---------- */
const NAMES88 = { 'Crystal Spire': 'The Rift', 'Blossom Shrine': 'Fallen Temple', Kingsmarket: "King's Muster", 'Grand Bazaar': 'Grand Redoubt', 'Harvest Market': 'Harvest Depot' };
function warZones88() {
  const R = rng88(1), H = WORLD.HALF * 0.86, C = WORLD.craters88 = [], F = WORLD.fields88 = [];
  WORLD.rift88 = WORLD.pois.find(p => p.kind === 'spire') || null;
  for (const p of WORLD.pois) if (NAMES88[p.name]) p.name = NAMES88[p.name];   /* (after the biomes: they look some places up by name) */
  const dry = (x, z, r) => { if (heightBase(x, z) < 2.4) return false; for (let k = 0; k < 8; k++) { const a = k / 8 * TAU; if (heightBase(x + Math.cos(a) * r, z + Math.sin(a) * r) < 1.6) return false; } return true; };
  const rough = (x, z, r) => { let lo = 1e9, hi = -1e9; for (let k = 0; k < 9; k++) { const a = k / 8 * TAU, d = k === 8 ? 0 : r, h = heightBase(x + Math.cos(a) * d, z + Math.sin(a) * d); lo = Math.min(lo, h); hi = Math.max(hi, h); } return hi - lo; };
  const big = p => p.kind === 'town' || p.kind === 'castle';
  const clearOf = (x, z, r, pad) => WORLD.pois.every(p => p.kind === 'sky' || hyp(p.x - x, p.z - z) > p.r + r + (big(p) ? W88.crater.townPad : pad)) && WORLD.sites.every(s => hyp(s.x - x, s.z - z) > s.r + r + 25);
  for (let t = 0; t < 1200 && C.length < W88.crater.n; t++) {
    const x = (R() * 2 - 1) * H, z = (R() * 2 - 1) * H, r = W88.crater.r[0] + R() * (W88.crater.r[1] - W88.crater.r[0]), a = R() * TAU, sh = R(), bn = R();
    if (!dry(x, z, r * 1.8) || rough(x, z, r * 1.6) > r * 0.8 || !clearOf(x, z, r * 1.9, W88.crater.pad)) continue;
    if (C.some(c => hyp(c.x - x, c.z - z) < (c.r + r) * 1.9 + 40)) continue;
    C.push({ x, z, r, d: W88.crater.depth * r, rim: W88.crater.rim * r, a, shard: sh < 0.65, bones: bn < 0.4 });
  }
  for (let t = 0; t < 800 && F.length < W88.field.n; t++) {
    const x = (R() * 2 - 1) * H, z = (R() * 2 - 1) * H, r = W88.field.r[0] + R() * (W88.field.r[1] - W88.field.r[0]), a = R() * TAU;
    if (!dry(x, z, r * 0.7)) continue;
    if (!WORLD.pois.every(p => p.kind === 'sky' || hyp(p.x - x, p.z - z) > p.r + r * 0.6 + (big(p) ? 45 : 12))) continue;
    if (F.some(f => hyp(f.x - x, f.z - z) < f.r + r + 60) || C.some(c => hyp(c.x - x, c.z - z) < c.r * 2 + r * 0.3)) continue;
    F.push({ x, z, r, a });
  }
}
/* what the war left at a place */
function warAt88(x, z) {
  for (const c of WORLD.craters88 || []) if (hyp(x - c.x, z - c.z) < c.r * 1.45) return 3;
  const P = rift88(); if (P && hyp(x - P.x, z - P.z) < RIFT88.corrupt) return 2;
  for (const f of WORLD.fields88 || []) if (hyp(x - f.x, z - f.z) < f.r) return 1;
  return 0;
}

/* the craters in the ground (heightCore): a bowl, a raised rim, its ejecta fading out (never below the sea: a bowl stops at 0.9 m) */
function craters88(h, x, z) {
  const C = WORLD.craters88; if (!C || !C.length) return h;
  for (let i = 0; i < C.length; i++) {
    const c = C[i], dx = x - c.x, dz = z - c.z, d2 = dx * dx + dz * dz, RR = c.r * 1.9; if (d2 > RR * RR) continue;
    const u = Math.sqrt(d2) / c.r;
    if (u < 1) h = Math.max(h - c.d * (1 - u * u), Math.min(h, 0.9));
    h += c.rim * Math.exp(-(u - 1) * (u - 1) / 0.05) * (u < 1 ? 1 : 1 - smoothstep(1, 1.9, u));
  }
  return h;
}
/* the ground's colour (groundColor, above -0.6 m): scorched craters, churned battlefields, and round the Rift ash washed with violet */
function warGround88(c, x, z) {
  { const L = (c[0] + c[1] + c[2]) / 3, k = W88.drain; c = [c[0] + (L - c[0]) * k, c[1] + (L - c[1]) * k, c[2] + (L - c[2]) * k]; }   /* (the land a little drained of colour by the war: W88.drain) */
  const C = WORLD.craters88;
  if (C) for (let i = 0; i < C.length; i++) {
    const q = C[i], d = hyp(x - q.x, z - q.z) / q.r; if (d > 2.4) continue;
    const ray = 0.5 + 0.5 * Math.sin(Math.atan2(z - q.z, x - q.x) * 9 + q.a * 5);   /* (ejecta streaks) */
    const k = d < 1 ? 0.92 : d < 1.15 ? 0.75 : 0.6 * (1 - smoothstep(1.15, 2.4, d)) * (0.45 + 0.55 * ray);
    c = mixc(c, d < 0.7 ? SCORCH88 : mixc(SCORCH88, ASH88, smoothstep(0.7, 1.3, d)), k);
  }
  const F = WORLD.fields88;
  if (F) for (let i = 0; i < F.length; i++) {
    const f = F[i], d = hyp(x - f.x, z - f.z) / f.r; if (d > 1.15) continue;
    const n = NZ.g(x * 0.06 + 3 * i, z * 0.06 - 2 * i) * 0.5 + 0.5, k = (1 - smoothstep(0.55, 1.15, d)) * smoothstep(0.25, 0.65, n);
    c = mixc(c, n > 0.78 ? SCORCH88 : MUD88, k * 0.8);
  }
  const P = WORLD.rift88;
  if (P) { const d = hyp(x - P.x, z - P.z); if (d < RIFT88.corrupt) {
    const k = 1 - smoothstep(RIFT88.deep, RIFT88.corrupt, d) * (0.6 + 0.4 * (NZ.g(x * 0.03, z * 0.03) * 0.5 + 0.5)), w = NZ.g(x * 0.012 + 7, z * 0.012 - 4) * 0.5 + 0.5;
    c = mixc(c, mixc(CORR88, [0.21, 0.13, 0.26], w * 0.8), Math.min(0.92, k));   /* (a broad violet wash, no thin veins: on a 7 m grid a thin vein lights whole triangles) */
  } }
  return c;
}

/* ---------- THE RIFT: the citadel (buildPOICore's spire, the Crystal Spire is gone) ---------- */
function buildRift88(p) {
  const R = rng88(2), y = p.h || 0, cx = p.x, cz = p.z, b = bAt(cx, cz);
  /* the dais: two steps of basalt, an octagon */
  b.push().t(cx, y - 0.6, cz).cyl(8, 9.6, 9.6, 0.9, BASALT88, { cap1: true, vary: 0.05, rot: 0.2 }).pop(); addCol({ t: 0, x: cx, z: cz, r: 9.4, top: y + 0.3 });
  b.push().t(cx, y - 0.3, cz).cyl(8, 6.6, 6.6, 0.9, BASALT88B, { cap1: true, vary: 0.05, rot: 0.2 }).pop(); addCol({ t: 0, x: cx, z: cz, r: 6.4, top: y + 0.6 });
  /* the spire: black obsidian, violet veins winding up it */
  b.push().t(cx, y - 1, cz).crystal(7, 4.4, RIFT88.spireH, OBSID88, { e: 0.04, hb: 2.2 }).pop();
  addCol({ t: 0, x: cx, z: cz, r: 4.4, top: y + 30, walk: false });
  for (let k = 0; k < 5; k++) {
    const a0 = k / 5 * TAU + R() * 0.4, P = [];
    for (let i = 0; i <= 7; i++) { const t = i / 7, a = a0 + t * (0.9 + 0.3 * k % 2), r = 4.55 * (1 - t * 0.93) + 0.2, yy = y + 0.4 + t * (RIFT88.spireH - 8); P.push([cx + Math.cos(a) * r, yy, cz + Math.sin(a) * r, 0.34 * (1 - t) + 0.07]); }
    b.tube(P, VIOLET88, { seg: 5, e: 0.95 });
  }
  /* the ring of shattered towers, walls between them (three of seven gaps are breaches) */
  const NT = RIFT88.towers, TW = [];
  for (let i = 0; i < NT; i++) {
    const a = i / NT * TAU + (R() - 0.5) * 0.18, x = cx + Math.cos(a) * RIFT88.ringR, z = cz + Math.sin(a) * RIFT88.ringR, gy = terrainH(x, z) - 0.4, H = 9 + R() * 15;
    const R0 = 2.7 + R() * 0.7; basalt88(x, gy, z, R0, H, R); TW.push({ a, x, z, gy, H });
    const fa = Math.round((a - Math.PI / 6) / (Math.PI / 3)) * (Math.PI / 3) + Math.PI / 6, fr = R0 * 0.62 * 0.866 + 0.02;   /* (two violet slits on its outer face, lit from within: snapped to a face of the hexagon) */
    for (let k = 0; k < 2; k++) { const hy = gy + H * (0.6 + 0.14 * k); if (hy + 1.6 > gy + H - 0.4) continue; b.push().t(x + Math.cos(fa) * fr, hy, z + Math.sin(fa) * fr).ry(Math.PI / 2 - fa).box(0.3, 1.6, 0.14, VIOLET88, { e: 1 }).pop(); }
  }
  for (let i = 0; i < NT; i++) {
    if (i === 1 || i === 3 || i === 5) continue;   /* (breaches: the citadel is open from three sides) */
    const A = TW[i], B = TW[(i + 1) % NT], L = hyp(B.x - A.x, B.z - A.z), ux = (B.x - A.x) / L, uz = (B.z - A.z) / L, n = Math.max(2, Math.floor((L - 6.6) / 1.7)), st = (L - 6.6) / n, ang = Math.atan2(ux, uz), gapAt = R() < 0.5 ? Math.floor(n / 2) : -1;
    for (let k = 0; k < n; k++) {
      if (k === gapAt || k === gapAt + 1) continue;
      const t = 3.3 + st * (k + 0.5), x = A.x + ux * t, z = A.z + uz * t, gy = terrainH(x, z) - 0.3, mid = 1 - Math.abs(k / (n - 1) - 0.5) * 2, h = 2.2 + R() * 3.6 + mid * 1.5;
      lbox({ x, y: gy, z, a: ang }, -0.75, 0.75, -0.4, h, -st / 2 - 0.02, st / 2 + 0.02, mixc(BASALT88, BASALT88B, R()), { vary: 0.06 });
    }
  }
  /* rubble of basalt round it all */
  for (let k = 0; k < 26; k++) { const a = R() * TAU, d = 8 + R() * 22, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d, s = 0.5 + R() * 1.1, gy = terrainH(x, z); bAt(x, z).push().t(x, gy + s * 0.25, z).ry(R() * TAU).box(s * 1.3, s, s, mixc(BASALT88, BASALT88B, R()), { vary: 0.08 }).pop(); if (s > 0.95) addCol({ t: 0, x, z, r: s * 0.6, top: gy + s * 1.1 }); }
  /* shards of the other world bursting from the ground */
  for (let k = 0; k < 11; k++) {
    const a = R() * TAU, d = 11 + R() * 18, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; if (blockedNear(x, z, 1.6)) continue;
    const gy = terrainH(x, z), h = 3 + R() * 7, r = 0.5 + R() * 0.8, sb = bAt(x, z);
    sb.push().t(x, gy - 0.1, z).ico(r * 1.45, BASALT88B, { jit: 0.25, sy: 0.38 }).pop();
    sb.push().t(x, gy - 0.25, z).ry(-a).rz(-(0.15 + R() * 0.35));
    if (R() < 0.72) crystalShard99(sb, r, h, [0.22, 0.08, 0.38], VIOLET88, [0.92, 0.78, 1.0], 0.35, 0.92, 6);
    else crystalShard99(sb, r, h, [0.14, 0.06, 0.22], [0.34, 0.12, 0.5], [0.68, 0.38, 0.86], 0.2, 0.65, 6);
    sb.pop();
    if (h > 5) addCol({ t: 0, x, z, r: r + 0.3, top: gy + h * 0.6, walk: false });
  }
  /* jagged basalt spire buttresses erupting from the scarred ground around the citadel (replaces floating sky rocks) */
  for (let k = 0; k < 7; k++) {
    const a = k / 7 * TAU + (R() - 0.5) * 0.35, d = 11 + R() * 11, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
    if (blockedNear(x, z, 1.5)) continue;
    const gy = terrainH(x, z), s = 1.1 + R() * 0.9, bb = bAt(x, z);
    bb.push().t(x, gy - 0.25, z).ico(s * 1.15, BASALT88, { jit: 0.24, sy: 0.42 }).pop();
    bb.push().t(x, gy - 0.2, z).ry(-a).rz(-(0.28 + R() * 0.32)).cyl(6, s * 0.72, s * 0.16, 2.4 + R() * 2.8, BASALT88B, { vary: 0.1, cap1: true }).pop();
    const sa = a + (R() - 0.5) * 0.8;
    bb.push().t(x + Math.cos(sa) * s * 0.55, gy - 0.12, z + Math.sin(sa) * s * 0.55).ry(-sa).rz(-(0.35 + R() * 0.35));
    crystalShard99(bb, s * 0.28, s * 1.8, [0.22, 0.08, 0.38], VIOLET88, [0.92, 0.8, 1.0], 0.3, 0.9, 6);
    bb.pop();
  }
  decal(DEC_B, cx, cz, 30, 0.05, 0.02, 0.07, 0.55, 3, 4);
  const ua = R() * TAU; addUpdraft(cx + Math.cos(ua) * 13.5, cz + Math.sin(ua) * 13.5);
  p.rift88 = { y };
}
/* a stump of basalt columns */
function basalt88(x, y, z, R0, H, R) {
  const b = bAt(x, z), n = 7;
  b.push().t(x, y, z).cyl(6, R0 * 0.62, R0 * 0.6, H, BASALT88, { vary: 0.05, cap1: true }).pop();
  for (let i = 0; i < n - 1; i++) { const a = i / (n - 1) * TAU + 0.3, r = R0 * 0.62, h = H * (0.45 + R() * 0.55); b.push().t(x + Math.cos(a) * r, y, z + Math.sin(a) * r).cyl(6, R0 * 0.38, R0 * 0.36, h, mixc(BASALT88, BASALT88B, R() * 0.6), { vary: 0.05, cap1: true }).pop(); }
  addCol({ t: 0, x, z, r: R0, top: y + H * 0.8, walk: false });
}

/* ---------- the Rift's vortex (Phase 6: the Dark Mage and the column from the spire to him are gone) ---------- */
const VORT97 = { B: 2.6, V: 0.09, arm: 0.05, out: 1.9, inn: 0.05, H: 1.2, P: 1.8, lip: 0.07, sway: 0.25, NA: 64, NS: 40, motes: 380, col: [0.62, 0.26, 1.0] };
const RIFT97 = { flare: 0, last: 0, q: [], prog: null, mprog: null, buf: null, mbuf: null, fxBufA: null, fxBufB: null, spA: null, spB: null, n: 0 };
function prof97(r) {   /* the funnel's height over its mouth at r (both in R; the same in the shaders: PROF97) */
  const V = VORT97, h = r >= 1 ? 0.12 * Math.pow(r - 1, 1.3) : V.H * Math.pow(Math.min(1, (1 - r) / (1 - V.inn)), V.P);
  return h - V.lip * Math.exp(-(r - 1) * (r - 1) * 39);
}
const PROF97 = `float prof(float r){float h=r>=1.0?0.12*pow(max(r-1.0,1e-6),1.3):${VORT97.H.toFixed(3)}*pow(clamp((1.0-r)/${(1 - VORT97.inn).toFixed(3)},1e-6,1.0),${VORT97.P.toFixed(3)});return h-${VORT97.lip.toFixed(3)}*exp(-(r-1.0)*(r-1.0)*39.0);}`;
function vortex97(x, y, z, R, col, k) {
  k = k === undefined ? 1 : clamp(k, 0, 1); if (!(R > 0.5) || k < 0.01 || RIFT97.q.length >= 8) return;
  RIFT97.q.push({ x, y, z, R, col: col || VORT97.col, k, fl: 0 });
}
function init97() {
  const V = VORT97, B = V.B.toFixed(3), D = 'gl_Position=uVP*vec4(p,1.0);gl_Position.z=min(gl_Position.z,gl_Position.w*0.99999);';   /* (held inside the far plane) */
  const WOB = `float wob(float th,float l){return 1.0+0.06*sin(2.0*th+3.0*l-uW.z)+0.045*sin(5.0*th-2.0*l+uW.w);}`;   /* (the mouth and the funnel never a true circle; the throat sways: uW) */
  RIFT97.prog = mkProg(`attribute vec4 aG;attribute vec2 aN;uniform mat4 uVP;uniform vec3 uCam;uniform vec2 uFog;uniform vec4 uC;uniform vec4 uS;uniform vec4 uW;
varying vec4 vG;varying float vF;varying float vNV;varying float vT;varying vec3 vN;
${WOB}
void main(){float th=aG.z*6.2831853,r=aG.x*uS.x*wob(th,log(aG.x)),hn=clamp(aG.y/${V.H.toFixed(3)},0.0,1.0);vec3 p=uC.xyz+uC.w*vec3(cos(th)*r+uW.x*hn*hn,aG.y*uS.y,sin(th)*r+uW.y*hn*hn);
vec3 n=normalize(vec3(cos(th)*aN.x/uS.x,aN.y/uS.y,sin(th)*aN.x/uS.x));vec3 e=uCam-p;float d=length(e);
vNV=dot(n,e/d);vN=n;vF=(1.0-smoothstep(uFog.x,uFog.y,d))*smoothstep(uC.w*0.15,uC.w*0.6,d);vG=vec4(aG.x,aG.y,th,aG.w);
vT=uCam.y<uC.y?1.0:0.0;if(p.y>uC.y+0.5&&uCam.y<uC.y){vec3 m=uCam+(p-uCam)*((uC.y-uCam.y)/(p.y-uCam.y));vT=1.0-smoothstep(0.75,1.05,length(m.xz-uC.xz)/(uC.w*uS.x));}   /* (seen up through the mouth, or from the side through its wall) */
${D}}`,
  FSP + `uniform vec3 uCol;uniform vec3 uFogCol;uniform vec3 uSun;uniform vec3 uSunCol;uniform vec4 uS;uniform vec4 uPh;varying vec4 vG;varying float vF;varying float vNV;varying float vT;varying vec3 vN;
float hh(vec2 p,vec2 m){p=mod(p,m);return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float pn(vec2 p,vec2 m){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hh(i,m),hh(i+vec2(1.0,0.0),m),f.x),mix(hh(i+vec2(0.0,1.0),m),hh(i+vec2(1.0,1.0),m),f.x),f.y);}
void main(){
  float r=vG.x,q=vG.z+${B}*log(r)-uPh.x,sg=2.0*sqrt(r);
  float n1=pn(vec2(q*2.0690,sg*3.0+uPh.y),vec2(13.0,64.0));
  float n2=pn(vec2(q*4.9338+n1*0.9,sg*8.0+uPh.z),vec2(31.0,64.0));
  float arms=0.5+0.5*cos(3.0*q+n1*1.5);
  float dep=clamp(vG.y/${V.H.toFixed(3)},0.0,1.0),shelf=smoothstep(1.0,1.3,r),lip=exp(-(r-1.0)*(r-1.0)*55.0);
  float outer=1.0-smoothstep(1.3,1.9,r),tip=smoothstep(0.03,0.1,r),st=smoothstep(0.42,0.9,n2*0.65+n1*0.35);
  float inn=smoothstep(-0.15,0.2,vNV),fc=abs(vNV),vis=mix(1.0-0.88*smoothstep(0.25,0.9,dep),1.0,vT),dk=inn*vT;
  float bd=mix(0.38+0.62*arms,0.12+0.88*smoothstep(0.25,0.8,arms),(1.0-vT)*(1.0-shelf));   /* (from the side: clear bands wrapping round it) */
  float dens=(0.3+0.7*n1)*bd*outer*tip*mix(0.92,0.62,shelf)*mix(0.3,1.0,smoothstep(0.02,0.45,fc))*mix(0.6,1.0,inn)*mix(1.0,0.35,inn*(1.0-vT))*vis;
  vec3 nf=vNV>0.0?vN:-vN,cl=uFogCol*vec3(0.5,0.46,0.56)*(0.75+0.25*n1)+uSunCol*0.16*max(dot(nf,uSun),0.0);   /* (outside: storm cloud, lit by the sun on its sunward side) */
  vec3 sm=mix(cl,vec3(0.03,0.008,0.055),clamp(dk*(1.0-shelf)*(0.3+0.7*dep)+0.25*dk,0.0,1.0));   /* (dark inside only where you look up into it) */
  float gw=st*(0.12+0.55*lip+0.6*dep*dep*dk)*(0.45+0.55*arms)*(1.0-0.55*shelf)+lip*(0.1+0.28*n1)*(0.6+0.4*arms);
  vec3 E=(uCol*gw*(1.0+0.7*uS.w)*mix(0.35,1.0,smoothstep(0.0,0.3,fc))*mix(0.7,1.0,inn)+vec3(0.85,0.58,1.0)*(1.0-smoothstep(0.05,0.3,r))*(0.3+0.4*n2)*dk)*vis;
  float k=vF*uS.z,a=dens*0.88*k;
  gl_FragColor=vec4(E*k*outer+sm*a,a);}`, ['aG', 'aN']);
  RIFT97.mprog = mkProg(`attribute vec4 aG;attribute vec2 aN;uniform mat4 uVP;uniform vec3 uCam;uniform vec2 uFog;uniform vec4 uC;uniform vec4 uS;uniform vec4 uM;uniform vec3 uCol;uniform vec3 uRt;
uniform vec4 uW;varying vec4 vCol;varying vec3 vUV;
${PROF97}
${WOB}
vec3 at(float u){float r=max(${V.out.toFixed(3)}*pow(1.0-u,0.75),0.0004),th=aG.x+uM.y-${B}*log(r),rw=r*uS.x*wob(th,log(r));
  float h=prof(r)+aG.z*(0.015+0.15*smoothstep(0.15,1.1,r)),hn=clamp(h/${V.H.toFixed(3)},0.0,1.0);return uC.xyz+uC.w*vec3(cos(th)*rw+uW.x*hn*hn,h*uS.y,sin(th)*rw+uW.y*hn*hn);}
void main(){float u=fract(aG.y+uM.x);vec3 p0=at(u),p1=at(max(u-uM.z,0.0)),dv=p0-p1;float L=length(dv);vec3 dir=L>1e-4?dv/L:vec3(0.0,1.0,0.0);
  vec3 e=uCam-p0;float dc=length(e);vec3 sd=cross(dir,e/dc);float sl=length(sd);sd=sl>0.05?sd/sl:uRt;
  float w0=uC.w*(0.005+0.011*aG.w)*(0.6+0.4*uS.z),w=max(w0,dc*0.0016);
  vec3 p=(aN.y<0.5?p0+dir*w:p1)+sd*w*aN.x;
  float rn=${V.out.toFixed(3)}*pow(1.0-u,0.75),a=(1.0-smoothstep(1.45,${V.out.toFixed(3)},rn))*smoothstep(0.2,0.5,rn)*(w0/w)*uS.z*(1.0-smoothstep(uFog.x,uFog.y,dc))*smoothstep(4.0,25.0,dc);
  vCol=vec4(mix(uCol,vec3(1.0,0.86,1.0),(1.0-smoothstep(0.5,1.1,rn))*0.35),a*(0.35+0.65*aG.w*aG.w)*(1.0+0.6*uS.w));
  vUV=vec3(aN.x,aN.y<0.5?-w/max(L,1e-3):1.0,w/max(L,1e-3));${D}}`,
  FSP + `varying vec4 vCol;varying vec3 vUV;
void main(){float y=vUV.y,d=y<0.0?length(vec2(vUV.x,y/max(vUV.z,1e-3))):abs(vUV.x);float a=1.0-smoothstep(0.0,1.0,d);a*=a*(1.0-clamp(y,0.0,1.0));
  gl_FragColor=vec4(vCol.rgb*vCol.a*a,0.0);}`, ['aG', 'aN']);
  /* the funnel: rings from the throat out to the shelf */
  const NA = V.NA, NS = V.NS, F = new Float32Array(NA * NS * 36), ring = s => { const r = V.out * Math.pow(V.inn / V.out, s), h = prof97(r), r2 = r * 1.001, dr = r2 - r, dh = prof97(r2) - h, L = Math.hypot(dr, dh); return [r, h, s, dh / L, -dr / L]; };
  let n = 0; const put = (q, u) => { F[n++] = q[0]; F[n++] = q[1]; F[n++] = u; F[n++] = q[2]; F[n++] = q[3]; F[n++] = q[4]; };
  for (let j = NS - 1; j >= 0; j--) { const a = ring(j / NS), b = ring((j + 1) / NS); for (let i = 0; i < NA; i++) { const u0 = i / NA, u1 = (i + 1) / NA; put(a, u0); put(b, u0); put(b, u1); put(a, u0); put(b, u1); put(a, u1); } }
  RIFT97.n = n / 6; RIFT97.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, RIFT97.buf); gl.bufferData(gl.ARRAY_BUFFER, F, gl.STATIC_DRAW);
  /* the motes: a streamline, where in its life, how far off the surface (bunched to it), its size; then the corner */
  const M = new Float32Array(V.motes * 36), R = mulberry32(9797); n = 0;
  for (let i = 0; i < V.motes; i++) { const s = [R() * TAU, R(), (R() + R() + R()) / 1.5 - 1, R()]; for (const c of [[-1, 0], [1, 0], [1, 1], [-1, 0], [1, 1], [-1, 1]]) { M.set(s, n); M[n + 4] = c[0]; M[n + 5] = c[1]; n += 6; } }
  RIFT97.mbuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, RIFT97.mbuf); gl.bufferData(gl.ARRAY_BUFFER, M, gl.STATIC_DRAW);
}
/* every vortex queued this frame, in two draws each (blending on, depth not written: the caller sets the state after) */
function draw97(near, far) {
  const Q = RIFT97.q; if (!Q.length) return;
  if (!RIFT97.prog) init97();
  const V = VORT97, fog = mixc(TOD.fog, [0.45, 0.3, 0.62], G.stormVis * 0.7), L = [];
  for (const q of Q) {   /* (out of the haze, or behind you: not drawn) */
    const dx = q.x - cam.x, dy = q.y - cam.y, dz = q.z - cam.z, d = hyp3(dx, dy, dz), rr = q.R * 2.2;
    if (d - rr > far || (d > rr && (dx * cam.fx + dy * cam.fy + dz * cam.fz) < -rr)) continue;
    const sc = Math.sqrt(66 / q.R), t = G.time * sc + Math.abs(q.x * 0.37 + q.z * 0.61) % 97;   /* (a smaller one turns faster; its clock wrapped where its patterns repeat; a mote lives 20 s of it) */
    L.push({ q, kr: 0.3 + 0.7 * q.k, kh: 0.2 + 0.8 * q.k, sx: Math.cos(t * 0.045) * V.sway * q.k, sz: Math.sin(t * 0.045) * V.sway * q.k, w1: (t * 0.21) % TAU, w2: (t * 0.13) % TAU, arm: (t * V.arm) % TAU, f1: (t * V.V * 3) % 64, f2: (t * V.V * 8) % 64, life: (t / 20) % 1, du: 0.25 * sc / 20, nm: Math.round(V.motes * clamp(q.R / 66, 0.35, 1)) });
  }
  Q.length = 0; if (!L.length) return;
  gl.enable(gl.BLEND); gl.depthMask(false); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  let u = useProg(RIFT97.prog);
  gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far); gl.uniform3fv(u.uFogCol, fog); gl.uniform3fv(u.uSun, TOD.sun); gl.uniform3fv(u.uSunCol, TOD.sc);
  gl.bindBuffer(gl.ARRAY_BUFFER, RIFT97.buf); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
  for (const o of L) { const q = o.q; gl.uniform4f(u.uC, q.x, q.y, q.z, q.R); gl.uniform4f(u.uS, o.kr, o.kh, q.k, q.fl); gl.uniform4f(u.uPh, o.arm, o.f1, o.f2, 0); gl.uniform4f(u.uW, o.sx, o.sz, o.w1, o.w2); gl.uniform3fv(u.uCol, q.col); gl.drawArrays(gl.TRIANGLES, 0, RIFT97.n); }
  u = useProg(RIFT97.mprog);
  gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far); gl.uniform3f(u.uRt, CR[0], CR[1], CR[2]);
  gl.bindBuffer(gl.ARRAY_BUFFER, RIFT97.mbuf); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 24, 0); gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 24, 16);
  for (const o of L) { const q = o.q; gl.uniform4f(u.uC, q.x, q.y, q.z, q.R); gl.uniform4f(u.uS, o.kr, o.kh, q.k, q.fl); gl.uniform4f(u.uM, o.life, o.arm, o.du, 0); gl.uniform4f(u.uW, o.sx, o.sz, o.w1, o.w2); gl.uniform3fv(u.uCol, q.col); gl.drawArrays(gl.TRIANGLES, 0, o.nm * 6); }
}

/* ---------- the Rift's pass: permanent sky vortex removed; only grounded spire ambiance remains (boss rifts form on the ground in 0790) ---------- */
hook83('draw.world', () => {
  const p = rift88(), live = p && p.rift88 && G.state !== 'menu' && WORLD.chunks.length;
  if (!live && !RIFT97.q.length) return;
  const f0 = VISUAL_PROFILE.fog, near = f0 * 1.1, far = f0 * 4.4, dtw = Math.min(0.1, Math.max(0, G.time - RIFT97.last)); RIFT97.last = G.time;
  if (live) RIFT97.flare = Math.max(0, RIFT97.flare - dtw * 0.6);
  if (RIFT97.q.length) draw97(near, far);
  if (live && hyp(p.x - cam.x, p.z - cam.z) < 280) {
    fxAn = 0; fxBn = 0; if (typeof SP99 !== 'undefined') { SP99.nA = 0; SP99.nB = 0; }
    riftFX88(p);
    const hasSp = typeof SP99 !== 'undefined' && (SP99.nA || SP99.nB);
    if (fxAn || fxBn || hasSp) {
      if (!RIFT97.fxBufA) { RIFT97.fxBufA = gl.createBuffer(); RIFT97.fxBufB = gl.createBuffer(); }
      gl.enable(gl.BLEND); gl.depthMask(false);
      const u = useProg(PR.fx); gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far); gl.uniform1f(u.uTime, G.time % 1000); if (typeof fxSoftBind99 === 'function') fxSoftBind99(u, false);
      if (fxBn) { gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.bindBuffer(gl.ARRAY_BUFFER, RIFT97.fxBufB); gl.bufferData(gl.ARRAY_BUFFER, FXB.subarray(0, fxBn), gl.DYNAMIC_DRAW); fxPtr(); gl.drawArrays(gl.TRIANGLES, 0, fxBn / 10); }
      if (hasSp && SP99.nB && typeof drawSp99 === 'function') { if (!RIFT97.spB && typeof spMakePair99 === 'function') RIFT97.spB = spMakePair99(); if (RIFT97.spB) drawSp99(near, far, true, RIFT97.spB.buf, RIFT97.spB.vao); }
      if (fxAn) {
        if (curProg !== PR.fx) { const uf = useProg(PR.fx); gl.uniformMatrix4fv(uf.uVP, false, VPM); gl.uniform3f(uf.uCam, cam.x, cam.y, cam.z); gl.uniform2f(uf.uFog, near, far); gl.uniform1f(uf.uTime, G.time % 1000); if (uf.uFxA) gl.uniform1f(uf.uFxA, 1); if (typeof fxSoftBind99 === 'function') fxSoftBind99(uf, false); }
        gl.blendFunc(gl.ONE, gl.ONE); gl.bindBuffer(gl.ARRAY_BUFFER, RIFT97.fxBufA); gl.bufferData(gl.ARRAY_BUFFER, FXA.subarray(0, fxAn), gl.DYNAMIC_DRAW); fxPtr(); gl.drawArrays(gl.TRIANGLES, 0, fxAn / 10);
      }
      if (hasSp && SP99.nA && typeof drawSp99 === 'function') { if (!RIFT97.spA && typeof spMakePair99 === 'function') RIFT97.spA = spMakePair99(); if (RIFT97.spA) drawSp99(near, far, false, RIFT97.spA.buf, RIFT97.spA.vao); }
    }
    fxAn = 0; fxBn = 0; if (typeof SP99 !== 'undefined') { SP99.nA = 0; SP99.nB = 0; }
  }
  gl.depthMask(true); gl.disable(gl.BLEND); useProg(PR.world);   /* (what draws after this in the world's pass expects the world's program) */
});
/* a vortex queued while the frame's effects were built: drawn now, under the effects */
hook83('draw.fx', () => { if (RIFT97.q.length) { const f0 = VISUAL_PROFILE.fog; draw97(f0 * 1.1, f0 * 4.4); gl.enable(gl.BLEND); gl.depthMask(false); } });
function arc88(x0, y0, z0, x1, y1, z1, bulge, w, c, a, n, wob) {   /* a curved band of light in n pieces */
  let lx = x0, ly = y0, lz = z0; const T = G.time;
  for (let k = 1; k <= n; k++) { const t = k / n, x = lerp(x0, x1, t), z = lerp(z0, z1, t), y = lerp(y0, y1, t) + Math.sin(t * Math.PI) * bulge + (wob ? Math.sin(T * 3 + k * 1.7) * wob * (1 - Math.abs(t - 0.5) * 2) : 0); beam(lx, ly, lz, x, y, z, w, c[0], c[1], c[2], a, 0, 1); lx = x; ly = y; lz = z; }
}
function riftFX88(p) {
  const px = p.x, pz = p.z, py = (p.h || 0), fl = RIFT97.flare;
  /* grounded obsidian citadel ambiance only: low violet haze + occasional sparks crawling up the spire */
  sprite0(px, py + 4.5, pz, 16, 0.36, 0.14, 0.62, 0.12 + 0.12 * fl);
  sprite0(px, py + RIFT88.spireH * 0.48, pz, 9.5, 0.55, 0.24, 0.92, 0.08 + 0.1 * fl);
  if (FXR18() < 0.035 + 0.14 * fl) {
    const a = FXR18() * TAU, b = a + 0.9 + FXR18() * 0.8, y0 = py + 2 + FXR18() * 14, y1 = y0 + 8 + FXR18() * 14;
    const r0 = 4.6 * (1 - (y0 - py) / RIFT88.spireH) + 0.4, r1 = 4.6 * (1 - (y1 - py) / RIFT88.spireH) + 0.35;
    arc88(px + Math.cos(a) * r0, y0, pz + Math.sin(a) * r0, px + Math.cos(b) * r1, y1, pz + Math.sin(b) * r1, 0.8, 0.45, [0.9, 0.72, 1], 0.75, 5, 1.2);
  }
}
/* the war's sky: how near the Rift the camera is, 0-1, while a match is on (null: no ash) — the haze (setTOD) and the ash clouds (wxOver48) */
function ash88() { if (G.state !== 'play') return null; const P = rift88(), d = P ? hyp(cam.x - P.x, cam.z - P.z) : 1e9; return 1 - smoothstep(150, 700, d); }
/* permanent sky vortex removed: skyship requires no detour */

/* ---------- ruins, wrecks and bones (placed before the trees: placeWar88, at farms47's end) ---------- */
/* a wall of a ruin in pieces 1.2 m wide, each its own height (a jagged top), its top courses sooted */
function rwall88(o, x0, z0, x1, z1, th, hlo, hhi, R, door) {
  const L = hyp(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L / 1.2)), st = L / n, ux = (x1 - x0) / L, uz = (z1 - z0) / L, la = Math.atan2(ux, uz);
  for (let k = 0; k < n; k++) {
    if (door !== undefined && k >= door && k < door + 1) continue;
    const t = st * (k + 0.5), lx = x0 + ux * t, lz = z0 + uz * t, h = hlo + R() * (hhi - hlo), q = lpt(o, lx, 0, lz);
    const O = { x: q.x, y: terrainH(q.x, q.z) - 0.25, z: q.z, a: o.a + la };   /* (on the ground itself: a collider of the wall beside it is not ground) */
    lbox(O, -th / 2, th / 2, -0.3, h, -st / 2 - 0.01, st / 2 + 0.01, mixc(STONE88, SOOT88, R() * 0.25), { vary: 0.07 });
    if (h > 1.4 && R() < 0.6) lbox(O, -th / 2 - 0.02, th / 2 + 0.02, h - 0.35, h + 0.02, -st / 2 + 0.05, st / 2 - 0.05, SOOT88, {}, false);
  }
}
function rubble88(x, z, r, n, col, R) { for (let k = 0; k < n; k++) { const a = R() * TAU, d = R() * r, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, s = 0.25 + R() * 0.55, gy = terrainH(px, pz); bAt(px, pz).push().t(px, gy + s * 0.2, pz).ry(R() * TAU).rx((R() - 0.5) * 0.5).box(s * 1.4, s * 0.8, s, mixc(col, SOOT88, R() * 0.3), { vary: 0.1 }).pop(); } }
function ruinCottage88(x, z, a, R) {   /* a gothic ruined hall: broken slate walls, tall ruined window pilasters, fallen beam, and warm amber hearth glow inside */
  const o = { x, y: terrainH(x, z), z, a }, W = 3.4, D = 2.6;
  rwall88(o, -W, -D, W, -D, 0.55, 1.8, 4.4, R, 2); rwall88(o, W, -D, W, D, 0.55, 1.0, 3.8, R); rwall88(o, W, D, -W, D, 0.55, 0.7, 2.8, R); rwall88(o, -W, D, -W, -D, 0.55, 1.4, 4.5, R);
  const q = lpt(o, 0.4, 0, 0.2); bAt(q.x, q.z).push().t(q.x, o.y + 0.9, q.z).ry(a + 0.5).rz(0.35).box(0.28, 0.28, 5.6, CHAR88).pop();
  /* tall corner stone pilasters + warm flickering amber hearthlight shining through broken doorways/windows */
  for (const sx of [-W, W]) for (const sz of [-D, D]) { const cp = lpt(o, sx, 0, sz); bAt(cp.x, cp.z).push().t(cp.x, o.y - 0.2, cp.z).ry(a).box(0.75, 4.2 + R() * 1.4, 0.75, mixc(STONE88, [0.32, 0.36, 0.42], R() * 0.4)).pop(); }
  if (R() < 0.72) {
    const fq = lpt(o, -0.6, 0, -0.4);
    bAt(fq.x, fq.z).push().t(fq.x, o.y + 0.15, fq.z).sphere(0.32, [1.0, 0.58, 0.2], { e: 0.95, sx: 1.1, sy: 0.6, sz: 1.1, lat: 4, lon: 6 }).pop();
    TORCH15.push({ x: fq.x, y: o.y + 1.1, z: fq.z });
  }
  rubble88(x, z, 3.8, 14, STONE88, R); decal(DEC_B, x, z, 5.5, 0.05, 0.045, 0.04, 0.5, 3, 2);
}
function ruinTower88(x, z, R) {   /* a round tower broken to a stump: its doorway, one side standing higher */
  const y = terrainH(x, z), N = 12, r = 3.1, hi = R() * TAU;
  for (let k = 0; k < N; k++) {
    if (k === 0) continue;   /* (the doorway) */
    const a = k / N * TAU + hi, lx = Math.cos(a) * r, lz = Math.sin(a) * r, up = 0.5 + 0.5 * Math.cos(a - hi - Math.PI * 0.6), h = 2.2 + up * (5 + R() * 3.5);
    const O = { x: x + lx, y: terrainH(x + lx, z + lz) - 0.3, z: z + lz, a: Math.atan2(lx, lz) };
    lbox(O, -0.85, 0.85, -0.3, h, -0.45, 0.45, mixc(STONE88, SOOT88, R() * 0.2), { vary: 0.06 });
  }
  rubble88(x, z, 6.5, 18, STONE88, R);
}
function ruinWall88(x, z, a, R) {   /* a run of old wall, 14 m, with a breach */
  const o = { x, y: terrainH(x, z), z, a };
  rwall88(o, 0, -7, 0, -1.6, 1.3, 2.5, 5.6, R); rwall88(o, 0, 1.3, 0, 7, 1.3, 1.8, 5.2, R);
  rubble88(lpt(o, 0.8, 0, -0.2).x, lpt(o, 0.8, 0, -0.2).z, 3, 16, STONE88, R);
}
function statue88(x, z, a, R) {   /* an old archmage's statue, toppled: the plinth, its feet still on it, the body fallen, the head rolled off */
  const o = { x, y: terrainH(x, z), z, a }, b = bAt(x, z);
  lbox(o, -1.5, 1.5, -0.4, 1.3, -1.5, 1.5, mixc(MARBLE88, SOOT88, 0.15), { vary: 0.04 });
  const f = lpt(o, 0, 1.3, 0); b.push().t(f.x, f.y, f.z).ry(a).cyl(8, 1.05, 0.85, 1.6, MARBLE88, { cap1: true }).pop();
  const c = lpt(o, 0, 0, 4.4), gy = terrainH(c.x, c.z); b.push().t(c.x, gy + 0.85, c.z).ry(a + 0.25).rx(Math.PI / 2).t(0, -2.2, 0).cyl(8, 0.95, 0.75, 4.4, MARBLE88, { cap0: true, cap1: true }).pop();
  addCol({ t: 1, x: c.x, z: c.z, hw: 1.0, hd: 2.3, cs: Math.cos(a + 0.25), sn: Math.sin(a + 0.25), top: gy + 1.8, bot: gy - 0.5 });
  const h = lpt(o, 2.3, 0, 7.6), hy = terrainH(h.x, h.z); b.push().t(h.x, hy + 0.75, h.z).ico(0.85, MARBLE88, { sy: 1.15 }).pop(); b.push().t(h.x, hy + 1.3, h.z).ry(a).rz(0.9).cyl(6, 0.95, 0.1, 1.6, MARBLE88).pop();   /* (the head, its hood) */
  const s = lpt(o, -2.4, 0, 3.2); b.push().t(s.x, terrainH(s.x, s.z) + 0.15, s.z).ry(a - 0.6).rx(Math.PI / 2).t(0, -2.5, 0).cyl(6, 0.18, 0.18, 5, MARBLE88).pop();   /* (its staff, broken off) */
  rubble88(c.x, c.z, 3, 8, MARBLE88, R);
}
function trebuchet88(x, z, a, R) {   /* a siege engine broken where it stood: its frame, the throwing arm snapped, the counterweight tipped */
  const o = { x, y: terrainH(x, z), z, a }, b = bAt(x, z);
  for (const s of [-1, 1]) { const A = lpt(o, s * 1.4, 0, -2.6), B = lpt(o, s * 1.4, 0, 2.6), C = lpt(o, s * 1.4, 5.2, 0); b.tube([[A.x, A.y, A.z, 0.2], [C.x, C.y, C.z, 0.2], [B.x, B.y, B.z, 0.2]], WOOD88, { seg: 5 }); b.tube([[A.x, A.y + 0.3, A.z, 0.18], [B.x, B.y + 0.3, B.z, 0.18]], WOOD88, { seg: 5 }); }
  const ax = lpt(o, -1.4, 5.0, 0), bx2 = lpt(o, 1.4, 5.0, 0); b.tube([[ax.x, ax.y, ax.z, 0.16], [bx2.x, bx2.y, bx2.z, 0.16]], IRON88, { seg: 5 });
  const m0 = lpt(o, 0, 5.0, 0), m1 = lpt(o, 0, 0.6, 5.5); b.tube([[m0.x, m0.y, m0.z, 0.22], [m1.x, m1.y, m1.z, 0.18]], CHAR88, { seg: 5 });   /* the arm, snapped and fallen */
  const w = lpt(o, 0.6, 0, -3.6), wy = terrainH(w.x, w.z); b.push().t(w.x, wy, w.z).ry(a + 0.4).rz(0.5).box(2.2, 1.8, 2.0, WOOD88, { vary: 0.08 }).pop();
  addCol({ t: 1, x, z, hw: 1.7, hd: 2.8, cs: Math.cos(a), sn: Math.sin(a), top: o.y + 1.2 }); addCol({ t: 0, x: w.x, z: w.z, r: 1.4, top: wy + 1.8 });
  rubble88(lpt(o, 0, 0, 7).x, lpt(o, 0, 0, 7).z, 3.5, 8, [0.45, 0.42, 0.38], R);
}
function cart88(x, z, a, R) {   /* a supply cart overturned, a wheel off, its crates spilled */
  const o = { x, y: terrainH(x, z), z, a }, b = bAt(x, z);
  b.push().t(x, o.y + 0.55, z).ry(a).rz(Math.PI * 0.5).box(1.6, 1.2, 3.2, WOOD88, { vary: 0.08 }).pop();
  const w = lpt(o, 0.9, 1.25, -1.0); b.push().t(w.x, w.y, w.z).ry(a).rz(Math.PI / 2).t(0, -0.06, 0).cyl(10, 0.62, 0.62, 0.12, CHAR88, { cap0: true, cap1: true }).pop();
  const w2 = lpt(o, -2.6, 0, 1.8); b.push().t(w2.x, terrainH(w2.x, w2.z) + 0.05, w2.z).cyl(10, 0.62, 0.62, 0.12, CHAR88, { cap0: true, cap1: true }).pop();
  addCol({ t: 1, x, z, hw: 0.9, hd: 1.6, cs: Math.cos(a), sn: Math.sin(a), top: o.y + 1.4 });
  for (let k = 0; k < 3; k++) { const q = lpt(o, -1.4 - R() * 1.6, 0, (R() - 0.5) * 3); if (!blockedNear(q.x, q.z, 0.6)) crate15(q.x, q.z, 0.7 + R() * 0.3, R, R() < 0.4); }
}
function skeleton88(x, z, a, s, R) {   /* the bones of something that came through: a spine, ribs arching over it, a horned skull */
  const o = { x, y: terrainH(x, z), z, a }, b = bAt(x, z), L = 16 * s, spine = [];
  for (let i = 0; i <= 10; i++) { const t = i / 10, q = lpt(o, Math.sin(t * 3) * 0.8 * s, 0, (t - 0.5) * L); spine.push([q.x, terrainH(q.x, q.z) + 0.35 * s + Math.sin(t * Math.PI) * 0.6 * s, q.z, (0.32 + 0.18 * Math.sin(t * Math.PI)) * s]); }
  b.tube(spine, BONE88, { seg: 6 });
  for (let i = 2; i <= 8; i++) for (const sd of [-1, 1]) {   /* ribs */
    const t = i / 10, h = (3 + 3.5 * Math.sin(t * Math.PI)) * s, base = spine[i], P = [];
    for (let k = 0; k <= 5; k++) { const u = k / 5, w = sd * (Math.sin(u * Math.PI * 0.85) * 2.6 * s), q = lpt({ x: base[0], y: base[1], z: base[2], a }, w, 0, 0); P.push([q.x, base[1] + Math.sin(u * Math.PI * 0.62) * h - (u > 0.8 ? (u - 0.8) * 3 * s : 0), q.z, 0.17 * s * (1 - u * 0.6)]); }
    b.tube(P, BONE88, { seg: 5 });
    if (s > 0.7) addCol({ t: 0, x: P[5][0], z: P[5][2], r: 0.3 * s, top: P[5][1] + 0.4 });
  }
  const hq = lpt(o, 0, 0, L * 0.5 + 1.8 * s), hy = terrainH(hq.x, hq.z);
  b.push().t(hq.x, hy + 1.0 * s, hq.z).ry(a).ico(1.5 * s, BONE88, { sx: 0.9, sy: 0.8, sz: 1.5, detail: 1 }).pop();
  for (const sd of [-1, 1]) { const hc = lpt(o, sd * 0.9 * s, 0, L * 0.5 + 1.2 * s); b.push().t(hc.x, hy + 1.8 * s, hc.z).ry(a).rx(-0.6).rz(-sd * 0.5).crystal(4, 0.3 * s, 3.2 * s, [0.24, 0.2, 0.18], { e: 0 }).pop(); }
  addCol({ t: 0, x: hq.x, z: hq.z, r: 1.4 * s, top: hy + 2 * s });
}
function chevaux88(x, z, a, R) {   /* a cheval de frise: a log, sharpened stakes crossing through it, points out */
  const o = { x, y: terrainH(x, z), z, a }, b = bAt(x, z), L = 4.4;
  const A = lpt(o, 0, 0.75, -L / 2), B = lpt(o, 0, 0.75, L / 2); b.tube([[A.x, A.y, A.z, 0.2], [B.x, B.y, B.z, 0.2]], WOOD88, { seg: 6 });
  for (let i = 0; i < 6; i++) for (const sd of [-1, 1]) { const c = lpt(o, 0, 0.75, -L / 2 + 0.4 + i * (L - 0.8) / 5), tip = lpt(o, sd * 1.15, 0.75 + 1.15 + (i % 2) * 0.1, -L / 2 + 0.4 + i * (L - 0.8) / 5), foot = lpt(o, -sd * 1.15, 0.05, -L / 2 + 0.4 + i * (L - 0.8) / 5); b.tube([[foot.x, foot.y, foot.z, 0.07], [c.x, c.y, c.z, 0.08], [tip.x, tip.y, tip.z, 0.02]], [0.42, 0.32, 0.22], { seg: 4 }); }
  addCol({ t: 1, x, z, hw: 1.0, hd: L / 2, cs: Math.cos(a), sn: Math.sin(a), top: o.y + 1.5 });
}
function gabion88(x, z, R) {   /* a wicker basket filled with earth (a gabion), as sieges were walled in a hurry */
  const y = terrainH(x, z), b = bAt(x, z); b.push().t(x, y - 0.1, z).cyl(10, 0.75, 0.75, 1.5, [0.42, 0.33, 0.2], { cap1: true, vary: 0.1 }).pop();
  b.push().t(x, y + 1.38, z).cyl(10, 0.7, 0.6, 0.16, MUD88, { cap1: true }).pop(); addCol({ t: 0, x, z, r: 0.78, top: y + 1.4 });
}
function grave88(x, z, R) {   /* a cairn, a sword in it, a helm on the sword */
  const y = terrainH(x, z), b = bAt(x, z);
  for (let k = 0; k < 7; k++) b.push().t(x + (R() - 0.5) * 1.1, y + 0.15 + (k > 4 ? 0.35 : 0), z + (R() - 0.5) * 1.6).ico(0.3 + R() * 0.2, [0.45, 0.43, 0.4], { jit: 0.3 }).pop();
  b.push().t(x, y + 0.2, z).box(0.07, 1.25, 0.2, IRON88).t(0, 0.85, 0).box(0.55, 0.07, 0.1, IRON88).pop();
  b.push().t(x, y + 1.3, z).sphere(0.24, [0.35, 0.33, 0.33], { lat: 4, lon: 8, cap: 0.55 }).pop();
}
/* small things the battle left (no colliders): shields, swords and spears in the ground, helms, arrows, bones */
function debris88(x, z, R, n) {
  for (let k = 0; k < n; k++) {
    const a = R() * TAU, d = R() * 3.2, px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d, y = terrainH(px, pz), b = bAt(px, pz), r = R();
    if (r < 0.22) b.push().t(px, y + 0.05, pz).ry(R() * TAU).rx(Math.PI / 2 - 0.25 - R() * 0.4).cyl(8, 0.42, 0.42, 0.06, R() < 0.5 ? [0.42, 0.14, 0.12] : [0.2, 0.25, 0.38], { cap0: true, cap1: true }).pop();   /* a round shield, face up */
    else if (r < 0.42) b.push().t(px, y - 0.25, pz).ry(R() * TAU).rz((R() - 0.5) * 0.4).box(0.06, 1.05, 0.11, [0.55, 0.55, 0.58]).t(0, 0.95, 0).box(0.38, 0.06, 0.07, IRON88).t(0, 0.06, 0).box(0.05, 0.26, 0.05, WOOD88).pop();   /* a sword stuck in the ground */
    else if (r < 0.58) b.push().t(px, y - 0.2, pz).ry(R() * TAU).rz(0.35 + R() * 0.4).cyl(4, 0.035, 0.03, 2.6, WOOD88).pop();   /* a spear, slanted */
    else if (r < 0.7) b.push().t(px, y + 0.12, pz).sphere(0.22, [0.33, 0.32, 0.33], { lat: 4, lon: 8, cap: 0.55 }).pop();   /* a helm */
    else if (r < 0.86) { for (let i = 0; i < 3; i++) b.push().t(px + (R() - 0.5) * 0.6, y - 0.1, pz + (R() - 0.5) * 0.6).ry(R() * TAU).rz(0.5 + R() * 0.3).cyl(3, 0.015, 0.015, 0.8, WOOD88).pop(); }   /* arrows */
    else { b.push().t(px, y + 0.12, pz).ico(0.14, BONE88, { sy: 1.1 }).pop(); b.push().t(px + 0.25, y + 0.05, pz).ry(R() * TAU).rz(Math.PI / 2).cyl(4, 0.045, 0.04, 0.55, BONE88).pop(); }   /* a skull, a bone */
  }
}
/* smouldering where the war hit: smoke rising (drawn from the draw.fx hook) */
function smoke88(x, z, y, k) { SMOKE88.push({ x, y: y === undefined ? terrainH(x, z) + 0.5 : y, z, k: k || 1 }); }
{ let tl = 0;
  hook83('draw.fx', far => {
    const dt = Math.min(0.1, Math.max(0, G.time - tl)); tl = G.time; if (!dt || !SMOKE88.length) return;
    for (const S of SMOKE88) {
      const d = hyp(S.x - cam.x, S.z - cam.z); if (d > Math.min(far, 360)) continue;
      if (FXR18() < dt * 5 * S.k) { const g = 0.13 + FXR18() * 0.08; part0(S.x + fxr83(-0.8, 0.8), S.y, S.z + fxr83(-0.8, 0.8), fxr83(-0.3, 0.3) + 0.5, fxr83(1.4, 2.2), fxr83(-0.3, 0.3) + 0.3, fxr83(6, 9), 1.2 * S.k, 4.5 * S.k, g, g * 0.95, g * 0.9, 0.42, -0.05, 0.1, true); }
      if (S.k > 1 && FXR18() < dt * 2) part0(S.x + fxr83(-1, 1), S.y - 0.2, S.z + fxr83(-1, 1), 0, fxr83(0.8, 1.6), 0, fxr83(0.6, 1.2), 0.14, 0.04, 1, 0.45, 0.12, 1, -0.5, 0.3);   /* (an ember) */
    }
  });
}
function warReset88() { SMOKE88.length = 0; }

/* a wall ring's gates (once per wall): the angles no span or tower covers, in runs (one across angle 0 joined), 3 m wide or more — { a: the middle, w: m } */
function gates14(ring) {
  if (ring.g14) return ring.g14;
  const cover = ring.segs.map(s => s.sp).filter(Boolean).concat(ring.towers.map(T => [T.ta - T.dA, T.ta + T.dA])), G0 = [];
  for (let i = 0; i < 360; i++) { const a = i / 360 * TAU; if (cover.some(c => angWrap(a - c[0]) >= -0.004 && angWrap(c[1] - a) >= -0.004)) continue; const g = G0.find(q => Math.abs(angWrap(a - q.a1)) < 0.03); if (g) g.a1 = a; else G0.push({ a0: a, a1: a }); }
  if (G0.length > 1 && Math.abs(angWrap(G0[0].a0 - G0[G0.length - 1].a1)) < 0.03) G0[G0.length - 1].a1 = G0.shift().a1;   /* (a gate across angle 0: one gate, not two halves) */
  return ring.g14 = G0.map(g => ({ a: g.a0 + angWrap(g.a1 - g.a0) / 2, w: Math.abs(angWrap(g.a1 - g.a0)) * ring.RW })).filter(g => g.w >= 3);
}
/* v2.14: a walled town or the castle in a rival's way. One of the two (it, where it goes) inside the wall: through the gate on the shortest way
   (to 4 m inside it, then 6 m out, or back). Outside, with the wall between it and where it heads: round the wall, 8 m off it, until the way is clear */
function gateWay14(b, tx, tz) {
  const C22 = towerWay22(b, tx, tz) || castleWay20(b, tx, tz, true); if (C22) return C22;   /* (v2.22: first out of the castle when it is in there — a tower by its door, the bailey by the gate: a town's wall beside the castle sent it round that wall, through the castle's) */
  for (const ring of (typeof PLACE854 !== 'undefined' ? PLACE854.rings : [])) {
    const p = ring.c14 || (ring.c14 = WORLD.pois.find(q => q.name === ring.p)); if (!p) continue;
    const r = ring.RW, bx = b.pos.x - p.x, bz = b.pos.z - p.z, bd = hyp(bx, bz), bi = bd < r, ti = hyp(tx - p.x, tz - p.z) < r; if (bi && ti) continue;
    let W = null;
    if (bi !== ti) {
      const M = b.ai.g14; let best = M && M.R === ring && G.mt < M.t ? M.a : null, gd = 1e9;   /* (the gate it chose, kept 20 s: two nearly as good, it would turn from one to the other) */
      if (best === null) { for (const g of gates14(ring)) { const gx = p.x + Math.cos(g.a) * r, gz = p.z + Math.sin(g.a) * r, d = hyp(gx - b.pos.x, gz - b.pos.z) + hyp(tx - gx, tz - gz); if (d < gd) { gd = d; best = g.a; } } if (best !== null) b.ai.g14 = { R: ring, a: best, t: G.mt + 20 }; }
      if (best !== null) { const at = k => ({ x: p.x + Math.cos(best) * (r + k), z: p.z + Math.sin(best) * (r + k) }), A = at(bi ? -4 : 6), ga = Math.cos(best), gb = Math.sin(best), al = bx * ga + bz * gb, past = Math.abs(bx * gb - bz * ga) < 4 && al > r - 8 && al < r + 10 && (bi ? al > r - 4.5 : al < r + 6.5); W = !past && hyp(A.x - b.pos.x, A.z - b.pos.z) > 3 ? A : at(bi ? 6 : -4); }   /* (v2.22: past the first point, in the gate's way: on to the other — 3 m past it, it turned back, to and fro in front of the gate) */
      if (bi) return W;
    }
    if (bd > r + 30) { if (W) return W; continue; }   /* (far from the wall yet) */
    const H = W || { x: tx, z: tz }, sx = H.x - b.pos.x, sz = H.z - b.pos.z, k = clamp(-(bx * sx + bz * sz) / (sx * sx + sz * sz || 1), 0, 1);
    if (hyp(bx + sx * k, bz + sz * k) < r + 3 && !(W && hyp(sx, sz) < 14)) {   /* (the wall between: along it, the way round that leads there; not in a gate's last steps) */
      const a = Math.atan2(bz, bx) + ((sz * bx - sx * bz) > 0 ? 1 : -1) * 12 / (r + 8); return { x: p.x + Math.cos(a) * (r + 8), z: p.z + Math.sin(a) * (r + 8) };
    }
    if (W) return W;
  }
  return castleWay20(b, tx, tz);
}
/* v2.22: in one of the castle's towers, after something beyond it: out by its courtyard door, in every state — roofed over, it cannot fly out, and the
   straight way pressed it into the tower's far wall (or up its stair) until the storm came. On the stair: down it (the way its steps fall, round the
   newel); on the floor: round the newel on the side the stair is high over (f), to 4 m in from the tower's middle, then 9 m out */
function towerWay22(b, tx, tz) {
  const C = WORLD.pois.find(p => p.castle72); if (!C) return null;
  const K = C.castle72, o = K.o, h = b.pos.y - o.y; if (h > K.WY - 0.5) return null;
  const c = Math.cos(o.a), s = Math.sin(o.a), loc = (x, z) => { const dx = x - o.x, dz = z - o.z; return [dx * c - dz * s, dx * s + dz * c]; }, [bx, bz] = loc(b.pos.x, b.pos.z);
  const T = K.tw.find(t => hyp(bx - t.x, bz - t.z) < 5.4); if (!T) return null;
  const [qx, qz] = loc(tx, tz); if (hyp(qx - T.x, qz - T.z) < 5.4) return null;   /* (what it is after is in the tower too) */
  const ux = Math.cos(T.g), uz = -Math.sin(T.g), rx = bx - T.x, rz = bz - T.z, d = rx * ux + rz * uz, e = rz * ux - rx * uz, W = (x, z) => lpt(o, T.x + x, 0, T.z + z);   /* (d: toward the door; e: toward f = (-uz, ux), the side away from its lowest steps) */
  if (h > 0.7 && d < 3.6) { const a = Math.atan2(-rz, rx) - 0.5; return W(Math.cos(a) * 2.5, -Math.sin(a) * 2.5); }
  if (d < 1.2 && e < 2.0) return W(-uz * 2.6 + ux * 0.4, ux * 2.6 + uz * 0.4);
  const k = d < 3.5 ? 4 : 9; return W(ux * k, uz * k);
}
/* v2.20: the castle's own curtain wall (a square; the gate south, the postern north): a rival on one side of it after something on the other goes by
   the gate. It was not a ring: one in the bailey after loot outside (or outside after loot in the keep) walked into the wall and stood there */
function castleWay20(b, tx, tz, inOnly) {
  const C = b.ai && WORLD.pois.find(p => p.castle72); if (!C) return null;
  const K = C.castle72, o = K.o, I = K.H - 2.5, c = Math.cos(o.a), s = Math.sin(o.a), loc = (x, z) => { const dx = x - o.x, dz = z - o.z; return [dx * c - dz * s, dx * s + dz * c]; };
  const [bx, bz] = loc(b.pos.x, b.pos.z), [qx, qz] = loc(tx, tz), inn = (x, z, m) => Math.abs(x) < m && Math.abs(z) < m, bi = inn(bx, bz, I), ti = inn(qx, qz, I), W = (x, z) => lpt(o, x, 0, z);
  const gz = Math.abs(bx) < 4 && Math.abs(bz) > K.H - 7.5 && Math.abs(bz) < K.H + 8.5 ? Math.sign(bz) : 0;   /* (v2.22: in a gateway, on through it the way it is going — half way out, a rival on its way to the storm's circle was left to itself, and stood there) */
  if (gz && !(bi && ti)) return W(0, gz * (ti || (!bi && qz * gz < -K.H) ? K.H - 7 : K.H + 8));   /* (outside, after something beyond the far wall: in, across the bailey, out by the far gate — out again, its straight way led back in) */
  if ((bi && ti) || ((inOnly || b.ai.state === 'zone') && !bi)) return null;   /* (inOnly: only from the bailey — gateWay14 asks that first. On the way to the storm's circle from outside the wall: stuck there, it flies over it — quicker than the way round; v2.22: but from the bailey, by a gate — its search for a way on led it into a tower, out, and in again) */
  if (bi !== ti) {   /* through the gate or the postern, the shorter way: to 7 m inside it, then 8 m out (or back) */
    const S = G.storm && G.storm.cur, sb = S ? hyp(b.pos.x - S.x, b.pos.z - S.z) : 0, out = sz => { if (!S) return 0; const p = lpt(o, 0, 0, sz * K.H), d = hyp(p.x - S.x, p.z - S.z); return d > S.r - 6 && d > sb - 2 ? 1e4 : 0; };   /* (never through a gate the storm has reached — v2.22: unless it is nearer the circle than the rival, caught in the storm) */
    const ds = hyp(bx, bz + K.H) + hyp(qx, qz + K.H) + out(-1), dn = hyp(bx, bz - K.H) + hyp(qx, qz - K.H) + out(1);   /* (v2.22: both in the storm — the castle swallowed whole — still the nearer: it had no way out at all) */
    const g = ds <= dn ? -1 : 1, A = [0, g * (K.H - 7)], B = [0, g * (K.H + 8)], f = bi ? A : B, past = Math.abs(bx) < 4 && (bi ? g * bz > K.H - 7.5 : g * bz < K.H + 8.5);   /* (v2.22: past the first point, in the gate's way: on to the other — 3 m past it, it turned back, to and fro in the gateway) */
    return !past && hyp(f[0] - bx, f[1] - bz) > 3 ? W(f[0], f[1]) : W(...(bi ? B : A));
  }
  return null;   /* (both outside: left as before — a way round its corners led rivals in among the city's houses) */
}
/* v2.21: the keep's ways, for rivals: its rooms by floor (rectangles in the castle's frame), and the doorways and stairs between them as the
   points to walk. A rival plans room to room (the shortest, by distance) and walks straight from point to point — plan14's search, made for a
   wall in the way, heads for whatever lies farthest toward the goal and led them out of the keep and round it. */
const NAV21 = {
  rooms: { V: [0, -11.6, 11.6, -21, -14.7], H: [0, -11.3, 11.3, -13.3, 13.3], Ch: [0, -11.6, 11.6, 14.7, 21], W1: [0, -27, -12.4, -21, -3.4], W2: [0, -27, -12.4, -2.6, 6.6], W3: [0, -27, -12.4, 7.4, 21],
    E1: [0, 12.4, 27, -21, -3.4], E2: [0, 12.4, 27, -2.6, 6.6], E3: [0, 12.4, 27, 7.4, 21], Gal: [1, -11.6, 11.6, -21, -14.7], Map: [1, -11.6, 11.6, 14.7, 21], Lib: [1, -27, -12.4, -21, -3.4],
    Sol: [1, -27, -12.4, -2.6, 6.6], WL: [1, -27, -12.4, 7.4, 21], Tre: [1, 12.4, 27, -21, -3.4], Bed: [1, 12.4, 27, -2.6, 6.6], EL: [1, 12.4, 27, 7.4, 21],
    RN: [2, -27, 27, 14.7, 21], RS: [2, -27, 27, -21, -14.7], RW: [2, -27, -12.7, -21, 21], RE: [2, 12.7, 27, -21, 21] },
  edges: [['OUT', 'V', [[0, -24.5], [0, -19.5]]], ['V', 'H', [[0, -15.8], [0, -12.2]]], ['V', 'W1', [[-10.4, -17.5], [-13.8, -17.5]]], ['V', 'E1', [[10.4, -17.5], [13.8, -17.5]]],
    ['H', 'W2', [[-10.0, 2], [-14.0, 2]]], ['H', 'E2', [[10.0, 2], [14.0, 2]]], ['W1', 'W2', [[-19.5, -4.8], [-19.5, -1.2]]], ['W2', 'W3', [[-19.5, 5.2], [-19.5, 8.8]]],
    ['E1', 'E2', [[19.5, -4.8], [19.5, -1.2]]], ['E2', 'E3', [[19.5, 5.2], [19.5, 8.8]]], ['OUT', 'W1', [[-30.5, -12], [-25.4, -12]]], ['OUT', 'E1', [[30.5, -12], [25.4, -12]]],
    ['W3', 'Ch', [[-13.8, 17.5], [-10.2, 17.5], [-9, 20.3]]], ['OUT', 'Ch', [[-6, 24.5], [-6, 20.3]]], ['OUT', 'W3', [[-19.5, 24.5], [-19.5, 19.4]]], ['OUT', 'E3', [[19.5, 24.5], [19.5, 19.4]]],
    ['W3', 'WL', [[-22, 8.2, 0], [-25.7, 8.2, 0], [-25.7, 20.1, 1], [-22.6, 20.2, 1]]], ['E3', 'EL', [[22, 8.2, 0], [25.7, 8.2, 0], [25.7, 20.1, 1], [22.6, 20.2, 1]]],   /* (off its head past the rail's end) */
    ['Gal', 'Lib', [[-10.4, -17.5], [-13.8, -17.5]]], ['Gal', 'Tre', [[10.4, -17.5], [13.8, -17.5]]], ['Lib', 'Sol', [[-19.5, -4.8], [-19.5, -1.2]]], ['Tre', 'Bed', [[19.5, -4.8], [19.5, -1.2]]],
    ['Sol', 'WL', [[-16, 5.2], [-16, 8.8]]], ['Bed', 'EL', [[16, 5.2], [16, 8.8]]], ['WL', 'Map', [[-13.8, 17.5], [-10.2, 17.5], [-7, 17.95]]], ['EL', 'Map', [[13.8, 17.5], [10.2, 17.5], [6, 17.95]]],
    ['Map', 'RN', [[-6.4, 17.95, 1], [-6.4, 19.7, 1], [7.0, 19.7, 2], [7.6, 16.6, 2]]], ['RN', 'RW', [[-20, 16.6]]], ['RN', 'RE', [[20, 16.6]]], ['RS', 'RW', [[-20, -18]]], ['RS', 'RE', [[20, -18]]]],   /* (on the roof, south of the stairwell's rail) */
  flights: { W: { box: [-27.1, -24.3, 8.8, 19.2], lo: 0.1, hi: 5.6, foot: [-25.7, 8.2], head: [-25.7, 20.1], exit: [-22.6, 20.2] }, E: { box: [24.3, 27.1, 8.8, 19.2], lo: 0.1, hi: 5.6, foot: [25.7, 8.2], head: [25.7, 20.1], exit: [22.6, 20.2] },
    R: { box: [-5.2, 6.2, 18.3, 21.0], lo: 5.6, hi: 11.4, foot: [-6.4, 19.7], head: [7.0, 19.7], exit: [7.6, 16.6] } }   /* (exit: off its head, clear of the rail round the stairwell) */
};
function keep21(m) {   /* the castle keep's frame and where m is in it: its room (OUT: on the ground in the bailey; null: elsewhere), on a flight */
  const C = WORLD.pois.find(p => p.castle72); if (!C) return null;
  const o = C.castle72.o, dx = m.x - o.x, dz = m.z - o.z, c = Math.cos(o.a), s = Math.sin(o.a), x = dx * c - dz * s, z = dx * s + dz * c, h = (m.y === undefined ? o.y : m.y) - o.y, K = KEEP20;
  const inK = Math.abs(x) < K.X + K.T / 2 && Math.abs(z) < K.Z + K.T / 2, inB = Math.abs(x) < C.castle72.H - 2.5 && Math.abs(z) < C.castle72.H - 2.5;
  let fl = null; for (const k in NAV21.flights) { const F = NAV21.flights[k], B = F.box; if (x > B[0] && x < B[1] && z > B[2] && z < B[3] && h > F.lo + 0.25 && h < F.hi + 0.6) fl = k; }   /* (its top step too: in the stairwell's box)*/
  let room = null;
  if (inK) { const f = h < 2.8 ? 0 : h < K.Y2 - 2.0 ? 1 : 2; let bd = 1e9; for (const k in NAV21.rooms) { const r = NAV21.rooms[k]; if (r[0] !== f) continue; const d = Math.max(r[1] - x, x - r[2], 0) + Math.max(r[3] - z, z - r[4], 0); if (d < bd) { bd = d; room = k; } } }
  else if (inB && h < 1.5) room = 'OUT';
  return { o, x, z, h, inK, inB, room, fl };
}
function keepReach21(m, l) { const A = keep21(m.pos), B = A && keep21(l); return !!(A && B && A.room && B.room && B.inK && A.room !== B.room); }   /* (l on a floor of the keep that m can walk to) */
/* the next point for m on its way to l (t: { x, y, z }) through the keep, or null (the same room, or not in the castle) */
function nav21(m, t) {
  const A = keep21(m.pos), B = A && keep21(t); if (!A || !B || (!A.room && !A.fl) || (!A.inK && !B.inK)) return null;
  if (!B.room) B.room = 'OUT';   /* (anywhere beyond the keep: out by its nearest door first) */
  const W = p => lpt(A.o, p[0], 0, p[1]), d2 = (p, q) => hyp(p[0] - q[0], p[1] - q[1]);
  if (A.fl) { const F = NAV21.flights[A.fl], up = (B.inK ? (B.h < 2.8 ? 0 : B.h < KEEP20.Y2 - 2 ? 1 : 2) : 0) >= (A.fl === 'R' ? 2 : 1), top = A.h > F.hi - 0.25; if (up && !top && m.ai) m.ai.st21 = G.mt; return W(up ? (top ? F.exit : F.head) : F.foot); }   /* (on a stair: on to its end; st21: climbing — steerAround took the steps ahead for a wall) */
  if (A.room === B.room) return null;
  /* the shortest way room to room (by the length walked), each room entered at the last point of its doorway */
  const dist = { [A.room]: 0 }, at = { [A.room]: [A.x, A.z] }, via = {}, Q = [A.room], done = new Set();
  while (Q.length) {
    Q.sort((p, q) => dist[p] - dist[q]); const r = Q.shift(); if (done.has(r)) continue; done.add(r);
    for (const e of NAV21.edges) { const fwd = e[0] === r, bak = e[1] === r; if (!fwd && !bak) continue; const P = fwd ? e[2] : e[2].slice().reverse(), n = fwd ? e[1] : e[0];
      let c = dist[r] + d2(at[r], P[0]); for (let i = 1; i < P.length; i++) c += d2(P[i - 1], P[i]); if (n === B.room) c += d2(P[P.length - 1], [B.x, B.z]);
      if (dist[n] === undefined || c < dist[n]) { dist[n] = c; at[n] = P[P.length - 1]; via[n] = { from: r, P }; Q.push(n); } }
  }
  if (!via[B.room]) return null;
  let r = B.room; while (via[r].from !== A.room) r = via[r].from;
  { const R = NAV21.rooms[r], f0 = A.room === 'OUT' ? 0 : NAV21.rooms[A.room][0];   /* (v2.22: already inside the next room — the roof's walks overlap at its corners, where keep21 names the first: it stood on the doorway's point) */
    if (R && R[0] === f0 && A.x >= R[1] && A.x <= R[2] && A.z >= R[3] && A.z <= R[4]) { if (r === B.room) return null; const r0 = r; r = B.room; while (via[r].from !== r0) r = via[r].from; A.room = r0; } }
  /* the doorway's points in turn: the one it is going to is kept until reached (within 0.7 m); it starts again from the nearest if it strays off the leg */
  const P = via[r].P, q = [A.x, A.z], f = A.room === 'OUT' ? 0 : NAV21.rooms[A.room][0], on = p => p[2] === undefined || p[2] === f, ai = m.ai || {}, key = A.room + '>' + r;
  let k = ai.n21 && ai.n21.key === key ? ai.n21.k : -1;
  if (k > 0 && k < P.length) { const a = P[k - 1], b2 = P[k], ux = b2[0] - a[0], uz = b2[1] - a[1], L = hyp(ux, uz) || 1, ax = q[0] - a[0], az = q[1] - a[1], t = (ax * ux + az * uz) / L;
    if (t < -1.0 || Math.abs(ax * uz - az * ux) / L > 2.0) k = -1; }
  if (k < 0) { k = 0; while (k < P.length - 1 && !on(P[k])) k++; for (let i = k + 1; i < P.length; i++) if (on(P[i]) && d2(P[i], q) < d2(P[k], q)) k = i; }
  while (k < P.length - 1 && d2(P[k], q) < 0.7) k++;
  ai.n21 = { key, k }; if (P[k][2] !== undefined && P[k][2] > f) ai.st21 = G.mt;   /* (its head, a floor up: climbing) */
  return W(P[k]);
}
/* ---------- placing it all (from farms47: after the towns, the roads and the lamps; before the trees) ---------- */
function placeWar88() {
  const R = rng88(3), H = WORLD.HALF * 0.86, out = [];
  const near = (x, z, r) => WORLD.pois.some(p => p.kind !== 'sky' && hyp(p.x - x, p.z - z) < p.r + r) || WORLD.sites.some(s => hyp(s.x - x, s.z - z) < s.r + r) || FARM47.some(f => hyp(f.x - x, f.z - z) < f.r + r) || (typeof LAMP48 !== 'undefined' && LAMP48.some(l => hyp(l.x - x, l.z - z) < r));
  const onRoad = (x, z, r) => typeof ROADPTS48 !== 'undefined' && ROADPTS48.some(q => hyp(q[0] - x, q[1] - z) < r);
  const steep = (x, z, r) => { const h = terrainH(x, z); return [[r, 0], [-r, 0], [0, r], [0, -r]].some(([u, v]) => Math.abs(terrainH(x + u, z + v) - h) > r * 0.45); };
  const free = (x, z, r) => terrainH(x, z) > 1.3 && !near(x, z, r + 8) && !onRoad(x, z, r + 3) && !steep(x, z, r) && !blockedNear(x, z, r) && !out.some(q => hyp(q.x - x, q.z - z) < q.r + r + 22) && !(WORLD.craters88 || []).some(c => hyp(c.x - x, c.z - z) < c.r * 1.9 + r);
  const put = (r, fn, tries, area) => { for (let t = 0; t < (tries || 60); t++) { const A = area ? area() : [(R() * 2 - 1) * H, (R() * 2 - 1) * H], x = A[0], z = A[1]; if (!free(x, z, r)) continue; out.push({ x, z, r }); fn(x, z, R() * TAU); return true; } return false; };
  /* the craters: rubble on the rim, a shard of the other world or bones in the middle, smoke from the hottest */
  for (const c of WORLD.craters88 || []) {
    for (let k = 0; k < 14; k++) { const a = R() * TAU, d = c.r * (0.95 + R() * 0.5), x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d, s = 0.5 + R() * 1.3, y = terrainH(x, z); bAt(x, z).push().t(x, y + s * 0.2, z).ry(R() * TAU).ico(s, mixc(SCORCH88, ASH88, R()), { jit: 0.35, sy: 0.7 }).pop(); if (s > 1.2) addCol({ t: 0, x, z, r: s * 0.75, top: y + s * 0.9 }); }
    const y = terrainH(c.x, c.z);
    if (c.shard) { for (let k = 0; k < 4; k++) { const a = R() * TAU, d = k ? 1.5 + R() * 2 : 0, x = c.x + Math.cos(a) * d, z = c.z + Math.sin(a) * d, h = (k ? 3 + R() * 3 : 7 + R() * 3) * (c.r / 20); bAt(x, z).push().t(x, terrainH(x, z) - 0.6, z).ry(R() * TAU).rz(k ? -(0.3 + R() * 0.3) : 0.08).crystal(5, (k ? 0.5 : 1.1) * (c.r / 20), h, k % 2 ? [0.3, 0.1, 0.45] : VIOLET88, { e: 0.8 }).pop(); } addCol({ t: 0, x: c.x, z: c.z, r: 1.6 * c.r / 20, top: y + 5, walk: false }); smoke88(c.x, c.z, y + 0.5, 1.6); }
    else if (c.bones) { skeleton88(c.x + 1, c.z - 1, c.a, 0.8 * c.r / 20, R); smoke88(c.x + c.r * 0.4, c.z, undefined, 1); }
    else smoke88(c.x, c.z, y + 0.4, 1.3);
    for (let k = 0; k < 3; k++) { const a = R() * TAU, d = c.r * (1.2 + R() * 0.6); debris88(c.x + Math.cos(a) * d, c.z + Math.sin(a) * d, R, 4); }
  }
  /* the battlefields: a siege engine or two, a cart, the bones of a beast, graves, and what the fallen left */
  for (const f of WORLD.fields88 || []) {
    const area = () => { const a = R() * TAU, d = Math.sqrt(R()) * f.r * 0.8; return [f.x + Math.cos(a) * d, f.z + Math.sin(a) * d]; };
    put(4.5, (x, z, a) => trebuchet88(x, z, a, R), 40, area);
    if (R() < 0.6) put(4.5, (x, z, a) => trebuchet88(x, z, a, R), 40, area);
    put(3.5, (x, z, a) => cart88(x, z, a, R), 40, area);
    put(9, (x, z, a) => skeleton88(x, z, a, 1, R), 50, area);
    for (let k = 0; k < 3; k++) put(1.5, (x, z) => grave88(x, z, R), 30, area);
    for (let k = 0; k < 4; k++) { const [x, z] = area(); if (terrainH(x, z) > 1.2 && !blockedNear(x, z, 2)) smoke88(x, z, undefined, 0.8); }
    f.deb = 14;
  }
  /* ruins across the countryside */
  for (let k = 0; k < 14; k++) put(5, (x, z, a) => ruinCottage88(x, z, a, R));
  for (let k = 0; k < 6; k++) put(5, (x, z) => ruinTower88(x, z, R));
  for (let k = 0; k < 7; k++) put(8, (x, z, a) => ruinWall88(x, z, a, R));
  for (let k = 0; k < 4; k++) put(8, (x, z, a) => statue88(x, z, a, R));
  for (let k = 0; k < 4; k++) put(4.5, (x, z, a) => cart88(x, z, a, R));
  /* the strongholds: barricades and gabions outside every gate, scorch under the walls, smoke inside */
  for (const ring of (typeof PLACE854 !== 'undefined' ? PLACE854.rings : [])) {
    const p = WORLD.pois.find(q => q.name === ring.p); if (!p) continue;
    for (const g of gates14(ring)) {
      const gm = g.a, w = g.w;
      for (const sd of [-1, 1]) {
        const ga = gm + sd * (w / 2 + 3.4) / (ring.RW + 10), x = p.x + Math.cos(ga) * (ring.RW + 10), z = p.z + Math.sin(ga) * (ring.RW + 10);
        if (!blockedNear(x, z, 1.4) && terrainH(x, z) > 0.8) chevaux88(x, z, ga, R);
        const gx = p.x + Math.cos(gm + sd * (w / 2 + 1.6) / (ring.RW + 3.5)) * (ring.RW + 3.5), gz = p.z + Math.sin(gm + sd * (w / 2 + 1.6) / (ring.RW + 3.5)) * (ring.RW + 3.5);
        if (!blockedNear(gx, gz, 0.9) && terrainH(gx, gz) > 0.8) gabion88(gx, gz, R);
      }
    }
    for (let k = 0; k < 10; k++) { const a = R() * TAU, d = ring.RW + 3 + R() * 12, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d; if (terrainH(x, z) > 0.6) decal(DEC_B, x, z, 3 + R() * 4, 0.05, 0.04, 0.03, 0.42, 3, 2); }
    const H2 = WORLD.blds.filter(U => U.o && hyp(U.o.x - p.x, U.o.z - p.z) < ring.RW * 0.8);
    for (let k = 0; k < Math.min(H2.length, p.kind === 'castle' ? 3 : 1 + (R() < 0.5 ? 1 : 0)); k++) { const U = H2[Math.floor(R() * H2.length)]; smoke88(U.o.x, U.o.z, (U.o.y || terrainH(U.o.x, U.o.z)) + 7, 1.4); }
  }
  WORLD.war88 = out;
}
/* the war camps' palisades: built once the roads are there, with gaps where a road comes in (buildMarket39 left p.camp88) */
function palisade88(p, R) {
  const C = p.camp88; if (!C) return;
  const r = C.R, N = Math.round(TAU * r / 0.75), road = a => typeof ROADPTS48 !== 'undefined' && ROADPTS48.some(q => { const d = hyp(q[0] - p.x, q[1] - p.z); return Math.abs(d - r) < 4 && Math.abs(angWrap(Math.atan2(q[1] - p.z, q[0] - p.x) - a)) < 7 / r; });
  let run = null; const flush = () => { if (!run || run.n < 2) { run = null; return; } const a0 = run.a0, a1 = run.a1, am = (a0 + a1) / 2, L = (a1 - a0) * r, x = p.x + Math.cos(am) * r, z = p.z + Math.sin(am) * r; addCol({ t: 1, x, z, hw: 0.4, hd: L / 2 + 0.2, cs: Math.cos(-am), sn: Math.sin(-am), top: terrainH(x, z) + 2.6 }); run = null; };
  for (let i = 0; i < N; i++) {
    const a = i / N * TAU + C.a0, gate = C.gates.some(g => Math.abs(angWrap(a - g)) < 5 / r) || road(a), broken = R() < 0.06;
    if (gate || broken) { flush(); continue; }
    const x = p.x + Math.cos(a) * r, z = p.z + Math.sin(a) * r, y = terrainH(x, z), h = 2.3 + R() * 0.7, b = bAt(x, z);
    b.push().t(x, y - 0.3, z).ry(R() * TAU).cyl(5, 0.17, 0.15, h, R() < 0.2 ? CHAR88 : WOOD88, { vary: 0.08 }).pop(); b.push().t(x, y - 0.3 + h, z).cyl(5, 0.15, 0.01, 0.45, [0.42, 0.32, 0.22]).pop();
    if (!run) run = { a0: a, a1: a, n: 1 }; else { run.a1 = a; run.n++; } if (run.n >= 6) flush();
  }
  flush();
}
/* the small things, after the trees (placeVegetationBase's end; far away they are left out) */
function warDebris88() {
  const Q = rng88(5);
  for (const f of WORLD.fields88 || []) for (let k = 0; k < (f.deb || 12); k++) { const a = Q() * TAU, d = Math.sqrt(Q()) * f.r * 0.85, x = f.x + Math.cos(a) * d, z = f.z + Math.sin(a) * d; if (terrainH(x, z) > 1.2 && !blockedNear(x, z, 1)) debris88(x, z, Q, 5 + Math.floor(Q() * 4)); }
  for (const q of WORLD.war88 || []) if (Q() < 0.5) { const a = Q() * TAU, x = q.x + Math.cos(a) * (q.r + 3), z = q.z + Math.sin(a) * (q.r + 3); if (terrainH(x, z) > 1.2 && !blockedNear(x, z, 1)) debris88(x, z, Q, 3); }
}
//# sourceURL=game/5-world/1860_v88_world.js
