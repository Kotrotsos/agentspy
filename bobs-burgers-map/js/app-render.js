'use strict';
/* Renderer: one lit colour pass, one normal+id pass, a sun shadow map, and a
   composite pass that inks outlines the way the show's backgrounds are drawn. */
const LIGHT_GLSL = `
uniform int uStyle; uniform float uNight, uShadowOn, uShTexel, uShBias, uClipY; uniform vec4 uClipR; uniform vec3 uSun, uClay; uniform sampler2D tShadow; uniform mat4 uShadowM;
void cut(vec3 p) { if (p.y > uClipY && p.x > uClipR.x && p.x < uClipR.z && p.z > uClipR.y && p.z < uClipR.w) discard; }
float shadowAt(vec3 wp, vec3 n) {
  vec4 sc = uShadowM * vec4(wp + n * 0.12, 1.0); vec3 p = sc.xyz * 0.5 + 0.5;
  if (p.x < 0.0 || p.x > 1.0 || p.y < 0.0 || p.y > 1.0 || p.z > 1.0) return 1.0;
  float s = 0.0;
  for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) s += step(p.z - uShBias, texture2D(tShadow, p.xy + vec2(float(i), float(j)) * uShTexel).r);
  return s / 9.0;
}
vec3 shade(vec3 day, vec3 night, float emit, vec3 n, vec3 wp) {
  if (uStyle == 3) return mix(day, night, uNight);
  float ndl = dot(n, uSun), sh = uShadowOn > 0.5 ? shadowAt(wp, n) : 1.0;
  if (uStyle == 0) { // cel: three flat tones, hard shadow edge
    float lit = smoothstep(0.2, 0.8, sh) * step(0.02, ndl), it = step(0.5, emit);
    float tone = mix(0.69, 0.85 + 0.15 * smoothstep(0.2, 0.75, ndl), lit);
    vec3 tint = mix(vec3(0.91, 0.95, 1.06), vec3(1.04, 1.0, 0.94), lit);
    tone = mix(tone, max(tone, 0.80 + 0.07 * abs(n.x) + 0.14 * step(0.5, n.y)), it); tint = mix(tint, vec3(1.0), it * 0.75);
    vec3 nt = mix(night * (0.80 + 0.20 * step(0.05, ndl)), night, clamp(emit, 0.0, 1.0));
    return mix(day * tone * tint, nt, uNight);
  }
  vec3 base = uStyle == 2 ? uClay : day; float up = n.y * 0.5 + 0.5, d = max(ndl, 0.0) * sh;
  vec3 dayc = base * (mix(vec3(0.40, 0.38, 0.42), vec3(0.60, 0.70, 0.84), up) * 0.78 + vec3(1.0, 0.93, 0.80) * d * 0.92);
  dayc = mix(dayc, max(dayc, base * (0.66 + 0.2 * up + 0.06 * abs(n.x))), step(0.5, emit));
  vec3 ntc = base * (vec3(0.07, 0.09, 0.17) * (0.6 + 0.4 * up) + vec3(0.15, 0.19, 0.32) * d) + night * emit * (uStyle == 2 ? 0.9 : 1.0);
  return mix(dayc, ntc, uNight);
}`;
const R = (() => {
  const canvas = document.getElementById('gl');
  const renderer = new T.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
  renderer.autoClear = false;
  const scene = new T.Scene(), U = { // shared uniforms
    uStyle: { value: 0 }, uNight: { value: 0 }, uShadowOn: { value: 1 }, uShTexel: { value: 1 / 2048 }, uShBias: { value: 0.0009 }, uSun: { value: new T.Vector3() }, uClay: { value: new T.Color('#E7E1D6') },
    tShadow: { value: null }, uShadowM: { value: new T.Matrix4() }, uClipY: { value: 1e6 }, uClipR: { value: new T.Vector4(-4.7, -24.2, 4.7, -7.1) }
  };
  const mkWorld = alpha => new T.ShaderMaterial({
    uniforms: Object.assign({ uAlpha: { value: alpha } }, U), transparent: alpha < 1, depthWrite: alpha >= 1, side: alpha < 1 ? T.DoubleSide : T.FrontSide,
    vertexShader: `attribute vec3 aColor, aNight; attribute float aEmit; varying vec3 vC, vNi, vN, vW; varying float vE;
      void main(){ vC = aColor; vNi = aNight; vE = aEmit; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uAlpha; varying vec3 vC, vNi, vN, vW; varying float vE; ${LIGHT_GLSL}
      void main(){ cut(vW); gl_FragColor = vec4(shade(vC, vNi, vE, normalize(vN), vW), uAlpha); }`
  });
  const worldMat = mkWorld(1), glassMat = mkWorld(0.3);
  const signMat = def => new T.ShaderMaterial({
    uniforms: Object.assign({ map: { value: def.tex }, uGlow: { value: 1 } }, U),
    vertexShader: `varying vec2 vUv; varying vec3 vN, vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform sampler2D map; uniform float uGlow; varying vec2 vUv; varying vec3 vN, vW; ${LIGHT_GLSL}
      void main(){ cut(vW); vec3 t = texture2D(map, vUv).rgb; gl_FragColor = vec4(shade(t, mix(t * vec3(0.24, 0.28, 0.44), t, uGlow), uGlow, normalize(vN), vW), 1.0); }`
  });
  const gMat = new T.ShaderMaterial({
    blending: T.NoBlending, uniforms: { uClipY: U.uClipY, uClipR: U.uClipR },
    vertexShader: `attribute float aId; varying vec3 vN, vW; varying float vId; void main(){ vN = normalize(normalMatrix * normal); vId = aId; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform float uClipY; uniform vec4 uClipR; varying vec3 vN, vW; varying float vId; void main(){ if (vW.y > uClipY && vW.x > uClipR.x && vW.x < uClipR.z && vW.z > uClipR.y && vW.z < uClipR.w) discard; gl_FragColor = vec4(normalize(vN) * 0.5 + 0.5, vId); }`
  });
  function meshOf(b, mat) {
    const g = new T.BufferGeometry(), A = (n, a, s) => g.setAttribute(n, new T.Float32BufferAttribute(a, s));
    A('position', b.pos, 3); A('normal', b.nor, 3); A('aColor', b.col, 3); A('aNight', b.ncol, 3); A('aEmit', b.emit, 1); A('aId', b.id, 1);
    g.computeBoundingSphere(); const m = new T.Mesh(g, mat || worldMat); scene.add(m); return m;
  }
  // sky: gradient, sun or moon, stars. Lives on layer 1 so it never reaches the ink pass.
  const skyU = { uTop: { value: new T.Color() }, uHor: { value: new T.Color() }, uSun: U.uSun, uNight: U.uNight, uPlain: { value: 0 } };
  const sky = new T.Mesh(new T.SphereGeometry(3000, 24, 12), new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, depthTest: false, uniforms: skyU,
    vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `uniform vec3 uTop, uHor, uSun; uniform float uNight, uPlain; varying vec3 vD;
      float hash(vec3 p){ return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
      void main(){ vec3 d = normalize(vD); vec3 c = mix(uHor, uTop, pow(clamp(d.y * 1.25, 0.0, 1.0), 0.75));
        if (uPlain < 0.5) { float s = dot(d, uSun);
          vec3 cell = floor(d * 170.0); float st = step(0.9965, hash(cell)) * step(0.05, d.y) * uNight; c += vec3(0.9, 0.92, 1.0) * st * (0.5 + 0.5 * hash(cell + 3.0));
          c = mix(c, mix(vec3(1.0, 0.97, 0.80), vec3(0.93, 0.95, 0.86), uNight), smoothstep(mix(0.9988, 0.9978, uNight), mix(0.9991, 0.9980, uNight), s));
          c += mix(vec3(0.25, 0.2, 0.1), vec3(0.12, 0.14, 0.2), uNight) * pow(max(s, 0.0), 60.0); }
        gl_FragColor = vec4(c, 1.0); }`
  }));
  sky.layers.set(1); sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);

  // render targets
  const mkRT = (w, h, depth) => { const rt = new T.WebGLRenderTarget(w, h, { minFilter: T.LinearFilter, magFilter: T.LinearFilter, format: T.RGBAFormat }); if (depth) { rt.depthTexture = new T.DepthTexture(w, h, T.UnsignedIntType); rt.depthTexture.minFilter = rt.depthTexture.magFilter = T.NearestFilter; } return rt; };
  const SH = matchMedia('(pointer: coarse)').matches ? 2048 : 4096, shadowRT = mkRT(SH, SH, true), colorRT = mkRT(4, 4, false), gRT = mkRT(4, 4, true);
  gRT.texture.minFilter = gRT.texture.magFilter = T.NearestFilter; U.tShadow.value = shadowRT.depthTexture; U.uShTexel.value = 1 / SH;
  const shadowCam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 900);
  const PU = {
    tColor: { value: colorRT.texture }, tG: { value: gRT.texture }, tDepth: { value: gRT.depthTexture }, uRes: { value: new T.Vector2() }, uLine: { value: 1.5 }, uEdge: { value: 1 }, uMode: { value: 0 },
    uNear: { value: 0.1 }, uFar: { value: 1500 }, uOrtho: { value: 0 }, uAO: { value: 0 }, uAOr: { value: 100 }, uInk: { value: new T.Color(C.ink) }, uPaper: { value: new T.Color('#F3EDDF') }, uHazeCol: { value: new T.Color() }, uHaze: { value: 0.5 }, uFade: { value: 1 }
  };
  const postScene = new T.Scene(), postCam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  postScene.add(new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    uniforms: PU, depthTest: false, depthWrite: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,
    fragmentShader: `uniform sampler2D tColor, tG, tDepth; uniform vec2 uRes; uniform float uLine, uEdge, uNear, uFar, uOrtho, uHaze, uFade, uAO, uAOr; uniform int uMode; uniform vec3 uInk, uPaper, uHazeCol; varying vec2 vUv;
      float lin(vec2 uv){ float d = texture2D(tDepth, uv).r; return uOrtho > 0.5 ? uNear + d * (uFar - uNear) : 2.0 * uNear * uFar / (uFar + uNear - (d * 2.0 - 1.0) * (uFar - uNear)); }
      void main(){
        vec4 g0 = texture2D(tG, vUv); float d0 = lin(vUv); vec3 col = texture2D(tColor, vUv).rgb; float sky = step(g0.a, 0.001);
        float nz = max(abs(g0.b * 2.0 - 1.0), 0.045), e = 0.0, dmin = d0;   // generous depth tolerance on ground seen at a grazing angle
        for (int i = 0; i < 4; i++) { float a = float(i) * 1.5707963; dmin = min(dmin, lin(vUv + vec2(cos(a), sin(a)) * uLine / uRes)); }
        float lw = uLine * mix(1.0, 0.36, smoothstep(25.0, 170.0, dmin) * uFade);
        for (int i = 0; i < 8; i++) {
          float a = float(i) * 0.7853982; vec2 o = vec2(cos(a), sin(a)) * lw / uRes * (mod(float(i), 2.0) < 0.5 ? 1.0 : 0.85);
          vec4 g = texture2D(tG, vUv + o); float d = lin(vUv + o); dmin = min(dmin, d);
          float idE = step(0.002, abs(g.a - g0.a)), nE = step(0.36, distance(g.rgb, g0.rgb)) * (1.0 - sky), dE = step(d0 * 0.05 / nz + 0.25, abs(d - d0));
          e = max(e, max(idE, max(nE, dE)));
        }
        e *= uEdge * mix(1.0, 0.25, smoothstep(30.0, 220.0, dmin) * uFade);
        if (uMode == 0 && uAO > 0.0 && sky < 0.5) { float ao = 0.0, r = clamp(uOrtho > 0.5 ? uAOr : uAOr / d0, 1.5, 14.0), rng = 0.06 * d0 + 0.5;
          for (int i = 0; i < 4; i++) { float a = float(i) * 0.7853982 + 0.39; vec2 o = vec2(cos(a), sin(a)) * r / uRes; float d1 = lin(vUv + o), d2 = lin(vUv - o); ao += step(abs(d0 - d1), rng) * step(abs(d0 - d2), rng) * clamp(min(d0 - d1, d0 - d2) / (0.006 * d0 + 0.02), 0.0, 1.0); } // only true inner corners, so no halo beside objects
          col *= 1.0 - uAO * 0.25 * ao; }
        if (uMode == 1) col = mix(uPaper, vec3(0.86, 0.84, 0.80), (1.0 - sky) * 0.0);
        else if (uMode == 2) { vec2 gp = vUv * uRes / (uRes.y / 40.0); float gr = max(step(0.97, fract(gp.x)), step(0.97, fract(gp.y))); col = uPaper + gr * 0.05; }
        else if (uMode == 3) col = mix(g0.rgb, vec3(0.5, 0.5, 1.0) * 0.35, sky);
        else if (uMode == 4) col = vec3(1.0 - smoothstep(0.0, 1.0, pow(clamp(d0 / 420.0, 0.0, 1.0), 0.6))) * (1.0 - sky);
        else col = mix(col, uHazeCol, (1.0 - sky) * uHaze * smoothstep(80.0, 2400.0, d0));
        gl_FragColor = vec4(mix(col, uInk, e), 1.0);
      }`
  })));

  const STYLES = { // style -> shader switches
    cartoon: { s: 0, mode: 0, edge: 0.82, haze: 0.5, shadow: 1, ao: 0.5 }, real: { s: 1, mode: 0, edge: 0, haze: 0.85, shadow: 1, ao: 0.6 }, clay: { s: 2, mode: 0, edge: 0.5, haze: 0.5, shadow: 1, ao: 0.8 },
    lines: { s: 3, mode: 1, edge: 1, haze: 0, shadow: 0 }, blueprint: { s: 3, mode: 2, edge: 1, haze: 0, shadow: 0 }, wire: { s: 3, mode: 0, edge: 0, haze: 0, shadow: 0, wire: true }, normals: { s: 3, mode: 3, edge: 0.6, haze: 0, shadow: 0 }
  };
  const st = { style: 'cartoon', night: false, nightT: 0, line: 0.8, pr: 1, ss: 1, w: 1, h: 1, clipY: 1e6 };
  const sunDay = new T.Vector3(-0.42, 0.74, 0.52).normalize(), sunNight = new T.Vector3(0.5, 0.62, 0.6).normalize();
  function resize() {
    const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight; st.pr = Math.min(devicePixelRatio || 1, 2); st.w = w; st.h = h;
    renderer.setPixelRatio(st.pr); renderer.setSize(w, h, false);
    let ss = st.pr >= 1.75 ? 1 : 2; if (st.lowQ) ss = 1; while (w * st.pr * ss > 4096 || h * st.pr * ss > 4096) ss *= 0.75; st.ss = ss;
    const W = Math.round(w * st.pr * ss), H = Math.round(h * st.pr * ss); colorRT.setSize(W, H); gRT.setSize(W, H); PU.uRes.value.set(W, H);
  }
  const _f = new T.Vector3(), _c = new T.Color(), _c2 = new T.Color();
  function render(cam, focus, extent, dt) {
    const S = STYLES[st.style]; st.nightT += ((st.night ? 1 : 0) - st.nightT) * Math.min(1, dt * 4); const n = st.nightT;
    U.uStyle.value = S.s; U.uNight.value = n; U.uShadowOn.value = S.shadow; U.uSun.value.copy(n > 0.5 ? sunNight : sunDay);
    worldMat.wireframe = glassMat.wireframe = !!S.wire; U.uClipY.value = st.clipY;
    // sky and haze colours per style
    const plain = S.mode === 1 || S.mode === 2 || S.wire;
    skyU.uPlain.value = plain ? 1 : 0;
    if (S.wire) { skyU.uTop.value.set('#14161C'); skyU.uHor.value.set('#1C1F27'); }
    else if (S.s === 2) { skyU.uTop.value.set('#C9D3DC').lerp(_c.set('#1A2030'), n); skyU.uHor.value.set('#EEF0EE').lerp(_c.set('#2A3144'), n); }
    else { skyU.uTop.value.set('#58B4EA').lerp(_c.set('#0A1030'), n); skyU.uHor.value.set('#CFEBF7').lerp(_c.set('#27376A'), n); }
    PU.uHazeCol.value.copy(skyU.uHor.value); PU.uHaze.value = cam.isOrthographicCamera ? 0 : S.haze * (1 - 0.35 * n); PU.uMode.value = S.mode; PU.uEdge.value = S.edge;
    PU.uInk.value.set(S.mode === 2 ? '#EAF3FF' : S.mode === 3 ? '#101018' : C.ink); if (S.s === 0) PU.uInk.value.lerp(_c.set('#05060C'), n);
    PU.uPaper.value.set(S.mode === 2 ? '#1D4E89' : '#F3EDDF'); PU.uLine.value = st.line * st.pr * st.ss * (S.mode === 2 ? 0.7 : 1) * (cam.isOrthographicCamera ? Math.max(0.4, Math.min(1, 90 / (cam.top - cam.bottom))) : 1);
    PU.uAO.value = S.ao || 0; PU.uAOr.value = 0.4 * PU.uRes.value.y * (cam.isOrthographicCamera ? 1 / (cam.top - cam.bottom) : 1 / (2 * Math.tan(cam.fov * Math.PI / 360)));
    PU.uNear.value = cam.near; PU.uFar.value = cam.far; PU.uOrtho.value = cam.isOrthographicCamera ? 1 : 0; PU.uFade.value = cam.isOrthographicCamera ? 0 : 1;
    sky.position.copy(cam.position); if (cam.isOrthographicCamera) sky.position.set(0, 0, 0);
    // shadow map around the focus point, snapped to texels so it does not swim
    if (S.shadow) {
      const e = extent, sun = U.uSun.value; shadowCam.left = -e; shadowCam.right = e; shadowCam.top = e; shadowCam.bottom = -e; const sd = 350 + e; shadowCam.near = 1; shadowCam.far = sd * 2; U.uShBias.value = 0.63 / (sd * 2); shadowCam.updateProjectionMatrix();
      shadowCam.position.copy(focus).addScaledVector(sun, sd); shadowCam.up.set(0, 1, 0); shadowCam.lookAt(focus); shadowCam.updateMatrixWorld();
      const tx = 2 * e / SH; _f.copy(shadowCam.position).applyMatrix4(shadowCam.matrixWorldInverse); // snap in light space
      const m = shadowCam.matrixWorld, ox = (focus.x * m.elements[0] + focus.y * m.elements[1] + focus.z * m.elements[2]) % tx, oy = (focus.x * m.elements[4] + focus.y * m.elements[5] + focus.z * m.elements[6]) % tx;
      shadowCam.position.x -= ox * m.elements[0] + oy * m.elements[4]; shadowCam.position.y -= ox * m.elements[1] + oy * m.elements[5]; shadowCam.position.z -= ox * m.elements[2] + oy * m.elements[6]; shadowCam.updateMatrixWorld();
      U.uShadowM.value.multiplyMatrices(shadowCam.projectionMatrix, shadowCam.matrixWorldInverse);
      scene.overrideMaterial = gMat; renderer.setRenderTarget(shadowRT); renderer.setClearColor(0, 0); renderer.clear(); renderer.render(scene, shadowCam);
    }
    scene.overrideMaterial = null; cam.layers.enable(1); renderer.setRenderTarget(colorRT); renderer.setClearColor(skyU.uHor.value, 1); renderer.clear(); renderer.render(scene, cam);
    scene.overrideMaterial = gMat; cam.layers.disable(1); renderer.setRenderTarget(gRT); renderer.setClearColor(0x8080ff, 0); renderer.clear(); renderer.render(scene, cam);
    scene.overrideMaterial = null; renderer.setRenderTarget(null); renderer.setViewport(0, 0, st.w, st.h); renderer.setScissorTest(false); renderer.render(postScene, postCam);
  }
  function inset(cam, x, y, w, h, clipY) { // small unlit plan view drawn straight to the canvas; clipY lifts the roof off when you are indoors
    const s = U.uStyle.value, so = U.uShadowOn.value; U.uStyle.value = 0; U.uShadowOn.value = 0; U.uClipY.value = clipY === undefined ? 1e6 : clipY; const wf = worldMat.wireframe; worldMat.wireframe = false;
    renderer.setRenderTarget(null); renderer.setViewport(x, y, w, h); renderer.setScissor(x, y, w, h); renderer.setScissorTest(true); renderer.setClearColor(_c2.set(C.road).lerp(_c.set('#101624'), st.nightT), 1); renderer.clear();
    cam.layers.disable(1); renderer.render(scene, cam); renderer.setScissorTest(false); renderer.setViewport(0, 0, st.w, st.h); U.uStyle.value = s; U.uShadowOn.value = so; worldMat.wireframe = wf;
  }
  return { renderer, scene, canvas, st, STYLES, meshOf, signMat, glassMat, resize, render, inset };
})();
