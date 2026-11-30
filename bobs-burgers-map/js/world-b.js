'use strict';
/* North side of Ocean Avenue: Mort's, the Store Next Door and their neighbours. */
function fireEscape(f, u, w, levels, color) {
  const id = newId(), o = { id };
  levels.forEach((v, i) => {
    f.box(u, v, w, 0.08, 0, 1.15, color, o); f.box(u, v + 0.95, w, 0.05, 1.1, 1.15, color, o);
    for (let k = 0; k <= 6; k++) f.box(u + (w - 0.05) * k / 6, v + 0.08, 0.05, 0.9, 1.1, 1.15, color, o);
    for (const k of [u, u + w - 0.05]) f.box(k, v + 0.08, 0.05, 0.9, 0, 1.15, color, o);
    if (i < levels.length - 1) f.slabUV(u + 0.5, v + 0.05, u + w - 0.5, levels[i + 1], 0.1, 0.35, 0.9, color, o);
  });
  for (const k of [u + 0.2, u + 0.6]) f.box(k, 2.7, 0.05, levels[0] - 2.7, 0.5, 0.55, color, o);
  for (let v = 2.9; v < levels[0]; v += 0.35) f.box(u + 0.2, v, 0.45, 0.04, 0.5, 0.55, color, o);
}
function fence(x0, x1, z, h, color, iron) { // closes the slots between buildings
  const id = newId(), n = Math.max(2, Math.round((x1 - x0) / (iron ? 0.16 : 0.24)));
  for (let i = 0; i < n; i++) box(x0 + (x1 - x0) * (i + .5) / n, 0, z, iron ? 0.05 : (x1 - x0) / n - 0.02, h - (iron ? 0 : (i % 2) * 0.06), iron ? 0.05 : 0.06, color, iron ? { id } : undefined);
  if (iron) for (const v of [0.15, h - 0.2]) box((x0 + x1) / 2, v, z, x1 - x0, 0.06, 0.06, color, { id });
  solid(x0, z - 0.2, x1, z + 0.2);
}

function buildMorts() {
  const f = Facade(-19, -FZ, 's'), B = C.mortB, L = C.mortL, Ld = C.mortLd, A = C.mortA, W = 14, H = 13.2;
  const wid = f.body(W, H, BD, B); dashes(f, 0.1, W - 0.1, 0, H - 0.9, '#1C55AC', wid);
  f.box(-0.25, H - 0.5, W + 0.5, 0.5, -0.4, 0.5, C.mortBd); f.box(-0.1, H - 0.78, W + 0.2, 0.28, 0, 0.3, C.mortBd);
  f.box(0.3, H, W - 0.6, 0.06, -BD + 0.3, -0.4, C.roofD); roofJunk(f, W, H, BD);
  for (const u of [1.1, 9.3]) { // twin gabled bay stacks
    const bw = 3.6; f.box(u, 5.6, bw, 5.9, 0, 0.9, L); f.box(u - 0.15, 5.35, bw + 0.3, 0.25, 0, 1.05, Ld); f.box(u + 0.3, 5.1, bw - 0.6, 0.25, 0, 0.7, Ld);
    for (let j = 0; j < 2; j++) {
      const v = 6.1 + j * 3.2;
      for (let k = 0; k < 2; k++) f.win(u + 0.38 + k * 1.52, v, 1.32, 1.9, { d: 0.9, fr: Ld, ft: 0.09, my: 1, mx: 1, lit: true });
      f.prism(u - 0.2, v + 2.15, bw + 0.4, 0.8, 0, 1.0, Ld);
      f.slabUV(u - 0.3, v + 2.12, u + bw / 2, v + 3.02, 0.1, 0, 1.12, '#2F3757'); f.slabUV(u + bw / 2, v + 3.02, u + bw + 0.3, v + 2.12, 0.1, 0, 1.12, '#2F3757');
    }
  }
  // awning board with its arched crest and scalloped edge
  f.slabVD(1.6, 10.8, 5.0, 0, 4.85, 1.68, 0.1, A);
  const aid = f.box(1.6, 3.5, 10.8, 1.4, 1.6, 1.75, A); f.disc(7, 4.9, 1.6, 2.1, 0.15, A, { half: 'top', sy: 0.56, id: aid });
  for (let i = 0; i < 18; i++) f.disc(1.9 + i * 0.6, 3.5, 1.6, 0.3, 0.15, A, { half: 'bot', id: aid });
  for (const u of [1.6, 12.3]) f.box(u, 3.5, 0.1, 1.4, 0, 1.6, A, { id: aid });
  f.sign(2.4, 3.55, 9.2, 1.3, 1.756, mkTex(9.2, 1.3, (x, cw, ch) => {
    x.fillStyle = A; x.fillRect(0, 0, cw, ch);
    txt(x, 'FUNERAL', cw / 2, ch * 0.4, { size: ch * 0.6, fam: F.serif, weight: 700, fill: C.gold, stroke: '#6B4A12', maxW: cw * 0.6 });
    txt(x, 'Home & Crematorium', cw / 2, ch * 0.84, { size: ch * 0.24, fam: F.serif, weight: 700, fill: C.gold, maxW: cw * 0.6 });
  }), { id: aid });
  f.sign(5.6, 4.92, 2.8, 0.9, 1.756, mkTex(2.8, 0.9, (x, cw, ch) => { x.fillStyle = A; x.fillRect(0, 0, cw, ch); txt(x, "It's your", cw / 2, ch * 0.52, { size: ch * 0.62, fam: F.script, fill: C.gold, maxW: cw * 0.9 }); }), { id: aid });
  for (const u of [5.0, 9.0]) { const id = f.cyl(u, 0.25, 1.35, 0.25, 3.0, '#B4B8D8', { seg: 12 }); f.box(u - 0.36, 0, 0.72, 0.25, 1.0, 1.7, '#B4B8D8', { id }); f.box(u - 0.33, 3.25, 0.66, 0.25, 1.02, 1.68, '#B4B8D8', { id }); const a = f.pt(u - 0.3, 0, 1.05), b = f.pt(u + 0.3, 0, 1.65); solid(a[0], a[2], b[0], b[2]); }
  f.door(5.9, 1.1, 2.9, C.mortDoor, { fr: C.mortBd, panel: '#A9521A' }); f.door(7.0, 1.1, 2.9, C.mortDoor, { fr: C.mortBd, panel: '#A9521A', hand: 'l' });
  f.box(5.6, 3.0, 2.8, 0.22, 0, 0.2, Ld);
  for (const u of [2.5, 10.7]) { f.box(u - 0.1, 1.1, 1.0, 1.3, 0, 0.1, L); f.disc(u + 0.4, 2.4, 0, 0.5, 0.1, L, { half: 'top' }); const g = f.box(u, 1.2, 0.8, 1.2, 0, 0.12, C.glass, { night: C.lit, emit: 1 }); f.disc(u + 0.4, 2.4, 0, 0.4, 0.12, C.glass, { half: 'top', id: g, night: C.lit, emit: 1 }); f.box(u + 0.37, 1.2, 0.06, 1.55, 0, 0.14, L); f.box(u - 0.15, 1.0, 1.1, 0.1, 0, 0.2, L); }
  for (const u of [5.45, 8.55]) { const id = f.box(u - 0.09, 1.95, 0.18, 0.3, 0.06, 0.24, C.gold, { night: '#FFE9A0', emit: 1 }); f.box(u - 0.03, 2.25, 0.06, 0.12, 0, 0.2, '#8A6A1C', { id }); }
  f.box(5.3, 0, 3.4, 0.06, 0, 1.75, '#A9A6B4');
  label("It's Your Funeral Home & Crematorium", -12, 15, -FZ, true, -22);
  // rear: red fire escape and the crematory flue
  const b = Facade(-5, -FZ - BD, 'n'); dashes(b, 0.1, W - 0.1, 0, H - 0.9, '#1C55AC', wid);
  winGrid(b, 6.5, 13.5, 5.2, 2, 3.6, 2, { fr: Ld, lit: 0.5 }); for (const v of [4.2, 7.8]) b.door(3.1, 0.9, 2.1, '#3A5FA8', { fr: Ld, rows: 1, cols: 1 }), b.win(1.2, v + 1, 1, 1.6, { fr: Ld, my: 1 });
  b.door(7.5, 1.3, 2.4, '#55504C', { fr: Ld, rows: 1, cols: 1 });
  fireEscape(b, 0.7, 4.6, [4.2, 7.8, 11.4], '#B5453C');
  const fl = b.cyl(11.6, 0, 0.45, 0.4, H + 2.2, '#7E8088', { seg: 10 }); b.cyl(11.6, H + 2.2, 0.45, 0.5, 0.3, '#5F6168', { seg: 10 });
}

const STORE_NAMES = [["IT'S A BINDERFUL LIFE", 'Folders and Binders'], ['A FRIDGE TOO FAR', 'Used Appliances'], ["BETTY'S MACHETES", ''], ['EARTH, WIND & TIRES', ''], ['FERN, BABY, FERN', 'Discount Fern Store'], ["NOTHIN' BUT NOTARIES", ''], ['SIT AND SPIN', 'Pottery'], ['TANDEMONIUM', 'All Your Tandem Bike Needs'], ['NORTH BY NORTH VEST', ''], ['QUILTY AS CHARGED', 'Quilt Shop'], ['THE NIGHTLIGHT ZONE', ''], ['THE OUTLET OUTLET', 'Electrical Supplies'], ['LADY AND THE CLAMP', 'Hardware for Her'], ['MEET THE PATENTS', 'Patent Attorney'], ['ANNIE GET YOUR GUM', ''], ['VALLEY OF THE DOILIES', ''], ['YES, WIRE HANGERS!', ''], ['TALK TO THE HAND', 'Glove Store'], ['BEND IT LIKE BEDPAN', 'Medical Supplies'], ['', '']];
DYN.storeIdx = 0;
function buildStore() {
  const f = Facade(4.8, -FZ, 's'), O = C.storeO, Tm = C.storeT, W = 11, H = 14.4, gh = 4.6;
  f.body(W, H, BD, O);
  const sid = f.box(0.5, 3.25, 7.4, 1.25, 0, 0.25, Tm);
  DYN.storeTex = mkTex(7.16, 1.0, (x, cw, ch) => {
    const [a, b] = STORE_NAMES[DYN.storeIdx]; plate(x, cw, ch, C.storeC, C.ink, ch * 0.03);
    if (!a) return; txt(x, a, cw / 2, ch * (b ? 0.4 : 0.54), { size: ch * (b ? 0.5 : 0.62), fill: C.ink, maxW: cw * 0.92 });
    if (b) txt(x, b.toUpperCase(), cw / 2, ch * 0.8, { size: ch * 0.2, fam: F.ui, weight: 600, fill: C.ink, maxW: cw * 0.9 });
  });
  DYN.storeSign = f.sign(0.62, 3.38, 7.16, 1.0, 0.256, DYN.storeTex, { id: sid });
  const p = f.pt(4.2, 3.9, 0.4); DYN.storePos = new T.Vector3(p[0], p[1], p[2]);
  // shop door with arched fanlight, display window
  const did = f.box(0.95, 0, 1.35, 2.6, 0, 0.1, Tm); f.win(1.2, 0.45, 0.85, 1.95, { ft: 0, d: 0.1, lit: false, glint: true });
  f.disc(1.62, 2.72, 0, 0.56, 0.08, Tm, { half: 'top', id: did }); f.disc(1.62, 2.72, 0, 0.42, 0.11, '#FBE7A0', { half: 'top' });
  f.win(3.35, 0.85, 4.2, 2.1, { fr: Tm, ft: 0.14, glint: true, lit: false });
  f.box(0.5, 0, 7.4, 0.55, 0, 0.1, Tm);
  // arched side entry up to the flats
  const rid = f.box(8.3, 0, 2.0, 2.9, 0, 0.03, '#7A4A22'); f.disc(9.3, 2.9, 0, 1.0, 0.03, '#7A4A22', { half: 'top', id: rid }); f.disc(9.3, 2.9, 0, 1.22, 0.02, Tm, { half: 'top' });
  for (const u of [8.08, 10.3]) f.box(u, 0, 0.22, 2.95, 0, 0.14, Tm);
  Facade(4.8, -FZ, 's', 0.6).door(8.75, 1.1, 2.3, C.doorBr, { fr: Tm, panel: C.doorBrD });
  for (let i = 0; i < 3; i++) f.box(8.45, 0, 1.7, 0.2 * (3 - i), 0.03 + i * 0.3, 0.03 + (i + 1) * 0.3, C.stone);
  { const a = f.pt(8.45, 0, 0), b = f.pt(10.15, 0, 0.93); solid(a[0], a[2], b[0], b[2]); }
  // the bow front
  const bw = f.bow(6.2, gh + 0.3, 7.2, H - gh - 0.9, 1.5, O);
  for (const v of [gh, gh + 4.5, H - 1.05]) { f.box(-0.1, v, W + 0.2, 0.3, 0, 0.2, Tm); f.bow(6.2, v, 7.5, 0.3, 1.66, Tm); }
  for (let j = 0; j < 2; j++) for (let k = -2; k <= 2; k++) {
    const th = k * 0.275, v = gh + 1.1 + j * 4.5 + 1.2, at = r => [6.2 + r * Math.sin(th), bw.c + r * Math.cos(th)], lit = rnd() < 0.8, nc = lit ? C.lit : C.dark;
    let q = at(bw.r); const fid = f.geo(G.box, q[0], v, q[1], 1.3, 2.5, 0.14, Tm, { ry: th });
    q = at(bw.r + 0.04); f.geo(G.box, q[0], v, q[1], 1.08, 2.28, 0.12, C.glass, { ry: th, night: nc, emit: lit ? 1 : 0 });
    q = at(bw.r + 0.07); f.geo(G.box, q[0], v, q[1], 1.08, 0.07, 0.12, Tm, { ry: th, id: fid }); f.geo(G.box, q[0], v, q[1], 0.07, 2.28, 0.12, Tm, { ry: th, id: fid });
  }
  for (let j = 0; j < 2; j++) for (const u of [0.55, W - 1.4]) f.win(u, gh + 1.5 + j * 4.5, 0.85, 1.7, { fr: Tm, my: 1, sill: true });
  f.box(-0.2, H - 0.5, W + 0.4, 0.5, -0.3, 0.45, Tm); f.bow(6.2, H - 0.5, 8.0, 0.5, 1.95, Tm);
  f.box(0.3, H, W - 0.6, 0.06, -BD + 0.3, -0.3, C.roofD); roofJunk(f, W, H, BD);
  const b = backOf(f, W, BD); winGrid(b, 0.5, W - 0.5, 5.6, 2, 4.4, 3, { fr: Tm, lit: 0.5 }); b.door(1.2, 1, 2.2, '#8A5A2A', { fr: Tm, rows: 1, cols: 1 }); b.win(5, 1.3, 1.6, 1.3, { fr: Tm, mx: 1 });
  const pp = newId(); b.box(9.6, 0.3, 0.1, H - 1, 0, 0.12, '#8D949C', { id: pp }); b.box(6.2, 3.6, 3.5, 0.1, 0, 0.12, '#8D949C', { id: pp });
  label('Store Next Door', 10.3, 16, -FZ, true, -16.5);
}

function buildNorthRow() {
  const S = (x, o) => Facade(x, -FZ, 's'), side = (f, W, dir, x, z, n, fl, gh, fh, trim) => winGrid(Facade(x, z, dir), 1, BD - 1, gh + 1, fl, fh, n, { fr: trim, lit: 0.45 });
  rowHouse(S(-28), 8.7, { wall: '#A8423F', trim: '#EAD9AE', bay: 1, bayRoof: '#5A2A2C', shop: { name: "For Pete's Cake", bg: '#F6C6D4', fg: '#9B2C55', fam: F.script, frame: '#EAD9AE' } });
  rowHouse(S(-37), 9, { wall: '#D9B36A', trim: '#F6EDCB', floors: 2, shop: { name: 'YOU WERE FRAMED', bg: '#3B2A4A', fg: '#F7D774', frame: '#8A6A3A' } });
  rowHouse(S(-45), 8, { wall: '#6FB7A8', trim: '#F4F1EA', bay: 1, floors: 2, shop: { name: 'FLOORING SHOWCASE', bg: '#F4E3B2', fg: '#7A4B2A', frame: '#F4F1EA' } });
  const cb = rowHouse(S(-56), 11, { wall: '#7F95A8', trim: '#E4E7EA', floors: 3, bay: 2, cornice: '#5E7386', shop: { name: 'OCEAN MARKET', bg: '#2E7D4F', fg: '#FDF6D8', frame: '#5E7386' } });
  winGrid(Facade(-56, -FZ - BD, 'w'), 1, BD - 1, 4.9, 3, 3.2, 4, { fr: '#E4E7EA', lit: 0.45 });
  rowHouse(S(15.8), 10.2, { wall: C.brick, trim: C.stone, cornice: '#B8B4B5', floors: 2, gh: 4.4, cols: 3, base: C.brickD, shop: { name: 'OOH LA LIQUOR', bg: '#3B2A4A', fg: '#F7D774', frame: C.stone, door: '#3B2B28' } });
  rowHouse(S(26), 10, { wall: '#C7A0C9', trim: '#F4F1EA', floors: 2, bay: 2, cornice: '#8D6A9A', shop: { name: 'YOUR BASSET DESIRES', bg: '#F4E3B2', fg: '#6B3F7A', frame: '#8D6A9A' } });
  winGrid(Facade(36, -FZ, 'e'), 1, BD - 1, 4.9, 2, 3.2, 4, { fr: '#F4F1EA', lit: 0.45 });
  fence(-5, -4, -FZ - 0.25, 2.1, '#2A2A30', true); fence(-5, -4, -FZ - BD + 0.3, 2.3, '#55504C', true);
  fence(4, 4.8, -FZ - 0.3, 2.2, C.woodD); fence(4, 4.8, -FZ - BD + 0.4, 2.0, '#8A5A34');
  label('Ocean Market', -50.5, 16, -FZ, false, -22); label('Flooring Showcase', -41, 13, -FZ, false, -17); label('You Were Framed', -32.5, 13, -FZ, false, -12); label("For Pete's Cake", -23.6, 13, -FZ, false, -27); label('Ooh La Liquor', 20.9, 13, -FZ, false, -22); label('Your Basset Desires', 31, 13, -FZ, false, -11);
}
