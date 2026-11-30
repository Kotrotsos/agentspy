'use strict';
/* Layout. x runs along Ocean Avenue (west, toward Wonder Wharf, is negative),
   z is negative on the Bob's Burgers side. One unit is one metre. */
const RW = 5, SW = 3.5, FZ = RW + SW, BD = 15, CURB = 0.15;
const XW = -56, XE = 36;                 // building lines at the block ends
const FRONT = [-69.5, -59.5], EAST = [39.5, 49.5]; // cross-street carriageways (x ranges)
const ROADS = [[-59.5, -RW, 53, RW], [-70.6, -28, FRONT[1], 28], [EAST[0], -28, EAST[1], 28], [XW, -FZ - BD - 4.5, XE, -FZ - BD], [XW, FZ + BD, XE, FZ + BD + 4.5]];
const backOf = (f, W, D) => { const p = f.pt(W, 0, -D); return Facade(p[0], p[2], { s: 'n', n: 's', e: 'w', w: 'e' }[f.dir]); };

function walk(x0, z0, x1, z1, curb) { // paving slabs; every slab is its own part so joints get inked
  const along = (x1 - x0) > (z1 - z0), L = along ? x1 - x0 : z1 - z0, far = Math.abs((x0 + x1) / 2) > 75 || Math.abs((z0 + z1) / 2) > 34;
  const n = Math.max(1, Math.round(L / (far ? 7 : 2.3))), cw = 0.32;
  let a0 = x0, b0 = z0, a1 = x1, b1 = z1;
  if (curb === 's') { box((x0 + x1) / 2, 0, z1 - cw / 2, x1 - x0, CURB, cw, C.curb); b1 -= cw; }
  if (curb === 'n') { box((x0 + x1) / 2, 0, z0 + cw / 2, x1 - x0, CURB, cw, C.curb); b0 += cw; }
  if (curb === 'w') { box(x0 + cw / 2, 0, (z0 + z1) / 2, cw, CURB, z1 - z0, C.curb); a0 += cw; }
  if (curb === 'e') { box(x1 - cw / 2, 0, (z0 + z1) / 2, cw, CURB, z1 - z0, C.curb); a1 -= cw; }
  for (let i = 0; i < n; i++) along ? box(a0 + (a1 - a0) * (i + .5) / n, 0, (b0 + b1) / 2, (a1 - a0) / n, CURB, b1 - b0, C.walk) : box((a0 + a1) / 2, 0, b0 + (b1 - b0) * (i + .5) / n, a1 - a0, CURB, (b1 - b0) / n, C.walk);
}

function buildGround() { // the core block only: Ocean Avenue between Front Street and the first cross street, with both alleys. The rest of town comes from the map.
  { const id = newId(); for (const [x0, z0, x1, z1] of [[-70.6, -28, -4, 28], [4, -28, 53, 28], [-4, -FZ, 4, 28], [-4, -28, 4, -FZ - BD]]) box((x0 + x1) / 2, -0.4, (z0 + z1) / 2, x1 - x0, 0.4, z1 - z0, C.road, { id }); } // asphalt, with a hole for the restaurant's basement
  box((XW + XE) / 2, 0, -FZ - BD - 2.25, XE - XW, 0.02, 4.5, '#5A5961'); // alley behind Bob's
  box((XW + XE) / 2, 0, FZ + BD + 2.25, XE - XW, 0.02, 4.5, '#5A5961');
  walk(-59.5, -FZ, 39.5, -RW, 's'); walk(-59.5, RW, 39.5, FZ, 'n');
  for (const [z0, z1] of [[-28, -FZ], [FZ, 28]]) { walk(-59.5, z0, XW, z1, 'w'); walk(XE, z0, 39.5, z1, 'e'); walk(49.5, z0, 53, z1, 'w'); }
  walk(49.5, -FZ, 53, -RW, 's'); walk(49.5, RW, 53, FZ, 'n');
  // crosswalks where Ocean Avenue meets the cross streets
  for (const x of [-58.2, 38.2]) for (let i = 0; i < 7; i++) box(x, 0, -4.2 + i * 1.4, 1.8, 0.012, 0.55, '#DAD8D2');
  for (let i = 0; i < 7; i++) for (const z of [-7, 7]) box(-68.6 + i * 1.3, 0, z, 0.5, 0.012, 2.2, '#DAD8D2');
  // manholes and storm drains
  for (const [x, z] of [[-12, 1.2], [21, -1.4], [-40, 0.8]]) cyl(x, 0, z, 0.5, 0.012, '#3C3B42', { seg: 14 });
  for (const x of [-30, -3, 24]) for (const z of [-RW + 0.25, RW - 0.25]) box(x, 0, z, 0.9, 0.014, 0.35, '#2F2E34');
}

function dashes(f, u0, u1, v0, v1, color, id, d, skip) { // the show's sparse clapboard ticks; `skip` rects keep them off openings
  for (let v = v0 + 0.3; v < v1; v += 0.46) { let u = u0 + rr(0, 1.2); while (u < u1 - 0.4) { const w = Math.min(rr(0.3, 1.3), u1 - u); if (rnd() < 0.6 && !(skip || []).some(r => u < r[2] && u + w > r[0] && v < r[3] && v + 0.05 > r[1])) f.quad(u, v, w, 0.05, (d || 0) + 0.012, color, { id }); u += w + rr(0.4, 1.6); } }
}
function roofJunk(f, W, H, D) { // vents, AC boxes, hatch
  const n = 2 + Math.floor(rnd() * 3);
  for (let i = 0; i < n; i++) { const u = rr(1, W - 1.5), d = -rr(2, D - 2), s = rr(0.6, 1.3); f.box(u, H, s, rr(0.4, 0.9), d - s, d, pick(['#8A8C92', '#6F7178', '#9A9488'])); }
  f.cyl(rr(1, W - 1), H, -rr(2, D - 2), 0.12, rr(0.6, 1.2), '#55565C', { seg: 8 });
}

/* Generic Victorian row building for the rest of the street. */
function rowHouse(f, W, o) {
  o = Object.assign({ wall: '#C9B58A', trim: C.white, floors: 2, gh: 3.9, fh: 3.2, depth: BD, bay: 0 }, o);
  const { wall, trim, floors, gh, fh, depth } = o, H = gh + floors * fh + 0.9, wid = f.body(W, H, depth, wall);
  f.box(-0.2, H - 0.45, W + 0.4, 0.45, -0.3, 0.5, o.cornice || trim); f.box(-0.1, H - 0.75, W + 0.2, 0.3, 0, 0.28, o.cornice || trim);
  for (let u = 0.35; u < W; u += 1.1) f.box(u, H - 1.1, 0.18, 0.4, 0, 0.3, o.cornice || trim);
  f.box(0.25, H, W - 0.5, 0.06, -depth + 0.25, -0.3, mixc(wall, '#55545C', 0.5)); roofJunk(f, W, H, depth);
  const wo = { fr: trim, lit: 0.45 };
  if (o.bay) { // projecting bay stacks
    const bw = Math.min(3.2, W / o.bay - 1.2);
    for (let b = 0; b < o.bay; b++) {
      const u = W * (b + .5) / o.bay - bw / 2 + (o.bay === 1 ? (o.bayOff || 0) : 0), bid = f.box(u, gh + 0.5, bw, floors * fh - 0.2, 0, 0.8, o.bayCol || wall);
      f.box(u - 0.15, gh + 0.3, bw + 0.3, 0.25, 0, 0.95, trim); f.box(u - 0.15, gh + floors * fh + 0.3, bw + 0.3, 0.25, 0, 0.95, trim);
      for (let j = 0; j < floors; j++) { for (let k = 0; k < 2; k++) f.win(u + 0.3 + k * (bw - 0.6) / 2 + 0.08, gh + 1.1 + j * fh, (bw - 0.6) / 2 - 0.16, 1.7, Object.assign({ d: 0.8, my: 1 }, wo)); if (j) f.box(u - 0.08, gh + 0.5 + j * fh - 0.1, bw + 0.16, 0.16, 0, 0.88, trim); }
      if (o.bayRoof) f.prism(u - 0.2, gh + floors * fh + 0.55, bw + 0.4, 0.9, 0, 0.95, o.bayRoof);
    }
    if (o.bay === 1 && W > 6.5) winGrid(f, o.bayOff > 0 ? 0.3 : W / 2 + bw / 2, o.bayOff > 0 ? W / 2 - bw / 2 + o.bayOff : W - 0.3, gh + 1.1, floors, fh, 1, Object.assign({ w: 0.9 }, wo));
  } else winGrid(f, 0.3, W - 0.3, gh + 1.0, floors, fh, o.cols || Math.max(2, Math.round(W / 2.6)), wo);
  if (o.shop) { // storefront: sign band, display window, door
    const s = o.shop, sid = f.box(0.4, gh - 1.05, W - 0.8, 0.95, 0, 0.18, s.frame || trim);
    f.sign(0.5, gh - 0.97, W - 1.0, 0.8, 0.185, mkTex(W - 1, 0.8, (x, cw, ch) => { plate(x, cw, ch, s.bg || '#FBF3D0', s.bg, 0); if (s.draw) return s.draw(x, cw, ch); txt(x, s.name, cw / 2, ch * 0.53, { size: ch * 0.6, fam: s.fam || F.caps, fill: s.fg || C.ink, maxW: cw * 0.9, weight: s.weight }); }), { id: sid });
    const du = s.doorRight ? W - 1.9 : 0.7;
    f.door(du, 1.1, 2.5, s.door || trim, { glass: true, fr: s.frame || trim, lit: true });
    f.win(s.doorRight ? 0.7 : 2.3, 0.7, W - 3.1, gh - 2.1, { fr: s.frame || trim, mx: W > 8 ? 2 : 1, glint: true, lit: true, ft: 0.12 });
    f.box(0, 0, W, 0.5, 0, 0.08, o.base || trim);
  } else { // residential ground floor, optional stoop
    const sv = o.stoop ? 1.2 : 0, du = o.doorU === undefined ? 0.9 : o.doorU, ff = sv ? Facade(...f.pt(0, 0, 0).filter((_, i) => i !== 1), f.dir, sv) : f;
    ff.door(du, 1.15, 2.5, o.door || '#5B3A2A', { fr: trim });
    if (sv) { for (let i = 0; i < 6; i++) f.box(du - 0.35, 0, 1.85, sv * (6 - i) / 6, i * 0.32, (i + 1) * 0.32, o.stoopCol || C.stone); for (const k of [du - 0.45, du + 1.5]) f.box(k, 0, 0.14, sv + 0.9, 0, 1.95, o.stoopCol || C.stone); const a = f.pt(du - 0.45, 0, 0), b = f.pt(du + 1.64, 0, 1.95); solid(a[0], a[2], b[0], b[2]); }
    winGrid(f, du + 1.6, W - 0.3, sv + 0.9, 1, 1, Math.max(1, Math.round((W - du - 2) / 2.6)), Object.assign({ h: 1.6 }, wo));
    f.box(0, 0, W, sv + 0.35, 0, 0.07, o.base || o.cornice || trim);
  }
  const fb = backOf(f, W, depth); winGrid(fb, 0.5, W - 0.5, gh + 1, floors, fh, Math.max(2, Math.round(W / 3.2)), { fr: trim, ft: 0.08, lit: 0.4 });
  fb.door(W / 2 - 0.5, 1, 2.2, '#5A5148', { fr: trim, rows: 1, cols: 1 });
  return { H, wid };
}

/* ---------------- BOB'S BURGERS: exterior dressing. The hollow shell and the rooms are in world-f.js / world-g.js ---------------- */
const BOB = { F1: CURB, C1: 4.2, F2: 5.9, C2: 9.25, FB: -2.75, SX: 2.25, SN: 2.55, S0: -9.3, S1: -16.4, BN: -16.2, wid: 0 }; // floor and ceiling heights, stairwell walls (wide at the door, narrow above), stair run, rear edge of the basement
const stairY = z => BOB.F1 + (BOB.S0 - z) * (BOB.F2 - BOB.F1) / (BOB.S0 - BOB.S1);
function frameRect(f, u, v, w, h, hu, hv, hw, hh, d0, d1, color, o) { // slab with a rectangular hole
  f.box(u, v, w, hv - v, d0, d1, color, o); f.box(u, hv + hh, w, v + h - hv - hh, d0, d1, color, o); f.box(u, hv, hu - u, hh, d0, d1, color, o); f.box(hu + hw, hv, u + w - hu - hw, hh, d0, d1, color, o);
}
function buildBobs() {
  const f = Facade(-4, -FZ, 's'), Gr = C.bobG, Y = C.bobY, wid = BOB.wid = newId(), F1 = BOB.F1, DG = '#62AE2C';
  f.box(0, 9.4, 8, 1.3, -0.5, 0, Gr, { id: wid });                      // false front
  f.prism(0, 9.4, 8, 1.5, -BD, -0.5, Gr, { id: wid });                  // attic gable
  f.slabUV(-0.3, 9.33, 4, 10.98, 0.14, -BD - 0.3, -0.5, C.roof); f.slabUV(4, 10.98, 8.3, 9.33, 0.14, -BD - 0.3, -0.5, C.roof);
  dashes(f, 0.1, 7.9, 0, 10.4, DG, wid, 0, [[0.3, 0, 1.8, 3.5], [1.95, 0.6, 6.05, 3.55], [6.2, 0, 7.6, 3.6], [0.4, 5.3, 3.9, 10.4], [4.4, 6, 7.6, 9.7]]);
  const fe = Facade(4, -FZ, 'e'), fw = Facade(-4, -FZ - BD, 'w'); dashes(fe, 0.2, BD - 0.2, 0.5, 9.2, DG, wid); dashes(fw, 0.2, BD - 0.2, 0.5, 9.2, DG, wid, 0, [[1.4, 6.8, 2.8, 8.7], [7.7, 6.5, 9.1, 8.5]]);
  fw.win(7.9, BOB.F2 + 0.9, 1.0, 1.4, { fr: Y, ft: 0.09, my: 1, sill: true, see: true });   // Bob and Linda's bedroom window
  fw.win(1.6, BOB.F2 + 1.15, 1.0, 1.4, { fr: Y, ft: 0.09, my: 1, sill: true, see: true });   // the kitchen sink's window, on the side facing the funeral home
  // cornices: full-width main cornice, taller one over the bay tower
  const cid = f.box(-0.5, 10.7, 9, 0.5, -0.5, 0.6, Y); f.box(-0.3, 10.45, 8.6, 0.25, 0, 0.35, Y, { id: cid });
  for (const u of [4.55, 5.35, 6.15, 6.95, 7.7]) f.box(u, 10.0, 0.2, 0.45, 0, 0.32, Y);
  // bay window tower: hollow up to the apartment ceiling, so the living room gets its alcove
  const bid = f.box(0.6, 9.25, 3.1, 2.35, 0, 0.7, Y), bo = { id: bid };
  f.box(0.6, 5.9, 3.1, 1.05, 0.6, 0.7, Y, bo); f.box(0.6, 8.9, 3.1, 0.35, 0.6, 0.7, Y, bo);
  for (const [u, w] of [[0.6, 0.56], [2.0, 0.36], [3.2, 0.5]]) f.box(u, 6.95, w, 1.95, 0.6, 0.7, Y, bo);
  for (const u of [0.6, 3.6]) f.box(u, 5.9, 0.1, 3.35, 0, 0.6, Y, bo);
  f.box(0.45, 5.62, 3.4, 0.28, 0, 0.82, Y); f.box(0.9, 5.36, 2.5, 0.26, 0, 0.5, C.bobYd);
  f.box(0.3, 11.35, 3.7, 0.25, 0, 0.95, Y); f.box(0.1, 11.6, 4.1, 0.45, -0.3, 1.2, Y);
  for (const u of [0.72, 2.05, 3.38]) f.box(u, 10.95, 0.2, 0.4, 0.7, 0.98, Y);
  for (const u of [1.1, 2.3]) {
    glass(f, u + 0.06, 6.95, 0.84, 1.95, 0.65, true); f.box(u + 0.06, 7.9, 0.84, 0.06, 0.6, 0.7, Y, bo);
    f.box(u, 9.25, 0.96, 0.5, 0.7, 0.72, Gr); f.box(u, 9.95, 0.96, 0.28, 0.7, 0.72, Gr); f.box(u, 6.1, 0.96, 0.5, 0.7, 0.72, Gr);
    for (let k = 0; k < 5; k++) f.box(u + 0.08 + k * 0.18, 10.42, 0.08, 0.22, 0.7, 0.72, C.bobYd, bo);
  }
  // two narrow windows on the right (Gene's room)
  for (const u of [4.56, 6.2]) {
    frameRect(f, u, 6.2, 1.24, 3.3, u + 0.24, 6.56, 0.76, 1.72, 0, 0.12, Y, { id: newId() }); f.box(u - 0.1, 9.5, 1.44, 0.16, 0, 0.3, Y); f.box(u - 0.08, 6.08, 1.4, 0.14, 0, 0.26, Y);
    glass(f, u + 0.24, 6.56, 0.76, 1.72, 0.06); f.box(u + 0.24, 7.39, 0.76, 0.06, 0, 0.12, Y);
    f.box(u + 0.2, 8.6, 0.84, 0.4, 0.12, 0.14, Gr); for (let k = 0; k < 4; k++) f.box(u + 0.26 + k * 0.2, 9.12, 0.09, 0.22, 0.12, 0.14, C.bobYd);
    for (const k of [0.05, 1.05]) f.box(u + k, 5.86, 0.14, 0.24, 0, 0.2, Y);
  }
  f.box(3.95, 5.45, 0.34, 2.75, 0.15, 0.45, '#B5B5BD'); f.box(4.05, 8.2, 0.14, 0.3, 0, 0.3, '#9A9AA3'); // the grey blade between the windows
  const pid = newId(); f.box(0.12, 3.5, 0.07, 6.4, 0, 0.07, C.metal, { id: pid }); f.box(0.06, 9.9, 0.2, 0.3, 0, 0.14, C.metal, { id: pid });
  // sign and its two spotlights
  const sid = f.box(0.5, 4.05, 7, 1.4, 0, 0.22, C.signR);
  f.sign(0.5, 4.05, 7, 1.4, 0.226, mkTex(7, 1.4, (x, W, H) => {
    plate(x, W, H, C.signY, C.signR, H * 0.13); x.strokeStyle = C.ink; x.lineWidth = H * 0.022; x.strokeRect(H * 0.13, H * 0.13, W - H * 0.26, H - H * 0.26);
    const parts = [['B', 1], ["OB'S", 0.76], [' ', 0.5], ['B', 1], ['URGERS', 0.76]]; let size = H * 0.66, tw = 0;
    const meas = () => { tw = 0; for (const p of parts) { x.font = `400 ${size * p[1]}px ${F.caps}`; tw += x.measureText(p[0]).width; } };
    meas(); if (tw > W * 0.84) { size *= W * 0.84 / tw; meas(); }
    let cx = (W - tw) / 2; x.textAlign = 'left'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    for (const p of parts) { x.font = `400 ${size * p[1]}px ${F.caps}`; x.strokeStyle = C.ink; x.lineWidth = size * 0.07; x.strokeText(p[0], cx, H * 0.5 + size * 0.36); x.fillStyle = C.signR; x.fillText(p[0], cx, H * 0.5 + size * 0.36); cx += x.measureText(p[0]).width; }
  }), { id: sid });
  for (const u of [1.9, 5.9]) { const l = newId(); f.box(u, 3.86, 0.3, 0.1, 0.2, 0.32, C.metal, { id: l }); for (const k of [-0.05, 0.25]) f.cyl(u + k + 0.05, 3.74, 0.34, 0.09, 0.16, '#D6D8DC', { seg: 8 }); }
  // ground floor: glass restaurant door, picture window, the brown door up to the apartment. All of them really open.
  const S = C.silver;
  f.win(0.47, F1, 1.16, 2.57, { fr: S, ft: 0.12, open: true }); f.win(0.47, 2.84, 1.16, 0.5, { fr: S, ft: 0.12, see: true });
  const fd = door(-3.53, F1, -FZ - 0.06, 0, 1.45, 1.16, 2.55, 'glass', S);
  fd.signs.push({ x: 0.3, y: 1.2, w: 0.56, h: 0.24, def: mkTex(0.56, 0.24, (x, W, H) => { plate(x, W, H, '#FFFFFF', C.signR, H * 0.1); txt(x, 'OPEN', W / 2, H * 0.55, { size: H * 0.62, fill: C.signR, fam: F.ui, weight: 700 }); }) });
  f.win(2.12, 0.86, 3.76, 2.52, { fr: S, ft: 0.12, see: true, glint: true }); f.box(1.95, 0.66, 4.1, 0.1, 0, 0.2, S);
  f.win(6.35, F1, 1.12, 2.77, { fr: C.bobGd, ft: 0.1, open: true }); f.box(6.25, 3.02, 1.32, 0.05, 0, 0.1, C.bobGd); f.win(6.4, 3.14, 1.02, 0.34, { fr: C.bobGd, ft: 0.07, see: true });
  door(3.47, F1, -FZ - 0.06, Math.PI, Math.PI * 1.5 - 0.25, 1.12, 2.75, 'panel', C.doorBr, { panel: C.doorBrD });
  f.box(6.75, 0.4, 0.07, 0.3, 0, 0.1, C.metal);
  label("Bob's Burgers", 0, 13.2, -FZ, true, -11);

  // ---- back of the building, seen from the alley ----
  const b = Facade(4, -FZ - BD, 'n'); dashes(b, 0.1, 7.9, 0, 10.6, DG, wid, 0, [[0.8, 0, 2.1, 2.6], [0.8, 6.1, 2.1, 8.6], [5.4, 6.1, 6.7, 8.6]]);
  b.win(0.95, F1, 1.0, 2.2, { fr: Y, ft: 0.1, open: true }); door(2.05, F1, -FZ - BD + 0.06, 0, -1.45, 1.0, 2.2, 'panel', '#7E8794', { panel: '#6C7582', rows: 2, cols: 1 });
  for (const u of [0.95, 5.55]) b.win(u, 6.3, 1.0, 2.1, { fr: Y, my: 1, sill: true, see: true });
  const bal = newId(); b.box(5.2, 5.55, 1.7, 0.12, 0, 0.9, Y, { id: bal });
  for (const u of [5.2, 6.84]) b.box(u, 5.67, 0.06, 0.8, 0.84, 0.9, Y, { id: bal }); b.box(5.2, 6.44, 1.7, 0.06, 0.84, 0.9, Y, { id: bal });
  for (let k = 1; k < 6; k++) b.box(5.2 + k * 0.27, 5.67, 0.04, 0.77, 0.84, 0.88, Y, { id: bal });
  const lad = newId(); for (const u of [7.0, 7.4]) b.box(u, 2.6, 0.05, 4.6, 0.04, 0.09, Y, { id: lad }); for (let v = 2.8; v < 7.1; v += 0.36) b.box(7.0, v, 0.45, 0.04, 0.04, 0.09, Y, { id: lad });
  const dp = newId(); b.box(-0.1, 9.25, 4.2, 0.1, 0, 0.14, C.metal, { id: dp }); b.box(-0.08, 5.0, 0.1, 4.3, 0, 0.12, C.metal, { id: dp }); b.slabUV(0, 5.05, 2.3, 3.3, 0.1, 0, 0.12, C.metal, { id: dp }); b.box(2.26, 0.1, 0.1, 3.25, 0, 0.12, C.metal, { id: dp });
  b.sph(3.9, 3.35, 0.14, 0.36, 0.28, 0.3, '#D9DBE0'); b.lamp(1.45, 3.1, 0.3, '#3F5A3A'); b.box(3.0, 1.2, 0.3, 0.45, 0, 0.12, '#A8ABB0');
  const P = (u, d) => b.pt(u, 0, d);
  // dumpster, bags, pallets, bins, barrel
  { const [x, , z] = P(5.6, 1.5), id = box(x, 0.15, z, 2.6, 1.15, 1.5, '#7E93A8'); box(x, 1.3, z - 0.1, 2.7, 0.1, 1.6, '#6A7E92', { id }); box(x - 0.6, 1.4, z + 0.5, 1.2, 0.5, 0.08, '#5E7186'); for (const k of [-1, 1]) cyl(x + k * 1.1, 0, z - 0.6, 0.09, 0.15, C.ink, { seg: 6 }); solid(x - 1.3, z - 0.75, x + 1.3, z + 0.75); }
  for (const [u, d, s] of [[4.4, 2.1, 0.8], [6.9, 2.4, 0.9], [7.3, 1.2, 0.7], [5.6, 1.5, 0.75]]) { const p = P(u, d); sph(p[0], u === 5.6 ? 1.65 : s * 0.38, p[2], s, s * 0.8, s * 0.9, pick(['#4A4658', '#3F3C4C', '#B7607A'])); }
  { const [x, , z] = P(3.9, 1.0); for (let k = 0; k < 4; k++) box(x, k * 0.14, z, 1.1, 0.11, 1.0, k % 2 ? '#D8C06A' : '#C4AA55'); }
  for (const u of [-0.3, -1.1]) { const [x, , z] = P(u, 0.7), id = cyl(x, 0, z, 0.36, 1.0, '#7C6F9C', { seg: 10, top: 1.15 }); cyl(x, 1.0, z, 0.43, 0.08, '#6A5E88', { seg: 10 }); }
  { const [x, , z] = P(2.75, 0.55); cyl(x, 0, z, 0.3, 0.85, '#585B60', { seg: 10 }); }
}
