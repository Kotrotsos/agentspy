'use strict';
/* Cameras, controls and the on-screen panel. */
(() => {
  const $ = id => document.getElementById(id), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), cv = R.canvas;
  buildWorld();
  R.meshOf(WORLD); R.meshOf(DYN.wires).layers.set(1);
  { const g = R.meshOf(DYN.glass, R.glassMat); g.layers.set(1); g.renderOrder = 5; }
  for (const b of Object.values(CHUNKS)) if (b.pos.length) R.meshOf(b);   // the wider town, in tiles
  { const A = ATLAS, cvs = document.createElement('canvas'); cvs.width = cvs.height = A.S; const tex = new T.CanvasTexture(cvs); tex.anisotropy = 4; const def = { cv: cvs, tex, redraw() { drawAtlas(cvs.getContext('2d')); tex.needsUpdate = true; } }; def.redraw(); signDefs.push(def);
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(A.pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(A.nor, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(A.uv, 2)); g.setAttribute('aId', new T.Float32BufferAttribute(A.id, 1));
    const m = new T.Mesh(g, R.signMat(def)); m.material.uniforms.uGlow.value = 0.55; m.frustumCulled = false; R.scene.add(m); }
  for (const d of DYN.doors) { // hinged leaves, plus anything hung on them
    const m = d.mesh = R.meshOf(d.b); m.position.set(d.x, d.y, d.z); m.rotation.y = d.a0; d.t = 0;
    for (const s of d.signs) { const g = new T.PlaneGeometry(s.w, s.h); g.setAttribute('aId', new T.Float32BufferAttribute([0.5, 0.5, 0.5, 0.5], 1)); const p = new T.Mesh(g, R.signMat(s.def)); p.material.uniforms.uGlow.value = 0.9; p.position.set(s.x + s.w / 2, s.y + s.h / 2, 0.035); m.add(p); }
  }
  const wheel = R.meshOf(DYN.wheelParts.wheel); wheel.position.set(WHEEL.x, WHEEL.y, WHEEL.z);
  const car0 = R.meshOf(DYN.wheelParts.car), cars = [car0]; for (let i = 1; i < 16; i++) { const m = new T.Mesh(car0.geometry, car0.material); R.scene.add(m); cars.push(m); }
  for (const s of SIGNS) { s.material = R.signMat(s.userData.def); s.material.uniforms.uGlow.value = s.userData.glow; R.scene.add(s); }
  const redrawSigns = () => signDefs.forEach(d => d.redraw());
  if (document.fonts && document.fonts.load) Promise.all(['400 40px Anton', '400 40px Pacifico', '600 40px "Barlow Condensed"', '700 40px "Barlow Condensed"'].map(f => document.fonts.load(f).catch(() => 0))).then(redrawSigns);

  // ---------- view state ----------
  const pcam = new T.PerspectiveCamera(60, 1, 0.15, 3600), ocam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 3600), mini = new T.OrthographicCamera(-36, 36, 36, -36, 1, 600);
  const V = {
    mode: 'orbit', labels: true, cut: 'off',
    walk: { x: 0.6, z: 4.2, yaw: 0, pitch: 0.2, y: 0 },
    orb: { t: new T.Vector3(-1, 5, -9), d: 50, az: 0.3, el: 0.7 },
    iso: { t: new T.Vector3(-1, 0, -7), d: 52, az: 0.5, el: 0.74 },
    map: { x: 123, z: 118, h: 830 }, title: { x: -1.6, y: 9.65, h: 20 }, tour: { t: 0 }
  };
  const tourPos = new T.CatmullRomCurve3([[-128, 34, 14], [-84, 16, 4], [-52, 5, 1.5], [-20, 2.4, 2.6], [1, 3, 5.6], [14, 4, 3], [22, 16, -5.5], [10, 40, 34], [-30, 46, -54]].map(p => new T.Vector3(...p)), true);
  const tourLook = new T.CatmullRomCurve3([[-20, 4, 0], [-30, 5, -2], [-10, 5, -6], [0, 5, -9], [0, 5.5, -9], [2, 4, 12], [0, 2, 0], [0, 3, -10], [-2, 2, -22]].map(p => new T.Vector3(...p)), true);
  const PLACES = [
    { n: "Bob's Burgers, front door", x: 0.6, z: 4.2, yaw: 0, t: [-1, 5, -9], d: 50 },
    { n: 'The alley behind the restaurant', x: -0.5, z: -27, yaw: Math.PI, t: [0, 3, -25], d: 38 },
    { n: "It's Your Funeral Home", x: -12, z: 3, yaw: 0, t: [-12, 5, -9], d: 46 },
    { n: 'Store Next Door', x: 10, z: 2, yaw: 0, t: [10, 6, -9], d: 44 },
    { n: "Jimmy Pesto's Pizzeria", x: 0, z: -3, yaw: Math.PI, t: [0, 4, 9], d: 46 },
    { n: 'Yours Truly and the bank', x: -18, z: -3, yaw: Math.PI, t: [-18, 4, 9], d: 50 },
    { n: 'Hotel corner, Front Street', x: -45, z: -4, yaw: Math.PI + 0.75, t: [-50, 8, 12], d: 70 },
    { n: 'Wonder Wharf gate', x: -61, z: 0, yaw: Math.PI / 2, t: [-74, 4, 0], d: 60 },
    { n: 'Wonder Wheel', x: -94, z: -12, yaw: Math.PI / 4, t: [WHEEL.x, 14, WHEEL.z], d: 80 }
  ];
  const focus = new T.Vector3(), look = new T.Vector3(), eul = new T.Euler(0, 0, 0, 'YXZ');
  function applyCamera() {
    const asp = R.st.w / R.st.h, m = V.mode; let cam = pcam, ext = 100;
    const ortho = (h, near, far) => { ocam.top = h / 2; ocam.bottom = -h / 2; ocam.right = h * asp / 2; ocam.left = -h * asp / 2; ocam.near = near; ocam.far = far; ocam.updateProjectionMatrix(); cam = ocam; };
    pcam.near = 0.15;
    if (m === 'walk') { const w = V.walk; pcam.fov = 66; pcam.position.set(w.x, w.y + 1.62, w.z); pcam.quaternion.setFromEuler(eul.set(w.pitch, w.yaw, 0)); focus.set(w.x, 0, w.z); ext = 95; }
    else if (m === 'orbit' || m === 'iso') {
      const o = m === 'orbit' ? V.orb : V.iso, dx = Math.sin(o.az) * Math.cos(o.el), dy = Math.sin(o.el), dz = Math.cos(o.az) * Math.cos(o.el);
      if (m === 'orbit') { pcam.fov = 45; pcam.near = clamp(o.d * 0.04, 0.15, 25); pcam.position.set(o.t.x + dx * o.d, o.t.y + dy * o.d, o.t.z + dz * o.d); pcam.up.set(0, 1, 0); pcam.lookAt(o.t); }
      else { ortho(o.d, 1, 4200); ocam.position.set(o.t.x + dx * 1900, o.t.y + dy * 1900, o.t.z + dz * 1900); ocam.up.set(0, 1, 0); ocam.lookAt(o.t); }
      focus.copy(o.t); ext = clamp(o.d * 1.15, 60, 900);
    }
    else if (m === 'map') { const p = V.map; ortho(p.h, 1, 900); ocam.position.set(p.x, 500, p.z); ocam.up.set(1, 0, 0); ocam.lookAt(p.x, 0, p.z); focus.set(p.x, 0, p.z); ext = clamp(Math.max(p.h, p.h * asp) * 0.55, 70, 950); } // laid out like the town map: sea at the bottom
    else if (m === 'title') { const p = V.title; ortho(p.h, 0.05, 500); ocam.position.set(p.x, p.y, 4.9); ocam.up.set(0, 1, 0); ocam.lookAt(p.x, p.y, -100); focus.set(p.x, 0, -8); ext = 70; }
    else { const u = (V.tour.t / 78) % 1; pcam.fov = 50; pcam.near = 0.6; tourPos.getPoint(u, pcam.position); tourLook.getPoint(u, look); pcam.up.set(0, 1, 0); pcam.lookAt(look); focus.copy(look); ext = 170; }
    if (cam === pcam) { pcam.aspect = asp; pcam.updateProjectionMatrix(); }
    cam.updateMatrixWorld(); return { cam, ext };
  }

  // ---------- movement ----------
  const keys = new Set(), WB = [wx(958) + 2, wx(14) - 3, wz(14) + 3, wz(1986) - 3]; let jx = 0, jy = 0;
  const hit = (x, z, y) => { const r = 0.3; if (y > -1 && isWater(x, z)) return true; for (const s of SOLIDS) { if (s.length > 4 && (y + 1.7 < s[4] || y + 0.45 > s[5])) continue; if (x > s[0] - r && x < s[2] + r && z > s[1] - r && z < s[3] + r) return true; } return false; };
  function axes() { const k = c => keys.has(c) ? 1 : 0; return { f: k('KeyW') + k('ArrowUp') - k('KeyS') - k('ArrowDown') - jy, s: k('KeyD') - k('KeyA') + jx, turn: k('ArrowLeft') + k('KeyQ') - k('ArrowRight') - k('KeyE'), run: keys.has('ShiftLeft') || keys.has('ShiftRight') }; }
  function move(dt) {
    const a = axes(), m = V.mode;
    if (m === 'walk') {
      const w = V.walk, indoors = !!roomAt(w.x, w.z, w.y), sp = indoors ? (a.run ? 5 : 2.7) : (a.run ? 11 : 4.6); w.yaw += a.turn * 1.9 * dt;
      const fx = -Math.sin(w.yaw), fz = -Math.cos(w.yaw), dx = (fx * a.f - fz * a.s) * sp * dt, dz = (fz * a.f + fx * a.s) * sp * dt, inside = hit(w.x, w.z, w.y);
      const nudge = Math.max(Math.abs(dx), Math.abs(dz)) * 0.7;
      if (inside || !hit(w.x + dx, w.z, w.y)) w.x += dx; else if (Math.abs(dx) > Math.abs(dz)) for (const s of [1, -1]) if (!hit(w.x + dx, w.z + s * 0.25, w.y) && !hit(w.x, w.z + s * nudge, w.y)) { w.z += s * nudge; break; }
      if (inside || !hit(w.x, w.z + dz, w.y)) w.z += dz; else if (Math.abs(dz) >= Math.abs(dx)) for (const s of [1, -1]) if (!hit(w.x + s * 0.25, w.z + dz, w.y) && !hit(w.x + s * nudge, w.z, w.y)) { w.x += s * nudge; break; }
      w.x = clamp(w.x, WB[0], WB[1]); w.z = clamp(w.z, WB[2], WB[3]); w.y += (groundAt(w.x, w.z, w.y) - w.y) * Math.min(1, dt * 14);
    } else if (m === 'orbit' || m === 'iso') { const o = m === 'orbit' ? V.orb : V.iso, sp = o.d * 0.6 * dt; o.az += a.turn * 1.2 * dt; o.t.x += (-Math.sin(o.az) * a.f + Math.cos(o.az) * a.s) * sp; o.t.z += (-Math.cos(o.az) * a.f - Math.sin(o.az) * a.s) * sp; }
    else if (m === 'map') { V.map.z += a.s * V.map.h * 0.6 * dt; V.map.x += a.f * V.map.h * 0.6 * dt; }
    else if (m === 'title') { V.title.x += a.s * V.title.h * 0.6 * dt; V.title.y = clamp(V.title.y + a.f * V.title.h * 0.6 * dt, 1, 40); }
  }
  function pan(dx, dy) {
    const m = V.mode, H = R.st.h;
    if (m === 'orbit' || m === 'iso') { const o = m === 'orbit' ? V.orb : V.iso, k = (m === 'orbit' ? o.d * 2 * Math.tan(pcam.fov * Math.PI / 360) : o.d) / H, kf = k / Math.max(Math.sin(o.el), 0.3); o.t.x += -Math.cos(o.az) * dx * k - Math.sin(o.az) * dy * kf; o.t.z += Math.sin(o.az) * dx * k - Math.cos(o.az) * dy * kf; }
    else if (m === 'map') { const k = V.map.h / H; V.map.z -= dx * k; V.map.x += dy * k; }
    else if (m === 'title') { const k = V.title.h / H; V.title.x -= dx * k; V.title.y = clamp(V.title.y + dy * k, 1, 40); }
  }
  function zoom(f) { const m = V.mode; if (m === 'orbit') V.orb.d = clamp(V.orb.d * f, 6, 1900); else if (m === 'iso') V.iso.d = clamp(V.iso.d * f, 12, 1700); else if (m === 'map') V.map.h = clamp(V.map.h * f, 20, 1800); else if (m === 'title') V.title.h = clamp(V.title.h * f, 6, 70); }

  // ---------- pointer, wheel, keyboard ----------
  const pts = new Map(); let moved = 0, pinch = 0, btn = 0, downT = 0, lastCam = pcam;
  const ray = new T.Raycaster(), ndc = new T.Vector2(), ndcOf = e => { const r = cv.getBoundingClientRect(); return ndc.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); };
  cv.addEventListener('pointerdown', e => { try { cv.setPointerCapture(e.pointerId); } catch (_) { } pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0; pinch = 0; btn = e.button; downT = performance.now(); if (V.mode === 'tour') leaveTour(); });
  cv.addEventListener('pointermove', e => {
    const p = pts.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (pts.size >= 2) { const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y); if (pinch) zoom(pinch / d); pinch = d; pan(dx / 2, dy / 2); return; }
    const m = V.mode, alt = btn === 2 || e.shiftKey;
    if (m === 'walk') { V.walk.yaw += dx * 0.0042; V.walk.pitch = clamp(V.walk.pitch + dy * 0.0042, -1.25, 1.35); }
    else if ((m === 'orbit' || m === 'iso') && !alt) { const o = m === 'orbit' ? V.orb : V.iso; o.az -= dx * 0.0052; o.el = clamp(o.el + dy * 0.0052, 0.05, 1.52); }
    else pan(dx, dy);
  });
  const up = e => { if (!pts.delete(e.pointerId)) return; pinch = 0; if (moved < 6 && performance.now() - downT < 400) { ray.setFromCamera(ndcOf(e), lastCam); if (ray.intersectObject(DYN.storeSign).length) nextTenant(); else { const h = ray.intersectObject(DYN.burgerSign)[0]; if (h && h.distance < 14) nextBurger(); } } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('contextmenu', e => e.preventDefault());
  cv.addEventListener('wheel', e => { e.preventDefault(); if (V.mode === 'tour') leaveTour(); zoom(Math.exp(e.deltaY * 0.0012)); }, { passive: false });
  cv.addEventListener('dblclick', e => { // drop to street level where you pointed
    if (V.mode === 'walk' || V.mode === 'title') return; ray.setFromCamera(ndcOf(e), lastCam); const o = ray.ray.origin, d = ray.ray.direction; if (d.y > -0.01) return;
    const lv = LEVEL[V.cut], k = (lv - o.y) / d.y; V.walk.x = o.x + d.x * k; V.walk.z = o.z + d.z * k; V.walk.y = lv; V.walk.pitch = 0.08; if (!roomAt(V.walk.x, V.walk.z, lv)) V.walk.y = 0.15; setView('walk', false, true);
  });
  addEventListener('keydown', e => {
    if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.metaKey || e.ctrlKey) return; keys.add(e.code);
    const vi = ['Digit1', 'Digit2', 'Digit3', 'Digit4', 'Digit5', 'Digit6'].indexOf(e.code);
    if (vi >= 0) setView(['walk', 'orbit', 'map', 'iso', 'title', 'tour'][vi]); else if (e.code === 'KeyN') setNight(!R.st.night); else if (e.code === 'KeyL') setLabels(!V.labels); else if (e.code === 'KeyT') nextTenant();
    if (/^Arrow|Space/.test(e.code) && e.target === cv) e.preventDefault();
  });
  addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => keys.clear());
  { // touch stick for walking
    const st = $('stick'), knob = st.firstElementChild; let id = null;
    const set = e => { const r = st.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } jx = x; jy = y; knob.style.transform = `translate(${x * 30}px,${y * 30}px)`; };
    st.addEventListener('pointerdown', e => { id = e.pointerId; st.setPointerCapture(id); set(e); e.preventDefault(); });
    st.addEventListener('pointermove', e => { if (e.pointerId === id) set(e); });
    const end = e => { if (e.pointerId === id) { id = null; jx = jy = 0; knob.style.transform = ''; } }; st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  }

  // ---------- panel ----------
  const coarse = matchMedia('(pointer: coarse)').matches;
  const HINTS = {
    walk: (coarse ? 'Use the stick to walk and drag the scene to look around.' : 'W A S D or arrow keys to walk, drag to look, Shift to run.') + ' Doors open as you reach them: go in through the glass door, or take the brown door up to the apartment.',
    orbit: 'Drag to orbit. Right-drag or two fingers to pan, scroll or pinch to zoom. Double-click the ground to walk from there.',
    iso: 'Drag to turn the diorama. Right-drag or two fingers to pan, scroll or pinch to zoom. Pick a floor under Inside Bob\'s to lift the roof off.',
    map: 'Laid out like the fan town map: the sea at the bottom, Bob\'s on the left side of Ocean Avenue. Drag to pan, scroll or pinch to zoom in for names, double-click to walk from there.',
    title: 'The straight-on framing from the opening titles. Drag to pan, scroll to zoom.',
    tour: 'A looping fly-through from the wharf to the restaurant. Drag the scene to take over.'
  };
  const TOWNH = () => Math.max(790, 1470 / (R.st.w / R.st.h));
  const LEVEL = { off: 0.15, rest: BOB.F1, apt: BOB.F2, base: BOB.FB }, CUT = { off: 1e6, rest: 4.15, apt: 9.2, base: -0.3 };
  const SPOT = { off: [0.6, 4.2, 0], rest: [-2.95, -9.4, 0], apt: [3.2, -17.05, Math.PI / 2], base: [-0.5, -12.4, -Math.PI / 2] };
  const toSpot = c => Object.assign(V.walk, { x: SPOT[c][0], z: SPOT[c][1], yaw: SPOT[c][2], y: LEVEL[c], pitch: c === 'off' ? 0.2 : 0.04 });
  function setCut(c) { // step inside: walking puts you on that floor, the other views lift the roof off
    V.cut = c; document.querySelectorAll('#cuts button').forEach(b => b.setAttribute('aria-pressed', b.dataset.cut === c)); toSpot(c);
    const tall = R.st.w < R.st.h ? 1.7 : 1, lv = LEVEL[c];
    if (c === 'off') { V.orb.t.set(-1, 5, -9); V.orb.d = 50 * tall; V.orb.el = 0.7; V.orb.az = 0.3; V.iso.t.set(-1, 0, -7); V.iso.d = 52 * tall; V.map.x = 123; V.map.z = 118; V.map.h = TOWNH(); return; }
    if (V.mode === 'title' || V.mode === 'tour') setView('iso');
    const cz = c === 'base' ? -12.5 : -16; V.orb.t.set(0, lv + 1, cz); V.orb.d = 27 * tall; V.orb.el = 1.0; V.orb.az = 0.4; V.iso.t.set(0, lv, cz); V.iso.d = 21 * tall; V.iso.az = 0.5; V.iso.el = 0.85; V.map.x = 0; V.map.z = cz; V.map.h = Math.max(11, 20 / (R.st.w / R.st.h));
  }
  function setView(m, keepHash, keepPos) {
    if (m === 'walk' && !keepPos && V.cut !== 'off' && !roomAt(V.walk.x, V.walk.z, V.walk.y)) toSpot(V.cut);
    V.mode = m; document.querySelectorAll('#views button').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === m));
    $('hint').textContent = HINTS[m]; $('mini').hidden = m !== 'walk'; $('stick').hidden = !(m === 'walk' && coarse); if (m !== 'walk') $('near').hidden = true;
    if (!keepHash) try { history.replaceState(null, '', '#' + m); } catch (_) { }
  }
  function leaveTour() { const o = V.orb, d = pcam.position.clone().sub(look); o.t.copy(look); o.d = clamp(d.length(), 8, 300); o.el = clamp(Math.asin(d.y / d.length()), 0.05, 1.5); o.az = Math.atan2(d.x, d.z); setView('orbit'); }
  function setStyle(s) { R.st.style = s; document.querySelectorAll('#styles button').forEach(b => b.setAttribute('aria-pressed', b.dataset.style === s)); }
  function setNight(n) { R.st.night = n; $('night').setAttribute('aria-pressed', n); }
  function setLabels(n) { V.labels = n; $('lab').setAttribute('aria-pressed', n); $('labels').hidden = !n; }
  function nextTenant() { DYN.storeIdx = (DYN.storeIdx + 1) % STORE_NAMES.length; DYN.storeTex.redraw(); showTenant(); }
  function nextBurger() { DYN.burgerIdx = (DYN.burgerIdx + 1) % BURGERS.length; DYN.burgerTex.redraw(); showTenant(); }
  function showTenant() { const [a, b] = STORE_NAMES[DYN.storeIdx]; $('tenant').textContent = 'Next door: ' + (a ? a + (b ? ', ' + b : '') : 'vacant, for lease') + '. On the board: ' + BURGERS[DYN.burgerIdx] + '.'; }
  $('views').addEventListener('click', e => { const v = e.target.dataset.view; if (v) { if (v === 'tour') V.tour.t = 0; setView(v); } });
  $('styles').addEventListener('click', e => { if (e.target.dataset.style) setStyle(e.target.dataset.style); });
  $('night').addEventListener('click', () => setNight(!R.st.night)); $('lab').addEventListener('click', () => setLabels(!V.labels));
  $('line').addEventListener('input', e => { R.st.line = +e.target.value; }); $('tenantBtn').addEventListener('click', nextTenant); $('burgerBtn').addEventListener('click', nextBurger);
  $('cuts').addEventListener('click', e => { if (e.target.dataset.cut) setCut(e.target.dataset.cut); });
  $('menuBtn').addEventListener('click', () => { const o = $('panel').classList.toggle('open'); $('menuBtn').setAttribute('aria-expanded', o); });
  { const g1 = document.createElement('optgroup'); g1.label = 'Around the restaurant'; PLACES.forEach((p, i) => { const o = document.createElement('option'); o.value = i; o.textContent = p.n; g1.appendChild(o); }); $('place').appendChild(g1);
    const g2 = document.createElement('optgroup'); g2.label = 'All 217 places on the town map'; const g3 = document.createElement('optgroup'); g3.label = 'Wonder Wharf rides and stalls'; Object.values(TOWN_PLACES).sort((a, b) => a.name.localeCompare(b.name)).forEach(p => { const o = document.createElement('option'); o.value = 't' + p.n; o.textContent = p.n < 300 ? p.name + ' (' + p.n + ')' : p.name; (p.n < 300 ? g2 : g3).appendChild(o); }); $('place').appendChild(g3); $('place').appendChild(g2); }
  $('place').addEventListener('change', e => { if (V.cut !== 'off') setCut('off');
    if (e.target.value[0] === 't') { const q = TOWN_PLACES[+e.target.value.slice(1)], big = q.top > 14 || MAJOR.has(q.n); Object.assign(V.walk, { x: q.fx, z: q.fz, yaw: q.yaw, pitch: 0.16, y: 0.15 }); V.orb.t.set(q.x, Math.min(q.top, 20) / 2, q.z); V.orb.d = big ? 150 : 70; V.orb.el = 0.6; V.iso.t.set(q.x, 0, q.z); V.iso.d = big ? 150 : 80; V.map.x = q.x; V.map.z = q.z; V.map.h = big ? 320 : 170; if (V.mode === 'title' || V.mode === 'tour') setView('orbit'); e.target.blur(); cv.focus(); return; }
    const p = PLACES[+e.target.value]; Object.assign(V.walk, { x: p.x, z: p.z, yaw: p.yaw, pitch: 0.12, y: 0.15 }); V.orb.t.set(...p.t); V.orb.d = p.d; V.iso.t.set(p.t[0], 0, p.t[2]); V.map.x = p.t[0]; V.map.z = p.t[2]; if (V.mode === 'title' || V.mode === 'tour') setView('orbit'); e.target.blur(); cv.focus(); });

  // ---------- labels ----------
  { const seen = {}; for (const r of ROOMS) if (r.y !== null && !seen[r.name + r.y]) { seen[r.name + r.y] = 1; LABELS.push({ name: r.name, x: (r.x0 + r.x1) / 2, y: r.y + 0.3, z: (r.z0 + r.z1) / 2, room: r.y }); } }
  const lv = new T.Vector3(), tags = LABELS.map(l => { const s = document.createElement('span'); s.textContent = l.name; s.className = l.room !== undefined ? 'room' : l.y < 1 ? 'street' : l.major ? 'major' : ''; $('labels').appendChild(s); return s; });
  const blocked = (ax, az, bx, bz) => { for (const s of SOLIDS) { let t0 = 0, t1 = 1; const dx = bx - ax, dz = bz - az, lo = [s[0] + 0.4, s[1] + 0.4], hi = [s[2] - 0.4, s[3] - 0.4]; if (lo[0] > hi[0] || lo[1] > hi[1]) continue; let ok = true;
    for (const [p, d, a, b] of [[ax, dx, lo[0], hi[0]], [az, dz, lo[1], hi[1]]]) { if (Math.abs(d) < 1e-9) { if (p < a || p > b) { ok = false; break; } } else { let u = (a - p) / d, v = (b - p) / d; if (u > v) [u, v] = [v, u]; t0 = Math.max(t0, u); t1 = Math.min(t1, v); if (t0 > t1) { ok = false; break; } } } if (ok) return true; } return false; };
  let tw = []; const measure = () => { tw = tags.map(s => s.offsetWidth || 120); }, order = LABELS.map((_, i) => i).sort((a, b) => (LABELS[b].major ? 1 : 0) - (LABELS[a].major ? 1 : 0));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  function drawLabels(cam) {
    const m = V.mode, W = R.st.w, H = R.st.h, far = m === 'orbit' ? V.orb.d : m === 'iso' ? V.iso.d : m === 'map' ? V.map.h : 0, placed = []; if (!tw.length) measure();
    const cutOn = V.cut !== 'off' && (m === 'orbit' || m === 'iso' || m === 'map'), indoors = m === 'walk' && roomAt(V.walk.x, V.walk.z, V.walk.y);
    order.forEach(i => {
      const l = LABELS[i], s = tags[i], street = l.room === undefined && l.y < 1;
      if (l.room !== undefined ? !(cutOn && Math.abs(l.room - LEVEL[V.cut]) < 0.1) : (cutOn || indoors)) { s.style.display = 'none'; return; } lv.set(l.x, m === 'map' && l.room === undefined ? 0 : l.y, l.z); const dist = lv.distanceTo(cam.position); lv.project(cam);
      let show = lv.z > -1 && lv.z < 1 && Math.abs(lv.x) < 1.1 && Math.abs(lv.y) < 1.1;
      if (m === 'walk' || m === 'tour') show = show && !street && dist < (l.major ? 120 : 55) && !(m === 'walk' && blocked(V.walk.x, V.walk.z, l.x, l.z)); else if (m === 'title') show = show && !street && l.z < 0; else show = show && (l.room !== undefined || (street ? far < 330 : l.major ? far < 2600 : far < 300));
      if (show) { const sx = (lv.x + 1) / 2 * W, sy = (1 - lv.y) / 2 * H, r = [sx - tw[i] / 2 - 3, sy - 24, sx + tw[i] / 2 + 3, sy + 2]; if (placed.some(p => r[0] < p[2] && r[2] > p[0] && r[1] < p[3] && r[3] > p[1])) show = false; else placed.push(r); }
      s.style.display = show ? '' : 'none'; if (show) s.style.transform = `translate(${((lv.x + 1) / 2 * W).toFixed(1)}px,${((1 - lv.y) / 2 * H).toFixed(1)}px) translate(-50%,-100%)`;
    });
  }
  function nearTag() { const rm = roomAt(V.walk.x, V.walk.z, V.walk.y); if (rm) { $('near').hidden = false; $('near').textContent = rm.name; return; } const w = V.walk, fx = -Math.sin(w.yaw), fz = -Math.cos(w.yaw); let best = null, bd = 34; for (const l of LABELS) if (l.y > 1 && l.room === undefined) { const dx = l.x - w.x, dz = l.z - w.z, d = Math.hypot(dx, dz), sc = d * (1.6 - (dx * fx + dz * fz) / (d || 1)); if (d < 60 && sc < bd) { bd = sc; best = l; } } $('near').hidden = !best; if (best) $('near').textContent = best.name; }

  // ---------- loop ----------
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches; let last = performance.now(), spin = 0, slow = 0, n = 0;
  function frame(now) {
    requestAnimationFrame(frame); if (document.hidden) { last = now; return; }
    const dt = Math.min(0.1, (now - last) / 1000); last = now; n++;
    move(dt); if (V.mode === 'tour') V.tour.t += dt; if (!reduce) spin += dt * 0.11;
    wheel.rotation.x = spin; cars.forEach((c, i) => { const a = i * Math.PI / 8 + spin; c.position.set(WHEEL.x, WHEEL.y + Math.cos(a) * WHEEL.R, WHEEL.z + Math.sin(a) * WHEEL.R); });
    for (const d of DYN.doors) { const w = V.walk, near = V.mode === 'walk' && Math.abs(w.y - d.y) < 1.3 && Math.hypot(w.x - d.x - Math.cos(d.a0) * d.w / 2, w.z - d.z + Math.sin(d.a0) * d.w / 2) < 1.75; d.t += ((near ? 1 : 0) - d.t) * Math.min(1, dt * 7); d.mesh.rotation.y = d.a0 + (d.a1 - d.a0) * d.t; }
    R.st.clipY = V.mode === 'orbit' || V.mode === 'iso' || V.mode === 'map' ? CUT[V.cut] : 1e6;
    const c = applyCamera(); lastCam = c.cam; R.render(c.cam, focus, c.ext, dt);
    if (V.mode === 'walk') {
      const w = V.walk, r = $('mini').getBoundingClientRect(), cr = cv.getBoundingClientRect(), rm = roomAt(w.x, w.z, w.y), e = rm ? 8 : 36;
      if (mini.right !== e) { mini.left = -e; mini.right = e; mini.top = e; mini.bottom = -e; mini.updateProjectionMatrix(); } mini.position.set(w.x, 300, w.z); mini.up.set(0, 0, -1); mini.lookAt(w.x, 0, w.z); mini.updateMatrixWorld();
      R.inset(mini, r.left - cr.left + 2, cr.bottom - r.bottom + 2, r.width - 4, r.height - 4, rm ? w.y + 2.3 : undefined); $('mini').firstElementChild.style.transform = `rotate(${-w.yaw}rad)`; if (n % 4 === 0) nearTag();
    }
    if (V.labels) drawLabels(c.cam);
    if (n === 2) $('loading').hidden = true;
    slow = dt > 0.045 ? slow + 1 : Math.max(0, slow - 1); if (slow > 90 && !R.st.lowQ) { R.st.lowQ = true; R.resize(); } // drop supersampling on slow GPUs
  }
  addEventListener('resize', R.resize); R.resize();
  if (R.st.w < R.st.h) { V.orb.d = 76; V.iso.d = 84; V.title.h = 30; V.title.y = 14.65; } V.map.h = TOWNH(); // portrait screens start further back; the top-down view opens on the whole town
  const h0 = location.hash.slice(1); setView(HINTS[h0] ? h0 : 'orbit', true); setStyle('cartoon'); showTenant(); document.querySelector('#cuts button').setAttribute('aria-pressed', true);
  window.OA = { sim(codes, dt, steps) { codes.forEach(c => keys.add(c)); for (let i = 0; i < steps; i++) move(dt); codes.forEach(c => keys.delete(c)); return [V.walk.x, V.walk.z, V.walk.y].map(v => +v.toFixed(2)); }, V, R, setView, setStyle, setNight, setLabels, nextTenant, nextBurger, setCut };
  requestAnimationFrame(frame);
})();
