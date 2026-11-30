'use strict';
/* South side of Ocean Avenue, across from Bob's. Facades face north, so u runs east to west. */
function arcText(x, s, cx, cy, r, size, fam, fill, stroke) {
  x.font = `700 ${size}px ${fam}`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  const ch = [...s], ws = ch.map(c => x.measureText(c).width + size * 0.04), tot = ws.reduce((a, b) => a + b, 0); let a = -tot / 2 / r;
  ch.forEach((c, i) => { a += ws[i] / 2 / r; x.save(); x.translate(cx + r * Math.sin(a), cy - r * Math.cos(a)); x.rotate(a); if (stroke) { x.strokeStyle = stroke; x.lineWidth = size * 0.08; x.strokeText(c, 0, 0); } x.fillStyle = fill; x.fillText(c, 0, 0); x.restore(); a += ws[i] / 2 / r; });
}
const stripe3 = [C.pestoR, C.pestoA, '#F6F3EA'];
function awning(f, u, w, v0, v1, d, color, stripes) { // sloped canopy with a scalloped valance
  f.slabVD(u, w, v0, 0, v1, d, 0.1, color);
  for (const k of [u, u + w - 0.08]) f.box(k, v1 - 0.4, 0.08, 0.4, 0, d, color);
  const n = Math.round(w / 0.5), sw = w / n;
  for (let i = 0; i < n; i++) { const c = stripes ? stripes[i % stripes.length] : color, id = f.box(u + i * sw, v1 - 0.38, sw, 0.4, d - 0.05, d + 0.05, c); f.disc(u + (i + .5) * sw, v1 - 0.38, d - 0.05, sw / 2, 0.1, c, { half: 'bot', id }); }
}
function pot(f, u, d, s, potCol, cone) {
  const [x, , z] = f.pt(u, 0, d); cyl(x, CURB, z, 0.24 * s, 0.4 * s, potCol, { seg: 8, top: 1.3 });
  if (cone) cyl(x, CURB + 0.4 * s, z, 0.34 * s, 1.9 * s, C.leaf, { seg: 8, top: 0.02 });
  else { const id = sph(x, CURB + 0.62 * s, z, 0.7 * s, 0.6 * s, 0.7 * s, pick([C.leaf, C.leafD, '#5FAE55'])); for (let i = 0; i < 3; i++) sph(x + rr(-.2, .2) * s, CURB + rr(.78, .92) * s, z + rr(-.2, .2) * s, 0.16 * s, 0.14 * s, 0.16 * s, pick(['#F4F1EA', '#E24A5A', '#F5D547', '#C06AD0'])); }
}

function buildPestos() {
  const f = Facade(7, FZ, 'n'), W = 14, H = 9.2, R = C.pestoR, wid = f.body(W, H, BD, C.pestoW);
  f.box(-0.2, H - 0.45, W + 0.4, 0.45, -0.3, 0.4, '#E3D68A'); f.box(0.3, H, W - 0.6, 0.06, -BD + 0.3, -0.3, mixc(C.pestoW, '#55545C', 0.45)); roofJunk(f, W, H, BD);
  f.sign(2.6, 5.0, 8.8, 3.2, 0.02, mkTex(8.8, 3.2, (x, cw, ch) => {
    x.fillStyle = C.pestoW; x.fillRect(0, 0, cw, ch);
    arcText(x, "JIMMY PESTO'S", cw / 2, ch * 2.55, ch * 2.1, ch * 0.3, F.serif, '#C0392B', '#7A1F18');
    txt(x, 'pizzeria', cw / 2, ch * 0.8, { size: ch * 0.27, fam: F.serif, weight: 700, fill: '#C0392B', stroke: '#7A1F18', lw: ch * 0.012 });
  }), { id: wid });
  for (const u of [1.3, 12.7]) f.lamp(u, 5.6, 0.9, C.metal);
  f.box(0.2, 0, W - 0.4, 4.3, 0, 0.06, R);                                   // red shopfront
  for (const u of [0.5, 8.5]) f.win(u, 0.6, 5.0, 2.9, { fr: R, ft: 0.1, mx: 2, lit: true, litCol: '#FFE9A8', glint: true, d: 0.06 });
  f.door(6.35, 1.3, 2.75, R, { glass: true, fr: R, lit: true }); f.win(6.35, 3.0, 1.3, 0.55, { fr: R, ft: 0.08, lit: true, d: 0.06 });
  awning(f, 0.2, 5.1, 4.25, 3.55, 1.5, C.pestoA, stripe3); awning(f, 8.7, 5.1, 4.25, 3.55, 1.5, C.pestoA, stripe3); awning(f, 5.1, 3.8, 4.9, 4.05, 2.5, C.pestoA, stripe3);
  for (const u of [5.75, 8.25]) pot(f, u, 0.55, 1.1, '#B8623A', true);
  for (const [u0, u1] of [[0.4, 5.3], [8.7, 13.6]]) { // patio barrier
    const n = 4, pw = (u1 - u0) / n;
    for (let i = 0; i <= n; i++) f.box(u0 + i * pw - 0.03, CURB, 0.06, 1.0, 2.5, 2.56, C.metal);
    for (let i = 0; i < n; i++) f.box(u0 + i * pw + 0.06, CURB + 0.2, pw - 0.12, 0.6, 2.51, 2.55, i % 2 ? R : '#F6F3EA');
    const a = f.pt(u0, 0, 2.4), b = f.pt(u1, 0, 2.66); solid(a[0], a[2], b[0], b[2]);
  }
  winGrid(backOf(f, W, BD), 1, W - 1, 5.2, 1, 3, 4, { lit: 0.4 });
  label("Jimmy Pesto's Pizzeria", 0, 11.5, FZ, true, 12);
}

function buildStationery() {
  const f = Facade(-7, FZ, 'n'), W = 11, H = 8.4, Li = C.lilac, R = C.red; f.body(W, H, BD, Li);
  f.box(-0.15, H - 0.4, W + 0.3, 0.4, -0.3, 0.35, C.lilacD); f.box(0.3, H, W - 0.6, 0.06, -BD + 0.3, -0.3, mixc(C.lilac, '#55545C', 0.5)); roofJunk(f, W, H, BD);
  const sid = f.box(1.4, 4.75, 8.2, 1.25, 0, 0.16, '#E6E3F8');
  f.sign(1.45, 4.8, 8.1, 1.15, 0.165, mkTex(8.1, 1.15, (x, cw, ch) => { x.fillStyle = '#E6E3F8'; x.fillRect(0, 0, cw, ch); txt(x, 'Yours Truly', cw * 0.33, ch * 0.52, { size: ch * 0.6, fam: F.script, fill: '#B0182F', maxW: cw * 0.52 }); txt(x, 'STATIONERY', cw * 0.79, ch * 0.54, { size: ch * 0.36, fam: F.ui, weight: 700, fill: '#A78FDD', maxW: cw * 0.34 }); }), { id: sid });
  for (const u of [4.6, 6.2]) f.lamp(u, 6.4, 0.5, '#C9C9D2');
  f.win(2.1, 3.55, 6.8, 0.75, { fr: R, ft: 0.09, mx: 6, lit: true }); f.win(2.1, 1.0, 2.7, 2.36, { fr: R, ft: 0.09, lit: true, glint: true }); f.win(6.2, 1.0, 2.7, 2.36, { fr: R, ft: 0.09, lit: true, glint: true });
  f.door(5.0, 1.0, 2.75, R, { glass: true, fr: C.lilacD, lit: true }); f.win(5.0, 2.98, 1.0, 0.38, { fr: C.lilacD, ft: 0.07, lit: true });
  for (const u of [0.45, 9.55]) { const id = f.box(u - 0.14, 0, 1.28, 3.3, 0, 0.05, C.lilacD); f.disc(u + 0.5, 3.3, 0, 0.64, 0.05, C.lilacD, { half: 'top', id }); f.door(u, 1.0, 2.3, R, { glass: true, fr: R }); f.win(u + 0.12, 2.62, 0.76, 0.6, { fr: R, ft: 0.07, mx: 2, my: 2, d: 0.05 }); }
  for (let i = 0; i < 12; i++) f.box(0.1 + i * 0.9, 0, 0.88, 0.32, 0, 0.09, C.lilacD);
  winGrid(backOf(f, W, BD), 1, W - 1, 4.6, 1, 3, 3, { lit: 0.4 });
  label('Yours Truly Stationery', -12.5, 10.5, FZ, true, 17.5);
}

function buildBank() {
  const f = Facade(-18, FZ, 'n'), W = 11, H = 12.8, Ol = C.bank, Tl = C.bankT; f.body(W, H, BD, Ol);
  f.box(-0.2, H - 0.5, W + 0.4, 0.5, -0.3, 0.45, Tl); f.box(0.3, H, W - 0.6, 0.06, -BD + 0.3, -0.3, mixc(Ol, '#55545C', 0.5)); roofJunk(f, W, H, BD);
  const sid = f.box(0.9, 3.25, 9.2, 0.9, 0, 0.14, C.bankS);
  f.sign(0.95, 3.3, 9.1, 0.8, 0.145, mkTex(9.1, 0.8, (x, cw, ch) => { plate(x, cw, ch, C.bankS, '#7C93CF', ch * 0.06); txt(x, 'FIRST OCEANSIDE SAVINGS BANK', cw / 2, ch * 0.54, { size: ch * 0.56, fam: F.ui, weight: 600, fill: '#F2F5FA', maxW: cw * 0.94 }); }), { id: sid });
  const bid = f.box(-0.15, 4.5, W + 0.3, 0.95, 0, 0.55, Tl); for (let i = 0; i < 5; i++) f.box(0.3 + i * 2.14, 4.72, 1.85, 0.5, 0.55, 0.57, '#F1F0E6');
  f.box(-0.25, 5.45, W + 0.5, 0.12, 0, 0.65, '#2F7F6C', { id: bid });
  f.door(1.3, 0.85, 2.6, '#C9D6DE', { glass: true, fr: C.silver, lit: true }); f.door(2.15, 0.85, 2.6, '#C9D6DE', { glass: true, fr: C.silver, lit: true, hand: 'l' });
  const at = f.box(4.0, 0.9, 0.95, 1.5, 0, 0.14, '#8E959B'); f.box(4.14, 1.7, 0.67, 0.45, 0.14, 0.16, '#4F86C6', { night: '#8FC4FF', emit: 1 }); f.box(4.2, 1.2, 0.55, 0.3, 0.14, 0.17, '#5B6168');
  f.win(5.7, 1.25, 4.2, 1.6, { fr: '#DDE7EC', ft: 0.1, lit: true, glint: true });
  winGrid(f, 0.3, W - 0.3, 6.6, 2, 3.1, 4, { fr: Tl, w: 1.05, lit: 0.5 });
  fireEscape(f, 2.6, 5.6, [6.2, 9.3], '#5E8F86');
  winGrid(backOf(f, W, BD), 1, W - 1, 5, 2, 3.2, 3, { fr: Tl, lit: 0.4 });
  label('First Oceanside Savings Bank', -23.5, 14.5, FZ, true, 23);
}

function buildHotel() {
  const f = Facade(-42, FZ, 'n'), g = Facade(-56, FZ, 'w'), W = 14, D = 22, gh = 4.6, fh = 3.2, fl = 5, H = gh + fl * fh + 0.6, K = C.hotel, Mr = C.hotelT;
  box(-49, 0, FZ + D / 2, W, H, D, K); solid(-56, FZ, -42, FZ + D);
  const turret = (x, z) => { const id = cyl(x, gh, z, 2.3, H - gh + 0.3, K, { seg: 16 }); cyl(x, H + 0.3, z, 3.1, 0.55, Mr, { seg: 16 }); cyl(x, H + 0.85, z, 2.6, 0.4, '#7E434E', { seg: 16 }); cyl(x, gh - 0.3, z, 2.5, 0.4, Mr, { seg: 16 }); solid(x - 1.6, z - 1.6, x + 1.6, z + 1.6);
    for (let j = 0; j < fl; j++) { cyl(x, gh + (j + 1) * fh - 0.25, z, 2.42, 0.28, Mr, { seg: 16 }); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + Math.PI / 8, lit = rnd() < 0.35, wx = x + Math.sin(a) * 2.28, wz = z + Math.cos(a) * 2.28, v = gh + j * fh + 0.9; const fid = addGeo(G.box, M(wx, v + 0.85, wz, 1.0, 1.9, 0.12, 0, a), Mr); addGeo(G.box, M(x + Math.sin(a) * 2.32, v + 0.85, z + Math.cos(a) * 2.32, 0.78, 1.66, 0.12, 0, a), C.glass, { night: lit ? C.lit : C.dark, emit: lit ? 1 : 0 }); } } };
  turret(-56, FZ); turret(-42.6, FZ); turret(-56, FZ + D);
  for (const [F2, L] of [[f, W], [g, D]]) {
    for (let j = 0; j <= fl; j++) F2.box(-0.1, gh + j * fh - 0.25, L + 0.2, 0.28, 0, 0.14, Mr);
    F2.box(-0.4, H - 0.2, L + 0.8, 0.5, -0.3, 0.7, Mr); F2.box(-0.2, H + 0.3, L + 0.4, 0.3, -0.3, 0.5, '#7E434E');
    winGrid(F2, 2.4, L - 2.4, gh + 0.9, fl, fh, Math.round((L - 4.8) / 2.6), { fr: Mr, w: 1.1, h: 1.9, lit: 0.35, sill: false, my: 0 });
    const n = Math.round((L - 5.5) / 3.6), sw = (L - 5.5) / n;
    for (let i = 0; i < n; i++) { const u = 2.75 + i * sw + 0.3, door = F2 === f && i === 1; if (door) F2.door(u + 0.4, sw - 1.4, 2.9, '#EDE3B0', { glass: true, fr: Mr, lit: true }); else F2.win(u, 0.7, sw - 0.6, 2.7, { fr: Mr, ft: 0.1, mx: 1, lit: true, litCol: '#F6E58A' }); F2.sph(u + (sw - 0.6) / 2, 3.7, 0, sw - 0.3, 1.9, 2.4, Mr); }
  }
  f.box(0, 0, W, 0.45, 0, 0.1, '#B8AE74'); g.box(0, 0, D, 0.45, 0, 0.1, '#B8AE74');
  box(-49, H, FZ + D / 2, W - 0.8, 0.08, D - 0.8, mixc(K, '#55545C', 0.45)); roofJunk(Facade(-56, FZ + D, 's'), W, H, D);
  // the vertical HOTEL blade over the pavement
  const x = -49.5, z0 = FZ - 2.4, id = box(x, 8.4, z0 + 0.95, 0.4, 9.6, 1.9, '#D9D9D4'); for (const v of [10, 13, 16]) box(x, v, FZ - 0.25, 0.1, 0.1, 0.6, C.metal);
  const tex = mkTex(1.7, 9.4, (c, cw, ch) => { plate(c, cw, ch, '#EDEBE3', '#9C9A93', cw * 0.05); [...'HOTEL'].forEach((l, i) => txt(c, l, cw / 2, ch * (0.13 + i * 0.185), { size: cw * 0.86, fill: '#E3402F', fam: F.caps })); });
  Facade(x - 0.205, z0, 'w').sign(0.1, 8.5, 1.7, 9.4, 0, tex, { id }); Facade(x + 0.205, z0 + 1.9, 'e').sign(0.1, 8.5, 1.7, 9.4, 0, tex, { id });
  label('Hotel', -49, H + 3, FZ + 6, true, 19);
}

function buildSouthRow() {
  const N = x => Facade(x, FZ, 'n');
  rowHouse(N(-29), 6, { wall: '#E6CF4E', trim: '#3F63B5', bay: 1, bayCol: '#EAD765', floors: 2, stoop: true, doorU: 0.5, door: '#2E4C96', bayRoof: '#2E4C96' });
  rowHouse(N(-35), 7, { wall: '#8E5C9B', trim: '#3B5FB0', bay: 1, floors: 2, bayRoof: '#2F4A8C', shop: { bg: '#D9457E', frame: '#4A5568', door: '#4A5568', draw(x, cw, ch) {
    txt(x, 'Reflections', cw / 2, ch * 0.5, { size: ch * 0.66, fam: F.script, fill: '#F6C177', stroke: '#8A2A52', lw: ch * 0.04, maxW: cw * 0.62 });
    x.fillStyle = '#E8B98A'; x.strokeStyle = C.ink; x.lineWidth = ch * 0.03; x.beginPath(); x.ellipse(cw * 0.1, ch * 0.5, cw * 0.065, ch * 0.3, -0.2, 0, 7); x.fill(); x.stroke();
    ['#D8342C', '#F2C230', '#3FA65A', '#3F7FD0', '#8A4BC0'].forEach((c, i) => { x.fillStyle = c; x.beginPath(); x.arc(cw * (0.06 + i * 0.02), ch * (0.5 + Math.sin(i * 1.3) * 0.12), ch * 0.06, 0, 7); x.fill(); });
    x.strokeStyle = '#C98A4B'; x.lineWidth = ch * 0.07; x.beginPath(); x.moveTo(cw * 0.86, ch * 0.72); x.lineTo(cw * 0.95, ch * 0.25); x.stroke(); x.strokeStyle = '#6F8FD0'; x.lineWidth = ch * 0.11; x.beginPath(); x.moveTo(cw * 0.845, ch * 0.8); x.lineTo(cw * 0.86, ch * 0.7); x.stroke();
  } } });
  const pf = N(17); rowHouse(pf, 10, { wall: C.petal, trim: C.mint, floors: 2, cornice: C.mint, shop: { name: 'The Petalphile', bg: '#F7EE8A', fg: '#9A2C9B', fam: F.script, frame: '#F4F1EA', door: '#F4F1EA', doorRight: true } });
  pf.slabVD(-0.1, 10.2, 4.35, 0, 4.1, 0.9, 0.12, C.mint);
  for (const [u, d, s] of [[7.0, 0.5, 1], [7.5, 0.95, 0.8], [6.5, 1.0, 0.9], [9.3, 0.5, 1], [9.7, 1.0, 0.8], [6.1, 0.45, 0.7]]) pot(pf, u, d, s, pick(['#3F7FD0', '#B8623A', '#3AA6A0']));
  rowHouse(N(26), 9, { wall: '#7FB2D9', trim: '#F4F1EA', bay: 1, bayOff: 1.5, floors: 2, stoop: true, doorU: 0.8, cornice: '#4F7FA6' });
  rowHouse(N(36), 10, { wall: '#D98C5F', trim: '#F7E7C6', floors: 3, cols: 4, cornice: '#A85F3A', shop: { name: 'YOUR BASSET DESIRES', bg: '#F7E7C6', fg: '#A8402A', frame: '#A85F3A' } });
  winGrid(Facade(36, FZ + BD, 'e'), 1, BD - 1, 4.9, 3, 3.2, 4, { fr: '#F7E7C6', lit: 0.45 });
  label('Reflections', -38.5, 13, FZ, false, 12); label('The Petalphile', 12, 13, FZ, false, 23);
}
