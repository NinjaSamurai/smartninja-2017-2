// landscape: terrain splatting, instanced trees/undergrowth/rocks, grass field, water
import * as THREE from 'three';
import { mat, depthMat, U } from './glsl.js';
export const TILE = 1.6;
const V = THREE.Vector3;
export const WU = { uHgt: { value: null }, uMisc: { value: null }, uMap: { value: new THREE.Vector4() }, uG: { value: null }, uGn: { value: null }, uB: { value: null }, uBn: { value: null }, uFol: { value: null }, uFoln: { value: null }, uWat: { value: null },
  uSeason: { value: new THREE.Vector4(1, 1, 1, 0) }, uGrassA: { value: new THREE.Color('#2c3a14') }, uGrassB: { value: new THREE.Color('#8a8a3c') }, uMoss: { value: new THREE.Vector4(.16, .20, .07, .6) }, uWater: { value: new THREE.Vector4(-.2, 0, 0, 1) }, uWaterC: { value: new THREE.Color('#0d2b2a') }, uWaterK: { value: new THREE.Vector3(3.2, 1.6, 1.5) }, uLay: { value: new Int32Array(8) }, uLayS: { value: new Float32Array(8) }, uW0: { value: null }, uW1: { value: null }, uSign: { value: null }, uGlow: { value: 1.5 } };
const MAPF = `uniform sampler2D uHgt,uMisc; uniform vec4 uMap; vec2 muv(vec2 p){return (p-uMap.xy)*uMap.zw;}\n`;
/* ------------------------------------------------ terrain */
const terrV = MAPF + `in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; void main(){ vP=position; vN=normal; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`;
const LAYF = `uniform sampler2DArray uG,uGn; uniform sampler2D uW0,uW1; uniform int uLay[8]; uniform float uLayS[8];
void layer(int i,vec2 p,vec2 dx,vec2 dy,float k,out vec4 c,out vec4 n){ float s=uLayS[i]; float L=float(uLay[i]); float l=k*8.; float f=fract(l),fi=floor(l); vec2 oa=sin(vec2(3.,7.)*fi),ob=sin(vec2(3.,7.)*(fi+1.)); vec2 q=p*s; dx*=s; dy*=s;
  vec4 a=textureGrad(uG,vec3(q+oa,L),dx,dy); 
  #if TQ>0
  vec4 b=textureGrad(uG,vec3(q+ob,L),dx,dy); float m=smoothstep(.2,.8,f-.12*(a.a-b.a)); c=mix(a,b,m); n=mix(textureGrad(uGn,vec3(q+oa,L),dx,dy),textureGrad(uGn,vec3(q+ob,L),dx,dy),m);
  #else
  c=a; n=textureGrad(uGn,vec3(q+oa,L),dx,dy);
  #endif
}
void ground(vec3 P,vec3 N,out vec3 alb,out vec3 nt,out float rough,out float ao){ vec2 uv=muv2(P.xz); vec4 w0=texture(uW0,uv),w1=texture(uW1,uv); float w[8]=float[8](w0.x,w0.y,w0.z,w0.w,w1.x,w1.y,w1.z,w1.w); vec2 dx=dFdx(P.xz),dy=dFdy(P.xz); float k=texture(uNoise,P.xz*.013).b;
  vec4 C[8]; vec4 Nn[8]; float mx=0.; 
  for(int i=0;i<8;i++){ C[i]=vec4(0.); Nn[i]=vec4(.5,.5,1.,1.); if(w[i]>.02){ layer(i,P.xz,dx,dy,k,C[i],Nn[i]); w[i]=w[i]*(.35+C[i].a); } else w[i]=0.; mx=max(mx,w[i]); }
  float t=0.; vec4 c=vec4(0.),n=vec4(0.); for(int i=0;i<8;i++){ float q=max(w[i]-mx+.16,0.); t+=q; c+=C[i]*q; n+=Nn[i]*q; } c/=t; n/=t; alb=c.rgb*c.rgb; nt=vec3(n.xy*2.-1.,1.); rough=n.z; ao=n.w; }
`;
const terrF = MAPF.replace(/uniform sampler2D uHgt,uMisc; uniform vec4 uMap;/, 'uniform sampler2D uMisc; uniform vec4 uMap;').replace('muv(', 'muv2(') + LAYF + `uniform vec4 uMoss,uWater; uniform sampler2DArray uB,uBn; in vec3 vP; in vec3 vN;
void main(){ vec3 N=normalize(vN); vec3 a,t; float r,ao; ground(vP,N,a,t,r,ao); vec4 ms=texture(uMisc,muv2(vP.xz)); vec3 n=normalize(vec3(N.x+t.x*.9,N.y,N.z-t.y*.9)); // ground textures are laid on xz (v up = -z)
  float steep=smoothstep(.82,.62,N.y); if(steep>.01){ vec3 w=pow(abs(N),vec3(5.)); w/=w.x+w.y+w.z; float S=.34; vec4 cx=texture(uB,vec3(vP.zy*S,12.)),cz=texture(uB,vec3(vP.xy*S,12.)); vec4 nx=texture(uBn,vec3(vP.zy*S,12.)),nz=texture(uBn,vec3(vP.xy*S,12.)); vec3 rk=(cx.rgb*w.x+cz.rgb*w.z)/(w.x+w.z+.001); rk*=rk; vec3 rn=normalize(N+vec3(0.,(nx.y*2.-1.)*w.x+(nz.y*2.-1.)*w.z,0.)*.9+vec3((nz.x*2.-1.)*w.z,0.,(nx.x*2.-1.)*w.x)*.9); float strat=.82+.3*texture(uNoise,vec2(vP.y*.35,vP.x*.02)).g; a=mix(a,rk*strat,steep); n=normalize(mix(n,rn,steep)); r=mix(r,.72,steep); ao=mix(ao,mix(nx.w,nz.w,w.z),steep); }
  float macro=texture(uNoise,vP.xz*.021).g; a*=.80+.42*macro; float wet=max(smoothstep(.25,.0,vP.y-uWater.x)*ms.a*uWater.w,uWet*.8); wet=max(wet,smoothstep(.55,.12,ms.a)*0.); a*=mix(1.,.55,wet); r=mix(r,.28,wet*.85);
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=clamp(r*.92+.06,.2,1.); s.ao=ao*mix(.42,1.,ms.r); s.spec=mix(.6,1.,wet); vec3 v=normalize(uCam-vP); vec3 c=shade(s,vP,v,1.); oCol=vec4(fog(c,vP),1.); }`;
/* ------------------------------------------------ instanced flora */
const INST = `in vec4 aI0; in vec4 aI1; uniform float uTree;
vec3 place(vec3 p,out vec3 nrm,vec3 n,float sway){ float c=cos(aI0.w),s=sin(aI0.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); vec3 q=R*(p*aI1.x); nrm=R*n; q.xz+=q.y*aI1.zw; nrm.xz+=nrm.y*aI1.zw*.0; vec3 b=aI0.xyz; vec3 w=windAt(b+q*.35); float h=q.y/uTree; 
  vec3 o=vec3(w.x,0.,w.z)*h*h*.10*uTree; float ph=dot(b.xz,vec2(.7,1.3)); o+=sway*(vec3(w.x,-.35*abs(w.x),w.z)*.16+vec3(sin(uTime*3.1+ph+q.x*2.3),sin(uTime*3.9+q.z*2.1+ph),cos(uTime*2.7+q.y*1.9+ph))*(.012+.028*length(w.xz))); return b+q+o; }
`;
const leafV = INST + `in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; out vec3 vP; out vec3 vN; out vec2 vU; out vec3 vC; void main(){ vec3 n; vec3 p=place(position,n,normal,color.g*aI1.x); vP=p; vN=n; vU=uv; vC=vec3(color.r,aI1.y,position.y/uTree); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const leafF = `uniform sampler2D uFol,uFoln; uniform vec4 uSeason; uniform vec3 uTintA,uTintB; uniform float uTrans; in vec3 vP; in vec3 vN; in vec2 vU; in vec3 vC;
void main(){ vec4 t=texture(uFol,vU); vec2 px=vU*vec2(textureSize(uFol,0)); vec2 dx=dFdx(px),dy=dFdy(px); float ml=max(0.,.5*log2(max(dot(dx,dx),dot(dy,dy)))); float a=t.a*(1.+ml*.28); a=(a-.45)/max(fwidth(a),1e-4)+.5; if(a<.12) discard; seeThrough(vP,.92);
  vec4 nt=texture(uFoln,vU); vec3 N=normalize(vN); vec3 n=nmap(N,vP,vU,(nt.rg*2.-1.)*.8); vec3 v=normalize(uCam-vP); 
  vec3 alb=t.rgb*t.rgb*mix(uTintA,uTintB,vC.y); Surf s=surf(); s.alb=alb; s.n=n; s.gn=N; s.rough=.62; s.spec=.55; s.ao=vC.r*mix(.55,1.,nt.b); s.sss=uTrans; s.sssc=vec3(1.05,1.0,.55); vec3 c=shade(s,vP,v,mix(.55,1.,smoothstep(.25,.85,vC.r))); oCol=vec4(fog(c,vP),clamp(a,0.,1.)); }`;
const leafDF = `uniform sampler2D uFol; in vec2 vU; void main(){ if(texture(uFol,vU).a<.42) discard; oCol=vec4(1.); }`;
const woodV = INST + `in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; out vec3 vP; out vec3 vN; out vec2 vU; out vec4 vC; void main(){ vec3 n; vec3 p=place(position,n,normal,0.); vP=p; vN=n; vU=uv; vC=color; vC.a*=smoothstep(-.2,.55,position.y)*.5+.5; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const woodF = `uniform sampler2DArray uB,uBn; uniform float uBark; in vec3 vP; in vec3 vN; in vec2 vU; in vec4 vC;
void main(){ seeThrough(vP,.8); vec3 N=normalize(vN); vec3 a; vec3 n=N; float r=.85,ao=1.; if(uBark<15.5){ vec4 c=texture(uB,vec3(vU,uBark)); vec4 q=texture(uBn,vec3(vU,uBark)); a=c.rgb*c.rgb; n=nmap(N,vP,vU,(q.rg*2.-1.)*1.2); r=q.b; ao=q.a; } else { float g=fract(vU.y*2.8); a=vec3(.75)*(1.-.5*smoothstep(.07,.0,abs(g-.5)))*(1.+.25*smoothstep(.0,.06,abs(g-.56)-.03)*0.); r=.42; }
  a*=vC.rgb*2.; float mo=smoothstep(.25,.9,texture(uNoise,vP.xz*.4+vP.y*.13).g+N.z*-.25+smoothstep(1.8,0.,vP.y)*.35-.35); a=mix(a,vec3(.055,.075,.022),mo*.7*step(uBark,15.5)); Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao*vC.a; s.spec=.7; vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),1.); }`;
const rockV = MAPF + `in vec4 aI0; in vec4 aI1; in vec3 position; in vec3 normal; out vec3 vP; out vec3 vN; out vec3 vL; flat out vec2 vK; out float vH; void main(){ float c=cos(aI0.w),s=sin(aI0.w); mat3 R=mat3(c,0.,-s,0.,1.,0.,s,0.,c); float a=aI1.z,b=aI1.w; mat3 X=mat3(1.,0.,0.,0.,cos(a),sin(a),0.,-sin(a),cos(a))*mat3(cos(b),sin(b),0.,-sin(b),cos(b),0.,0.,0.,1.); vec3 q=R*X*(position*aI1.x); vP=aI0.xyz+q; vN=R*X*normal; vL=q; vK=vec2(aI1.y,aI0.x); vH=vP.y-textureLod(uHgt,muv(vP.xz),0.).r; gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); }`;
const rockF = `uniform sampler2DArray uB,uBn; uniform sampler2D uMisc; uniform vec4 uMoss,uMap,uWater; in vec3 vP; in vec3 vN; in vec3 vL; flat in vec2 vK; in float vH;
void main(){ seeThrough(vP,.7); vec3 N=normalize(vN); vec3 w=pow(abs(N),vec3(4.)); w/=w.x+w.y+w.z; float S=.55; vec3 p=vL+vK.y; float L=12.; vec4 cx=texture(uB,vec3(p.zy*S,L)),cy=texture(uB,vec3(p.xz*S,L)),cz=texture(uB,vec3(p.xy*S,L)); vec4 nx=texture(uBn,vec3(p.zy*S,L)),ny=texture(uBn,vec3(p.xz*S,L)),nz=texture(uBn,vec3(p.xy*S,L));
  vec3 a=cx.rgb*w.x+cy.rgb*w.y+cz.rgb*w.z; a*=a; a*=.85+.4*vK.x; vec3 n=normalize(N+(vec3(0.,nx.y*2.-1.,nx.x*2.-1.)*w.x+vec3(ny.x*2.-1.,0.,ny.y*2.-1.)*w.y+vec3(nz.x*2.-1.,nz.y*2.-1.,0.)*w.z)*1.0); float r=nx.z*w.x+ny.z*w.y+nz.z*w.z, ao=nx.w*w.x+ny.w*w.y+nz.w*w.z;
  float g=texture(uNoise,vP.xz*.17).g; float g2=texture(uNoise,vP.xz*.9+vP.y*.4).b; float m=smoothstep(.62,.95,N.y*.8+(g-.5)*1.7+(cy.a-.5)*.7+(g2-.5)*.9)*uMoss.w; a=mix(a,uMoss.rgb*(.35+1.0*g2)*(.7+.6*cy.a),m); r=mix(r,.95,m); n=normalize(mix(n,N,m*.4)); vec4 ms=texture(uMisc,(vP.xz-uMap.xy)*uMap.zw); float wet=smoothstep(.12,-.02,vP.y-uWater.x)*step(.05,ms.a)*uWater.w; a*=mix(1.,.45,wet); r=mix(r,.22,wet);
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=r; s.ao=ao*mix(.35,1.,smoothstep(-.05,.45,vH))*mix(.45,1.,ms.r); s.spec=.8; vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),1.); }`;
/* ------------------------------------------------ grass */
const grassV = MAPF + `in vec3 position; in vec4 aB; in vec2 aO; out vec3 vP; out vec3 vN; out vec3 vC; out float vA; uniform vec3 uGrassA,uGrassB; uniform float uGH;
void main(){ vec2 r=aO+aB.xy; vec4 ms=texture(uMisc,muv(r)); float cl=textureLod(uNoise,r*.09,0.).g, c2=textureLod(uNoise,r*.31,0.).b; float dens=ms.g; float keep=step(aB.z,dens*(.35+1.1*smoothstep(.3,.7,cl))); float tall=ms.b; float h=uGH*mix(.55+.75*aB.w*(.5+cl),2.4+.8*aB.w,tall*step(.5,fract(aB.z*37.)))*(.55+.45*dens)*keep; float y=textureLod(uHgt,muv(r),0.).r; float t=position.y;
  float an=aB.z*39.+aB.w*13.; vec2 f=vec2(cos(an),sin(an)); vec3 base=vec3(r.x,y,r.y); vec3 w=windAt(base); vec2 ln=f*(.25+.45*aB.w)*h+w.xz*h*(.55+.25*sin(uTime*5.+an*3.+r.x))*.8; 
  for(int i=0;i<6;i++){ vec2 d=r-uBend[i].xy; float l=length(d); float k=uBend[i].w*smoothstep(uBend[i].z,uBend[i].z*.25,l); ln+=d/(l+.02)*k*h*1.1; h*=1.-.55*k; }
  float wd=(.013+.010*aB.w)*(1.-t*t*.85)*mix(1.,1.25,tall)*step(.001,h); vec3 side=vec3(-f.y,0.,f.x); vec3 p=base+side*position.x*wd+vec3(ln.x*t*t,h*(t-.18*t*t*length(ln)/max(h,.01)),ln.y*t*t); vP=p; vec3 bn=normalize(vec3(-ln.x,h*1.1,-ln.y)); vN=normalize(mix(vec3(0.,1.,0.),bn+side*position.x*.6,.45)); 
  float hue=clamp(.5+(cl-.5)*1.6+(c2-.5)*.9+(aB.w-.5)*.55,0.,1.); vC=mix(uGrassA,uGrassB,hue)*mix(.38,1.15,t); vC=mix(vC,vec3(.50,.40,.20)*mix(.4,1.,t),step(.86,fract(aB.w*17.))*.65); vA=ms.r*mix(.45,1.,t); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const grassF = `in vec3 vP; in vec3 vN; in vec3 vC; in float vA; void main(){ Surf s=surf(); s.alb=vC; s.n=normalize(vN); s.gn=vec3(0.,1.,0.); s.rough=.6; s.spec=.5; s.ao=vA; s.sss=.8; s.sssc=vec3(1.,1.,.5); vec3 c=shade(s,vP,normalize(uCam-vP),1.); oCol=vec4(fog(c,vP),1.); }`;
/* ------------------------------------------------ water */
const watV = MAPF + `in vec3 position; out vec3 vP; void main(){ vP=position; gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }`;
const watF = MAPF.replace('muv(', 'muv2(') + `uniform sampler2D uWat; uniform sampler2DArray uG,uGn; uniform vec4 uWater,uFlow; uniform float uFoam; uniform vec3 uWaterC,uWaterK; in vec3 vP;
vec3 wn(vec2 p,vec2 f,float t){ vec2 a=texture(uWat,p-f*t).rg*2.-1.; return vec3(a,1.); }
void main(){ vec2 uv=muv2(vP.xz); float bed=texture(uHgt,uv).r; vec4 ms=texture(uMisc,uv); float dep=vP.y-bed; if(dep<=0.) discard; vec2 fl=uFlow.xy; float sp=uFlow.z; float t=uTime*sp; 
  float ph0=fract(t*.5),ph1=fract(t*.5+.5),wb=abs(ph0*2.-1.); vec2 P=vP.xz; vec2 q=P*.23; vec2 n0=texture(uWat,q-fl*ph0*.5+.17).rg*2.-1.,n1=texture(uWat,q-fl*ph1*.5+.63).rg*2.-1.; vec2 nn=mix(n0,n1,wb)*1.0; nn+= (texture(uWat,P*.71-fl*t*.35+uWind.xy*uTime*.03).rg*2.-1.)*.55; nn+=(texture(uWat,P*.09+uTime*.008).rg*2.-1.)*.4; vec3 n=normalize(vec3(nn.x*.16*uFlow.w,1.,nn.y*.16*uFlow.w)); vec3 v=normalize(uCam-vP);
  // refracted bed
  vec3 rv=refract(-v,n,.75); float tr=dep/max(-rv.y,.2); vec2 bp=P+rv.xz*tr; float bh=texture(uHgt,muv2(bp)).r; float d2=max(vP.y-bh,.0); vec4 bc=texture(uG,vec3(bp*.36,8.)); vec3 ba=bc.rgb*bc.rgb*.75; float ca=texture(uWat,bp*.33+n.xz*.6+uTime*.03).a; float ca2=texture(uWat,bp*.33-n.xz*.6-uTime*.021+.4).a; float caus=min(ca,ca2)*3.; float sh=shadowAt(vP,vec3(0.,1.,0.))*cloudAt(P); vec3 li=uSunCol*sh*max(uSunDir.y,0.)*(.55+caus*exp(-d2*1.5))+ambient(vec3(0.,1.,0.))*ms.r;
  vec3 T=exp(-uWaterK*(d2*1.0+d2*tr*.5)); vec3 sc=uWaterC*(uSunCol*sh*max(uSunDir.y,0.)*.55+ambient(vec3(0.,1.,0.))*ms.r*1.2); for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-vP; float q2=dot(d,d); float r=uPL[i].w; if(q2<r*r){ float k=q2/(r*r); float at=(1.-k*k); at*=at/(1.+q2*.55); li+=uPC[i]*at; sc+=uWaterC*uPC[i]*at*.5; } }
  vec3 under=ba*li*T+sc*(1.-T); float nv=max(dot(n,v),0.); float F=.02+.98*pow(1.-nv,5.); vec3 R=reflect(-v,n); R.y=abs(R.y); vec3 env=envCol(R,.05); float tre=texture(uNoise,P*.03+n.xz*.8+vec2(.3,.1)).r; env*=mix(.35,1.,smoothstep(.35,.6,tre+ms.r*.35-.1)); vec3 h=normalize(uSunDir+v); float nh=max(dot(n,h),0.); vec3 spec=uSunCol*sh*(pow(nh,420.)*14.+pow(nh,60.)*.35)*F*6.; 
  for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-vP; float q2=dot(d,d); float r=uPL[i].w; if(q2<r*r){ vec3 hh=normalize(normalize(d)+v); spec+=uPC[i]*pow(max(dot(n,hh),0.),180.)*.9/(1.+q2*.12); } }
  // foam: along the banks, in the current and around stones
  vec2 fp=vec2(dot(P,fl),dot(P,vec2(-fl.y,fl.x))); vec2 fq=fp*vec2(.42,1.05)+n.xz*.7; float fo=mix(texture(uWat,fq-vec2(ph0*1.1,0.)).b,texture(uWat,fq-vec2(ph1*1.1,0.)+.37).b,wb); fo*=.55+.9*texture(uNoise,P*.35-fl*t*.2).b; float edge=smoothstep(.20,.0,dep+.035*sin(uTime*1.3+P.x*2.1+P.y*1.7))*uFoam; float rap=uWater.z*smoothstep(.55,.85,texture(uNoise,P*.06-fl*uTime*.01).g); float foam=smoothstep(.70-.45*edge-.22*rap,1.05-.40*edge-.15*rap,fo+.10)*clamp(edge*1.1+rap,0.,1.); vec3 fc=vec3(.72)*(uSunCol*sh*max(uSunDir.y,0.)*.6+ambient(vec3(0.,1.,0.))*ms.r);
  vec3 c=under*(1.-F)+env*F+spec; c=mix(c,fc,foam*.62); float a=smoothstep(0.,.06,dep); oCol=vec4(fog(c,vP),a); }`;

/* ------------------------------------------------ buildings and props */
export const archV = `in vec3 position; in vec3 normal; in vec2 uv; in vec4 color; in vec4 aM; 
#ifdef INST
in mat4 aX; in vec4 aT;
#endif
out vec3 vP; out vec3 vN; out vec2 vU; out vec4 vC; flat out vec3 vM; out float vE; out float vH;
void main(){ vec3 p=position,n=normal; vH=p.y; vE=0.;
#ifdef INST
  p=(aX*vec4(p,1.)).xyz; n=mat3(aX)*n; vE=aT.w; vC=vec4(color.rgb*aT.rgb,color.a);
#else
  vC=color;
#endif
  if(aM.w>0.&&aM.w<200.){ vec3 w=windAt(p); float k=aM.w/100.; p.xz+=w.xz*k*.42; p.z+=k*(.05*sin(uTime*2.3+p.x*3.1+p.y*2.)+.02*sin(uTime*5.1+p.x*7.)); p.y+=k*length(w.xz)*.05; }
  vP=p; vN=n; vU=uv; vM=aM.xyz; vE+=aM.w>=200.?(aM.w-199.)/55.:0.; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
export const archF = `uniform sampler2DArray uB,uBn; uniform sampler2D uSign,uMisc; uniform float uGlow; uniform vec4 uMap; in vec3 vP; in vec3 vN; in vec2 vU; in vec4 vC; flat in vec3 vM; in float vE; in float vH;
void main(){ seeThrough(vP,.93); vec3 N=normalize(vN)*(gl_FrontFacing?1.:-1.); vec3 a=vec3(1.); vec3 n=N; float r=vM.y/255.,ao=1.; float L=vM.x; if(L<31.5){ vec4 c=texture(uB,vec3(vU,L)),q=texture(uBn,vec3(vU,L)); a=c.rgb*c.rgb; n=nmap(N,vP,vU,(q.rg*2.-1.)*.95); r=clamp(q.b*vM.y/128.,.12,1.); ao=q.a; } else if(L<33.5){ vec4 c=texture(uSign,vU); a=c.rgb*c.rgb; } else a*=1.+(texture(uNoise,vP.xz*.7+vP.y*.31).b-.5)*.5; a*=vC.rgb*2.; if(L>=33.5||L<31.5) a*=mix(1.,.86+.28*texture(uNoise,vec2(vP.x+vP.z,vP.y)*.13).g,1.);
  #ifndef INST
  float g=smoothstep(.55,.0,vP.y+(texture(uNoise,vP.xz*.6).g-.5)*.5); if(vM.x<31.5&&N.y<.6) a*=mix(vec3(1.),vec3(.62,.60,.52),g*.8); // rising damp and dirt
  #endif
  float wet=uWet*smoothstep(.2,.9,N.y); r=mix(r,.25,wet*.7); a*=1.-.35*wet;
  Surf s=surf(); s.alb=a; s.n=n; s.gn=N; s.rough=max(r,.08); s.metal=vM.z/255.; s.ao=ao*vC.a; s.spec=.8; vec3 c=shade(s,vP,normalize(uCam-vP),1.); if(vE>0.){ float fl=.86+.14*sin(uTime*9.+vP.x*3.+vP.z*2.)*sin(uTime*5.3+vP.z*4.); c+=a*vec3(1.,.60,.26)*vE*fl*uGlow; } oCol=vec4(fog(c,vP),1.); }`;
export class World {
  constructor(eng) { this.e = eng; this.scene = new THREE.Scene(); this.sh = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = false; this.sh.matrixWorldAutoUpdate = false; this.groups = []; this.mats = {}; this.flora = eng.flora; }
  hAt(x, z) { // metres
    const m = this.map; if (!m) return 0; const fx = (x + m.margin * TILE) / .4 - .25, fz = (z + m.margin * TILE) / .4 - .25; const i = Math.max(0, Math.min(this.nx - 2, Math.floor(fx))), j = Math.max(0, Math.min(this.ny - 2, Math.floor(fz))), u = Math.min(1, Math.max(0, fx - i)), v = Math.min(1, Math.max(0, fz - j)), h = this.wf, n = this.nx, k = j * n + i;
    return (h[k] * (1 - u) + h[k + 1] * u) * (1 - v) + (h[k + n] * (1 - u) + h[k + n + 1] * u) * v;
  }
  build(pk) {
    this.dispose(); this.pk = pk; const m = this.map = pk.meta.map, e = this.e; const [nx, ny] = m.grid, [W, H] = m.fine; this.nx = nx; this.ny = ny; const q = pk.arr(pk.meta.hgt), [lo, hi] = m.hr; const h = this.hf = new Float32Array(nx * ny); for (let i = 0; i < h.length; i++) h[i] = lo + q[i] / 65535 * (hi - lo); const qw = pk.arr(pk.meta.wlk), [l2, h2] = m.wr, wf = this.wf = new Float32Array(nx * ny); for (let i = 0; i < wf.length; i++) wf[i] = l2 + qw[i] / 65535 * (h2 - l2);
    const o = -m.margin * TILE; WU.uMap.value.set(o, o, 1 / (W * .2), 1 / (H * .2));
    const hh = new Uint16Array(nx * ny); for (let i = 0; i < hh.length; i++) hh[i] = THREE.DataUtils.toHalfFloat(h[i]);
    const T = (d, w, hgt, f, t) => { const x = new THREE.DataTexture(d, w, hgt, f, t); x.minFilter = x.magFilter = THREE.LinearFilter; x.wrapS = x.wrapT = THREE.ClampToEdgeWrapping; x.needsUpdate = true; this.tex.push(x); return x; }; this.tex = [];
    WU.uHgt.value = T(hh, nx, ny, THREE.RedFormat, THREE.HalfFloatType); WU.uMisc.value = T(pk.arr(pk.meta.misc), nx, ny, THREE.RGBAFormat, THREE.UnsignedByteType); WU.uW0.value = T(pk.arr(pk.meta.w0), W, H, THREE.RGBAFormat, THREE.UnsignedByteType); WU.uW1.value = T(pk.arr(pk.meta.w1), W, H, THREE.RGBAFormat, THREE.UnsignedByteType);
    const sc = [.30, .34, .42, .36, .34, .42, .32, .30, .36, .3, .32, .28]; const ls = m.layers.map(x => x); while (ls.length < 8) ls.push(0); WU.uLay.value = new Int32Array(ls); WU.uLayS.value = new Float32Array(ls.map(i => sc[i]));
    // terrain mesh in chunks
    const P = new Float32Array(nx * ny * 3), N = new Int8Array(nx * ny * 4); for (let j = 0, k = 0; j < ny; j++) for (let i = 0; i < nx; i++, k++) { P[k * 3] = o + (i * 2 + .5) * .2; P[k * 3 + 1] = h[k]; P[k * 3 + 2] = o + (j * 2 + .5) * .2; const a = h[j * nx + Math.max(0, i - 1)] - h[j * nx + Math.min(nx - 1, i + 1)], b = h[Math.max(0, j - 1) * nx + i] - h[Math.min(ny - 1, j + 1) * nx + i], l = 127 / Math.hypot(a, .8, b); N[k * 4] = a * l; N[k * 4 + 1] = .8 * l; N[k * 4 + 2] = b * l; }
    const pa = new THREE.BufferAttribute(P, 3), na = new THREE.BufferAttribute(N, 4, true); const tm = this.m('terr', () => mat({ v: terrV, f: terrF, u: WU, defs: '#define TQ ' + e.Q.tq + '\n', shq: e.Q.shq })), td = this.m('terrD', () => depthMat({ v: `in vec3 position; void main(){ gl_Position=projectionMatrix*viewMatrix*vec4(position,1.); }` })); const CH = 48;
    for (let cj = 0; cj < ny - 1; cj += CH) for (let ci = 0; ci < nx - 1; ci += CH) { const I = []; let y0 = 1e9, y1 = -1e9; const ej = Math.min(ny - 1, cj + CH), ei = Math.min(nx - 1, ci + CH); for (let j = cj; j < ej; j++) for (let i = ci; i < ei; i++) { const a = j * nx + i; I.push(a, a + nx, a + 1, a + 1, a + nx, a + nx + 1); y0 = Math.min(y0, h[a]); y1 = Math.max(y1, h[a]); } const g = new THREE.BufferGeometry(); g.setAttribute('position', pa); g.setAttribute('normal', na); g.setIndex(I); const c = new V(P[(cj * nx + ci) * 3], y0, P[(cj * nx + ci) * 3 + 2]), d = new V(P[(ej * nx + ei) * 3], y1, P[(ej * nx + ei) * 3 + 2]); g.boundingSphere = new THREE.Box3(c, d).getBoundingSphere(new THREE.Sphere()); this.add(g, tm, td); }
    for (const k of pk.meta.static || []) this.add(pk.geo(k), this.m('arch', () => mat({ v: archV, f: archF, u: WU, shq: e.Q.shq, side: THREE.DoubleSide })), this.m('archD', () => depthMat({ v: archV, u: WU, side: THREE.DoubleSide })), 0, false);
    this.buildFlora(pk); this.buildGrass(); this.buildWater(pk); 
  }
  m(k, f) { return this.mats[k] || (this.mats[k] = f()); }
  add(g, mt, dm, order = 0, own = true) { const a = new THREE.Mesh(g, mt); a.renderOrder = order; a.matrixAutoUpdate = false; this.scene.add(a); let d = null; if (dm) { d = new THREE.Mesh(g, dm); d.matrixAutoUpdate = false; this.sh.add(d); } this.groups.push({ a, d, g: own ? g : null }); return a; }
  buildFlora(pk) {
    this.sp = []; const F = this.flora, tr = { cedar: [[.92, .98, .92], [1.12, 1.06, .80], .55], pine: [[.86, .98, .86], [1.12, 1.08, .86], .45], momiji: [[1, 1, 1], [1.12, 1.15, 1.0], 1.0], oak: [[.95, 1, .9], [1.2, 1.02, .85], .9], green: [[.9, 1, .85], [1.15, 1.1, .8], .8], sakura: [[1, .97, .98], [1.02, 1, 1], .7], bamboo: [[.95, 1.02, .8], [1.15, 1.08, .85], .9], shrub: [[.8, .9, .75], [1.15, 1.05, .8], .6], azalea: [[.8, .95, .75], [1, 1, .8], .5], fern: [[.7, .82, .55], [1.1, .95, .6], .8], susuki: [[1, .95, .85], [1.1, 1.02, .9], .8], lily: [[1, 1, 1], [1.05, 1, 1], .6] };
    for (const k in pk.meta.inst) {
      const [ai, n] = pk.meta.inst[k], src = pk.arr(ai), base = k.replace(/\d+$/, ''); const parts = [];
      const mk = (g, mt, dm, a2c) => { const ig = new THREE.InstancedBufferGeometry(); for (const x in g.attributes) ig.setAttribute(x, g.attributes[x]); ig.setIndex(g.index); const b0 = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4), b1 = new THREE.InstancedBufferAttribute(new Float32Array(n * 4), 4); b0.setUsage(THREE.DynamicDrawUsage); b1.setUsage(THREE.DynamicDrawUsage); ig.setAttribute('aI0', b0); ig.setAttribute('aI1', b1); ig.instanceCount = 0; const me = this.add(ig, mt, dm); me.frustumCulled = false; this.groups[this.groups.length - 1].d && (this.groups[this.groups.length - 1].d.frustumCulled = false); parts.push({ ig, b0, b1 }); };
      if (/^(rk|rs|bo|rf|cl)/.test(k)) { const g = F.geo(k); if (!g) continue; mk(g, this.m('rock', () => mat({ v: rockV, f: rockF, u: WU, shq: this.e.Q.shq })), this.m('rockD', () => depthMat({ v: rockV, u: WU }))); this.sp.push({ src, n, parts, r: g.userData.r, h: g.userData.h }); continue; }
      const gw = F.geo(k + '_w'), gl = F.geo(k + '_l'), H = (gl || gw).userData.h; const tv = tr[base] || [[1, 1, 1], [1, 1, 1], .5];
      if (gw) mk(gw, this.m('wood' + k, () => mat({ v: woodV, f: woodF, shq: this.e.Q.shq, u: Object.assign({ uTree: { value: H }, uBark: { value: gw.userData.layer } }, WU) })), this.m('woodD' + k, () => depthMat({ v: woodV, u: { uTree: { value: H } } })));
      if (gl) mk(gl, this.m('leaf' + k, () => mat({ v: leafV, f: leafF, shq: this.e.Q.shq, side: THREE.DoubleSide, a2c: true, u: Object.assign({ uTree: { value: H }, uTintA: { value: new V(...tv[0]) }, uTintB: { value: new V(...tv[1]) }, uTrans: { value: tv[2] } }, WU) })), this.m('leafD' + k, () => depthMat({ v: leafV, f: leafDF, side: THREE.DoubleSide, u: { uTree: { value: H }, uFol: WU.uFol } })));
      this.sp.push({ src, n, parts, r: (gl || gw).userData.r, h: H });
    }
    this.lastC = null;
  }
  // refill instance buffers with what the view (plus shadow reach) can see
  cull(fr, c, force) {
    if (!force && this.lastC && this.lastC.distanceToSquared(c) < .64) return; this.lastC = (this.lastC || new V()).copy(c); const s = new THREE.Sphere(); const L = U.uSunDir.value;
    for (const p of this.sp) { let k = 0; const a = p.src; for (let i = 0; i < p.n; i++) { const o = i * 8, sc = a[o + 4]; const hh = p.h * sc * .5; s.center.set(a[o], a[o + 1] + hh, a[o + 2]); s.radius = Math.hypot(hh, p.r * sc) + 1; let vis = fr.intersectsSphere(s); if (!vis) { const t = Math.min(14, (p.h * sc) / Math.max(.25, L.y)); s.center.set(a[o] - L.x * t * .5, a[o + 1] + hh - L.y * t * .5, a[o + 2] - L.z * t * .5); s.radius = t * .5 + p.r * sc; vis = p.h > 1.2 && fr.intersectsSphere(s); } if (!vis) continue; for (const q of p.parts) { const x = q.b0.array, y = q.b1.array, w = k * 4; x[w] = a[o]; x[w + 1] = a[o + 1]; x[w + 2] = a[o + 2]; x[w + 3] = a[o + 3]; y[w] = sc; y[w + 1] = a[o + 5]; y[w + 2] = a[o + 6]; y[w + 3] = a[o + 7]; } k++; } for (const q of p.parts) { q.ig.instanceCount = k; q.b0.clearUpdateRanges(); q.b1.clearUpdateRanges(); q.b0.addUpdateRange(0, k * 4); q.b1.addUpdateRange(0, k * 4); q.b0.needsUpdate = q.b1.needsUpdate = true; } }
    // grass patches
    if (this.gr) { const G = this.gr, S = G.S; let k = 0; const cx = Math.round(c.x / S), cz = Math.round(c.z / S), nx = G.nx, nz = G.nz; for (let j = -nz; j <= nz; j++) for (let i = -nx; i <= nx; i++) { const x = (cx + i) * S, z = (cz + j) * S; s.center.set(x + S / 2, this.hAt(x + S / 2, z + S / 2), z + S / 2); s.radius = S; if (!fr.intersectsSphere(s)) continue; if (!this.hasGrass(x, z, S)) continue; G.o.array[k * 2] = x; G.o.array[k * 2 + 1] = z; k++; if (k >= G.max) break; } G.ig.instanceCount = k; G.o.needsUpdate = true; }
  }
  hasGrass(x, z, S) { const d = this.pk.arr(this.pk.meta.misc), m = this.map, f = v => Math.round((v + m.margin * TILE) / .4); for (let j = 0; j <= S; j += .8) for (let i = 0; i <= S; i += .8) { const a = f(x + i), b = f(z + j); if (a >= 0 && b >= 0 && a < this.nx && b < this.ny && d[(b * this.nx + a) * 4 + 1] > 12) return true; } return false; }
  buildGrass() {
    const Q = this.e.Q; if (!Q.grass) { this.gr = null; return; } const S = 2.4, n = Math.round(Q.grass * S * S), seg = 3; const P = [], B = [], I = []; let s = 7; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; let b = 0;
    for (let i = 0; i < n; i++) { const x = R() * S, z = R() * S, r = R(), q = R(); const rows = seg; for (let k = 0; k < rows; k++) { const t = k / rows; P.push(-1, t, 0, 1, t, 0); B.push(x, z, r, q, x, z, r, q); } P.push(0, 1, 0); B.push(x, z, r, q); for (let k = 0; k < rows - 1; k++) { const a = b + k * 2; I.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } const a = b + (rows - 1) * 2; I.push(a, a + 1, a + 2); b += rows * 2 + 1; }
    const ig = new THREE.InstancedBufferGeometry(); ig.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); ig.setAttribute('aB', new THREE.Float32BufferAttribute(B, 4)); ig.setIndex(I); const max = 420, o = new THREE.InstancedBufferAttribute(new Float32Array(max * 2), 2); o.setUsage(THREE.DynamicDrawUsage); ig.setAttribute('aO', o); ig.instanceCount = 0;
    const me = this.add(ig, this.m('grass', () => mat({ v: grassV, f: grassF, side: THREE.DoubleSide, shq: 0, u: Object.assign({ uGH: { value: .30 } }, WU) })), null); me.frustumCulled = false; this.gr = { ig, o, S, nx: 9, nz: 9, max };
  }
  buildWater(pk) {
    const d = pk.arr(pk.meta.misc), nx = this.nx, ny = this.ny, y = WU.uWater.value.x, o = -this.map.margin * TILE; const P = [], I = [], id = new Int32Array(nx * ny).fill(-1); const vtx = (i, j) => { const k = j * nx + i; if (id[k] < 0) { id[k] = P.length / 3; P.push(o + (i * 2 + .5) * .2, y, o + (j * 2 + .5) * .2); } return id[k]; };
    const st = 2; for (let j = 0; j + st < ny; j += st) for (let i = 0; i + st < nx; i += st) { let w = 0; for (let b = 0; b <= st; b++) for (let a = 0; a <= st; a++) if (d[((j + b) * nx + i + a) * 4 + 3] > 6 && this.hf[(j + b) * nx + i + a] < y + .05) w = 1; if (!w) continue; const a = vtx(i, j), b = vtx(i + st, j), c = vtx(i, j + st), e = vtx(i + st, j + st); I.push(a, c, b, b, c, e); }
    this.water = null; this.uFoam = this.uFoam || { value: .35 }; if (!I.length) return; const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeBoundingSphere(); this.uFlow = this.uFlow || { value: new THREE.Vector4(0, 1, .35, 1) }; this.water = this.add(g, this.m('water', () => mat({ v: watV, f: watF, transparent: true, depthWrite: false, shq: this.e.Q.shq, u: Object.assign({ uFlow: this.uFlow, uFoam: this.uFoam }, WU) })), null, 2);
  }
  dispose() { for (const x of this.groups) { this.scene.remove(x.a); if (x.d) this.sh.remove(x.d); if (x.g) { const g = x.g; if (g.isInstancedBufferGeometry) { g.deleteAttribute('aI0'); g.deleteAttribute('aI1'); } } } this.groups = []; for (const t of this.tex || []) t.dispose(); this.tex = []; for (const k in this.mats) this.mats[k].dispose(); this.mats = {}; this.sp = []; this.gr = null; }
}
