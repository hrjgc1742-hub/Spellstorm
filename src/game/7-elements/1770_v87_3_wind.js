/* ===== 1770_v87_3_wind.js · 7 Elements ===== */ 'use strict';
/* ===== Wind's looks ===== */
/* ---------- the hurricane / tornado vortex (reworked): volumetric FBM funnel sheaths + rotating logarithmic eyewall cloud decks + swirling ground inflow skirt ---------- */
const TOR19 = { NA: 48, NS: 40, DR: 22, DA: 56, q: [], prog: null, buf: null, n: 0, discProg: null, discBuf: null, discN: 0 };
/* o.L layers: [height, r0 at base, r1 at top, profile exponent, density, helical turns, streak weight, dust height, wobble, rev/sec]
   o.D optional spiral decks: [altOffset, radius, eyeFrac, density, speed, bowlDip, isGroundInflow] */
function tornado19(x, y, z, o) { if (TOR19.q.length < 16 && near18(x, z, 320)) TOR19.q.push({ x, y, z, o }); }
function initTor19() {
  TOR19.prog = PR.tor19 = mkProg(`attribute vec2 aG;uniform mat4 uVP;uniform vec3 uCam;uniform vec2 uFog;uniform vec4 uC;uniform vec4 uR;uniform vec4 uB;
varying vec3 vG;varying float vNV;varying float vF;varying float vCD;varying vec3 vN;
void main(){
  float v=aG.y,th=aG.x*6.2831853;
  float r=uR.x+(uR.y-uR.x)*pow(max(v,0.0005),uR.z);
  float w1=sin(th*3.0+v*8.0-uB.w*6.2831853),w2=sin(th*2.0-v*13.0+uB.w*12.56637);
  r*=1.0+uR.w*(0.55*w1+0.45*w2)*(0.25+0.75*sin(clamp(v,0.0,1.0)*3.14159));
  float sCurve=sin(v*4.2+uB.w*6.2831853)*0.32*v*(1.0-0.3*v);
  float sCurveZ=cos(v*3.6-uB.w*6.2831853)*0.26*v*(1.0-0.3*v);
  float b=v*v*(3.0-2.0*v);
  vec3 p=vec3(uC.x+uB.x*b+sCurve+cos(th)*r,uC.y+uC.w*v,uC.z+uB.y*b+sCurveZ+sin(th)*r);
  float dr=(uR.y-uR.x)*uR.z*pow(max(v,0.001),uR.z-1.0)/max(uC.w,0.1);
  vec3 n=normalize(vec3(cos(th),-dr,sin(th)));
  vec3 e=uCam-p;float d=length(e);
  vNV=dot(n,e/max(d,0.001));vN=n;vCD=d;vG=vec3(aG.x,v,uC.w*v);vF=1.0-smoothstep(uFog.x,uFog.y,d);
  gl_Position=uVP*vec4(p,1.0);
}`,
  FSP + `uniform vec4 uT;uniform vec4 uL;uniform vec4 uB;uniform vec4 uR;uniform vec3 uCol;uniform vec3 uDust;uniform vec3 uTop;uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uAmb;
varying vec3 vG;varying float vNV;varying float vF;varying float vCD;varying vec3 vN;
float hh(vec2 p,vec2 m){p=mod(p,m);return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float pn(vec2 p,vec2 m){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hh(i,m),hh(i+vec2(1.0,0.0),m),f.x),mix(hh(i+vec2(0.0,1.0),m),hh(i+vec2(1.0,1.0),m),f.x),f.y);}
float fbm(vec2 p,vec2 m){
  float s=0.0,amp=0.52;
  for(int i=0;i<4;i++){s+=amp*pn(p,m);p*=2.0;m*=2.0;amp*=0.5;}
  return s;
}
void main(){
  float v=vG.y,hm=vG.z;
  float twist=uL.y*pow(max(v,0.02),0.72);
  float q=vG.x+twist-uT.x;
  float warp=fbm(vec2(q*4.0,hm*0.22-uT.y*0.75),vec2(4.0,1024.0));
  float n1=fbm(vec2(q*6.0+warp*1.15,hm*0.32-uT.y*1.25),vec2(6.0,1024.0));
  float n2=fbm(vec2(q*12.0-warp*0.9,hm*0.85-uT.y*2.2),vec2(12.0,1024.0));
  float spiral=0.5+0.5*sin(6.2831853*(q*2.0+warp*0.95));
  float bands=smoothstep(0.18,0.88,spiral*0.65+n1*0.55);
  /* Proper volumetric Fresnel: soft silhouette erosion — NEVER opaque lampshade edges */
  float fc=abs(vNV);
  float edgeErode=smoothstep(0.05,0.66-0.22*n1,fc);
  edgeErode=edgeErode*edgeErode;
  float sideW=vNV<0.0?0.36:1.0;
  float isCollar=step(uR.y,uR.x*0.98);
  float vBot=mix(smoothstep(0.0,0.09,v),smoothstep(0.0,0.16,v),isCollar);
  float vTop=mix(1.0-smoothstep(0.72,1.0,v),1.0-smoothstep(0.42,0.98,v),isCollar);
  float reachMask=smoothstep(0.86-uB.z,1.0-uB.z,v);
  float camFade=smoothstep(1.2,4.4,vCD);
  float dens=(0.24+0.82*n1)*(0.45+0.55*bands)*edgeErode*sideW;
  float wisps=smoothstep(0.56,0.9,n2)*uL.z*edgeErode*(0.35+0.65*bands)*sideW;
  float fade=vBot*vTop*reachMask*camFade;
  float a=clamp((dens*uL.x+wisps*0.38)*fade,0.0,0.92);
  if(a<0.006)discard;
  vec3 n=vNV<0.0?-vN:vN;
  float nl=clamp(dot(n,uSun)*0.55+0.45,0.0,1.0);
  float dz=1.0-smoothstep(0.0,max(uL.w,0.5),hm);
  vec3 darkCore=vec3(0.15,0.18,0.24);
  vec3 body=mix(darkCore,uCol,smoothstep(0.15,0.9,n1*0.65+nl*0.45));
  body=mix(body,uDust*0.88,dz*mix(0.62,0.9,isCollar));
  body=mix(body,uTop,smoothstep(0.52,0.98,v)*0.82*(1.0-isCollar));
  float rimLight=pow(1.0-fc,2.0)*edgeErode*smoothstep(0.35,0.9,n2)*0.4;
  vec3 lit=uAmb*(0.62+0.35*nl)+uSunCol*(0.32+0.58*nl);
  vec3 c=body*lit*(0.76+0.36*bands)+mix(uAmb,uSunCol,0.5)*rimLight*0.55;
  /* subtle silver condensation streaks whipping upward */
  c=mix(c,vec3(0.84,0.89,0.93)*lit*1.05,wisps*0.42*(1.0-dz*0.65));
  /* subtle lightning glow flashing inside upper storm funnel */
  float lFlash=pow(max(0.0,sin(uT.y*9.7)*sin(uT.y*4.3+1.7)),14.0)*smoothstep(0.35,0.92,v)*(1.0-uT.w);
  c+=vec3(0.58,0.72,0.98)*lFlash*0.65*bands;
  /* Firenado mode */
  if(uT.w>0.0){
    float fHot=smoothstep(0.22,0.88,n1*0.65+bands*0.35);
    vec3 fLow=vec3(0.68,0.1,0.02),fMid=vec3(1.0,0.42,0.06),fHi=vec3(1.0,0.86,0.42),soot=vec3(0.07,0.055,0.05);
    vec3 fl=mix(fLow,mix(fMid,fHi,smoothstep(0.45,1.0,fHot)),fHot)*1.22;
    c=mix(c,mix(fl,soot,smoothstep(0.48,0.96,v)*(0.75-0.25*fHot)),uT.w);
    a=mix(a,min(0.95,a*1.2+0.08*edgeErode*fade),uT.w);
  }
  a*=uT.z*vF;
  gl_FragColor=vec4(c*a,a);
}`, ['aG']);
  /* Hurricane eyewall spiral cloud deck & ground inflow mist shader */
  TOR19.discProg = PR.tor19d = mkProg(`attribute vec2 aG;uniform mat4 uVP;uniform vec3 uCam;uniform vec2 uFog;uniform vec4 uC;uniform vec4 uB;uniform vec4 uD;
varying vec2 vP;varying float vR;varying float vF;varying float vCD;
void main(){
  float th=aG.x*6.2831853,r=aG.y;
  float rad=r*uC.w;
  float dip=-uD.y*exp(-r*r*7.5);
  float billow=sin(th*4.0+r*9.0-uB.w*6.2831853)*0.35*(1.0-r)*r*abs(uD.y+0.6);
  float topScale=uD.z>0.5?0.0:1.0;
  float gndLift=uD.z>0.5?0.62*r*r:0.0;
  vec3 p=vec3(uC.x+uB.x*topScale+cos(th)*rad,uC.y+dip+billow+gndLift,uC.z+uB.y*topScale+sin(th)*rad);
  float d=length(uCam-p);
  vP=vec2(cos(th)*r,sin(th)*r);vR=r;vCD=d;vF=1.0-smoothstep(uFog.x,uFog.y,d);
  gl_Position=uVP*vec4(p,1.0);
}`,
  FSP + `uniform vec4 uT;uniform vec4 uL;uniform vec3 uCol;uniform vec3 uDust;uniform vec3 uSunCol;uniform vec3 uAmb;
varying vec2 vP;varying float vR;varying float vF;varying float vCD;
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h2(i),h2(i+vec2(1.0,0.0)),f.x),mix(h2(i+vec2(0.0,1.0)),h2(i+vec2(1.0,1.0)),f.x),f.y);}
float fbm2(vec2 p){
  float s=0.0,amp=0.5;
  for(int i=0;i<4;i++){s+=amp*vn(p);p=mat2(0.8,-0.6,0.6,0.8)*p*2.05;amp*=0.5;}
  return s;
}
void main(){
  float r=vR,ang=atan(vP.y,vP.x);
  /* Logarithmic hurricane spiral arms */
  float swirl=ang+3.4*log(max(r,0.05))-uT.x*6.2831853;
  vec2 rotP=vec2(cos(swirl),sin(swirl))*r*4.2;
  float warp=fbm2(rotP*0.9+vec2(uT.y*0.08,-uT.y*0.06));
  float cl=fbm2(rotP*1.65+vec2(warp*1.8,-warp*1.3));
  float arm=0.5+0.5*sin(swirl*3.0+warp*4.2);
  float band=smoothstep(0.12,0.88,arm*0.58+cl*0.62);
  float eye=smoothstep(uL.x*0.45,uL.x*1.45,r+(cl-0.5)*0.11);
  float outer=1.0-smoothstep(0.38,0.98,r+(warp-0.5)*0.2);
  float camFade=smoothstep(1.2,4.8,vCD);
  float a=clamp(band*eye*outer*uL.y*uT.z*camFade*vF,0.0,0.88);
  if(a<0.006)discard;
  vec3 c;
  if(uL.z>0.5){
    /* Ground inflow dust / mist spiral skirt */
    c=mix(uDust*0.62,mix(uDust,vec3(0.76,0.8,0.82),0.38),smoothstep(0.2,0.85,cl))*(uAmb*0.75+uSunCol*0.55);
  } else {
    /* Overhead hurricane mesocyclone / eyewall spiral deck */
    vec3 deep=vec3(0.11,0.13,0.19),mid=uCol,hi=vec3(0.78,0.83,0.89);
    c=mix(deep,mix(mid,hi,smoothstep(0.42,0.95,band*0.65+cl*0.35)),smoothstep(0.15,0.92,cl*0.55+r*0.45));
    c*=(uAmb*0.78+uSunCol*0.62);
    /* Subtle storm sheet lightning inside eyewall */
    c+=vec3(0.55,0.68,0.95)*uL.w*(1.0-r)*band;
  }
  if(uT.w>0.0){
    vec3 fc=mix(vec3(0.08,0.06,0.055),vec3(0.95,0.34,0.05),smoothstep(0.35,0.95,band*(1.0-r)));
    c=mix(c,fc,uT.w*(uL.z>0.5?0.45:0.75));
  }
  gl_FragColor=vec4(c*a,a);
}`, ['aG']);
  const NA = TOR19.NA, NS = TOR19.NS, F = new Float32Array(NA * NS * 12); let n = 0;
  for (let j = 0; j < NS; j++) for (let i = 0; i < NA; i++) { const u0 = i / NA, u1 = (i + 1) / NA, v0 = j / NS, v1 = (j + 1) / NS; for (const [a, b] of [[u0, v0], [u1, v0], [u1, v1], [u0, v0], [u1, v1], [u0, v1]]) { F[n++] = a; F[n++] = b; } }
  TOR19.n = n / 2; TOR19.buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, TOR19.buf); gl.bufferData(gl.ARRAY_BUFFER, F, gl.STATIC_DRAW);
  const DA = TOR19.DA, DR = TOR19.DR, DF = new Float32Array(DA * DR * 12); let dn = 0;
  for (let j = 0; j < DR; j++) for (let i = 0; i < DA; i++) { const u0 = i / DA, u1 = (i + 1) / DA, r0 = j / DR, r1 = (j + 1) / DR; for (const [a, b] of [[u0, r0], [u1, r0], [u1, r1], [u0, r0], [u1, r1], [u0, r1]]) { DF[dn++] = a; DF[dn++] = b; } }
  TOR19.discN = dn / 2; TOR19.discBuf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, TOR19.discBuf); gl.bufferData(gl.ARRAY_BUFFER, DF, gl.STATIC_DRAW);
}
/* every funnel and hurricane cloud deck queued this frame */
hook83('draw.fx', far => {
  const Q = TOR19.q; if (!Q.length) return;
  if (!TOR19.prog) initTor19();
  noVao15(); const cc = mixc(TOD.fog, [0.36, 0.4, 0.48], 0.65);
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); gl.disable(gl.CULL_FACE);
  /* 1. Ground inflow & overhead hurricane eyewall spiral decks */
  const ud = useProg(TOR19.discProg);
  gl.uniformMatrix4fv(ud.uVP, false, VPM); gl.uniform3f(ud.uCam, cam.x, cam.y, cam.z); gl.uniform2f(ud.uFog, far * 0.36, far * 1.6);
  gl.uniform3fv(ud.uSunCol, TOD.sc); gl.uniform3fv(ud.uAmb, TOD.sk); gl.uniform3fv(ud.uDust, C18.dust); gl.uniform3fv(ud.uCol, [0.32, 0.37, 0.45]);
  gl.bindBuffer(gl.ARRAY_BUFFER, TOR19.discBuf); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
  for (const e of Q) {
    const o = e.o, sd = o.sd || 0; if (!o.D) continue;
    const flashP = o.fire > 0.2 ? 0 : Math.pow(Math.max(0, Math.sin(G.time * 13.7 + sd * 9) * Math.sin(G.time * 5.3 + sd * 4)), 14) * 0.8;
    for (const D of o.D) {
      const alt = D[0], rad = D[1], eye = D[2], dens = D[3], spd = D[4], dip = D[5], isGnd = D[6] ? 1 : 0;
      gl.uniform4f(ud.uC, e.x, e.y + alt, e.z, rad);
      gl.uniform4f(ud.uB, o.bx || 0, o.bz || 0, o.reach === undefined ? 1 : o.reach, (G.time * 0.32 + sd) % 1);
      gl.uniform4f(ud.uD, 0, dip, isGnd, 0);
      gl.uniform4f(ud.uT, (G.time * spd + sd) % 1, (G.time * 0.9 + sd * 5) % 997, o.k, o.fire || 0);
      gl.uniform4f(ud.uL, eye, dens, isGnd, isGnd ? 0 : flashP);
      gl.drawArrays(gl.TRIANGLES, 0, TOR19.discN);
    }
  }
  /* 2. Tapered volumetric funnel sheaths */
  const u = useProg(TOR19.prog);
  gl.uniformMatrix4fv(u.uVP, false, VPM); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, far * 0.36, far * 1.6);
  gl.uniform3fv(u.uSun, TOD.sun); gl.uniform3fv(u.uSunCol, TOD.sc); gl.uniform3fv(u.uAmb, TOD.sk); gl.uniform3fv(u.uDust, C18.dust); gl.uniform3fv(u.uTop, cc); gl.uniform3fv(u.uCol, [0.46, 0.51, 0.57]);
  gl.bindBuffer(gl.ARRAY_BUFFER, TOR19.buf); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 8, 0);
  for (const e of Q) { const o = e.o, sd = o.sd || 0;
    for (const L of o.L) {
      gl.uniform4f(u.uC, e.x, e.y, e.z, L[0]); gl.uniform4f(u.uR, L[1], L[2], L[3], L[8]); gl.uniform4f(u.uB, o.bx || 0, o.bz || 0, o.reach === undefined ? 1 : o.reach, (G.time * 0.37 + sd) % 1);
      gl.uniform4f(u.uT, (G.time * L[9] + sd) % 1, (G.time * 1.15 + sd * 7) % 997, o.k, o.fire || 0); gl.uniform4f(u.uL, L[4], L[5], L[6], L[7]);
      gl.drawArrays(gl.TRIANGLES, 0, TOR19.n);
    } }
  Q.length = 0;
});
DRAW66.lift78 = (E) => {
  const f = clamp(1 - E.t / E.life, 0, 1), q = E.q, top = q ? Math.max(1.5, q.pos.y - E.y + 0.6) : 2.5;
  tornado19(E.x, E.y, E.z, { k: f, sd: E.x * 0.13, D: [[0.18, 1.35, 0.2, 0.42, 1.15, 0.0, 1]], L: [[top, 0.26, 1.05, 1.35, 0.85, 1.6, 0.85, 0.6, 0.07, 1.9]] });
  if (FXR18() < 0.6 * f) { const a = fxr83(0, TAU); vp18(E.x + Math.cos(a) * 0.9, E.y + 0.2, E.z + Math.sin(a) * 0.9, -Math.sin(a) * 5.5, fxr83(3, 6), Math.cos(a) * 5.5, 0.48, 0.06, 0.02, GUST78, C18.gust, 0.72 * f, 0, 0.9, null, false, 0.07); }
};
DRAW66.gfx78 = () => {
  const P = G.player; if (!P) return;
  const one = (s, q) => { const n = gustN78(s, q); if (!n || q.state !== 'alive') return;
    const y = q.pos.y + (q.isMon ? (q.hitY || 1) : 1.0), R = q.isMon ? (q.hitR || 0.8) + 0.45 : 0.95;
    for (let i = 0; i < n; i++) {   /* a comet of wind: a bright head, a tail that thins out behind it */
      const a0 = G.time * 6.5 + i / WND78.chain.n * TAU, h = y - 0.35 + i * 0.35; let px = 0, py = 0, pz = 0;
      for (let j = 0; j <= 8; j++) { const a = a0 - j * 0.17, x = q.pos.x + Math.cos(a) * R, yy = h - 0.025 * j, z = q.pos.z + Math.sin(a) * R;
        if (j) beam(px, py, pz, x, yy, z, 0.11 * (1 - j / 10), 0.9, 1, 0.97, 0.9 * (1 - j / 11), 0, 1); else sprite(x, yy, z, 0.42, 0.85, 1, 0.95, 0.9); px = x; py = yy; pz = z; }
    }
  };
  for (const q of G.mages) if (q !== P && q.g78 && q.g78.has(P)) one(P, q);
  if (P.g78) for (const s of G.mages) if (s !== P && s.state === 'alive' && P.g78.has(s)) one(s, P);
};
DRAW66.blow88 = (E) => {   /* fanned wispy air ribbons sweeping past the foe */
  const f = clamp(1 - E.t / E.life, 0, 1);
  for (let i = 0; i < 4; i++) { const s = i - 1.5, o = s * 0.38, h = -0.35 + (i % 2) * 0.55 + 0.14 * Math.sin(E.t * 9 + i * 2.1), x = E.x - E.uz * o, z = E.z + E.ux * o, L = 1.65 + 1.15 * (1 - f);
    ori18(x - E.ux * L, E.y + h - 0.08, z - E.uz * L, x + E.ux * 0.55 - E.uz * s * 0.16, E.y + h + 0.12, z + E.uz * 0.55 + E.ux * s * 0.16, 0.14, 0.9, 1, 0.97, 0.48 * f, false, 18.08 + i * 0.21); }
};
DRAW66.dash88 = (E) => {   /* Tailwind: two arcs of wind wrapped round you as you go, curling back (v2.19: they were three straight lines) */
  const m = E.m, f = clamp(1 - Math.max(0, E.t - WND78.dash) / 0.45, 0, 1); if (!(f > 0)) return;
  const ux = m.dashX || 0, uz = m.dashZ || 0;
  for (let i = 0; i < 2; i++) { const a0 = E.sd + i * Math.PI + E.t * 14, h = 0.6 + 0.6 * i; let px = 0, py = 0, pz = 0;
    for (let j = 0; j <= 7; j++) { const a = a0 - j * 0.42, r = 0.85 + 0.06 * j, x = m.pos.x + Math.cos(a) * r - ux * j * 0.45, y = m.pos.y + h + 0.05 * j, z = m.pos.z + Math.sin(a) * r - uz * j * 0.45;
      if (j) beam(px, py, pz, x, y, z, 0.13 * (1 - j / 9), 0.92, 1, 0.97, 0.8 * f * (1 - j / 8), 0, 1); px = x; py = y; pz = z; } }
};
DRAW66.tor78 = (E) => {
  const T = WND78.tor, f = clamp(Math.min(E.t * 2, (E.dur + 0.8 - E.t) / 0.8), 0, 1); if (!(f > 0)) return;
  const R = E.R, H = T.vh, reach = clamp(0.25 + E.t / 0.9, 0, 1) * clamp((E.dur + 0.8 - E.t) / 0.5, 0, 1);
  tornado19(E.x, E.y, E.z, { k: f, fire: E.fire19 || 0, bx: E.lx19 || 0, bz: E.lz19 || 0, reach, sd: E.sd,
    D: [
      [0.65, R * 1.68, 0.14, 0.58, 0.62, 0.0, 1],     /* ground inflow dust & mist spiral skirt */
      [H * 0.78, R * 2.2, 0.22, 0.72, 0.36, 2.8, 0],  /* lower rotating wall cloud collar */
      [H * 0.88, R * 3.1, 0.19, 0.85, 0.24, 3.6, 0],  /* main hurricane eyewall spiral bands */
      [H * 0.98, R * 3.9, 0.12, 0.55, 0.14, 1.8, 0]   /* wide anvil cirrus cap */
    ],
    L: [
      [5.5, R * 0.92, R * 0.34, 0.6, 0.85, 0.85, 0.45, 5.5, 0.09, 0.88],             /* low swirling debris & dust skirt */
      [H * 0.94, 0.85 + 0.08 * R, R * 0.62, 1.85, 1.7, 2.2, 0.55, 3.5, 0.04, 1.05],  /* dense dark storm spine */
      [H, 1.3 + 0.14 * R, R * 1.12, 1.72, 1.15, 2.8, 0.85, 4.2, 0.06, 0.76],         /* main helical hurricane funnel */
      [H * 0.96, 2.2 + 0.2 * R, R * 1.6, 1.5, 0.5, 2.0, 1.0, 3.8, 0.09, 0.5]         /* wispy condensation rain sheath */
    ] });
  if ((E.fire19 || 0) > 0.2) flames19(E, E.fire19 * f, H * 0.65, E.R * 1.15);
  /* Swirling ground inflow dust puffs hugging the terrain (FBM smoke shape 7 + curl) */
  if (f > 0.1 && FXR18() < 0.95) {
    const a = fxr83(0, TAU), r = E.R * fxr83(0.4, 1.15);
    vp18(E.x + Math.cos(a) * r, E.y + fxr83(0.2, 0.95), E.z + Math.sin(a) * r, -Math.sin(a) * 8.5 - Math.cos(a) * 3.5, fxr83(0.7, 2.5), Math.cos(a) * 8.5 - Math.sin(a) * 3.5, fxr83(0.75, 1.3), fxr83(0.85, 1.4), fxr83(2.1, 3.4), C18.dust, C18.dustEnd, 0.38 * f, -0.35, 1.05, 7, true, 0, PF_CURL);
  }
  /* Fine spiral condensation mist & rainband streaks wrapping the funnel */
  if (f > 0.15) for (let i = 0; i < 2; i++) if (FXR18() < 0.78) {
    const a = fxr83(0, TAU), h = fxr83(1.0, H * 0.82), v = h / H, r = (1.2 + R * 1.1 * Math.pow(v, 1.6)) * fxr83(0.85, 1.25);
    const sp = 11 + 10 * (1 - v);
    vp18(E.x + Math.cos(a) * r, E.y + h, E.z + Math.sin(a) * r, -Math.sin(a) * sp, fxr83(2.0, 5.5), Math.cos(a) * sp, fxr83(0.28, 0.5), 0.055, 0.018, [0.84, 0.91, 0.95], [0.68, 0.78, 0.86], 0.48 * f, 0, 0.4, null, false, 0.085, 0);
  }
  if (E.n >= 3 && FXR18() < 0.6 * f) {
    const a = fxr83(0, TAU), r = E.R * fxr83(1.0, T.slowR * 1.25);
    vp18(E.x + Math.cos(a) * r, E.y + fxr83(0.4, 4.5), E.z + Math.sin(a) * r, -Math.sin(a) * 12, fxr83(0.2, 1.5), Math.cos(a) * 12, 0.42, 0.05, 0.015, [0.82, 0.9, 0.93], [0.65, 0.76, 0.84], 0.42 * f, 0, 0.35, null, false, 0.1, 0);
  }
};
/* the mini-nado: tighter soft volumetric funnel hugging the ground */
DRAW66.mini19 = (E) => {
  const f = clamp(Math.min(E.t * 6, (E.dur + 0.4 - E.t) / 0.4), 0, 1); if (!(f > 0)) return; const fi = E.fire19 || 0;
  tornado19(E.x, E.y, E.z, { k: f, fire: fi, bx: -E.ux * 1.2, bz: -E.uz * 1.2, sd: E.sd,
    D: [[0.2, 2.3, 0.16, 0.52, 0.9, 0.0, 1], [6.0, 3.1, 0.18, 0.45, 0.55, 0.5, 0]],
    L: [[1.6, 1.85, 0.72, 0.65, 0.78, 0.65, 0.35, 1.6, 0.1, 0.9], [6.2, 0.36, 1.9, 1.65, 1.35, 2.0, 0.75, 2.2, 0.07, 1.35]] });
  if (FXR18() < 0.85 * f) { const a = fxr83(0, TAU); vp18(E.x + Math.cos(a) * 1.3, E.y + 0.2, E.z + Math.sin(a) * 1.3, -Math.sin(a) * 6 - E.ux * 4, fxr83(0.8, 2.6), Math.cos(a) * 6 - E.uz * 4, 0.6, 0.5, 1.25, C18.dust, C18.dustEnd, 0.38 * f, -0.4, 1.2, 7, true, 0, PF_CURL); }
  if (fi > 0.2) flames19(E, fi * f, 6.2, 1.8);
};
/* a firenado's flames: embers whirled up its body (its light: lights9) */
function flames19(E, k, H, R) {
  for (let i = 0; i < 2; i++) if (FXR18() < k) { const a = fxr83(0, TAU), h = fxr83(0.2, 0.8) * H, r = R * (0.35 + 0.6 * h / H); part(E.x + Math.cos(a) * r, E.y + h, E.z + Math.sin(a) * r, -Math.sin(a) * 7, fxr83(3, 7), Math.cos(a) * 7, fxr83(0.5, 0.9), 0.35, 0.05, C18.ember[0], C18.ember[1], C18.ember[2], 0.9 * k, -1, 0.4); }
}
DRAW66.rock78 = (R) => {   /* dust trail behind flung rock + subtle shrinking ground telegraph mark */
  if (FXR18() < 0.5) part(R.x, R.y, R.z, 0, 0, 0, 0.35, 0.18, 0.06, 0.62, 0.56, 0.48, 0.5, 0, 0);
  const f = clamp(R.t / WND78.tor.rockT, 0, 1);
  if (f > 0.08 && f < 0.98 && see66(R.x1, R.z1, 160)) {
    const r = WND78.tor.rockR * (1.25 - 0.8 * f);
    if (RINGQ15.length + 8 <= 400) RINGQ15.push(R.x1, R.y1 + 0.09, R.z1, r, 0.85, 0.82, 0.72, 0.35 + 0.4 * f);
  }
};
/* the soft wind of the barrier, a passive: a thin streak of air now and then */
DRAWM66.push(m => {
  if (m.isMon || m.state !== 'alive' || m.dist > 60 || !windR88(m) || FXR18() > 0.22) return;
  const a = fxr83(0, TAU), r = fxr83(0.8, 1.2), h = fxr83(0.3, 1.7), x = m.pos.x + Math.cos(a) * r, z = m.pos.z + Math.sin(a) * r, b = a + 0.9;
  beam(x, m.pos.y + h, z, m.pos.x + Math.cos(b) * r, m.pos.y + h + 0.15, m.pos.z + Math.sin(b) * r, 0.04, 0.92, 1, 0.97, 0.5, 0, 1);
});
/* solid things: the grass of the barrier, leaves under a foe thrown up, the tornado's rocks, rocks in flight */
SOLID15.push(far => {
  if (!G.p66 || !G.mages) return;
  for (const m of G.mages) {   /* the barrier's grass: eight blades drifting round you, each at its own height and pace */
    if (m.isMon || m.state !== 'alive' || m.dist > Math.min(far, 70) || !windR88(m)) continue;
    const s0 = String(m.id || '').length * 1.7 + (m.seat || 0);
    for (let i = 0; i < 8; i++) { const w = 0.55 + 0.12 * ((i * 7) % 5), a = G.time * w * (i % 2 ? 1 : 0.8) + s0 + i * 1.05, r = 0.85 + 0.25 * Math.sin(G.time * 0.7 + i * 1.9), h = 0.3 + 0.22 * i + 0.12 * Math.sin(G.time * 1.3 + i * 2.3);
      instYaw15('leaf', m.pos.x + Math.cos(a) * r, m.pos.y + h, m.pos.z + Math.sin(a) * r, 0.34 + 0.05 * (i % 3), a + 1.6, 0.9 + 0.4 * Math.sin(G.time + i), G.time * 0.9 + i, i % 3 ? GRASS88 : [0.54, 0.78, 0.38], 0.08); }
  }
  for (const E of G.p66) {
    if (hyp((E.x || 0) - cam.x, (E.z || 0) - cam.z) > far) continue;
    if (E.k === 'mini19') { const f = clamp(Math.min(E.t * 6, (E.dur + 0.4 - E.t) / 0.4), 0, 1); for (let i = 0; i < 6; i++) { const u = ((E.t * 1.6 + i / 6) % 1), a = E.t * 11 + i * 1.05, r = 0.45 + 1.4 * u; instYaw15('leaf', E.x + Math.cos(a) * r, E.y + 0.2 + u * 5.5, E.z + Math.sin(a) * r, 0.4 * f, a + 1.6, 0.7, E.t * 6 + i, (E.fire19 || 0) > 0.5 ? [0.25, 0.16, 0.1] : [0.55, 0.8, 0.42]); } }   /* (leaves caught up in it — charred in a firenado) */
    else if (E.k === 'lift78') { const f = clamp(1 - E.t / E.life, 0, 1), q = E.q, top = q ? Math.max(1.2, q.pos.y - E.y + 1.2) : 2; for (let i = 0; i < 5; i++) { const u = ((E.t * 1.4 + i / 5) % 1), a = E.t * 9 + i * 1.26, r = 0.35 + 0.75 * u; instYaw15('leaf', E.x + Math.cos(a) * r, E.y + 0.2 + u * top, E.z + Math.sin(a) * r, 0.36 * f, a + 1.6, 0.7, E.t * 6 + i, [0.55, 0.8, 0.42]); } }
    else if (E.k === 'tor78') {   /* swirling debris hugging the true funnel radius — smaller varied rocks and torn leaves */
      const T = WND78.tor, f = clamp(Math.min(E.t * 2, (E.dur + 0.8 - E.t) / 0.8), 0, 1); if (f <= 0) continue;
      for (const k of E.rocks) { const hh = 0.35 + k.h * T.vh * 0.72, v = hh / T.vh, a = G.time * (k.w * (1.3 - 0.5 * v)) + k.p, r = (0.9 + E.R * 0.78 * Math.pow(v, 1.45)) * (0.72 + 0.45 * k.r) * (0.9 + 0.1 * Math.sin(G.time * 1.7 + k.b)), y = E.y + hh + 0.35 * Math.sin(G.time * 2.1 + k.b);
        const sz = (k.k === 'leaf' ? k.s * 1.15 : k.s * 0.62) * f;
        instYaw15(k.k, E.x + Math.cos(a) * r, y, E.z + Math.sin(a) * r, sz, a * 2 + k.tilt, G.time * k.sq * 2.1 + k.tilt, k.b, k.k === 'leaf' ? [0.44, 0.56, 0.28] : ROCK78, 0, 1, 0.55 + 0.45 * k.sq, 1); }
    }
    else if (E.k === 'rock78') instYaw15('rock', E.x, E.y, E.z, E.s || 0.45, G.time * 6 + E.sp, G.time * 4, 0, ROCK78);
  }
});

/* ---------- the HUD: Twin Gale's store of dashes (two pips on the right click's button) ---------- */
function rPips88(p, x, y, S) {
  if (windR88(p) < 3) return;
  const W = twin88(p);
  for (let i = 0; i < WND78.ch.n; i++) { const cx = x + S - 10 - i * 11, cy = y + 10, on = i < W.n; hx.beginPath(); hx.arc(cx, cy, 4, 0, TAU); hx.fillStyle = on ? 'rgba(200,255,235,0.95)' : 'rgba(0,0,0,0.55)'; hx.fill(); hx.lineWidth = 1.2; hx.strokeStyle = 'rgba(120,230,200,0.9)'; hx.stroke(); }
}

//# sourceURL=game/7-elements/1770_v87_3_wind.js
