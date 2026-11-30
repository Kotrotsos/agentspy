'use strict';
/* The apartment stairs and the Belchers' flat above the restaurant. Room positions follow the floor plan Bob draws in the show:
   living room at the bay window, Gene's room at the two narrow front windows, the stairs along the side wall, then Bob and Linda's
   room, the bathroom and the kitchen down one side, Louise's converted closet and Tina's room down the other. */
function bed(x0, z0, x1, z1, y, head, frame, blanket, pillow) { // head: 'n','s','e','w' is the wall the headboard is on
  const id = box((x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0, 0.28, z1 - z0, frame), ax = head === 'e' || head === 'w', L = ax ? x1 - x0 : z1 - z0, k = head === 'e' || head === 's' ? 1 : -1;
  box((x0 + x1) / 2, y + 0.28, (z0 + z1) / 2, x1 - x0 - 0.06, 0.2, z1 - z0 - 0.06, '#F4F1EA');
  const bl = 0.62 * L, c = (ax ? (x0 + x1) / 2 : (z0 + z1) / 2) - k * (L - bl) / 2, pc = (ax ? (x0 + x1) / 2 : (z0 + z1) / 2) + k * (L / 2 - 0.32), hb = (ax ? (k > 0 ? x1 : x0) : (k > 0 ? z1 : z0)) + k * 0.03;
  ax ? box(c, y + 0.46, (z0 + z1) / 2, bl, 0.07, z1 - z0 + 0.02, blanket) : box((x0 + x1) / 2, y + 0.46, c, x1 - x0 + 0.02, 0.07, bl, blanket);
  ax ? box(pc, y + 0.48, (z0 + z1) / 2, 0.4, 0.12, (z1 - z0) * 0.8, pillow || '#F4F1EA') : box((x0 + x1) / 2, y + 0.48, pc, (x1 - x0) * 0.8, 0.12, 0.4, pillow || '#F4F1EA');
  ax ? box(hb, y, (z0 + z1) / 2, 0.08, 1.0, z1 - z0, frame, { id }) : box((x0 + x1) / 2, y, hb, x1 - x0, 1.0, 0.08, frame, { id });
  solid(x0, z0, x1, z1, y, y + 0.9);
}
function checker(x0, z0, x1, z1, y, a, b, n) { const id = newId(), m = Math.max(1, Math.round((z1 - z0) / ((x1 - x0) / n))), dx = (x1 - x0) / n, dz = (z1 - z0) / m; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) box(x0 + (i + .5) * dx, y - 0.02, z0 + (j + .5) * dz, dx, 0.022, dz, (i + j) % 2 ? a : b, { id }); }
function chair(x, z, y, ry, col) { const id = box(x, y + 0.42, z, 0.4, 0.05, 0.4, col, { ry }); for (const [a, b] of [[-.17, -.17], [.17, -.17], [.17, .17], [-.17, .17]]) { const c = Math.cos(ry), s = Math.sin(ry); box(x + a * c + b * s, y, z - a * s + b * c, 0.04, 0.42, 0.04, col, { id }); } box(x - Math.sin(ry) * 0.18, y + 0.47, z - Math.cos(ry) * 0.18, 0.4, 0.45, 0.04, col, { id, ry }); }

// ---------- kitchen and furniture pieces, after the show's background paintings ----------
function cabFront(f, u, v, w, h, d, col, pan) { // one cabinet door or drawer: raised slab with a recessed panel and a knob
  const id = f.box(u + 0.025, v + 0.02, w - 0.05, h - 0.04, d, d + 0.022, col); if (h > 0.3) f.box(u + 0.085, v + 0.08, w - 0.17, h - 0.16, d + 0.022, d + 0.028, pan); f.box(u + w / 2 - 0.02, h > 0.3 ? v + h - 0.11 : v + h / 2 - 0.02, 0.04, 0.04, d + 0.022, d + 0.05, '#5E6B3A', { id });
}
function lowerCab(f, u0, u1, col, pan, top) { // drawers over doors, 0.6 deep, counter on top
  f.box(u0, 0, u1 - u0, 0.86, 0, 0.6, col); f.box(u0, 0, u1 - u0, 0.08, 0, 0.56, '#5E6B3A'); const n = Math.max(1, Math.round((u1 - u0) / 0.48)), w = (u1 - u0) / n;
  for (let i = 0; i < n; i++) { cabFront(f, u0 + i * w, 0.1, w, 0.5, 0.6, col, pan); cabFront(f, u0 + i * w, 0.62, w, 0.2, 0.6, col, pan); }
  if (top) f.box(u0 - 0.005, 0.86, u1 - u0 + 0.01, 0.055, 0, 0.64, top);
}
function upperCab(f, u0, u1, v0, v1, col, pan) { f.box(u0, v0, u1 - u0, v1 - v0, 0, 0.34, col); const n = Math.max(1, Math.round((u1 - u0) / 0.5)), w = (u1 - u0) / n; for (let i = 0; i < n; i++) cabFront(f, u0 + i * w, v0 + 0.02, w, v1 - v0 - 0.04, 0.34, col, pan); f.box(u0 - 0.03, v1, u1 - u0 + 0.06, 0.08, 0, 0.4, '#C2A84A'); }
function tiles(f, u0, u1, v0, v1, col, line, step) { const id = f.box(u0, v0, u1 - u0, v1 - v0, 0, 0.012, col); step = step || 0.15; for (let u = u0 + step; u < u1 - 0.02; u += step) f.quad(u - 0.006, v0, 0.012, v1 - v0, 0.014, line, { id }); for (let v = v0 + step; v < v1 - 0.02; v += step) f.quad(u0, v - 0.006, u1 - u0, 0.012, 0.014, line, { id }); }
function curtains(f, u, v, w, h, col, rod) { // a pair tied back, under a wooden rod with rosettes
  const id = newId(), dk = mixc(col, '#2B2320', 0.25);
  for (const s of [0, 1]) { const x = s ? u + w - 0.34 : u - 0.06, o = s ? 0.12 : 0; f.box(x, v + h * 0.42, 0.4, h * 0.6, 0.06, 0.12, col, { id }); f.box(x + (s ? 0.2 : -0.02), v + 0.02, 0.2, h * 0.42, 0.06, 0.12, col, { id }); f.box(x + (s ? 0.1 : -0.02), v + h * 0.4, 0.32, 0.07, 0.05, 0.14, dk); for (let k = 0; k < 3; k++) f.quad(x + 0.07 + k * 0.11, v + h * 0.48, 0.015, h * 0.5, 0.122, dk, { id }); }
  f.box(u - 0.16, v + h + 0.02, w + 0.32, 0.1, 0.02, 0.16, rod); for (const x of [u - 0.2, u + w + 0.08]) f.box(x, v + h - 0.02, 0.12, 0.18, 0.02, 0.18, rod);
}
function woodChair(x, z, y, ry, col) { // bentwood kitchen chair: round-cornered seat, splayed legs, two slats and a curved top rail
  const c = Math.cos(ry), s = Math.sin(ry), P = (a, b) => [x + a * c + b * s, z - a * s + b * c], dk = mixc(col, '#2B2320', 0.18), id = newId();
  addGeo(G.box, M(x, y + 0.45, z, 0.42, 0.045, 0.42, 0, ry), col, { id });
  for (const [a, b] of [[-.18, .18], [.18, .18]]) { const p = P(a, b); box(p[0], y, p[1], 0.04, 0.44, 0.04, dk, { id }); }
  for (const a of [-.19, .19]) { const p = P(a, -0.19); box(p[0], y, p[1], 0.04, 0.95, 0.04, dk, { id }); }
  for (const h of [0.6, 0.74]) { const p = P(0, -0.19); addGeo(G.box, M(p[0], y + h, p[1], 0.36, 0.05, 0.025, 0, ry), col, { id }); }
  const p = P(0, -0.19); addGeo(G.box, M(p[0], y + 0.92, p[1], 0.46, 0.08, 0.04, 0, ry), col, { id });
}
function torchiere(x, z, y) { const id = cyl(x, y, z, 0.17, 0.04, '#8E959B', { seg: 10 }); cyl(x, y, z, 0.02, 1.75, '#8E959B', { seg: 6, id }); addGeo(G.cyl(12, 3.2), M(x, y + 1.86, z, 0.16, 0.24, 0.16), '#A9AFB5', { id }); cyl(x, y + 1.97, z, 0.22, 0.012, '#FFF6C8', { seg: 12, night: '#FFF6C8', emit: 1 }); }

function buildApartment() {
  INT = 1; const { F1, F2, C2, SX, SN } = BOB, ZJ = -10.7, K = IC, W = o => iwall(Object.assign({ t: 0.1, y0: F2, y1: C2 }, o)), CAS = '#C29A45', GCAS = '#7E9160', CLO = '#EDE6CC', DT = F2 + 2.05, WOOD = '#B5603F', DOORC = '#93A572', DP = { panel: '#84975F' };
  // ---------- the stairs up from the street door ----------
  ramp(SN, BOB.S1, 3.8, ZJ, 'z', F2, stairY(ZJ)); ramp(SX, ZJ, 3.8, BOB.S0, 'z', stairY(ZJ), F1); const N = 28, run = (BOB.S0 - BOB.S1) / N, rise = (F2 - F1) / N;
  for (let i = 0; i < N; i++) { const z = BOB.S0 - (i + .5) * run, wide = z > ZJ; box(wide ? 3.025 : (SN + 3.8) / 2, F1 + (i + 1) * rise - 0.34, z, wide ? 1.55 : 3.8 - SN, 0.34, run + 0.004, i % 2 ? '#A9743E' : '#9C6A36'); }
  beam([3.74, F1 + 0.95, BOB.S0], [3.74, F2 + 0.95, BOB.S1], 0.06, '#7A4B2A'); beam([SN + 0.06, stairY(ZJ) + 0.95, ZJ], [SN + 0.06, F2 + 0.95, BOB.S1], 0.06, '#7A4B2A');
  room('Stairs to the apartment', SX, BOB.S1, 3.8, -8.7, null);
  // ---------- floor structure and ceiling ----------
  const sid = newId(); for (const [x0, z0, x1, z1] of [[-3.8, -23.3, SN, -8.7], [SN, -13.6, 3.8, -8.7], [SN, -23.3, 3.8, BOB.S1]]) box((x0 + x1) / 2, F2 - 0.3, (z0 + z1) / 2, x1 - x0, 0.298, z1 - z0, WOOD, { id: sid });
  floorAt(-4, -23.5, SN, -8.5, F2); floorAt(SN, -13.6, 4, -8.5, F2); floorAt(SN, -23.5, 4, BOB.S1, F2);
  floorAt(-3.3, -8.5, -0.4, -7.9, F2); box(0, C2, -16, 7.6, 0.15, 14.6, K.CEIL);
  { const id = newId(), L = (x0, x1, y0, y1, z0, z1) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, K.LV, { id }); // paint the inside of the bay alcove like the room
    L(-3.3, -3.28, F2, C2, -8.5, -7.9); L(-0.42, -0.4, F2, C2, -8.5, -7.9); L(-3.3, -0.4, F2, 6.95, -7.92, -7.9); L(-3.3, -0.4, 8.9, C2, -7.92, -7.9); for (const [a, b] of [[-3.3, -2.84], [-2.0, -1.64], [-0.8, -0.4]]) L(a, b, 6.95, 8.9, -7.92, -7.9); box(-1.85, C2 - 0.02, -8.2, 2.9, 0.02, 0.6, K.CEIL);
    solid(-3.4, -7.95, -0.3, -7.75, F2 - 0.5, C2); solid(-3.42, -8.5, -3.3, -7.8, F2 - 0.5, C2); solid(-0.4, -8.5, -0.28, -7.8, F2 - 0.5, C2); }
  const fin = (x0, z0, x1, z1, col, id) => box((x0 + x1) / 2, F2 - 0.02, (z0 + z1) / 2, x1 - x0, 0.022, z1 - z0, col, { id }), wf = newId();
  fin(-3.3, -8.7, -0.4, -7.9, WOOD, wf);
  fin(-3.8, -17.1, 0.6, -13.15, '#8A6A8F'); fin(0.5, -23.3, 3.8, -19.85, '#E79AB5'); fin(1.95, -19.75, 3.8, -17.85, '#9A88C8');
  checker(-3.8, -19.4, -1.55, -17.2, F2, '#F4F1EA', '#8FC6CF', 6); 
  // ---------- partitions (door casings in wood) ----------
  W({ x0: 0.65, x1: 0.65, z0: -11.95, z1: -8.7, ca: K.LV, cb: K.GE }); W({ x0: 0.65, x1: 3.8, z0: -11.95, z1: -11.95, ca: K.LV, cb: K.GE, open: [[0.8, 1.65, F2, DT, GCAS]] });
  W({ x0: -3.8, x1: 0.65, z0: -13.1, z1: -13.1, ca: K.OR, cb: K.LV, open: [[-1.05, -0.15, F2, DT, '#B8963A']] }); W({ x0: 0.65, x1: 0.65, z0: -17.15, z1: -13.1, ca: K.OR, cb: K.LV, open: [[-14.15, -13.3, F2, DT, GCAS]] });   // the bedroom opens to the living room and, by the foot of the room, to the hall
  W({ x0: SN - 0.05, x1: SN - 0.05, z0: -13.6, z1: -11.95, ca: K.LV, cb: K.LV, open: [[-13.3, -12.5, F2, DT, GCAS]] }); W({ x0: SN - 0.05, x1: 3.8, z0: -13.6, z1: -13.6, ca: K.LV, cb: K.LV });
  W({ x0: -3.8, x1: -1.5, z0: -17.15, z1: -17.15, ca: K.BA, cb: K.OR }); W({ x0: -1.5, x1: 0.65, z0: -17.15, z1: -17.15, ca: CLO, cb: K.OR, open: [[-0.95, -0.15, F2, DT, GCAS]] });
  W({ x0: -1.5, x1: 0.65, z0: -18.2, z1: -18.2, ca: K.LV, cb: CLO }); W({ x0: 0.65, x1: 0.65, z0: -18.25, z1: -17.15, ca: CLO, cb: K.LV });   // Bob and Linda's built-in closet, between the bathroom and the hall
  W({ x0: -1.5, x1: -1.5, z0: -19.45, z1: -17.15, ca: K.BA, cb: K.LV, open: [[-19.2, -18.4, F2, DT, GCAS]] });
  W({ x0: -3.8, x1: -1.5, z0: -19.45, z1: -19.45, ca: K.AK, cb: K.BA }); W({ x0: -1.5, x1: 0.45, z0: -19.45, z1: -19.45, ca: K.AK, cb: K.LV, open: [[-1.3, 0.25, F2, F2 + 2.2, GCAS]] });
  W({ x0: 0.45, x1: 0.45, z0: -23.3, z1: -19.8, ca: K.AK, cb: K.TI }); W({ x0: 0.45, x1: 0.45, z0: -19.8, z1: -19.45, ca: K.AK, cb: K.LV });
  W({ x0: 0.45, x1: 1.9, z0: -19.8, z1: -19.8, ca: K.TI, cb: K.LV, open: [[0.6, 1.45, F2, DT, GCAS]] }); W({ x0: 1.9, x1: 3.8, z0: -19.8, z1: -19.8, ca: K.TI, cb: K.LO });
  W({ x0: 1.9, x1: 1.9, z0: -19.8, z1: -17.8, ca: K.LV, cb: K.LO, open: [[-18.75, -18.0, F2, DT, '#7B68B0']] }); W({ x0: 1.9, x1: 3.8, z0: -17.8, z1: -17.8, ca: K.LO, cb: K.LV });
  door(0.8, F2, -11.95, 0, -1.45, 0.85, 2.05, 'panel', DOORC, DP); door(0.65, F2, -13.3, Math.PI / 2, Math.PI - 0.12, 0.85, 2.05, 'panel', DOORC, DP); door(-0.15, F2, -17.15, Math.PI, Math.PI * 1.5 - 0.12, 0.8, 2.05, 'panel', DOORC, DP); door(-1.05, F2, -13.1, 0, Math.PI / 2 - 0.12, 0.9, 2.05, 'panel', '#D9B84A', { panel: '#C9A63A', knob: '#8A6A1C' }); door(SN - 0.05, F2, -12.5, Math.PI / 2, Math.PI - 0.12, 0.8, 2.05, 'panel', DOORC, DP);
  door(-1.5, F2, -18.4, Math.PI / 2, Math.PI - 0.12, 0.8, 2.05, 'panel', DOORC, DP); door(0.6, F2, -19.8, 0, 1.45, 0.85, 2.05, 'panel', DOORC, DP);
  door(1.9, F2, -18.75, -Math.PI / 2, -0.12, 0.75, 2.05, 'panel', DOORC, DP);
  // railing round the stair opening, with the turned teal balusters seen behind the couch
  { const id = newId(), T2 = '#5F9E96', rx = SN - 0.03; box(rx, F2 + 0.95, -15.0, 0.07, 0.06, 2.8, '#7A4B2A'); for (let z = -13.8; z > -16.35; z -= 0.2) box(rx, F2, z, 0.045, 0.95, 0.045, T2, { id }); for (const z of [-13.68, -16.38]) box(rx, F2, z, 0.1, 1.05, 0.1, '#7A4B2A'); solid(rx - 0.07, -16.42, rx + 0.07, -13.6, F2 - 0.5, F2 + 1.0);
    shelfUnit(Facade(3.8, -13.5, 'w', F2), 0.05, 1.4, 2.0, 4, '#C29A45', ['#F4F1EA', '#BFE3F2', '#E8B9C8', '#B58A55']); room('Closet', SN, -13.55, 3.8, -12.0, F2); }
  // wainscot in the living room and hall
  const WS = '#D6B463', wains = (f, spans, col, cap) => { band(f, 0, 1.12, spans, col || WS, 0.02); band(f, 1.12, 0.07, spans, cap || CAS, 0.04); }, HG = '#A9BF8E';
  wains(Facade(-3.8, -8.7, 'e', F2), [[0, 4.35]]); wains(Facade(-3.8, -13.05, 's', F2), [[0, 2.67], [3.73, 3.9]]); wains(Facade(0.6, -11.9, 'w', F2), [[0, 3.2]]); wains(Facade(0.6, -8.7, 'n', F2), [[0, 1.0], [3.9, 4.4]]);
  wains(Facade(0.7, -13.15, 'e', F2), [[0, 0.08], [1.07, 5.05]], HG, GCAS); wains(Facade(1.85, -19.75, 'w', F2), [[0, 0.93], [1.82, 1.95]], HG, GCAS); wains(Facade(1.9, -17.75, 's', F2), [[0.05, 1.9]], HG, GCAS); wains(Facade(0.5, -19.75, 's', F2), [[0.02, 0.03], [1.02, 1.35]], HG, GCAS);

  // ---------- living room: couch under the Big Bob's Diner picture, TV opposite, bookshelf and a yellow door on the far wall ----------
  { const BR = '#9A6A3A', BRd = '#7E5530';
    box(-1.6, F2, -10.87, 4.4, 0.006, 4.35, '#A8514A');                                                     // dusty red carpet
    const rug = box(-1.5, F2 + 0.006, -10.5, 2.5, 0.012, 2.9, '#9E3A3A'); box(-1.5, F2 + 0.018, -10.5, 2.2, 0.004, 2.6, '#D0692B', { id: rug });
    const cid = box(0.12, F2, -10.5, 0.86, 0.42, 2.4, BR); box(0.46, F2 + 0.42, -10.5, 0.2, 0.52, 2.4, BRd); for (const z of [-11.78, -9.22]) { box(0.12, F2, z, 0.9, 0.62, 0.22, BRd); cyl(0.12, F2 + 0.62, z, 0.11, 0.9, BRd, { seg: 8, rz: Math.PI / 2 }); } for (const z of [-11.28, -10.5, -9.72]) box(0.05, F2 + 0.42, z, 0.66, 0.11, 0.74, BR);
    box(0.47, F2 + 0.7, -10.5, 0.24, 0.26, 1.5, '#7F9BB5'); solid(-0.32, -11.9, 0.6, -9.1, F2, F2 + 0.9);
    const fc = Facade(0.6, -11.9, 'w', F2), pid = fc.box(0.72, 1.7, 1.4, 0.95, 0, 0.05, '#6B4226');                 // the framed Big Bob's Diner picture
    fc.sign(0.8, 1.78, 1.24, 0.79, 0.055, mkTex(1.24, 0.79, (x, cw, ch) => { x.fillStyle = '#C9B38A'; x.fillRect(0, 0, cw, ch); x.fillStyle = '#8A6A4A'; x.fillRect(0, ch * 0.78, cw, ch * 0.22); x.fillStyle = '#B8885A'; x.fillRect(cw * 0.12, ch * 0.3, cw * 0.76, ch * 0.5); x.fillStyle = '#7FB2D9'; for (let i = 0; i < 4; i++) x.fillRect(cw * (0.17 + i * 0.17), ch * 0.52, cw * 0.13, ch * 0.2); x.fillStyle = '#F4E3B2'; x.fillRect(cw * 0.2, ch * 0.1, cw * 0.6, ch * 0.3); txt(x, "BIG BOB'S", cw / 2, ch * 0.19, { size: ch * 0.13, fill: '#B5382F', maxW: cw * 0.52 }); txt(x, 'DINER', cw / 2, ch * 0.32, { size: ch * 0.13, fill: '#B5382F', maxW: cw * 0.52 }); }), { id: pid, glow: 0.5 });
    torchiere(0.28, -8.98, F2);
    { const tx = 0.15, tz = -12.3, id = cyl(tx, F2 + 0.5, tz, 0.26, 0.04, '#8A5A34', { seg: 12 }); for (let k = 0; k < 3; k++) beam([tx, F2 + 0.5, tz], [tx + Math.cos(k * 2.1) * 0.22, F2, tz + Math.sin(k * 2.1) * 0.22], 0.04, '#8A5A34', { id }); const bp = sph(tx, F2 + 0.6, tz, 0.26, 0.1, 0.26, '#D9A45A'); cyl(tx, F2 + 0.6, tz, 0.125, 0.03, '#7A4B2A', { seg: 10, id: bp }); sph(tx, F2 + 0.67, tz, 0.26, 0.12, 0.26, '#D9A45A', { id: bp }); }   // side table with the burger phone
    const tb = cyl(-1.45, F2 + 0.36, -10.5, 0.62, 0.07, '#6B4226', { seg: 20 }); for (let k = 0; k < 4; k++) cyl(-1.45 + Math.cos(k * 1.57 + 0.78) * 0.4, F2, -10.5 + Math.sin(k * 1.57 + 0.78) * 0.4, 0.07, 0.36, '#5B3820', { seg: 8, id: tb }); box(-1.3, F2 + 0.43, -10.3, 0.18, 0.02, 0.06, '#2B2B30'); solid(-2.0, -11.05, -0.9, -9.95, F2, F2 + 0.5);
    const tv = box(-3.45, F2, -12.0, 0.6, 0.45, 1.3, '#8A5A34'); box(-3.44, F2 + 0.14, -12.0, 0.6, 0.02, 1.2, '#6B4226', { id: tv }); box(-3.45, F2 + 0.45, -12.0, 0.56, 0.56, 0.78, '#2B2B30'); box(-3.165, F2 + 0.52, -12.0, 0.012, 0.42, 0.6, '#3F4A55', { night: '#A8D0FF', emit: 1 }); solid(-3.8, -12.67, -3.15, -11.33, F2, F2 + 1.1);
    cyl(-3.5, F2, -12.82, 0.16, 0.3, '#3F6FA8', { seg: 8, top: 1.2 }); for (let k = 0; k < 4; k++) sph(-3.5 + (k % 2) * 0.12, F2 + 0.6 + k * 0.28, -12.82 + (k % 3) * 0.08, 0.42, 0.34, 0.42, k % 2 ? C.leaf : C.leafD);
    const MG = '#8E1F4E', MGd = '#74183F'; box(-3.15, F2, -9.6, 0.85, 0.4, 0.85, MG); box(-3.5, F2 + 0.4, -9.6, 0.2, 0.55, 0.85, MGd); for (const z of [-10.03, -9.17]) box(-3.15, F2, z, 0.85, 0.62, 0.18, MGd); solid(-3.62, -10.12, -2.72, -9.08, F2, F2 + 0.9);
    const fn = Facade(-3.8, -13.05, 's', F2), bk = fn.box(0.9, 0, 1.2, 2.0, 0, 0.03, '#5B3820'); for (const u of [0.9, 2.05]) fn.box(u, 0, 0.05, 2.0, 0, 0.32, '#6B4226', { id: bk }); fn.box(0.9, 1.97, 1.2, 0.05, 0, 0.34, '#6B4226', { id: bk }); for (let j = 0; j < 4; j++) { fn.box(0.95, 0.12 + j * 0.47, 1.1, 0.04, 0, 0.3, '#8A5A34', { id: bk }); for (let u = 1.0; u < 1.98; u += rr(0.07, 0.11)) fn.box(u, 0.16 + j * 0.47, 0.06, rr(0.28, 0.38), 0.05, 0.26, pick(['#B5382F', '#3F7FD0', '#3FA65A', '#F2C230', '#8A4BC0', '#D98C5F', '#6F7178'])); } { const a = fn.pt(0.9, 0, 0), b2 = fn.pt(2.1, 0, 0.32); solid(a[0], a[2], b2[0], b2[2], F2, F2 + 2.1); }
    // (the yellow door on this wall is a real one now: it leads into Bob and Linda's room, as on the floor plan)
    const fwl = Facade(-3.8, -8.7, 'e', F2); { const o = fwl.disc(3.0, 1.95, 0, 0.3, 0.04, '#6B4226', { sy: 1.25 }); fwl.disc(3.0, 1.95, 0.04, 0.24, 0.01, '#E8D9A0', { sy: 1.28 }); fwl.sph(2.95, 1.9, 0.06, 0.16, 0.14, 0.02, '#D8342C'); fwl.sph(3.08, 1.98, 0.06, 0.14, 0.13, 0.02, '#F2C230'); } picture(fwl, 3.6, 1.6, 0.4, 0.55, '#6B4226', '#8FCBEA'); picture(fn, 0.25, 1.65, 0.45, 0.4, '#6B4226', '#C9E0B8'); picture(fn, 3.85, 1.7, 0.4, 0.45, '#6B4226', '#D8A0C0');
    // arched display niches either side of the bay, the bay's posts and red curtains
    const fs = Facade(0.6, -8.7, 'n', F2); for (const [u, w] of [[0.14, 0.72], [3.98, 0.4]]) { const nid = fs.box(u, 1.25, w, 1.0, 0, 0.012, '#D2C47A'); fs.disc(u + w / 2, 2.25, 0, w / 2, 0.012, '#D2C47A', { half: 'top', id: nid }); for (const v of [1.25, 1.78]) fs.box(u - 0.04, v, w + 0.08, 0.04, 0, 0.14, '#C2A84A'); fs.cyl(u + w * 0.35, 1.29, 0.07, 0.05, 0.16, '#C8362F', { seg: 8, top: 0.5 }); fs.box(u + w * 0.55, 1.82, 0.14, 0.14, 0.02, 0.1, '#8FC6A8'); }
    for (const x of [-3.3, -0.52]) box(x + 0.06, F2 + 0.3, -8.78, 0.14, 2.9, 0.1, '#9A3B2A'); for (const x of [-3.12, -0.72]) { const cu = box(x, F2 + 0.25, -8.6, 0.34, 2.85, 0.08, '#8E3B2A'); box(x, F2 + 1.5, -8.59, 0.38, 0.08, 0.1, '#6B2A1C'); } box(-1.85, F2 + 3.15, -8.78, 3.1, 0.1, 0.12, '#7A4B2A');
    room('Living room', -3.8, -13.05, 0.6, -7.9, F2); }
  // ---------- Gene's room: sage walls, louvred closet, the bed with green ends, posters ----------
  { box(2.25, F2, -10.3, 3.1, 0.006, 3.2, '#B5A6B5');
    const GB = '#8DB56A', GBd = '#74994F', bx0 = 1.85, bx1 = 3.72, bz0 = -10.95, bz1 = -9.95, id = box((bx0 + bx1) / 2, F2 + 0.2, (bz0 + bz1) / 2, bx1 - bx0, 0.14, bz1 - bz0, GBd);
    box((bx0 + bx1) / 2, F2 + 0.34, (bz0 + bz1) / 2, bx1 - bx0 - 0.08, 0.18, bz1 - bz0 - 0.04, '#F4F1EA'); box((bx0 + bx1) / 2 - 0.18, F2 + 0.24, (bz0 + bz1) / 2, bx1 - bx0 - 0.5, 0.32, bz1 - bz0 + 0.06, '#B5605F'); box(bx1 - 0.3, F2 + 0.52, (bz0 + bz1) / 2, 0.42, 0.13, 0.7, '#FFFFFF');
    for (const [x, h] of [[bx1 + 0.02, 1.25], [bx0 - 0.02, 0.8]]) { const e = box(x, F2, (bz0 + bz1) / 2, 0.07, h, bz1 - bz0 + 0.06, GB); for (const z of [bz0 - 0.03, bz1 + 0.03]) { box(x, F2, z, 0.1, h + 0.12, 0.1, GBd, { id: e }); sph(x, F2 + h + 0.17, z, 0.14, 0.14, 0.14, GBd, { id: e }); } addGeo(G.cyl(12, 1, Math.PI / 2, Math.PI), M(x, F2 + h, (bz0 + bz1) / 2, 0.5, 0.07, bz1 - bz0 - 0.1, 0, 0, Math.PI / 2), GB, { id: e }); }
    solid(bx0 - 0.05, bz0 - 0.05, bx1 + 0.08, bz1 + 0.05, F2, F2 + 0.9);
    const fg = Facade(0.7, -11.9, 's', F2), cl = fg.box(1.2, 0, 1.2, 2.1, 0, 0.04, '#8A5A34'); for (const u of [1.27, 1.83]) { fg.box(u, 0.08, 0.5, 1.95, 0.04, 0.055, '#A0703A'); for (let v = 0.2; v < 1.95; v += 0.11) fg.quad(u + 0.05, v, 0.4, 0.03, 0.057, '#7A4B2A', { id: cl }); fg.box(u + (u < 1.5 ? 0.42 : 0.04), 1.0, 0.04, 0.04, 0.055, 0.09, '#5B3820'); } for (const u of [1.12, 2.4]) fg.box(u, 0, 0.08, 2.2, 0, 0.07, '#7A4B2A', { id: cl }); fg.box(1.12, 2.1, 1.36, 0.1, 0, 0.07, '#7A4B2A', { id: cl });
    { const po = fg.box(2.55, 1.5, 0.45, 0.62, 0, 0.012, '#1E1826'); fg.quad(2.62, 1.62, 0.3, 0.3, 0.014, '#8A4BC0', { id: po }); fg.quad(2.6, 1.98, 0.34, 0.08, 0.014, '#F2C230', { id: po }); const p2 = fg.box(2.62, 1.02, 0.26, 0.3, 0, 0.012, '#6FB7A8'); fg.quad(2.67, 1.08, 0.07, 0.18, 0.014, '#D8342C', { id: p2 }); fg.quad(2.78, 1.08, 0.07, 0.18, 0.014, '#F2C230', { id: p2 }); }
    { const fe2 = Facade(3.8, -8.7, 'w', F2), z1 = fe2.box(-3.15, 1.45, 0.5, 0.7, 0, 0.012, '#BFE3F2'); fe2.sph(-2.9, 1.9, 0.014, 0.36, 0.16, 0.01, '#C9B38A', { id: z1 }); fe2.quad(-2.96, 1.72, 0.12, 0.06, 0.014, '#8A6A4A', { id: z1 }); picture(Facade(3.8, -8.7, 'w', F2), -1.0, 1.5, 0.5, 0.6, '#2B2B30', '#E86A4A'); }
    { const lx = 2.95, lz = -11.55, id = cyl(lx, F2, lz, 0.14, 0.03, '#6F7178', { seg: 10 }); cyl(lx, F2, lz, 0.015, 1.35, '#6F7178', { seg: 5, id }); cyl(lx, F2 + 1.3, lz, 0.2, 0.3, '#A8AD6A', { seg: 12, top: 0.65, night: '#FFF6C8', emit: 1 }); }
    addGeo(G.cyl(16), M(1.45, F2 + 0.012, -10.35, 0.9, 0.012, 0.6), '#D98CA8');
    const kid = box(0.95, F2 + 0.72, -10.3, 0.34, 0.09, 1.1, '#2B2B30'); box(0.97, F2 + 0.81, -10.3, 0.22, 0.012, 1.0, '#F4F1EA', { id: kid }); for (let i = 0; i < 7; i++) box(0.92, F2 + 0.822, -10.72 + i * 0.14, 0.12, 0.012, 0.05, '#2B2B30', { id: kid }); for (const z of [-10.75, -9.85]) box(0.95, F2, z, 0.04, 0.72, 0.04, '#6F7178', { id: kid }); solid(0.75, -10.9, 1.15, -9.7, F2, F2 + 0.9);
    const tc = box(1.95, F2, -9.05, 0.8, 0.42, 0.45, '#D8342C'); box(1.95, F2 + 0.42, -9.05, 0.84, 0.05, 0.49, '#B52A24'); solid(1.55, -9.28, 2.35, -8.8, F2, F2 + 0.5);
    room("Gene's room", 0.7, -11.9, 3.8, -8.7, F2); }
  // ---------- Bob and Linda's room, from the floor plan: bed on the hallway wall between two nightstands, a dresser on each
  //            end wall, the window opposite the bed, doors to the hall and the living room, and the built-in closet ----------
  { const WD = '#6B3F22', WDl = '#7A4B2A';
    room("Bob and Linda's closet", -1.45, -18.15, 0.6, -17.1, F2);
    bed(-1.45, -16.15, 0.55, -14.65, F2, 'e', WD, '#3F5A44', '#E9E6DA'); for (const z of [-16.2, -14.6]) box(0.54, F2, z, 0.12, 1.25, 0.12, '#5B3820');
    for (const z of [-16.38, -14.43]) { const id = box(0.36, F2, z, 0.46, 0.52, 0.42, WD); box(0.12, F2 + 0.3, z, 0.02, 0.14, 0.3, WDl, { id }); box(0.105, F2 + 0.35, z, 0.02, 0.04, 0.05, '#C29A45', { id }); cyl(0.36, F2 + 0.52, z, 0.09, 0.24, '#8E2F45', { seg: 8, top: 0.5 }); cyl(0.36, F2 + 0.74, z, 0.17, 0.24, '#F0E3B0', { seg: 10, top: 0.6, night: '#FFF6C8', emit: 1 }); solid(0.13, z - 0.21, 0.59, z + 0.21, F2, F2 + 0.6); }
    { const lp = newId(); beam([0.58, F2 + 1.75, -14.85], [0.2, F2 + 1.95, -14.95], 0.035, '#70777E', { id: lp }); beam([0.2, F2 + 1.95, -14.95], [-0.05, F2 + 1.78, -15.0], 0.035, '#70777E', { id: lp }); addGeo(G.cyl(8, 0.5), M(-0.1, F2 + 1.72, -15.02, 0.2, 0.16, 0.2, 0, 0, 0.5), '#8E959B', { id: lp }); }   // the swing-arm lamp over the headboard
    // tall dresser with the oval mirror, on the wall by the bathroom
    { const dr = box(-2.475, F2, -16.85, 1.15, 0.95, 0.5, WD); for (let i = 0; i < 3; i++) { box(-2.475, F2 + 0.08 + i * 0.29, -16.59, 1.05, 0.24, 0.02, WDl); for (const x of [-2.78, -2.17]) box(x, F2 + 0.18 + i * 0.29, -16.57, 0.04, 0.04, 0.03, '#C29A45', { id: dr }); } solid(-3.05, -17.1, -1.9, -16.6, F2, F2 + 1);
      const fm = Facade(-3.8, -17.1, 's', F2); fm.disc(1.325, 1.62, 0, 0.32, 0.04, WD, { sy: 1.35 }); fm.disc(1.325, 1.62, 0.04, 0.27, 0.01, '#BFE3F2', { sy: 1.38 }); box(-2.8, F2 + 0.95, -16.85, 0.26, 0.12, 0.18, '#C98FA8'); cyl(-2.2, F2 + 0.95, -16.9, 0.04, 0.16, '#8FC6CF', { seg: 6 }); }
    // low dresser on the living-room wall, with Linda's things on top
    { const dr = box(-2.42, F2, -13.4, 1.35, 0.8, 0.48, WD); for (let i = 0; i < 3; i++) for (const x of [-2.75, -2.09]) { box(x, F2 + 0.07 + i * 0.245, -13.65, 0.6, 0.2, 0.02, WDl); box(x, F2 + 0.15 + i * 0.245, -13.67, 0.05, 0.04, 0.03, '#C29A45', { id: dr }); } solid(-3.1, -13.65, -1.75, -13.15, F2, F2 + 0.9);
      for (const [x, c2, h] of [[-2.85, '#B77FC8', 0.16], [-2.72, '#E86A8A', 0.11], [-2.6, '#F2C230', 0.14]]) cyl(x, F2 + 0.8, -13.38, 0.035, h, c2, { seg: 6 }); box(-2.05, F2 + 0.8, -13.38, 0.3, 0.1, 0.2, '#8E2F45'); picture(Facade(-3.8, -13.15, 'n', F2), -1.75, 1.35, 0.7, 0.55, WD, '#C9B38A'); }
    // window in the side wall, opposite the bed
    { const fwb = Facade(-3.8, -13.15, 'e', F2); fwb.win(1.45, 0.9, 1.0, 1.4, { fr: WDl, ft: 0.08, open: true, my: 1, out: 0.06 }); fwb.box(1.35, 0.83, 1.2, 0.06, 0, 0.16, WDl); curtains(fwb, 1.43, 0.95, 1.04, 1.38, '#8E7FB5', WD); }
    box(-2.5, F2, -15.2, 1.7, 0.012, 2.3, '#7A6A9A');
    // the built-in closet: rod and shelf across the back, their clothes on hangers, shoes and boxes
    { const zc = -17.93, x0 = -1.42, x1 = 0.57, cid = newId(); box((x0 + x1) / 2, F2 + 1.74, zc, x1 - x0, 0.035, 0.035, '#9AA2A9', { id: cid }); box((x0 + x1) / 2, F2 + 1.92, zc, x1 - x0, 0.03, 0.42, '#C9B38A'); for (const x of [x0 + 0.02, x1 - 0.02]) box(x, F2 + 1.6, zc, 0.03, 0.32, 0.36, '#C9B38A', { id: cid });
      const garb = [['#F4F1EA', 0.72], ['#F4F1EA', 0.72], ['#E9E6DA', 0.74], ['#8E959B', 1.05], ['#70777E', 1.05], ['#F4F1EA', 0.72], ['#3F5A86', 1.0], ['#C8362F', 0.7], ['#D8342C', 0.72], ['#C8362F', 0.7], ['#F2B8C6', 1.15], ['#3F6FA8', 1.0], ['#3F6FA8', 1.0], ['#8E2F45', 0.8], ['#E86A8A', 0.95], ['#F7E948', 0.7], ['#2B2B30', 0.9]];
      garb.forEach(([c2, h], i) => { const x = x0 + 0.1 + i * (x1 - x0 - 0.2) / (garb.length - 1); box(x, F2 + 1.7 - h, zc, 0.085, h, 0.38 - (i % 3) * 0.03, c2); box(x, F2 + 1.7, zc, 0.012, 0.05, 0.012, '#9AA2A9', { id: cid }); });
      for (const [x, c2] of [[-1.25, '#B58A55'], [-0.85, '#F4F1EA'], [0.3, '#B58A55']]) box(x, F2 + 1.95, zc, 0.34, rr(0.18, 0.26), 0.3, c2);
      for (const [x, c2] of [[-1.2, '#5B3820'], [-0.95, '#2B2B30'], [-0.3, '#C8362F'], [0.0, '#F4F1EA'], [0.3, '#5B3820']]) { box(x - 0.06, F2, zc + 0.02, 0.09, 0.08, 0.26, c2); box(x + 0.06, F2, zc + 0.02, 0.09, 0.08, 0.26, c2); }
      box(-0.6, F2, zc - 0.02, 0.36, 0.26, 0.3, '#C9A55C'); sph(-0.5, C2 - 0.14, -17.6, 0.14, 0.18, 0.14, '#FFF3B0', { night: '#FFF6C8', emit: 1 });
      solid(-1.45, -18.15, 0.6, -17.72, F2, F2 + 2.1); }
    room("Bob and Linda's room", -3.8, -17.1, 0.6, -13.15, F2); }
  // ---------- bathroom: square tile, claw-foot tub with the shower rack, mauve wall cabinet ----------
  { const Wt = '#F7F5EE', TL = '#F1EEDC', LN = '#CFC9B6';
    tiles(Facade(-3.8, -17.2, 'e', F2), 0, 2.2, 0, 1.6, TL, LN, 0.2); tiles(Facade(-3.8, -19.4, 's', F2), 0, 2.25, 0, 1.6, TL, LN, 0.2); tiles(Facade(-1.55, -19.4, 'w', F2), 0, 0.13, 0, 1.6, TL, LN, 0.2); tiles(Facade(-1.55, -19.4, 'w', F2), 1.07, 2.2, 0, 1.6, TL, LN, 0.2); tiles(Facade(-1.55, -17.2, 'n', F2), 0, 2.25, 0, 1.6, TL, LN, 0.2);
    const tub = box(-3.38, F2 + 0.16, -18.35, 0.74, 0.5, 1.7, Wt); box(-3.38, F2 + 0.66, -18.35, 0.8, 0.05, 1.76, Wt, { id: tub }); box(-3.38, F2 + 0.63, -18.35, 0.6, 0.02, 1.52, '#BFE3F2'); for (const [a, b] of [[-.28, -.7], [.28, -.7], [-.28, .7], [.28, .7]]) sph(-3.38 + a, F2 + 0.09, -18.35 + b, 0.14, 0.18, 0.14, '#C9D0D6');
    for (const z of [-17.62, -17.5]) { cyl(-3.38, F2 + 0.7, z + 0.02, 0.025, 0.2, C.metal, { seg: 6 }); box(-3.38, F2 + 0.9, z + 0.02, 0.1, 0.03, 0.03, C.metal); } cyl(-3.72, F2 + 0.7, -17.56, 0.02, 1.3, C.metal, { seg: 6 }); addGeo(G.cyl(8, 2.2), M(-3.6, F2 + 2.02, -17.56, 0.1, 0.1, 0.1), C.metal);
    { const fw2 = Facade(-3.8, -17.2, 'e', F2), rk = newId(); for (const v of [1.25, 1.62]) fw2.box(1.35, v, 0.36, 0.02, 0.01, 0.14, C.metal, { id: rk }); for (const u of [1.35, 1.69]) fw2.box(u, 1.25, 0.02, 0.6, 0.01, 0.03, C.metal, { id: rk }); for (const [u, c2] of [[1.4, '#F08A2C'], [1.5, '#7FB85A'], [1.6, '#F4F1EA']]) fw2.cyl(u, 1.27, 0.08, 0.035, 0.2, c2, { seg: 6 }); }
    solid(-3.8, -19.25, -2.98, -17.45, F2, F2 + 0.8);
    cyl(-2.6, F2, -19.05, 0.2, 0.4, Wt, { seg: 12, top: 1.2 }); box(-2.6, F2 + 0.4, -19.05, 0.38, 0.05, 0.44, Wt); box(-2.6, F2 + 0.4, -19.33, 0.44, 0.48, 0.16, Wt); solid(-2.85, -19.42, -2.35, -18.8, F2, F2 + 0.9);
    const fb = Facade(-3.0, -17.2, 'n', F2); fb.box(-0.9, 0.75, 0.62, 0.16, 0, 0.44, Wt); fb.cyl(-0.59, 0, 0.22, 0.07, 0.75, Wt, { seg: 8 }); for (const u of [-0.72, -0.46]) fb.cyl(u, 0.91, 0.08, 0.02, 0.1, C.metal, { seg: 6 }); picture(fb, -0.9, 1.72, 0.62, 0.7, Wt, '#BFE3F2'); solid(-2.72, -17.66, -2.1, -17.2, F2, F2 + 1);
    const fnb = Facade(-3.8, -19.4, 's', F2), mc = fnb.box(0.95, 1.75, 0.9, 0.62, 0, 0.14, '#B5807F'); for (const u of [0.98, 1.42]) fnb.box(u, 1.78, 0.41, 0.56, 0.14, 0.15, '#A66E6E'); fnb.cyl(1.9, 0.75, 0.06, 0.06, 0.12, '#F4F1EA', { seg: 8, rz: Math.PI / 2 });
    box(-2.3, F2, -18.2, 0.75, 0.012, 0.5, '#E86A8A'); cyl(-2.5, C2 - 0.09, -18.3, 0.2, 0.09, '#FFF3B0', { seg: 12, night: '#FFF6C8', emit: 1 }); room('Bathroom', -3.8, -19.4, -1.55, -17.2, F2); }
  // ---------- kitchen: laid out from the show's painting. Sink and window on the outer wall, stove to the left of it,
  //            fridge to the right beside the back window, the round table in the middle ----------
  { const GC = '#8C9A5B', GP = '#7B8A4C', CT = '#D9662B', TL = '#EFEBC6', LN = '#D2CDA0', TR = '#C2A84A', Wt = '#F4F1EA', CU = '#7183B8', kx0 = -3.8, kz0 = -19.5;
    { const pid = newId(); box(-1.7, F2, -21.4, 4.2, 0.006, 3.8, '#C9A066', { id: pid }); for (let z = -23.0; z < -19.6; z += 0.32) box(-1.7, F2 + 0.006, z, 4.2, 0.002, 0.02, '#B08A52', { id: pid }); }
    const fW = Facade(kx0, kz0, 'e', F2), fS = Facade(0.4, kz0, 'n', F2), fN = Facade(kx0, -23.3, 's', F2), fE = Facade(0.4, -23.3, 'w', F2);
    // outer wall: counter run with the sink under the window
    lowerCab(fW, 0, 3.8, GC, GP, CT); tiles(fW, 0, 1.3, 0.92, 1.5, TL, LN); tiles(fW, 2.5, 3.8, 0.92, 1.5, TL, LN); tiles(fW, 1.3, 2.5, 0.92, 1.1, TL, LN);
    upperCab(fW, 0, 1.25, 1.5, 2.5, GC, GP); upperCab(fW, 2.55, 3.8, 1.5, 2.5, GC, GP);
    fW.win(1.4, 1.15, 1.0, 1.4, { fr: TR, ft: 0.08, open: true, my: 1, out: 0.06 }); fW.box(1.3, 1.08, 1.2, 0.06, 0, 0.16, TR); curtains(fW, 1.38, 1.2, 1.04, 1.38, CU, TR);
    { const sk = fW.box(1.5, 0.9, 0.8, 0.03, 0.1, 0.54, '#C9D0D6'); fW.box(1.56, 0.925, 0.68, 0.01, 0.15, 0.49, '#8E959B'); fW.cyl(1.9, 0.93, 0.08, 0.025, 0.26, C.metal, { seg: 6 }); fW.box(1.885, 1.17, 0.03, 0.03, 0.08, 0.26, C.metal); for (const u of [1.78, 2.02]) fW.box(u - 0.03, 0.93, 0.06, 0.05, 0.06, 0.11, C.metal); }
    { const rk = fW.box(0.72, 0.915, 0.56, 0.05, 0.12, 0.5, '#D9D9D4'); for (let i = 0; i < 6; i++) fW.geo(G.cyl(12), 0.8 + i * 0.08, 1.1, 0.3, 0.3, 0.014, 0.3, '#FFFFFF', { rz: Math.PI / 2 }); }
    { const kb = fW.box(0.4, 0.915, 0.14, 0.24, 0.16, 0.34, '#B58A55'); for (const u of [0.42, 0.47, 0.51]) fW.box(u, 1.155, 0.025, 0.1, 0.2, 0.24, '#2B2B30'); }
    fW.cyl(2.62, 0.915, 0.34, 0.045, 0.2, '#6FBF4A', { seg: 8, top: 0.5 }); { const bl = fW.cyl(2.95, 0.915, 0.3, 0.09, 0.14, '#2B2B30', { seg: 8 }); fW.cyl(2.95, 1.055, 0.3, 0.08, 0.22, '#CFE6EC', { seg: 8, top: 1.25 }); fW.cyl(2.95, 1.275, 0.3, 0.1, 0.03, '#2B2B30', { seg: 8, id: bl }); }
    fW.geo(G.cyl(10), 3.2, 1.36, 0.2, 0.2, 0.28, 0.2, '#FFFFFF', { rz: Math.PI / 2 }); fW.box(3.03, 1.36, 0.34, 0.14, 0.02, 0.05, C.metal);
    { const a = fW.pt(0, 0, 0), b = fW.pt(3.8, 0, 0.64); solid(a[0], a[2], b[0], b[2], F2, F2 + 1); }
    // left wall: stove under the hood, toaster, crock, wall phone by the door
    lowerCab(fS, 2.15, 2.45, GC, GP, CT); lowerCab(fS, 3.2, 3.6, GC, GP, CT); tiles(fS, 2.15, 4.2, 0.92, 1.5, TL, LN); upperCab(fS, 2.15, 2.4, 1.5, 2.5, GC, GP); upperCab(fS, 3.25, 4.2, 1.5, 2.5, GC, GP); upperCab(fS, 2.4, 3.25, 1.95, 2.5, GC, GP);
    { const st = fS.box(2.45, 0, 0.75, 0.9, 0, 0.64, Wt); fS.box(2.45, 0.9, 0.75, 0.02, 0.02, 0.62, '#2B2B30'); for (const [u, d] of [[2.63, 0.2], [3.02, 0.2], [2.63, 0.48], [3.02, 0.48]]) { fS.cyl(u, 0.92, d, 0.1, 0.012, '#55565C', { seg: 8 }); fS.box(u - 0.11, 0.93, 0.22, 0.012, d - 0.012, d + 0.012, '#2B2B30'); }
      fS.box(2.45, 0.9, 0.75, 0.22, 0, 0.07, Wt, { id: st }); for (let i = 0; i < 5; i++) fS.cyl(2.56 + i * 0.13, 0.98, 0.09, 0.028, 0.03, '#2B2B30', { seg: 6 }); fS.box(2.52, 0.2, 0.61, 0.42, 0.64, 0.655, '#E6E3DA'); fS.box(2.6, 0.3, 0.45, 0.22, 0.655, 0.66, '#3A3A40'); fS.box(2.55, 0.68, 0.55, 0.035, 0.66, 0.7, C.metal); fS.box(2.45, 0, 0.75, 0.1, 0.02, 0.6, '#D9D9D4');
      const hd = fS.box(2.4, 1.55, 0.85, 0.12, 0, 0.5, '#9AA2A9'); fS.slabVD(2.4, 0.85, 1.95, 0.05, 1.67, 0.5, 0.04, '#B9C0C6', { id: hd }); fS.box(2.4, 1.67, 0.85, 0.28, 0, 0.1, '#B9C0C6', { id: hd }); }
    { const tt = fS.box(3.27, 0.915, 0.26, 0.19, 0.16, 0.34, '#B9C0C6'); fS.box(3.3, 1.1, 0.2, 0.012, 0.2, 0.3, '#3A3A40'); fS.box(3.37, 0.97, 0.06, 0.05, 0.14, 0.16, '#2B2B30'); const cr = fS.cyl(2.3, 0.915, 0.3, 0.085, 0.2, '#3F6FA8', { seg: 10 }); for (const [du, c2] of [[-0.03, '#C9A55C'], [0.02, '#D9D9D4'], [0.05, '#C9A55C']]) fS.box(2.3 + du - 0.012, 1.1, 0.024, 0.22, 0.28, 0.305, c2); fS.cyl(3.47, 0.915, 0.42, 0.045, 0.13, '#8E959B', { seg: 8 });
      for (const [u, c2] of [[3.72, '#B77FC8'], [3.95, '#E86A8A']]) { const m = fS.box(u, 1.12, 0.17, 0.28, 0.014, 0.03, c2); fS.box(u + 0.13, 1.2, 0.07, 0.1, 0.014, 0.03, c2, { id: m }); }
      const ph = fS.box(1.83, 1.3, 0.2, 0.34, 0, 0.08, '#4F8FA8'); fS.box(1.86, 1.36, 0.14, 0.26, 0.08, 0.14, '#3F7F98'); fS.box(1.925, 0.82, 0.014, 0.5, 0.05, 0.064, '#3F7F98', { id: ph }); }
    { const a = fS.pt(2.15, 0, 0), b = fS.pt(3.6, 0, 0.64); solid(a[0], a[2], b[0], b[2], F2, F2 + 1); }
    { const bin = cyl(-1.53, F2, -19.78, 0.2, 0.62, '#E9E6DA', { seg: 10, top: 1.18 }); cyl(-1.53, F2 + 0.58, -19.78, 0.25, 0.08, '#F7F5EE', { seg: 10 }); solid(-1.75, -20.02, -1.31, -19.5, F2, F2 + 0.7); }
    // right wall: corner cabinet, fridge with the microwave, the back window, wainscot
    upperCab(fN, 0, 0.58, 1.5, 2.5, GC, GP);
    { const fr = fN.box(0.58, 0, 0.66, 1.78, 0, 0.7, Wt); fN.box(0.58, 1.22, 0.66, 0.015, 0.7, 0.705, '#C9D0D6'); for (const [v, h] of [[0.5, 0.6], [1.3, 0.32]]) fN.box(0.62, v, 0.035, h, 0.7, 0.75, '#D9D9D4');
      const side = Facade(kx0 + 1.24, -22.6, 'e', F2); for (const [u, v, w, h, c2] of [[0.12, 1.25, 0.16, 0.12, '#F2C230'], [0.36, 1.32, 0.2, 0.14, '#8FC6EA'], [0.14, 0.95, 0.18, 0.22, '#F4D9C0'], [0.42, 0.9, 0.14, 0.18, '#E86A8A'], [0.26, 0.55, 0.2, 0.26, '#FFFFFF'], [0.5, 1.12, 0.1, 0.1, '#7FB85A']]) side.quad(u, v, w, h, 0.006, c2, { id: fr });
      const mw = fN.box(0.62, 1.78, 0.58, 0.3, 0.05, 0.5, '#55565C'); fN.box(0.66, 1.82, 0.36, 0.22, 0.5, 0.51, '#2B2B30'); fN.box(1.06, 1.84, 0.1, 0.18, 0.5, 0.51, '#8E959B', { id: mw });
      const a = fN.pt(0.58, 0, 0), b = fN.pt(1.24, 0, 0.72); solid(a[0], a[2], b[0], b[2], F2, F2 + 2.1); }
    fN.win(1.25, 0.42, 1.0, 2.06, { fr: TR, ft: 0.08, open: true, my: 1, out: 0.06 }); curtains(fN, 1.22, 0.5, 1.06, 2.0, CU, TR);
    wains(fN, [[2.33, 4.2]], '#EFE7B8', TR); wains(fE, [[0, 3.8]], '#EFE7B8', TR); wains(fS, [[0, 0.07], [1.78, 2.15]], '#EFE7B8', TR);
    for (const [f2, u0, u1] of [[fN, 2.33, 4.2], [fE, 0, 3.8]]) { const id = newId(); for (let u = u0 + 0.2; u < u1; u += 0.22) f2.quad(u, 0.05, 0.012, 1.05, 0.022, '#D6CC98', { id }); }
    picture(fE, 1.3, 1.5, 0.6, 0.75, '#F4F1EA', '#FFFFFF'); fE.box(1.36, 2.02, 0.48, 0.16, 0.05, 0.056, '#C8362F'); for (let k = 0; k < 4; k++) for (let j = 0; j < 3; j++) fE.box(1.38 + k * 0.12, 1.58 + j * 0.13, 0.09, 0.09, 0.05, 0.056, '#E3E0D4');
    picture(fE, 2.6, 1.6, 0.5, 0.42, TR, '#BFE3F2');
    // the round table on its pedestal, four chairs
    { const tx = -1.25, tz = -21.45, TB = '#B58A55', TBd = '#9A7445', id = cyl(tx, F2 + 0.7, tz, 0.7, 0.06, TB, { seg: 24 }); cyl(tx, F2 + 0.66, tz, 0.62, 0.04, TBd, { seg: 24, id }); cyl(tx, F2 + 0.12, tz, 0.09, 0.54, TBd, { seg: 10, id }); sph(tx, F2 + 0.42, tz, 0.3, 0.28, 0.3, TBd, { id }); cyl(tx, F2 + 0.06, tz, 0.16, 0.1, TBd, { seg: 10, id });
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + 0.6; beam([tx, F2 + 0.12, tz], [tx + Math.cos(a) * 0.42, F2 + 0.03, tz + Math.sin(a) * 0.42], 0.07, TBd, { id }); }
      solid(tx - 0.55, tz - 0.55, tx + 0.55, tz + 0.55, F2, F2 + 0.8);
      for (const a of [Math.PI * 1.5 + 0.15, Math.PI + 0.35, Math.PI * 0.5 - 0.2, 0.25]) woodChair(tx + Math.sin(a) * 0.93, tz + Math.cos(a) * 0.93, F2, a + Math.PI, '#C9A55C'); }
    cyl(-1.25, C2 - 0.1, -21.45, 0.26, 0.1, '#FFF3B0', { seg: 12, night: '#FFF6C8', emit: 1 });
    room('Kitchen', -3.8, -23.3, 0.4, -19.5, F2); }
  // ---------- Tina's room: bed, desk, horse posters ----------
  { const HP = '#D8609A'; bed(2.7, -23.2, 3.75, -21.3, F2, 'n', HP, '#B9A5D8', '#F4F1EA'); Facade(0.5, -23.3, 's', F2).disc(2.72, 1.0, 0.02, 0.52, 0.1, HP, { half: 'top' });
    const ds = box(0.85, F2 + 0.7, -21.6, 0.6, 0.05, 1.1, '#E8707A'); for (const z of [-22.1, -21.1]) box(0.85, F2, z, 0.56, 0.7, 0.05, '#D85F6A', { id: ds }); chair(1.45, -21.6, F2, Math.PI / 2, '#E77FA8'); box(0.8, F2 + 0.75, -21.85, 0.4, 0.2, 0.4, '#8E959B'); solid(0.55, -22.15, 1.15, -21.05, F2, F2 + 0.8);
    box(1.9, F2, -21.4, 1.3, 0.012, 1.7, '#C77FB0'); const ft = Facade(3.8, -23.3, 'w', F2), fs2 = Facade(0.5, -19.85, 'e', F2), horse = (f, u, v, w, h, sky, col) => { picture(f, u, v, w, h, '#F4F1EA', sky); f.box(u + 0.06, v + 0.06, w - 0.12, h * 0.25, 0.05, 0.055, '#A9D08A'); f.box(u + w * 0.3, v + h * 0.38, w * 0.4, h * 0.2, 0.05, 0.058, col); f.box(u + w * 0.64, v + h * 0.5, w * 0.12, h * 0.22, 0.05, 0.058, col); for (const k of [0.32, 0.6]) f.box(u + w * k, v + h * 0.2, w * 0.06, h * 0.2, 0.05, 0.058, col); };
    horse(ft, 2.1, 1.45, 0.7, 0.8, '#BFE3F2', '#F4F1EA'); horse(fs2, 0.9, 1.5, 0.6, 0.6, '#F3D5E6', '#8A5A34'); { const id = picture(fs2, 1.8, 1.45, 0.6, 0.8, '#F4F1EA', '#BFE3F2'); ['#D8342C', '#F08A2C', '#F2C230', '#3FA65A', '#3F7FD0'].forEach((c, i) => fs2.box(1.9, 2.0 - i * 0.07, 0.4, 0.07, 0.05, 0.056, c, { id })); }
    const bk = box(1.9, F2, -20.05, 0.9, 1.2, 0.3, '#E77FA8'); for (let i = 0; i < 3; i++) for (let x = 1.55; x < 2.25; x += 0.11) box(x, F2 + 0.08 + i * 0.38, -20.0, 0.08, rr(0.22, 0.3), 0.2, pick(['#D8342C', '#3F7FD0', '#F2C230', '#3FA65A', '#8A4BC0']));
    for (const [x, c] of [[1.6, '#8A5A34'], [1.85, '#F4F1EA'], [2.1, '#6B3F22']]) { const h = box(x, F2 + 1.32, -20.05, 0.2, 0.1, 0.07, c); box(x + 0.09, F2 + 1.4, -20.05, 0.06, 0.1, 0.06, c, { id: h }); for (const k of [-0.07, 0.07]) box(x + k, F2 + 1.2, -20.05, 0.03, 0.12, 0.04, c, { id: h }); } solid(1.45, -20.2, 2.35, -19.85, F2, F2 + 1.3);
    { const fv = Facade(3.8, -23.3, 'w', F2), PK = '#F2B8C6', vid = fv.box(2.45, 0, 0.9, 0.78, 0, 0.42, PK); for (let i = 0; i < 2; i++) { fv.box(2.5, 0.12 + i * 0.3, 0.8, 0.24, 0.42, 0.435, '#F7CAD4'); fv.box(2.87, 0.22 + i * 0.3, 0.06, 0.04, 0.435, 0.46, '#C98FA8', { id: vid }); } fv.box(2.43, 0.78, 0.94, 0.04, 0, 0.45, '#E8A0B4'); picture(fv, 2.55, 0.95, 0.7, 0.85, '#E8A0B4', '#CFE6EC'); for (const [u, c2, h] of [[2.55, '#8A4BC0', 0.2], [2.66, '#3F6FA8', 0.14], [2.8, '#C98FD0', 0.07]]) fv.cyl(u, 0.82, 0.3, 0.04, h, c2, { seg: 6 }); const a = fv.pt(2.45, 0, 0), b = fv.pt(3.35, 0, 0.45); solid(a[0], a[2], b[0], b[2], F2, F2 + 0.9); const bp = picture(Facade(0.5, -23.3, 's', F2), 0.4, 1.5, 0.75, 0.9, '#F4F1EA', '#F2C89A'); Facade(0.5, -23.3, 's', F2).box(0.46, 1.56, 0.63, 0.3, 0.05, 0.056, '#7FB2D9'); Facade(0.5, -23.3, 's', F2).sph(0.6, 2.05, 0.056, 0.16, 0.16, 0.01, '#F08A2C'); }
    room("Tina's room", 0.5, -23.3, 3.8, -19.85, F2); }
  // ---------- Louise's room: the converted closet, with Kuchi Kopi on the shelf ----------
  { const WD = '#D9B36A', WDd = '#C29A52', x0 = 2.92, x1 = 3.76, z0 = -19.72, z1 = -17.9, pid = newId(), top = F2 + 1.5, YL = '#E8D84E', cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    for (const [x, z] of [[x0, z0], [x1 - 0.08, z0], [x0, z1 - 0.08], [x1 - 0.08, z1 - 0.08]]) box(x + 0.04, F2, z + 0.04, 0.08, 2.2, 0.08, WD, { id: pid });   // the four tall posts seen being built
    box(cx, top - 0.12, cz, x1 - x0, 0.12, z1 - z0, WDd); for (const h of [0.28, 0.55]) { box(x0 + 0.04, top + h, cz, 0.05, 0.07, z1 - z0, WD, { id: pid }); for (const z of [z0 + 0.04, z1 - 0.04]) box(cx, top + h, z, x1 - x0, 0.07, 0.05, WD, { id: pid }); }
    box(cx, top, cz, x1 - x0 - 0.14, 0.15, z1 - z0 - 0.14, '#F4F1EA'); box(cx, top + 0.15, cz + 0.3, x1 - x0 - 0.12, 0.06, 1.1, '#E86A8A'); box(cx, top + 0.15, z0 + 0.36, 0.5, 0.1, 0.34, '#F4F1EA');
    const dk = box(3.42, F2 + 0.7, -18.6, 0.62, 0.05, 1.2, WD); box(3.42, F2 + 0.75, -18.5, 0.3, 0.012, 0.4, '#F4F1EA'); const kk = cyl(3.5, F2 + 0.75, -19.0, 0.06, 0.12, '#9BE04A', { seg: 10, top: 0.7, night: '#C8FF8A', emit: 1 }); sph(3.5, F2 + 0.93, -19.0, 0.15, 0.15, 0.15, '#9BE04A', { id: kk, night: '#C8FF8A', emit: 1 });
    for (let i = 0; i < 4; i++) box(2.71, F2, -18.9 - i * 0.24, 0.42, 0.375 * (i + 1), 0.24, i % 2 ? WD : WDd);                                                   // steps up to the bed
    solid(2.5, -19.74, 2.92, -18.78, F2, F2 + 1.5); solid(x0, z0, x1, z1, F2, F2 + 2.2);
    const dr = box(2.17, F2, -19.33, 0.43, 0.85, 0.75, YL); for (let i = 0; i < 3; i++) { box(2.39, F2 + 0.08 + i * 0.26, -19.33, 0.02, 0.22, 0.68, '#F1E36A'); box(2.41, F2 + 0.17 + i * 0.26, -19.33, 0.03, 0.05, 0.05, '#C9B93A', { id: dr }); } solid(1.95, -19.72, 2.4, -18.95, F2, F2 + 0.9);
    const lm = cyl(2.15, F2 + 0.85, -19.35, 0.07, 0.22, '#4F8FB5', { seg: 10, top: 0.5 }); addGeo(G.sph, M(2.15, F2 + 1.1, -19.35, 0.5, 0.3, 0.5), '#8ED83A', { night: '#C8FF8A', emit: 1 });                           // the green mushroom lamp
    const fsh = Facade(2.9, -17.85, 'n', F2), sh = fsh.box(0.1, 1.5, 0.85, 0.04, 0, 0.24, YL); for (const u of [0.2, 0.8]) fsh.box(u, 1.36, 0.04, 0.14, 0, 0.2, YL, { id: sh }); fsh.box(0.2, 1.54, 0.36, 0.26, 0.02, 0.22, '#B58A55');
    const br = fsh.sph(0.38, 1.98, 0.12, 0.28, 0.34, 0.24, '#6FB2E0'); fsh.sph(0.38, 2.22, 0.12, 0.24, 0.22, 0.22, '#6FB2E0', { id: br }); for (const k of [-0.09, 0.09]) fsh.sph(0.38 + k, 2.34, 0.12, 0.08, 0.08, 0.06, '#6FB2E0', { id: br }); fsh.box(0.31, 2.14, 0.14, 0.05, 0.22, 0.235, '#D8342C', { id: br });
    const fwl = Facade(1.95, -18.92, 'e', F2), fnl = Facade(1.95, -19.75, 's', F2); picture(fwl, 0.12, 1.5, 0.5, 0.6, '#8E959B', '#F1E7A0'); fwl.box(0.25, 1.68, 0.24, 0.2, 0.05, 0.056, '#F08A2C'); picture(fnl, 0.1, 1.7, 0.42, 0.42, '#8E959B', '#C9E6B0'); fnl.box(0.2, 1.8, 0.22, 0.18, 0.05, 0.056, '#D8342C'); picture(fnl, 0.6, 1.9, 0.34, 0.4, '#8E959B', '#BFD8C6'); fnl.box(0.68, 2.0, 0.18, 0.16, 0.05, 0.056, '#4E9A4A');
    addGeo(G.cyl(18), M(2.42, F2 + 0.007, -18.36, 0.9, 0.012, 0.66), '#5FA8D8'); addGeo(G.cyl(14), M(2.42, F2 + 0.014, -18.36, 0.5, 0.006, 0.34), '#8FC6EA');
    room("Louise's room", 1.95, -19.75, 3.8, -17.85, F2); }
  // ---------- hallway ----------
  { const fh = Facade(0.7, -13.15, 'e', F2); for (const [u, c] of [[1.35, '#E8B98A'], [1.95, '#BFE3F2'], [2.9, '#F3D5E6'], [4.2, '#DDEFD2']]) picture(fh, u, 1.5, 0.42, 0.5, '#7A4B2A', c);
    const tb = cyl(1.0, F2 + 0.66, -16.78, 0.26, 0.04, '#5F9E96', { seg: 14 }); cyl(1.0, F2, -16.78, 0.04, 0.66, '#5F9E96', { seg: 8, id: tb }); cyl(1.0, F2, -16.78, 0.16, 0.03, '#5F9E96', { seg: 10, id: tb }); box(1.0, F2 + 0.7, -16.78, 0.2, 0.08, 0.16, '#C8362F'); solid(0.74, -17.04, 1.26, -16.52, F2, F2 + 0.8);
    for (const [x, z] of [[1.2, -14.5], [1.2, -18.5], [-1.6, -10.6], [-1.9, -21.2]]) cyl(x, C2 - 0.09, z, 0.22, 0.09, '#FFF3B0', { seg: 12, night: '#FFF6C8', emit: 1 });
    room('Hallway', 0.7, -17.15, SN, -11.9, F2); room('Hallway', -1.45, -19.75, 1.9, -17.15, F2); room('Hallway', 1.9, -17.75, 3.8, BOB.S1, F2); }
  INT = 0;
}
