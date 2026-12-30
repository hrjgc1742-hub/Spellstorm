/* ===== 1030_v76_the-mana-shield-as-a.js · 6 Spell Engine ===== */ 'use strict';
/* ===== The mana shield as a bubble ===== */
const BUB76 = { back: 15, form: 0.5, gone: 0.45, R: 1.12, far: 75, cap: 64 };   /* (a round sphere, it was stretched 18% tall — R 0.95 x 1.18 high; now 1.12 every way) */
const VS_BUB76 = `
attribute vec3 aPos;attribute vec4 iPos;attribute vec4 iPar;attribute vec4 iHit;attribute vec4 iCol;
uniform mat4 uVP;
varying vec3 vN;varying vec3 vW;varying vec4 vPar;varying vec4 vHit;varying vec4 vCol;varying float vRad;
void main(){vN=aPos;vec3 p=iPos.xyz+aPos*iPos.w;vW=p;vPar=iPar;vHit=iHit;vCol=iCol;vRad=iPos.w;gl_Position=uVP*vec4(p,1.0);}`;
const FS_BUB76 = FSP + `
uniform vec3 uCam;
varying vec3 vN;varying vec3 vW;varying vec4 vPar;varying vec4 vHit;varying vec4 vCol;varying float vRad;
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float h1(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}
vec2 cells(vec3 p){vec3 i=floor(p);vec3 f=fract(p);float d1=8.0;float d2=8.0;vec3 c1=i;
for(int z=-1;z<=1;z++){for(int y=-1;y<=1;y++){for(int x=-1;x<=1;x++){vec3 g=vec3(float(x),float(y),float(z));vec3 r=g+h3(i+g)-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;c1=i+g;}else if(d<d2){d2=d;}}}}
return vec2(sqrt(d2)-sqrt(d1),h1(c1));}
void main(){
vec3 N=normalize(vN);vec3 V=normalize(uCam-vW);float fr=pow(1.0-abs(dot(N,V)),2.6);
float crack=vPar.x;float fl=vPar.y;float seed=vPar.z;float vis=vPar.w;
float sd=fract(seed);vec2 c=vec2(1.0,0.0);float cr=0.0;
if(crack>0.01||vis<0.999){c=cells(N*2.4+vec3(sd*7.1,sd*3.3,sd*5.7));if(c.y>vis)discard;cr=(1.0-smoothstep(0.015,0.06,c.x))*step(c.y,crack*1.25)*(0.35+0.65*crack);}
if(crack>0.45){vec2 c2=cells(N*5.5+vec3(sd*2.9,sd*8.3,sd*1.7));cr=max(cr,(1.0-smoothstep(0.01,0.045,c2.x))*step(c2.y,(crack-0.45)*1.6)*0.7*crack);}
float ang=acos(clamp(dot(N,normalize(vHit.xyz+vec3(0.0001))),-1.0,1.0));float age=vHit.w;
float dr1=(ang-age*4.5)*5.0,dr2=(ang-age*3.1)*2.6;
float rip=age<1.0?exp(-(dr1*dr1))*exp(-age*4.0)+exp(-ang*ang*24.0)*exp(-age*9.0):0.0;
float ab=vCol.a;float lit=age<1.2?ab*exp(-ang*ang*14.0)*exp(-age*5.5):0.0;float wav=age<1.6?ab*exp(-(dr2*dr2))*exp(-age*2.4):0.0;float soak=age<1.2?ab*0.22*exp(-age*3.5):0.0;
rip*=1.0-0.75*ab;
float rim=vis<0.999?(1.0-smoothstep(0.0,0.08,vis-c.y))*0.8:0.0;
float own=step(1.5,seed);
float wisp=0.72+0.28*sin(N.x*7.3+N.z*6.1+sd*19.0)*cos(N.y*5.7-N.x*4.3+sd*11.0)+0.16*sin(N.z*13.0+N.y*11.0-sd*7.0);
float gFade=vRad>2.5?smoothstep(-0.72,-0.12,N.y):1.0;
float base=(0.01+0.15*fr*wisp)*(1.0-0.55*own)+0.1*fl;
float ex=lit*0.9+wav*0.55+soak;
float a=clamp(base+cr*0.5+rip*0.45+rim+ex,0.0,0.9)*gFade*(1.0-smoothstep(55.0,75.0,length(uCam-vW)));
vec3 hc=vCol.rgb;
vec3 col=vec3(0.62,0.86,1.0)*base+vec3(0.88,0.96,1.0)*(cr*0.5+rim)+vec3(0.75,0.9,1.0)*rip*0.45+mix(hc,vec3(1.0),0.55)*lit*0.9+hc*(wav*0.55+soak);
gl_FragColor=vec4(col*(a/max(0.001,base+cr*0.5+rip*0.45+rim+ex)),a);}`;
let BUBP76 = null, BUBM76 = null;
/* the sphere (unit radius, 24 x 16) and its instance buffer */
function initBub76() {
  if (BUBM76) return BUBM76;
  BUBP76 = mkProg(VS_BUB76, FS_BUB76, ['aPos', 'iPos', 'iPar', 'iHit', 'iCol']);
  const v = [], S = 24, R = 16, P = (i, j) => { const th = j / R * Math.PI, ph = i / S * TAU; return [Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)]; };
  for (let j = 0; j < R; j++) for (let i = 0; i < S; i++) { const a = P(i, j), b = P(i + 1, j), c = P(i + 1, j + 1), d = P(i, j + 1); v.push(...a, ...b, ...c, ...a, ...c, ...d); }
  const M = { n: v.length / 3, d: new Float32Array(BUB76.cap * 16), k: 0, vb: gl.createBuffer(), ib: gl.createBuffer(), vao: gl.createVertexArray() };
  gl.bindVertexArray(M.vao); vaoOn15 = M.vao;
  _bb15(gl.ARRAY_BUFFER, M.vb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.STATIC_DRAW); _eva15(0); _vap15(0, 3, gl.FLOAT, false, 12, 0);
  _bb15(gl.ARRAY_BUFFER, M.ib); gl.bufferData(gl.ARRAY_BUFFER, M.d.byteLength, gl.DYNAMIC_DRAW);
  for (let i = 1; i < 5; i++) { _eva15(i); _vap15(i, 4, gl.FLOAT, false, 64, (i - 1) * 16); gl.vertexAttribDivisor(i, 1); }   /* (+ the hit's colour) */
  noVao15();
  return (BUBM76 = M);
}
function bub76(m) { return m.bub76 || (m.bub76 = { seed: FXR18(), hitT: -9, hx: 0, hy: 1, hz: 0, fl: 0, breakT: -9, formT: -9, cr: 0.75, cg: 0.9, cb: 1, ab: 0 }); }   /* (the look's own dice — the bubble's look never moved the match's; and the colour of the hit it soaked) */
/* a hit the bubble took (applyHit): a ripple where it struck; Breaker shatters a few flakes off it */
function bubHit76(t, x, y, z, amt, F) {
  const B = bub76(t), cy = t.pos.y + 1;
  let dx = (x === undefined ? t.pos.x + Math.sin(t.yaw || 0) : x) - t.pos.x, dy = (y === undefined ? cy : y) - cy, dz = (z === undefined ? t.pos.z + Math.cos(t.yaw || 0) : z) - t.pos.z;
  const l = hyp3(dx, dy, dz) || 1; B.hx = dx / l; B.hy = dy / l; B.hz = dz / l;
  if (G.time - B.hitT > 0.06) B.hitT = G.time;
  B.fl = Math.min(1, B.fl + amt / 25 + (F && F.brk ? 0.5 : 0));
  if (F && F.brk && t.dist < 90) { const px = t.pos.x + B.hx * BUB76.R, py = cy + B.hy * BUB76.R, pz = t.pos.z + B.hz * BUB76.R; look83(() => { for (let i = 0; i < 5; i++) instFlake76(px, py, pz, B.hx, B.hz); }); }   /* (the look dice) */
}
/* Breaker's flakes: the shard shape, tumbling off and falling (fx15: a short-lived instanced effect) */
function instFlake76(x, y, z, nx, nz) {
  const vx = nx * rnd(2, 4) + rnd(-1.5, 1.5), vy = rnd(1, 3), vz = nz * rnd(2, 4) + rnd(-1.5, 1.5), r0 = rnd(0, TAU), c = [0.75, 0.92, 1];
  fx15(0.5, (e, k) => instYaw15('shard', x + vx * k * 0.5, y + vy * k * 0.5 - 2.5 * k * k, z + vz * k * 0.5, 0.1 * (1 - k), r0 + k * 9, r0, 0, c, 1.1), { x, z });
}
/* drained: it shatters (its cells drop away, the shader) and drifts off as mist; back whole in 15 s */
function bubBreak76(t) {
  const B = bub76(t); B.breakT = G.time; t.bubOff76 = G.time + BUB76.back * (hasPerk25(t, 'cape', 'mend') ? PK25.mend : 1);
  if (t.dist > 110) return;
  look83(() => { const cy = t.pos.y + 1;
  for (let i = 0; i < 26; i++) { const u = rnd(-1, 1), th = rnd(0, TAU), s = Math.sqrt(1 - u * u), dx = Math.cos(th) * s, dz = Math.sin(th) * s, R = BUB76.R; part(t.pos.x + dx * R, cy + u * R, t.pos.z + dz * R, dx * rnd(0.6, 1.6), u * 0.8 + rnd(0.2, 0.7), dz * rnd(0.6, 1.6), rnd(0.9, 1.5), rnd(0.25, 0.4), rnd(0.7, 1.1), 0.8, 0.92, 1, 0.22, -0.3, 1.8, 1); } });   /* (the shatter is only seen — the look dice: it rolled the match's, only when the camera was near, so where you looked…) */
}
/* the bubble comes back (updateStatus): 15 s after it broke, or at once with a new cape */
function bubTick76(m) {
  if (!m.bubOff76) return;
  if (m.shield > 0.5) { m.bubOff76 = 0; bub76(m).formT = G.time; return; }   /* (a new cape's shield came charged) */
  if (G.time < m.bubOff76) return;
  m.bubOff76 = 0; if (!(m.shieldMax > 0) || m.state !== 'alive') return;
  m.shield = m.shieldMax * fracCap98(m); bub76(m).formT = G.time;   /* (cracked by Light's Fracture, it comes back at 70%) */
  if (m.isPlayer) G.bubFormFx99 = G.time;
  if (m.isPlayer || m.dist < 60) sfx('ward', m.pos);
}
function bubDown76(m) { return m.bubOff76 > G.time; }
/* every mage's bubble near you, one draw (the see-through pass: transPass15) */
function drawBub76() {
  const M = initBub76(); let n = 0; const d = M.d;
  for (const m of G.mages) {
    if (m.isMon || !(m.shieldMax > 0) || m.state !== 'alive' || n >= BUB76.cap) continue;
    const dx = m.pos.x - cam.x, dz = m.pos.z - cam.z; if (dx * dx + dz * dz > BUB76.far * BUB76.far) continue;
    const B = bub76(m), gone = G.time - B.breakT;
    let vis = 1, crack;
    if (m.shield > 0.5) { crack = clamp(1 - m.shield / m.shieldMax, 0, 1); vis = clamp((G.time - B.formT) / BUB76.form, 0, 1); }
    else if (gone < BUB76.gone) { crack = 1; vis = 1 - gone / BUB76.gone; }
    else continue;
    B.fl = Math.max(0, B.fl - 0.05);
    const o = n * 16; n++;
    d[o] = m.pos.x; d[o + 1] = m.pos.y + 1; d[o + 2] = m.pos.z; d[o + 3] = BUB76.R;
    d[o + 4] = crack; d[o + 5] = B.fl; d[o + 6] = B.seed + (m.isPlayer ? 2 : 0); d[o + 7] = Math.max(0.001, vis);
    d[o + 8] = B.hx; d[o + 9] = B.hy; d[o + 10] = B.hz; d[o + 11] = G.time - B.hitT;
    d[o + 12] = B.cr; d[o + 13] = B.cg; d[o + 14] = B.cb; d[o + 15] = B.ab;
  }
  for (const D of DOME25) {   /* a Ward Totem's dome is a great bubble round the totem (0395) */
    if (n >= BUB76.cap) break; const dx = D.x - cam.x, dz = D.z - cam.z; if (dx * dx + dz * dz > BUB76.far * BUB76.far) continue;
    const o = n * 16; n++;
    d[o] = D.x; d[o + 1] = D.y; d[o + 2] = D.z; d[o + 3] = D.r * clamp(D.t / 0.35, 0.15, 1); d[o + 4] = 0; d[o + 5] = D.fl; d[o + 6] = D.seed; d[o + 7] = Math.max(0.001, clamp((D.life - D.t) / 0.5, 0, 1));
    d[o + 8] = D.hx; d[o + 9] = D.hy; d[o + 10] = D.hz; d[o + 11] = G.time - D.hitT; d[o + 12] = D.cr; d[o + 13] = D.cg; d[o + 14] = D.cb; d[o + 15] = D.ab;
  }
  if (!n) return;
  noVao15(); gl.useProgram(BUBP76.p); curProg = BUBP76;
  gl.uniformMatrix4fv(BUBP76.u.uVP, false, VPM); gl.uniform3f(BUBP76.u.uCam, cam.x, cam.y, cam.z);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.enable(gl.DEPTH_TEST); gl.depthMask(false); gl.enable(gl.CULL_FACE);
  _bb15(gl.ARRAY_BUFFER, M.ib); gl.bufferSubData(gl.ARRAY_BUFFER, 0, d.subarray(0, n * 16));
  gl.bindVertexArray(M.vao); vaoOn15 = M.vao;
  gl.drawArraysInstanced(gl.TRIANGLES, 0, M.n, n);
  noVao15(); gl.disable(gl.CULL_FACE);
}
//# sourceURL=game/6-spells/1030_v76_the-mana-shield-as-a.js
