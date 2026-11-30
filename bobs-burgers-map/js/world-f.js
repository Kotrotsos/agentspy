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
  /* Ground floor, sized from the fan floor plan: the dining room runs the length of the building on the door side; the kitchen
     is the long room behind the counter wall; the customer and employee bathrooms, the basement stairs and the back door
     share the rear strip. The apartment stairs (from the brown street door) take a narrow slot along the outside wall. */
  INT = 1; const { F1, C1, F2, FB, SX, SN } = BOB, G = C.bobG, w = BOB.wid, K = IC, t = 0.2, W = (o) => iwall(Object.assign({ t: 0.1, y0: F1, y1: C1 }, o));
  const KW = 1.15, ZK = -10.7, ZB = -20.7;   // counter wall x, kitchen front wall z, rear strip z
  // ---------- outer shell ----------
  const sh = (x0, z0, x1, z1, y0, y1, inner, open, outFirst) => iwall(Object.assign({ x0, z0, x1, z1, y0, y1, t, open }, outFirst ? { ca: G, ida: w, cb: inner, extA: 1 } : { ca: inner, cb: G, idb: w, extB: 1 }));
  sh(-4, -8.6, 2.2, -8.6, -0.05, F2, K.IN, [[-3.53, -2.37, F1, 3.34], [-1.88, 1.88, 0.86, 3.38]]); sh(2.2, -8.6, 4, -8.6, -0.05, F2, K.ST, [[2.35, 3.47, F1, 3.48]]);
  sh(-4, -8.6, 0.65, -8.6, F2, 9.4, K.LV, [[-3.3, -0.4, F2, 9.25]]); sh(0.65, -8.6, 4, -8.6, F2, 9.4, K.GE, [[0.8, 1.56, 6.56, 8.28], [2.44, 3.2, 6.56, 8.28]]);
  for (const [z0, z1, c] of [[ZB, -8.5, K.IN], [-23.5, ZB, K.RR]]) sh(-3.9, z0, -3.9, z1, -0.05, F2, c, null, true);
  for (const [z0, z1, c] of [[-13.1, -8.5, K.LV], [-17.15, -13.1, K.OR], [-19.45, -17.15, K.BA], [-23.5, -19.45, K.AK]]) sh(-3.9, z0, -3.9, z1, F2, 9.4, c, null, true);
  for (const [z0, z1, c] of [[ZK, -8.5, K.ST], [-23.5, ZK, K.KT]]) sh(3.9, z0, 3.9, z1, -0.05, F2, c);
  for (const [z0, z1, c] of [[-11.95, -8.5, K.GE], [-17.8, -11.95, K.LV], [-19.8, -17.8, K.LO], [-23.5, -19.8, K.TI]]) sh(3.9, z0, 3.9, z1, F2, 9.4, c);
  sh(-4, -23.4, -1.5, -23.4, -0.05, F2, K.RR, null, true); sh(-1.5, -23.4, 2.0, -23.4, -0.05, F2, K.SG, null, true); sh(2.0, -23.4, 4, -23.4, -0.05, F2, K.KT, [[2.05, 3.05, F1, 2.37]], true);
  sh(-4, -23.4, 0.45, -23.4, F2, 9.4, K.AK, [[-2.55, -1.55, 6.3, 8.4]], true); sh(0.45, -23.4, 4, -23.4, F2, 9.4, K.TI, [[2.05, 3.05, 6.3, 8.4]], true);
  const BZ = BOB.BZ; // front edge of the basement
  for (const [x0, z0, x1, z1, of] of [[-3.9, -23.5, -3.9, BZ, 1], [3.9, -23.5, 3.9, BZ, 0], [-4, -23.4, 4, -23.4, 1], [-4, BZ, 4, BZ, 0]]) iwall({ x0, z0, x1, z1, y0: FB - 0.1, y1: -0.05, t, ca: of ? '#6F6A60' : K.BS, cb: of ? K.BS : '#6F6A60' });
  // ---------- slabs: foundation under the front, floor over the basement, ceilings (left open over the stairwell) ----------
  box(0, -1.0, (BZ - 8.5) / 2, 8, 0.68, -8.5 - BZ, '#7A7468', { emit: 0 }); box(0, -0.32, (BZ - 8.5) / 2, 8, F1 + 0.3, -8.5 - BZ, '#6F6A60');
  { const id = newId(); for (const [x0, z0, x1, z1] of [[-4, -22.2, 4, BZ], [-4, -23.5, -1.45, -22.2], [1.95, -23.5, 4, -22.2]]) box((x0 + x1) / 2, -0.25, (z0 + z1) / 2, x1 - x0, F1 + 0.23, z1 - z0, '#8A8C92', { id }); }
  floorAt(-4, -22.2, 4, -8.5, F1); floorAt(-4, -23.5, -1.45, -22.2, F1); floorAt(1.95, -23.5, 4, -22.2, F1);
  { const id = newId(); for (const [x0, z0, x1, z1] of [[-3.8, ZK, 2.16, -8.7], [-3.8, -14.5, SN - 0.09, ZK], [-3.8, -23.3, 3.8, -14.5]]) box((x0 + x1) / 2, C1, (z0 + z1) / 2, x1 - x0, 0.12, z1 - z0, K.CEIL, { id }); }
  const fin = (x0, z0, x1, z1, col, id) => box((x0 + x1) / 2, F1 - 0.02, (z0 + z1) / 2, x1 - x0, 0.022, z1 - z0, col, { id });
  { const g = newId(), k = newId(), TC = '#B8694A'; fin(-3.8, ZB + 0.05, KW - 0.05, ZK, '#A9CBA0', g); fin(-3.8, ZK, 2.15, -8.7, '#A9CBA0', g); fin(-3.53, -8.7, -2.37, -8.5, C.silver);
    fin(KW + 0.05, -12.9, SN - 0.1, ZK - 0.05, TC, k); fin(KW + 0.05, ZB, 3.8, -12.9, TC, k); fin(2.05, -23.3, 3.8, ZB, TC, k); fin(2.05, -23.5, 3.05, -23.3, C.silver);
    fin(-3.8, -23.3, -1.55, ZB - 0.05, '#2E3138'); fin(-1.45, -22.1, 1.95, ZB - 0.05, '#C9D3D6'); fin(SX, -9.3, 3.8, -8.5, '#A9743E'); }
  // ---------- partitions ----------
  iwall({ t: 0.1, x0: 2.2, x1: 2.2, z0: ZK, z1: -8.7, y0: F1, y1: F2, ca: K.IN, cb: K.ST }); iwall({ t: 0.1, x0: 2.15, x1: SN, z0: ZK, z1: ZK, y0: F1, y1: F2, ca: K.KT, cb: K.ST });
  iwall({ t: 0.1, x0: SN - 0.05, x1: SN - 0.05, z0: -12.9, z1: ZK, y0: F1, y1: F2, ca: K.KT, cb: K.ST });
  for (let z = -12.9; z > BOB.S1 - 0.01; z -= 0.5) { const zb = Math.max(z - 0.5, BOB.S1); iwall({ t: 0.1, x0: SN - 0.05, x1: SN - 0.05, z0: zb, z1: z, y0: stairY(z) - 0.45, y1: F2, ca: K.KT, cb: K.ST }); } // kitchen runs on under the upper flight
  iwall({ t: 0.1, x0: SN, x1: 3.8, z0: -12.9, z1: -12.9, y0: F1, y1: stairY(-12.9) - 0.1, ca: K.KT, cb: K.ST });
  W({ x0: KW, x1: KW, z0: ZB, z1: ZK, ca: K.IN, cb: K.KT, open: [[-20.45, -19.55, F1, 2.25, K.BL], [-15.6, -14.0, 1.22, 2.25, K.BL]] }); W({ x0: KW - 0.05, x1: 2.15, z0: ZK, z1: ZK, ca: K.KT, cb: K.IN });
  W({ x0: -3.8, x1: -1.5, z0: ZB, z1: ZB, ca: K.RR, cb: K.IN, open: [[-2.5, -1.65, F1, 2.25, K.BL]] }); W({ x0: -1.5, x1: KW, z0: ZB, z1: ZB, ca: K.SG, cb: K.IN, open: [[-0.35, 0.45, F1, 2.25, '#C9C2A6']] }); W({ x0: KW, x1: 2.0, z0: ZB, z1: ZB, ca: K.SG, cb: K.KT });
  W({ x0: -1.5, x1: -1.5, z0: -23.3, z1: ZB, ca: K.RR, cb: K.SG }); W({ x0: -1.5, x1: 2.0, z0: -22.15, z1: -22.15, ca: K.SG, cb: K.SG }); W({ x0: 2.0, x1: 2.0, z0: -23.3, z1: ZB, ca: K.SG, cb: K.KT, open: [[-23.2, -22.3, F1, 2.25, '#C9C2A6']] });
  door(KW, F1, -20.45, -Math.PI / 2, -0.12, 0.9, 2.1, 'port', '#C8362F'); door(-2.5, F1, ZB, 0, 1.45, 0.85, 2.1, 'panel', '#A8322C', { cols: 1, rows: 2, panel: '#96271F' });
  door(-0.35, F1, ZB, 0, 1.45, 0.8, 2.1, 'panel', '#B9B4A6', { cols: 1, rows: 2 }); door(2.0, F1, -22.3, Math.PI / 2, 0.12, 0.9, 2.1, 'panel', '#B9B4A6', { cols: 1, rows: 2 });

  // ---------- dining room ----------
  const fw = Facade(-3.8, -8.7, 'e'), fe = Facade(KW - 0.05, ZB, 'w'), fn = Facade(-3.8, ZB + 0.05, 's'), ff = Facade(2.15, -8.7, 'n'), fv = Facade(2.15, ZK, 'w'), fk0 = Facade(KW, ZK + 0.05, 's'), BL = K.BL, WB = '#5578C8';
  for (const [f, L, lo] of [[fw, 12], [fn, 4.9, [[0, 1.23], [2.22, 3.38], [4.32, 4.9]]], [ff, 5.9, [[0, 0.2], [4.1, 4.45], [5.75, 5.9]]], [fv, 2.0], [fk0, 1.0]]) { band(f, 3.86, 0.34, [[0, L]], BL); band(f, F1, 0.97, lo || [[0, L]], WB, 0.02); band(f, 1.12, 0.09, lo || [[0, L]], BL, 0.035); }
  band(fe, 3.86, 0.34, [[0, 10]], BL); band(fe, F1, 0.14, [[0, 0.18], [1.22, 10]], BL);
  ff.win(0.27, 0.86, 3.76, 2.52, { fr: BL, ft: 0.14, open: true, out: 0.06 }); ff.win(4.52, F1, 1.16, 2.57, { fr: '#8E959B', ft: 0.1, open: true, out: 0.05 }); ff.win(4.52, 2.84, 1.16, 0.5, { fr: '#8E959B', ft: 0.1, open: true, out: 0.05 });
  // four booths along the door-side wall: red tufted benches, yellow bases, cream tables
  const RED = '#D8292B', YW = '#E3B94F', bz = [-12.8, -14.55, -16.3, -18.05], back = z => { for (let i = 0; i < 4; i++) box(-3.65 + i * 0.3, F1 + 0.44, z, 0.29, 0.8, 0.11, RED); box(-3.2, F1, z, 1.2, 0.44, 0.12, YW); };
  back(bz[0] + 0.9); bz.forEach(zc => {
    for (const s of [-1, 1]) { box(-3.2, F1, zc + s * 0.62, 1.2, 0.3, 0.44, YW); box(-3.2, F1 + 0.3, zc + s * 0.62, 1.2, 0.15, 0.46, RED); }
    back(zc - 0.875); box(-3.2, F1 + 0.72, zc, 1.1, 0.05, 0.62, '#F3E7A6'); cyl(-3.15, F1, zc, 0.05, 0.72, C.metal, { seg: 8 }); cyl(-3.15, F1, zc, 0.22, 0.03, C.metal, { seg: 10 });
    cyl(-3.6, F1 + 0.77, zc - 0.12, 0.035, 0.16, '#D62B2B', { seg: 8, top: 0.5 }); cyl(-3.6, F1 + 0.77, zc + 0.02, 0.035, 0.16, '#F2C230', { seg: 8, top: 0.5 }); box(-3.58, F1 + 0.77, zc + 0.17, 0.1, 0.1, 0.07, '#F4F1EA');
    solid(-3.8, zc - 0.93, -2.6, zc + 0.93, F1, F1 + 1.3);
  });
  fw.sign(4.25, 2.05, 0.9, 0.9, 0.012, mkTex(0.9, 0.9, (x, cw, ch) => { x.fillStyle = K.IN; x.fillRect(0, 0, cw, ch); x.strokeStyle = '#F2C230'; x.lineWidth = ch * 0.045; x.lineCap = 'round'; for (const [y, r] of [[0.3, 0.2], [0.72, 0.1]]) { x.beginPath(); x.ellipse(cw / 2, ch * y, cw * 0.36, ch * r, 0, y < 0.5 ? Math.PI : 0, y < 0.5 ? 2 * Math.PI : Math.PI); x.closePath(); x.stroke(); } txt(x, 'BURGERS', cw / 2, ch * 0.5, { size: ch * 0.2, fill: '#2F5FAE', fam: F.caps, maxW: cw * 0.72 }); }));
  { const id = fw.box(5.5, 1.72, 1.3, 1.5, 0, 0.04, BL); fw.sign(5.55, 1.77, 1.2, 1.4, 0.045, mkTex(1.2, 1.4, (x, cw, ch) => { x.fillStyle = '#F7F5EA'; x.fillRect(0, 0, cw, ch); [['REGULAR', '$5.00'], ['SPECIAL', '$5.95'], ['CHEESE', 'ADD .50'], ['FRIES', '$2.00'], ['SIDE SALAD', '$2.50'], ['SOFT DRINK', '$2.00'], ['BEER', '$4.00']].forEach(([a, b], i) => { const y = ch * (0.1 + i * 0.133); txt(x, a, cw * 0.08, y, { size: ch * 0.075, fill: BL, fam: F.ui, weight: 700, align: 'left', maxW: cw * 0.52 }); txt(x, b, cw * 0.93, y, { size: ch * 0.075, fill: BL, fam: F.ui, weight: 700, align: 'right', maxW: cw * 0.32 }); }); }), { id }); }
  // counter with slatted front and seven stools; the return at the street end carries the register
  { const top = '#EBCB6B', body = '#C9A55C', CX = -0.725, Z0 = -19.2, Z1 = -12.3, tid = box(CX, F1 + 1.0, (Z0 + Z1) / 2, 0.82, 0.06, Z1 - Z0 + 0.05, top); box(CX, F1, (Z0 + Z1) / 2, 0.65, 1.0, Z1 - Z0, body); box(0.35, F1 + 1.0, Z1 - 0.3, 1.5, 0.06, 0.66, top, { id: tid }); box(0.35, F1, Z1 - 0.3, 1.5, 1.0, 0.6, body);
    for (let z = Z0 + 0.07; z < Z1 - 0.05; z += 0.15) box(-1.06, F1 + 0.08, z, 0.03, 0.86, 0.11, '#D8B872'); for (let x = -0.33; x < 1.05; x += 0.15) box(x, F1 + 0.08, Z1 + 0.01, 0.11, 0.86, 0.03, '#D8B872');
    solid(-1.14, Z0 - 0.03, -0.32, Z1 + 0.03, F1, F1 + 1.1); solid(-0.4, Z1 - 0.63, 1.1, Z1 + 0.03, F1, F1 + 1.1);
    for (let i = 0; i < 7; i++) { const z = -12.95 - i * 0.95, x = -1.47, id = cyl(x, F1, z, 0.2, 0.03, C.metal, { seg: 12 }); cyl(x, F1, z, 0.035, 0.68, C.metal, { seg: 8, id }); cyl(x, F1 + 0.66, z, 0.2, 0.04, C.metal, { seg: 14, id }); cyl(x, F1 + 0.7, z, 0.21, 0.09, '#D62B2B', { seg: 14 }); solid(x - 0.18, z - 0.18, x + 0.18, z + 0.18, F1, F1 + 0.8); }
    for (const z of [-13.6, -15.5, -17.4]) { cyl(-0.85, F1 + 1.06, z, 0.035, 0.17, '#D62B2B', { seg: 8, top: 0.5 }); cyl(-0.85, F1 + 1.06, z + 0.11, 0.035, 0.17, '#F2C230', { seg: 8, top: 0.5 }); box(-0.83, F1 + 1.06, z - 0.16, 0.1, 0.11, 0.08, '#F4F1EA'); cyl(-0.62, F1 + 1.06, z - 0.05, 0.025, 0.08, '#F4F1EA', { seg: 6 }); }
    const rid = box(0.45, F1 + 1.06, Z1 - 0.3, 0.5, 0.2, 0.42, '#7C93B5'); box(0.45, F1 + 1.26, Z1 - 0.38, 0.5, 0.2, 0.2, '#6A82A6', { id: rid }); box(0.45, F1 + 1.27, Z1 - 0.2, 0.36, 0.03, 0.16, '#DCE3EC'); box(0.45, F1 + 1.46, Z1 - 0.38, 0.26, 0.1, 0.05, '#2A3340', { night: '#8FE3A0', emit: 1 });
    for (const z of [-13.5, -15.7, -17.9]) { cyl(CX, C1 - 1.0, z, 0.012, 1.0, '#2B2B30', { seg: 5 }); cyl(CX, C1 - 1.28, z, 0.3, 0.26, BL, { seg: 14, top: 0.3 }); cyl(CX, C1 - 1.3, z, 0.27, 0.03, '#FFF3B0', { seg: 14, night: '#FFF6C8', emit: 1 }); } }
  // back counter under the wall: soft-serve machine, coffee, cups
  { const bx = 0.85, id = box(bx, F1, -16.15, 0.46, 0.9, 6.3, '#6F86A6'); box(bx, F1 + 0.9, -16.15, 0.5, 0.05, 6.34, '#8FA3BF'); for (let z = -19.0; z < -13.2; z += 0.65) box(0.61, F1 + 0.12, z, 0.02, 0.66, 0.56, '#7C93B5'); solid(0.6, -19.32, 1.1, -12.98, F1, F1 + 1);
    const ss = box(bx, F1 + 0.95, -16.05, 0.42, 0.72, 0.4, '#C9D0D6'); box(0.635, F1 + 1.42, -16.05, 0.02, 0.2, 0.34, '#4F86C6'); for (const z of [-16.15, -15.95]) box(0.61, F1 + 1.2, z, 0.06, 0.12, 0.05, '#70777E', { id: ss });
    box(bx, F1 + 0.95, -13.55, 0.3, 0.06, 0.34, '#2B2B30'); cyl(bx, F1 + 1.01, -13.55, 0.1, 0.16, '#7A4B2A', { seg: 10, top: 0.8 }); box(bx + 0.06, F1 + 0.95, -13.28, 0.16, 0.34, 0.14, '#2B2B30'); for (const z of [-17.2, -17.05, -16.9]) cyl(bx, F1 + 0.95, z, 0.045, 0.1, '#F4F1EA', { seg: 8 }); }
  // the wall behind the counter, north to south: kitchen door, shelves of cups, pass-through, posters, Burger of the Day
  fe.box(5.0, 1.12, 1.8, 0.05, -0.2, 0.28, K.STEEL); fe.cyl(6.5, 1.17, 0.12, 0.07, 0.12, '#D9B24A', { seg: 8 });
  { const id = newId(); for (const v of [2.55, 2.95]) fe.box(3.5, v, 1.2, 0.04, 0, 0.22, '#F4F1EA', { id }); for (let i = 0; i < 6; i++) fe.cyl(3.65 + i * 0.18, 2.59, 0.11, 0.055, 0.12, pick(['#F4F1EA', '#BFE3F2', '#F4F1EA']), { seg: 8 }); for (let i = 0; i < 5; i++) fe.cyl(3.7 + i * 0.21, 2.99, 0.11, 0.06, 0.15, '#DCEBF2', { seg: 8 }); }
  picture(fe, 6.95, 1.9, 0.42, 0.56, '#F4F1EA', '#F4F1EA'); fe.box(7.05, 2.12, 0.22, 0.07, 0.05, 0.055, '#D62B2B'); fe.box(7.125, 2.05, 0.07, 0.22, 0.05, 0.055, '#D62B2B');
  picture(fe, 7.47, 1.86, 0.42, 0.6, '#F4F1EA', '#DDEFD2'); fe.box(7.55, 2.3, 0.26, 0.06, 0.05, 0.055, '#3FA65A');
  { const id = fe.box(8.2, 1.45, 1.25, 1.7, 0, 0.06, '#C8362F'); DYN.burgerTex = mkTex(1.1, 1.55, (x, cw, ch) => {
      x.fillStyle = '#3A3F46'; x.fillRect(0, 0, cw, ch); const F2c = '"Pacifico", "Comic Sans MS", cursive';
      txt(x, 'BURGER', cw / 2, ch * 0.1, { size: ch * 0.11, fill: '#F4F1EA', fam: F.caps, maxW: cw * 0.8 }); txt(x, 'of the day', cw / 2, ch * 0.2, { size: ch * 0.075, fill: '#F4F1EA', fam: F2c });
      x.strokeStyle = '#F4F1EA'; x.lineWidth = ch * 0.008; x.beginPath(); x.moveTo(cw * 0.15, ch * 0.27); x.lineTo(cw * 0.85, ch * 0.27); x.stroke();
      const words = BURGERS[DYN.burgerIdx].toUpperCase().split(' '), lines = []; let ln = ''; for (const wd of words) { if ((ln + ' ' + wd).trim().length > 11 && ln) { lines.push(ln); ln = wd; } else ln = (ln + ' ' + wd).trim(); } lines.push(ln);
      lines.forEach((l, i) => txt(x, l, cw / 2, ch * (0.37 + i * 0.105), { size: ch * 0.085, fill: '#F4F1EA', fam: F.ui, weight: 600, maxW: cw * 0.86 })); txt(x, '$5.95', cw / 2, ch * 0.9, { size: ch * 0.1, fill: '#F4F1EA', fam: F.ui, weight: 700 });
    }); DYN.burgerSign = fe.sign(8.275, 1.525, 1.1, 1.55, 0.065, DYN.burgerTex, { id, glow: 0.9 }); }
  fe.box(0.02, 3.2, 0.2, 0.45, 0.05, 0.5, '#2B2B30'); picture(fv, 0.7, 1.95, 0.6, 0.72, BL, '#8FCBEA'); fv.box(0.87, 2.25, 0.26, 0.1, 0.05, 0.056, '#C98A4B'); fv.box(0.87, 2.35, 0.26, 0.05, 0.05, 0.056, '#7A4B2A');
  fv.box(1.6, 3.3, 0.36, 0.5, 0, 0.3, '#3A3A40'); fv.cyl(1.78, 3.45, 0.3, 0.1, 0.02, '#1E1E22', { seg: 10 });
  fn.sign(2.3, 1.5, 0.32, 0.36, 0.012, mkTex(0.32, 0.36, (x, cw, ch) => { plate(x, cw, ch, BL, '#F4F1EA', ch * 0.05); x.fillStyle = '#F4F1EA'; for (const [cx, skirt] of [[0.3, 0], [0.7, 1]]) { x.beginPath(); x.arc(cw * cx, ch * 0.25, ch * 0.08, 0, 7); x.fill(); x.beginPath(); if (skirt) { x.moveTo(cw * cx, ch * 0.36); x.lineTo(cw * (cx + 0.17), ch * 0.72); x.lineTo(cw * (cx - 0.17), ch * 0.72); } else x.rect(cw * (cx - 0.1), ch * 0.37, cw * 0.2, ch * 0.36); x.fill(); x.fillRect(cw * (cx - 0.08), ch * 0.7, cw * 0.06, ch * 0.2); x.fillRect(cw * (cx + 0.02), ch * 0.7, cw * 0.06, ch * 0.2); } }));
  fn.sign(3.5, 2.36, 0.7, 0.16, 0.012, mkTex(0.7, 0.16, (x, cw, ch) => { plate(x, cw, ch, '#F4F1EA', '#2B2B30', ch * 0.07); txt(x, 'EMPLOYEES ONLY', cw / 2, ch * 0.56, { size: ch * 0.56, fill: '#2B2B30', fam: F.ui, weight: 700, maxW: cw * 0.9 }); }));
  picture(fn, 4.36, 1.25, 0.34, 0.5, '#F4F1EA', '#FCE9A8'); fn.box(4.43, 1.56, 0.2, 0.06, 0.05, 0.056, '#D62B2B'); fn.box(4.43, 1.4, 0.2, 0.04, 0.05, 0.056, '#2B2B30');
  room('Dining room', -3.8, ZB, -0.4, -8.7, F1); room('Dining room', -0.4, -12.3, 2.15, -8.7, F1); room('Behind the counter', -0.4, ZB, KW, -12.3, F1);

  // ---------- kitchen: serving and cutting table at the pass-through, grill and fryer on the far wall ----------
  { const S = K.STEEL, fp = Facade(KW + 0.05, -13.7, 'e', F1), id = fp.box(0, 0.84, 2.2, 0.05, 0, 0.66, S); for (const [u, d] of [[0.03, 0.03], [2.12, 0.03], [0.03, 0.58], [2.12, 0.58]]) fp.box(u, 0, 0.05, 0.84, d, d + 0.05, S, { id }); fp.box(0.02, 0.25, 2.16, 0.03, 0.02, 0.64, S, { id });
    fp.box(0.25, 0.89, 0.55, 0.03, 0.14, 0.52, '#E3C99A'); fp.box(0.45, 0.92, 0.3, 0.012, 0.2, 0.26, '#DCE3EC'); for (let i = 0; i < 3; i++) fp.cyl(1.05 + i * 0.16, 0.89, 0.42, 0.07, 0.05, '#E8B56A', { seg: 10 }); for (let i = 0; i < 3; i++) fp.cyl(1.1 + i * 0.15, 0.89, 0.2, 0.06, 0.03, i === 1 ? '#D62B2B' : '#7FB85A', { seg: 8 }); fp.cyl(1.85, 0.89, 0.34, 0.15, 0.1, '#F4F1EA', { seg: 12 }); fp.box(1.3, 0.28, 0.6, 0.3, 0.1, 0.5, '#B58A55');
    const a = fp.pt(0, 0, 0), b = fp.pt(2.2, 0, 0.66); solid(a[0], a[2], b[0], b[2], F1, F1 + 0.95); const tr = fp.box(0.4, 2.02, 1.5, 0.03, 0, 0.06, S); for (let i = 0; i < 4; i++) fp.box(0.55 + i * 0.36, 1.84, 0.1, 0.18, 0.02, 0.03, '#F4F1EA', { id: tr });
    const fg = Facade(3.8, -16.6, 'w', F1), g0 = fg.box(0.9, 0, 1.6, 0.86, 0, 0.66, S); fg.box(0.9, 0.86, 1.6, 0.06, 0, 0.68, '#3C3F45'); for (let i = 0; i < 4; i++) fg.box(1.1 + i * 0.4, 0.62, 0.07, 0.07, 0.66, 0.69, '#2B2B30', { id: g0 });
    for (const [u, d] of [[1.3, 0.25], [1.7, 0.42], [2.1, 0.25]]) fg.cyl(u, 0.92, d, 0.075, 0.035, '#7A4B2A', { seg: 10 }); fg.box(1.45, 0.92, 0.5, 0.3, 0.012, 0.1, '#DCE3EC');
    fg.box(0.8, 2.2, 2.5, 0.5, 0, 0.8, S); fg.box(1.25, 2.7, 1.5, 0.35, 0, 0.5, '#9AA2A9'); for (const u of [0.95, 3.1]) fg.box(u, 2.32, 0.05, 0.05, 0.8, 0.82, u < 2 ? '#D62B2B' : '#3FA65A');
    const fr = fg.box(0.05, 0, 0.75, 0.86, 0, 0.66, S); fg.box(0.1, 0.86, 0.3, 0.1, 0.06, 0.6, '#3C3F45'); fg.box(0.45, 0.86, 0.3, 0.1, 0.06, 0.6, '#3C3F45'); fg.box(0.05, 0.9, 0.75, 0.4, 0, 0.08, S, { id: fr });
    fg.box(2.6, 0, 0.9, 0.86, 0, 0.66, S); fg.box(2.6, 0.86, 0.9, 0.05, 0, 0.68, '#DCE3EC'); for (let i = 0; i < 3; i++) fg.cyl(2.8 + i * 0.25, 0.91, 0.3, 0.09, 0.12, pick(['#D62B2B', '#F2C230', '#7FB85A']), { seg: 8 });
    const c = fg.pt(0.05, 0, 0), d2 = fg.pt(3.5, 0, 0.68); solid(c[0], c[2], d2[0], d2[2], F1, F1 + 1);
    const fx = Facade(3.8, ZB, 'w', F1), rf = fx.box(1.9, 0, 1.3, 2.05, 0, 0.75, S); fx.box(2.54, 0.1, 0.02, 1.85, 0.75, 0.76, '#8E959B'); for (const u of [2.45, 2.61]) fx.box(u, 0.9, 0.04, 0.5, 0.75, 0.8, '#70777E'); { const e = fx.pt(1.9, 0, 0), g2 = fx.pt(3.2, 0, 0.75); solid(e[0], e[2], g2[0], g2[2], F1, F1 + 2.1); }
    const sk = fx.box(0.25, 0, 1.45, 0.9, 0, 0.62, S); for (let i = 0; i < 3; i++) fx.box(0.3 + i * 0.46, 0.62, 0.42, 0.3, 0.06, 0.56, '#7E868C'); fx.box(0.25, 0.9, 1.45, 0.35, 0, 0.05, S, { id: sk }); for (const u of [0.55, 1.4]) fx.box(u, 1.0, 0.04, 0.2, 0.05, 0.3, '#70777E'); { const e = fx.pt(0.25, 0, 0), g2 = fx.pt(1.7, 0, 0.62); solid(e[0], e[2], g2[0], g2[2], F1, F1 + 1); }
    shelfUnit(Facade(KW + 0.05, -16.4, 'e', F1), 0.1, 2.3, 2.0, 4, S, ['#F4F1EA', '#DCE3EC', '#B58A55', '#D62B2B', '#F2C230']);
    const fq = Facade(KW + 0.05, -18.95, 'e', F1), pr = fq.box(0.05, 2.05, 0.5, 0.04, 0.02, 0.1, '#70777E'); for (let i = 0; i < 2; i++) { fq.box(0.15 + i * 0.25, 1.78, 0.02, 0.27, 0.05, 0.07, '#70777E', { id: pr }); fq.disc(0.16 + i * 0.25, 1.62, 0.03, 0.12 + i * 0.03, 0.05, i ? '#3C3F45' : '#9AA2A9'); }
    fx.box(3.55, 1.25, 0.2, 0.34, 0, 0.09, '#E8DFC0'); Facade(KW + 0.05, ZK - 0.05, 'e', F1).disc(-1.1, 2.7, 0, 0.2, 0.04, '#2B2B30'); Facade(KW + 0.05, ZK - 0.05, 'e', F1).disc(-1.1, 2.7, 0.04, 0.17, 0.01, '#F4F1EA');
    // pantry nook at the street end, beside the lower flight of the stairs
    shelfUnit(Facade(SN - 0.1, ZK - 0.05, 'n', F1), 0.05, 1.35, 2.1, 4, S, ['#B58A55', '#C9A55C', '#F4F1EA', '#D62B2B', '#9AA2A9']); const cf = box(2.1, F1, -12.4, 0.62, 0.85, 0.9, '#E8E6DF'); box(2.1, F1 + 0.85, -12.4, 0.66, 0.05, 0.94, '#C9D0D6'); solid(1.78, -12.86, 2.42, -11.94, F1, F1 + 1);
    const mb = cyl(3.5, F1, -22.9, 0.2, 0.32, '#F2C230', { seg: 10, top: 1.15 }); cyl(3.5, F1, -22.9, 0.025, 1.4, '#B58A55', { seg: 5, rz: 0.15 });
    room('Kitchen', KW, ZB, 3.8, -12.9, F1); room('Kitchen', KW, -12.9, SN - 0.05, ZK, F1); room('Kitchen', 2.0, -23.3, 3.8, ZB, F1); }

  // ---------- customer restroom (rear left) and employee restroom (beside it) ----------
  { const Wt = '#F4F1EA'; cyl(-3.0, F1, -22.75, 0.21, 0.4, Wt, { seg: 12, top: 1.2 }); box(-3.0, F1 + 0.4, -22.75, 0.4, 0.05, 0.46, Wt); box(-3.0, F1 + 0.4, -23.14, 0.46, 0.5, 0.2, Wt); solid(-3.25, -23.3, -2.75, -22.5, F1, F1 + 1);
    const fr = Facade(-3.8, -21.0, 'e', F1); fr.box(0.35, 0.78, 0.6, 0.16, 0, 0.42, Wt); fr.cyl(0.65, 0, 0.2, 0.06, 0.78, Wt, { seg: 8 }); fr.cyl(0.65, 0.94, 0.08, 0.02, 0.14, C.metal, { seg: 6 }); picture(fr, 0.35, 1.3, 0.6, 0.75, C.metal, '#BFE3F2'); fr.box(1.15, 1.25, 0.24, 0.3, 0, 0.14, Wt); solid(-3.8, -21.98, -3.36, -21.32, F1, F1 + 1);
    cyl(-1.85, F1, -23.0, 0.16, 0.32, '#6F7178', { seg: 8 }); box(-2.7, C1 - 0.06, -22.0, 0.5, 0.06, 0.5, '#FFF3B0', { night: '#FFF6C8', emit: 1 }); room('Restroom', -3.8, -23.3, -1.55, ZB, F1);
    cyl(-1.02, F1, -21.45, 0.2, 0.4, Wt, { seg: 12, top: 1.2 }); box(-1.02, F1 + 0.4, -21.45, 0.44, 0.05, 0.38, Wt); box(-1.34, F1 + 0.4, -21.45, 0.18, 0.5, 0.44, Wt); solid(-1.45, -21.7, -0.78, -21.2, F1, F1 + 1);
    const fs = Facade(-1.45, -22.1, 's', F1); fs.box(2.45, 0.76, 0.6, 0.16, 0, 0.42, Wt); fs.cyl(2.75, 0, 0.2, 0.07, 0.76, Wt, { seg: 8 }); for (const u of [2.61, 2.89]) fs.box(u - 0.03, 0.92, 0.06, 0.07, 0.04, 0.1, C.metal); picture(fs, 2.43, 1.25, 0.64, 0.8, '#8E959B', '#BFE3F2'); fs.box(3.15, 1.3, 0.2, 0.32, 0, 0.12, Wt); solid(0.95, -22.1, 1.65, -21.66, F1, F1 + 1);
    const fa = Facade(1.95, ZB - 0.05, 'n', F1), fb = fa.box(0.35, 1.4, 0.36, 0.36, 0, 0.1, Wt); fa.box(0.48, 1.47, 0.1, 0.22, 0.1, 0.105, '#D62B2B'); fa.box(0.42, 1.53, 0.22, 0.1, 0.1, 0.105, '#D62B2B'); box(0.3, C1 - 0.06, -21.4, 0.36, 0.06, 0.36, '#FFF3B0', { night: '#FFF6C8', emit: 1 });
    room('Employee restroom', -1.45, -22.1, 1.95, ZB, F1); }
  buildBasement(); INT = 0;
}

function buildBasement() { // under the rear half: stairs down from the back hall, the walk-in, shelving, boiler
  const { F1, FB, BZ } = BOB, K = IC;
  ramp(-1.45, -23.3, 1.95, -22.2, 'x', FB, F1); floorAt(-3.8, -23.3, -1.45, -22.2, FB); floorAt(-3.8, -22.2, 3.8, BZ + 0.1, FB); box(0, FB - 0.1, (BZ - 23.3) / 2, 7.6, 0.1, BZ + 23.3, '#7A7C82');
  for (let i = 0; i < 14; i++) box(1.95 - (i + 0.5) * 0.243, FB, -22.75, 0.243, (F1 - FB) * (1 - (i + 1) / 14) + 0.001, 1.1, i % 2 ? '#8C6B45' : '#9A7850');
  iwall({ t: 0.1, x0: -1.45, x1: 3.8, z0: -22.15, z1: -22.15, y0: FB, y1: -0.25, ca: K.BS, cb: K.BS });
  const S = '#C9D0D6', id = box(2.3, FB, -18.1, 2.9, 2.3, 3.1, S); box(0.84, FB + 0.05, -18.1, 0.03, 2.0, 1.1, '#AEB6BC'); box(0.8, FB + 0.9, -17.7, 0.08, 0.3, 0.06, '#70777E'); box(0.83, FB + 1.5, -18.1, 0.02, 0.3, 0.4, '#BFE3F2'); solid(0.85, -19.65, 3.75, -16.55, FB, FB + 2.4);
  Facade(0.83, -18.8, 'w', FB).sign(0.25, 2.05, 0.9, 0.2, 0.012, mkTex(0.9, 0.2, (x, cw, ch) => { plate(x, cw, ch, '#F4F1EA', '#2F5FAE', ch * 0.08); txt(x, 'WALK-IN', cw / 2, ch * 0.56, { size: ch * 0.6, fill: '#2F5FAE', fam: F.ui, weight: 700 }); }));
  const St = ['#B58A55', '#C9A55C', '#9AA2A9', '#D62B2B', '#4E7A4A']; shelfUnit(Facade(3.6, BZ - 0.1, 'n', FB), 0.1, 3.4, 2.0, 3, '#70777E', St); shelfUnit(Facade(-3.8, -15.0, 'e', FB), 0, 2.8, 2.0, 3, '#70777E', St);
  cyl(3.3, FB, -21.3, 0.32, 1.6, '#D9D2B8', { seg: 12 }); cyl(3.3, FB + 1.6, -21.3, 0.06, 0.85, '#8E959B', { seg: 6 }); solid(2.95, -21.65, 3.65, -20.95, FB, FB + 1.7); box(1.9, FB, -21.4, 1.0, 1.2, 0.8, '#6F7178'); solid(1.4, -21.8, 2.4, -21.0, FB, FB + 1.3);
  for (const [x, z, s] of [[-3.3, -19.4, 0.7], [-2.6, -19.5, 0.55], [-3.25, -19.45, 0.5], [-0.8, -14.6, 0.6]]) box(x, FB + (s === 0.5 ? 0.7 : 0), z, s, s, s, '#B58A55'); solid(-3.7, -19.85, -2.3, -19.1, FB, FB + 1.2); solid(-1.1, -14.9, -0.5, -14.3, FB, FB + 0.7);
  for (const [x, z] of [[-1.2, -18.5], [-1.2, -15.8]]) { cyl(x, -0.9, z, 0.01, 0.65, '#2B2B30', { seg: 4 }); sph(x, -0.95, z, 0.16, 0.2, 0.16, '#FFF3B0', { night: '#FFF6C8', emit: 1 }); }
  room('Basement', -3.8, -23.3, 3.8, BZ, FB);
}
