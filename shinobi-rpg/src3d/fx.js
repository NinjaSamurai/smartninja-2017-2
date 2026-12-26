// particles, weather, fire, ground decals. world units: metres
import * as THREE from 'three';
import { mat, U } from './glsl.js';
import { WU } from './world.js';
const { sin, cos, random: rnd, min, max, exp, PI, hypot, abs, floor } = Math; const rf = (a, b) => a + rnd() * (b - a);
export const SH = { GLOW: 0, SMOKE: 1, RING: 2, SPARK: 3, LEAF: 4, FLAME: 5, STAR: 6, DROP: 7, PETAL: 8, LINE: 9, FLARE: 10 };
const qV = `in vec3 position; in vec4 aP; in vec4 aV; in vec4 aC; in vec4 aR; uniform sampler2D uHgt; uniform vec4 uMap; out vec2 vU; out vec4 vC; out vec3 vP; flat out vec2 vS; flat out float vW; out vec3 vN; out vec3 vL;
uniform vec4 uPL[8]; uniform vec3 uPC[8]; uniform int uPN;
void main(){ vec2 c=position.xy; vU=c; vS=vec2(aR.y,aR.z); vW=aP.w; vC=aC; vec3 rt=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]), up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]), fw=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]); vec3 p; vN=fw;
  if(aR.w>.5&&aR.w<1.5){ vec3 d=aV.xyz; float L=max(length(d),1e-4); d/=L; vec3 s=normalize(cross(d,uCam-aP.xyz)); p=aP.xyz+s*c.x*aP.w+d*c.y*aV.w; } // stretched along its velocity
  else if(aR.w>1.5){ float a=aR.x,b=aR.x*1.7+aP.w*40.; mat3 A=mat3(cos(a),0.,sin(a),0.,1.,0.,-sin(a),0.,cos(a)), B=mat3(1.,0.,0.,0.,cos(b),sin(b),0.,-sin(b),cos(b)); mat3 M=A*B; p=aP.xyz+M*vec3(c.x*aP.w,0.,c.y*aV.w); vN=M*vec3(0.,1.,0.); } // tumbling leaf
  else { float a=aR.x; vec2 q=vec2(c.x*cos(a)-c.y*sin(a),c.x*sin(a)+c.y*cos(a)); p=aP.xyz+rt*q.x*aP.w+up*q.y*aV.w; }
  vP=p; vL=vec3(0.); for(int i=0;i<uPN;i++){ vec3 d=uPL[i].xyz-aP.xyz; float q=dot(d,d), r=uPL[i].w; if(q<r*r){ float k=q/(r*r); float at=1.-k*k; vL+=uPC[i]*at*at/(1.+q*.55); } }
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`;
const qF = `in vec2 vU; in vec4 vC; in vec3 vP; flat in vec2 vS; flat in float vW; in vec3 vN; in vec3 vL; uniform sampler2D uHgt; uniform vec4 uMap;
void main(){ int s=int(vS.x+.5); float r=length(vU); vec4 c=vec4(0.); float a=vC.a; float sd=vS.y;
  if(s==0){ float g=max(0.,1.-r); g*=g; c=vec4(vC.rgb*g*g*a*1.6,0.); }
  else if(s==1){ vec2 q=vU*.23+vec2(sd,sd*1.7); float n=texture(uNoise,q).g*.6+texture(uNoise,q*2.3+uTime*.02).b*.4; float d=smoothstep(1.,.25,r+(.5-n)*1.1); vec3 N=normalize(vec3(vU.x,.75,-vU.y*.5)+(n-.5)*1.2); float sh=shadowAt(vP,vec3(0.))*cloudAt(vP.xz); vec3 li=ambient(vec3(0.,1.,0.))+uSunCol*sh*(.22+.30*sat(dot(N,uSunDir)))+vL*1.2; vec3 k=vC.rgb*li; k=fog(k,vP); float al=d*a; al*=smoothstep(0.,max(.35,vW*.62),vP.y-texture(uHgt,(vP.xz-uMap.xy)*uMap.zw).r+.08); c=vec4(k*al,al); }
  else if(s==2){ float w=max(.02,sd); float g=smoothstep(w,0.,abs(r-(1.-w)))*step(r,1.); c=vec4(vC.rgb*g*a,0.); }
  else if(s==3){ float g=max(0.,1.-abs(vU.x))*(1.-abs(vU.y)*abs(vU.y)); g*=g; c=vec4(vC.rgb*g*a*2.,0.); }
  else if(s==4||s==8){ vec2 q=vU; float w=s==4?.62*(1.-q.y*q.y)*(1.-.35*q.y):.78*sqrt(max(0.,1.-q.y*q.y))*(.75+.25*q.y); if(abs(q.x)>w) discard; if(s==8&&q.y>.72-abs(q.x)*.9&&q.y>.55) discard; vec3 N=normalize(vN); if(dot(N,uCam-vP)<0.) N=-N; float sh=shadowAt(vP,vec3(0.,1.,0.))*cloudAt(vP.xz); float nl=dot(N,uSunDir); vec3 al=vC.rgb*(.82+.3*smoothstep(.10,.0,abs(q.x))*float(s==4)); vec3 k=al*(uSunCol*sh*(max(nl,0.)*.8+.45*max(-nl,0.)+.08)+ambient(N)+vL); k=fog(k,vP); c=vec4(k*a,a); }
  else if(s==5){ // one tongue of fire: rising noise eats the body from the edges and the tip, colour follows heat
    float y=vU.y*.5+.5, x=vU.x; float t=uTime*(.85+.3*sd); float a1=texture(uNoise,vec2(sd*3.7+x*.05,y*.16-t*.42)).g-.5; x+=a1*(1.5*y*y+.15)+.10*sin(uTime*4.1+sd*30.+y*4.)*y; vec2 q=vec2(x*.13+sd*5.3,y*.15-t*.62); float n=texture(uNoise,q).g*.62+texture(uNoise,q*2.3+vec2(.3,-t*.33)).b*.38; float w=.66*pow(max(0.,1.-y),.72)*(.55+.45*smoothstep(0.,.28,y))+.02; float d=1.-abs(x)/w; d=d*.95+(n-.52)*(1.1+2.2*y)-.10-.35*y*y; d*=smoothstep(0.,.07,y)*smoothstep(1.,.86,abs(vU.x))*smoothstep(1.,.90,y); if(d<=0.) discard;
    float e=smoothstep(0.,.16,d), h=clamp(d*1.25*(1.12-.62*y),0.,1.); vec3 k=mix(vec3(.95,.10,.010),vec3(2.5,.72,.075),smoothstep(.02,.34,h)); k=mix(k,vec3(3.6,1.95,.50),smoothstep(.30,.62,h)); k=mix(k,vec3(4.2,3.1,1.45),smoothstep(.62,.95,h)); c=vec4(k*vC.rgb*e*a,e*a*.62); }
  else if(s==6){ float g=max(0.,1.-r); float x=max(0.,1.-abs(vU.x)*14.)*max(0.,1.-abs(vU.y)), y=max(0.,1.-abs(vU.y)*14.)*max(0.,1.-abs(vU.x)); c=vec4(vC.rgb*(g*g*g*1.5+(x*x+y*y)*1.4)*a,0.); }
  else if(s==7){ float g=smoothstep(1.,.7,length(vU*vec2(1.,1.-.25*vU.y))); if(g<.02) discard; float sh=shadowAt(vP,vec3(0.)); vec3 k=vC.rgb*(ambient(vec3(0.,1.,0.))+uSunCol*sh*.5+vL); c=vec4(k*g*a,g*a); }
  else if(s==9){ float g=smoothstep(1.,.2,abs(vU.x)); c=vec4(vC.rgb*g*a,0.); }
  else { float g=max(0.,1.-r); float an=atan(vU.y,vU.x); float ry=.6+.4*sin(an*9.+sd*20.)*sin(an*5.-sd*9.); c=vec4(vC.rgb*(pow(g,3.)*2.+g*ry*.6)*a,0.); }
  if(c.a<.002&&max(c.r,max(c.g,c.b))<.002) discard; oCol=c; }`;
export class Quads {
  constructor(eng, max) { this.max = max; this.n = 0; const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.A = ['aP', 'aV', 'aC', 'aR'].map(k => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; }); this.m = mat({ v: qV, f: qF, u: WU, transparent: true, depthWrite: false, side: THREE.DoubleSide, shq: 0 }); this.m.blending = THREE.CustomBlending; this.m.blendSrc = THREE.OneFactor; this.m.blendDst = THREE.OneMinusSrcAlphaFactor; this.m.blendSrcAlpha = this.m.blendDstAlpha = THREE.OneFactor; this.m.blendEquation = THREE.AddEquation; this.o = new THREE.Mesh(g, this.m); this.o.frustumCulled = false; this.o.matrixAutoUpdate = false; this.o.renderOrder = 6; eng.fxs.add(this.o); }
  begin() { this.n = 0; }
  add(x, y, z, w, h, c, a, shape, rot = 0, seed = 0, mode = 0, vx = 0, vy = 0, vz = 0) { if (this.n >= this.max || a <= .003) return; const i = this.n++ * 4, [P, V, C, R] = this.A; P.array[i] = x; P.array[i + 1] = y; P.array[i + 2] = z; P.array[i + 3] = w; V.array[i] = vx; V.array[i + 1] = vy; V.array[i + 2] = vz; V.array[i + 3] = h; C.array[i] = c[0]; C.array[i + 1] = c[1]; C.array[i + 2] = c[2]; C.array[i + 3] = a; R.array[i] = rot; R.array[i + 1] = shape; R.array[i + 2] = seed; R.array[i + 3] = mode; }
  end() { this.g.instanceCount = this.n; this.o.visible = this.n > 0; for (const a of this.A) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; } }
}
/* terrain-hugging decals */
const dV = `in vec3 position; in vec4 aP; in vec4 aC; in vec4 aR; uniform sampler2D uHgt; uniform vec4 uMap; out vec2 vU; out vec4 vC; out vec3 vP; flat out vec2 vS;
void main(){ vec2 c=position.xy; vU=c; vC=aC; vS=aR.yz; float a=aR.x; vec2 q=vec2(c.x*cos(a)*aP.z+c.y*sin(a)*aP.w,-c.x*sin(a)*aP.z+c.y*cos(a)*aP.w); vec2 r=aP.xy+q; float y=textureLod(uHgt,(r-uMap.xy)*uMap.zw,0.).r; y=max(y,aR.w); vP=vec3(r.x,y+.022,r.y); gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.); gl_Position.z-=.0004*gl_Position.w; }`;
const dF = `in vec2 vU; in vec4 vC; in vec3 vP; flat in vec2 vS; void main(){ int s=int(vS.x+.5); float r=length(vU); float a=0.; vec4 c; vec3 li=ambient(vec3(0.,1.,0.))+uSunCol*shadowAt(vP,vec3(0.,1.,0.))*max(uSunDir.y,0.);
  if(s==0){ a=smoothstep(1.,.0,r); a=a*a*(3.-2.*a)*vC.a; c=vec4(0.,0.,0.,a); }
  else if(s==1){ float n=texture(uNoise,vU*.16+vS.y).g*.65+texture(uNoise,vU*.41+vS.y*2.).b*.45; a=smoothstep(.0,.14,1.-r-n*.95+.12); vec3 k=vC.rgb*li*(.6+.6*smoothstep(.0,.5,1.-r)); vec3 H=normalize(uSunDir+normalize(uCam-vP)); k+=uSunCol*pow(max(H.y,0.),60.)*.25*a; a*=vC.a; c=vec4(k*a,a); }
  else if(s==2){ float n=texture(uNoise,vU*.2+vS.y).g; a=smoothstep(1.,.35,r+(n-.5)*.9)*vC.a; c=vec4(vC.rgb*li*a,a); }
  else if(s==3){ vec2 q=vU; float w=.30+.10*q.y; a=smoothstep(w+.12,w,abs(q.x-.05*q.y))*smoothstep(1.,.8,abs(q.y))*(1.-.7*smoothstep(.10,.03,abs(q.y+.18))); a*=vC.a; c=vec4(vC.rgb*li*a,a); }
  else if(s==4){ float g=smoothstep(.07,.0,abs(r-.92))+.30*smoothstep(.3,.95,r)*step(r,.95); g*=.75+.25*sin(atan(vU.y,vU.x)*12.+uTime*5.); c=vec4(vC.rgb*g*vC.a,g*vC.a*.25); }
  else if(s==5){ float g=smoothstep(.12,.0,abs(r-.88))*step(r,1.); c=vec4(vC.rgb*g*vC.a,0.); }
  else if(s==6){ float g=smoothstep(1.,.3,abs(vU.x))*(.7+.3*sin(vU.y*60.-uTime*20.)); c=vec4(vC.rgb*g*vC.a,g*vC.a*.2); }
  else { float an=atan(vU.y,vU.x); float g=smoothstep(.10,.0,abs(r-.72))*(.5+.5*step(.0,sin(an*3.+uTime*2.))); c=vec4(vC.rgb*g*vC.a,0.); }
  oCol=c; }`;
export class Decals {
  constructor(eng, max) { this.max = max; this.n = 0; const N = 6, P = [], I = []; for (let j = 0; j <= N; j++) for (let i = 0; i <= N; i++) P.push(i / N * 2 - 1, j / N * 2 - 1, 0); for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i; I.push(a, a + N + 1, a + 1, a + 1, a + N + 1, a + N + 2); } const g = this.g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); this.A = ['aP', 'aC', 'aR'].map(k => { const a = new THREE.InstancedBufferAttribute(new Float32Array(max * 4), 4); a.setUsage(THREE.DynamicDrawUsage); g.setAttribute(k, a); return a; }); this.m = mat({ v: dV, f: dF, u: WU, transparent: true, depthWrite: false, side: THREE.DoubleSide, shq: 0 }); this.m.blending = THREE.CustomBlending; this.m.blendSrc = THREE.OneFactor; this.m.blendDst = THREE.OneMinusSrcAlphaFactor; this.m.blendSrcAlpha = THREE.ZeroFactor; this.m.blendDstAlpha = THREE.OneFactor; this.o = new THREE.Mesh(g, this.m); this.o.frustumCulled = false; this.o.matrixAutoUpdate = false; this.o.renderOrder = 1; eng.fxs.add(this.o); }
  begin() { this.n = 0; }
  add(x, z, w, h, c, a, shape, rot = 0, seed = 0, ymin = -99) { if (this.n >= this.max || a <= .003) return; const i = this.n++ * 4, [P, C, R] = this.A; P.array[i] = x; P.array[i + 1] = z; P.array[i + 2] = w; P.array[i + 3] = h; C.array[i] = c[0]; C.array[i + 1] = c[1]; C.array[i + 2] = c[2]; C.array[i + 3] = a; R.array[i] = rot; R.array[i + 1] = shape; R.array[i + 2] = seed; R.array[i + 3] = ymin; }
  end() { this.g.instanceCount = this.n; this.o.visible = this.n > 0; for (const a of this.A) { a.clearUpdateRanges(); a.addUpdateRange(0, this.n * 4); a.needsUpdate = true; } }
}
/* CPU particle pool */
const C3 = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
export const LEAF = { leaves: ['#c8481c', '#d8862a', '#a83218', '#d0a038', '#8a8a34'].map(C3), petals: ['#f4c8d4', '#eab0c2', '#fff0f4', '#f2bccc'].map(C3), ash: ['#8a8480', '#6a6460'].map(C3) };
export class Parts3 {
  constructor(eng) { this.e = eng; this.l = []; this.Q = new Quads(eng, 3200); this.D = new Decals(eng, 520); this.acc = {}; this.max = 1500; }
  clear() { this.l.length = 0; }
  add(o) { if (this.l.length < this.max) { o.t = o.t || 0; o.s0 = rnd(); this.l.push(o); } return o; }
  rate(k, r, dt, f) { let n = (this.acc[k] || 0) + r * dt; while (n >= 1) { f(); n--; } this.acc[k] = n; }
  // --- bursts
  sparks(x, y, z, n, o = {}) { const c = o.c || [3.2, 2.0, .7]; for (let i = 0; i < n; i++) { const a = rf(0, 2 * PI), e = rf(-.2, 1.2), s = rf(2, 7) * (o.s || 1); this.add({ k: 'spark', x, y, z, vx: cos(a) * cos(e) * s + (o.vx || 0), vy: sin(e) * s + 1, vz: sin(a) * cos(e) * s + (o.vz || 0), g: 11, dr: 1.4, w: rf(.008, .018) * (o.w || 1), len: rf(.03, .055), c, life: rf(.14, .42), bn: .45 }); } }
  blood(x, y, z, n, dx, dz) { const l = hypot(dx, dz) || 1; dx /= l; dz /= l; for (let i = 0; i < n; i++) { const s = rf(1, 5); this.add({ k: 'drop', x, y: y + rf(-.15, .15), z, vx: dx * s + rf(-1.1, 1.1), vy: rf(.4, 3.2), vz: dz * s + rf(-1.1, 1.1), g: 12, w: rf(.012, .042), c: [.105, .004, .005], life: 1.4, land: i % 3 === 0 }); } for (let i = 0; i < n / 5; i++) this.add({ k: 'smoke', x, y, z, vx: dx * rf(.4, 1.6), vy: rf(.1, .6), vz: dz * rf(.4, 1.6), dr: 3, w: rf(.10, .20), gr: 1.6, c: [.13, .006, .007], a: .38, life: rf(.25, .45) }); }
  puff(x, y, z, n, o = {}) { for (let i = 0; i < n; i++) { const a = rf(0, 2 * PI), s = rf(.2, 1) * (o.s || 1); this.add({ k: 'smoke', x: x + rf(-.1, .1), y: y + rf(0, .12), z: z + rf(-.1, .1), vx: cos(a) * s + (o.vx || 0), vy: rf(.15, .7) * (o.up || 1), vz: sin(a) * s + (o.vz || 0), dr: 2.6, w: rf(.10, .22) * (o.w || 1), gr: o.gr || 1.5, c: o.c || [.42, .36, .28], a: (o.a || .34) * rf(.6, 1.1), life: rf(.5, 1.1) * (o.l || 1), rot: rf(0, 6), rv: rf(-.7, .7) }); } }
  shard(x, y, z, n, c, o = {}) { for (let i = 0; i < n; i++) { const a = rf(0, 2 * PI), s = rf(.8, 3.4); this.add({ k: 'shard', m: o.m || 'splinter', x: x + rf(-.2, .2), y: y + rf(.1, .6), z: z + rf(-.2, .2), vx: cos(a) * s, vy: rf(1.2, 4.4), vz: sin(a) * s, g: 12, rx: rf(0, 6), ry: rf(0, 6), wx: rf(-14, 14), wy: rf(-10, 10), sc: rf(.6, 1.25) * (o.s || 1), c, life: rf(2.2, 4), bn: .3 }); } }
  boom(x, y, z) { this.add({ k: 'flare', x, y: y + .5, z, w: 3.4, c: [5, 2.8, 1.0], life: .16 }); for (let i = 0; i < 16; i++) { const a = rf(0, 2 * PI), s = rf(1, 4.4); this.add({ k: 'fire', x, y: y + rf(.1, .6), z, vx: cos(a) * s, vy: rf(.6, 3.2), vz: sin(a) * s, dr: 4, w: rf(.35, .75), c: [1.4, 1, .8], life: rf(.22, .5) }); } this.sparks(x, y + .4, z, 46, { s: 1.7, w: 1.4 }); for (let i = 0; i < 20; i++) { const a = rf(0, 2 * PI), s = rf(.4, 2.6); this.add({ k: 'smoke', x, y: y + rf(.1, .8), z, vx: cos(a) * s, vy: rf(.5, 2.2), vz: sin(a) * s, dr: 2.2, w: rf(.35, .8), gr: 1.7, c: [.10, .09, .085], a: .55, life: rf(1.1, 2.6), rot: rf(0, 6), rv: rf(-.5, .5) }); } }
  /* continuous emitters */
  fire(id, x, y, z, s, dt, k = 1) { const Q = this.e.Q.parts * k; let h = 0; const I = String(id); for (let i = 0; i < I.length; i++) h = (h * 31 + I.charCodeAt(i)) % 9973; const t = this.t0 = performance.now() / 1000, wx = (U.uWind ? U.uWind.value.x : 0) * .10, wz = (U.uWind ? U.uWind.value.z || U.uWind.value.y : 0) * .06;
    for (let i = 0; i < 4; i++) { const r = (h * .377 + i * .619) % 1, r2 = (h * .731 + i * .417) % 1, b = .82 + .18 * sin(t * (5 + 3 * r) + r2 * 9), hh = (i ? .34 + .22 * r : .58) * s * b, ww = (i ? .17 + .07 * r2 : .25) * s, ox = i ? (r - .5) * .34 * s : 0, oz = i ? (r2 - .5) * .24 * s : 0; this.Q.add(x + ox, y + hh * .94, z + oz, ww, hh, [1, 1, 1], 1, SH.FLAME, 0, (r + r2 * .5) % 1, 1, wx, 1, wz); }
    this.rate(id + 'e', 3 * Q, dt, () => this.add({ k: 'ember', x, y: y + .2 * s, z, vx: rf(-.3, .3), vy: rf(1, 2.1), vz: rf(-.3, .3), dr: .4, w: rf(.010, .020), c: [3.4, 1.1, .18], life: rf(.8, 1.9), fl: 1.4, ph: rf(0, 6) })); this.rate(id + 's', 1.6 * Q, dt, () => this.add({ k: 'smoke', x, y: y + .7 * s, z, vx: 0, vy: rf(.6, 1), vz: 0, wd: .5, w: rf(.13, .22) * s, gr: 2.4, c: [.12, .11, .11], a: .22, life: rf(1.6, 2.6), rot: rf(0, 6), rv: rf(-.4, .4), fi: .3 })); }
  update(dt) {
    const W = U.uWind.value, w = this.e.world; for (const p of this.l) { p.t += dt; if (p.g && !p.rest) p.vy -= p.g * dt; if (p.dr) { const k = exp(-p.dr * dt); p.vx *= k; p.vy *= k; p.vz *= k; } if (p.wd) { p.vx += (W.x * W.z * 1.8 * p.wd - p.vx * .4) * dt; p.vz += (W.y * W.z * 1.8 * p.wd - p.vz * .4) * dt; } if (p.rest) continue; if (p.fl) { const q = p.t * 2.3 + p.ph; p.x += sin(q) * p.fl * .30 * dt; p.z += cos(q * .83) * p.fl * .30 * dt; if (p.k === 'leaf') { p.y += cos(q * 2) * .22 * dt; p.rot += dt * p.rv * (.6 + .5 * sin(q)); } } else if (p.rv) p.rot += p.rv * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; if (p.wx) { p.rx += p.wx * dt; p.ry += p.wy * dt; }
      if (p.vy < 0 && p.k !== 'smoke' && p.k !== 'fly') { const gy = w.map ? max(w.hAt(p.x, p.z), p.k === 'leaf' && this.water != null ? -9 : -9) : 0; const g2 = gy + (p.k === 'leaf' ? .025 : .02); if (p.y < g2) { p.y = g2; if (p.k === 'leaf') { p.rest = 1; p.flat = 1; p.life = min(p.life, p.t + rf(4, 9)); } else if (p.k === 'drop') { if (p.land && this.onDrop) this.onDrop(p); p.t = p.life; } else if (p.k === 'rain') { p.t = p.life; if (rnd() < .35) this.add({ k: 'ripple', x: p.x, y: g2, z: p.z, w: .11, c: [.5, .55, .65], life: .28 }); } else if (p.bn) { p.vy *= -p.bn; p.vx *= .55; p.vz *= .55; if (p.wx) { p.wx *= .5; p.wy *= .5; } if (abs(p.vy) < .5) { p.rest = 1; p.vx = p.vy = p.vz = 0; } } } } }
    if (this.l.some(p => p.t >= p.life)) this.l = this.l.filter(p => p.t < p.life);
  }
  draw(props) { const Q = this.Q; for (const p of this.l) { const k = p.t / p.life, fo = min(1, (p.life - p.t) / (p.fo || .25 * p.life)), fi = min(1, p.t / (p.fi || .06)); switch (p.k) {
      case 'spark': { const sp = hypot(p.vx, p.vy, p.vz); Q.add(p.x, p.y, p.z, p.w, max(p.w, sp * p.len * .5), p.c, 1 - k * k, SH.SPARK, 0, 0, 1, p.vx, p.vy + 1e-4, p.vz); break; }
      case 'ember': Q.add(p.x, p.y, p.z, p.w, p.w, p.c, fi * fo * (.6 + .4 * sin(p.t * 17 + p.ph)) * 1.6, SH.GLOW, 0); Q.add(p.x, p.y, p.z, p.w * 4, p.w * 4, p.c, fi * fo * .10, SH.GLOW, 0); break;
      case 'drop': Q.add(p.x, p.y, p.z, p.w, p.w * 1.6, p.c, 1, SH.DROP, 0, 0, 1, p.vx, p.vy + 1e-4, p.vz); break;
      case 'smoke': { const s = p.w * (1 + (p.gr || 1) * (1 - (1 - k) * (1 - k))); Q.add(p.x, p.y, p.z, s, s, p.c, p.a * fi * (1 - k) * (1 - k * .3), SH.SMOKE, p.rot || 0, p.s0); break; }
      case 'fire': { const s = p.w * (1 - k * .45); Q.add(p.x, p.y + s * .5, p.z, s, s * 1.7, p.c, fi * (1 - k) * 1.1, SH.FLAME, 0, p.s0); break; }
      case 'leaf': Q.add(p.x, p.y, p.z, p.w, p.w * 1.35, p.c, fi * fo, p.sh || SH.LEAF, p.rest ? p.rot * .0 + p.s0 * .3 : p.rot, p.s0, 2); break;
      case 'fly': { const a = max(0, sin(p.t * 1.9 + p.ph)) * fi * fo; Q.add(p.x, p.y, p.z, .028, .028, [2.6, 3.4, .8], a * 1.6, SH.GLOW); Q.add(p.x, p.y, p.z, .24, .24, [.9, 1.3, .3], a * .32, SH.GLOW); break; }
      case 'mote': Q.add(p.x, p.y, p.z, p.w, p.w, p.c, fi * fo * p.a, SH.GLOW); break;
      case 'mist': Q.add(p.x, p.y, p.z, p.w, p.w * .55, p.c, p.a * fi * fo, SH.SMOKE, p.rot, p.s0); break;
      case 'rain': Q.add(p.x, p.y, p.z, .006, .28, [.35, .42, .5], .55, SH.SPARK, 0, 0, 1, p.vx, p.vy, p.vz); break;
      case 'ripple': this.D.add(p.x, p.z, p.w * (.3 + k), p.w * (.3 + k), p.c, (1 - k) * .5, 5); break;
      case 'flare': Q.add(p.x, p.y, p.z, p.w * (.5 + k * .6), p.w * (.5 + k * .6), p.c, (1 - k) * (1 - k), SH.FLARE, p.s0 * 6, p.s0); break;
      case 'cut': { const e = 1 - (1 - min(1, k * 3.2)) ** 3; Q.add(p.x, p.y, p.z, p.w * (1 - k) * 1.4, p.L * e, p.c, (1 - k) * (1 - k) * 1.3, SH.SPARK, 0, 0, 1, p.dx, .35, p.dy); break; }
      case 'wind': { const a = sin(k * PI); Q.add(p.x, p.y, p.z, p.w, p.L * (.35 + .65 * a), p.c, a * .34, SH.SPARK, 0, 0, 1, p.dx, 1e-3, p.dz); break; }
      case 'ring': Q.add(p.x, p.y, p.z, p.w * (.15 + .85 * (1 - (1 - k) * (1 - k))), p.w * (.15 + .85 * (1 - (1 - k) * (1 - k))), p.c, 1 - k, SH.RING, 0, .10 * (1 - k) + .02); break;
      case 'gring': { const s = p.w * (.1 + .9 * (1 - (1 - k) ** 2.4)); this.D.add(p.x, p.z, s, s, p.c, 1 - k, 5); break; }
      case 'heal': Q.add(p.x, p.y, p.z, .03, .10, p.c, fi * fo, SH.SPARK, 0, 0, 0); Q.add(p.x, p.y, p.z, .10, .10, p.c, fi * fo * .3, SH.GLOW); break;
      case 'shard': if (props) props.add(p.m, p.x, p.y, p.z, { rx: p.rx, ry: p.ry, s: p.sc * (fo < 1 ? fo : 1), c: p.c }); break;
    } } }
  /* weather fields follow the camera focus */
  weather(kind, f, dt, dark, dist) {
    const q = this.e.Q.parts, W = U.uWind.value, R = max(9, dist * .55); const px = () => f.x + rf(-R * 1.25, R * 1.25), pz = () => f.z + rf(-R, R); const wx = W.x * W.z, wz = W.y * W.z;
    if (kind === 'leaves' || kind === 'petals') { const P = LEAF[kind], pet = kind === 'petals'; this.rate(kind, (pet ? 15 : 8) * q, dt, () => this.add({ k: 'leaf', sh: pet ? SH.PETAL : SH.LEAF, x: px() - wx * 5, y: f.y + rf(2.5, 7.5), z: pz() - wz * 5, vx: wx * rf(1.2, 2.6), vy: -rf(.5, .95), vz: wz * rf(1.2, 2.6), fl: rf(1.2, 3), ph: rf(0, 6), rot: rf(0, 6), rv: rf(1.5, 4), w: pet ? rf(.026, .040) : rf(.040, .068), c: P[floor(rnd() * P.length)], life: 16, fi: .6, fo: .8 })); }
    if (kind === 'embers') { this.rate('wemb', 15 * q, dt, () => this.add({ k: 'ember', x: px(), y: f.y + rf(0, 2), z: pz(), vx: wx * 1.2 + rf(-.3, .3), vy: rf(.5, 1.5), vz: wz * 1.2 + rf(-.3, .3), w: rf(.011, .022), c: [3.2, 1.0, .16], life: rf(2.5, 5), fl: 2, ph: rf(0, 6), fi: .4 })); this.rate('wash', 12 * q, dt, () => this.add({ k: 'leaf', x: px(), y: f.y + rf(3, 7), z: pz(), vx: wx * 1.6, vy: -rf(.3, .6), vz: wz * 1.6, fl: 2.4, ph: rf(0, 6), rot: rf(0, 6), rv: rf(2, 5), w: rf(.012, .028), c: LEAF.ash[floor(rnd() * 2)], life: 13, fi: .6 })); }
    if (kind === 'fireflies') { this.rate('fly', 5 * q, dt, () => { const x = px(), z = pz(); this.add({ k: 'fly', x, y: this.e.world.hAt(x, z) + rf(.25, 1.7), z, vx: rf(-.3, .3), vy: rf(-.05, .08), vz: rf(-.3, .3), fl: 1.6, ph: rf(0, 6), life: rf(5, 10), fi: 1, fo: 1.5 }); }); }
    if (kind === 'dust' || kind === 'fireflies') this.rate('dust', 7 * q, dt, () => this.add({ k: 'mote', x: px(), y: f.y + rf(.3, 3.5), z: pz(), vx: rf(-.1, .1), vy: rf(-.05, .06), vz: rf(-.1, .1), fl: .7, ph: rf(0, 6), w: rf(.012, .024), c: [.9, .75, .5], a: .35, life: rf(4, 8), fi: 1.5, fo: 1.5 }));
    if (kind === 'mist') this.rate('mist', 1.1 * q, dt, () => { const x = px() - wx * 6, z = pz(); this.add({ k: 'mist', x, y: this.e.world.hAt(x, z) + rf(.4, 1.6), z, vx: wx * rf(.5, 1), vy: 0, vz: wz * rf(.5, 1), w: rf(2.6, 5.2), c: [.75, .82, .84], a: rf(.05, .10), life: rf(9, 16), rot: rf(-.2, .2), rv: rf(-.03, .03), fi: 3, fo: 3 }); });
    if (kind === 'rain') this.rate('rain', 420 * q, dt, () => { const h = rf(3, 9); this.add({ k: 'rain', x: px() + 1, y: f.y + h, z: pz(), vx: wx * 2.5, vy: -17, vz: wz * 2.5, life: 1.2 }); });
  }
}
