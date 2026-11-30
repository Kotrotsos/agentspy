'use strict';
/* The rest of Seymour's Bay: cheap filler blocks, hills, clouds. */
const WALLS = ['#D98C5F', '#C7A0C9', '#7FB2D9', '#E6CF4E', '#A8423F', '#6FB7A8', '#D9B36A', '#8E5C9B', '#B7C448', '#F2A58E', '#7F95A8', '#C96B7A', '#5F8FBF', '#E3B15A', '#9DBF6A'];
const TRIMS = ['#F4F1EA', '#F7E7C6', '#F4F1EA', '#5E7386', '#8D6A9A', '#2E7D4F', '#3F63B5'];
function simpleHouse(f, W, D, o) {
  o = o || {}; const wall = o.wall || pick(WALLS), trim = o.trim || pick(TRIMS), fl = o.floors || (rnd() < 0.3 ? 3 : 2), gh = 3.8, fh = 3.1, H = gh + fl * fh + 0.7;
  f.body(W, H, D, wall); f.box(-0.15, H - 0.4, W + 0.3, 0.4, -0.2, 0.35, trim); f.box(0.25, H, W - 0.5, 0.05, -D + 0.25, -0.2, C.roofD);
  const s = rr(0.7, 1.3); f.box(rr(1, W - 2), H, s, rr(0.4, 0.9), -rr(3, D - 2), -2, '#7A7C82');
  const cw = (ff, L, n, v0, rows) => { const ww = 1.0, gap = (L - n * ww) / (n + 1); for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const u = gap + i * (ww + gap), v = v0 + j * fh, lit = rnd() < 0.4; ff.box(u - 0.1, v - 0.1, ww + 0.2, 1.9, 0, 0.04, trim); ff.box(u, v, ww, 1.7, 0, 0.07, C.glass, { night: lit ? C.lit : C.dark, emit: lit ? 1 : 0 }); } };
  const n = Math.max(2, Math.round(W / 2.8)); cw(f, W, n, gh + 0.9, fl);
  f.box(0.8, 0, 1.1, 2.4, 0, 0.06, pick(['#5B3A2A', '#3E2A22', '#2E4C96', '#7A2A2A', '#F4F1EA'])); f.box(2.5, 0.9, W - 3.3, 1.7, 0, 0.05, trim); f.box(2.62, 1.02, W - 3.54, 1.46, 0, 0.08, C.glass, { night: rnd() < 0.5 ? C.lit : C.dark, emit: 1 });
  if (o.back !== false) cw(backOf(f, W, D), W, Math.max(2, n - 1), gh + 0.9, fl);
  if (o.side) cw(o.side, D, 4, gh + 0.9, fl);
  return H;
}
function fillRow(x0, x1, z, dir, D, o) {
  box((x0 + x1) / 2, 0, z + (dir === 's' ? 1 : -1) * (1.75 - D / 2), x1 - x0, CURB, D + 3.5, C.walk);
  let x = x0; while (x < x1 - 3) { let W = Math.min(rr(7, 11), x1 - x); if (x1 - x - W < 5.5) W = x1 - x; simpleHouse(dir === 's' ? Facade(x, z, 's') : Facade(x + W, z, 'n'), W, D, o); x += W; }
}
function massBlock(x0, z0, x1, z1) { // far skyline: plain volumes, no windows
  const nx = Math.max(1, Math.round((x1 - x0) / 13)), nz = Math.max(1, Math.round((z1 - z0) / 15)), dx = (x1 - x0) / nx, dz = (z1 - z0) / nz;
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const h = rr(8, 15), cx = x0 + (i + .5) * dx, cz = z0 + (j + .5) * dz; box(cx, 0, cz, dx - 0.4, h, dz - 0.4, pick(WALLS)); box(cx, h, cz, dx - 1.2, 0.3, dz - 1.2, rnd() < 0.3 ? '#8A5A4A' : C.roofD); }
}

function buildTown() {
  { const id = newId(); for (const [x0, z0, x1, z1] of [[150, -950, 900, 950], [-50, -950, 150, -165], [-50, 165, 150, 950]]) box((x0 + x1) / 2, -0.5, (z0 + z1) / 2, x1 - x0, 0.48, z1 - z0, '#9DBF8F', { id }); } // land beyond the paved core (kept clear of the basement)
  // rows backing onto the alleys, and the next streets north and south
  fillRow(XW, XE, -43, 'n', 15); fillRow(-42, XE, 43, 's', 15);
  simpleHouse(Facade(-56, 30.5, 'w'), 12.5, 14, { floors: 3 });
  fillRow(XW, XE, -60, 's', 16, { back: false }); fillRow(XW, XE, 60, 'n', 16, { back: false });
  // east of the cross street: Ocean Avenue carries on inland
  fillRow(53, 140, -FZ, 's', BD, { back: false }); fillRow(53, 140, FZ, 'n', BD, { back: false });
  fillRow(53, 140, -43, 'n', 15, { back: false }); fillRow(53, 140, 43, 's', 15, { back: false });
  fillRow(53, 140, -60, 's', 16, { back: false }); fillRow(53, 140, 60, 'n', 16, { back: false });
  for (const s of [-1, 1]) {
    massBlock(-56, s > 0 ? 82 : -160, 36, s > 0 ? 160 : -82); massBlock(53, s > 0 ? 82 : -160, 140, s > 0 ? 160 : -82);
    for (let k = 0; k < 4; k++) massBlock(-56 + k * 110, s * 175 + (s > 0 ? 0 : -90), 40 + k * 110, s * 175 + (s > 0 ? 90 : 0));
    massBlock(160, s > 0 ? 12 : -150, 330, s > 0 ? 150 : -12);
  }
  // hills on the horizon, as in the film's establishing shot
  for (const [x, z, sx, sy, sz, c] of [[620, -340, 620, 150, 520, '#A9C3A0'], [700, 120, 560, 190, 600, '#9BB7A8'], [560, 520, 640, 130, 480, '#A9C3A0'], [240, -760, 760, 170, 420, '#9BB7A8'], [180, 800, 800, 150, 420, '#A4BEAE'], [980, -200, 700, 300, 900, '#A8BFD0'], [900, 600, 700, 260, 700, '#A8BFD0']]) sph(x, -8, z, sx, sy, sz, c);
  // outlined cartoon clouds
  for (let i = 0; i < 11; i++) { const a = i / 11 * Math.PI * 2 + rr(-0.2, 0.2), r = rr(300, 620), x = Math.cos(a) * r, z = Math.sin(a) * r, y = rr(130, 230), id = newId(), n = 4 + Math.floor(rnd() * 3), s = rr(0.8, 1.5);
    for (let k = 0; k < n; k++) sph(x + (k - n / 2) * 26 * s + rr(-6, 6), y + rr(-4, 9) * s, z + rr(-12, 12), rr(42, 70) * s, rr(20, 34) * s, rr(34, 50) * s, '#FFFFFF', { id, night: '#2A3A5E', ry: -a }); }
}

function buildWorld() {
  buildGround(); buildBobs(); buildBobsInside(); buildApartment(); buildMorts(); buildStore(); buildNorthRow();
  buildPestos(); buildStationery(); buildBank(); buildHotel(); buildSouthRow();
  buildWharf(); buildProps(); buildTown();
  DYN.wheelParts = buildWheel();
}
// Height of the floor under a walker at (x, z) whose feet are at y: the highest surface within a step up.
// Outdoors that is the road or the kerb; inside the restaurant it is whichever storey (or stair) you are on.
function groundAt(x, z, y) {
  let best = -1e9; const lim = y + 0.65;
  if (!(x > -4 && x < 4 && z > -FZ - BD && z < -FZ)) { let g = CURB; for (const r of ROADS) if (x > r[0] && x < r[2] && z > r[1] && z < r[3]) { g = 0; break; } if (g <= lim) best = g; }
  for (const f of FLOORS) if (x >= f.x0 && x <= f.x1 && z >= f.z0 && z <= f.z1) { const h = f.axis ? f.y0 + (f.y1 - f.y0) * (f.axis === 'x' ? (x - f.x0) / (f.x1 - f.x0) : (z - f.z0) / (f.z1 - f.z0)) : f.y; if (h <= lim && h > best) best = h; }
  return best > -1e8 ? best : y;
}
const roomAt = (x, z, y) => ROOMS.find(r => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1 && (r.y === null ? y > BOB.F1 + 0.3 && y < BOB.F2 - 0.05 || z > -12.9 && y < BOB.F2 - 0.05 : r.y2 !== undefined ? y > r.y - 0.3 && y < r.y2 : Math.abs(y - r.y) < 1.2));
