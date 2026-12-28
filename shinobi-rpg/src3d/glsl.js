// shared GLSL: global uniforms, wind, sun shadow, PBR lighting, fog
import * as THREE from 'three';
export const NPL = 8;
export const U = {
  uTime: { value: 0 }, uWind: { value: new THREE.Vector4(.8, .6, .5, 0) }, // dir.xz, strength, gust phase
  uSunDir: { value: new THREE.Vector3(.4, .8, .3) }, uSunCol: { value: new THREE.Color(3, 2.8, 2.4) }, uSky: { value: new THREE.Color(.4, .55, .8) }, uHor: { value: new THREE.Color(.6, .6, .6) }, uGnd: { value: new THREE.Color(.2, .17, .13) },
  uFogCol: { value: new THREE.Color(.6, .65, .7) }, uFog: { value: new THREE.Vector4(.01, .12, 0, .5) }, uCloud: { value: new THREE.Vector4(.05, .35, .02, .01) },
  uShadow: { value: null }, uShM: { value: new THREE.Matrix4() }, uShP: { value: new THREE.Vector4(1 / 2048, .035, 1, 0) },
  uPL: { value: Array.from({ length: NPL }, () => new THREE.Vector4(0, -99, 0, 1)) }, uPC: { value: Array.from({ length: NPL }, () => new THREE.Vector3()) }, uPN: { value: 0 },
  uCam: { value: new THREE.Vector3() }, uHero: { value: new THREE.Vector4(0, 0, 0, 1) }, uHeroS: { value: new THREE.Vector4(0, 0, .1, 0) }, uRes: { value: new THREE.Vector2(1, 1) }, uDj: { value: 0 }, uNoise: { value: null }, uGust: { value: new THREE.Vector4() }, uWet: { value: 0 },
  uBend: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 0, 0)) }, uExpo: { value: 1 }, uFlash: { value: 0 }, uNear: { value: 0 },
};
export const HEAD_V = `precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow; precision highp sampler2DArray;
uniform mat4 projectionMatrix, viewMatrix, modelMatrix; uniform float uTime; uniform vec4 uWind; uniform vec3 uCam; uniform sampler2D uNoise; uniform vec4 uBend[6]; uniform vec4 uGust;
float gustAt(vec2 p){ float l=length(uGust.xy); if(l<.03) return 0.; float s=dot(p,uGust.xy)/l, n=textureLod(uNoise,p*.07,2.).g; float w=.5+.5*sin(s*.62+n*5.-uGust.z); return min(l,1.)*w*w*w*w; } // the guiding wind runs over the grass in bands, 10 m from crest to crest
vec3 windAt(vec3 p){ // shared wind field: slow gust fronts travelling with the wind + small turbulence
  vec2 d=uWind.xy; vec2 q=p.xz*.028-d*uTime*.075; float g=textureLod(uNoise,q,0.).r; float g2=textureLod(uNoise,p.xz*.11-d*uTime*.21,0.).g; float s=uWind.z*(.25+1.5*smoothstep(.35,.8,g))*(.6+.8*g2);
  return vec3(d.x*s+uGust.x*(.55+.9*g2), g2-.5, d.y*s+uGust.y*(.55+.9*g2)); }
`;
const UN_F = `precision highp float; precision highp int; precision highp sampler2D; precision highp sampler2DShadow; precision highp sampler2DArray;
uniform float uTime; uniform vec4 uWind; uniform vec3 uCam; uniform sampler2D uNoise;
`;
const UN_L = `uniform vec3 uSunDir,uSunCol,uSky,uHor,uGnd,uFogCol; uniform vec4 uFog,uCloud,uShP,uHero,uHeroS; uniform sampler2DShadow uShadow; uniform mat4 uShM;
uniform vec4 uPL[${NPL}]; uniform vec3 uPC[${NPL}]; uniform int uPN; uniform vec2 uRes; uniform float uWet,uFlash,uDj;
`;
// lighting shared by fragment shaders and by vertex-lit foliage
const LIT = `float sat(float x){return clamp(x,0.,1.);} 
float shadowAt(vec3 p, vec3 n){
  vec4 q=uShM*vec4(p+n*uShP.y,1.); vec3 c=q.xyz; vec2 e=abs(c.xy-.5); float fade=smoothstep(.5,.46,max(e.x,e.y)); if(fade<=0.||c.z>=1.) return 1.;
  float z=c.z; vec2 uv=c.xy/uShP.x; vec2 b=floor(uv+.5); vec2 st=uv+.5-b; b=(b-.5)*uShP.x; // Castano 5x5 PCF in 9 bilinear taps
  vec3 uw=vec3(4.-3.*st.x,7.,1.+3.*st.x), vw=vec3(4.-3.*st.y,7.,1.+3.*st.y); vec3 u=vec3((3.-2.*st.x)/uw.x-2.,(3.+st.x)/uw.y,st.x/uw.z+2.)*uShP.x, v=vec3((3.-2.*st.y)/vw.x-2.,(3.+st.y)/vw.y,st.y/vw.z+2.)*uShP.x;
  float s=0.; 
  #if SHQ>0
  float a0=texture(uShadow,vec3(b+vec2(u.x,v.x),z)),a1=texture(uShadow,vec3(b+vec2(u.z,v.x),z)),a2=texture(uShadow,vec3(b+vec2(u.x,v.z),z)),a3=texture(uShadow,vec3(b+vec2(u.z,v.z),z)); float am=a0+a1+a2+a3;
  if(am<.004||am>3.996) s=am*.25; else { s=uw.x*vw.x*a0+uw.z*vw.x*a1+uw.x*vw.z*a2+uw.z*vw.z*a3; s+=uw.y*vw.x*texture(uShadow,vec3(b+vec2(u.y,v.x),z)); s+=uw.x*vw.y*texture(uShadow,vec3(b+vec2(u.x,v.y),z)); s+=uw.y*vw.y*texture(uShadow,vec3(b+vec2(u.y,v.y),z)); s+=uw.z*vw.y*texture(uShadow,vec3(b+vec2(u.z,v.y),z)); s+=uw.y*vw.z*texture(uShadow,vec3(b+vec2(u.y,v.z),z)); s/=144.; }
  #else
  s=texture(uShadow,c);
  #endif
  return mix(1.,s,fade*uShP.z*(p.z<uShP.w?.40:1.)); } // under a roof the light comes through paper, and shadows are soft
float holesAt(vec2 p){ vec2 q=p/uCloud.x, c=floor(q); vec3 h=fract(sin(vec3(dot(c,vec2(12.98,78.2)),dot(c,vec2(39.3,11.1)),dot(c,vec2(73.1,52.2))))*43758.545); if(h.z<.42) return 0.; float r=.35+1.55*h.z*h.z; vec2 o=(c+.34+.32*h.xy)*uCloud.x; float a=h.x*9.+h.y*5., ca=cos(a), sa=sin(a); vec2 v=p-o; v=vec2(v.x*ca+v.y*sa,(v.y*ca-v.x*sa)*(1.1+1.1*fract(h.x*7.7))); float d=length(v)+(textureLod(uNoise,p*.06,3.5).r-.5)*2.4+(textureLod(uNoise,p*.17,3.).g-.5)*1.1; vec2 e=min(q-c,1.-(q-c))*uCloud.x; float k=smoothstep(r+1.1,r-1.0,d)*smoothstep(0.,1.1,min(e.x,e.y)); return k*k*(.55+.85*smoothstep(.30,.72,textureLod(uNoise,p*.21,1.5).b)); }
float cloudAt(vec2 p){ if(uCloud.w>0.) return holesAt(p); float n=textureLod(uNoise,p*uCloud.x*.12-uWind.xy*uTime*.006,0.).r; return 1.-uCloud.y*smoothstep(.42,.62,n); }
vec3 envCol(vec3 d,float r){ float h=d.y; vec3 c=mix(uHor,uSky,smoothstep(-.1*r,.55+.4*r,h)); c=mix(c,uGnd,smoothstep(.06+.5*r,-.25-.4*r,h)); return c; }
vec3 ambient(vec3 n){ return mix(uGnd,mix(uHor,uSky,sat(n.y*.7+.3)),sat(n.y*.5+.5)); }
struct Surf{ vec3 alb; vec3 n; vec3 gn; float rough; float metal; float ao; float sss; vec3 sssc; float spec; float sheen; };
Surf surf(){ Surf s; s.alb=vec3(.5); s.n=vec3(0,1,0); s.gn=s.n; s.rough=.8; s.metal=0.; s.ao=1.; s.sss=0.; s.sssc=vec3(1); s.spec=1.; s.sheen=0.; return s; }
float D_G(float nh,float nl,float nv,float r){ float a=r*r; a=max(a,.02); float a2=a*a; float d=nh*nh*(a2-1.)+1.; float g=.5/max(mix(2.*nl*nv,nl+nv,a),1e-3); return a2/(3.1416*d*d)*g; }
vec3 sunlit(Surf s,vec3 v,float sh){
  vec3 f0=mix(vec3(.04)*s.spec,s.alb,s.metal), dif=s.alb*(1.-s.metal); float nv=max(dot(s.n,v),1e-3); vec3 L=uSunDir; float nl0=dot(s.n,L);
  vec3 h=normalize(L+v); float nh=sat(dot(s.n,h)), vh=sat(dot(v,h));
  float w=s.sss*.5; float nl=sat((nl0+w)/((1.+w)*(1.+w))); vec3 F=f0+(1.-f0)*pow(1.-vh,5.);
  vec3 c=uSunCol*sh*(nl*dif*(1.-F*.5)+sat(nl0)*F*D_G(nh,max(nl0,1e-3),nv,s.rough)*s.spec);
  if(s.sss>0.){ float bk=sat(dot(-v,L)*.5+.5); c+=uSunCol*sh*s.sssc*dif*s.sss*(.35*bk*bk+.25*sat(-nl0)); }
  if(s.sheen>0.) c+=uSunCol*sh*s.sheen*dif*pow(1.-nv,3.)*sat(nl0*.5+.5);
  vec3 a=ambient(s.n); float ao=s.ao; vec3 aoc=ao/(1.-dif*.55*(1.-ao)); // coloured multi-bounce approx.
  c+=dif*a*aoc; vec3 R=reflect(-v,s.n); vec4 r4=s.rough*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a004=min(r4.x*r4.x,exp2(-9.28*nv))*r4.x+r4.y; vec2 ab=vec2(-1.04,1.04)*a004+r4.zw; c+=envCol(R,s.rough)*(f0*ab.x+ab.y*s.spec)*ao*ao;
  return c+dif*uFlash; }
float gSh=1.;
vec3 shade(Surf s,vec3 p,vec3 v,float shMul){ gSh=shMul*shadowAt(p,s.gn)*cloudAt(p.xz); vec3 c=sunlit(s,v,gSh); if(uPN==0) return c;
  vec3 f0=mix(vec3(.04)*s.spec,s.alb,s.metal), dif=s.alb*(1.-s.metal); float nv=max(dot(s.n,v),1e-3), w=s.sss*.5, ao=s.ao;
  for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-p; float r=uPL[i].w; float q=dot(d,d); if(q>r*r) continue; float k=q/(r*r); float at=(1.-k*k); at*=at/(1.+q*.55); vec3 l=d/sqrt(q); float n1=dot(s.n,l); float nd=sat((n1+w+.12)/(1.12+w)); vec3 hh=normalize(l+v); c+=uPC[i]*at*(nd*dif*mix(1.,ao,.5)+sat(n1)*(f0+(1.-f0)*pow(1.-sat(dot(v,hh)),5.))*D_G(sat(dot(s.n,hh)),max(n1,1e-3),nv,max(s.rough,.22))*s.spec); }
  return c; }
// lamps and fires as plain diffuse light, for surfaces lit per vertex
vec3 lamps(vec3 p,vec3 n,float w){ vec3 c=vec3(0.); for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-p; float r=uPL[i].w,q=dot(d,d); if(q>r*r) continue; float k=q/(r*r),at=(1.-k*k); at*=at/(1.+q*.55); c+=uPC[i]*at*sat((dot(n,d)/sqrt(q)+w+.12)/(1.12+w)); } return c; }
// a few wide taps: one soft shadow value for a whole twig or blade
float shadeSoft(vec3 p,float r){ vec3 c=(uShM*vec4(p,1.)).xyz; vec2 e=abs(c.xy-.5); if(c.z>=1.||max(e.x,e.y)>.49) return 1.; vec2 o=vec2(r,r*.45); float s=texture(uShadow,vec3(c.xy+o,c.z))+texture(uShadow,vec3(c.xy-o,c.z))+texture(uShadow,vec3(c.xy+vec2(-o.y,o.x),c.z))+texture(uShadow,vec3(c.xy+vec2(o.y,-o.x),c.z)); return s*.25; }
vec4 fogV(vec3 p){ vec3 d=p-uCam; float L=length(d); d/=L; float hf=uFog.y; float od=uFog.x*(L-uFog.z)*exp(-hf*max(p.y,-1.)); // height fog, measured from the focus distance
  od+=uFog.x*2.2*max(0.,length(p.xz-uHero.xz)-9.)*exp(-hf*max(p.y,-1.)); float n=textureLod(uNoise,p.xz*.012-uWind.xy*uTime*.004,0.).r; od*=.55+.9*n; float f=1.-exp(-max(od,0.)); float s=pow(sat(dot(d,uSunDir)*.5+.5),6.)*uFog.w; return vec4((uFogCol+uSunCol*s*.06)*f,1.-f); }
vec3 fog(vec3 c,vec3 p){ vec4 g=fogV(p); return c*g.a+g.rgb; }
`;
const FRG = `layout(location=0) out vec4 oCol;
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715)))); }
// see-through: geometry between the camera and the hero dissolves in a soft disc
// (foliage thins out leaf by leaf, everything else fades with a fine pattern; in dialogue uNear also clears what stands right before the lens)
uniform float uNear;
float gMark=1.; // written to alpha: 0 where a surface is partly dissolved, the final pass averages the pattern away
float seenK(vec3 p,float amt){ float dc=distance(uCam,p), dh=distance(uCam,uHero.xyz), k=0.; if(uNear>0.) k=smoothstep(uNear+min(1.8,uNear*.6),uNear,dc); if(uHeroS.w<0.){ dh=distance(uCam,uHero.xyz+vec3(0.,uHero.w,0.))+.2; float r=length((gl_FragCoord.xy/uRes-uHeroS.xy)*vec2(uRes.x/uRes.y,1.)*vec2(1.25,.8))/uHeroS.z; if(dc<dh-.7) k=max(k,smoothstep(1.,.55,r)*amt); } else if(uHeroS.w>0.&&dc<dh-.9&&p.y>uHero.y+1.15){ vec2 q=(gl_FragCoord.xy/uRes-uHeroS.xy)*vec2(uRes.x/uRes.y,1.); q.y*=q.y<0.?1.7:.85; float r=length(q)/uHeroS.z; k=max(k,smoothstep(1.,.5,r)*amt*uHeroS.w*smoothstep(1.15,1.6,p.y-uHero.y)); } return k; }
bool seen(vec3 p,float amt,float n){ float k=seenK(p,amt); return k>0.&&n<k; }
void seeThrough(vec3 p,float amt){ float k=seenK(p,amt); if(k>0.){ gMark=0.; if(ign(gl_FragCoord.xy+uDj)<k) discard; } }
void seeLeaf(vec3 p,float amt,float h){ if(seen(p,amt,h*.9)) discard; }
vec3 nmap(vec3 n,vec3 p,vec2 uv,vec2 t){ vec3 q0=dFdx(p),q1=dFdy(p); vec2 s0=dFdx(uv),s1=dFdy(uv); vec3 a=cross(q1,n),b=cross(n,q0); vec3 T=a*s0.x+b*s1.x,B=a*s0.y+b*s1.y; float m=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12)); return normalize(n*sqrt(max(1.-dot(t,t),.05))+(T*t.x+B*t.y)*m); }
`;
export const HEAD_F = UN_F + UN_L + LIT + FRG;
export function mat(o) {
  const u = Object.assign({}, U, o.u || {});
  const m = new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: u, vertexShader: HEAD_V + (o.vlit ? '#define SHQ 0\n' + UN_L + LIT : '') + o.v, fragmentShader: '#define SHQ ' + (o.shq == null ? 1 : o.shq) + '\n' + (o.defs || '') + HEAD_F + o.f, side: o.side == null ? THREE.FrontSide : o.side, transparent: !!o.transparent, depthWrite: o.depthWrite == null ? true : o.depthWrite, blending: o.blending == null ? THREE.NormalBlending : o.blending, depthTest: o.depthTest == null ? true : o.depthTest });
  if (o.a2c) m.alphaToCoverage = true; if (o.premul) m.premultipliedAlpha = true; if (o.poly) { m.polygonOffset = true; m.polygonOffsetFactor = o.poly; m.polygonOffsetUnits = o.poly; } return m;
}
// an outline for the hero and for whoever is after him, when roofs and crowns hide them: drawn where something stands a metre or more in front of them. MAX blending keeps overlapping limbs flat.
export function silMat(v, u, col, lo) {
  return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: Object.assign({}, U, u, { uSil: col }), vertexShader: '#define SIL 1\n' + HEAD_V + v, fragmentShader: 'precision highp float; uniform vec4 uSil; uniform vec3 uCam; in vec3 vP; in vec3 vN; out vec4 oCol; void main(){ ' + 'float nv=abs(dot(normalize(vN),normalize(uCam-vP))), k=smoothstep(.42,.74,1.-nv);' + (lo ? 'vec3 t=uSil.rgb/max(max(uSil.r,uSil.g),uSil.b); oCol=vec4(mix(vec3(1.6),t*.27+.035,min(1.,uSil.w*1.25)*k),1.);' : 'oCol=vec4(uSil.rgb*uSil.w*k,0.);') + ' }', side: THREE.DoubleSide, transparent: true, depthWrite: false, depthFunc: THREE.GreaterDepth, blending: THREE.CustomBlending, blendEquation: lo ? THREE.MinEquation : THREE.MaxEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor });
}
export class Sil { // two draws: MIN tints what covers the figure, MAX lifts its rim
  constructor(e, g, v, u) { this.e = e; this.c = { value: new THREE.Vector4(0, 0, 0, 0) }; this.o = [1, 0].map(lo => { const m = new THREE.Mesh(g, silMat(v, u, this.c, lo)); m.matrixAutoUpdate = false; m.frustumCulled = false; m.renderOrder = 1 - lo; m.visible = false; e.sil.add(m); return m; }); }
  set(r, g, b, k) { this.c.value.set(r, g, b, k); this.o[0].visible = this.o[1].visible = k > .02; }
  dispose() { for (const o of this.o) { this.e.sil.remove(o); o.material.dispose(); } }
}
// depth-only material for the sun shadow map
export function depthMat(o) {
  return new THREE.RawShaderMaterial({ glslVersion: THREE.GLSL3, uniforms: Object.assign({}, U, o.u || {}), vertexShader: '#define DEPTH 1\n' + HEAD_V + o.v, fragmentShader: '#define DEPTH 1\nprecision highp float; precision highp sampler2D; precision highp sampler2DArray; out vec4 oCol;\n' + (o.f || 'void main(){oCol=vec4(1.);}'), side: o.side == null ? THREE.FrontSide : o.side });
}
