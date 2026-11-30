'use strict';
/* Inside Bob's Burgers, ground floor and basement. Interior runs x -3.8..3.8, z -23.3 (alley) .. -8.7 (street).
   Layout follows the show's dining-room stills: counter and stools running front to back, booths on the door side,
   and the wall behind the counter carrying the porthole door, the pass-through to the grill and the Burger of the Day board. */
const IC = { IN: '#F4EFC2', BL: '#2F5FAE', ST: '#E9DFA8', KT: '#F6ECB0', RR: '#474B55', SG: '#D9D2B8', BS: '#8A86A8', LV: '#EBDD8E', GE: '#DCDFB8', OR: '#B8ACC8', BA: '#E3E0B4', AK: '#F0E3A0', TI: '#F4B6C6', LO: '#D2BDE6', CEIL: '#F7F4DC', STEEL: '#B9C0C6' };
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
  for (const [z0, z1, c, op] of [[-13.1, -8.5, K.LV], [-17.15, -13.1, K.OR, [[-15.6, -14.6, F2 + 0.9, F2 + 2.3]]], [-19.45, -17.15, K.BA], [-23.5, -19.45, K.AK, [[-21.9, -20.9, F2 + 1.15, F2 + 2.55]]]]) sh(-3.9, z0, -3.9, z1, F2, 9.4, c, op || null, true);   // the kitchen's sink window is in the side wall
  for (const [z0, z1, c] of [[ZK, -8.5, K.ST], [-23.5, ZK, K.KT]]) sh(3.9, z0, 3.9, z1, -0.05, F2, c);
  for (const [z0, z1, c] of [[-11.95, -8.5, K.GE], [-17.8, -11.95, K.LV], [-19.8, -17.8, K.LO], [-23.5, -19.8, K.TI]]) sh(3.9, z0, 3.9, z1, F2, 9.4, c);
  sh(-4, -23.4, -1.5, -23.4, -0.05, F2, K.RR, null, true); sh(-1.5, -23.4, 2.0, -23.4, -0.05, F2, K.SG, null, true); sh(2.0, -23.4, 4, -23.4, -0.05, F2, K.KT, [[2.05, 3.05, F1, 2.37]], true);
  sh(-4, -23.4, 0.45, -23.4, F2, 9.4, K.AK, [[-2.55, -1.55, 6.3, 8.4]], true); sh(0.45, -23.4, 4, -23.4, F2, 9.4, K.TI, [[2.05, 3.05, 6.3, 8.4]], true);
  const BN = BOB.BN; // the basement lies under the front half, reached from the kitchen
  for (const [x0, z0, x1, z1, of] of [[-3.9, BN, -3.9, -8.5, 1], [3.9, BN, 3.9, -8.5, 0], [-4, -8.6, 4, -8.6, 0], [-4, BN, 4, BN, 1]]) iwall({ x0, z0, x1, z1, y0: FB - 0.1, y1: -0.05, t, ca: of ? '#6F6A60' : K.BS, cb: of ? K.BS : '#6F6A60' });
  // ---------- slabs: foundation under the front, floor over the basement, ceilings (left open over the stairwell) ----------
  box(0, -1.0, (BN - 23.5) / 2, 8, 0.68, BN + 23.5, '#7A7468', { emit: 0 }); box(0, -0.32, (BN - 23.5) / 2, 8, F1 + 0.3, BN + 23.5, '#6F6A60');   // solid ground under the rear half
  { const id = newId(); for (const [x0, z0, x1, z1, y] of [[-4, BN, 2.5, -8.5, -0.25], [2.5, BN, 4, -12.1, -0.25], [2.5, -9.3, 4, -8.5, 0]]) box((x0 + x1) / 2, y, (z0 + z1) / 2, x1 - x0, F1 - 0.02 - y, z1 - z0, '#8A8C92', { id }); } // floor over the basement, open over its stair
  floorAt(-4, -23.5, 2.5, -8.5, F1); floorAt(2.5, -23.5, 4, -12.1, F1); floorAt(2.5, -9.3, 4, -8.5, F1);
  { const id = newId(); for (const [x0, z0, x1, z1] of [[-3.8, ZK, 2.16, -8.7], [-3.8, -14.5, SN - 0.09, ZK], [-3.8, -23.3, 3.8, -14.5]]) box((x0 + x1) / 2, C1, (z0 + z1) / 2, x1 - x0, 0.12, z1 - z0, K.CEIL, { id }); }
  const fin = (x0, z0, x1, z1, col, id) => box((x0 + x1) / 2, F1 - 0.02, (z0 + z1) / 2, x1 - x0, 0.022, z1 - z0, col, { id });
  { const g = newId(), k = newId(), TC = '#A9CBA0'; fin(-3.8, ZB + 0.05, KW - 0.05, ZK, '#A9CBA0', g); fin(-3.8, ZK, 2.15, -8.7, '#A9CBA0', g); fin(-3.53, -8.7, -2.37, -8.5, C.silver);
    fin(KW + 0.05, -12.9, SN - 0.1, ZK - 0.05, TC, k); fin(KW + 0.05, ZB, 3.8, -12.9, TC, k); fin(2.05, -23.3, 3.8, ZB, TC, k); fin(2.05, -23.5, 3.05, -23.3, C.silver);
    fin(-3.8, -23.3, -1.55, ZB - 0.05, '#2E3138'); fin(-1.45, -22.1, 1.95, ZB - 0.05, '#C9D3D6'); fin(SX, -9.3, 3.8, -8.5, '#A9743E'); fin(-1.45, -23.3, 1.95, -22.2, '#B9B4A6'); fin(SN, -12.85, 3.8, -12.1, '#B8893C'); }
  // ---------- partitions ----------
  iwall({ t: 0.1, x0: 2.2, x1: 2.2, z0: ZK, z1: -8.7, y0: F1, y1: F2, ca: K.IN, cb: K.ST }); iwall({ t: 0.1, x0: 2.15, x1: SN, z0: ZK, z1: ZK, y0: F1, y1: F2, ca: K.KT, cb: K.ST });
  iwall({ t: 0.1, x0: SN - 0.05, x1: SN - 0.05, z0: -12.9, z1: ZK, y0: F1, y1: F2, ca: K.KT, cb: K.BS, open: [[-12.8, -12.0, F1, 2.25, K.BL]] }); // the basement door
  for (let z = -12.9; z > BOB.S1 - 0.01; z -= 0.5) { const zb = Math.max(z - 0.5, BOB.S1); iwall({ t: 0.1, x0: SN - 0.05, x1: SN - 0.05, z0: zb, z1: z, y0: stairY(z) - 0.45, y1: F2, ca: K.KT, cb: K.ST }); } // kitchen runs on under the upper flight
  iwall({ t: 0.1, x0: SN, x1: 3.8, z0: -12.9, z1: -12.9, y0: F1, y1: stairY(-12.9) - 0.1, ca: K.KT, cb: K.ST });
  W({ x0: KW, x1: KW, z0: ZB, z1: ZK, ca: K.IN, cb: K.KT, open: [[-20.45, -19.55, F1, 2.25, K.BL], [-15.6, -14.0, 1.22, 2.25, K.BL]] }); W({ x0: KW - 0.05, x1: 2.15, z0: ZK, z1: ZK, ca: K.KT, cb: K.IN });
  W({ x0: -3.8, x1: -1.5, z0: ZB, z1: ZB, ca: K.RR, cb: K.IN, open: [[-2.5, -1.65, F1, 2.25, K.BL]] }); W({ x0: -1.5, x1: KW, z0: ZB, z1: ZB, ca: K.SG, cb: K.IN, open: [[-0.35, 0.45, F1, 2.25, '#C9C2A6']] }); W({ x0: KW, x1: 2.0, z0: ZB, z1: ZB, ca: K.SG, cb: K.KT }); W({ x0: 2.0, x1: 3.8, z0: ZB, z1: ZB, ca: K.KT, cb: K.KT, open: [[2.3, 3.5, F1, 2.4, K.BL]] });
  W({ x0: -1.5, x1: -1.5, z0: -23.3, z1: ZB, ca: K.RR, cb: K.SG }); W({ x0: -1.5, x1: 2.0, z0: -22.15, z1: -22.15, ca: K.SG, cb: K.SG }); W({ x0: 2.0, x1: 2.0, z0: -23.3, z1: ZB, ca: K.SG, cb: K.KT, open: [[-23.2, -22.3, F1, 2.25, '#C9C2A6']] });
  door(KW, F1, -20.45, -Math.PI / 2, -0.12, 0.9, 2.1, 'port', '#C8362F'); door(-2.5, F1, ZB, 0, 1.45, 0.85, 2.1, 'panel', '#A8322C', { cols: 1, rows: 2, panel: '#96271F' });
  door(-0.35, F1, ZB, 0, 1.45, 0.8, 2.1, 'panel', '#B9B4A6', { cols: 1, rows: 2 }); door(2.0, F1, -22.3, Math.PI / 2, 0.12, 0.9, 2.1, 'panel', '#B9B4A6', { cols: 1, rows: 2 }); door(SN - 0.05, F1, -12.0, Math.PI / 2, Math.PI - 0.12, 0.8, 2.1, 'panel', '#6B2A28', { cols: 1, rows: 1, panel: '#5E2422' });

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
  fw.sign(0.75, 2.05, 0.9, 0.9, 0.012, mkTex(0.9, 0.9, (x, cw, ch) => { x.fillStyle = K.IN; x.fillRect(0, 0, cw, ch); x.strokeStyle = '#F2C230'; x.lineWidth = ch * 0.045; x.lineCap = 'round'; for (const [y, r] of [[0.3, 0.2], [0.72, 0.1]]) { x.beginPath(); x.ellipse(cw / 2, ch * y, cw * 0.36, ch * r, 0, y < 0.5 ? Math.PI : 0, y < 0.5 ? 2 * Math.PI : Math.PI); x.closePath(); x.stroke(); } txt(x, 'BURGERS', cw / 2, ch * 0.5, { size: ch * 0.2, fill: '#2F5FAE', fam: F.caps, maxW: cw * 0.72 }); }));
  { const id = fw.box(1.8, 1.72, 1.3, 1.5, 0, 0.04, BL); fw.sign(1.85, 1.77, 1.2, 1.4, 0.045, mkTex(1.2, 1.4, (x, cw, ch) => { x.fillStyle = '#F7F5EA'; x.fillRect(0, 0, cw, ch); [['REGULAR', '$5.00'], ['SPECIAL', '$5.95'], ['CHEESE', 'ADD .50'], ['FRIES', '$2.00'], ['SIDE SALAD', '$2.50'], ['SOFT DRINK', '$2.00'], ['BEER', '$4.00']].forEach(([a, b], i) => { const y = ch * (0.1 + i * 0.133); txt(x, a, cw * 0.08, y, { size: ch * 0.075, fill: BL, fam: F.ui, weight: 700, align: 'left', maxW: cw * 0.52 }); txt(x, b, cw * 0.93, y, { size: ch * 0.075, fill: BL, fam: F.ui, weight: 700, align: 'right', maxW: cw * 0.32 }); }); }), { id }); }
  // counter with slatted front and seven stools; the return at the street end carries the register
  { const top = '#EBCB6B', body = '#C9A55C', CX = -0.725, Z0 = -19.2, Z1 = -12.3, tid = box(CX, F1 + 1.0, (Z0 + Z1) / 2, 0.82, 0.06, Z1 - Z0 + 0.05, top); box(CX, F1, (Z0 + Z1) / 2, 0.65, 1.0, Z1 - Z0, body); box(0.35, F1 + 1.0, Z1 - 0.3, 1.5, 0.06, 0.66, top, { id: tid }); box(0.35, F1, Z1 - 0.3, 1.5, 1.0, 0.6, body);
    for (let z = Z0 + 0.07; z < Z1 - 0.05; z += 0.15) box(-1.06, F1 + 0.08, z, 0.03, 0.86, 0.11, '#D8B872'); for (let x = -0.33; x < 1.05; x += 0.15) box(x, F1 + 0.08, Z1 + 0.01, 0.11, 0.86, 0.03, '#D8B872');
    solid(-1.14, Z0 - 0.03, -0.32, Z1 + 0.03, F1, F1 + 1.1); solid(-0.4, Z1 - 0.63, 1.1, Z1 + 0.03, F1, F1 + 1.1);
    for (let i = 0; i < 7; i++) { const z = -12.95 - i * 0.95, x = -1.47, id = cyl(x, F1, z, 0.2, 0.03, C.metal, { seg: 12 }); cyl(x, F1, z, 0.035, 0.68, C.metal, { seg: 8, id }); cyl(x, F1 + 0.66, z, 0.2, 0.04, C.metal, { seg: 14, id }); cyl(x, F1 + 0.7, z, 0.21, 0.09, '#D62B2B', { seg: 14 }); solid(x - 0.18, z - 0.18, x + 0.18, z + 0.18, F1, F1 + 0.8); }
    for (const x of [-0.05, 0.75]) { const z = -11.95, id = cyl(x, F1, z, 0.2, 0.03, C.metal, { seg: 12 }); cyl(x, F1, z, 0.035, 0.68, C.metal, { seg: 8, id }); cyl(x, F1 + 0.66, z, 0.2, 0.04, C.metal, { seg: 14, id }); cyl(x, F1 + 0.7, z, 0.21, 0.09, '#D62B2B', { seg: 14 }); solid(x - 0.18, z - 0.18, x + 0.18, z + 0.18, F1, F1 + 0.8); }
    for (const z of [-13.6, -15.5, -17.4]) { cyl(-0.85, F1 + 1.06, z, 0.035, 0.17, '#D62B2B', { seg: 8, top: 0.5 }); cyl(-0.85, F1 + 1.06, z + 0.11, 0.035, 0.17, '#F2C230', { seg: 8, top: 0.5 }); box(-0.83, F1 + 1.06, z - 0.16, 0.1, 0.11, 0.08, '#F4F1EA'); cyl(-0.62, F1 + 1.06, z - 0.05, 0.025, 0.08, '#F4F1EA', { seg: 6 }); }
    const rid = box(0.45, F1 + 1.06, Z1 - 0.3, 0.5, 0.2, 0.42, '#7C93B5'); box(0.45, F1 + 1.26, Z1 - 0.38, 0.5, 0.2, 0.2, '#6A82A6', { id: rid }); box(0.45, F1 + 1.27, Z1 - 0.2, 0.36, 0.03, 0.16, '#DCE3EC'); box(0.45, F1 + 1.46, Z1 - 0.38, 0.26, 0.1, 0.05, '#2A3340', { night: '#8FE3A0', emit: 1 });
    // five blue pendants on long rods over the counter, as in the art-book backgrounds
    for (const z of [-18.6, -17.05, -15.5, -13.95, -12.4]) { const id = cyl(CX, C1 - 1.34, z, 0.014, 1.34, '#8E959B', { seg: 5 }); cyl(CX, C1 - 0.03, z, 0.1, 0.03, '#8E959B', { seg: 10, id }); cyl(CX, C1 - 1.6, z, 0.3, 0.26, BL, { seg: 14, top: 0.3 }); cyl(CX, C1 - 1.62, z, 0.27, 0.03, '#FFF3B0', { seg: 14, night: '#FFF6C8', emit: 1 }); } }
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
  fe.box(0.02, 3.2, 0.2, 0.45, 0.05, 0.5, '#2B2B30');
  { const ph = fe.box(7.97, 1.55, 0.17, 0.3, 0, 0.07, '#6F8F5A'); fe.box(7.99, 1.6, 0.13, 0.22, 0.07, 0.12, '#5E7D4B'); fe.box(8.045, 1.85, 0.02, 2.0, 0, 0.03, '#9AA2A9', { id: ph }); fe.box(8.05, 1.05, 0.012, 0.5, 0.04, 0.052, '#5E7D4B', { id: ph }); }   // the green wall phone on its conduit picture(fv, 0.7, 1.95, 0.6, 0.72, BL, '#8FCBEA'); fv.box(0.87, 2.25, 0.26, 0.1, 0.05, 0.056, '#C98A4B'); fv.box(0.87, 2.35, 0.26, 0.05, 0.05, 0.056, '#7A4B2A');
  fv.box(1.6, 3.3, 0.36, 0.5, 0, 0.3, '#3A3A40'); fv.cyl(1.78, 3.45, 0.3, 0.1, 0.02, '#1E1E22', { seg: 10 });
  fn.sign(2.3, 1.5, 0.32, 0.36, 0.012, mkTex(0.32, 0.36, (x, cw, ch) => { plate(x, cw, ch, BL, '#F4F1EA', ch * 0.05); x.fillStyle = '#F4F1EA'; for (const [cx, skirt] of [[0.3, 0], [0.7, 1]]) { x.beginPath(); x.arc(cw * cx, ch * 0.25, ch * 0.08, 0, 7); x.fill(); x.beginPath(); if (skirt) { x.moveTo(cw * cx, ch * 0.36); x.lineTo(cw * (cx + 0.17), ch * 0.72); x.lineTo(cw * (cx - 0.17), ch * 0.72); } else x.rect(cw * (cx - 0.1), ch * 0.37, cw * 0.2, ch * 0.36); x.fill(); x.fillRect(cw * (cx - 0.08), ch * 0.7, cw * 0.06, ch * 0.2); x.fillRect(cw * (cx + 0.02), ch * 0.7, cw * 0.06, ch * 0.2); } }));
  fn.sign(3.5, 2.36, 0.7, 0.16, 0.012, mkTex(0.7, 0.16, (x, cw, ch) => { plate(x, cw, ch, '#F4F1EA', '#2B2B30', ch * 0.07); txt(x, 'EMPLOYEES ONLY', cw / 2, ch * 0.56, { size: ch * 0.56, fill: '#2B2B30', fam: F.ui, weight: 700, maxW: cw * 0.9 }); }));
  picture(fn, 4.36, 1.25, 0.34, 0.5, '#F4F1EA', '#FCE9A8'); fn.box(4.43, 1.56, 0.2, 0.06, 0.05, 0.056, '#D62B2B'); fn.box(4.43, 1.4, 0.2, 0.04, 0.05, 0.056, '#2B2B30');
  room('Dining room', -3.8, ZB, -0.4, -8.7, F1); room('Dining room', -0.4, -12.3, 2.15, -8.7, F1); room('Behind the counter', -0.4, ZB, KW, -12.3, F1);

  // ---------- kitchen, from the show's kitchen frames. Along the dining-room wall, back to front: swing door, plate shelf,
  //            range with hood and fryer, the yellow prep station under the pass-through, toaster table. Dish station opposite.
  //            The fridge stands at the street end, with the blue-framed basement door beside it. ----------
  { const S = K.STEEL, wx = KW + 0.05, E = (z) => Facade(wx, z, 'e', F1);
    const fp = E(-13.95), pid = fp.box(0, 0, 1.7, 0.86, 0, 0.66, '#C9D0D6'); fp.box(-0.01, 0.86, 1.72, 0.06, 0, 0.68, '#F2C230'); fp.box(0.1, 0.92, 1.5, 0.05, 0.02, 0.26, S); for (let i = 0; i < 5; i++) fp.box(0.14 + i * 0.29, 0.955, 0.25, 0.03, 0.04, 0.24, ['#D62B2B', '#7FB85A', '#7FB85A', '#F2C230', '#E8B56A'][i]); for (const u of [0.1, 0.9]) fp.box(u, 0.12, 0.7, 0.6, 0.66, 0.675, '#AEB6BC');
    fp.cyl(1.3, 0.92, 0.46, 0.14, 0.02, '#F4F1EA', { seg: 12 }); fp.cyl(1.3, 0.94, 0.46, 0.08, 0.05, '#E8B56A', { seg: 10 }); { const a = fp.pt(0, 0, 0), b = fp.pt(1.7, 0, 0.68); solid(a[0], a[2], b[0], b[2], F1, F1 + 0.95); }
    const tk = E(-13.3); for (let i = 0; i < 2; i++) tk.box(0.1, 1.55 + i * 0.3, 0.22, 0.24, 0, 0.012, '#F4F1EA'); tk.box(0.45, 1.3, 0.1, 0.9, 0, 0.04, '#8E959B');
    const ft = E(-12.95), tid = ft.box(0, 0.8, 0.75, 0.05, 0, 0.6, S); for (const [u, d] of [[0.02, 0.02], [0.68, 0.02], [0.02, 0.53], [0.68, 0.53]]) ft.box(u, 0, 0.05, 0.8, d, d + 0.05, S, { id: tid }); ft.box(0.02, 0.2, 0.71, 0.03, 0.02, 0.58, S, { id: tid });
    ft.box(0.1, 0.85, 0.55, 0.3, 0.1, 0.5, '#70777E'); ft.box(0.15, 0.9, 0.36, 0.2, 0.5, 0.51, '#2B2B30'); ft.cyl(0.38, 1.15, 0.3, 0.17, 0.2, '#9AA2A9', { seg: 12 }); ft.box(0.1, 0.23, 0.26, 0.38, 0.15, 0.4, '#F08A2C'); ft.cyl(0.55, 0.23, 0.3, 0.12, 0.26, '#6F7178', { seg: 10 }); { const a = ft.pt(0, 0, 0), b = ft.pt(0.75, 0, 0.6); solid(a[0], a[2], b[0], b[2], F1, F1 + 0.9); }
    const fg = E(-15.8), g0 = fg.box(0, 0, 2.2, 0.9, 0, 0.75, '#C9D0D6'); fg.box(0, 0.9, 1.3, 0.05, 0, 0.75, '#3C3F45'); fg.box(1.3, 0.9, 0.9, 0.05, 0, 0.75, '#70777E'); for (let i = 0; i < 6; i++) fg.box(0.15 + i * 0.2, 0.72, 0.08, 0.08, 0.75, 0.79, '#C8362F', { id: g0 }); for (const u of [0.1, 1.15]) fg.box(u, 0.1, 0.95, 0.5, 0.75, 0.765, '#AEB6BC'); fg.box(0.2, 0.42, 1.8, 0.03, 0.78, 0.81, '#8E959B', { id: g0 });
    fg.cyl(0.45, 0.95, 0.4, 0.09, 0.04, '#7A4B2A', { seg: 10 }); fg.cyl(0.85, 0.95, 0.3, 0.09, 0.04, '#7A4B2A', { seg: 10 }); fg.box(0.6, 0.95, 0.09, 0.012, 0.5, 0.75, '#DCE3EC'); for (const u of [1.4, 1.78]) { fg.box(u, 0.85, 0.3, 0.14, 0.2, 0.55, '#3C3F45'); fg.box(u + 0.12, 0.99, 0.04, 0.3, 0.52, 0.56, '#70777E'); }
    const hd = fg.box(-0.1, 2.0, 2.4, 0.2, 0, 0.95, S); fg.slabVD(-0.1, 2.4, 2.75, 0.1, 2.2, 0.95, 0.06, S, { id: hd }); fg.box(-0.1, 2.2, 2.4, 0.55, 0, 0.12, S, { id: hd }); for (let i = 0; i < 5; i++) fg.box(1.5 + i * 0.12, 2.06, 0.06, 0.06, 0.95, 0.96, i % 2 ? '#3FA65A' : '#D62B2B');
    { const a = fg.pt(0, 0, 0), b = fg.pt(2.2, 0, 0.78); solid(a[0], a[2], b[0], b[2], F1, F1 + 1); }
    shelfUnit(E(-18.15), 0, 1.25, 1.9, 3, S, ['#F4F1EA', '#F4F1EA', '#DCE3EC', '#BFE3F2']); E(-18.0).box(0, 1.4, 0.5, 0.04, 0, 0.26, S); for (let i = 0; i < 3; i++) E(-18.0).cyl(0.1 + i * 0.15, 1.44, 0.13, 0.05, 0.11, '#F4F1EA', { seg: 8 });
    // fridge at the street end
    const ff2 = Facade(SN - 0.1, ZK - 0.05, 'n', F1), rf = ff2.box(0, 0, 1.25, 2.1, 0, 0.75, S); ff2.box(0.62, 0.1, 0.02, 1.55, 0.75, 0.76, '#8E959B'); for (const u of [0.52, 0.68]) ff2.box(u, 0.8, 0.04, 0.5, 0.75, 0.8, '#70777E'); for (let i = 0; i < 4; i++) ff2.box(0.08, 1.72 + i * 0.08, 1.09, 0.03, 0.75, 0.765, '#9AA2A9', { id: rf }); picture(Facade(wx, ZK - 0.85, 'e', F1), -0.05, 1.1, 0.5, 0.7, '#8FB58A', '#C9E0B8'); { const a = ff2.pt(0, 0, 0), b = ff2.pt(1.25, 0, 0.75); solid(a[0], a[2], b[0], b[2], F1, F1 + 2.2); }
    // dish station on the far wall
    const fx = Facade(3.8, -18.7, 'w', F1), sk = fx.box(0, 0, 1.3, 0.9, 0, 0.66, '#8FA3BF'); fx.box(0.08, 0.6, 1.14, 0.3, 0.06, 0.6, '#6F86A6'); fx.box(0, 0.9, 1.3, 0.3, 0, 0.05, '#8FA3BF', { id: sk }); const sp = fx.cyl(0.65, 0.9, 0.12, 0.025, 1.0, '#70777E', { seg: 6 }); fx.box(0.63, 1.86, 0.04, 0.04, 0.12, 0.5, '#70777E', { id: sp }); fx.box(0.63, 1.5, 0.04, 0.38, 0.47, 0.51, '#70777E', { id: sp });
    const dt = fx.box(1.3, 0, 1.3, 0.84, 0, 0.66, S); fx.box(1.3, 0.84, 1.3, 0.05, 0, 0.68, '#DCE3EC'); const rk = fx.box(1.4, 0.89, 0.5, 0.12, 0.08, 0.58, '#B7909A'); for (let i = 0; i < 6; i++) fx.disc(1.47 + i * 0.07, 1.12, 0.2, 0.14, 0.012, '#F4F1EA', { }); fx.box(2.0, 0.89, 0.5, 0.12, 0.08, 0.58, '#B7909A');
    const dm = fx.box(2.6, 0, 0.9, 1.9, 0, 0.7, S); fx.box(2.65, 0.9, 0.8, 0.5, 0.7, 0.715, '#AEB6BC'); fx.box(2.62, 1.6, 0.86, 0.04, 0.7, 0.9, '#8E959B'); { const a = fx.pt(0, 0, 0), b = fx.pt(3.5, 0, 0.7); solid(a[0], a[2], b[0], b[2], F1, F1 + 1); }
    const pr = fx.box(0.1, 2.1, 1.6, 0.04, 0.02, 0.1, '#70777E'); for (let i = 0; i < 4; i++) { fx.box(0.3 + i * 0.4, 1.84, 0.02, 0.26, 0.05, 0.07, '#70777E', { id: pr }); fx.disc(0.31 + i * 0.4, 1.68, 0.03, 0.13 + (i % 2) * 0.03, 0.06, i % 2 ? '#9AA2A9' : '#3C3F45'); }
    shelfUnit(Facade(3.8, -20.6, 'w', F1), 0.05, 1.6, 2.0, 4, S, ['#B58A55', '#C9A55C', '#F4F1EA', '#D62B2B', '#F2C230']); Facade(3.8, -14.6, 'w', F1).box(0.2, 1.25, 0.2, 0.34, 0, 0.09, '#E8DFC0');
    for (const [z, L] of [[-14.8, 1.9], [-16.9, 2.2]]) box(2.4, F1, z, 0.8, 0.02, L, '#3A3A40'); cyl(1.9, C1 - 0.05, -17.0, 0.12, 0.05, '#E8E6DF', { seg: 10 });
    Facade(wx, -19.4, 'e', F1).disc(-0.5, 2.7, 0, 0.2, 0.04, '#2B2B30'); Facade(wx, -19.4, 'e', F1).disc(-0.5, 2.7, 0.04, 0.17, 0.01, '#F4F1EA');
    const mb = cyl(3.5, F1, -22.9, 0.2, 0.32, '#F2C230', { seg: 10, top: 1.15 }); cyl(3.5, F1, -22.9, 0.025, 1.4, '#B58A55', { seg: 5, rz: 0.15 });
    shelfUnit(Facade(-1.45, -23.3, 's', F1), 0.1, 2.4, 2.0, 4, '#8E959B', ['#B58A55', '#C9A55C', '#F4F1EA', '#D62B2B', '#9AA2A9']);
    room('Kitchen', KW, ZB, 3.8, -12.9, F1); room('Kitchen', KW, -12.9, SN - 0.05, ZK, F1); room('Kitchen', 2.0, -23.3, 3.8, ZB, F1); room('Storage', -1.45, -23.3, 1.95, -22.2, F1); }

  // ---------- customer restroom (rear left) and employee restroom (beside it) ----------
  { const Wt = '#F4F1EA'; cyl(-3.0, F1, -22.75, 0.21, 0.4, Wt, { seg: 12, top: 1.2 }); box(-3.0, F1 + 0.4, -22.75, 0.4, 0.05, 0.46, Wt); solid(-3.25, -23.3, -2.75, -22.5, F1, F1 + 1);
    const fr = Facade(-3.8, -21.0, 'e', F1); fr.box(0.35, 0.78, 0.6, 0.16, 0, 0.42, Wt); fr.cyl(0.65, 0, 0.2, 0.06, 0.78, Wt, { seg: 8 }); fr.cyl(0.65, 0.94, 0.08, 0.02, 0.14, C.metal, { seg: 6 }); picture(fr, 0.35, 1.3, 0.6, 0.75, C.metal, '#BFE3F2'); fr.box(1.15, 1.25, 0.24, 0.3, 0, 0.14, Wt); solid(-3.8, -21.98, -3.36, -21.32, F1, F1 + 1);
    cyl(-1.85, F1, -23.0, 0.16, 0.32, '#6F7178', { seg: 8 }); box(-2.7, C1 - 0.06, -22.0, 0.5, 0.06, 0.5, '#FFF3B0', { night: '#FFF6C8', emit: 1 }); room('Restroom', -3.8, -23.3, -1.55, ZB, F1);
    cyl(-1.02, F1, -21.45, 0.2, 0.4, Wt, { seg: 12, top: 1.2 }); box(-1.02, F1 + 0.4, -21.45, 0.44, 0.05, 0.38, Wt); box(-1.34, F1 + 0.4, -21.45, 0.18, 0.5, 0.44, Wt); solid(-1.45, -21.7, -0.78, -21.2, F1, F1 + 1);
    const fs = Facade(-1.45, -22.1, 's', F1); fs.box(2.45, 0.76, 0.6, 0.16, 0, 0.42, Wt); fs.cyl(2.75, 0, 0.2, 0.07, 0.76, Wt, { seg: 8 }); for (const u of [2.61, 2.89]) fs.box(u - 0.03, 0.92, 0.06, 0.07, 0.04, 0.1, C.metal); picture(fs, 2.43, 1.25, 0.64, 0.8, '#8E959B', '#BFE3F2'); fs.box(3.15, 1.3, 0.2, 0.32, 0, 0.12, Wt); solid(0.95, -22.1, 1.65, -21.66, F1, F1 + 1);
    const fa = Facade(1.95, ZB - 0.05, 'n', F1), fb = fa.box(0.35, 1.4, 0.36, 0.36, 0, 0.1, Wt); fa.box(0.48, 1.47, 0.1, 0.22, 0.1, 0.105, '#D62B2B'); fa.box(0.42, 1.53, 0.22, 0.1, 0.1, 0.105, '#D62B2B'); box(0.3, C1 - 0.06, -21.4, 0.36, 0.06, 0.36, '#FFF3B0', { night: '#FFF6C8', emit: 1 });
    room('Employee restroom', -1.45, -22.1, 1.95, ZB, F1); }
  buildBasement(); INT = 0;
}

function buildBasement() {
  /* From the show's basement frames: a blue-framed door in the kitchen opens onto open wooden stairs that run down beneath
     the apartment stairs and turn at a landing into a cellar of purple-grey stone, with the water heater and exposed pipes. */
  const { F1, FB, BN, SN } = BOB, K = IC, WD = '#B8893C', WDd = '#9A7230', LY = -1.95, Z0 = -12.1, Z1 = -9.9, XC = (SN + 3.8) / 2;
  box(0, FB - 0.1, (BN - 8.7) / 2, 7.6, 0.1, -8.7 - BN, '#70788A'); floorAt(-3.8, BN, 3.8, -8.7, FB);
  ramp(SN, Z0, 3.8, Z1, 'z', F1, LY); { const n = 10, run = (Z1 - Z0) / n, rise = (F1 - LY) / n, id = newId(); for (let i = 0; i < n - 1; i++) box(XC, F1 - (i + 1) * rise - 0.05, Z0 + (i + 0.5) * run, 3.8 - SN - 0.1, 0.05, run + 0.03, i % 2 ? WD : '#C4963F');
    for (const x of [SN + 0.06, 3.74]) beam([x, F1 - 0.2, Z0], [x, LY - 0.2, Z1], 0.05, WDd, { t2: 0.24, id }); }
  floorAt(SN, Z1, 3.8, -8.8, LY); box(XC, LY - 0.08, (Z1 - 8.8) / 2, 3.8 - SN, 0.08, -8.8 - Z1, WD); for (const [x, z] of [[SN + 0.08, Z1 + 0.08], [3.72, Z1 + 0.08], [SN + 0.08, -8.88]]) box(x, FB, z, 0.1, LY - FB - 0.08, 0.1, WDd);
  ramp(1.3, Z1, SN, -8.8, 'x', FB, LY); { const n = 4, run = (SN - 1.3) / n, rise = (LY - FB) / n, id = newId(); for (let i = 0; i < n - 1; i++) box(SN - (i + 0.5) * run, LY - (i + 1) * rise - 0.05, (Z1 - 8.8) / 2, run + 0.03, 0.05, -8.8 - Z1 - 0.1, i % 2 ? WD : '#C4963F');
    for (const z of [Z1 + 0.05, -8.85]) beam([SN, LY - 0.2, z], [1.3, FB - 0.05, z], 0.05, WDd, { t2: 0.24, id }); } solid(1.9, Z1 - 0.05, SN, -8.75, FB, -2.2);
  iwall({ t: 0.1, x0: SN - 0.05, x1: SN - 0.05, z0: -12.9, z1: Z1, y0: FB, y1: -0.25, ca: K.BS, cb: K.BS }); iwall({ t: 0.1, x0: SN - 0.05, x1: 3.8, z0: -12.9, z1: -12.9, y0: FB, y1: -0.25, ca: K.BS, cb: K.BS });
  { const id = newId(), J = '#6F6B8C'; dashes(Facade(-3.8, -8.7, 'e', FB), 0.1, 7.3, 0.1, 2.3, J, id); dashes(Facade(-3.8, BN + 0.1, 's', FB), 0.1, 7.5, 0.1, 2.3, J, id); dashes(Facade(3.8, -8.7, 'n', FB), 0.1, 7.5, 0.1, 2.3, J, id); dashes(Facade(SN - 0.1, -12.9, 'w', FB), 0.1, 2.9, 0.1, 2.3, J, id); }
  // water heater and pipes by the stairs
  { const id = cyl(3.2, FB, -13.7, 0.3, 1.45, '#C9B58A', { seg: 12 }); cyl(3.2, FB, -13.7, 0.36, 0.12, '#B5A073', { seg: 12, id }); cyl(3.2, FB + 1.45, -13.7, 0.33, 0.1, '#B5A073', { seg: 12, id }); box(3.2, FB + 0.3, -13.38, 0.22, 0.26, 0.06, '#8E959B'); for (const x of [3.05, 3.35]) cyl(x, FB + 1.55, -13.7, 0.05, -0.25 - FB - 1.55, '#8E959B', { seg: 6 }); solid(2.85, -14.05, 3.55, -13.35, FB, FB + 1.6);
    const pp = newId(); beam([-3.6, -0.5, -11.6], [2.3, -0.5, -11.6], 0.1, '#8E959B', { id: pp }); beam([1.6, -0.62, -15.9], [1.6, -0.62, -9.2], 0.08, '#8E959B', { id: pp }); beam([3.05, -0.4, -13.7], [1.6, -0.4, -13.7], 0.07, '#8E959B', { id: pp }); box(2.42, FB + 1.3, -11.4, 0.08, 0.3, 0.2, '#6F7178'); }
  // walk-in freezer, shelving, boxes
  { const S = '#C9D0D6', id = box(-2.3, FB, -14.65, 2.8, 2.3, 2.7, S); box(-2.3, FB + 0.05, -13.285, 1.1, 2.0, 0.03, '#AEB6BC'); box(-1.9, FB + 0.9, -13.25, 0.06, 0.3, 0.08, '#70777E'); box(-2.3, FB + 1.5, -13.265, 0.4, 0.3, 0.02, '#BFE3F2'); solid(-3.75, -16.05, -0.9, -13.3, FB, FB + 2.4);
    Facade(-2.85, -13.27, 's', FB).sign(0.1, 2.05, 0.9, 0.2, 0.012, mkTex(0.9, 0.2, (x, cw, ch) => { plate(x, cw, ch, '#F4F1EA', '#2F5FAE', ch * 0.08); txt(x, 'WALK-IN', cw / 2, ch * 0.56, { size: ch * 0.6, fill: '#2F5FAE', fam: F.ui, weight: 700 }); }));
    const St = ['#B58A55', '#C9A55C', '#9AA2A9', '#D62B2B', '#4E7A4A']; shelfUnit(Facade(-3.8, -9.1, 'e', FB), 0, 2.8, 2.0, 3, WDd, St); shelfUnit(Facade(2.3, BN + 0.1, 's', FB), -2.9, 2.6, 2.0, 3, WDd, St);
    for (const [x, z, s] of [[-0.6, -9.2, 0.7], [0.1, -9.15, 0.55], [-0.55, -9.2, 0.5]]) box(x, FB + (s === 0.5 ? 0.7 : 0), z, s, s, s, '#B58A55'); solid(-1.0, -9.6, 0.45, -8.75, FB, FB + 1.2);
    for (const [x, z] of [[-1.0, -11.0], [0.6, -14.2]]) { cyl(x, -0.9, z, 0.01, 0.65, '#2B2B30', { seg: 4 }); sph(x, -0.95, z, 0.16, 0.2, 0.16, '#FFF3B0', { night: '#FFF6C8', emit: 1 }); } }
  room('Basement stairs', SN, -12.9, 3.8, -12.1, F1); room('Basement stairs', SN, -12.1, 3.8, -8.7, FB, F1 - 0.05); room('Basement', -3.8, BN, 3.8, -8.7, FB);
}
