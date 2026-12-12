'use strict';
/* ===== HD-2D renderer, part 1: renderer, camera, lights, shaders, post-processing =====
   Everything inside `R3.root` is authored in 2D map pixels as (x, h, y): x/y are the map
   coordinates used by the game logic, h is the on-screen height in pixels.  root's
   non-uniform scale turns that into a real 3D world for a tilted perspective camera, so the
   3D scene lines up 1:1 with the 2D layout (collision, UI, effects) while gaining real depth,
   lighting, shadows and parallax. */
const R3 = (() => {
  const T = window.THREE, X = window.THREEX;
  const S = { ok: false, active: false, q: 1, want3d: true, T, X };
  if (!T || !X) return S;
  const DEG = Math.PI / 180, TH = 55 * DEG, SIN = Math.sin(TH), COS = Math.cos(TH);
  Object.assign(S, { DEG, TH, SIN, COS, FOV: 26, MARGIN: 3, WATER_H: -1.2 });
  S.QUAL = [
    { name: 'Low', pr: 1, shadow: 0, lights: 3, post: false, msaa: 0, detail: 0, parts: 0.45 },
    { name: 'Medium', pr: 1.35, shadow: 1024, lights: 5, post: true, msaa: 0, detail: 0, parts: 0.8 },
    { name: 'High', pr: 2, shadow: 2048, lights: 8, post: true, msaa: 4, detail: 1, parts: 1 },
  ];
  S.time = 0;
  S.U = { uTime: { value: 0 }, uCut: { value: [new T.Vector4(), new T.Vector4(), new T.Vector4()] } }; // shared animated uniforms
  // see-through cut-out: occluders in front of the hero (and party) dissolve with a dither pattern
  const CUT_FRAG = `uniform vec4 uCut[3];
    float cutDither(vec2 p){ return fract(52.9829189 * fract(dot(floor(p), vec2(0.06711056, 0.00583715)))); }
    void main() {
      for (int ci = 0; ci < 3; ci++) { vec4 cc = uCut[ci]; if (cc.z <= 0.0) continue;
        float cd = length(gl_FragCoord.xy - cc.xy) / cc.z;
        if (cd < 1.0 && gl_FragCoord.z < cc.w) { float th = smoothstep(1.0, 0.45, cd) * 0.9; if (cutDither(gl_FragCoord.xy) < th) discard; } }`;
  S.patchCutout = (mat, extra) => {
    mat.onBeforeCompile = sh => {
      sh.uniforms.uCut = S.U.uCut;
      sh.fragmentShader = sh.fragmentShader.replace('void main() {', CUT_FRAG);
      if (extra) extra(sh);
    };
    return mat;
  };

  /* ---------- settings ---------- */
  const SKEY = 'kagenuma_gfx';
  function loadSettings() {
    const coarse = (window.matchMedia && matchMedia('(pointer:coarse)').matches) || ('ontouchstart' in window);
    S.q = coarse ? 1 : 2; S.lens = 1;
    try { const d = JSON.parse(localStorage.getItem(SKEY) || 'null'); if (d) { if (d.q != null) S.q = clamp(d.q | 0, 0, 2); if (d.mode === '2d') S.want3d = false; if (d.lens != null) S.lens = clamp(d.lens | 0, 0, 2); } } catch (e) {}
  }
  S.saveSettings = () => { try { localStorage.setItem(SKEY, JSON.stringify({ q: S.q, mode: S.want3d ? '3d' : '2d', lens: S.lens })); } catch (e) {} };

  /* ---------- helpers ---------- */
  S.col = h => new T.Color(h);
  S.lin = (h, k = 1) => { const c = new T.Color(h); return [c.r * k, c.g * k, c.b * k]; };
  const texCache = new WeakMap();
  S.tex = img => {
    let t = texCache.get(img);
    if (!t) {
      t = new T.CanvasTexture(img); t.magFilter = T.NearestFilter; t.minFilter = T.NearestFilter; t.generateMipmaps = false;
      t.colorSpace = T.SRGBColorSpace; texCache.set(img, t);
    }
    return t;
  };
  S.toRoot = (x, y, h) => new T.Vector3(x, h, y);
  // world-space vector for a direction authored in map units
  S.dirToWorld = (x, h, y) => new T.Vector3(x, h / COS, y / SIN).normalize();

  /* ---------- shaders ---------- */
  const NOISE = `
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
    float fbm2(vec2 p){ return vn(p) * 0.6 + vn(p * 2.03 + 7.1) * 0.3 + vn(p * 4.1 + 3.3) * 0.1; }`;
  S.NOISE = NOISE;
  const OUT = `
    #include <tonemapping_fragment>
    #include <colorspace_fragment>`;

  // water surface: pixel-quantised waves, depth tint, fresnel sky, sun glints, shore foam, rain rings
  S.waterMaterial = () => new T.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: {
      uTime: S.U.uTime, uShallow: { value: new T.Color('#4f93b8') }, uDeep: { value: new T.Color('#173a5c') }, uSky: { value: new T.Color('#9cc4e4') },
      uSun: { value: new T.Color('#fff4d8') }, uSunDir: { value: new T.Vector3(-0.3, 0.9, -0.3).normalize() }, uFoam: { value: new T.Color('#e4f4ff') },
      uRain: { value: 0 }, uNight: { value: 0 }, uLight: { value: 1 },
    },
    vertexShader: `
      attribute float aDepth; varying float vDepth; varying vec3 vP; varying vec3 vW;
      void main(){ vDepth = aDepth; vP = position; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `
      uniform float uTime, uRain, uNight, uLight; uniform vec3 uShallow, uDeep, uSky, uSun, uSunDir, uFoam;
      varying float vDepth; varying vec3 vP; varying vec3 vW;
      ${NOISE}
      float wav(vec2 p){ return vn(p * 0.07 + vec2(uTime * 0.16, uTime * 0.07)) * 0.6 + vn(p * 0.15 - vec2(uTime * 0.12, -uTime * 0.1)) * 0.4; }
      void main(){
        vec2 p = floor(vP.xz) + 0.5;
        float e = 1.0, c0 = wav(p);
        vec3 N = normalize(vec3((c0 - wav(p + vec2(e, 0.0))) * 1.6, 1.0, (c0 - wav(p + vec2(0.0, e))) * 1.6));
        if (uRain > 0.0) {
          vec2 cell = floor(p / 9.0); float rh = h21(cell); float ph = fract(uTime * 0.9 + rh * 7.0);
          vec2 cc = (cell + 0.25 + 0.5 * vec2(h21(cell + 3.1), h21(cell + 7.7))) * 9.0;
          float r = length(p - cc); float ring = smoothstep(1.2, 0.0, abs(r - ph * 6.0)) * (1.0 - ph) * uRain;
          N = normalize(N + vec3((p - cc) / max(r, 0.5), 0.0).xzy * ring * 0.8);
        }
        vec3 V = normalize(cameraPosition - vW);
        float fres = pow(1.0 - clamp(dot(N, V), 0.0, 1.0), 4.0);
        float dep = clamp(vDepth / 6.0, 0.0, 1.0);
        vec3 col = mix(uShallow, uDeep, dep) * uLight;
        col = mix(col, uSky * uLight, 0.18 + 0.55 * fres);
        float spec = pow(max(dot(reflect(-uSunDir, N), V), 0.0), 60.0) * (1.0 - uNight * 0.8);
        float glint = step(0.955, vn(p * 0.45 + uTime * vec2(0.5, 0.25))) * step(0.55, c0) * (1.0 - uNight) * (1.0 - uRain);
        col += uSun * (spec * 1.2 + glint * 1.1) * uLight;
        float fn = vn(p * 0.35 + vec2(uTime * 0.4, 0.0));
        float foam = smoothstep(0.9, 0.1, vDepth) * step(0.45, fn + 0.25 * sin(uTime * 2.2 + vDepth * 4.0));
        col = mix(col, uFoam * uLight, foam * 0.7);
        float a = mix(0.5, 0.88, dep) + fres * 0.15 + foam * 0.3;
        gl_FragColor = vec4(col, clamp(a, 0.0, 1.0));
        ${OUT}
      }`,
  });

  // falling water: streaks scrolling down the screen axis (z - h), bright, with mist at the foot
  S.fallMaterial = () => new T.ShaderMaterial({
    uniforms: { uTime: S.U.uTime, uLight: { value: 1 } },
    vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform float uTime, uLight; varying vec3 vP;
      ${NOISE}
      void main(){
        float sy = vP.z - vP.y; vec2 p = vec2(floor(vP.x), floor(sy));
        float s = vn(vec2(p.x * 0.9, (p.y - uTime * 70.0) * 0.07)) * 0.7 + vn(vec2(p.x * 0.35, (p.y - uTime * 55.0) * 0.15)) * 0.3;
        vec3 deep = vec3(0.20, 0.42, 0.62), lite = vec3(0.86, 0.95, 1.0);
        vec3 col = mix(deep, lite, smoothstep(0.35, 0.8, s));
        col += smoothstep(0.82, 0.95, s) * 0.6;
        gl_FragColor = vec4(col * uLight * 1.15, 1.0);
        ${OUT}
      }`,
  });

  // soft quads for particles / effects / ground decals, instanced
  S.quadMaterial = (additive, horiz) => new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: additive ? T.AdditiveBlending : T.NormalBlending,
    uniforms: { uHoriz: { value: horiz ? 1 : 0 } },
    vertexShader: `
      attribute vec3 iPos; attribute vec2 iSize; attribute vec4 iCol; attribute vec2 iMisc;
      uniform float uHoriz; varying vec2 vUv; varying vec4 vCol; varying float vShape;
      void main(){
        vUv = position.xy + 0.5; vCol = iCol; vShape = iMisc.y;
        float c = cos(iMisc.x), s = sin(iMisc.x);
        vec2 q = vec2(position.x * iSize.x, position.y * iSize.y); q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
        vec3 p = iPos + (uHoriz > 0.5 ? vec3(q.x, 0.0, -q.y) : vec3(q.x, q.y, 0.0));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: `
      varying vec2 vUv; varying vec4 vCol; varying float vShape;
      void main(){
        vec2 d = vUv - 0.5; float a = 1.0, r = length(d) * 2.0;
        if (vShape > 0.5 && vShape < 1.5) { a = 1.0 - smoothstep(0.0, 1.0, r); a *= a; }
        else if (vShape > 1.5 && vShape < 2.5) { a = smoothstep(0.22, 0.0, abs(r - 0.78)); }
        else if (vShape > 2.5 && vShape < 3.5) { a = 1.0 - step(1.0, r); }
        else if (vShape > 3.5) { a = (1.0 - smoothstep(0.6, 1.0, r)) * 0.55 + (1.0 - smoothstep(0.0, 0.35, r)) * 0.45; }
        a *= vCol.a; if (a < 0.004) discard;
        gl_FragColor = vec4(vCol.rgb, a);
        ${OUT}
      }`,
  });

  // vertex-coloured, flat shaded props with wind sway (trees, bushes, bamboo)
  S.propMaterial = emissive => {
    const m = emissive ? new T.MeshBasicMaterial({ vertexColors: true }) : new T.MeshLambertMaterial({ vertexColors: true });
    if (!emissive) S.patchCutout(m, sh => {
      sh.uniforms.uTime = S.U.uTime;
      sh.vertexShader = 'attribute float aWind;\nuniform float uTime;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        float wph = uTime * 1.6 + position.x * 0.045 + position.z * 0.06;
        float gust = 0.65 + 0.35 * sin(uTime * 0.37 + position.x * 0.01);
        transformed.x += sin(wph) * aWind * 1.3 * gust; transformed.z += cos(wph * 0.8) * aWind * 0.5 * gust;`);
    });
    return m;
  };

  /* final grade: tilt-shift DOF, cloud shadows, colour grade, vignette, grain, mood */
  const FinalShader = {
    uniforms: {
      tDiffuse: { value: null }, uRes: { value: new T.Vector2(1, 1) }, uTime: { value: 0 },
      uTilt: { value: 1 }, uFocus: { value: 0.55 }, uBand: { value: 0.16 },
      uGrade: { value: new T.Color(1, 1, 1) }, uGradeAmt: { value: 0 }, uSat: { value: 1.05 }, uCon: { value: 1.04 },
      uVig: { value: 0.45 }, uGrain: { value: 0.035 }, uClouds: { value: 0 }, uCam: { value: new T.Vector2() },
      uHurt: { value: 0 }, uSneak: { value: 0 }, uPause: { value: 0 }, uFlash: { value: new T.Vector4(0, 0, 0, 0) }, uAspect: { value: 1.7 },
    },
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `
      uniform sampler2D tDiffuse; uniform vec2 uRes, uCam; uniform float uTime, uTilt, uFocus, uBand, uGradeAmt, uSat, uCon, uVig, uGrain, uClouds, uHurt, uSneak, uPause, uAspect;
      uniform vec3 uGrade; uniform vec4 uFlash; varying vec2 vUv;
      ${NOISE}
      void main(){
        float d = abs(vUv.y - uFocus);
        float r = max(uTilt * smoothstep(uBand, uBand + 0.42, d) * 2.6, uPause * 4.5);
        vec3 c = texture2D(tDiffuse, vUv).rgb;
        if (r > 0.05) {
          vec3 acc = c; float w = 1.0;
          for (int i = 0; i < 12; i++) {
            float a = float(i) * 2.39996; float rr = sqrt(float(i) + 0.5) / 3.5;
            vec2 o = vec2(cos(a), sin(a)) * rr * r / uRes;
            acc += texture2D(tDiffuse, vUv + o).rgb; w += 1.0;
          }
          c = acc / w;
        }
        if (uClouds > 0.0) {
          vec2 q = vec2(vUv.x * uAspect, 1.0 - vUv.y) * 2.2 + uCam * 0.0046 + vec2(uTime * 0.012, uTime * 0.004);
          float n = fbm2(q); c *= 1.0 - uClouds * smoothstep(0.48, 0.72, n);
        }
        float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
        c = mix(vec3(l), c, uSat);
        c = mix(c, c * uGrade, uGradeAmt);
        c = (c - 0.18) * uCon + 0.18; c = max(c, 0.0);
        vec2 v = vUv - 0.5; v.x *= uAspect * 0.62; float vg = dot(v, v);
        if (uSneak > 0.0) { float sl = dot(c, vec3(0.3, 0.55, 0.15)); c = mix(c, vec3(sl * 0.8, sl * 0.9, sl * 1.15), uSneak * smoothstep(0.05, 0.45, vg) * 0.85); }
        if (uHurt > 0.0) c = mix(c, vec3(0.35, 0.0, 0.0), uHurt * smoothstep(0.08, 0.5, vg));
        c *= 1.0 - uVig * smoothstep(0.12, 0.62, vg);
        c += (h21(vUv * uRes + fract(uTime) * 91.0) - 0.5) * uGrain * (0.4 + l);
        c = mix(c, uFlash.rgb, uFlash.a);
        if (uPause > 0.0) { float pl = dot(c, vec3(0.3, 0.55, 0.15)); c = mix(c, vec3(pl * 0.62, pl * 0.66, pl * 0.9), uPause * 0.6) * (1.0 - 0.3 * uPause); }
        gl_FragColor = vec4(c, 1.0);
      }`,
  };

  /* ---------- init ---------- */
  let renderer, scene, camera, root, composer, bloomPass, finalPass, outPass, hemi, sun, rtMain;
  S.init = function () {
    loadSettings();
    const canvas = document.getElementById('world');
    if (!canvas) return false;
    try {
      renderer = new T.WebGLRenderer({ canvas, antialias: false, alpha: false, powerPreference: 'high-performance', stencil: false, preserveDrawingBuffer: false });
    } catch (e) { console.warn('WebGL unavailable', e); return false; }
    if (!renderer.capabilities.isWebGL2) { renderer.dispose(); return false; }
    renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.toneMapping = T.NeutralToneMapping; renderer.toneMappingExposure = 1.0;
    renderer.shadowMap.type = T.PCFShadowMap;
    renderer.localClippingEnabled = true;
    scene = new T.Scene(); scene.background = new T.Color('#000');
    root = new T.Group(); root.scale.set(1, 1 / COS, 1 / SIN); scene.add(root);
    camera = new T.PerspectiveCamera(S.FOV, VW / VH, 20, 4000);
    hemi = new T.HemisphereLight('#b0c4e0', '#3a3024', 1.0); scene.add(hemi);
    sun = new T.DirectionalLight('#fff0d8', 2.5); sun.castShadow = true;
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.6; sun.shadow.radius = 2.5;
    const sc = sun.shadow.camera; sc.left = -350; sc.right = 350; sc.top = 350; sc.bottom = -350; sc.near = 10; sc.far = 2400;
    scene.add(sun); scene.add(sun.target);
    Object.assign(S, { renderer, scene, camera, root, hemi, sun });
    S.plights = [];
    S.ok = true;
    S.applyQuality();
    S.resize();
    return true;
  };
  S.applyQuality = function () {
    const q = S.QUAL[S.q];
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, q.pr));
    renderer.shadowMap.enabled = q.shadow > 0;
    sun.castShadow = q.shadow > 0;
    if (q.shadow) { sun.shadow.mapSize.set(q.shadow, q.shadow); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }
    // point light pool
    while (S.plights.length > q.lights) { const l = S.plights.pop(); root.remove(l); l.dispose && l.dispose(); }
    while (S.plights.length < q.lights) { const l = new T.PointLight('#ffb060', 0, 120, 1.25); l.castShadow = false; root.add(l); S.plights.push(l); }
    // post chain
    if (composer) { composer.dispose && composer.dispose(); composer = null; }
    if (q.post) {
      const size = renderer.getDrawingBufferSize(new T.Vector2());
      rtMain = new T.WebGLRenderTarget(size.x, size.y, { type: T.HalfFloatType, samples: q.msaa });
      composer = new X.EffectComposer(renderer, rtMain);
      composer.addPass(new X.RenderPass(scene, camera));
      bloomPass = new X.UnrealBloomPass(new T.Vector2(size.x / 2, size.y / 2), 0.55, 0.5, 0.82);
      composer.addPass(bloomPass);
      finalPass = new X.ShaderPass(FinalShader); composer.addPass(finalPass);
      outPass = new X.OutputPass(); composer.addPass(outPass);
    }
    scene.traverse(o => { if (o.material) (Array.isArray(o.material) ? o.material : [o.material]).forEach(m => (m.needsUpdate = true)); });
    S.resize();
  };
  // lens look: 0 Clean (crisp, no blur/grain), 1 Soft (default), 2 Cinematic (full bloom and tilt-shift)
  S.LENS = [{ b: 0.35, t: 0, g: 0, v: 0.6 }, { b: 0.72, t: 0.55, g: 0.55, v: 0.85 }, { b: 1, t: 1, g: 1, v: 1 }];
  S.setLens = l => { S.lens = clamp(l, 0, 2); S.saveSettings(); if (S.ok && S.envId) S.applyEnv(S.envId); };
  S.setQuality = q => { S.q = clamp(q, 0, 2); S.saveSettings(); if (S.ok) S.applyQuality(); };
  S.resize = function () {
    if (!S.ok) return;
    const cvw = document.getElementById('world'), d = window.devicePixelRatio || 1;
    const w = Math.max(1, Math.round(VW * SCALE / d)), h = Math.max(1, Math.round(VH * SCALE / d));
    cvw.style.left = Math.round(OX / d) + 'px'; cvw.style.top = Math.round(OY / d) + 'px';
    renderer.setSize(w, h, true);
    camera.aspect = VW / VH; camera.updateProjectionMatrix();
    if (composer) {
      composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h);
      const size = renderer.getDrawingBufferSize(new T.Vector2());
      finalPass.uniforms.uRes.value.set(size.x, size.y);
    }
  };

  /* ---------- camera ---------- */
  S.zoom = 1; S.zoomT = 1;
  S.focus = new T.Vector3();
  S.updateCamera = function (dt) {
    const [sx, sy] = Shake.off();
    S.zoom += (S.zoomT - S.zoom) * (1 - Math.pow(0.02, dt));
    const fx = G.cam.x + VW / 2 - sx, fy = G.cam.y + VH / 2 - sy;
    const fov = S.FOV / S.zoom; camera.fov = fov; camera.updateProjectionMatrix();
    const D = VH / (2 * Math.tan(fov / 2 * DEG)) * S.zoom;
    S.focus.set(fx, 0, fy / SIN);
    camera.position.set(fx, D * SIN, fy / SIN + D * COS);
    camera.lookAt(S.focus);
    camera.updateMatrixWorld();
    S.fx2 = fx; S.fy2 = fy;
  };
  const _v = new T.Vector3();
  // map coords -> overlay (VW x VH) coords
  S.toScreen = function (x, y, h = 0) {
    _v.set(x, h / COS, y / SIN).project(camera);
    return [(_v.x + 1) / 2 * VW, (1 - _v.y) / 2 * VH];
  };

  /* ---------- environment ---------- */
  S.ENV_DEF = {
    sun: '#fff0d8', sunI: 2.6, sunDir: [-0.42, 1, -0.5], sky: '#b4c8e4', gnd: '#40342a', hemiI: 1.05, bg: '#0c0e14', exp: 1.0,
    grade: '#ffffff', gradeAmt: 0, sat: 1.06, con: 1.05, vig: 0.42, bloom: 0.5, thr: 0.85, clouds: 0, tilt: 1, water: ['#4f93b8', '#173a5c', '#9cc4e4'], light: 1, plight: '#ffa050',
  };
  S.ENV = {
    forest: { sun: '#ffe2b8', sunI: 2.7, sky: '#b8cce4', gnd: '#3c3424', hemiI: 1.0, grade: '#ffd8a8', gradeAmt: 0.22, clouds: 0.28, rays: 1, bg: '#0e140c' },
    town: { sun: '#fff0d6', sunI: 2.9, sky: '#c4d4ec', gnd: '#4a3c2c', hemiI: 1.1, grade: '#ffe4c0', gradeAmt: 0.25, clouds: 0.25, bg: '#120e0a' },
    pass: { sun: '#d6e0f0', sunI: 1.4, sky: '#a4b4c8', gnd: '#3a3c40', hemiI: 1.35, grade: '#b8d0f0', gradeAmt: 0.3, sat: 0.92, clouds: 0.18, bg: '#1a2028', fog: ['#9aa8b8', 0.0009] },
    grove: { sun: '#a8bcff', sunI: 1.3, sunDir: [0.35, 1, -0.6], sky: '#4a5c96', gnd: '#141828', hemiI: 1.2, grade: '#9cb0ff', gradeAmt: 0.35, exp: 1.1, bloom: 0.85, thr: 0.7, rays: 2, bg: '#04060c', water: ['#2c5c88', '#0c1c34', '#4a6aa8'], light: 0.6 },
    spring: { sun: '#fff2ee', sunI: 2.8, sky: '#d4dcf0', gnd: '#4a3a34', hemiI: 1.15, grade: '#ffd4e4', gradeAmt: 0.22, clouds: 0.22, rays: 1, bg: '#140c10' },
    village: { sun: '#8a9ad0', sunI: 0.9, sunDir: [0.3, 1, -0.55], sky: '#4a3a58', gnd: '#20121a', hemiI: 1.1, grade: '#ffb088', gradeAmt: 0.3, exp: 1.15, bloom: 0.9, thr: 0.7, bg: '#06040a', water: ['#3a4a68', '#101828', '#5a4050'], light: 0.5, plight: '#ff7a30' },
    fortress: { sun: '#8c98cc', sunI: 0.9, sky: '#38405e', gnd: '#18121a', hemiI: 1.1, grade: '#ffb0a0', gradeAmt: 0.25, exp: 1.15, bloom: 0.8, thr: 0.72, bg: '#04050a', light: 0.5 },
    castle: { sun: '#a088b8', sunI: 0.8, sky: '#40283e', gnd: '#160c12', hemiI: 1.05, grade: '#ff9aa8', gradeAmt: 0.3, exp: 1.15, bloom: 0.85, thr: 0.7, bg: '#050306', light: 0.5 },
    cave: { sun: '#6080a0', sunI: 0.2, sky: '#2a3c50', gnd: '#0a0e12', hemiI: 0.75, grade: '#a0c8e0', gradeAmt: 0.3, exp: 1.2, bloom: 0.9, thr: 0.68, bg: '#010203', water: ['#20485c', '#081620', '#2a4a5a'], light: 0.4 },
  };
  S.applyEnv = function (id) {
    const e = Object.assign({}, S.ENV_DEF, S.ENV[id] || {}), L = S.LENS[S.lens == null ? 1 : S.lens];
    S.env = e; S.envId = id;
    scene.background = new T.Color(e.bg);
    hemi.color.set(e.sky); hemi.groundColor.set(e.gnd); hemi.intensity = e.hemiI;
    sun.color.set(e.sun); sun.intensity = e.sunI;
    S.sunDirW = S.dirToWorld(e.sunDir[0], e.sunDir[1], e.sunDir[2]);
    scene.fog = e.fog ? new T.FogExp2(e.fog[0], e.fog[1]) : null;
    renderer.toneMappingExposure = e.exp;
    if (bloomPass) { bloomPass.strength = e.bloom * L.b; bloomPass.threshold = e.thr + (1 - L.b) * 0.08; bloomPass.radius = 0.5; }
    if (finalPass) {
      const u = finalPass.uniforms;
      u.uGrade.value.set(e.grade); u.uGradeAmt.value = e.gradeAmt; u.uSat.value = e.sat; u.uCon.value = e.con; u.uVig.value = e.vig * L.v; u.uClouds.value = e.clouds; u.uTilt.value = e.tilt * L.t; u.uGrain.value = 0.035 * L.g;
    }
  };
  S.updateSun = function () {
    const f = S.focus;
    // snap to shadow texel grid to stop shimmering
    const q = S.QUAL[S.q], ts = q.shadow ? 800 / q.shadow : 1;
    const tx = Math.round(f.x / ts) * ts, tz = Math.round(f.z / ts) * ts;
    sun.target.position.set(tx, 0, tz);
    sun.position.set(tx + S.sunDirW.x * 900, S.sunDirW.y * 900, tz + S.sunDirW.z * 900);
    sun.target.updateMatrixWorld();
  };

  /* ---------- render ---------- */
  S.renderFrame = function () {
    if (composer) {
      const u = finalPass.uniforms; u.uTime.value = S.time; u.uAspect.value = VW / VH;
      u.uCam.value.set(S.fx2 || 0, S.fy2 || 0);
      u.uFocus.value = 0.56; u.uBand.value = 0.17;
      composer.render();
    } else renderer.render(scene, camera);
  };
  S.final = () => finalPass && finalPass.uniforms;
  S.loadSettings = loadSettings;
  return S;
})();
