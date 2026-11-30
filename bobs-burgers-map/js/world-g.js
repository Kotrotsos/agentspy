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

function buildApartment() {
  INT = 1; const { F1, F2, C2, SX } = BOB, K = IC, W = o => iwall(Object.assign({ t: 0.1, y0: F2, y1: C2 }, o)), CAS = '#C29A45', DT = F2 + 2.05, WOOD = '#B5603F', DOORC = '#EFE6C4';
  // ---------- the stairs up from the street door ----------
  ramp(SX, BOB.S1, 3.8, BOB.S0, 'z', F2, F1); const N = 28, run = (BOB.S0 - BOB.S1) / N, rise = (F2 - F1) / N;
  for (let i = 0; i < N; i++) box(3.025, F1 + (i + 1) * rise - 0.34, BOB.S0 - (i + .5) * run, 1.55, 0.34, run + 0.004, i % 2 ? '#A9743E' : '#9C6A36');
  for (const x of [2.31, 3.74]) beam([x, F1 + 0.95, BOB.S0], [x, F2 + 0.95, BOB.S1], 0.06, '#7A4B2A');
  room('Stairs to the apartment', SX, BOB.S1, 3.8, -8.7, null);
  // ---------- floor structure and ceiling ----------
  const sid = newId(); for (const [x0, z0, x1, z1] of [[-3.8, -23.3, SX, -8.7], [SX, -12.0, 3.8, -8.7], [SX, -23.3, 3.8, BOB.S1]]) { box((x0 + x1) / 2, F2 - 0.3, (z0 + z1) / 2, x1 - x0, 0.28, z1 - z0, '#CDBE93', { id: sid }); floorAt(x0 - (x0 < -3 ? 0.2 : 0), z0 - 0.2, x1 + (x1 > 3 ? 0.2 : 0), z1 + (z1 > -9 ? 0.2 : 0), F2); }
  floorAt(-3.3, -8.5, -0.4, -7.9, F2); box(0, C2, -16, 7.6, 0.15, 14.6, K.CEIL);
  { const id = newId(), L = (x0, x1, y0, y1, z0, z1) => box((x0 + x1) / 2, y0, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0, K.LV, { id }); // paint the inside of the bay alcove like the room
    L(-3.3, -3.28, F2, C2, -8.5, -7.9); L(-0.42, -0.4, F2, C2, -8.5, -7.9); L(-3.3, -0.4, F2, 6.95, -7.92, -7.9); L(-3.3, -0.4, 8.9, C2, -7.92, -7.9); for (const [a, b] of [[-3.3, -2.84], [-2.0, -1.64], [-0.8, -0.4]]) L(a, b, 6.95, 8.9, -7.92, -7.9); box(-1.85, C2 - 0.02, -8.2, 2.9, 0.02, 0.6, K.CEIL);
    solid(-3.4, -7.95, -0.3, -7.75, F2 - 0.5, C2); solid(-3.42, -8.5, -3.3, -7.8, F2 - 0.5, C2); solid(-0.4, -8.5, -0.28, -7.8, F2 - 0.5, C2); }
  const fin = (x0, z0, x1, z1, col, id) => box((x0 + x1) / 2, F2 - 0.02, (z0 + z1) / 2, x1 - x0, 0.022, z1 - z0, col, { id }), wf = newId();
  fin(-3.8, -13.05, 0.6, -8.7, WOOD, wf); fin(-3.3, -8.7, -0.4, -7.9, WOOD, wf); fin(0.15, -19.75, SX, -11.9, WOOD, wf); fin(SX, -17.75, 3.8, BOB.S1, WOOD, wf); fin(-1.45, -19.4, 0.2, -17.2, WOOD, wf); fin(0.15, -13.05, 0.7, -11.9, WOOD, wf);
  fin(0.7, -11.9, 3.8, -8.7, '#6F8FB5'); fin(-3.8, -17.1, 0.1, -13.15, '#8A6A8F'); fin(0.5, -23.3, 3.8, -19.85, '#C98FB5'); fin(2.45, -19.75, 3.8, -17.85, '#7FA85A');
  checker(-3.8, -19.4, -1.55, -17.2, F2, '#F4F1EA', '#8FC6CF', 6); checker(-3.8, -23.3, 0.4, -19.5, F2, '#F3EBC8', '#A9C99A', 9);
  // ---------- partitions (door casings in wood) ----------
  W({ x0: 0.65, x1: 0.65, z0: -11.95, z1: -8.7, ca: K.LV, cb: K.GE }); W({ x0: 0.65, x1: 3.8, z0: -11.95, z1: -11.95, ca: K.LV, cb: K.GE, open: [[0.8, 1.65, F2, DT, CAS]] });
  W({ x0: -3.8, x1: 0.15, z0: -13.1, z1: -13.1, ca: K.OR, cb: K.LV }); W({ x0: 0.15, x1: 0.15, z0: -17.15, z1: -13.1, ca: K.OR, cb: K.LV, open: [[-15.6, -14.75, F2, DT, CAS]] });
  W({ x0: -3.8, x1: -1.5, z0: -17.15, z1: -17.15, ca: K.BA, cb: K.OR }); W({ x0: -1.5, x1: 0.15, z0: -17.15, z1: -17.15, ca: K.LV, cb: K.OR });
  W({ x0: -1.5, x1: -1.5, z0: -19.45, z1: -17.15, ca: K.BA, cb: K.LV, open: [[-18.6, -17.8, F2, DT, CAS]] });
  W({ x0: -3.8, x1: -1.5, z0: -19.45, z1: -19.45, ca: K.AK, cb: K.BA }); W({ x0: -1.5, x1: 0.45, z0: -19.45, z1: -19.45, ca: K.AK, cb: K.LV, open: [[-1.3, 0.25, F2, F2 + 2.2, CAS]] });
  W({ x0: 0.45, x1: 0.45, z0: -23.3, z1: -19.8, ca: K.AK, cb: K.TI }); W({ x0: 0.45, x1: 0.45, z0: -19.8, z1: -19.45, ca: K.AK, cb: K.LV });
  W({ x0: 0.45, x1: 2.4, z0: -19.8, z1: -19.8, ca: K.TI, cb: K.LV, open: [[0.6, 1.45, F2, DT, CAS]] }); W({ x0: 2.4, x1: 3.8, z0: -19.8, z1: -19.8, ca: K.TI, cb: K.LO });
  W({ x0: 2.4, x1: 2.4, z0: -19.8, z1: -17.8, ca: K.LV, cb: K.LO, open: [[-19.3, -18.55, F2, DT, CAS]] }); W({ x0: 2.4, x1: 3.8, z0: -17.8, z1: -17.8, ca: K.LO, cb: K.LV });
  door(0.8, F2, -11.95, 0, -1.45, 0.85, 2.05, 'panel', DOORC, { panel: '#E3D7AE' }); door(0.15, F2, -14.75, Math.PI / 2, Math.PI - 0.12, 0.85, 2.05, 'panel', DOORC, { panel: '#E3D7AE' });
  door(-1.5, F2, -17.8, Math.PI / 2, Math.PI - 0.12, 0.8, 2.05, 'panel', DOORC, { panel: '#E3D7AE' }); door(0.6, F2, -19.8, 0, 1.45, 0.85, 2.05, 'panel', DOORC, { panel: '#E3D7AE' });
  door(2.4, F2, -19.3, -Math.PI / 2, -Math.PI + 0.12, 0.75, 2.05, 'panel', '#B7D98F', { panel: '#A5CB7C', cols: 1, rows: 2 });
  // railing round the stair opening, with the turned teal balusters seen behind the couch
  { const id = newId(), T2 = '#5F9E96'; box(2.27, F2 + 0.95, -14.2, 0.07, 0.06, 4.4, '#7A4B2A'); for (let z = -12.1; z > -16.35; z -= 0.2) box(2.27, F2, z, 0.045, 0.95, 0.045, T2, { id }); for (const z of [-12.05, -16.38]) box(2.27, F2, z, 0.1, 1.05, 0.1, '#7A4B2A'); solid(2.2, -16.42, 2.34, -12.0, F2 - 0.5, F2 + 1.0); }
  // wainscot in the living room and hall
  const WS = '#D6B463', wains = (f, spans) => { band(f, 0, 1.12, spans, WS, 0.02); band(f, 1.12, 0.07, spans, CAS, 0.04); };
  wains(Facade(-3.8, -8.7, 'e', F2), [[0, 4.35]]); wains(Facade(-3.8, -13.05, 's', F2), [[0, 3.9]]); wains(Facade(0.6, -11.9, 'w', F2), [[0, 3.2]]); wains(Facade(0.6, -8.7, 'n', F2), [[0, 1.0], [3.9, 4.4]]);
  wains(Facade(0.2, -13.05, 'e', F2), [[0, 1.65], [2.62, 4.1]]); wains(Facade(2.35, -19.75, 'w', F2), [[0, 0.4], [1.27, 1.95]]); wains(Facade(SX, -17.75, 's', F2), [[0.2, 1.55]]);

  // ---------- living room ----------
  { const BR = '#A0703A', BRd = '#8A5E30', id = box(0.12, F2, -10.5, 0.86, 0.42, 2.3, BR); box(0.44, F2 + 0.42, -10.5, 0.22, 0.5, 2.3, BRd); for (const z of [-11.72, -9.28]) box(0.12, F2, z, 0.9, 0.62, 0.2, BRd); for (const z of [-11.05, -9.95]) box(0.05, F2 + 0.42, z, 0.66, 0.1, 1.04, BR);
    box(0.44, F2 + 0.6, -10.2, 0.26, 0.34, 1.1, '#7F9BB5'); solid(-0.32, -11.83, 0.6, -9.17, F2, F2 + 0.9);
    const rug = box(-1.5, F2, -10.5, 2.3, 0.012, 2.6, '#B8432A'); box(-1.5, F2 + 0.012, -10.5, 2.0, 0.004, 2.3, '#D0652E', { id: rug });
    const tb = cyl(-1.45, F2 + 0.36, -10.5, 0.58, 0.06, '#7A4B2A', { seg: 18 }); cyl(-1.45, F2, -10.5, 0.4, 0.36, '#6B3F22', { seg: 14 }); box(-1.3, F2 + 0.42, -10.3, 0.18, 0.02, 0.06, '#2B2B30'); box(-1.65, F2 + 0.42, -10.7, 0.3, 0.012, 0.22, '#E8B9C8', { ry: 0.4 }); solid(-1.95, -11.0, -0.95, -10.0, F2, F2 + 0.5);
    const tv = box(-3.5, F2, -12.0, 0.5, 0.5, 1.2, '#7A4B2A'); box(-3.48, F2 + 0.5, -12.0, 0.52, 0.52, 0.72, '#3A3A40'); box(-3.215, F2 + 0.56, -12.0, 0.012, 0.4, 0.56, '#5F7C9A', { night: '#A8D0FF', emit: 1 }); solid(-3.8, -12.62, -3.22, -11.38, F2, F2 + 1.1);
    const MG = '#A8234E', MGd = '#8C1C40', ac = box(-3.2, F2, -9.6, 0.8, 0.4, 0.8, MG); box(-3.52, F2 + 0.4, -9.6, 0.2, 0.5, 0.8, MGd); for (const z of [-10.0, -9.2]) box(-3.2, F2, z, 0.8, 0.6, 0.16, MGd); solid(-3.62, -10.08, -2.8, -9.12, F2, F2 + 0.9);
    const fl = cyl(0.3, F2, -8.98, 0.14, 0.03, '#6F7178', { seg: 10 }); cyl(0.3, F2, -8.98, 0.015, 1.55, '#6F7178', { seg: 5 }); cyl(0.3, F2 + 1.5, -8.98, 0.2, 0.28, '#F3E7A6', { seg: 12, top: 0.6, night: '#FFF6C8', emit: 1 });
    picture(Facade(0.6, -11.9, 'w', F2), 0.9, 1.7, 1.1, 0.7, '#7A4B2A', '#8FC6A8'); for (const x of [-3.3, -0.52]) box(x + 0.06, F2 + 0.3, -8.78, 0.14, 2.9, 0.1, '#9A3B2A'); box(-1.85, F2 + 3.15, -8.78, 3.1, 0.1, 0.12, '#7A4B2A');
    room('Living room', -3.8, -13.05, 0.6, -7.9, F2); }
  // ---------- Gene's room (front right): bed, keyboard, the two narrow windows ----------
  { bed(2.7, -11.75, 3.75, -9.85, F2, 'n', '#7A4B2A', '#5FA85A', '#F4F1EA'); const kid = box(0.95, F2 + 0.72, -10.3, 0.34, 0.09, 1.1, '#2B2B30'); box(0.97, F2 + 0.81, -10.3, 0.22, 0.012, 1.0, '#F4F1EA', { id: kid }); for (let i = 0; i < 7; i++) box(0.92, F2 + 0.822, -10.72 + i * 0.14, 0.12, 0.012, 0.05, '#2B2B30', { id: kid }); for (const z of [-10.75, -9.85]) box(0.95, F2, z, 0.04, 0.72, 0.04, '#6F7178', { id: kid }); solid(0.75, -10.9, 1.15, -9.7, F2, F2 + 0.9);
    box(1.9, F2, -10.2, 1.4, 0.012, 1.6, '#3F6FA8'); const tc = box(3.3, F2, -9.2, 0.8, 0.45, 0.5, '#D8342C'); box(3.3, F2 + 0.45, -9.2, 0.84, 0.05, 0.54, '#B52A24'); solid(2.9, -9.45, 3.7, -8.95, F2, F2 + 0.5);
    const fg = Facade(3.8, -8.7, 'w', F2); picture(fg, 0.25, 1.5, 0.6, 0.8, '#2B2B30', '#F2C230'); picture(Facade(0.7, -8.7, 'e', F2), 0.3, 1.5, 0.7, 0.9, '#2B2B30', '#E86A4A'); cyl(2.2, F2, -11.3, 0.25, 0.4, '#C8362F', { seg: 12 }); cyl(2.2, F2 + 0.4, -11.3, 0.26, 0.03, '#F4F1EA', { seg: 12 });
    room("Gene's room", 0.7, -11.9, 3.8, -8.7, F2); }
  // ---------- Bob and Linda's room ----------
  { bed(-3.75, -16.0, -1.7, -14.3, F2, 'w', '#6B3F22', '#8C2F45', '#F4F1EA'); for (const z of [-16.4, -13.9]) { const id = box(-3.52, F2, z, 0.45, 0.5, 0.45, '#7A4B2A'); cyl(-3.52, F2 + 0.5, z, 0.06, 0.2, '#C29A45', { seg: 6 }); cyl(-3.52, F2 + 0.68, z, 0.15, 0.2, '#F3E7A6', { seg: 10, top: 0.6, night: '#FFF6C8', emit: 1 }); solid(-3.75, z - 0.23, -3.3, z + 0.23, F2, F2 + 0.6); }
    const dr = box(-0.25, F2, -16.52, 0.5, 0.95, 1.05, '#7A4B2A'); for (let i = 0; i < 3; i++) box(-0.51, F2 + 0.08 + i * 0.29, -16.52, 0.02, 0.24, 0.95, '#8A5A34'); solid(-0.5, -17.05, 0, -16.0, F2, F2 + 1); picture(Facade(0.1, -17.1, 'w', F2), 0.5, 1.2, 0.9, 0.9, '#C29A45', '#BFE3F2');
    const cl = Facade(-3.8, -13.15, 'n', F2); for (let i = 0; i < 4; i++) cl.box(-2.5 + i * 0.55, 0, 0.53, 2.1, 0, 0.04, '#E8DFC0'); box(-2.6, F2, -15.15, 1.5, 0.012, 2.4, '#C9A9C0');
    room("Bob and Linda's room", -3.8, -17.1, 0.1, -13.15, F2); }
  // ---------- bathroom ----------
  { const Wt = '#F4F1EA', tub = box(-3.42, F2, -18.55, 0.72, 0.55, 1.6, Wt); box(-3.42, F2 + 0.5, -18.55, 0.56, 0.06, 1.44, '#BFE3F2'); box(-3.04, F2 + 2.1, -18.55, 0.03, 0.03, 1.6, C.metal); box(-3.04, F2 + 0.6, -18.2, 0.02, 1.5, 0.85, '#F2D98A'); solid(-3.8, -19.36, -3.05, -17.74, F2, F2 + 0.7);
    cyl(-2.45, F2, -19.05, 0.2, 0.4, Wt, { seg: 12, top: 1.2 }); box(-2.45, F2 + 0.4, -19.05, 0.38, 0.05, 0.44, Wt); box(-2.45, F2 + 0.4, -19.33, 0.44, 0.48, 0.16, Wt); solid(-2.7, -19.42, -2.2, -18.8, F2, F2 + 0.9);
    const fb = Facade(-3.0, -17.2, 'n', F2); fb.box(-0.9, 0.75, 0.62, 0.16, 0, 0.44, Wt); fb.cyl(-0.59, 0, 0.22, 0.07, 0.75, Wt, { seg: 8 }); picture(fb, -0.9, 1.3, 0.62, 0.72, Wt, '#BFE3F2'); solid(-2.72, -17.66, -2.1, -17.2, F2, F2 + 1);
    box(-2.3, F2, -18.3, 0.7, 0.012, 0.5, '#E86A8A'); room('Bathroom', -3.8, -19.4, -1.55, -17.2, F2); }
  // ---------- kitchen: green cabinets, the family table with five chairs ----------
  { const GC = '#8DB58A', TOP = '#F3E7C0', Wt = '#F4F1EA', fnk = Facade(-3.8, -23.3, 's', F2), fwk = Facade(-3.8, -23.3, 'e', F2), cab = (f, u, w) => { const id = f.box(u, 0, w, 0.86, 0, 0.6, GC); f.box(u - 0.01, 0.86, w + 0.02, 0.05, 0, 0.63, TOP); for (let x = u + 0.04; x < u + w - 0.3; x += 0.5) f.box(x, 0.1, 0.44, 0.66, 0.6, 0.62, '#9CC49A'); };
    cab(fnk, 0, 2.55); cab(fwk, -2.4, 1.8); solid(-3.8, -23.3, -1.25, -22.67, F2, F2 + 1); solid(-3.8, -22.7, -3.17, -20.9, F2, F2 + 1);
    fnk.box(1.3, 0.83, 0.8, 0.1, 0.08, 0.52, '#C9D0D6'); fnk.cyl(1.7, 0.91, 0.1, 0.02, 0.2, C.metal, { seg: 6 }); for (const u of [0.05, 2.35]) { const id = fnk.box(u, 1.55, u ? 1.3 : 1.1, 0.85, 0, 0.34, GC); fnk.box(u + 0.04, 1.6, (u ? 1.3 : 1.1) - 0.08, 0.75, 0.34, 0.36, '#9CC49A'); }
    const st = fnk.box(2.6, 0, 0.72, 0.9, 0, 0.62, Wt); for (const [a, b] of [[0.16, 0.16], [0.56, 0.16], [0.16, 0.46], [0.56, 0.46]]) fnk.cyl(2.6 + a, 0.9, b, 0.09, 0.02, '#2B2B30', { seg: 10 }); fnk.box(2.6, 0.9, 0.72, 0.22, 0, 0.06, Wt, { id: st }); fnk.box(2.68, 0.2, 0.56, 0.5, 0.62, 0.64, '#3A3A40');
    const rf = fnk.box(3.42, 0, 0.74, 1.85, 0, 0.7, Wt); fnk.box(3.42, 1.28, 0.74, 0.02, 0.7, 0.71, '#C9D0D6'); fnk.box(3.48, 0.7, 0.04, 0.4, 0.7, 0.75, C.metal); fnk.box(3.48, 1.4, 0.04, 0.25, 0.7, 0.75, C.metal); solid(-1.22, -23.3, 0.4, -22.58, F2, F2 + 1.9);
    const tb = box(-1.75, F2 + 0.72, -21.15, 1.5, 0.05, 0.9, '#B58A55'); for (const [a, b] of [[-.66, -.36], [.66, -.36], [.66, .36], [-.66, .36]]) box(-1.75 + a, F2, -21.15 + b, 0.06, 0.72, 0.06, '#9A7445', { id: tb }); solid(-2.5, -21.6, -1.0, -20.7, F2, F2 + 0.8);
    for (const [x, z, r] of [[-2.2, -21.82, 0], [-1.3, -21.82, 0], [-2.2, -20.48, Math.PI], [-1.3, -20.48, Math.PI], [-0.75, -21.15, -Math.PI / 2]]) chair(x, z, F2, r, '#C9A55C');
    for (const [x, z] of [[-2.1, -21.2], [-1.4, -21.1]]) cyl(x, F2 + 0.77, z, 0.11, 0.015, Wt, { seg: 12 }); picture(Facade(0.4, -19.85, 'w', F2), -1.9, 1.5, 0.5, 0.6, '#C29A45', '#F4F1EA');
    room('Kitchen', -3.8, -23.3, 0.4, -19.5, F2); }
  // ---------- Tina's room: bed, desk, horse posters ----------
  { bed(2.7, -23.2, 3.75, -21.3, F2, 'n', '#C9A9C0', '#B77FC8', '#F4F1EA'); const ds = box(0.85, F2 + 0.7, -21.6, 0.6, 0.05, 1.1, '#C9A55C'); for (const z of [-22.1, -21.1]) box(0.85, F2, z, 0.56, 0.7, 0.05, '#B58A55', { id: ds }); chair(1.45, -21.6, F2, Math.PI / 2, '#C98FB5'); solid(0.55, -22.15, 1.15, -21.05, F2, F2 + 0.8);
    box(1.9, F2, -21.4, 1.3, 0.012, 1.7, '#9A6FB5'); const ft = Facade(3.8, -23.3, 'w', F2), hp = (f, u, v) => { picture(f, u, v, 0.7, 0.55, '#F4F1EA', '#F3D5E6'); f.box(u + 0.2, v + 0.2, 0.32, 0.14, 0.05, 0.056, '#8A5A34'); f.box(u + 0.46, v + 0.3, 0.1, 0.14, 0.05, 0.056, '#8A5A34'); for (const k of [0.22, 0.44]) f.box(u + k, v + 0.1, 0.04, 0.12, 0.05, 0.056, '#8A5A34'); };
    hp(ft, 2.2, 1.5); hp(Facade(0.5, -19.85, 'e', F2), 1.2, 1.5); const bk = box(1.9, F2, -20.05, 0.9, 1.2, 0.3, '#C9A9C0'); for (let i = 0; i < 3; i++) for (let x = 1.55; x < 2.25; x += 0.11) box(x, F2 + 0.08 + i * 0.38, -20.0, 0.08, rr(0.22, 0.3), 0.2, pick(['#D8342C', '#3F7FD0', '#F2C230', '#3FA65A', '#8A4BC0'])); solid(1.45, -20.2, 2.35, -19.85, F2, F2 + 1.3);
    room("Tina's room", 0.5, -23.3, 3.8, -19.85, F2); }
  // ---------- Louise's room: the converted closet, with Kuchi Kopi on the shelf ----------
  { bed(2.95, -19.72, 3.75, -17.9, F2, 'n', '#7A4B2A', '#E86A8A', '#F4F1EA'); const fl = Facade(2.45, -17.85, 'n', F2); fl.box(-0.45, 1.5, 0.45, 0.04, 0, 0.2, '#7A4B2A');
    const kk = fl.cyl(-0.23, 1.54, 0.1, 0.07, 0.14, '#9BE04A', { seg: 10, top: 0.7, night: '#C8FF8A', emit: 1 }); fl.sph(-0.23, 1.74, 0.1, 0.17, 0.16, 0.17, '#9BE04A', { id: kk, night: '#C8FF8A', emit: 1 });
    box(2.68, F2, -18.8, 0.4, 0.012, 0.9, '#F2C230'); room("Louise's room", 2.45, -19.75, 3.8, -17.85, F2); }
  // ---------- hallway ----------
  { const fh = Facade(0.2, -13.05, 'e', F2); for (const [u, c] of [[0.4, '#E8B98A'], [1.0, '#BFE3F2'], [2.9, '#F3D5E6'], [3.5, '#DDEFD2']]) picture(fh, u, 1.5, 0.42, 0.5, '#7A4B2A', c);
    const tb = box(1.9, F2, -19.5, 0.7, 0.72, 0.36, '#7A4B2A'); box(1.9, F2 + 0.72, -19.5, 0.2, 0.08, 0.16, '#C8362F'); solid(1.55, -19.7, 2.25, -19.3, F2, F2 + 0.8);
    for (const [x, z] of [[1.2, -14.5], [1.2, -18.5], [-1.6, -10.6], [-1.9, -21.2]]) cyl(x, C2 - 0.09, z, 0.22, 0.09, '#FFF3B0', { seg: 12, night: '#FFF6C8', emit: 1 });
    room('Hallway', 0.2, -19.75, SX, -11.9, F2); room('Hallway', -1.45, -19.4, 0.2, -17.2, F2); room('Hallway', SX, -17.75, 3.8, BOB.S1, F2); }
  INT = 0;
}
