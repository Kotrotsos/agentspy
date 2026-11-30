'use strict';
/* The wiring and plumbing the show draws on and in Bob's building. Sources: the film's storefront frame (service conduit down
   the left edge, the gas meters and riser beside the brown door, the electric meters in the slot by the funeral home), the
   series' street painting (the lightbox burger sign that hangs out over the pavement, seen edge-on from the front), the
   art-book dining-room backgrounds (speaker and TV conduits, the outlet run behind the counter), the pilot (light-switch
   conduit by the front door, the shoes on the wire, the basement's water heater, flex conduit, valves and gauge), the alley
   still (gooseneck vent, the meter and conduit next door, the service drop to the gable) and the old-bathroom still
   (flush valve and grab bar). */
const _pA = new T.Vector3(), _pB = new T.Vector3(), _pD = new T.Vector3(), _pY = new T.Vector3(0, 1, 0), _pQ = new T.Quaternion(), _pM = new T.Matrix4(), _pP = new T.Vector3(), _pS = new T.Vector3();
function tube(a, b, r, color, o) { // round pipe between two points
  _pA.set(a[0], a[1], a[2]); _pB.set(b[0], b[1], b[2]); _pD.subVectors(_pB, _pA); const L = _pD.length(); if (L < 1e-4) return;
  _pQ.setFromUnitVectors(_pY, _pD.divideScalar(L)); _pP.addVectors(_pA, _pB).multiplyScalar(0.5);
  return addGeo(G.cyl((o && o.seg) || 6), _pM.compose(_pP, _pQ, _pS.set(r * 2, L, r * 2)), color, o);
}
function pipe(pts, r, color, o) { // a run of pipe through the points, with a ball at each bend; o.clip adds a collar every so many metres
  o = Object.assign({}, o); if (o.id === undefined) o.id = newId();
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i], b = pts[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (L < 1e-4) continue; tube(a, b, r, color, o);
    if (i) addGeo(G.sphLo, M(a[0], a[1], a[2], r * 2.4, r * 2.4, r * 2.4), color, o);
    if (o.clip && L > o.clip * 0.6) { const n = Math.max(1, Math.round(L / o.clip)), e = 0.03 / L, at = s => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s, a[2] + (b[2] - a[2]) * s]; for (let k = 0; k < n; k++) tube(at((k + 0.5) / n - e), at((k + 0.5) / n + e), r * 1.6, o.clipColor || color, o); }
  }
  return o.id;
}
const fpipe = (f, pts, r, color, o) => pipe(pts.map(p => f.pt(p[0], p[1], p[2] === undefined ? r + 0.012 : p[2])), r, color, o);   // the same, in a wall's own u, v, depth

function burgerSignTex(S) {
  return mkTex(S, S, (x, W, H) => {
    const rrc = (px, py, w, h, r, fill) => { x.beginPath(); x.moveTo(px + r, py); x.arcTo(px + w, py, px + w, py + h, r); x.arcTo(px + w, py + h, px, py + h, r); x.arcTo(px, py + h, px, py, r); x.arcTo(px, py, px + w, py, r); x.closePath(); x.fillStyle = fill; x.fill(); x.stroke(); };
    x.fillStyle = '#F6F0B4'; x.fillRect(0, 0, W, H); x.strokeStyle = '#3A3F46'; x.lineWidth = H * 0.07; x.strokeRect(H * 0.035, H * 0.035, W - H * 0.07, H - H * 0.07);
    const cx = W / 2; x.strokeStyle = '#2B2320'; x.lineWidth = H * 0.014; x.lineJoin = 'round';
    rrc(cx - W * 0.31, H * 0.66, W * 0.62, H * 0.12, H * 0.05, '#DE9443');                    // heel of the bun
    rrc(cx - W * 0.34, H * 0.555, W * 0.68, H * 0.115, H * 0.055, '#6B3A22');                 // patty
    x.beginPath(); x.moveTo(cx - W * 0.35, H * 0.515); x.lineTo(cx + W * 0.35, H * 0.515); x.lineTo(cx + W * 0.3, H * 0.575); x.lineTo(cx + W * 0.2, H * 0.63); x.lineTo(cx + W * 0.1, H * 0.575); x.lineTo(cx - W * 0.35, H * 0.575); x.closePath(); x.fillStyle = '#F6C83A'; x.fill(); x.stroke();   // cheese with a corner drooping
    x.beginPath(); x.moveTo(cx - W * 0.37, H * 0.5); for (let i = 0; i < 6; i++) { const a = cx - W * 0.37 + W * 0.74 * i / 6, b = a + W * 0.74 / 6; x.quadraticCurveTo((a + b) / 2, H * 0.575, b, H * 0.515); } x.lineTo(cx + W * 0.37, H * 0.47); x.lineTo(cx - W * 0.37, H * 0.47); x.closePath(); x.fillStyle = '#5DB246'; x.fill(); x.stroke();   // lettuce frill
    x.beginPath(); x.ellipse(cx, H * 0.475, W * 0.33, H * 0.245, 0, Math.PI, Math.PI * 2); x.closePath(); x.fillStyle = '#E3A04C'; x.fill(); x.stroke();        // crown of the bun
    x.fillStyle = '#F8E6B0'; for (const [sx, sy] of [[-0.16, 0.34], [0.02, 0.29], [0.17, 0.36], [-0.05, 0.4], [0.09, 0.42], [-0.22, 0.42]]) { x.beginPath(); x.ellipse(cx + W * sx, H * sy, W * 0.022, H * 0.012, -0.5, 0, 7); x.fill(); }
  });
}

function buildBobsServices() {
  const keep = cur; cur = WORLD; INT = 0;
  const { F1, C1, F2, C2, FB } = BOB, GY = '#A4ABB2', GYd = '#7E868E', BK = '#34312E', DKP = '#4F463E', CU = '#B9703A', CH = '#C9D0D6', BOXC = '#8E959B';
  const f = Facade(-4, -FZ, 's');

  // ================= street front =================
  // the lightbox burger sign: a square box hung out over the pavement between the bay and the right-hand windows
  { const u0 = 3.95, th = 0.34, v0 = 5.6, S = 2.3, d0 = 0.42, id = f.box(u0, v0, th, S, d0, d0 + S, '#8E949B', { night: '#5F646B' }), g = { id, glow: 0.85 };
    Facade(-4 + u0 + th + 0.006, -FZ + d0 + S - 0.07, 'e').sign(0, v0 + 0.07, S - 0.14, S - 0.14, 0, burgerSignTex(S - 0.14), g);
    Facade(-4 + u0 - 0.006, -FZ + d0 + 0.07, 'w').sign(0, v0 + 0.07, S - 0.14, S - 0.14, 0, burgerSignTex(S - 0.14), g);
    const a = newId(); for (const v of [v0 + 0.2, v0 + S - 0.3]) { f.box(u0 + 0.11, v, 0.12, 0.1, 0, d0, GYd, { id: a }); f.box(u0 - 0.02, v - 0.1, 0.38, 0.3, 0, 0.035, GYd, { id: a }); }
    f.box(u0 - 0.24, v0 + S - 0.32, 0.2, 0.16, 0, 0.12, BK); fpipe(f, [[u0 - 0.14, v0 + S - 0.16, 0.06], [u0 - 0.14, v0 + S + 0.1, 0.06], [u0 + 0.17, v0 + S + 0.1, 0.06], [u0 + 0.17, v0 + S + 0.1, d0 + 0.2], [u0 + 0.17, v0 + S, d0 + 0.2]], 0.02, BK); }
  // service conduit down the left edge: weatherhead under the cornice, clipped to the siding, turning in above the door
  { const id = newId(); fpipe(f, [[0.16, 9.88, 0.07], [0.16, 3.8, 0.07], [0.22, 3.6, 0.07], [0.42, 3.52, 0.07], [0.5, 3.52, 0]], 0.045, GY, { id, clip: 1.5 });
    f.box(0.06, 9.85, 0.2, 0.3, 0, 0.17, GY, { id }); for (let k = 0; k < 3; k++) f.cyl(0.1 + k * 0.06, 10.15, 0.11, 0.022, 0.07, '#E9E6DA', { seg: 6 }); f.box(0.08, 8.3, 0.16, 0.22, 0, 0.13, GYd); }
  // weatherproof outlet on the pier between the picture window and the brown door
  { const id = f.box(6.085, 0.3, 0.14, 0.3, 0, 0.07, GY); f.cyl(6.155, 0.3, 0.07, 0.07, 0, GY, { id, seg: 8 }); f.box(6.14, 0.15, 0.03, 0.15, 0, 0.04, GYd, { id }); f.box(6.105, 0.36, 0.1, 0.18, 0.07, 0.085, '#C3C8CD', { id }); }
  // the slot by the funeral home: two electric meters with their cans, conduits looping up the side wall behind the gate
  { const fm = Facade(-5, -FZ, 'e'), id = newId(), o = { id };
    for (const u of [0.62, 1.06]) { fm.box(u - 0.15, 2.2, 0.3, 0.42, 0, 0.14, '#5E6164', o); fm.disc(u, 2.44, 0.14, 0.11, 0.05, '#BFC9CE'); fm.disc(u, 2.44, 0.19, 0.035, 0.012, '#2B2B30'); }
    for (const u of [0.56, 0.84, 1.12]) { fm.cyl(u, 1.7, 0.09, 0.075, 0.36, '#4C4E50', { seg: 8, id }); fpipe(fm, [[u, 2.06, 0.09], [u, 2.2, 0.09]], 0.02, BK, o); fpipe(fm, [[u, 1.7, 0.09], [u, 0.2, 0.09]], 0.02, BK, o); }
    fpipe(fm, [[0.62, 2.62], [0.62, 5.5], [0.72, 5.72], [0.96, 5.72], [1.06, 5.5], [1.06, 2.62]], 0.035, BK, { id, clip: 1.4 });
    fpipe(fm, [[1.34, 0.15], [1.34, 3.4], [1.28, 3.6], [1.28, 8.6], [1.28, 8.75, 0]], 0.035, BK, { clip: 1.7 }); fm.box(1.24, 3.35, 0.2, 0.26, 0, 0.11, '#5E6164'); }
  // beside the brown door: the gas feed across the slot to a regulator and meter, and the dark riser on the neighbour's pier
  { const fg = Facade(4, -FZ - 0.26, 's'), fs = Facade(4.8, -FZ, 's'), id = newId(), o = { id };
    fpipe(fg, [[0, 2.05, 0.05], [0.5, 2.05, 0.05], [0.5, 1.12, 0.07]], 0.03, GY, { id, clip: 0.8 }); f.box(7.94, 2.0, 0.06, 0.1, -0.3, -0.12, GYd, o);
    fpipe(fg, [[0.26, 0.86, 0.07], [0.26, 1.12, 0.07], [0.66, 1.12, 0.07], [0.66, 0.84, 0.07]], 0.03, GY, o);
    fg.disc(0.26, 0.72, 0.03, 0.14, 0.09, '#8A9096', o); fg.disc(0.26, 0.72, 0.12, 0.05, 0.02, '#6F757B', o); fpipe(fg, [[0.26, 0.58, 0.07], [0.26, 0.16, 0.07]], 0.025, GYd, o);
    const mb = fg.box(0.53, 0.44, 0.26, 0.4, 0.02, 0.17, '#B5C2AC'); fg.box(0.58, 0.62, 0.16, 0.12, 0.17, 0.18, '#E8ECE4', { id: mb }); fpipe(fg, [[0.66, 0.44, 0.07], [0.66, 0.16, 0.07]], 0.025, GYd, o);
    pipe([fs.pt(0.24, 9.05, 0.07), fs.pt(0.24, 4.93, 0.07)], 0.045, DKP, { clip: 1.4 });
    pipe([fs.pt(0.24, 4.57, 0.07), fs.pt(0.24, 2.5, 0.07), fs.pt(0.16, 2.3, 0.07), fs.pt(0.16, 0.98, 0.07), fs.pt(0.08, 0.84, 0.07), [4.79, 0.8, -FZ - 0.12]], 0.045, DKP, { clip: 1.1 }); }
  // a pair of sneakers thrown over the nearest line, as in the pilot
  { const x = 1.2, z = -RW - 1.75, y = 8.9, id = newId(); for (const [dx, drop, ry] of [[-0.09, 0.42, 0.5], [0.1, 0.56, -0.3]]) { tube([x, y, z], [x + dx, y - drop, z], 0.008, '#E9E6DA', { id, seg: 4 }); box(x + dx, y - drop - 0.11, z, 0.3, 0.05, 0.11, '#F4F1EA', { ry, id }); box(x + dx - 0.02, y - drop - 0.06, z, 0.24, 0.1, 0.1, '#C8362F', { ry, id }); } }

  // ================= back of the building and the alley =================
  const b = Facade(4, -FZ - BD, 'n');
  // gooseneck vent rising behind the dumpster, the conduit feeding the dome light, the service mast under the gable
  fpipe(b, [[4.45, 0.05, 0.1], [4.45, 2.28, 0.1], [4.4, 2.5, 0.14], [4.24, 2.62, 0.2], [4.07, 2.54, 0.26], [4.02, 2.34, 0.28]], 0.065, GY, { clip: 1.0 });
  fpipe(b, [[3.15, 1.65], [3.15, 3.35], [3.74, 3.35]], 0.022, GYd, { clip: 0.9 });
  { const id = b.box(7.5, 8.85, 0.2, 0.3, 0, 0.16, GY); fpipe(b, [[7.6, 8.85, 0.07], [7.6, 6.9, 0.07], [7.6, 6.75, 0]], 0.04, GY, { id, clip: 1.0 }); for (let k = 0; k < 3; k++) b.cyl(7.54 + k * 0.06, 9.15, 0.1, 0.022, 0.07, '#E9E6DA', { seg: 6 }); }
  // the neighbour's meter and conduit at the corner, as in the alley still
  { const fr = Facade(15.8, -FZ - BD, 'n'), id = newId();
    fpipe(fr, [[10.55, 11.2], [10.55, 5.5], [10.3, 5.1], [10.3, 2.0]], 0.04, DKP, { id, clip: 1.6 });
    fr.box(10.12, 1.5, 0.36, 0.5, 0, 0.14, '#9AA0A6'); fr.disc(10.3, 1.8, 0.14, 0.1, 0.04, '#D5DCE0'); fpipe(fr, [[10.3, 1.5], [10.3, 0.95], [10.62, 0.95], [10.62, 0.1]], 0.03, DKP, { id }); fr.box(10.52, 0.95, 0.2, 0.26, 0, 0.1, '#9AA0A6'); }
  // poles and lines along the far side of the alley, with the drop to Bob's gable
  { const ra = [-40, -6, 32].map(x => pole(x, -FZ - BD - 3.3)); for (let i = 0; i < 2; i++) for (let k = 0; k < 3; k++) wire(ra[i][k], ra[i + 1][k], 0.9);
    const m = b.pt(7.6, 9.2, 0.12); for (const k of [1, 2]) wire(ra[1][k], [m[0] + (k - 1.5) * 0.1, m[1], m[2]], 0.45); }

  INT = 1;
  // ================= dining room =================
  { const KW = 1.15, ZK = -10.7, ZB = -20.7, o = { clip: 0.75 };
    const fe = Facade(KW - 0.05, ZB, 'w'), fn = Facade(-3.8, ZB + 0.05, 's'), fw = Facade(-3.8, -8.7, 'e');
    // speaker feed: up the wall beside the Burger of the Day board, round the corner, along under the blue band to the speaker
    { const id = fe.box(9.6, 1.2, 0.16, 0.22, 0, 0.06, BOXC), X = KW - 0.05 - 0.035, y = 3.52;
      pipe([[X, 1.42, ZK - 0.3], [X, y, ZK - 0.3], [X, y, ZK + 0.085], [2.15 - 0.035, y, ZK + 0.085], [2.15 - 0.035, y, -9.1]], 0.022, GY, { id, clip: 0.75 });
      // outlet run above the back counter, from the board back to the pass-through, with the coffee warmer's cord
      fpipe(fe, [[9.6, 1.3], [7.08, 1.3]], 0.02, GY, { id, clip: 0.9 }); const ob = fe.box(6.94, 1.2, 0.14, 0.2, 0, 0.055, BOXC); fe.box(6.975, 1.25, 0.07, 0.1, 0.055, 0.062, '#E9E6DA', { id: ob });
      fpipe(fe, [[7.01, 1.27, 0.07], [7.02, 1.17, 0.13], [7.12, 1.12, 0.22]], 0.009, BK, { seg: 4 }); fpipe(fe, [[6.94, 1.3], [6.8, 1.3], [6.8, 1.15]], 0.016, GY); }
    // television in the back corner: bracket, conduit clipped down the wall to an outlet, then on to the skirting
    { const id = fn.box(4.6, 3.06, 0.3, 0.14, 0, 0.2, BK); fpipe(fn, [[4.82, 3.06, 0.05], [4.82, 1.46, 0.05]], 0.02, GY, { clip: 0.55 }); fn.box(4.75, 1.26, 0.14, 0.2, 0.035, 0.09, BOXC); fpipe(fn, [[4.82, 1.26, 0.05], [4.82, F1 + 0.14, 0.05]], 0.012, GY); }
    // by the front door: conduit from the ceiling to the light switch, then along above the dado rail to an outlet by the first booth
    { const id = newId(); fpipe(fw, [[0.42, C1 - 0.34], [0.42, 1.62]], 0.022, GY, { id, clip: 0.8 }); fw.box(0.35, 1.42, 0.14, 0.2, 0, 0.06, BOXC, { id }); fw.box(0.405, 1.49, 0.03, 0.06, 0.06, 0.075, '#E9E6DA', { id });
      fpipe(fw, [[0.42, 1.42], [0.42, 1.31], [3.0, 1.31]], 0.022, GY, { id, clip: 0.85 }); fw.box(3.0, 1.22, 0.14, 0.18, 0, 0.055, BOXC, { id }); } }

  // ================= kitchen and restroom =================
  { const fgk = Facade(1.2, -15.8, 'e', F1), fx = Facade(3.8, -18.7, 'w', F1), fy = Facade(3.8, -14.6, 'w', F1);
    const d = fgk.box(0.75, 2.42, 0.8, C1 - F1 - 2.42, 0.14, 0.62, IC.STEEL); fgk.box(0.72, 3.3, 0.86, 0.06, 0.11, 0.65, '#9AA2A9', { id: d });     // exhaust riser from the hood into the ceiling
    fpipe(fy, [[0.3, 1.59], [0.3, C1 - F1]], 0.02, GY, { clip: 0.9 });
    // pre-rinse sprayer at the dish sink: wall bracket, spring, hose and nozzle, and the two supply stops
    { const id = newId(); fx.box(0.63, 1.62, 0.04, 0.04, 0, 0.12, '#70777E', { id }); fx.cyl(0.65, 1.28, 0.12, 0.04, 0.5, '#9AA2A9', { seg: 8, id });
      fpipe(fx, [[0.65, 1.5, 0.49], [0.7, 1.3, 0.47], [0.78, 1.22, 0.42], [0.86, 1.3, 0.38]], 0.014, '#3C3F45', { id, seg: 5 }); fx.cyl(0.86, 1.3, 0.38, 0.03, 0.12, '#70777E', { seg: 6, id });
      for (const [u, c] of [[0.5, '#C8362F'], [0.8, '#2F5FAE']]) { fpipe(fx, [[u, 1.02, 0.03], [u, 1.02, 0.1], [0.65, 0.95, 0.12]], 0.012, CH, { id, seg: 5 }); fx.disc(u, 1.02, 0.1, 0.035, 0.015, c); } }
    // customer restroom, from the old-bathroom still: flush valve instead of a cistern, grab bar on the side wall
    { const x = -3.0, id = newId(); pipe([[x, F1 + 0.42, -23.0], [x, F1 + 1.0, -23.0], [x, F1 + 1.0, -23.3]], 0.028, CH, { id }); tube([x - 0.06, F1 + 1.0, -23.0], [x + 0.08, F1 + 1.0, -23.0], 0.045, CH, { id, seg: 8 }); tube([x + 0.08, F1 + 0.98, -23.0], [x + 0.26, F1 + 0.93, -23.0], 0.012, CH, { id, seg: 5 });
      const gb = newId(); pipe([[-3.8, F1 + 0.86, -23.1], [-3.72, F1 + 0.86, -23.1], [-3.72, F1 + 0.86, -22.35], [-3.8, F1 + 0.86, -22.35]], 0.02, CH, { id: gb }); } }

  // ================= basement =================
  { const top = -0.25, hx = 3.2, hz = -13.7, W = 3.74;
    // water heater: draught hood and flue to the wall, gas cock and line, flex conduit looping from a wall box
    { const id = newId(); cyl(hx, FB + 1.55, hz, 0.15, 0.14, '#B4BABF', { seg: 10, top: 0.55, id }); pipe([[hx, FB + 1.66, hz], [hx, top - 0.5, hz], [3.8, top - 0.36, hz]], 0.075, '#B4BABF', { id, seg: 8, clip: 0.6 }); }
    { const id = newId(); pipe([[W, FB + 1.05, -13.25], [W, FB + 0.44, -13.25], [hx + 0.1, FB + 0.44, -13.33]], 0.024, BK, { id }); box(W - 0.02, FB + 0.82, -13.25, 0.05, 0.05, 0.16, '#E8B92F', { id }); }
    { const id = box(W - 0.03, FB + 1.9, -14.55, 0.1, 0.24, 0.2, BOXC); pipe([[W - 0.03, FB + 1.9, -14.55], [W - 0.08, FB + 1.5, -14.45], [W - 0.14, FB + 1.12, -14.25], [W - 0.2, FB + 0.98, -14.05], [hx + 0.24, FB + 1.05, -13.9]], 0.028, '#9AA2A9', { id, clip: 0.12, clipColor: '#7E868E' }); }
    // riser with two stop valves and a pressure gauge, and the blue junction box, to the right of the heater
    { const id = newId(), z = -15.05; pipe([[W, top, z], [W, FB + 0.75, z], [3.8, FB + 0.66, z]], 0.03, GYd, { id, clip: 0.9 });
      for (const y of [FB + 1.25, FB + 1.75]) { cyl(W - 0.07, y - 0.012, z, 0.075, 0.024, '#C8362F', { seg: 8, rz: Math.PI / 2 }); tube([W, y, z], [W - 0.07, y, z], 0.014, GYd, { id, seg: 5 }); }
      tube([W, FB + 2.05, z], [W - 0.07, FB + 2.05, z], 0.012, GYd, { id, seg: 5 }); cyl(W - 0.09, FB + 2.05 - 0.015, z, 0.075, 0.03, '#F4F1EA', { seg: 10, rz: Math.PI / 2 }); cyl(W - 0.108, FB + 2.05 - 0.003, z, 0.012, 0.006, '#2B2B30', { seg: 6, rz: Math.PI / 2 });
      const jb = box(W - 0.04, FB + 1.1, -15.55, 0.12, 0.42, 0.32, '#5F7F9A'); pipe([[W - 0.04, FB + 1.1, -15.5], [W - 0.1, FB + 0.8, -15.46], [W - 0.1, FB + 0.62, -15.58], [W - 0.04, FB + 0.75, -15.66], [W - 0.04, FB + 1.1, -15.62]], 0.012, BK, { seg: 4 }); }
    // breaker panel on the back wall with its conduits, the cast-iron soil stack in the corner, copper lines under the joists
    { const fb = Facade(-3.8, BOB.BN + 0.1, 's', FB), id = fb.box(6.1, 1.1, 0.5, 0.8, 0, 0.12, '#7F878E'); fb.box(6.14, 1.14, 0.42, 0.72, 0.12, 0.13, '#929AA1', { id }); fb.box(6.5, 1.44, 0.03, 0.1, 0.13, 0.15, '#2B2B30', { id });
      for (const u of [6.18, 6.35, 6.52]) fpipe(fb, [[u, 1.9], [u, top - FB]], 0.02, GY, { id }); fpipe(fb, [[6.1, 1.3], [5.94, 1.3], [5.94, top - FB]], 0.02, GY, { id });
      pipe([[3.56, FB, -15.9], [3.56, top, -15.9]], 0.085, '#44424A', { seg: 8, clip: 0.85 }); tube([3.56, FB + 0.42, -15.9], [3.36, FB + 0.62, -15.78], 0.07, '#44424A', { seg: 8 });
      pipe([[3.05, top - 0.17, hz], [3.05, top - 0.17, -15.2], [-0.5, top - 0.17, -15.2], [-0.5, top - 0.17, -16.1]], 0.022, CU, { clip: 1.2, clipColor: '#8E959B' });
      pipe([[3.35, top - 0.27, hz], [3.35, top - 0.27, -15.36], [-0.66, top - 0.27, -15.36], [-0.66, top - 0.27, -16.1]], 0.022, CU, { clip: 1.2, clipColor: '#8E959B' }); } }

  // the steam riser in the corner of the living room, right of the couch
  { const x = 0.47, z = -8.8, id = newId(); pipe([[x, F2, z], [x, C2, z]], 0.035, BOXC, { id, seg: 8 }); cyl(x, F2, z, 0.07, 0.03, BOXC, { id, seg: 8 }); cyl(x, C2 - 0.5, z, 0.055, 0.07, GYd, { id, seg: 8 }); cyl(x, C2 - 0.03, z, 0.07, 0.03, BOXC, { id, seg: 8 }); }
  INT = 0; cur = keep;
}
