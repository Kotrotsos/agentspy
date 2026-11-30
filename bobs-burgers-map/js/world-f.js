'use strict';
/* Inside Bob's Burgers, ground floor and basement. Interior runs x -3.8..3.8, z -23.3 (alley) .. -8.7 (street).
   Layout follows the show's dining-room stills: counter and stools running front to back, booths on the door side,
   and the wall behind the counter carrying the porthole door, the pass-through to the grill and the Burger of the Day board. */
const IC = { IN: '#F4EFC2', BL: '#2F5FAE', ST: '#E9DFA8', KT: '#F6ECB0', RR: '#474B55', SG: '#D9D2B8', BS: '#8E9096', LV: '#EBDD8E', GE: '#8DB6D9', OR: '#B8ACC8', BA: '#EDE8D8', AK: '#F0E3A0', TI: '#F4B6C6', LO: '#D2BDE6', CEIL: '#F7F4DC', STEEL: '#B9C0C6' };
const BURGERS = ['Topless the Morning to You Burger', 'New Bacon-ings Burger', 'Foot Feta-ish Burger', 'Poutine on the Ritz Burger', 'Chard to a Crisp Burger', 'Kales from the Crypt Burger', 'Rest in Peas Burger', 'Bet It All on Black Garlic Burger', 'Baby You Can Chive My Car Burger'];
DYN.burgerIdx = 0;
function band(f, v, h, spans, color, d) { const id = newId(); for (const [a, b] of spans) f.box(a, v, b - a, h, 0, d || 0.015, color, { id }); }
function picture(f, u, v, w, h, frame, fill, o) { const id = f.box(u, v, w, h, 0, 0.04, frame); f.box(u + 0.06, v + 0.06, w - 0.12, h - 0.12, 0.04, 0.05, fill, o); return id; }
function shelfUnit(f, u, w, h, n, col, stuff) { // open shelving against a wall, stocked with boxes and tins
  const id = newId(); for (const k of [u, u + w - 0.05]) f.box(k, 0, 0.05, h, 0, 0.42, col, { id }); for (let i = 0; i <= n; i++) { const v = 0.12 + i * (h - 0.2) / n; f.box(u, v, w, 0.04, 0, 0.42, col, { id }); if (i < n) for (let x = u + 0.12; x < u + w - 0.3; x += rr(0.3, 0.5)) { const s = rr(0.18, 0.32); rnd() < 0.6 ? f.box(x, v + 0.04, s, rr(0.16, 0.3), 0.06, 0.36, pick(stuff)) : f.cyl(x + 0.1, v + 0.04, 0.2, 0.09, rr(0.16, 0.26), pick(stuff), { seg: 8 }); } }
  const a = f.pt(u, 0, 0), b = f.pt(u + w, 0, 0.42); solid(a[0], a[2], b[0], b[2], a[1], a[1] + h);
}

function buildBobsInside() {
  INT = 1; const { F1, C1, F2, FB, SX } = BOB, G = C.bobG, w = BOB.wid, K = IC, t = 0.2, W = (o) => iwall(Object.assign({ t: 0.1 }, o));
  // ---------- outer shell, one skin green outside, the other painted per room ----------
  const sh = (x0, z0, x1, z1, y0, y1, inner, open, outFirst) => iwall(Object.assign({ x0, z0, x1, z1, y0, y1, t, open }, outFirst ? { ca: G, ida: w, cb: inner, extA: 1 } : { ca: inner, cb: G, idb: w, extB: 1 }));
  sh(-4, -8.6, 2.2, -8.6, -0.05, F2, K.IN, [[-3.53, -2.37, F1, 3.34], [-1.88, 1.88, 0.86, 3.38]]); sh(2.2, -8.6, 4, -8.6, -0.05, F2, K.ST, [[2.35, 3.47, F1, 3.48]]);
  sh(-4, -8.6, 0.65, -8.6, F2, 9.4, K.LV, [[-3.3, -0.4, F2, 9.25]]); sh(0.65, -8.6, 4, -8.6, F2, 9.4, K.GE, [[0.8, 1.56, 6.56, 8.28], [2.44, 3.2, 6.56, 8.28]]);
  for (const [z0, z1, c] of [[-16.45, -8.5, K.IN], [-19.05, -16.45, K.RR], [-23.5, -19.05, K.SG]]) sh(-3.9, z0, -3.9, z1, -0.05, F2, c, null, true);
  for (const [z0, z1, c] of [[-13.1, -8.5, K.LV], [-17.15, -13.1, K.OR], [-19.45, -17.15, K.BA], [-23.5, -19.45, K.AK]]) sh(-3.9, z0, -3.9, z1, F2, 9.4, c, null, true);
  for (const [z0, z1, c] of [[-12.9, -8.5, K.ST], [-23.5, -12.9, K.KT]]) sh(3.9, z0, 3.9, z1, -0.05, F2, c);
  for (const [z0, z1, c] of [[-11.95, -8.5, K.GE], [-17.8, -11.95, K.LV], [-19.8, -17.8, K.LO], [-23.5, -19.8, K.TI]]) sh(3.9, z0, 3.9, z1, F2, 9.4, c);
  sh(-4, -23.4, 0.15, -23.4, -0.05, F2, K.SG, null, true); sh(0.15, -23.4, 4, -23.4, -0.05, F2, K.KT, [[2.05, 3.05, F1, 2.37]], true);
  sh(-4, -23.4, 0.45, -23.4, F2, 9.4, K.AK, [[-2.55, -1.55, 6.3, 8.4]], true); sh(0.45, -23.4, 4, -23.4, F2, 9.4, K.TI, [[2.05, 3.05, 6.3, 8.4]], true);
  for (const [x0, z0, x1, z1, of] of [[-3.9, -23.5, -3.9, -16.5, 1], [3.9, -23.5, 3.9, -16.5, 0], [-4, -23.4, 4, -23.4, 1], [-4, -16.5, 4, -16.5, 0]]) iwall({ x0, z0, x1, z1, y0: FB - 0.1, y1: -0.05, t, ca: of ? '#6F6A60' : K.BS, cb: of ? K.BS : '#6F6A60' });
  // ---------- slabs: foundation, floor over the basement, ceilings ----------
  box(0, -1.0, -12.5, 8, 0.68, 8, '#7A7468', { emit: 0 }); box(0, -0.32, -12.5, 8, F1 + 0.3, 8, '#6F6A60'); box(0, -0.25, -19.35, 8, F1 + 0.23, 5.7, '#8A8C92'); box(2.05, -0.25, -22.85, 3.9, F1 + 0.23, 1.3, '#8A8C92');
  floorAt(-4, -22.2, 4, -8.5, F1); floorAt(0.1, -23.5, 4, -22.2, F1);
  box(-0.82, C1, -12.55, 5.96, 0.12, 7.7, K.CEIL); box(0, C1, -19.87, 7.6, 0.12, 6.86, K.CEIL);
  const fin = (x0, z0, x1, z1, col, id) => box((x0 + x1) / 2, F1 - 0.02, (z0 + z1) / 2, x1 - x0, 0.022, z1 - z0, col, { id });
  fin(-3.8, -16.4, 2.15, -8.7, '#A9CBA0'); fin(-3.53, -8.7, -2.37, -8.5, C.silver);
  const kf = newId(), TC = '#B8694A'; fin(2.25, -16.5, 3.8, -12.9, TC, kf); fin(-1.8, -19.0, 3.8, -16.5, TC, kf); fin(0.2, -23.3, 3.8, -19.0, TC, kf); fin(2.05, -23.5, 3.05, -23.3, C.silver);
  fin(-3.8, -19.0, -1.9, -16.5, '#2E3138'); { const id = newId(); fin(-3.8, -20.7, 0.1, -19.1, '#B9B4A6', id); fin(-3.8, -22.1, -1.65, -20.7, '#B9B4A6', id); } fin(-1.55, -22.1, 0.1, -20.75, '#C9D3D6'); fin(2.25, -9.3, 3.8, -8.5, '#A9743E');
  // ---------- partitions ----------
  W({ x0: 2.2, x1: 2.2, z0: -12.9, z1: -8.7, y0: F1, y1: F2, ca: K.IN, cb: K.ST });
  W({ x0: 2.2, x1: 2.2, z0: -16.45, z1: -12.9, y0: F1, y1: F2, ca: K.IN, cb: K.KT, open: [[-15.95, -15.05, F1, 2.25, K.BL], [-14.6, -13.0, 1.22, 2.25, K.BL]] });
  W({ x0: 2.25, x1: 3.8, z0: -12.9, z1: -12.9, y0: F1, y1: stairY(-12.9) - 0.1, ca: K.KT, cb: K.ST });
  W({ x0: -3.8, x1: -1.85, z0: -16.45, z1: -16.45, y0: F1, y1: C1, ca: K.RR, cb: K.IN, open: [[-3.3, -2.45, F1, 2.25, K.BL]] }); W({ x0: -1.85, x1: 2.2, z0: -16.45, z1: -16.45, y0: F1, y1: C1, ca: K.KT, cb: K.IN });
  W({ x0: -1.85, x1: -1.85, z0: -19.05, z1: -16.5, y0: F1, y1: C1, ca: K.RR, cb: K.KT }); W({ x0: -3.8, x1: -1.85, z0: -19.05, z1: -19.05, y0: F1, y1: C1, ca: K.SG, cb: K.RR }); W({ x0: -1.85, x1: 0.15, z0: -19.05, z1: -19.05, y0: F1, y1: C1, ca: K.SG, cb: K.KT });
  W({ x0: 0.15, x1: 0.15, z0: -23.3, z1: -19.05, y0: F1, y1: C1, ca: K.SG, cb: K.KT, open: [[-23.2, -22.3, F1, 2.25, '#C9C2A6'], [-21.6, -20.8, F1, 2.25, '#C9C2A6'], [-20.6, -19.7, F1, 2.25, '#C9C2A6']] });
  W({ x0: -1.6, x1: -1.6, z0: -22.15, z1: -20.7, y0: F1, y1: C1, ca: K.SG, cb: K.SG }); W({ x0: -1.6, x1: 0.15, z0: -20.7, z1: -20.7, y0: F1, y1: C1, ca: K.SG, cb: K.SG });
  W({ x0: -3.8, x1: 0.15, z0: -22.15, z1: -22.15, y0: F1, y1: C1, ca: K.SG, cb: K.SG }); W({ x0: -3.2, x1: 3.8, z0: -22.15, z1: -22.15, y0: FB, y1: -0.25, ca: K.BS, cb: K.BS });
  door(2.2, F1, -15.95, -Math.PI / 2, -0.12, 0.9, 2.1, 'port', '#C8362F'); door(-3.3, F1, -16.45, 0, 1.45, 0.85, 2.1, 'panel', '#A8322C', { cols: 1, rows: 2, panel: '#96271F' });
  door(0.15, F1, -19.7, Math.PI / 2, Math.PI - 0.12, 0.9, 2.1, 'panel', '#B9B4A6', { cols: 1, rows: 2 }); door(0.15, F1, -22.3, Math.PI / 2, 0.12, 0.9, 2.1, 'panel', '#B9B4A6', { cols: 1, rows: 2 }); door(0.15, F1, -20.8, Math.PI / 2, Math.PI - 0.12, 0.8, 2.1, 'panel', '#B9B4A6', { cols: 1, rows: 2 });

  // ---------- dining room ----------
  const fw = Facade(-3.8, -8.7, 'e'), fe = Facade(2.15, -16.4, 'w'), fn = Facade(-3.8, -16.4, 's'), ff = Facade(2.15, -8.7, 'n'), BL = K.BL;
  for (const [f, sp, lo] of [[fw, [[0, 7.7]]], [fe, [[0, 7.7]], [[0, 0.38], [1.42, 7.7]]], [fn, [[0, 5.95]], [[0, 0.43], [1.42, 5.95]]], [ff, [[0, 5.9]], [[0, 0.2], [4.1, 4.45], [5.75, 5.9]]]]) { band(f, 3.86, 0.34, sp, BL); if (f === fe) band(f, F1, 0.14, lo, BL); else { band(f, F1, 0.97, lo || sp, '#5578C8', 0.02); band(f, 1.12, 0.09, lo || sp, BL, 0.035); } }
  ff.win(0.27, 0.86, 3.76, 2.52, { fr: BL, ft: 0.14, open: true, out: 0.06 }); ff.win(4.52, F1, 1.16, 2.57, { fr: '#8E959B', ft: 0.1, open: true, out: 0.05 }); ff.win(4.52, 2.84, 1.16, 0.5, { fr: '#8E959B', ft: 0.1, open: true, out: 0.05 });
  // booths along the door-side wall: red tufted benches, yellow bases, cream tables
  const RED = '#D8292B', YW = '#E3B94F', bz = [-10.95, -12.7, -14.45], back = z => { for (let i = 0; i < 4; i++) box(-3.65 + i * 0.3, F1 + 0.44, z, 0.29, 0.8, 0.11, RED); box(-3.2, F1, z, 1.2, 0.44, 0.12, YW); };
  back(bz[0] + 0.9); bz.forEach((zc, k) => {
    for (const s of [-1, 1]) { box(-3.2, F1, zc + s * 0.62, 1.2, 0.3, 0.44, YW); box(-3.2, F1 + 0.3, zc + s * 0.62, 1.2, 0.15, 0.46, RED); }
    back(zc - 0.875); const tid = box(-3.2, F1 + 0.72, zc, 1.1, 0.05, 0.62, '#F3E7A6'); cyl(-3.15, F1, zc, 0.05, 0.72, C.metal, { seg: 8 }); cyl(-3.15, F1, zc, 0.22, 0.03, C.metal, { seg: 10 });
    cyl(-3.6, F1 + 0.77, zc - 0.12, 0.035, 0.16, '#D62B2B', { seg: 8, top: 0.5 }); cyl(-3.6, F1 + 0.77, zc + 0.02, 0.035, 0.16, '#F2C230', { seg: 8, top: 0.5 }); box(-3.58, F1 + 0.77, zc + 0.17, 0.1, 0.1, 0.07, '#F4F1EA');
    solid(-3.8, zc - 0.93, -2.6, zc + 0.93, F1, F1 + 1.3);
  });
  // counter with slatted front, six stools, the return with the register
  { const top = '#EBCB6B', body = '#C9A55C', tid = box(0.4, F1 + 1.0, -12.75, 0.82, 0.06, 4.95, top); box(0.425, F1, -12.75, 0.65, 1.0, 4.9, body); box(1.45, F1 + 1.0, -10.6, 1.4, 0.06, 0.66, top, { id: tid }); box(1.45, F1, -10.6, 1.4, 1.0, 0.6, body);
    for (let z = -15.13; z < -10.35; z += 0.15) box(0.09, F1 + 0.08, z, 0.03, 0.86, 0.11, '#D8B872'); for (let x = 0.83; x < 2.1; x += 0.15) box(x, F1 + 0.08, -10.29, 0.11, 0.86, 0.03, '#D8B872');
    solid(0.0, -15.23, 0.82, -10.27, F1, F1 + 1.1); solid(0.75, -10.93, 2.15, -10.27, F1, F1 + 1.1);
    for (let i = 0; i < 6; i++) { const z = -10.95 - i * 0.78, id = cyl(-0.32, F1, z, 0.2, 0.03, C.metal, { seg: 12 }); cyl(-0.32, F1, z, 0.035, 0.68, C.metal, { seg: 8, id }); cyl(-0.32, F1 + 0.66, z, 0.2, 0.04, C.metal, { seg: 14, id }); cyl(-0.32, F1 + 0.7, z, 0.21, 0.09, '#D62B2B', { seg: 14 }); solid(-0.5, z - 0.18, -0.14, z + 0.18, F1, F1 + 0.8); }
    for (const z of [-11.5, -13.0, -14.5]) { cyl(0.3, F1 + 1.06, z, 0.035, 0.17, '#D62B2B', { seg: 8, top: 0.5 }); cyl(0.3, F1 + 1.06, z + 0.11, 0.035, 0.17, '#F2C230', { seg: 8, top: 0.5 }); box(0.32, F1 + 1.06, z - 0.16, 0.1, 0.11, 0.08, '#F4F1EA'); cyl(0.5, F1 + 1.06, z - 0.05, 0.025, 0.08, '#F4F1EA', { seg: 6 }); }
    const rid = box(1.5, F1 + 1.06, -10.6, 0.5, 0.2, 0.42, '#7C93B5'); box(1.5, F1 + 1.26, -10.68, 0.5, 0.2, 0.2, '#6A82A6', { id: rid }); box(1.5, F1 + 1.27, -10.5, 0.36, 0.03, 0.16, '#DCE3EC'); box(1.5, F1 + 1.46, -10.68, 0.26, 0.1, 0.05, '#2A3340', { night: '#8FE3A0', emit: 1 }); }
  // back cabinet with the coffee machine, under the board
  { const id = box(1.93, F1, -12.95, 0.44, 0.9, 3.9, '#6F86A6'); box(1.93, F1 + 0.9, -12.95, 0.48, 0.05, 3.94, '#8FA3BF'); for (let z = -14.55; z < -11.1; z += 0.65) box(1.705, F1 + 0.12, z, 0.02, 0.66, 0.56, '#7C93B5'); solid(1.7, -14.92, 2.15, -10.98, F1, F1 + 1);
    const ss = box(1.93, F1 + 0.95, -14.68, 0.42, 0.72, 0.4, '#C9D0D6'); box(1.715, F1 + 1.42, -14.68, 0.02, 0.2, 0.34, '#4F86C6'); for (const z of [-14.78, -14.58]) box(1.69, F1 + 1.2, z, 0.06, 0.12, 0.05, '#70777E', { id: ss }); box(1.7, F1 + 0.98, -14.68, 0.1, 0.03, 0.34, '#8E959B', { id: ss });
    box(1.93, F1 + 0.95, -12.5, 0.3, 0.06, 0.34, '#2B2B30'); cyl(1.93, F1 + 1.01, -12.5, 0.1, 0.16, '#7A4B2A', { seg: 10, top: 0.8 }); box(1.99, F1 + 0.95, -12.24, 0.16, 0.34, 0.14, '#2B2B30'); for (const z of [-11.6, -11.45, -11.3]) cyl(1.95, F1 + 0.95, z, 0.045, 0.1, '#F4F1EA', { seg: 8 }); }
  // the wall behind the counter (u runs from the back corner toward the street)
  fe.box(1.7, 1.12, 1.8, 0.05, -0.2, 0.28, K.STEEL); fe.cyl(3.2, 1.17, 0.12, 0.07, 0.12, '#D9B24A', { seg: 8 });
  { const id = newId(); for (const v of [2.55, 2.95]) fe.box(0.5, v, 1.1, 0.04, 0, 0.22, '#F4F1EA', { id }); for (let i = 0; i < 6; i++) fe.cyl(0.62 + i * 0.17, 2.59, 0.11, 0.055, 0.12, pick(['#F4F1EA', '#BFE3F2', '#F4F1EA']), { seg: 8 }); for (let i = 0; i < 5; i++) fe.cyl(0.66 + i * 0.2, 2.99, 0.11, 0.06, 0.15, '#DCEBF2', { seg: 8 }); }
  picture(fe, 3.62, 1.9, 0.42, 0.56, '#F4F1EA', '#F4F1EA'); fe.box(3.72, 2.12, 0.22, 0.07, 0.05, 0.055, '#D62B2B'); fe.box(3.795, 2.05, 0.07, 0.22, 0.05, 0.055, '#D62B2B');
  picture(fe, 4.14, 1.86, 0.42, 0.6, '#F4F1EA', '#DDEFD2'); fe.box(4.22, 2.3, 0.26, 0.06, 0.05, 0.055, '#3FA65A');
  { const id = fe.box(4.75, 1.45, 1.25, 1.7, 0, 0.06, '#C8362F'); DYN.burgerTex = mkTex(1.1, 1.55, (x, cw, ch) => {
      x.fillStyle = '#3A3F46'; x.fillRect(0, 0, cw, ch); const F2c = '"Pacifico", "Comic Sans MS", cursive';
      txt(x, 'BURGER', cw / 2, ch * 0.1, { size: ch * 0.11, fill: '#F4F1EA', fam: F.caps, maxW: cw * 0.8 }); txt(x, 'of the day', cw / 2, ch * 0.2, { size: ch * 0.075, fill: '#F4F1EA', fam: F2c });
      x.strokeStyle = '#F4F1EA'; x.lineWidth = ch * 0.008; x.beginPath(); x.moveTo(cw * 0.15, ch * 0.27); x.lineTo(cw * 0.85, ch * 0.27); x.stroke();
      const words = BURGERS[DYN.burgerIdx].toUpperCase().split(' '), lines = []; let ln = ''; for (const wd of words) { if ((ln + ' ' + wd).trim().length > 11 && ln) { lines.push(ln); ln = wd; } else ln = (ln + ' ' + wd).trim(); } lines.push(ln);
      lines.forEach((l, i) => txt(x, l, cw / 2, ch * (0.37 + i * 0.105), { size: ch * 0.085, fill: '#F4F1EA', fam: F.ui, weight: 600, maxW: cw * 0.86 })); txt(x, '$5.95', cw / 2, ch * 0.9, { size: ch * 0.1, fill: '#F4F1EA', fam: F.ui, weight: 700 });
    }); DYN.burgerSign = fe.sign(4.825, 1.525, 1.1, 1.55, 0.065, DYN.burgerTex, { id, glow: 0.9 }); }
  picture(fe, 6.35, 1.95, 0.6, 0.72, '#2F5FAE', '#8FCBEA'); fe.box(6.52, 2.25, 0.26, 0.1, 0.05, 0.056, '#C98A4B'); fe.box(6.52, 2.35, 0.26, 0.05, 0.05, 0.056, '#7A4B2A');
  fe.box(7.3, 3.3, 0.36, 0.5, 0, 0.3, '#3A3A40'); fe.cyl(7.48, 3.45, 0.3, 0.1, 0.02, '#1E1E22', { seg: 10 }); fe.box(0.05, 3.2, 0.6, 0.45, 0.05, 0.5, '#2B2B30'); fe.box(0.1, 3.25, 0.5, 0.35, 0.5, 0.51, '#5F7C9A', { night: '#A8D0FF', emit: 1 });
  fn.sign(1.52, 1.5, 0.32, 0.36, 0.012, mkTex(0.32, 0.36, (x, cw, ch) => { plate(x, cw, ch, K.BL, '#F4F1EA', ch * 0.05); x.fillStyle = '#F4F1EA'; for (const [cx, skirt] of [[0.3, 0], [0.7, 1]]) { x.beginPath(); x.arc(cw * cx, ch * 0.25, ch * 0.08, 0, 7); x.fill(); x.beginPath(); if (skirt) { x.moveTo(cw * cx, ch * 0.36); x.lineTo(cw * (cx + 0.17), ch * 0.72); x.lineTo(cw * (cx - 0.17), ch * 0.72); } else x.rect(cw * (cx - 0.1), ch * 0.37, cw * 0.2, ch * 0.36); x.fill(); x.fillRect(cw * (cx - 0.08), ch * 0.7, cw * 0.06, ch * 0.2); x.fillRect(cw * (cx + 0.02), ch * 0.7, cw * 0.06, ch * 0.2); } }));
  fw.sign(1.65, 2.05, 0.9, 0.9, 0.012, mkTex(0.9, 0.9, (x, cw, ch) => { x.fillStyle = K.IN; x.fillRect(0, 0, cw, ch); x.strokeStyle = '#F2C230'; x.lineWidth = ch * 0.045; x.lineCap = 'round'; for (const [y, r] of [[0.3, 0.2], [0.72, 0.1]]) { x.beginPath(); x.ellipse(cw / 2, ch * y, cw * 0.36, ch * r, 0, y < 0.5 ? Math.PI : 0, y < 0.5 ? 2 * Math.PI : Math.PI); x.closePath(); x.stroke(); } txt(x, 'BURGERS', cw / 2, ch * 0.5, { size: ch * 0.2, fill: '#2F5FAE', fam: F.caps, maxW: cw * 0.72 }); }));
  { const id = fw.box(2.9, 1.72, 1.3, 1.5, 0, 0.04, K.BL); fw.sign(2.95, 1.77, 1.2, 1.4, 0.045, mkTex(1.2, 1.4, (x, cw, ch) => { x.fillStyle = '#F7F5EA'; x.fillRect(0, 0, cw, ch); [['REGULAR', '$5.00'], ['SPECIAL', '$5.95'], ['CHEESE', 'ADD .50'], ['FRIES', '$2.00'], ['SIDE SALAD', '$2.50'], ['SOFT DRINK', '$2.00'], ['BEER', '$4.00']].forEach(([a, b], i) => { const y = ch * (0.1 + i * 0.133); txt(x, a, cw * 0.08, y, { size: ch * 0.075, fill: K.BL, fam: F.ui, weight: 700, align: 'left', maxW: cw * 0.52 }); txt(x, b, cw * 0.93, y, { size: ch * 0.075, fill: K.BL, fam: F.ui, weight: 700, align: 'right', maxW: cw * 0.32 }); }); }), { id }); }
  for (const z of [-11.4, -12.8, -14.2]) { const id = cyl(0.4, C1 - 1.0, z, 0.012, 1.0, '#2B2B30', { seg: 5 }); cyl(0.4, C1 - 1.28, z, 0.3, 0.26, K.BL, { seg: 14, top: 0.3 }); cyl(0.4, C1 - 1.3, z, 0.27, 0.03, '#FFF3B0', { seg: 14, night: '#FFF6C8', emit: 1 }); }
  room('Dining room', -3.8, -16.4, 0.0, -8.7, F1); room('Behind the counter', 0.0, -16.4, 2.15, -8.7, F1);

  // ---------- grill alcove (under the apartment stairs) and kitchen ----------
  { const S = K.STEEL, id = box(2.58, F1, -13.8, 0.62, 0.86, 1.5, S); box(2.58, F1 + 0.86, -13.8, 0.64, 0.06, 1.5, '#3C3F45'); for (let i = 0; i < 4; i++) box(2.9, F1 + 0.62, -14.4 + i * 0.4, 0.03, 0.07, 0.07, '#2B2B30', { id });
    for (const [x, z] of [[2.5, -14.2], [2.66, -13.85], [2.5, -13.5]]) { cyl(x, F1 + 0.92, z, 0.075, 0.035, '#7A4B2A', { seg: 10 }); } box(2.68, F1 + 0.92, -14.35, 0.1, 0.012, 0.3, '#DCE3EC');
    box(2.62, 2.35, -13.8, 0.72, 0.5, 1.6, S); box(2.62, 2.85, -13.8, 0.4, 0.3, 0.9, '#9AA2A9'); solid(2.25, -14.56, 2.9, -13.04, F1, F1 + 1);
    box(2.5, F1 + 0.9, -14.82, 0.45, 0.04, 0.4, S); cyl(2.5, F1, -14.82, 0.03, 0.9, S, { seg: 6 }); for (let i = 0; i < 3; i++) cyl(2.42 + i * 0.09, F1 + 0.94, -14.82, 0.06, 0.05, '#E8B56A', { seg: 10 }); }
  const fk = Facade(3.8, -23.8, 'w', BOB.F1); // kitchen east wall, u from the alley toward the street
  { const S = K.STEEL, id = fk.box(3.1, 0, 2.5, 0.88, 0, 0.7, S); fk.box(3.05, 0.88, 2.6, 0.05, 0, 0.74, '#DCE3EC'); for (let i = 0; i < 4; i++) fk.box(3.18 + i * 0.6, 0.12, 0.5, 0.62, 0.7, 0.72, '#A8B0B6'); const a = fk.pt(3.05, 0, 0), b = fk.pt(5.65, 0, 0.74); solid(a[0], a[2], b[0], b[2], F1, F1 + 1);
    fk.box(3.3, 0.93, 0.5, 0.03, 0.2, 0.55, '#C98A4B'); for (let i = 0; i < 4; i++) fk.cyl(4.2 + i * 0.18, 0.93, 0.35, 0.07, 0.03, i % 2 ? '#D62B2B' : '#7FB85A', { seg: 8 }); fk.box(5.0, 0.93, 0.4, 0.28, 0.2, 0.5, '#DCE3EC');
    const sid = newId(); for (const v of [1.7, 2.2]) fk.box(3.15, v, 2.4, 0.04, 0, 0.35, S, { id: sid }); for (let x = 3.3; x < 5.3; x += 0.34) fk.cyl(x, 1.74, 0.18, 0.1, rr(0.18, 0.3), pick(['#D62B2B', '#F2C230', '#F4F1EA', '#7FB85A']), { seg: 8 }); for (let x = 3.3; x < 5.3; x += 0.5) fk.box(x, 2.24, 0.34, 0.26, 0.04, 0.3, pick(['#B58A55', '#C9A55C']));
    const fr = fk.box(5.85, 0, 0.75, 0.86, 0, 0.66, S); fk.box(5.9, 0.86, 0.3, 0.1, 0.06, 0.6, '#3C3F45'); fk.box(6.25, 0.86, 0.3, 0.1, 0.06, 0.6, '#3C3F45'); fk.box(5.85, 0.9, 0.75, 0.4, 0, 0.08, S, { id: fr }); const c = fk.pt(5.85, 0, 0), d = fk.pt(6.6, 0, 0.66); solid(c[0], c[2], d[0], d[2], F1, F1 + 1);
    const rf = fk.box(1.05, 0, 1.3, 2.05, 0, 0.75, S); fk.box(1.69, 0.1, 0.02, 1.85, 0.75, 0.76, '#8E959B'); for (const u of [1.6, 1.76]) fk.box(u, 0.9, 0.04, 0.5, 0.75, 0.8, '#70777E'); const e = fk.pt(1.05, 0, 0), g = fk.pt(2.35, 0, 0.75); solid(e[0], e[2], g[0], g[2], F1, F1 + 2.1); }
  { const S = K.STEEL, id = box(1.55, F1 + 0.84, -19.9, 0.95, 0.05, 2.0, S); for (const [a, b] of [[-.4, -.9], [.4, -.9], [.4, .9], [-.4, .9]]) box(1.55 + a, F1, -19.9 + b, 0.05, 0.84, 0.05, S, { id }); box(1.55, F1 + 0.25, -19.9, 0.9, 0.03, 1.9, S, { id }); solid(1.07, -20.9, 2.03, -18.9, F1, F1 + 0.95);
    box(1.55, F1 + 0.89, -20.4, 0.5, 0.03, 0.36, '#E3C99A'); cyl(1.4, F1 + 0.89, -19.6, 0.16, 0.14, '#DCE3EC', { seg: 12 }); for (let i = 0; i < 3; i++) cyl(1.75, F1 + 0.89, -19.3 - i * 0.2, 0.07, 0.06, '#E8B56A', { seg: 10 }); box(1.55, F1 + 0.28, -19.6, 0.5, 0.3, 0.5, '#B58A55'); }
  { const fs = Facade(0.1, -16.5, 'n', F1), S = K.STEEL, id = fs.box(0.2, 0, 1.6, 0.9, 0, 0.62, S); for (let i = 0; i < 3; i++) fs.box(0.26 + i * 0.5, 0.62, 0.46, 0.3, 0.06, 0.56, '#7E868C'); fs.box(0.2, 0.9, 1.6, 0.35, 0, 0.05, S, { id }); for (const u of [0.5, 1.5]) fs.box(u, 1.0, 0.04, 0.2, 0.05, 0.3, '#70777E'); const a = fs.pt(0.2, 0, 0), b = fs.pt(1.8, 0, 0.62); solid(a[0], a[2], b[0], b[2], F1, F1 + 1);
    shelfUnit(Facade(-1.8, -16.6, 'e', F1), 0.1, 2.0, 2.0, 4, S, ['#B58A55', '#F4F1EA', '#D62B2B', '#F2C230', '#7FB85A']); Facade(0.2, -19.0, 'e').disc(1.15, 2.85, 0, 0.2, 0.04, '#2B2B30'); Facade(0.2, -19.0, 'e').disc(1.15, 2.85, 0.04, 0.17, 0.01, '#F4F1EA');
    const mb = cyl(3.45, F1, -22.9, 0.2, 0.32, '#F2C230', { seg: 10, top: 1.15 }); cyl(3.45, F1, -22.9, 0.025, 1.4, '#B58A55', { seg: 5, rz: 0.15 }); }
  { const fp = Facade(-1.8, -19.0, 's', F1), id = fp.box(0.3, 2.05, 1.5, 0.04, 0.02, 0.1, '#70777E'); for (let i = 0; i < 4; i++) { fp.box(0.5 + i * 0.36, 1.78, 0.02, 0.27, 0.05, 0.07, '#70777E', { id }); fp.disc(0.51 + i * 0.36, 1.62, 0.03, 0.13 + (i % 2) * 0.03, 0.05, i % 2 ? '#3C3F45' : '#9AA2A9'); }
    const ph = Facade(3.8, -16.5, 'w', F1).box(0.3, 1.25, 0.2, 0.34, 0, 0.09, '#E8DFC0'); }
  room('Grill', 2.25, -16.5, 3.8, -12.9, F1); room('Kitchen', -1.8, -19.0, 3.8, -16.5, F1); room('Kitchen', 0.2, -23.3, 3.8, -19.0, F1);

  // ---------- restroom, storage ----------
  { const Wt = '#F4F1EA', id = cyl(-3.3, F1, -18.45, 0.21, 0.4, Wt, { seg: 12, top: 1.2 }); box(-3.3, F1 + 0.4, -18.45, 0.4, 0.05, 0.46, Wt); box(-3.3, F1 + 0.4, -18.82, 0.46, 0.5, 0.2, Wt); solid(-3.55, -18.95, -3.05, -18.2, F1, F1 + 1);
    const fr = Facade(-1.9, -19.0, 'w', F1); fr.box(0.8, 0.78, 0.6, 0.16, 0, 0.42, Wt); fr.cyl(1.1, 0.15, 0.2, 0.06, 0.63, Wt, { seg: 8 }); fr.cyl(1.1, 0.94, 0.08, 0.02, 0.14, C.metal, { seg: 6 }); picture(fr, 0.8, 1.3, 0.6, 0.75, C.metal, '#BFE3F2'); fr.box(1.6, 1.25, 0.24, 0.3, 0, 0.14, Wt);
    cyl(-2.2, F1, -18.7, 0.16, 0.32, '#6F7178', { seg: 8 }); box(-2.85, C1 - 0.06, -17.7, 0.5, 0.06, 0.5, '#FFF3B0', { night: '#FFF6C8', emit: 1 }); room('Restroom', -3.8, -19.0, -1.9, -16.5, F1); }
  { const St = ['#B58A55', '#C9A55C', '#F4F1EA', '#D62B2B', '#9AA2A9']; shelfUnit(Facade(-3.8, -19.2, 'e', F1), 0.1, 2.7, 2.2, 4, '#8E959B', St); shelfUnit(Facade(0.1, -19.1, 'n', F1), 0.5, 2.6, 2.2, 4, '#8E959B', St);
    for (const [x, z, s] of [[-2.3, -21.7, 0.6], [-2.95, -21.75, 0.5], [-2.35, -21.7, 0.45]]) box(x, F1 + (s === 0.45 ? 0.6 : 0), z, s, s, s, '#B58A55'); solid(-3.25, -22.05, -1.95, -21.4, F1, F1 + 1.1);
    box(-2.6, C1 - 0.06, -20.0, 0.4, 0.06, 0.4, '#FFF3B0', { night: '#FFF6C8', emit: 1 }); room('Storage', -3.8, -20.7, 0.1, -19.1, F1); room('Storage', -3.8, -22.1, -1.65, -20.7, F1); }
  // employee restroom, off the kitchen: beige walls, pedestal sink and mirror, towel dispenser, first-aid box (as in "Manic Pixie Crap Show")
  { const Wt = '#F4F1EA', fs = Facade(-1.55, -22.1, 's', F1), fa = Facade(0.1, -20.75, 'n', F1), id = cyl(-1.1, F1, -21.42, 0.2, 0.4, Wt, { seg: 12, top: 1.2 }); box(-1.1, F1 + 0.4, -21.42, 0.44, 0.05, 0.38, Wt); box(-1.44, F1 + 0.4, -21.42, 0.18, 0.5, 0.44, Wt); solid(-1.55, -21.68, -0.86, -21.16, F1, F1 + 1);
    fs.box(0.72, 0.76, 0.6, 0.16, 0, 0.42, Wt); fs.cyl(1.02, 0, 0.2, 0.07, 0.76, Wt, { seg: 8 }); for (const u of [0.88, 1.16]) fs.box(u - 0.03, 0.92, 0.06, 0.07, 0.04, 0.1, C.metal); picture(fs, 0.7, 1.25, 0.64, 0.8, '#8E959B', '#BFE3F2'); fs.box(1.42, 1.3, 0.2, 0.32, 0, 0.12, Wt); solid(-0.85, -22.1, -0.2, -21.66, F1, F1 + 1);
    const fb = fa.box(0.55, 1.4, 0.36, 0.36, 0, 0.1, Wt); fa.box(0.68, 1.47, 0.1, 0.22, 0.1, 0.105, '#D62B2B'); fa.box(0.62, 1.53, 0.22, 0.1, 0.1, 0.105, '#D62B2B'); box(-0.75, C1 - 0.06, -21.4, 0.36, 0.06, 0.36, '#FFF3B0', { night: '#FFF6C8', emit: 1 });
    const fd = Facade(0.2, -20.8, 'e', F1); fd.sign(0.1, 2.36, 0.6, 0.15, 0.012, mkTex(0.6, 0.15, (x, cw, ch) => { plate(x, cw, ch, '#F4F1EA', '#2B2B30', ch * 0.07); txt(x, 'EMPLOYEES ONLY', cw / 2, ch * 0.56, { size: ch * 0.56, fill: '#2B2B30', fam: F.ui, weight: 700, maxW: cw * 0.9 }); }));
    const sp = picture(Facade(0.2, -21.72, 'e', F1), 0.03, 1.2, 0.36, 0.52, Wt, '#FCE9A8'); Facade(0.2, -21.72, 'e', F1).box(0.11, 1.52, 0.2, 0.06, 0.05, 0.056, '#D62B2B'); Facade(0.2, -21.72, 'e', F1).box(0.11, 1.36, 0.2, 0.04, 0.05, 0.056, '#2B2B30');
    room('Employee restroom', -1.55, -22.1, 0.1, -20.75, F1); }

  // ---------- basement: stairs down from the kitchen, walk-in freezer ----------
  ramp(-3.3, -23.3, 0.1, -22.2, 'x', FB, F1); floorAt(-3.8, -23.3, -3.3, -22.2, FB); floorAt(-3.8, -22.2, 3.8, -16.6, FB); box(0, FB - 0.1, -19.95, 7.6, 0.1, 6.7, '#7A7C82');
  for (let i = 0; i < 14; i++) box(0.1 - (i + 0.5) * 0.243, FB, -22.75, 0.243, (F1 - FB) * (1 - (i + 1) / 14) + 0.001, 1.1, i % 2 ? '#8C6B45' : '#9A7850');
  { const S = '#C9D0D6', id = box(2.2, FB, -18.2, 3.1, 2.3, 3.1, S); box(0.64, FB + 0.05, -18.2, 0.03, 2.0, 1.1, '#AEB6BC'); box(0.6, FB + 0.9, -17.8, 0.08, 0.3, 0.06, '#70777E'); box(0.63, FB + 1.5, -18.2, 0.02, 0.3, 0.4, '#BFE3F2'); solid(0.65, -19.75, 3.75, -16.65, FB, FB + 2.4);
    Facade(0.63, -18.9, 'w', FB).sign(0.25, 2.05, 0.9, 0.2, 0.012, mkTex(0.9, 0.2, (x, cw, ch) => { plate(x, cw, ch, '#F4F1EA', '#2F5FAE', ch * 0.08); txt(x, 'WALK-IN', cw / 2, ch * 0.56, { size: ch * 0.6, fill: '#2F5FAE', fam: F.ui, weight: 700 }); }));
    shelfUnit(Facade(-3.7, -16.6, 'n', FB), -3.5, 3.3, 2.0, 3, '#70777E', ['#B58A55', '#C9A55C', '#9AA2A9', '#D62B2B']); cyl(3.3, FB, -21.4, 0.32, 1.6, '#D9D2B8', { seg: 12 }); cyl(3.3, FB + 1.6, -21.4, 0.06, 0.9, '#8E959B', { seg: 6 }); solid(2.95, -21.75, 3.65, -21.05, FB, FB + 1.7);
    box(1.6, FB, -21.5, 1.0, 1.2, 0.8, '#6F7178'); solid(1.1, -21.9, 2.1, -21.1, FB, FB + 1.3); for (const [x, z, s] of [[-2.9, -20.2, 0.7], [-2.2, -20.3, 0.55], [-2.85, -20.25, 0.5]]) box(x, FB + (s === 0.5 ? 0.7 : 0), z, s, s, s, '#B58A55'); solid(-3.3, -20.65, -1.9, -19.9, FB, FB + 1.2);
    cyl(-0.6, -0.9, -19.3, 0.01, 0.65, '#2B2B30', { seg: 4 }); sph(-0.6, -0.95, -19.3, 0.16, 0.2, 0.16, '#FFF3B0', { night: '#FFF6C8', emit: 1 }); room('Basement', -3.8, -23.3, 3.8, -16.6, FB); }
  INT = 0;
}
