/* ===== 0040_v83_the-game-as-one-system.js · 1 Core ===== */ 'use strict';
/* ===== the game as one system ===== */
const HOOK83 = Object.create(null);
function hook83(pt, fn) { (HOOK83[pt] || (HOOK83[pt] = [])).push(fn); return fn; }
function run83(pt, a, b) { const L = HOOK83[pt]; if (L) for (let i = 0; i < L.length; i++) L[i](a, b); }
/* the points — who calls them → who joins today */

/* ---------- SCENE83: what the frame steps ---------- */
function scene83() { return G.state === 'menu' ? 'menu' : G.state === 'prev' ? 'prev' : inGame() && !G.paused ? 'match' : 'still'; }
const SCENES83 = {
  /* the lobby's camera, the flags in the wind */
  menu(dt) { look83(menuCam, dt); look83(menu69, dt); },
  /* the match, step by step, then the camera — only seen: its shake rolls the look dice (DICE83) */
  match(dt, gdt) {
    if (ADM99.slow !== 1) gdt *= ADM99.slow;   /* (Admin's slow motion and endless mana: 2230) */
    if (ADM99.infMana && G.player) G.player.mana = G.player.maxMana;
    update(gdt); look83(updateCamera, gdt);
  },
  /* the spell preview: its script, then the game's own step (0720) */
  prev(dt, gdt) { prevTick57(gdt); update(gdt); },
  /* paused: the picture is drawn, nothing moves */
  still() {},
};

/* ---------- KEYS83: one door for the keyboard ---------- */
const SCREENS83 = ['window', 'lobby'];   /* on top first: Settings, then the menu */
const SCR83 = {};
function screen83(name, open, key) { SCR83[name] = { open, key }; }   /* a screen joins: when it is open, and what it does with a key */
const FOC83 = {};
function focusSave83(k) { const a = document.activeElement; if (a && a !== document.body && a.focus) FOC83[k] = a; }
function focusBack83(k) { const a = FOC83[k]; delete FOC83[k]; if (a && a.isConnected && a.offsetParent !== null && a.focus) try { a.focus(); } catch (x) { /* not focusable */ } }
function trapTab83(e) {
  if (e.code !== 'Tab' || e.ctrlKey || e.altKey || e.metaKey) return false;
  let dlg = null;
  for (const id of ['papText89', 'settings', 'equip', 'pause', 'end']) { const el = document.getElementById(id); if (el && !el.classList.contains('hidden')) { dlg = el; break; } }
  if (!dlg) return false;
  const list = Array.from(dlg.querySelectorAll('button:not([disabled]), input:not([disabled]):not([type="hidden"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(el => el.offsetParent !== null);
  if (!list.length) return false;
  const first = list[0], last = list[list.length - 1], cur = document.activeElement;
  if (e.shiftKey) { if (cur === first || !dlg.contains(cur)) { e.preventDefault(); last.focus(); } }
  else if (cur === last || !dlg.contains(cur)) { e.preventDefault(); first.focus(); }
  return true;
}
function door83(e) {
  if (G.building78) return;   /* (nothing while the loading screen builds — an island when you board) */
  if (trapTab83(e)) return;
  if (e.target && e.target.closest && e.target.closest('input,textarea,select,[contenteditable="true"]') && !/^(Escape|Enter|NumpadEnter)$/.test(e.code)) return;   /* (typing in a field: the key is the field's — only Esc and Enter reach the screen) */
  for (const n of SCREENS83) { const S = SCR83[n]; if (S && S.open()) { S.key(e); return; } }   /* the screen on top keeps keys from the screens and match under it */
  matchKey83(e);                                                                               /* otherwise the match's input */
}
addEventListener('keydown', door83);

/* ---------- JOBS83: background work in the time the frame has left ---------- */
const JOBS83 = [];
let jobsSkip83 = 0;
function job83(fn) { JOBS83.push(fn); }
function jobs83(t0) {   /* (frame, after drawing: only spend spare budget, forcing one after 8 skipped frames so work cannot starve) */
  if (!JOBS83.length) { jobsSkip83 = 0; return; }
  if (performance.now() - t0 >= 16 && jobsSkip83 < 8) { jobsSkip83++; return; }
  jobsSkip83 = 0;
  let n = 0;
  while (JOBS83.length && (n++ === 0 || performance.now() - t0 < 16)) { const f = JOBS83.shift(); try { f(); } catch (e) { console.error(e); } }
}

/* ---------- DICE83: the match's dice are its own ---------- */
/* What happens in a match rolls Math.random */
function look83(fn, a, b) { const R0 = Math.random; Math.random = FXR18; try { return fn(a, b); } finally { Math.random = R0; } }
const fxr83 = (a, b) => a + FXR18() * (b - a);

/* ---------- SAVE83: what you keep is written when the page is hidden or closes ---------- */
function save83(final) { try { run83('page.hide', final); } catch (e) { console.error(e); } }
addEventListener('pagehide', e => save83(!e.persisted));   /* (persisted: the page may come back as it was — not final) */
document.addEventListener('visibilitychange', () => {
  const hid = document.visibilityState === 'hidden';
  if (hid) {
    save83(false);
    if (typeof acc83 !== 'undefined') acc83 = 0;
    if (typeof keys !== 'undefined') for (const k in keys) keys[k] = false;
    if (typeof mouse !== 'undefined') { mouse.l = false; mouse.r = false; }
    if (typeof togglePause === 'function' && typeof inGame === 'function' && inGame() && !G.paused && !G.endShown && G.state !== 'dead' && G.state !== 'won') togglePause(true);
  } else {
    if (typeof acc83 !== 'undefined') acc83 = 0;
    if (typeof lastT !== 'undefined') lastT = performance.now();
  }
  hush83(hid);
});
/* a saved setting is kept in range; legacy graphics/effects keys are intentionally ignored. */
function optRange83(k) { return { sens: [0.3, 2.5], sfxVol: [0, 1], ambVol: [0, 1], aim: [0, ASSIST.length - 1], wx: [0, 4], bag: [0, 2], gearHud: [0, 2], rm: [0, 1], shake: [0, 1], flash: [0, 1], cvd: [0, 3], cvdStr: [0, 1], hudSc: [0.75, 1.35] }[k] || [0, 1]; }
function optVal83(k, v) { const R = optRange83(k); v = clamp(v, R[0], R[1]); return k === 'sens' || k === 'sfxVol' || k === 'ambVol' || k === 'shake' || k === 'flash' || k === 'cvdStr' || k === 'hudSc' ? v : Math.round(v); }

/* ---------- GPU83: what the graphics card cannot draw is switched off, and said once ---------- */
const OFF83 = {};
function gfxOff83(k) {   /* 'shadow' · 'glow' · 'part' (a shader of something else) */
  if (OFF83[k]) return; OFF83[k] = true;
  if (k === 'shadow') { SHD.ok = false; SHD.on = false; } else if (k === 'glow') PP.ok = false;
  toast(k === 'shadow' ? 'Sun shadows are off: your graphics card could not draw them' : k === 'glow' ? 'Glow is off: your graphics card could not draw it' : 'Part of the picture could not be drawn: your graphics card could not build one of its shaders');
}
function gpuFail83(P) {   /* (tells, the first time three.js uses a program that did not build) */
  const is = q => !!q && q.p === P;
  if (is(PR.shadow)) gfxOff83('shadow'); else if (is(PR.bright) || is(PR.blur) || is(PR.comp)) gfxOff83('glow');
  else if (is(TH56.pr)) TH56.bad = true;   /* (the Wardrobe shows its pieces without pictures) */
  else gfxOff83('part');
}
gl.onBadProgram = gpuFail83;

/* ---------- SOUND83: the sound follows the scene ---------- */
function sound83(sc) {   /* (frame) the match's wind, storm and rain: full in the match, low while it stands still, none in the lobby */
  const A = SFX, k = (sc === 'match' ? 1 : sc === 'still' ? 0.3 : 0) * A.ambVol; if (!A.amb || A.ambK === k) return;
  A.ambK = k; A.amb.gain.setTargetAtTime(k, A.ctx.currentTime, 0.2);
}
function hush83(hidden) {   /* a hidden tab: the browser stops the game, so its sound stops too, and comes back with it */
  const C = SFX.ctx; if (!C) return;
  if (hidden && C.state === 'running') { SFX.hush83 = true; const r = C.suspend(); if (r && r.catch) r.catch(() => {}); }
  else if (!hidden && SFX.hush83) { SFX.hush83 = false; const r = C.resume(); if (r && r.catch) r.catch(() => {}); }
}


const FSP = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';
/* a mage's vertex may hang from two bones (NBONE855 of them: 0300 lists them) */
const NBONE855 = 27;
const CRISP24 = 0.16;   /* (a cell whose corners differ by more than this in a channel is one colour: MB.grid in a mage's build) */
/* jointed cloth (v2.24): no free cloth — a garment bends where the body does: the skirt's panels at the belt and at the knee line (the same height whatever its length), a cloak on those joints too (1620, 1010) */
const JNT24 = { on: true, knee: 0.45, soft: 0.5, band: 0.06, lowMax: 0.8, elbow: 1.02, sh: 1.34 };   /* (knee: m above the feet; elbow..sh: where a cloak's side goes with the arm; soft: how much of the upper section's tilt the lower keeps; band: a cloak's blend across a joint line, m) */
const SKIN855 = 'float s9=-aSway-1.0;float r9=floor(s9/32.0+0.001);float w9=floor(r9/32.0+0.001)/64.0;M=uBones[int(s9-32.0*r9+0.5)];if(w9>0.0)M=M*(1.0-w9)+uBones[int(r9-32.0*floor(r9/32.0+0.001)+0.5)]*w9;';   /* (base 32 — 18 bones, 16/17 the shoulders' sockets) */
const VS_WORLD = `
attribute vec3 aPos;attribute vec3 aNor;attribute vec4 aCol;attribute float aSway;
uniform mat4 uVP;uniform mat4 uModel;uniform float uTime;uniform vec3 uCam;uniform vec2 uFog;uniform mat4 uLVP;uniform mat4 uBones[`+NBONE855+`];uniform vec4 uGust[4];uniform float uGustN;
varying vec3 vNor;varying vec4 vCol;varying float vFog;varying float vY;varying float vSw;varying float vCD;varying vec3 vW;varying vec4 vLS;
void main(){
  mat4 M=uModel;float sw=aSway;if(aSway<-0.5){`+SKIN855+`sw=0.0;}
  vec4 wp=M*vec4(aPos,1.0);vSw=sw;
  if(sw>0.0){float t=uTime*1.6+wp.x*0.11+wp.z*0.07;wp.x+=sin(t)*sw*0.3;wp.z+=cos(t*0.83)*sw*0.22;
    for(int i=0;i<4;i++){if(float(i)>=uGustN)break;vec2 gd=wp.xz-uGust[i].xy;float gq=length(gd),gk=uGust[i].w*(1.0-smoothstep(0.0,uGust[i].z,gq));if(gk>0.0)wp.xz+=gd/max(gq,0.5)*gk*sw*(0.9+0.35*sin(uTime*7.0+gq*0.8));}}   /* v89: gusts (WorldFX) */
  vNor=(M*vec4(aNor,0.0)).xyz;vCol=aCol;vY=wp.y;vW=wp.xyz;
  vec3 sn=length(vNor)>0.001?normalize(vNor):vec3(0.0,1.0,0.0);
  vLS=uLVP*vec4(wp.xyz+sn*0.13,1.0);
  vCD=length(wp.xyz-uCam);float hk=clamp((uCam.y-45.0)/160.0,0.0,1.0);
  float dF99=smoothstep(uFog.x*(1.0+hk*1.4),uFog.y*(1.0+hk*1.4),vCD);
  float hF99=exp(-max(0.0,wp.y+0.5)*0.085)*smoothstep(26.0,210.0,vCD)*0.36*(1.0-hk*0.65);
  vFog=clamp(max(dF99,hF99+dF99*hF99*0.25),0.0,1.0);
  gl_Position=uVP*wp;
}`;
const FS_WORLD = FSP + `
uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uSky;uniform vec3 uGnd;uniform vec3 uFogCol;uniform vec3 uCam;
uniform vec3 uTint;uniform vec3 uEmit;uniform float uAlpha;uniform float uDet;uniform float uStory;uniform float uWet;
uniform sampler2D uShadow;uniform vec4 uShP;uniform vec4 uLP[8];uniform vec4 uLC[8];uniform float uLN;
varying vec3 vNor;varying vec4 vCol;varying float vFog;varying float vY;varying float vSw;varying float vCD;varying vec3 vW;varying vec4 vLS;
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(h21(i),h21(i+vec2(1.0,0.0)),f.x),mix(h21(i+vec2(0.0,1.0)),h21(i+vec2(1.0,1.0)),f.x),f.y);}
/* (surface detail: level ground mottled; upright grey stone in courses of blocks (not light plaster or snow: v74); the rest softly mottled) */
float detail(vec3 n,vec3 b){
  float mx=max(b.r,max(b.g,b.b)),sat=(mx-min(b.r,min(b.g,b.b)))/max(mx,0.001),k=1.0;
  if(n.y>0.55){float v1=vn(vW.xz*0.14),v2=vn(vW.xz*0.58+2.7),v3=vn(vW.xz*2.1-4.3),v4=vn(vW.xz*5.8+1.9);k=0.80+0.36*(v1*0.42+v2*0.28+v3*0.18+v4*0.12);}
  else if(abs(n.y)<0.35&&sat<0.16&&mx<0.8&&!(b.r>b.g+0.08&&b.r>b.b+0.05)){vec2 hn=normalize(vec2(n.z,-n.x)+vec2(0.0001));float v=vW.y/0.5,row=floor(v),u=dot(vW.xz,hn)/1.1+0.5*mod(row,2.0);vec2 f=fract(vec2(u,v));float id=h21(vec2(floor(u),row));
    float mo=smoothstep(0.0,0.05,f.x)*(1.0-smoothstep(0.95,1.0,f.x))*smoothstep(0.0,0.09,f.y)*(1.0-smoothstep(0.91,1.0,f.y));k=(0.84+0.2*id)*mix(0.68,1.0,mo)*(0.92+0.16*vn(vW.xz*0.3+vec2(vW.y*0.2)));}
  else{float s1=vn(vec2(dot(vW.xz,vec2(0.7071,0.7071)),vW.y)*0.95),s2=vn(vec2(dot(vW.xz,vec2(-0.7071,0.7071)),vW.y*2.1)*2.4);k=0.86+0.24*(s1*0.65+s2*0.35);}
  return mix(1.0,k,1.0-smoothstep(70.0,150.0,vCD));
}

/* v99 (the storybook look): painted surfaces — m, a material the builder set (MB.mat: the colour's alpha = glow + 2 m) */
vec2 fuv99(vec3 n){return abs(n.y)>0.6?vW.xz:vec2(dot(vW.xz,normalize(vec2(n.z,-n.x)+vec2(0.0001))),vW.y);}
vec3 paint99(float m,vec3 n,vec3 b){
  float fd=1.0-smoothstep(60.0,160.0,vCD);
  if(m<40.5){vec2 p=vW.xz;float c0=vn(p*0.07+5.4),c1=vn(p*0.18),c2=vn(p*0.85+3.1),c3=vn(vec2(p.x*3.4+vn(p*1.4)*2.4,p.y*1.4));
    float bl=smoothstep(0.45,0.9,vn(p*4.8+vec2(vn(p*1.9)*2.0)));vec3 g=b*(0.76+0.38*c1)*(0.88+0.22*c2)*(0.92+0.16*c0);
    g=mix(g,g*vec3(1.16,1.2,0.82),bl*0.58);g=mix(g,g*vec3(0.76,0.86,0.76),smoothstep(0.55,0.88,c3)*0.34);g=mix(g,g*vec3(1.09,1.15,0.78),smoothstep(0.72,0.88,vn(p*0.48+7.0))*0.48);return mix(b,g,fd);}
  if(m<41.5){vec2 p=vW.xz*vec2(0.95,1.25);float row=floor(p.y);p.x+=0.5*mod(row,2.0)+0.13*h21(vec2(row,3.0));vec2 i=floor(p),f=fract(p);float id=h21(i),jw=0.06;
    float jt=smoothstep(0.0,jw,f.x)*(1.0-smoothstep(1.0-jw,1.0,f.x))*smoothstep(0.0,jw,f.y)*(1.0-smoothstep(1.0-jw,1.0,f.y));
    vec3 s=b*(0.86+0.24*id)*(0.92+0.12*vn(vW.xz*2.3))*mix(vec3(1.0),vec3(1.04,1.0,0.94),id);vec3 gr=b*0.48;gr=mix(gr,vec3(0.22,0.33,0.15),smoothstep(0.35,0.8,vn(vW.xz*1.7))*0.65);
    return mix(b,mix(gr,s,jt),fd);}
  if(m<42.5){float sp=vn(vW.xz*11.0+1.7)*0.55+vn(vW.xz*4.2-2.3)*0.45,pb=vn(vW.xz*1.9);return mix(b,b*(0.82+0.32*sp)*(0.9+0.16*pb),fd);}
  if(m<43.5){vec2 uv=fuv99(n);float pk=floor(uv.x/0.22),fx=fract(uv.x/0.22);float g=sin((uv.y*2.0+vn(vec2(pk,uv.y*0.7))*3.0)*12.0+pk*1.7)*0.5+0.5;
    vec3 w=b*(0.88+0.16*h21(vec2(pk,1.0)))*(0.9+0.14*g);w*=mix(0.62,1.0,smoothstep(0.0,0.04,fx)*(1.0-smoothstep(0.96,1.0,fx)));return mix(b,w,fd);}
  if(m<44.5){vec2 uv=vec2(fuv99(n).x*2.6,vW.y*3.4);float row=floor(uv.y);uv.x+=0.5*mod(row,2.0);vec2 f=fract(uv);float id=h21(floor(uv));
    float ed=smoothstep(0.0,0.14,f.y)*smoothstep(0.0,0.05,f.x)*(1.0-smoothstep(0.95,1.0,f.x));return mix(b,b*(0.84+0.26*id)*mix(0.6,1.0,ed),fd);}
  if(m<45.5){vec2 uv=fuv99(n);float r=floor(uv.y*20.0),ln=fract(uv.y*20.0);float ink=(1.0-smoothstep(0.0,0.14,abs(ln-0.5)))*step(0.3,vn(vec2(uv.x*16.0,r*1.7)))*step(0.5,h21(vec2(r,7.0))+0.3);
    vec3 pp=b*(0.93+0.1*vn(uv*9.0));return mix(b,mix(pp,vec3(0.24,0.18,0.16),ink*0.6),fd);}
  if(m<46.5){vec2 uv=fuv99(n)*70.0;float wv=sin(uv.x)*sin(uv.y)*0.5+0.5;return mix(b,b*(0.9+0.12*wv)*(0.94+0.1*vn(uv*0.04)),fd);}
  if(m<47.5){float l=vn(vW.xz*3.0+vW.y*2.0),l2=vn(vW.xz*9.0-vW.y*5.0);return mix(b,b*(0.72+0.42*l)*(0.9+0.2*l2),fd);}
  return b;
}
/* the storybook light: soft bands of sun, warm where it falls and cool in the shade, a painter's mottle, a little richer colour */
float band99(float d){return smoothstep(0.0,0.1,d)*0.42+smoothstep(0.3,0.5,d)*0.33+smoothstep(0.68,0.88,d)*0.25;}
float shadowAt(vec3 n){
  if(uShP.w<0.5)return 1.0;
  vec3 p=vLS.xyz/vLS.w*0.5+0.5;
  if(p.x<=0.001||p.x>=0.999||p.y<=0.001||p.y>=0.999||p.z>=1.0)return 1.0;
  float ndl=max(dot(n,uSun),0.0);
  float b=uShP.y*(1.0+3.2*(1.0-ndl)),o=uShP.x*1.55,s=0.0,z=p.z-b;
  float rot=mod(floor(gl_FragCoord.x)*5.0+floor(gl_FragCoord.y)*11.0,16.0)*0.3926991;
  float ca=cos(rot),sa=sin(rot);
  mat2 R=mat2(ca,-sa,sa,ca);
  for(int i=0;i<9;i++){
    float fi=float(i)+0.5;
    float r=sqrt(fi/9.0)*o;
    float th=fi*2.3999632;
    vec2 off=R*vec2(cos(th)*r,sin(th)*r);
    s+=step(z,texture2D(uShadow,p.xy+off).r);
  }
  float e=max(abs(p.x-0.5),abs(p.y-0.5));
  return mix(s*(1.0/9.0),1.0,smoothstep(0.4,0.49,e));
}
float bayer4(vec2 fc){
  vec2 m=mod(floor(fc),4.0);
  return (
    (m.x<0.5?(m.y<0.5?0.0:m.y<1.5?12.0:m.y<2.5?3.0:15.0):
     m.x<1.5?(m.y<0.5?8.0:m.y<1.5?4.0:m.y<2.5?11.0:7.0):
     m.x<2.5?(m.y<0.5?2.0:m.y<1.5?14.0:m.y<2.5?1.0:13.0):
             (m.y<0.5?10.0:m.y<1.5?6.0:m.y<2.5?9.0:5.0)))/16.0;
}
void main(){
  if(vSw>0.1&&vCD<5.5){float th=(vCD-2.2)/3.3;if(bayer4(gl_FragCoord.xy)>th)discard;}
  vec3 n=normalize(gl_FrontFacing?vNor:-vNor);
  float d=max(dot(n,uSun),0.0);
  if(d>0.0)d*=mix(uShP.z,1.0,shadowAt(n));
  float mid=floor(vCol.a*0.5+0.001),gA=vCol.a-2.0*mid;
  vec3 base=vCol.rgb*uTint;
  if(uDet>0.5&&vCD<150.0&&mid<0.5&&gA<0.5)base*=detail(n,base);
  if(uDet>0.5&&mid>39.5&&vCD<160.0)base=paint99(mid,n,base);
  else if(uStory>0.01&&mid<0.5&&gA<0.5&&vCD<150.0){
    if(vSw>0.05)base=mix(base,paint99(47.0,n,base),uStory);   /* (v99: what sways is leaves) */
    else if(n.y>0.55&&base.g>base.r*1.08&&base.g>base.b*1.15)base=mix(base,paint99(40.0,n,base),uStory*0.85);   /* (level green ground: grass) */
    else if(n.y>0.3&&n.y<0.92&&vY>2.5){float mx=max(base.r,max(base.g,base.b)),sat=(mx-min(base.r,min(base.g,base.b)))/max(mx,0.001);if(sat<0.22&&mx<0.6)base=mix(base,paint99(44.0,n,base),uStory*0.8);}   /* (a dull slope up high: roof tiles) */
  }
  if(uStory>0.01){d=mix(d,band99(d),uStory*0.65);base*=1.0+uStory*0.07*(vn(vW.xz*0.35+vec2(vW.y*0.5))-0.5);
    if(vSw>0.05&&mid<0.5){d=mix(d,0.5+0.5*d,uStory*0.75);base*=1.0+uStory*0.22*(vn(vW.xz*1.6+vec2(vW.y*1.9))-0.45);}}   /* (leaves: light wraps round the crown, dappled — not facets) */
  vec3 amb=mix(uGnd,uSky,n.y*0.5+0.5)*mix(vec3(1.0),vec3(0.86,0.96,1.14),uStory),sunc=uSunCol*mix(vec3(1.0),vec3(0.94,1.0,1.08),uStory);
  float wet99=clamp(uWet,0.0,1.0);
  if(wet99>0.01){float upW=smoothstep(0.25,0.85,n.y);float lumW=max(base.r,max(base.g,base.b));float nonSnow=1.0-smoothstep(0.75,0.92,lumW);base*=1.0-0.16*wet99*nonSnow*(0.35+0.65*upW);}
  vec3 c=base*(amb+sunc*d);
  vec3 Vw=normalize(uCam-vW+vec3(0.0,1e-5,0.0));
  if(wet99>0.01){vec3 Hw=normalize(uSun+Vw);float wSp=pow(max(dot(n,Hw),0.0),42.0)*0.26*wet99*smoothstep(0.18,0.82,n.y)*(1.0-vFog)*(0.4+0.6*d);c+=mix(uSunCol,uSky,0.3)*wSp;}
  float rfW=clamp(1.0-max(dot(n,Vw),0.0),0.0,1.0);
  float rimW=rfW*rfW*rfW*(0.1+0.14*max(n.y,0.0))*(1.0-vFog);
  c+=base*mix(uSky,vec3(0.46,0.76,0.96),0.55)*rimW;
  vec3 lt=vec3(0.0);
  for(int i=0;i<8;i++){if(float(i)>=uLN)break;vec3 L=uLP[i].xyz-vW;float dd=length(L);float at=clamp(1.0-dd/uLP[i].w,0.0,1.0);at=at*at*(1.18-0.18*at);lt+=uLC[i].rgb*(uLC[i].a*at*(0.42+0.58*max(dot(n,L/max(dd,0.001)),0.0)));}
  c+=base*lt;
  c=mix(c,base*1.45,gA)+uEmit;
  if(uStory>0.01){float L=dot(c,vec3(0.299,0.587,0.114));c=mix(vec3(L),c,1.0+0.14*uStory);}
  if(vY<0.0){c=mix(c,vec3(0.07,0.3,0.4),clamp(-vY*0.16,0.0,0.82));}
  c=mix(c,uFogCol,vFog);
  gl_FragColor=vec4(c*uAlpha,uAlpha);
}`;
const VS_WATER = `
attribute vec3 aPos;uniform mat4 uVP;uniform float uTime;uniform vec3 uCam;uniform vec2 uFog;
varying vec3 vW;varying float vFog;
void main(){vec3 p=aPos;p.y=sin(p.x*0.06+uTime*0.9)*0.16+cos(p.z*0.05+uTime*0.7)*0.16-0.08;vW=p;
float dW99=length(p-uCam),hkW99=clamp((uCam.y-45.0)/160.0,0.0,1.0);
float dfW99=smoothstep(uFog.x*(1.0+hkW99*1.4),uFog.y*(1.0+hkW99*1.4),dW99);
float hfW99=exp(-max(0.0,p.y+0.5)*0.085)*smoothstep(26.0,210.0,dW99)*0.36*(1.0-hkW99*0.65);
vFog=clamp(max(dfW99,hfW99+dfW99*hfW99*0.25),0.0,1.0);gl_Position=uVP*vec4(p,1.0);}`;
const FS_WATER = FSP + `
uniform vec3 uCam;uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uFogCol;uniform vec3 uSkyTop;uniform float uTime;uniform sampler2D uHgt;uniform float uHalf;uniform vec4 uRip[6];uniform float uRipN;uniform float uWet;
varying vec3 vW;varying float vFog;
void main(){
  float t=uTime;vec2 q=vW.xz;
  float dx=cos(q.x*0.06+t*0.9)*0.01+cos(q.x*0.31+q.y*0.17+t*1.9)*0.05+cos(q.x*0.93-q.y*0.61+t*2.7)*0.025;
  float dz=-sin(q.y*0.05+t*0.7)*0.008+cos(q.y*0.29-q.x*0.21+t*1.6)*0.05+cos(q.y*0.83+q.x*0.71+t*2.3)*0.025;
  float wetW99=clamp(uWet,0.0,1.0);
  float rb=0.0;
  if(wetW99>0.02&&vFog<0.75){
    vec2 rp=q*0.65;vec2 ri=floor(rp),rf=fract(rp)-0.5;
    float rh=fract(sin(dot(ri,vec2(127.1,311.7)))*43758.5453);
    float rt=fract(t*1.35+rh*7.1);float rl=length(rf);
    float ring99=exp(-abs(rl-rt*0.45)*26.0)*(1.0-rt)*wetW99*(1.0-vFog);
    vec2 rg=rf/max(rl,0.02);dx+=rg.x*ring99*0.14;dz+=rg.y*ring99*0.14;rb+=ring99*0.42;
  }
  for(int i=0;i<6;i++){if(float(i)>=uRipN)break;vec4 P=uRip[i];vec2 rd=q-P.xy;float d=length(rd),R=floor(P.w),s=fract(P.w),fr=P.z*3.2;
    float w=exp(-abs(d-fr)*0.7)*s*(1.0-smoothstep(R*0.6,R,d))*exp(-P.z*0.35),ph=sin((d-fr)*3.1);vec2 g=rd/max(d,0.3)*ph*w*0.32;dx+=g.x;dz+=g.y;rb+=max(ph,0.0)*w;}   /* v89: rings (WorldFX) */
  vec3 n=normalize(vec3(-dx,1.0,-dz));
  vec3 v=normalize(uCam-vW);
  float f0=clamp(1.0-max(dot(n,v),0.0),0.0,1.0);float f2=f0*f0;float fr=f2*f2;
  float th=texture2D(uHgt,(q+uHalf)/(uHalf*2.0)).r*12.0-10.0;
  float dep=max(vW.y-th,0.0);
  vec3 wc=mix(vec3(0.16,0.64,0.62),vec3(0.03,0.22,0.34),smoothstep(0.2,6.5,dep));
  /* Voronoi-style animated shallow caustics across river bends, lakes & coasts */
  if(dep<3.6&&vFog<0.85){
    vec2 cp=q*0.42+vec2(t*0.18,-t*0.12);
    vec2 ci=floor(cp),cf=fract(cp);float md=8.0;
    for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
      vec2 nb=vec2(float(i),float(j));
      vec2 h2=fract(sin(vec2(dot(ci+nb,vec2(127.1,311.7)),dot(ci+nb,vec2(269.5,183.3))))*43758.5453);
      vec2 pt=nb+0.5+0.38*sin(t*1.1+6.2831*h2);
      md=min(md,length(pt-cf));
    }
    float caust=pow(max(clamp(md,0.0,1.0),1e-4),3.2)*(1.0-smoothstep(0.4,3.6,dep))*smoothstep(0.05,0.4,dep)*(1.0-vFog);
    wc+=uSunCol*caust*0.38;
  }
  vec3 c=mix(wc,uSkyTop*(0.85-0.18*wetW99)+vec3(0.16-0.05*wetW99),0.12+fr*(0.76+0.12*wetW99));
  vec3 h=normalize(uSun+v);float ndh=max(dot(n,h),1e-4);
  float gln=pow(ndh,520.0)*1.3+pow(ndh,72.0)*(0.22+0.16*wetW99);
  float spk=sin(q.x*6.7+t*3.1)*sin(q.y*7.3-t*2.7);
  c+=uSunCol*(gln+pow(ndh,180.0)*smoothstep(0.55,0.98,spk)*0.55*(1.0+0.4*wetW99));
  float nz=sin(q.x*0.37+t*0.6)*sin(q.y*0.29-t*0.5);
  float lace=sin(q.x*2.4+q.y*1.9-t*1.4+nz*2.0)*0.5+0.5;
  float band=sin(dep*5.8-t*2.1+nz*2.5)*0.5+0.5;
  float foam=(1.0-smoothstep(0.0,1.3,dep))*smoothstep(0.58,0.95,band)*(0.68+0.32*lace)+(1.0-smoothstep(0.0,0.28,dep));
  foam=clamp(foam,0.0,1.0);
  c=mix(c,vec3(0.95,0.98,1.0),foam*0.82);
  c+=vec3(0.85,0.92,1.0)*min(rb,1.5)*0.34;
  c=mix(c,uFogCol,vFog);
  float a=mix(0.4,0.93,smoothstep(0.0,3.2,dep));a=max(a,fr*0.9);a=max(a,foam*0.92);a=mix(a,1.0,vFog);
  gl_FragColor=vec4(c*a,a);
}`;
const VS_SKY = `attribute vec2 aPos;varying vec2 vP;void main(){vP=aPos;gl_Position=vec4(aPos,1.0,1.0);}`;
const FS_SKY = FSP + `
uniform vec3 uF;uniform vec3 uR;uniform vec3 uU;uniform vec2 uTan;uniform vec3 uSun;uniform vec3 uFogCol;uniform float uTime;uniform float uStorm;
uniform vec3 uTop;uniform vec3 uGlow;uniform float uStars;uniform float uOver;
uniform vec4 uCell[4];uniform vec4 uCellC[4];uniform vec4 uCamS;uniform vec4 uNear;uniform vec4 uCellS[4];
varying vec2 vP;
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);}
void main(){
  vec3 d=normalize(uF+uR*vP.x*uTan.x+uU*vP.y*uTan.y);
  float h=d.y,ov=max(uOver,uNear.x);
  vec3 top=mix(uTop,vec3(0.3,0.12,0.45),uStorm);
  float skyDim=mix(1.0,1.0-0.4*uNear.x,smoothstep(-0.02,0.28,h));
  vec3 c=mix(uFogCol,top,sqrt(max(h,0.0)))*skyDim;
  float s=max(dot(d,uSun),1e-4);
  c+=(uGlow*(pow(s,4.2)*0.32+pow(s,34.0)*0.48)+vec3(0.88,0.94,1.0)*smoothstep(0.9986,0.9993,s)*1.55)*(1.0-0.82*ov);
  if(h>0.0){
    if(uStars>0.01){vec2 g=vec2(atan(d.z,d.x)*68.0,h*136.0);vec2 i=floor(g);vec2 f=fract(g)-0.5;float r=hash(i);float rt=hash(i+vec2(7.1,3.7));
      vec3 scol=mix(vec3(0.82,0.9,1.0),vec3(1.0,0.92,0.78),rt);
      float st=step(0.983,r)*(1.0-smoothstep(0.0,0.32,length(f)))*(0.62+0.38*sin(uTime*2.4+r*95.0));c+=scol*st*uStars*smoothstep(0.05,0.34,h)*1.2;
      if(uStars>0.18&&h>0.14&&h<0.82){float rawM=uTime*0.22+0.15;float mt=fract(rawM);float mid=floor(rawM);float mp=clamp(mt*5.0,0.0,1.0);
        if(mp<0.99){vec2 mdir=normalize(vec2(0.88,-0.46));vec2 m0=vec2(0.38*sin(mid*1.7)-0.18,0.58)+mdir*mp*0.44;
        float mx=atan(d.z,d.x)*0.31831-m0.x;mx-=2.0*floor((mx+1.0)*0.5);
        vec2 md=vec2(mx,h-m0.y);float ma=dot(md,mdir),mb=abs(md.x*mdir.y-md.y*mdir.x);
        float trail=smoothstep(-0.09,0.0,ma)*step(ma,0.008)*(1.0-smoothstep(0.0,0.0038,mb))*sin(mp*3.14159);
        c+=vec3(0.95,0.97,1.0)*trail*uStars*1.8;}}}
    vec2 uv=d.xz/(h+0.12)*2.2+vec2(uTime*0.012,uTime*0.004);
    float n=vn(uv)*0.55+vn(uv*2.1)*0.28+vn(uv*4.3)*0.17;
    float cl=smoothstep(0.52-0.42*ov,0.76-0.3*ov,n)*smoothstep(0.0,0.25,h);
    vec2 uv2=d.xz/(h+0.26)*1.35+vec2(-uTime*0.006,uTime*0.009);
    float n2=vn(uv2*1.7)*0.6+vn(uv2*3.9)*0.4;
    float cl2=smoothstep(0.55-0.3*ov,0.84-0.25*ov,n2)*smoothstep(0.02,0.32,h)*0.46;
    vec2 uv3=d.xz/(h+0.18)*vec2(3.4,1.2)+vec2(uTime*0.005,-uTime*0.003);
    float cir=smoothstep(0.62-0.2*ov,0.9,vn(uv3)*0.65+vn(uv3*2.4)*0.35)*smoothstep(0.08,0.45,h)*0.28;
    vec3 cc2=mix(vec3(0.95,0.96,1.0),uGlow+vec3(0.15),0.38)*(1.0-0.35*ov);
    c=mix(c,cc2,clamp(cl2+cir,0.0,0.62));
    float sil=pow(s,7.0)*(1.0-cl*0.5)*(1.0-0.7*ov);
    vec3 cc=mix(vec3(1.0,0.98,0.96),uGlow*0.92+vec3(0.2),0.5*(1.0-h))*(1.0-0.12*vn(uv*3.0))*mix(1.0,0.62,uStars)*(1.0-0.42*ov)+uGlow*sil*0.65;
    cc=mix(cc,mix(vec3(0.17,0.18,0.23),vec3(0.36,0.39,0.45),uNear.z)*(0.8+0.45*n),0.8*uNear.x)+uNear.y*vec3(0.55,0.6,0.8)*(0.35+n);
    c=mix(c,cc,cl*(0.85+0.12*ov));
    for(int i=0;i<4;i++){
      if(float(i)>=uCamS.w)break;
      vec4 P=uCell[i];
      float ta=max((P.w-uCamS.y)/max(h,0.0005),0.0),tb=(P.w+16.0-uCamS.y)/max(h,0.0005);if(tb<0.0)continue;
      vec2 o=uCamS.xz-P.xy;float A=max(dot(d.xz,d.xz),1e-6),B=dot(o,d.xz),D=B*B-A*(dot(o,o)-1.69*P.z*P.z);if(D<0.0)continue;
      float sq=sqrt(D),t0=max(ta,(-B-sq)/A),t1=min(tb,(-B+sq)/A);if(t1<=t0)continue;
      float acc=0.0;vec3 col=vec3(0.0);
      for(int k=0;k<6;k++){
        if(float(k)>=uNear.w)break;
        float t=mix(t0,t1,(float(k)+0.5)/uNear.w);vec3 p=uCamS.xyz+d*t;float hy=clamp((p.y-P.w)/16.0,0.0,1.0);
        vec2 rl=p.xz-P.xy;float sa=uCellS[i].x*(1.0-smoothstep(0.0,1.3,length(rl)/P.z)),cs=cos(sa),sn=sin(sa);vec2 pw=P.xy+vec2(cs*rl.x-sn*rl.y,sn*rl.x+cs*rl.y);   /* v89: a vortex (WorldFX) */
        vec2 wv=pw*0.085+vec2(uTime*0.05+hy*2.3,uTime*0.02);float m=vn(wv)*0.55+vn(wv*2.1)*0.3+vn(wv*4.7)*0.15;
        float r=length(p.xz-P.xy)/(P.z*(1.0-0.38*hy*hy));
        float a=min(0.88,(1.0-smoothstep(0.32,1.18,r+(m-0.5)*1.15))*(1.0-smoothstep(0.42,1.0,hy+(m-0.5)*0.55))*2.35/uNear.w);
        col+=(1.0-acc)*a*(uCellC[i].rgb*(0.52+0.68*m)*(0.68+0.62*hy)+uCellS[i].y*vec3(1.0,0.36,0.07)*(1.0-hy)*(1.0-hy)*(0.3+1.1*m));acc+=(1.0-acc)*a;   /* (v94.9: .y — a cloud lit from below by fire, the Meteor Storm's) */
      }
      float fade=uCellC[i].w*(1.0-smoothstep(240.0,520.0,t0));
      col=mix(col,uFogCol*acc,smoothstep(40.0,420.0,t0)*0.5);
      c=c*(1.0-acc*fade)+col*fade;
    }
  }
  gl_FragColor=vec4(c,0.0);
}`;
const VS_FX = `attribute vec3 aPos;attribute vec4 aCol;attribute vec3 aUV;uniform mat4 uVP;uniform vec3 uCam;uniform vec2 uFog;varying vec4 vCol;varying vec3 vUV;varying float vF;
void main(){vCol=aCol;vUV=aUV;float d99=length(aPos-uCam),hk99=clamp((uCam.y-45.0)/160.0,0.0,1.0);
float df99=smoothstep(uFog.x*(1.0+hk99*1.4),uFog.y*(1.0+hk99*1.4)*1.05,d99);
float hf99=exp(-max(0.0,aPos.y+0.5)*0.085)*smoothstep(26.0,210.0,d99)*0.36*(1.0-hk99*0.65);
vF=1.0-clamp(max(df99,hf99+df99*hf99*0.25),0.0,1.0);gl_Position=uVP*vec4(aPos,1.0);}`;
/* effect sprites: the shape sits in the integer part of vUV.z */
const FS_FX = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform float uTime;uniform float uFxA;uniform sampler2D uDepthFX;uniform sampler2D uNoiseFX;uniform vec3 uSoftP;
varying vec4 vCol;varying vec3 vUV;varying float vF;
float linFX99(float z){z=z*2.0-1.0;return 2.0*0.15*1200.0/(1200.15-z*1199.85);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float h16(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
vec4 nzFX(vec2 uv){return texture2D(uNoiseFX,uv);}
void main(){
  float sh=floor(vUV.z+0.02),sd=fract(vUV.z+0.02);vec2 p=vUV.xy;float r=length(p);float a;float hot=0.0;float shade=1.0;
  if(sh<0.5){float nb=nzFX(p*0.42+vec2(sd*3.7,-sd*2.9)).r;float rn=r+(nb-0.5)*0.16*smoothstep(0.18,0.92,r);float g=clamp(1.0-rn,0.0,1.0);a=g*g*g*sqrt(max(g,1e-4))*1.18;}
  else if(sh<1.5){vec2 fuv=vec2(p.x*0.35+sd*5.1,p.y*0.32-uTime*1.35+sd*3.7);vec4 fnz=nzFX(fuv);float warp=(fnz.g-0.5)*0.28*(1.0-0.28*abs(p.x));float bx=max(0.0,1.0-abs(p.x+warp)*mix(1.0,1.16,fnz.r));float hd=p.y<0.0?smoothstep(-0.98,-0.48,p.y):1.0;float tl=1.0-smoothstep(0.06,1.0,clamp(p.y,0.0,1.0));float wisp=0.72+0.46*fnz.b;float fade=hd*tl*wisp;a=bx*bx*fade;hot=pow(max(bx,1e-4),4.5)*hd*tl*(0.75+0.35*fnz.b)*0.82;}
  else if(sh<2.5){vec4 nz=nzFX(p*0.55+vec2(sd*4.3,uTime*0.09));float rn=r+(nz.r-0.5)*0.17+(nz.g-0.5)*0.09;float wisp=smoothstep(0.16,0.88,nz.g*0.72+nz.b*0.38);a=(1.0-smoothstep(0.76,1.0,rn))*smoothstep(0.5,0.75,rn)*mix(0.32,1.0,wisp);}
  else if(sh<3.5){vec4 nz=nzFX(p*0.48+vec2(sd*5.7,-sd*3.1));float rn=r+(nz.r-0.5)*0.28+(nz.g-0.5)*0.16;a=(1.0-smoothstep(0.08,0.98,rn))*0.82*(0.68+0.52*nz.g);shade=0.84+0.26*nz.b;}
  else if(sh<4.5){vec4 nz=nzFX(p*0.5+vec2(sd*6.1,-uTime*0.08));float rn=r+(nz.r-0.5)*0.15;float wisp=smoothstep(0.14,0.84,nz.g*0.78+nz.b*0.32);a=(1.0-smoothstep(0.82,1.0,rn))*smoothstep(0.62,0.82,rn)*mix(0.28,1.0,wisp)+clamp(1.0-rn,0.0,1.0)*0.09*nz.r;}
  else if(sh<5.5){vec2 u=abs(p);float fl=0.88+0.24*nzFX(vec2(sd*7.3,uTime*0.45)).r;float dxy=u.x*u.y;float arm=exp(-u.x*8.0)*exp(-u.y*2.1)+exp(-u.y*8.0)*exp(-u.x*2.1);a=(arm*0.7+exp(-dxy*18.0)*pow(max(clamp(1.0-r*1.25,0.0,1.0),1e-4),2.1)*0.62)*fl;hot=pow(max(clamp(1.0-r*2.1,0.0,1.0),1e-4),2.2)*0.95;}
  else if(sh<6.5){float t=uTime*2.1+sd*7.0;vec2 q=p;vec4 f1=nzFX(vec2(q.x*0.65+sd*2.3,q.y*0.58-t*0.36));vec4 f2=nzFX(vec2(q.x*1.15-sd*1.7+f1.g*0.25,q.y*1.05-t*0.62));float fn=f1.g*0.62+f2.b*0.38;
    q.x+=(sin(q.y*3.1+uTime*6.2+sd*24.0)*0.09+(fn-0.5)*0.34)*(q.y+1.05)+sin(uTime*3.6+sd*9.0)*0.03;float y=q.y*0.5+0.5;
    float w=0.58*pow(max(1.0-y,1e-4),0.82)*(0.78+0.34*fn)*smoothstep(-1.05,-0.48,q.y);float d=abs(q.x)-w;
    a=(1.0-smoothstep(-0.12,0.11,d))*(1.0-smoothstep(0.5,1.0,q.y+(fn-0.5)*0.32));hot=(1.0-smoothstep(-0.26,0.06,d))*(1.0-smoothstep(-0.55,0.58,q.y))*1.08;}
  else if(sh<7.5){float b1=nzFX(p*0.42+vec2(sd*3.9,uTime*0.045)).r,b2=nzFX(p*0.86-vec2(sd*2.7,-uTime*0.075)).b;float bill=b1*0.62+b2*0.38;
    a=(1.0-smoothstep(0.18,0.96,r+(bill-0.5)*0.64))*smoothstep(0.22,0.9,bill+0.34)*0.8;shade=0.72+0.32*smoothstep(-0.65,0.65,p.y)*0.85+0.14*bill;}
  else if(sh<8.5){float an=atan(p.y,p.x)+sd*6.283+uTime*(sd-0.5)*2.0;float k=1.0472;float aa=mod(an+k*0.5,k)-k*0.5;vec2 q=vec2(cos(aa),sin(aa))*r;
    float arm=(1.0-smoothstep(0.02,0.08,abs(q.y)))*(1.0-smoothstep(0.8,1.0,q.x));float tw=(1.0-smoothstep(0.015,0.065,abs(abs(q.y)-(q.x-0.48)*0.85)))*smoothstep(0.42,0.5,q.x)*(1.0-smoothstep(0.76,0.84,q.x));
    a=max(max(arm,tw),1.0-smoothstep(0.06,0.24,r));hot=(1.0-smoothstep(0.0,0.3,r))*1.05;}
  else if(sh<9.5){vec2 q=rot(sd*6.283+uTime*(sd-0.5)*4.6)*p;float n=nzFX(q*0.65+sd*3.1).r;float d=abs(q.x)*2.25+abs(q.y)+(n-0.5)*0.16;float m=smoothstep(-0.12,0.12,q.x);a=1.0-smoothstep(0.76,1.0,d);hot=smoothstep(0.66,0.96,d)*a*0.65+m*0.2;shade=0.74+0.26*m;}
  else if(sh<10.5){vec2 q=rot(sd*6.283+sin(uTime*3.0+sd*9.0)*0.55)*p;float n=nzFX(q*0.7+sd*4.2).r;float y=clamp(q.y*0.5+0.5,0.0,1.0);float w=0.44*sin(y*3.14159)*sqrt(max(0.0,1.0-y*0.35))*(0.86+0.28*n);
    a=(1.0-smoothstep(-0.07,0.08,abs(q.x)-w))*(1.0-smoothstep(0.84,1.0,abs(q.y)));hot=(1.0-smoothstep(0.0,0.05,abs(q.x)))*(1.0-smoothstep(0.2,0.95,abs(q.y)))*0.42;shade=0.74+0.3*smoothstep(-0.22,0.22,q.x);}
  else if(sh<11.5){vec2 q=p+vec2(0.0,0.28);float n=nzFX(q*0.9+sd*2.7).r;float c=1.0-smoothstep(0.46,0.62,length(q)+(n-0.5)*0.08);float cone=(1.0-smoothstep(-0.06,0.07,abs(q.x)-0.48*clamp((1.22-q.y)/1.22,0.0,1.0)))*smoothstep(-0.04,0.06,q.y)*(1.0-smoothstep(1.08,1.22,q.y));
    a=max(c,cone);hot=(1.0-smoothstep(0.0,0.18,length(q-vec2(-0.2,-0.12))))*0.85;}
  else if(sh<12.5){vec2 q=rot(uTime*1.3*(sd>0.5?1.0:-1.0)+sd*6.283)*p;float er=0.48+0.68*nzFX(q*0.85+vec2(sd*4.1,uTime*0.14)).g;float t1=max(abs(q.x)*0.866+q.y*0.5,-q.y),t2=max(abs(q.x)*0.866-q.y*0.5,q.y);
    float hex=max(1.0-smoothstep(0.0,0.09,abs(t1-0.44)),1.0-smoothstep(0.0,0.09,abs(t2-0.44)));float qa=atan(q.y,q.x);float arcs=(1.0-smoothstep(0.02,0.1,abs(r-0.84)))*smoothstep(0.15,0.45,sin(qa*3.0));
    float k=1.0472;float aa=mod(qa+k*0.5,k)-k*0.5;float node=1.0-smoothstep(0.04,0.16,length(vec2(cos(aa),sin(aa))*r-vec2(0.84,0.0)));
    a=(max(max(hex,arcs),node)+(1.0-smoothstep(0.0,0.34,r))*0.42)*er;hot=node*0.48;}
  else if(sh<13.5){vec2 q=rot(sd*6.283+uTime*(sd-0.5)*4.0)*p;float n=nzFX(q*0.8+sd*3.3).r;float d=max(max(abs(q.x)*0.95+q.y*0.3,abs(q.y)*0.92-q.x*0.25),(q.x+q.y)*0.62+0.12)+(n-0.5)*0.12;
    a=1.0-smoothstep(0.74,0.86,d);shade=0.62+0.48*smoothstep(-0.1,0.12,q.x-q.y*0.6);}
  else if(sh<14.5){float an=atan(p.y,p.x)-sd*6.283-uTime*3.4;float f=fract(an/6.2831853);float wn=nzFX(vec2(f*0.85+sd*2.7,r*0.75-uTime*0.18)).g;
    float rr=0.38+0.42*f+(wn-0.5)*0.22;float taper=smoothstep(0.0,0.24,f)*(1.0-smoothstep(0.32,1.0,f));
    a=(1.0-smoothstep(0.02,0.24,abs(r-rr)))*taper*(0.35+0.8*wn)*(1.0-smoothstep(0.68,1.0,r))*0.54;}
  else if(sh<15.5){float an=atan(p.y,p.x);vec4 nz=nzFX(vec2(cos(an)*0.48+0.5+sd*3.3,sin(an)*0.48+0.5+uTime*0.08));vec4 n2=nzFX(p*0.92-vec2(sd*4.1,uTime*0.16));
    float warp=(nz.r-0.5)*0.14+(n2.g-0.5)*0.08;float brk=smoothstep(0.18,0.88,nz.g*0.68+n2.b*0.44);
    float edge=(1.0-smoothstep(0.0,0.14,abs(r-0.9+warp)))*mix(0.22,1.0,brk);
    float wake=smoothstep(0.42,0.9,r+warp)*(1.0-smoothstep(0.88,1.0,r+warp))*0.62*n2.g*brk;
    a=edge*0.72+wake;hot=(1.0-smoothstep(0.0,0.08,abs(r-0.9+warp)))*brk*0.32;}
  else if(sh<16.5){   /* v94.9: 16 — fresh snow lying on the ground: an uneven edge, drifts thicker and thinner, a glint here and there */
    float an=atan(p.y,p.x);float e=0.8+0.08*sin(an*3.0+sd*17.0)+0.06*sin(an*5.0-sd*23.0)+0.035*sin(an*11.0+sd*9.0);
    float d=nzFX(p*0.52+sd*4.3).r*0.62+nzFX(p*1.12-sd*2.7).b*0.38;a=(1.0-smoothstep(e*0.56,e,r+0.18*(d-0.5)))*(0.58+0.42*d);
    float g=nzFX(p*3.4+sd*7.1).a;hot=smoothstep(0.92,0.99,g)*(0.55+0.45*sin(uTime*2.6+g*60.0))*a*1.3;shade=0.9+0.1*d;}
  else if(sh<17.5){   /* 17 — continuous feathered road ribbon with subtle cobblestone mottle */
    float ed=(1.0-smoothstep(0.62,1.0,abs(p.x)))*(1.0-smoothstep(0.6,1.0,abs(p.y)));
    float m=nzFX(vec2(p.x*0.62+sd*3.1,p.y*0.45+sd*4.7)).g*0.65+nzFX(vec2(p.x*1.6,p.y*1.2+sd*7.3)).b*0.35;
    a=ed*(0.76+0.24*m);shade=0.84+0.3*m;}
  else {   /* 18 — soft volumetric sunbeam / wispy wind ribbon */
    vec4 rn=nzFX(vec2(p.x*0.46+sd*3.7,p.y*0.36-uTime*0.24+sd*5.1));float wx=p.x+(rn.r-0.5)*0.22;
    float w18=max(0.0,1.0-abs(wx));w18=w18*w18*(3.0-2.0*w18);
    float l18=(1.0-smoothstep(0.16,1.0,p.y))*smoothstep(-1.0,-0.28,p.y);
    a=w18*l18*(0.52+0.78*rn.g);hot=w18*l18*rn.b*0.18;}
  a*=vF;
  vec3 c=mix(vCol.rgb*shade,vec3(1.0),clamp(hot,0.0,1.0)*0.52);
  float fa99=vCol.a*a*(uFxA>0.0?uFxA:1.0);
  if(uSoftP.x>0.5&&sh!=2.0&&sh!=3.0&&sh!=15.0&&sh!=16.0&&sh!=17.0){
    float sd99=linFX99(texture2D(uDepthFX,gl_FragCoord.xy*uSoftP.yz).r);
    float pd99=linFX99(gl_FragCoord.z);
    float sf99=clamp((sd99-pd99)/(sh==1.0?0.55:0.95),0.0,1.0);
    fa99*=sf99*sf99*(3.0-2.0*sf99);
  }
  gl_FragColor=vec4(c*fa99,fa99);
}`;
const VS_STORM = `attribute vec3 aPos;uniform mat4 uVP;uniform vec3 uZone;varying vec3 vL;varying vec3 vW;
void main(){vec3 p=vec3(uZone.x+aPos.x*uZone.z,-30.0+aPos.y*200.0,uZone.y+aPos.z*uZone.z);vL=aPos;vW=p;gl_Position=uVP*vec4(p,1.0);}`;
const FS_STORM = FSP + `
uniform float uTime;uniform vec3 uCam;
varying vec3 vL;varying vec3 vW;
void main(){
  float ang=atan(vL.z,vL.x);float y=vW.y;
  float wa=ang+sin(y*0.043-uTime*0.65)*0.11+cos(y*0.087+uTime*0.42)*0.055;
  float s1=sin(wa*19.0+y*0.065-uTime*1.3);
  float s2=sin(wa*7.0-y*0.038+uTime*0.75);
  float s3=sin(wa*37.0+sin(wa*5.0+y*0.03)*1.6+y*0.11-uTime*1.9);
  float a=0.26+0.14*s1*s2+0.07*s3;
  float arc=pow(max(1.0-abs(sin(wa*9.0+sin(y*0.11-uTime*2.3)*1.9+sin(wa*3.0+y*0.05)*0.9)),1e-4),18.0);
  float rim=exp(-max(0.0,y+2.0)*0.14)*0.32*(0.78+0.22*s2);
  a=a*(1.0-smoothstep(22.0,160.0,y))+arc*0.22*(1.0-smoothstep(10.0,125.0,y))+rim;
  float d=length(vW.xz-uCam.xz);
  a*=mix(0.28,1.0,smoothstep(1.0,30.0,d))*mix(1.0,0.22,smoothstep(60.0,250.0,d));
  vec3 c=mix(vec3(0.32,0.06,0.58),vec3(0.92,0.56,1.0),clamp(a*1.45-0.18+0.24*s3,0.0,1.0))+vec3(0.92,0.84,1.0)*(arc*0.75+rim*0.45);
  gl_FragColor=vec4(c*a,a);
}`;
/* ---------- sun shadows (depth from the sun's view) ---------- */
const VS_SHADOW = `attribute vec3 aPos;attribute vec3 aNor;attribute vec4 aCol;attribute float aSway;uniform mat4 uLVP;uniform mat4 uModel;uniform float uTime;uniform mat4 uBones[`+NBONE855+`];
void main(){mat4 M=uModel;if(aSway<-0.5){`+SKIN855+`}vec4 wp=M*vec4(aPos,1.0);if(aSway>0.0){float t=uTime*1.6+wp.x*0.11+wp.z*0.07;wp.x+=sin(t)*aSway*0.3;wp.z+=cos(t*0.83)*aSway*0.22;}gl_Position=uLVP*wp;}`;
const FS_SHADOW = `precision mediump float;void main(){gl_FragColor=vec4(1.0);}`;
/* ---------- post-processing: glow (bloom), colour grade, vignette ---------- */
const VS_Q = `attribute vec2 aPos;varying vec2 vUV;void main(){vUV=aPos*0.5+0.5;gl_Position=vec4(aPos,0.0,1.0);}`;
const FS_BRIGHT = FSP + `uniform sampler2D uTex;uniform vec2 uPx;uniform float uTh;varying vec2 vUV;
void main(){vec4 a=texture2D(uTex,vUV+vec2(-uPx.x,-uPx.y)),b=texture2D(uTex,vUV+vec2(uPx.x,-uPx.y)),d=texture2D(uTex,vUV+vec2(-uPx.x,uPx.y)),e=texture2D(uTex,vUV+vec2(uPx.x,uPx.y));
vec3 c=(a.rgb+b.rgb+d.rgb+e.rgb)*0.25;float m=(a.a+b.a+d.a+e.a)*0.25;
float l=max(c.r,max(c.g,c.b));float k=smoothstep(uTh,uTh+0.2,l)*mix(0.12,1.0,clamp(m,0.0,1.0));gl_FragColor=vec4(c*k,1.0);}`;
const FS_BLUR = FSP + `uniform sampler2D uTex;uniform vec2 uDir;varying vec2 vUV;
void main(){vec3 c=texture2D(uTex,vUV).rgb*0.227;c+=(texture2D(uTex,vUV+uDir*1.385).rgb+texture2D(uTex,vUV-uDir*1.385).rgb)*0.316;c+=(texture2D(uTex,vUV+uDir*3.231).rgb+texture2D(uTex,vUV-uDir*3.231).rgb)*0.07;gl_FragColor=vec4(c,1.0);}`;
const FS_COMP = FSP + `uniform sampler2D uScene;uniform sampler2D uB1;uniform sampler2D uB2;uniform vec3 uBl;uniform float uHurt;varying vec2 vUV;
uniform sampler2D uMask;uniform sampler2D uDepth;uniform vec4 uOut;uniform vec2 uOutF;uniform vec4 uOutR;
uniform vec4 uBH;uniform vec4 uBH2;uniform float uSharp;uniform vec4 uFx99;uniform vec3 uUltC;
/* v97: the outlines — a character's mask (g,b: its distance) against the scene's depth: dark just outside where it shows */
float lin97(float z){z=z*2.0-1.0;return 2.0*0.15*1200.0/(1200.15-z*1199.85);}
float cd97(vec4 m){return (m.g+m.b/255.0)*256.0;}
float outline97(vec2 uv){if(uOut.x<=0.0||uv.x<uOutR.x||uv.y<uOutR.y||uv.x>uOutR.z||uv.y>uOutR.w)return 0.0;vec4 c=texture2D(uMask,uv);float sd=lin97(texture2D(uDepth,uv).r);
  if(c.r>0.5&&cd97(c)<=sd+0.2+0.004*cd97(c))return 0.0;float best=0.0;
  for(int i=0;i<8;i++){float a=float(i)*0.7853982;vec2 q=uv+vec2(cos(a)*uOut.y,sin(a)*uOut.z);vec4 m=texture2D(uMask,q);if(m.r<0.5)continue;float d=cd97(m);
    float qs=lin97(texture2D(uDepth,q).r);if(d>qs+0.2+0.004*d)continue;if(sd<d-0.35)continue;best=max(best,1.0-smoothstep(uOutF.x,uOutF.y,d));}
  return best*uOut.x;}
float bhH99(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float bhN99(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(bhH99(i),bhH99(i+vec2(1.0,0.0)),f.x),mix(bhH99(i+vec2(0.0,1.0)),bhH99(i+vec2(1.0,1.0)),f.x),f.y);}
float bhFg99(vec2 q,float bhD){
  if(uOut.w<=0.5||bhD<=0.0)return 0.0;
  float sd=lin97(texture2D(uDepth,q).r);
  if(uOut.x>0.0){vec4 mk=texture2D(uMask,q);if(mk.r>0.5&&cd97(mk)<bhD*0.98)return 1.0;}
  return 1.0-smoothstep(bhD*0.86,bhD*0.96,sd);
}
void main(){vec2 uv=vUV;vec3 bhGlow=vec3(0.0);float bhDark=0.0;
if(uBH.w>0.001||uBH2.z>0.001){
  vec2 asp=vec2(max(uBH2.x,0.5),1.0);
  vec2 d=(uv-uBH.xy)*asp;float r=length(d);float R=max(uBH.z,0.012);
  float farMask=1.0-bhFg99(uv,uBH2.w);
  if(uBH.w>0.001&&farMask>0.001){
    float W=min(1.0,uBH.w);
    /* zero screen-space distortion: pure pixel-smooth one-way accretion corona + bent glow halo */
    float cs=0.9838,sn=0.179;
    vec2 dp=vec2(d.x*cs-d.y*sn,d.x*sn+d.y*cs)/R;
    float tS=uBH2.y*2.4;
    float dop=0.7+0.45*clamp(-dp.x*0.58,-1.0,1.0);
    float rn=r/R;
    float ca1=cos(-tS),sa1=sin(-tS);vec2 rp1=mat2(ca1,-sa1,sa1,ca1)*dp/max(rn,0.35);
    float ca2=cos(-tS*1.48),sa2=sin(-tS*1.48);vec2 rp2=mat2(ca2,-sa2,sa2,ca2)*dp/max(rn,0.35);
    float swirlA=bhN99(rp1*2.4+vec2(rn*1.8,-rn*1.1))*0.62+bhN99(rp2*5.2-vec2(rn*2.6,-rn*1.5))*0.38;
    float archW=smoothstep(0.08,0.68,abs(dp.y));
    float ab99=(rn-(1.11+0.12*swirlA))/(0.16+0.09*swirlA);
    float archBand=exp(-ab99*ab99)*archW;
    float lowerDim=dp.y<0.0?0.68:1.0;
    float arch=archBand*lowerDim*(0.55+0.68*swirlA);
    vec2 ed=vec2(dp.x,dp.y*4.3);
    float er=length(ed);
    float ec1=cos(-tS*1.25),es1=sin(-tS*1.25);vec2 ep1=mat2(ec1,-es1,es1,ec1)*ed/max(er,0.4);
    float ec2=cos(-tS*1.85),es2=sin(-tS*1.85);vec2 ep2=mat2(ec2,-es2,es2,ec2)*ed/max(er,0.4);
    float diskS=bhN99(ep1*2.8+vec2(er*1.5-uBH2.y*0.45,er*0.9))*0.58+bhN99(ep2*6.0-vec2(er*2.4-uBH2.y*0.85,-er*1.2))*0.42;
    float diskFade=smoothstep(0.88,1.22,er)*(1.0-smoothstep(1.35,3.1,er));
    float frontBand=diskFade*(0.5+0.78*diskS)*mix(0.45,1.0,smoothstep(-0.35,0.25,-dp.y));
    float ph99=(rn-1.015)/0.048;
    float photon=exp(-ph99*ph99)*(0.78+0.25*swirlA);
    float totDisk=clamp(frontBand*0.88+arch*0.82,0.0,1.0)*W*farMask;
    float hot=clamp(photon*1.15+(1.0-smoothstep(1.0,2.2,er))*diskFade*0.7+archBand*0.55,0.0,1.0);
    vec3 midGas=vec3(0.58,0.28,1.0);
    vec3 hotGas=vec3(1.0,0.93,1.0);
    vec3 dCol=mix(midGas,hotGas,hot*hot)*dop;
    bhDark=clamp(totDisk*0.66*(1.0-hot*0.58),0.0,0.66);
    bhGlow+=(dCol*totDisk*0.86+mix(vec3(0.75,0.52,1.0),vec3(1.0,0.95,1.0),0.7)*photon*0.92*W*farMask*dop);
    bhDark=max(bhDark,(1.0-smoothstep(0.94,1.005,rn))*0.94*W*farMask);
  }
  if(uBH2.z>0.001&&farMask>0.001){
    float sw=uBH2.z;float sr=R*(1.1+sw*9.5);float bw=max(R*1.15,0.032);
    float sw99=(r-sr)/bw;
    float band=exp(-sw99*sw99)*(1.0-sw)*(1.0-sw)*farMask;
    bhGlow+=vec3(0.76,0.6,1.0)*band*0.36;
  }
}
vec2 px99=vec2(uOut.y,uOut.z)*0.6667;
vec3 c0=texture2D(uScene,uv).rgb;
vec3 c;
if(uSharp>0.01){
  vec3 cN=texture2D(uScene,uv+vec2(0.0,px99.y)).rgb,cS=texture2D(uScene,uv-vec2(0.0,px99.y)).rgb;
  vec3 cE=texture2D(uScene,uv+vec2(px99.x,0.0)).rgb,cW=texture2D(uScene,uv-vec2(px99.x,0.0)).rgb;
  vec3 mnC=min(c0,min(min(cN,cS),min(cE,cW))),mxC=max(c0,max(max(cN,cS),max(cE,cW)));
  float sp99=max(mxC.r-mnC.r,max(mxC.g-mnC.g,mxC.b-mnC.b));
  float w99=uSharp*mix(0.14,0.23,1.0-smoothstep(0.05,0.45,sp99));
  vec3 shC=clamp(c0*(1.0+4.0*w99)-(cN+cS+cE+cW)*w99,mnC,mxC);
  c=shC;
}else{c=c0;}
vec3 b=texture2D(uB1,uv).rgb*uBl.x+texture2D(uB2,uv).rgb*uBl.y;
c=mix(c+b*max(vec3(0.0),1.0-c*0.32),vec3(0.035,0.012,0.08),bhDark)+bhGlow;
c*=0.95;
vec3 cSoft=c/(1.0+max(c-vec3(0.6),0.0)*0.85);
vec3 cAces=clamp((c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14),0.0,1.0);
c=mix(cSoft,cAces,0.42);
float l=dot(c,vec3(0.299,0.587,0.114));c=mix(vec3(l),c,1.08);
c=c*c*(3.0-2.0*c)*0.1+c*0.9;
c*=mix(vec3(0.93,0.985,1.06),vec3(1.06,1.01,0.94),smoothstep(0.12,0.72,l));
{float o97=outline97(uv);c=mix(c,vec3(0.015,0.012,0.02),o97);}
vec2 q=vUV-0.5;float v=1.0-dot(q,q)*uBl.z;c*=v;
float eD=smoothstep(0.24,0.74,length(q)*1.65);
c=mix(c,c*vec3(1.25,0.55,0.55),uHurt*smoothstep(0.15,0.75,length(q)*1.6));
c=mix(c,c*vec3(1.22,0.42,0.42)+vec3(0.26,0.02,0.03),uFx99.x*eD*0.58);
c=mix(c,mix(c,vec3(0.62,0.88,1.0),0.68),uFx99.y*eD*0.62);
if(uFx99.z>0.01){float angD=atan(q.y,q.x);float lnD=smoothstep(0.72,0.98,sin(angD*28.0+uBH2.y*12.0)*0.5+0.5)*smoothstep(0.45,0.86,length(q)*1.6);c+=vec3(0.84,0.94,1.0)*lnD*uFx99.z*0.22;}
c+=uUltC*uFx99.w*eD*0.32;
gl_FragColor=vec4(clamp(c,0.0,1.0),1.0);}`;
const FS_FXAA99 = FSP + `uniform sampler2D uScene;uniform vec2 uPx;uniform vec4 uFx99;uniform vec3 uUltC;uniform float uTime;varying vec2 vUV;
float lm99(vec3 c){return dot(c,vec3(0.299,0.587,0.114));}
void main(){
  vec3 cM=texture2D(uScene,vUV).rgb;
  vec3 cNW=texture2D(uScene,vUV+vec2(-uPx.x,-uPx.y)).rgb,cNE=texture2D(uScene,vUV+vec2(uPx.x,-uPx.y)).rgb;
  vec3 cSW=texture2D(uScene,vUV+vec2(-uPx.x,uPx.y)).rgb,cSE=texture2D(uScene,vUV+vec2(uPx.x,uPx.y)).rgb;
  float lM=lm99(cM),lNW=lm99(cNW),lNE=lm99(cNE),lSW=lm99(cSW),lSE=lm99(cSE);
  float lMin=min(lM,min(min(lNW,lNE),min(lSW,lSE))),lMax=max(lM,max(max(lNW,lNE),max(lSW,lSE)));
  vec3 c=cM;
  if(lMax-lMin>0.06){
    vec2 dir=vec2(-((lNW+lNE)-(lSW+lSE)),(lNW+lSW)-(lNE+lSE));
    float red=max((lNW+lNE+lSW+lSE)*0.03125,0.0078125);
    dir=clamp(dir/(min(abs(dir.x),abs(dir.y))+red),vec2(-4.0),vec2(4.0))*uPx;
    vec3 a=0.5*(texture2D(uScene,vUV+dir*-0.1667).rgb+texture2D(uScene,vUV+dir*0.1667).rgb);
    vec3 b=a*0.5+0.25*(texture2D(uScene,vUV+dir*-0.5).rgb+texture2D(uScene,vUV+dir*0.5).rgb);
    float lB=lm99(b);c=(lB<lMin||lB>lMax)?a:b;
  }
  vec2 q=vUV-0.5;float eD=smoothstep(0.24,0.74,length(q)*1.65);
  c=mix(c,c*vec3(1.22,0.42,0.42)+vec3(0.26,0.02,0.03),uFx99.x*eD*0.55);
  c=mix(c,mix(c,vec3(0.62,0.88,1.0),0.68),uFx99.y*eD*0.58);
  if(uFx99.z>0.01){float lnD=smoothstep(0.72,0.98,sin(atan(q.y,q.x)*28.0+uTime*12.0)*0.5+0.5)*smoothstep(0.45,0.86,length(q)*1.6);c+=vec3(0.84,0.94,1.0)*lnD*uFx99.z*0.2;}
  c+=uUltC*uFx99.w*eD*0.3;
  gl_FragColor=vec4(clamp(c,0.0,1.0),1.0);
}`;
function mkProg(vs, fs, attrs) {
  const p = gl.createProgram();
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error('Shader error: ' + gl.getShaderInfoLog(o)); gl.attachShader(p, o); };
  sh(gl.VERTEX_SHADER, vs); sh(gl.FRAGMENT_SHADER, fs);
  attrs.forEach((a, i) => gl.bindAttribLocation(p, i, a));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error('Link error: ' + gl.getProgramInfoLog(p));
  const u = {}, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const info = gl.getActiveUniform(p, i); u[info.name] = gl.getUniformLocation(p, info.name); }
  return { p, u, n: attrs.length };
}
const PR = {
  world: mkProg(VS_WORLD, FS_WORLD, ['aPos', 'aNor', 'aCol', 'aSway']),
  water: mkProg(VS_WATER, FS_WATER, ['aPos']),
  sky: mkProg(VS_SKY, FS_SKY, ['aPos']),
  fx: mkProg(VS_FX, FS_FX, ['aPos', 'aCol', 'aUV']),
  storm: mkProg(VS_STORM, FS_STORM, ['aPos']),
  shadow: mkProg(VS_SHADOW, FS_SHADOW, ['aPos', 'aNor', 'aCol', 'aSway']),
  bright: mkProg(VS_Q, FS_BRIGHT, ['aPos']), blur: mkProg(VS_Q, FS_BLUR, ['aPos']), comp: mkProg(VS_Q, FS_COMP, ['aPos']), fxaa99: mkProg(VS_Q, FS_FXAA99, ['aPos'])
};
let attrOn = 0, curProg = null;
function useProg(pr) {
  if (curProg !== pr) { gl.useProgram(pr.p); curProg = pr; }
  for (let i = attrOn; i < pr.n; i++) gl.enableVertexAttribArray(i);
  for (let i = pr.n; i < attrOn; i++) gl.disableVertexAttribArray(i);
  attrOn = pr.n;
  return pr.u;
}

/* ---------- Mesh builder: flat-shaded low-poly, vertex = pos3 nor3 col4(rgb+emissive) sway1 ---------- */
const ICO = (() => {
  const t = (1 + Math.sqrt(5)) / 2;
  const v = [[-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]].map(p => { const l = hyp3(p[0], p[1], p[2]); return [p[0] / l, p[1] / l, p[2] / l]; });
  const f = [[0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8], [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1]];
  const sub = (src) => {
    const vv = src.v.map(p => p.slice()), cache = {}, nf = [];
    const mid = (a, b) => { const k = a < b ? a + '_' + b : b + '_' + a; if (cache[k] !== undefined) return cache[k]; const p = [(vv[a][0] + vv[b][0]) / 2, (vv[a][1] + vv[b][1]) / 2, (vv[a][2] + vv[b][2]) / 2]; const l = hyp3(p[0], p[1], p[2]); vv.push([p[0] / l, p[1] / l, p[2] / l]); return (cache[k] = vv.length - 1); };
    for (const [a, b, c] of src.f) { const ab = mid(a, b), bc = mid(b, c), ca = mid(c, a); nf.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]); }
    return { v: vv, f: nf };
  };
  const d0 = { v, f }, d1 = sub(d0);
  return [d0, d1, sub(sub(d1))];   /* (the third: 1280 faces, for a big round thing seen close — the black hole) */
})();

/* a surface's material (MAT89) rides in the vertex colour's alpha with the glow: a = glow + 2 x material (glow 0..1). */
const MB89 = { mat: 0, auto: null, rng: null, det: 0, seg: 1, smooth: 0, round: 0 }, _c89 = [0, 0, 0], _p89 = new Float64Array(9), _n89 = new Float64Array(9), _o89a = [0, 1, 2], _o89b = [0, 2, 1];   /* (rng — a builder's own dice; det, seg, smooth — rounder shapes for the summons; round — the island's lumps lit smooth while it is made) */
class MB {
  constructor(rng) { this.f = new Float32Array(8192); this.n = 0; this.m = M4.create(); this.st = []; this.rng = rng || MB89.rng || Math.random; this.mat = MB89.mat; this.auto = MB89.auto; }
  enc89(c, e) { let m = this.mat; if (this.auto) m = mat89auto(this.auto, c, e, m); return m > 0 ? Math.min(Math.max(e || 0, 0), 1.99) + 2 * m : e; }
  grow(k) { if (this.n + k > this.f.length) { let L = this.f.length * 2; while (L < this.n + k) L *= 2; const g = new Float32Array(L); g.set(this.f.subarray(0, this.n)); this.f = g; } }
  push() { this.st.push(new Float32Array(this.m)); return this; }
  pop() { this.m = this.st.pop(); return this; }
  t(x, y, z) { M4.translate(this.m, x, y, z); return this; }
  ry(a) { M4.rotY(this.m, a); return this; }
  rx(a) { M4.rotX(this.m, a); return this; }
  rz(a) { M4.rotZ(this.m, a); return this; }
  s(x, y, z) { M4.scale(this.m, x, y === undefined ? x : y, z === undefined ? x : z); return this; }
  vc(c, v) { if (!v) return c; const k = 1 + (this.rng() - 0.5) * v; return [c[0] * k, c[1] * k, c[2] * k]; }
  triW(ax, ay, az, bx, by, bz, cx, cy, cz, c, e, sa, sb, sc) {
    this.grow(33);
    const ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az;
    let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx; const l = hyp3(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const f = this.f; let n = this.n; if (this.mat || this.auto) e = this.enc89(c, e);
    f[n++] = ax; f[n++] = ay; f[n++] = az; f[n++] = nx; f[n++] = ny; f[n++] = nz; f[n++] = c[0]; f[n++] = c[1]; f[n++] = c[2]; f[n++] = e; f[n++] = sa;
    f[n++] = bx; f[n++] = by; f[n++] = bz; f[n++] = nx; f[n++] = ny; f[n++] = nz; f[n++] = c[0]; f[n++] = c[1]; f[n++] = c[2]; f[n++] = e; f[n++] = sb;
    f[n++] = cx; f[n++] = cy; f[n++] = cz; f[n++] = nx; f[n++] = ny; f[n++] = nz; f[n++] = c[0]; f[n++] = c[1]; f[n++] = c[2]; f[n++] = e; f[n++] = sc;
    this.n = n;
  }
  tri(a, b, c, col, e, sw) {
    const m = this.m, a0 = a[0], a1 = a[1], a2 = a[2], b0 = b[0], b1 = b[1], b2 = b[2], c0 = c[0], c1 = c[1], c2 = c[2];
    this.triW(m[0] * a0 + m[4] * a1 + m[8] * a2 + m[12], m[1] * a0 + m[5] * a1 + m[9] * a2 + m[13], m[2] * a0 + m[6] * a1 + m[10] * a2 + m[14],
      m[0] * b0 + m[4] * b1 + m[8] * b2 + m[12], m[1] * b0 + m[5] * b1 + m[9] * b2 + m[13], m[2] * b0 + m[6] * b1 + m[10] * b2 + m[14],
      m[0] * c0 + m[4] * c1 + m[8] * c2 + m[12], m[1] * c0 + m[5] * c1 + m[9] * c2 + m[13], m[2] * c0 + m[6] * c1 + m[10] * c2 + m[14],
      col, e || 0, sw ? sw[0] : 0, sw ? sw[1] : 0, sw ? sw[2] : 0);
  }
  quad(a, b, c, d, col, e) { this.tri(a, b, c, col, e); this.tri(a, c, d, col, e); }
  triN(a, b, c, na, nb, nc, col, e, sw) {   /* a triangle with a normal per corner (the island's round shapes): wound to face them, its sway kept; col: one colour, or one per corner */
    const m = this.m, f = this.f, P = _p89, N = _n89, A = [a, b, c], B = [na, nb, nc];
    for (let k = 0; k < 3; k++) { const p = A[k], q = B[k], i = k * 3;
      P[i] = m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]; P[i + 1] = m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]; P[i + 2] = m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14];
      const x = m[0] * q[0] + m[4] * q[1] + m[8] * q[2], y = m[1] * q[0] + m[5] * q[1] + m[9] * q[2], z = m[2] * q[0] + m[6] * q[1] + m[10] * q[2], l = hyp3(x, y, z) || 1; N[i] = x / l; N[i + 1] = y / l; N[i + 2] = z / l; }
    const ux = P[3] - P[0], uy = P[4] - P[1], uz = P[5] - P[2], vx = P[6] - P[0], vy = P[7] - P[1], vz = P[8] - P[2];
    const o = (uy * vz - uz * vy) * (N[0] + N[3] + N[6]) + (uz * vx - ux * vz) * (N[1] + N[4] + N[7]) + (ux * vy - uy * vx) * (N[2] + N[5] + N[8]) < 0 ? _o89b : _o89a;
    const per = Array.isArray(col[0]); if (this.mat || this.auto) e = this.enc89(per ? col[0] : col, e);
    this.grow(33); let n = this.n;
    for (const k of o) { const i = k * 3, C = per ? col[k] : col; f[n++] = P[i]; f[n++] = P[i + 1]; f[n++] = P[i + 2]; f[n++] = N[i]; f[n++] = N[i + 1]; f[n++] = N[i + 2]; f[n++] = C[0]; f[n++] = C[1]; f[n++] = C[2]; f[n++] = e; f[n++] = sw ? sw[k] : 0; }
    this.n = n;
  }
  cyl(seg, r0, r1, h, col, o) {
    if (MB89.smooth && seg >= 5 && !(o && (o.sw0 || o.sw1))) return this.cylS89(seg, r0, r1, h, col, o || {});
    o = o || {}; const e = o.e || 0, vary = o.vary || 0, s0 = o.sw0 || 0, s1 = o.sw1 || 0, rot = o.rot || 0, rd = (this.round || MB89.round) && seg >= 5, CS = [];
    if (rd) for (let i = 0; i < seg; i++) CS.push(this.vc(col, vary));   /* (round: every side's shade first, blended at its edges below) */
    for (let i = 0; i < seg; i++) {
      const a0 = rot + i / seg * TAU, a1 = rot + (i + 1) / seg * TAU;
      const c0 = Math.cos(a0), n0 = Math.sin(a0), c1 = Math.cos(a1), n1 = Math.sin(a1); const c = rd ? CS[i] : this.vc(col, vary);
      const A = [c0 * r0, 0, n0 * r0], B = [c1 * r0, 0, n1 * r0], C = [c1 * r1, h, n1 * r1], D = [c0 * r1, h, n0 * r1];
      if (rd) {   /* the island's round shapes: lit round, not faceted, their shades blended */
        const k = (r0 - r1) / h, NA = [c0, k, n0], NB = [c1, k, n1], mix = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, (p[2] + q[2]) / 2], CA = mix(CS[(i + seg - 1) % seg], c), CB = mix(c, CS[(i + 1) % seg]);
        if (r1 > 1e-4) { this.triN(A, B, C, NA, NB, NB, [CA, CB, CB], e, [s0, s0, s1]); this.triN(A, C, D, NA, NB, NA, [CA, CB, CA], e, [s0, s1, s1]); } else this.triN(A, B, [0, h, 0], NA, NB, [Math.cos((a0 + a1) / 2), k, Math.sin((a0 + a1) / 2)], [CA, CB, c], e, [s0, s0, s1]);
      } else if (r1 > 1e-4) { this.tri(A, B, C, c, e, [s0, s0, s1]); this.tri(A, C, D, c, e, [s0, s1, s1]); } else this.tri(A, B, [0, h, 0], c, e, [s0, s0, s1]);
      if (o.cap0) this.tri([0, 0, 0], B, A, o.capCol || c, e, [s0, s0, s0]);
      if (o.cap1 && r1 > 1e-4) this.tri([0, h, 0], D, C, o.capCol || c, e, [s1, s1, s1]);
    }
    return this;
  }
  cylS89(seg, r0, r1, h, col, o) {   /* a smooth cylinder: its sides shade round, its caps flat */
    const n = Math.max(seg, Math.round(seg * MB89.seg)), e = o.e || 0, c = this.vc(col, o.vary || 0);
    this.lathe([[r0, 0], [r1 > 1e-4 ? r1 : 0, h]], c, { seg: n, e });
    const nc = MB89.seg !== 1 ? Math.round(n * MB89.seg) : n;   /* (the lathe's own count) */
    for (let i = 0; i < nc; i++) { const a0 = i / nc * TAU, a1 = (i + 1) / nc * TAU, c0 = Math.cos(a0), s0 = Math.sin(a0), c1 = Math.cos(a1), s1 = Math.sin(a1);
      if (o.cap0) this.tri([0, 0, 0], [c1 * r0, 0, s1 * r0], [c0 * r0, 0, s0 * r0], o.capCol || c, e);
      if (o.cap1 && r1 > 1e-4) this.tri([0, h, 0], [c0 * r1, h, s0 * r1], [c1 * r1, h, s1 * r1], o.capCol || c, e); }
    return this;
  }
  box(w, h, d, col, o) {
    o = o || {}; const x = w / 2, z = d / 2, e = o.e || 0, vary = o.vary || 0;
    const P = [[-x, 0, -z], [x, 0, -z], [x, 0, z], [-x, 0, z], [-x, h, -z], [x, h, -z], [x, h, z], [-x, h, z]];
    const F = [[0, 1, 2, 3], [7, 6, 5, 4], [0, 4, 5, 1], [1, 5, 6, 2], [2, 6, 7, 3], [3, 7, 4, 0]];
    for (let i = 0; i < 6; i++) { if (i === 0 && o.noBottom) continue; const f = F[i]; const c = this.vc(i === 1 && o.top ? o.top : col, vary); this.tri(P[f[0]], P[f[1]], P[f[2]], c, e); this.tri(P[f[0]], P[f[2]], P[f[3]], c, e); }
    return this;
  }
  ico(r, col, o) {
    o = o || {}; const M = ICO[o.detail > 1 ? 2 : o.detail || MB89.det ? 1 : 0], j = o.jit || 0, sx = o.sx || 1, sy = o.sy || 1, sz = o.sz || 1, sw = o.sw || 0;
    const vv = M.v.map(p => { const k = r * (1 + (j ? (this.rng() - 0.5) * 2 * j : 0)); return [p[0] * k * sx, p[1] * k * sy, p[2] * k * sz]; });
    const gr = o.grad ? (c, f) => { const k = 1 + o.grad * (M.v[f[0]][1] + M.v[f[1]][1] + M.v[f[2]][1]) / 3; return [c[0] * k, c[1] * k, c[2] * k]; } : c => c;   /* (v2.20 grad: a face darker the lower it sits — a crown's shade under itself) */
    if (this.round || MB89.round) {   /* the island's lumps (v2.1): each corner lit as on the smooth shape under it — the same triangles, colours and sway, no facets */
      const S = [sw, sw, sw], e = o.e || 0, nrm = u => [u[0] / sx, u[1] / sy, u[2] / sz], FC = M.f.map((f, i) => gr(this.vc(col, o.vary || 0), f)), VC = M.v.map(() => [0, 0, 0, 0]);
      M.f.forEach((f, i) => { for (const v of f) { const q = VC[v]; q[0] += FC[i][0]; q[1] += FC[i][1]; q[2] += FC[i][2]; q[3]++; } });   /* (each corner the mean of its faces' shades) */
      const vc = v => { const q = VC[v]; return [q[0] / q[3], q[1] / q[3], q[2] / q[3]]; };
      for (const [a, b, c] of M.f) this.triN(vv[a], vv[b], vv[c], nrm(M.v[a]), nrm(M.v[b]), nrm(M.v[c]), [vc(a), vc(b), vc(c)], e, S);
      return this;
    }
    for (const f of M.f) this.tri(vv[f[0]], vv[f[1]], vv[f[2]], gr(this.vc(col, o.vary || 0), f), o.e || 0, [sw, sw, sw]);
    return this;
  }
  crystal(seg, r, h, col, o) {
    o = o || {}; const hb = o.hb !== undefined ? o.hb : h * 0.22, e = o.e !== undefined ? o.e : 0.6;
    for (let i = 0; i < seg; i++) {
      const a0 = i / seg * TAU, a1 = (i + 1) / seg * TAU;
      const A = [Math.cos(a0) * r, 0, Math.sin(a0) * r], B = [Math.cos(a1) * r, 0, Math.sin(a1) * r];
      this.tri(A, B, [0, h, 0], this.vc(col, 0.18), e); this.tri(B, A, [0, -hb, 0], this.vc(col, 0.18), e * 0.7);
    }
    return this;
  }
  /* ---------- smooth surfaces (the mages) ---------- */
  grid(P, col, o) {
    o = o || {}; const R = P.length, C = P[0].length, e = o.e || 0, cf = typeof col === 'function' ? col : null;
    const NV = new Float64Array(R * C * 3), add = (k, x, y, z) => { NV[k] += x; NV[k + 1] += y; NV[k + 2] += z; };
    for (let i = 0; i < R - 1; i++) for (let j = 0; j < C - 1; j++) {
      const a = P[i][j], b = P[i][j + 1], c = P[i + 1][j + 1], d = P[i + 1][j];
      const ux = c[0] - a[0], uy = c[1] - a[1], uz = c[2] - a[2], vx = d[0] - b[0], vy = d[1] - b[1], vz = d[2] - b[2];
      const nx = vy * uz - vz * uy, ny = vz * ux - vx * uz, nz = vx * uy - vy * ux;
      add((i * C + j) * 3, nx, ny, nz); add((i * C + j + 1) * 3, nx, ny, nz); add(((i + 1) * C + j + 1) * 3, nx, ny, nz); add(((i + 1) * C + j) * 3, nx, ny, nz);
    }
    for (let i = 0; i < R; i++) {
      const row = P[i], k0 = i * C * 3; let pole = true;
      for (let j = 1; j < C && pole; j++) if (Math.abs(row[j][0] - row[0][0]) + Math.abs(row[j][1] - row[0][1]) + Math.abs(row[j][2] - row[0][2]) > 1e-7) pole = false;
      if (pole) { let x = 0, y = 0, z = 0; for (let j = 0; j < C; j++) { x += NV[k0 + j * 3]; y += NV[k0 + j * 3 + 1]; z += NV[k0 + j * 3 + 2]; } for (let j = 0; j < C; j++) { NV[k0 + j * 3] = x; NV[k0 + j * 3 + 1] = y; NV[k0 + j * 3 + 2] = z; } }
      else if (o.wrap) { const k1 = k0 + (C - 1) * 3; for (let q = 0; q < 3; q++) NV[k0 + q] = NV[k1 + q] = NV[k0 + q] + NV[k1 + q]; }
    }
    /* each point once through the current matrix: position, unit normal, colour */
    const m = this.m, V = new Float64Array(R * C * 9);
    for (let i = 0; i < R; i++) for (let j = 0; j < C; j++) {
      const p = P[i][j], k = (i * C + j) * 3, q = (i * C + j) * 9, x = p[0], y = p[1], z = p[2], a = NV[k], b = NV[k + 1], c = NV[k + 2];
      V[q] = m[0] * x + m[4] * y + m[8] * z + m[12]; V[q + 1] = m[1] * x + m[5] * y + m[9] * z + m[13]; V[q + 2] = m[2] * x + m[6] * y + m[10] * z + m[14];
      const nx = m[0] * a + m[4] * b + m[8] * c, ny = m[1] * a + m[5] * b + m[9] * c, nz = m[2] * a + m[6] * b + m[10] * c, l = hyp3(nx, ny, nz) || 1;
      V[q + 3] = nx / l; V[q + 4] = ny / l; V[q + 5] = nz / l;
      const cc = cf ? cf(i, j) : col; V[q + 6] = cc[0]; V[q + 7] = cc[1]; V[q + 8] = cc[2];
    }
    /* v2.24: a cell in one colour — o.cell(i, j) (null: as its corners), or in a mage's build (MB89.crisp) where its corners differ sharply: a pattern's edge is a cut, not a blur */
    const cellF = o.cell || null, crisp = MB89.crisp ? CRISP24 : 0, OC = cellF || crisp ? new Float64Array(R * C * 3) : null;
    if (OC) for (let k = 0, q = 6; k < R * C * 3; k += 3, q += 9) { OC[k] = V[q]; OC[k + 1] = V[q + 1]; OC[k + 2] = V[q + 2]; }
    this.grow((R - 1) * (C - 1) * 66);
    for (let i = 0; i < R - 1; i++) for (let j = 0; j < C - 1; j++) {
      const A = (i * C + j) * 9, Bq = (i * C + j + 1) * 9, Cq = ((i + 1) * C + j + 1) * 9, D = ((i + 1) * C + j) * 9;
      if (OC) {
        const ia = (i * C + j) * 3, ib = ia + 3, ic = ((i + 1) * C + j + 1) * 3, id = ic - 3; let cc = cellF ? cellF(i, j) : null, f0 = 0, f1 = 0, f2 = 0;
        if (cc) { f0 = cc[0]; f1 = cc[1]; f2 = cc[2]; }
        else if (crisp) { let mx = 0; for (let h = 0; h < 3; h++) { const v0 = OC[ia + h], v1 = OC[ib + h], v2 = OC[ic + h], v3 = OC[id + h]; mx = Math.max(mx, Math.max(v0, v1, v2, v3) - Math.min(v0, v1, v2, v3)); }
          if (mx > crisp) { cc = OC; f0 = OC[ia]; f1 = OC[ia + 1]; f2 = OC[ia + 2]; } }   /* (the cell takes its first corner's colour: a spot is one cell, a band its rows) */
        for (const [q, k] of [[A, ia], [Bq, ib], [Cq, ic], [D, id]]) { V[q + 6] = cc ? f0 : OC[k]; V[q + 7] = cc ? f1 : OC[k + 1]; V[q + 8] = cc ? f2 : OC[k + 2]; }
      }
      this.triV(V, A, Cq, Bq, e); this.triV(V, A, D, Cq, e);
    }
    return this;
  }
  triV(V, a, b, c, e) {   /* a smooth triangle from transformed points, wound to face its normals; none if it has no area */
    const ux = V[b] - V[a], uy = V[b + 1] - V[a + 1], uz = V[b + 2] - V[a + 2], vx = V[c] - V[a], vy = V[c + 1] - V[a + 1], vz = V[c + 2] - V[a + 2];
    const fx = uy * vz - uz * vy, fy = uz * vx - ux * vz, fz = ux * vy - uy * vx;
    if (fx * fx + fy * fy + fz * fz < 1e-14) return;
    if (fx * (V[a + 3] + V[b + 3] + V[c + 3]) + fy * (V[a + 4] + V[b + 4] + V[c + 4]) + fz * (V[a + 5] + V[b + 5] + V[c + 5]) < 0) { const t = b; b = c; c = t; }
    const f = this.f; let n = this.n; if (this.mat || this.auto) { _c89[0] = V[a + 6]; _c89[1] = V[a + 7]; _c89[2] = V[a + 8]; e = this.enc89(_c89, e); }
    for (const q of [a, b, c]) { f[n++] = V[q]; f[n++] = V[q + 1]; f[n++] = V[q + 2]; f[n++] = V[q + 3]; f[n++] = V[q + 4]; f[n++] = V[q + 5]; f[n++] = V[q + 6]; f[n++] = V[q + 7]; f[n++] = V[q + 8]; f[n++] = e; f[n++] = 0; }
    this.n = n;
  }
  /* a surface of revolution: prof = [[r, y], ...] from the bottom up */
  lathe(prof, col, o) {
    o = o || {}; const seg = MB89.seg !== 1 && !(typeof col === 'function' && col.length >= 2) ? Math.round((o.seg || 12) * MB89.seg) : o.seg || 12, a0 = o.a0 || 0, a1 = o.a1 === undefined ? TAU : o.a1, full = o.a1 === undefined, P = [];
    for (let i = 0; i < prof.length; i++) {
      const [r, y] = prof[i], sz = o.sz ? o.sz(y) : 1, row = [];
      for (let j = 0; j <= seg; j++) {
        const a = a0 + (a1 - a0) * j / seg, k = o.rf ? o.rf(a, y, i) : 1, yy = y + (o.dy ? o.dy(a, y, i) : 0);
        row.push([Math.cos(a) * r * k, yy, Math.sin(a) * r * k * sz + (o.oz ? o.oz(y) : 0)]);
      }
      if (full) row[seg] = row[0].slice();
      P.push(row);
    }
    return this.grid(P, col, Object.assign({ wrap: full }, o));
  }
  /* a smooth ellipsoid (o.sx, o.sy, o.sz); o.cap < 1 keeps only the top part (0.5 = the top half); o.lat, o.lon */
  sphere(r, col, o) {
    o = o || {}; const lat = Math.max(2, Math.round((o.lat || 8) * MB89.seg)), lon = o.lon || 12, cap = o.cap || 1, sx = o.sx || 1, sy = o.sy || 1, sz = o.sz || 1, prof = [];
    for (let i = lat; i >= 0; i--) { const t = Math.PI * cap * i / lat; prof.push([Math.sin(t) * r * sx, Math.cos(t) * r * sy]); }
    return this.lathe(prof, col, { seg: lon, sz: () => sz / sx, e: o.e, a0: o.a0, a1: o.a1 });
  }
  /* a tube along a path: pts = [[x, y, z, r], ...]; rings of o.seg points square to the path */
  tube(pts, col, o) {
    o = o || {}; const seg = o.seg || 8, P = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i], q0 = pts[Math.max(0, i - 1)], q1 = pts[Math.min(pts.length - 1, i + 1)];
      let tx = q1[0] - q0[0], ty = q1[1] - q0[1], tz = q1[2] - q0[2]; const tl = hyp3(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      let sx = 1, sy = 0, sz = 0; if (Math.abs(tx) > 0.9) { sx = 0; sy = 0; sz = 1; }
      let ux = ty * sz - tz * sy, uy = tz * sx - tx * sz, uz = tx * sy - ty * sx; const ul = hyp3(ux, uy, uz) || 1; ux /= ul; uy /= ul; uz /= ul;
      const vx = uy * tz - uz * ty, vy = uz * tx - ux * tz, vz = ux * ty - uy * tx, row = [];
      for (let j = 0; j <= seg; j++) { const a = j / seg * TAU, c = Math.cos(a) * p[3], s = Math.sin(a) * p[3]; row.push([p[0] + ux * c + vx * s, p[1] + uy * c + vy * s, p[2] + uz * c + vz * s]); }
      row[seg] = row[0].slice(); P.push(row);
    }
    return this.grid(P, col, Object.assign({ wrap: true }, o));
  }
  build(keep) { const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf); gl.bufferData(gl.ARRAY_BUFFER, this.f.subarray(0, this.n), gl.STATIC_DRAW); const m = { buf, count: this.n / 11 }; if (keep) m.cpu = this.f.slice(0, this.n); return m; }
}
/* drawMesh(m) lives in (each mesh keeps its vertex layout in a vertex array object) */
function freeMesh(m) { if (m && m.vao) { if (vaoOn15 === m.vao) noVao15(); gl.deleteVertexArray(m.vao); m.vao = null; } if (m && m.buf) gl.deleteBuffer(m.buf); }
//# sourceURL=game/1-core/0040_v83_the-game-as-one-system.js
