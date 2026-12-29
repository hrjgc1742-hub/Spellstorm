/* ===== 1900_v88_3_char.js · 4 Mages & Costumes ===== */ 'use strict';
/* ===== The characters' surfaces: materials ===== */
const MAT89 = { cloth: 1, silk: 2, leather: 3, metal: 4, gold: 5, skin: 6, hair: 7, wood: 8, stone: 9, gem: 10, bone: 11, scale: 12, bark: 13, lava: 14, ice: 15, water: 16, fur: 17, leaf: 18, spirit: 19, flame: 20, eye: 21, feather: 22, chitin: 23, membrane: 24, glow: 25, planks: 26, net: 27 };
/* a mage's builders: the palette tells the skin */
function mat89auto(A, c, e, m) {
  if (A && A.fn) return A.fn(c, e, m);   /* (a look's own rule: 1940) */
  if (e >= 0.55) return MAT89.glow;
  const k3 = (s, tol) => { const ss = s[0] * s[0] + s[1] * s[1] + s[2] * s[2]; if (!(ss > 1e-4)) return false; const k = (c[0] * s[0] + c[1] * s[1] + c[2] * s[2]) / ss; return k > 0.74 && k < 1.16 && Math.abs(c[0] - k * s[0]) < tol && Math.abs(c[1] - k * s[1]) < tol && Math.abs(c[2] - k * s[2]) < tol; };
  if (A.skin && k3(A.skin, 0.035)) return MAT89.skin;
  const t = A.trim; if (t && k3(t, 0.03)) { const mx = Math.max(t[0], t[1], t[2]), mn = Math.min(t[0], t[1], t[2]); if (t[0] > 0.55 && t[2] < 0.62 * t[1]) return MAT89.gold; if (mx - mn < 0.1 && mx > 0.6) return MAT89.metal; }
  return m;
}
const VS_CHAR89 = `#version 300 es
in vec3 aPos;in vec3 aNor;in vec4 aCol;in float aSway;
uniform mat4 uVP;uniform mat4 uModel;uniform float uTime;uniform vec3 uCam;uniform vec2 uFog;uniform mat4 uLVP;uniform mat4 uBones[`+NBONE855+`];
out vec3 vNor;out vec4 vCol;out float vFog;out float vY;out float vCD;out vec3 vW;out vec4 vLS;out vec3 vO;out vec3 vON;
void main(){
  mat4 M=uModel;float sw=aSway;if(aSway<-0.5){`+SKIN855+`sw=0.0;}
  vec4 wp=M*vec4(aPos,1.0);
  if(sw>0.0){float t=uTime*1.6+wp.x*0.11+wp.z*0.07;wp.x+=sin(t)*sw*0.3;wp.z+=cos(t*0.83)*sw*0.22;}
  vNor=(M*vec4(aNor,0.0)).xyz;vec3 sn=normalize(vNor+vec3(0.0,1e-5,0.0));vCol=aCol;vY=wp.y;vW=wp.xyz;vLS=uLVP*vec4(wp.xyz+sn*0.09,1.0);vO=aPos;vON=aNor;
  vCD=length(wp.xyz-uCam);float hk=clamp((uCam.y-45.0)/160.0,0.0,1.0);
  float df99=smoothstep(uFog.x*(1.0+hk*1.4),uFog.y*(1.0+hk*1.4),vCD);
  float hf99=exp(-max(0.0,wp.y+0.5)*0.085)*smoothstep(26.0,210.0,vCD)*0.36*(1.0-hk*0.65);
  vFog=clamp(max(df99,hf99+df99*hf99*0.25),0.0,1.0);
  gl_Position=uVP*wp;
}`;
/* the instanced shapes (a weapon's moving parts): the same surfaces */
const VS_CHARI89 = `#version 300 es
in vec3 aPos;in vec3 aNor;in vec4 aCol;in float aSway;in vec4 iPos;in vec4 iRot;in vec4 iCol;in vec3 iScl;
uniform mat4 uVP;uniform float uTime;uniform vec3 uCam;uniform vec2 uFog;uniform mat4 uLVP;
out vec3 vNor;out vec4 vCol;out float vFog;out float vY;out float vCD;out vec3 vW;out vec4 vLS;out vec3 vO;out vec3 vON;
vec3 qr(vec4 q,vec3 v){return v+2.0*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){
  vec3 s=iScl*iPos.w;vec3 p=qr(iRot,aPos*s)+iPos.xyz;
  vNor=qr(iRot,aNor/max(abs(s),vec3(0.001)));vec3 sn=normalize(vNor+vec3(0.0,1e-5,0.0));float mt=floor(aCol.a*0.5);vCol=vec4(aCol.rgb*iCol.rgb,2.0*mt+clamp(aCol.a-2.0*mt+iCol.a,0.0,1.0));
  vY=p.y;vW=p;vLS=uLVP*vec4(p+sn*0.09,1.0);vCD=length(p-uCam);float hk99=clamp((uCam.y-45.0)/160.0,0.0,1.0);float df99=smoothstep(uFog.x*(1.0+hk99*1.4),uFog.y*(1.0+hk99*1.4),vCD);float hf99=exp(-max(0.0,p.y+0.5)*0.085)*smoothstep(26.0,210.0,vCD)*0.36*(1.0-hk99*0.65);vFog=clamp(max(df99,hf99+df99*hf99*0.25),0.0,1.0);vO=aPos*s;vON=aNor;
  gl_Position=uVP*vec4(p,1.0);
}`;
const FS_CHAR89 = `#version 300 es
precision highp float;
uniform vec3 uSun;uniform vec3 uSunCol;uniform vec3 uSky;uniform vec3 uGnd;uniform vec3 uFogCol;
uniform vec3 uTint;uniform vec3 uEmit;uniform float uAlpha;uniform float uTime;uniform vec3 uCam;
uniform sampler2D uShadow;uniform vec4 uShP;uniform vec4 uLP[8];uniform vec4 uLC[8];uniform float uLN;
uniform float uMat;uniform float uWO;uniform float uQ;
in vec3 vNor;in vec4 vCol;in float vFog;in float vY;in float vCD;in vec3 vW;in vec4 vLS;in vec3 vO;in vec3 vON;
out vec4 oCol;
float h31(vec3 p){p=fract(p*0.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm3(vec3 p){return 0.5*vn3(p)+0.25*vn3(p*2.03+1.7)+0.125*vn3(p*4.01+3.1)+0.0625*vn3(p*8.07+5.3);}
/* the distance to the nearest edge between cells (cracks, scales): 2 x 2 x 2 cells round the point, cheap enough */
float edge3(vec3 p){vec3 i=floor(p),f=fract(p);float d1=9.0,d2=9.0;
  for(int z=0;z<2;z++)for(int y=0;y<2;y++)for(int x=0;x<2;x++){vec3 g=vec3(float(x),float(y),float(z))-1.0+step(0.5,f);vec3 o=vec3(h31(i+g),h31(i+g+17.31),h31(i+g+41.7));vec3 r=g+o-f;float d=dot(r,r);if(d<d1){d2=d1;d1=d;}else if(d<d2)d2=d;}
  return sqrt(d2)-sqrt(d1);}
/* a honeycomb: 0 at a cell's middle, 0.5 at its edge (cells 1 across) */
float hx27(vec2 q){vec2 r=vec2(1.0,1.732),a=mod(q,r)-r*0.5,b=mod(q-r*0.5,r)-r*0.5,g=abs(dot(a,a)<dot(b,b)?a:b);return max(dot(g,vec2(0.5,0.866)),g.x);}
float c27(vec2 q,float lw,float pq){return smoothstep(0.5-lw-pq,0.5-lw+pq,hx27(q));}
float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float shadowAt(vec3 n){
  if(uShP.w<0.5)return 1.0;
  vec3 p=vLS.xyz/vLS.w*0.5+0.5;
  if(p.x<=0.001||p.x>=0.999||p.y<=0.001||p.y>=0.999||p.z>=1.0)return 1.0;
  float ndl=max(dot(n,uSun),0.0);
  float b=uShP.y*(1.0+2.8*(1.0-ndl)),o=uShP.x*1.55,s=0.0,z=p.z-b;
  float rot=h21(floor(gl_FragCoord.xy))*6.2831853;
  float ca=cos(rot),sa=sin(rot);
  mat2 R=mat2(ca,-sa,sa,ca);
  for(int i=0;i<9;i++){
    float fi=float(i)+0.5;
    float r=sqrt(fi/9.0)*o;
    float th=fi*2.3999632;
    vec2 off=R*vec2(cos(th)*r,sin(th)*r);
    s+=step(z,texture(uShadow,p.xy+off).r);
  }
  float e=max(abs(p.x-0.5),abs(p.y-0.5));
  return mix(s*(1.0/9.0),1.0,smoothstep(0.4,0.49,e));
}
void main(){
  float a=vCol.a,mt=floor(a*0.5+1e-4),em=a-2.0*mt;if(uMat>0.5)mt=uMat;int M=int(mt+0.5);
  vec3 n=normalize(gl_FrontFacing?vNor:-vNor);
  vec3 V=normalize(uCam-vW);
  vec3 base=vCol.rgb*uTint;
  vec3 p=vO;float hi=uQ*(1.0-uWO);          /* hi: the fine patterns and bumps (not on Low, not on a cloth in world space) */
  float px=max(length(fwidth(vO)),1e-5);   /* how much of the surface one pixel covers */
  float spec=0.0,shin=20.0,rim=0.1,wrap=0.0,bump=0.0,h=0.0,met=0.0,back=0.0;vec3 glow=vec3(0.0);vec3 rimC=mix(uSky,uSunCol,0.35);
  if(M==1){            /* CLOTH: smooth anime-painterly weave with crisp moonlight edge rim */
    float f=300.0,aa=hi*(1.0-smoothstep(0.08,0.3,px*f*0.16));
    float w=0.5+0.25*sin(p.y*f)+0.25*sin((p.x+p.z)*f*0.93);float fo=uQ>0.5?fbm3(p*vec3(6.0,2.4,6.0)):vn3(p*4.0);
    h=w*aa*0.22+fo*0.48;base*=mix(1.0,0.96+0.06*w,aa)*(0.92+0.14*fo);rim=0.44;rimC=mix(uSky,vec3(0.62,0.84,1.0),0.55);spec=0.08;shin=12.0;bump=0.16*hi;
  } else if(M==2){     /* SILK: luminous ribbons & trim with cool sheen */
    float fo=vn3(p*vec3(4.0,1.6,4.0));h=fo;base*=0.94+0.1*fo;spec=0.52;shin=38.0;rim=0.52;rimC=mix(uSky,vec3(0.75,0.88,1.0),0.6);bump=0.14*hi;
  } else if(M==3){     /* LEATHER: a pebbled grain, a dull shine, darker where it creases */
    float g=vn3(p*160.0)*0.55+vn3(p*38.0)*0.45;h=g;base*=0.8+0.3*g;spec=0.22;shin=16.0;rim=0.12;bump=0.7*hi;
  } else if(M==4||M==5){ /* METAL (iron) and GOLD: brushed, the sky and ground in it, a hard shine; gold is engraved */
    float aa=1.0-smoothstep(0.003,0.02,px),br=mix(0.5,vn3(vec3(p.x*30.0,p.y*420.0,p.z*30.0)),aa);h=br*0.3;   /* (aa: the fine brushing and engraving fade from afar, not shimmer) */
    if(M==5){float en=smoothstep(0.44,0.5,vn3(p*90.0))*(1.0-smoothstep(0.54,0.6,vn3(p*90.0)))*aa;h+=en*0.5;base*=1.0-0.16*en;}
    vec3 R=reflect(-V,n);vec3 env=mix(uGnd*1.1,uSky*1.5+uSunCol*0.25,smoothstep(-0.25,0.35,R.y));
    float eL=dot(env,vec3(0.3,0.5,0.2));base=base*(0.32+1.25*eL)*(0.9+0.2*br);spec=M==5?1.1:0.9;shin=M==5?48.0:64.0;met=1.0;rim=0.16;bump=0.45*hi;
  } else if(M==6){     /* SKIN: luminous soft cel-wrap with subtle warm blush */
    base*=1.02;wrap=0.55;spec=0.06;shin=14.0;rim=0.22;rimC=vec3(0.95,0.88,0.92);h=0.5;bump=0.0;
  } else if(M==7){     /* HAIR: silky anime angel-ring sheen + subtle vertical strand flow + crisp icy rim */
    float s=vn3(vec3(p.x*110.0,p.y*6.0,p.z*110.0))*0.65+vn3(vec3(p.x*42.0,p.y*3.5,p.z*42.0))*0.35;
    float halo=pow(clamp(1.0-abs(n.y*0.85+0.15-0.42),0.0,1.0),9.0)*0.34;
    h=s*0.4;base=base*(0.88+0.22*s)+vec3(0.88,0.94,1.0)*halo*(0.55+0.45*s);spec=0.38;shin=28.0;rim=0.52;rimC=mix(uSky,vec3(0.76,0.9,1.0),0.72);bump=0.14*hi;
  } else if(M==8){     /* WOOD: rings and streaks along the grain */
    float r=length(p.xz)*95.0+fbm3(p*vec3(5.0,0.7,5.0))*5.0;float g=smoothstep(0.15,0.55,abs(fract(r)-0.5)*2.0);float st=vn3(vec3(p.x*60.0,p.y*3.0,p.z*60.0));
    h=g*0.5+st*0.5;base*=0.74+0.22*g+0.12*st;spec=0.12;shin=14.0;bump=0.5*hi;
  } else if(M==9){     /* STONE: grit and blotches, cracks */
    float b=fbm3(p*7.0);float g=vn3(p*70.0);float cr=uQ>0.5?smoothstep(0.0,0.06,edge3(p*3.2)):1.0;
    h=b*0.6+g*0.25+cr*0.4;base*=(0.66+0.48*b)*(0.9+0.15*g)*mix(0.55,1.0,cr);spec=0.06;shin=10.0;rim=0.08;bump=1.1*hi;
  } else if(M==10||M==25){ /* a GEM, a GLOW: lit from inside, brighter at its edges, sparkles turning in it */
    float F=pow(max(1.0-max(dot(n,V),0.0),1e-4),2.0);float sp=step(0.965,h31(floor(p*70.0)+floor(uTime*3.0)));
    glow+=base*(0.25+0.85*F)+vec3(1.0)*sp*0.5*hi;spec=1.0;shin=90.0;rim=0.2;em=max(em,M==25?em:0.4);
  } else if(M==11){    /* BONE: porous, ivory, yellowed in its hollows */
    float g=vn3(p*110.0);float y=fbm3(p*6.0);h=g*0.6+y*0.4;base*=(0.84+0.2*g)*mix(vec3(0.86,0.8,0.66),vec3(1.0),y);spec=0.18;shin=18.0;bump=0.6*hi;
  } else if(M==12||M==23){ /* SCALES (a dragon, a drake), CHITIN (a worm): overlapping plates with dark seams; chitin is glossy */
    vec3 q=M==12?p*vec3(9.0,13.0,9.0):p*vec3(5.0,11.0,5.0);float e=edge3(q);float pl=smoothstep(0.0,0.14,e);
    h=pl+0.25*vn3(q*3.0);base*=mix(0.45,1.06,pl)*(0.9+0.15*vn3(q*0.7));spec=M==23?0.7:0.42;shin=M==23?50.0:30.0;rim=0.16;bump=1.0*hi;
  } else if(M==13){    /* BARK: deep ridges up the trunk, moss in the hollows */
    float an=atan(p.z,p.x);float r=an*10.0+fbm3(p*vec3(3.0,0.9,3.0))*6.0+p.y*0.6;float rd=abs(sin(r));float ms=smoothstep(0.55,0.75,fbm3(p*4.0+3.0));
    h=rd;base*=0.55+0.55*rd;base=mix(base,vec3(0.22,0.34,0.12),ms*(1.0-rd)*0.7);spec=0.04;shin=8.0;bump=1.4*hi;
  } else if(M==14){    /* LAVA: black rock, the cracks between its plates glowing and breathing */
    float e=edge3(p*2.6);float cr=1.0-smoothstep(0.0,0.09,e);float b=fbm3(p*6.0);float pu=0.75+0.25*sin(uTime*2.6+b*6.0);
    h=(1.0-cr)*0.8+b*0.3;base*=0.55+0.55*b;glow+=vec3(1.0,0.36,0.06)*cr*pu*1.6+vec3(1.0,0.75,0.3)*(cr*cr*cr)*pu;spec=0.12;shin=14.0;bump=1.0*hi;
  } else if(M==15){    /* ICE: frosted, a white rim, a hard shine, a cold light in it */
    float fr=fbm3(p*14.0);float e=uQ>0.5?1.0-smoothstep(0.0,0.05,edge3(p*4.0)):0.0;
    base=mix(base,vec3(0.86,0.95,1.0),0.3*fr+0.35*e);h=fr*0.4+e*0.4;spec=0.95;shin=70.0;rim=0.55;rimC=vec3(0.85,0.95,1.0);glow+=base*0.12;bump=0.5*hi;
  } else if(M==16){    /* WATER: it runs over the body, caustic light in it, a glassy shine at its edges */
    vec3 q=p*2.2+vec3(0.0,-uTime*1.4,uTime*0.35);float w=fbm3(q);float c2=pow(1.0-abs(sin((w+vn3(q*2.1))*7.0)),6.0);
    float F=pow(max(1.0-max(dot(n,V),0.0),1e-4),3.0);base=mix(base*0.75,base*1.35+vec3(0.08,0.14,0.18),w);glow+=vec3(0.55,0.85,1.0)*(c2*0.35+F*0.4);
    h=w;spec=1.1;shin=80.0;rim=0.4;rimC=vec3(0.75,0.92,1.0);bump=0.6*hi;
  } else if(M==17){    /* FUR: tufts, soft edges that catch the light */
    float s=vn3(vec3(p.x*140.0,p.y*40.0,p.z*140.0))*0.6+vn3(p*22.0)*0.4;h=s;base*=0.68+0.5*s;rim=0.45;rimC=mix(uSky,uSunCol,0.6);spec=0.0;bump=0.6*hi;
  } else if(M==18){    /* LEAF: veins, light through it from behind */
    float v=abs(sin((p.x+p.z)*42.0+vn3(p*9.0)*3.0));float vv=smoothstep(0.0,0.12,v);h=vv;base*=0.78+0.24*vv;back=0.45;spec=0.25;shin=22.0;bump=0.3*hi;
  } else if(M==19){    /* SPIRIT: light that flows through it */
    float f=fbm3(p*3.5+vec3(0.0,uTime*0.9,0.0));glow+=base*(0.35+0.9*f);rim=0.9;rimC=base*1.4+0.2;em=max(em,0.3);
  } else if(M==20){    /* FLAME: it burns upward */
    float f=fbm3(p*vec3(5.0,2.6,5.0)-vec3(0.0,uTime*2.8,0.0));glow+=mix(vec3(1.0,0.28,0.02),vec3(1.0,0.86,0.42),f)*(0.7+0.8*f);em=1.0;
  } else if(M==21){    /* EYE: wet and bright */
    spec=1.25;shin=140.0;rim=0.18;wrap=0.35;
  } else if(M==22){    /* FEATHER: barbs off a quill */
    float b=abs(fract(p.y*60.0+abs(p.x)*40.0)-0.5)*2.0;h=b;base*=0.78+0.28*b;rim=0.3;spec=0.12;bump=0.3*hi;
  } else if(M==24){    /* MEMBRANE: thin skin over veins, the sun through it */
    float v=smoothstep(0.0,0.05,edge3(p*vec3(3.0,6.0,3.0)));base*=mix(0.6,1.0,v);back=0.6;rim=0.2;spec=0.1;h=v;bump=0.4*hi;
  } else if(M==26){    /* PLANKS (the skyship): boards along its length, their seams and ends, the grain */
    vec2 q=abs(vON.y)>0.6?vec2(p.z,p.x):vec2(p.z,p.y);float row=floor(q.y/0.26),fy=fract(q.y/0.26),u=(q.x+h31(vec3(row,3.0,7.0))*4.0)/3.2,fx=fract(u);
    float g=vn3(vec3(q.x*1.6,q.y*34.0,row))*0.6+vn3(vec3(q.x*0.35,row,5.0))*0.4;float sm=smoothstep(0.0,0.08,fy)*(1.0-smoothstep(0.92,1.0,fy))*smoothstep(0.0,0.012,fx)*(1.0-smoothstep(0.988,1.0,fx));
    sm=mix(1.0,sm,1.0-smoothstep(0.015,0.06,px));h=0.35*g+0.65*sm;base*=(0.84+0.2*h31(vec3(row,floor(u),1.0)))*(0.86+0.24*g)*mix(0.5,1.0,sm);spec=0.14;shin=18.0;bump=0.6*hi;
  } else if(M==27){    /* NET (the airship's balloon): cream canvas under a honeycomb of gold cord, three views blended by the slant; from afar the cord fades */
    vec3 wn=pow(abs(vON),vec3(4.0));wn/=wn.x+wn.y+wn.z;vec3 q=p*2.0;float pq=px*2.0,lw=max(0.03,pq*0.45),aa=1.0-smoothstep(0.18,0.4,pq);
    float cord=(wn.x*c27(q.zy,lw,pq)+wn.y*c27(q.xz,lw,pq)+wn.z*c27(q.xy,lw,pq))*aa,fo=vn3(p*vec3(0.9,1.6,0.9));
    base*=0.94+0.08*fo;base=mix(base,base*vec3(0.8,0.72,0.58),cord*(0.25+0.3*aa));h=fo*0.4+cord*0.6;spec=0.1+0.3*cord;shin=22.0;rim=0.2;wrap=0.5;back=0.35;bump=0.3*hi;
  }
  /* the bumps: the pattern's height turned into a slant of the surface (derivatives: no textures, no tangents) */
  if(bump>0.0){vec3 sx=dFdx(vW),sy=dFdy(vW);if(dot(sx,sx)>1e-14&&dot(sy,sy)>1e-14){sx=normalize(sx);sy=normalize(sy);vec2 dh=vec2(dFdx(h),dFdy(h))*bump*0.6;
    vec3 r1=cross(sy,n),r2=cross(n,sx);float det=dot(sx,r1)*(gl_FrontFacing?1.0:-1.0);vec3 g=sign(det)*(dh.x*r1+dh.y*r2);n=normalize(abs(det)*n-g);}}
  float sh=1.0,dl=dot(n,uSun);float d=wrap>0.0?max((dl+wrap)/(1.0+wrap),0.0):max(dl,0.0);
  if(M==1||M==2||M==6||M==7){float cel=smoothstep(0.04,0.34,d)*0.66+smoothstep(0.38,0.82,d)*0.34;d=mix(d,cel,0.62);}
  if(d>0.0||spec>0.0){sh=mix(uShP.z,1.0,shadowAt(n));d*=sh;}
  vec3 amb=mix(uGnd*mix(vec3(1.0),vec3(0.95,1.08,1.28),M==1||M==2||M==7?0.8:0.3),uSky*1.12,n.y*0.5+0.5);
  vec3 c=base*(amb+uSunCol*d*1.06);
  if(M==1||M==2||M==6||M==7)c=max(c,base*vec3(0.24,0.3,0.42));   /* keep character clean & readable in moonlit twilight */
  if(back>0.0)c+=base*uSunCol*max(-dl,0.0)*back*vec3(1.0,0.95,0.6);
  if(wrap>0.0)c+=base*vec3(0.22,0.05,0.02)*smoothstep(0.0,0.35,dl+wrap)*(1.0-smoothstep(0.1,0.6,dl))*sh;
  vec3 lt=vec3(0.0);
  for(int i=0;i<8;i++){if(float(i)>=uLN)break;vec3 L=uLP[i].xyz-vW;float dd=length(L);float at=clamp(1.0-dd/uLP[i].w,0.0,1.0);at*=at;lt+=uLC[i].rgb*(uLC[i].a*at*(0.35+0.65*max(dot(n,L/max(dd,0.001)),0.0)));}
  c+=base*lt;
  if(spec>0.0){vec3 H=normalize(uSun+V);float s=pow(max(dot(n,H),0.0),shin)*spec*sh*step(0.0,dl);c+=uSunCol*s*mix(vec3(1.0),base*1.6+0.1,met);}
  float F=pow(max(1.0-max(dot(n,V),0.0),1e-4),3.0);c+=rimC*F*rim*(0.55+0.45*max(n.y,0.0));
  c+=glow;
  c=mix(c,base*1.45,clamp(em,0.0,1.0))+uEmit;
  if(vY<0.0){c=mix(c,vec3(0.07,0.3,0.4),clamp(-vY*0.16,0.0,0.82));}
  c=mix(c,uFogCol,vFog);
  oCol=vec4(c*uAlpha,uAlpha);
}`;
PR.char = mkProg(VS_CHAR89, FS_CHAR89, ['aPos', 'aNor', 'aCol', 'aSway']);
PR.charI = mkProg(VS_CHARI89, FS_CHAR89, ['aPos', 'aNor', 'aCol', 'aSway', 'iPos', 'iRot', 'iCol', 'iScl']);
/* the frame's characters (renderBase): the character program with the world's light, shadows, fog and lamps */
function charSet89(u, near, far, fog) {
  gl.uniformMatrix4fv(u.uVP, false, VPM); if (u.uModel) gl.uniformMatrix4fv(u.uModel, false, IDM);
  gl.uniform1f(u.uTime, G.time); gl.uniform3f(u.uCam, cam.x, cam.y, cam.z); gl.uniform2f(u.uFog, near, far);
  gl.uniform3fv(u.uSun, TOD.sun); gl.uniform3fv(u.uSunCol, TOD.sc); gl.uniform3fv(u.uSky, TOD.sk); gl.uniform3fv(u.uGnd, TOD.gn);
  gl.uniform3fv(u.uFogCol, fog); gl.uniform3f(u.uTint, 1, 1, 1); gl.uniform3f(u.uEmit, 0, 0, 0); gl.uniform1f(u.uAlpha, 1);
  gl.uniform1i(u.uShadow, 1); gl.uniformMatrix4fv(u.uLVP, false, SHD.lvp); gl.uniform4f(u.uShP, 1.25 / (SHD.size || 1), 0.00035, 1 - 0.88 * (SHD.on ? (SHD.fade !== undefined ? SHD.fade : 1) : 0), SHD.on ? 1 : 0);
  gl.uniform4fv(u['uLP[0]'], LPOS); gl.uniform4fv(u['uLC[0]'], LCOL); gl.uniform1f(u.uLN, nL15);
  gl.uniform1f(u.uMat, 0); gl.uniform1f(u.uWO, 0); gl.uniform1f(u.uQ, VISUAL_PROFILE.detail);
}
function charPass89(near, far, fog) { const u = useProg(PR.char); charSet89(u, near, far, fog); return u; }
/* a mage is built in cloth, its palette telling skin and trim apart (the hair and the eyes are set where they are built) */
//# sourceURL=game/4-mages/1900_v88_3_char.js
