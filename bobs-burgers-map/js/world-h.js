'use strict';
/* Seymour's Bay beyond the hand-built block, generated from the fan-made town map (js/town-data.js).
   The map's pixel grid (u right, v down, sea at the bottom) is warped to metres with streets widened to real widths:
   u maps to z (Bob's side of Ocean Avenue is smaller u), v maps to x (the sea is at larger v, so at smaller x). */
const GK = { ROAD: 1, PAVE: 2, LAWN: 3, WILD: 4, SAND: 5, WATER: 6, DECK: 7, GRAVEL: 8, DIRT: 9 }, GW = 2000, GH = 972;
const G_Y = [-1.2, 0, CURB, CURB, CURB, -0.4, -1.2, CURB, 0.03, CURB];
const G_COL = [0, C.road, C.walk, '#9DCB8F', '#62A86C', C.sand, 0, C.wood, '#BDBBB6', '#B5774F'];
let GRID = null, LOTGRID = null;
function bpAt(bp, p) { let lo = 0, hi = bp.length - 1; if (p <= bp[0][0]) return bp[0][1]; if (p >= bp[hi][0]) return bp[hi][1]; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (bp[m][0] <= p) lo = m; else hi = m; } const a = bp[lo], b = bp[hi]; return a[1] + (b[1] - a[1]) * (p - a[0]) / (b[0] - a[0]); }
function bpInv(bp, m) { const up = bp[bp.length - 1][1] > bp[0][1]; let lo = 0, hi = bp.length - 1; if (up ? m <= bp[0][1] : m >= bp[0][1]) return bp[0][0]; if (up ? m >= bp[hi][1] : m <= bp[hi][1]) return bp[hi][0]; while (hi - lo > 1) { const k = (lo + hi) >> 1; if (up ? bp[k][1] <= m : bp[k][1] >= m) lo = k; else hi = k; } const a = bp[lo], b = bp[hi]; return a[0] + (b[0] - a[0]) * (m - a[1]) / (b[1] - a[1]); }
const wz = u => bpAt(TOWN.ub, u), wx = v => bpAt(TOWN.vb, v), wu = z => bpInv(TOWN.ub, z), wv = x => bpInv(TOWN.vb, x);
const inCore = (x, z) => x > -70.6 && x < 53 && z > -28 && z < 28;
const townClass = (x, z) => { const u = Math.floor(wu(z)), v = Math.floor(wv(x)); return u < 0 || u >= GW || v < 0 || v >= GH ? -1 : GRID[v * GW + u]; };
const TOWN_PLACES = {}, MAJOR = new Set([5, 6, 13, 9, 207, 172, 171, 173, 188, 189, 185, 186, 187, 184, 135, 131, 210, 211, 212, 213, 140, 174, 191, 194, 195, 179, 175, 133, 130, 144, 119, 122, 208, 183, 158, 193, 110, 159, 209, 190]);
function place(n, x, z, top, fx, fz, yaw) { TOWN_PLACES[n] = { n, name: TOWN.names[n], x, z, fx, fz, yaw, top }; if (n > 14) label(TOWN.names[n], x, top + 1.5, z, MAJOR.has(n)); }

function buildTownGround() {
  GRID = new Uint8Array(GW * GH); const ids = G_COL.map(() => newId());
  for (const [c0, a0, b0, a1, v1] of TOWN.ground) {
    const u0 = Math.max(a0, 13), u1 = Math.min(a1, 1988), v0 = Math.max(b0, 13); if (u1 <= u0 || v1 <= v0) continue;   // the map's black frame is not ground
    const c = (c0 === 1 || c0 === 2 || c0 === 8) && u0 >= 570 && u1 <= 1037 && v0 >= 795 && v1 <= 902 ? GK.DECK : c0;   // the coaster's outline on the map is drawing, not paving
    for (let v = v0; v < v1; v++) GRID.fill(c, v * GW + u0, v * GW + u1);
    const x0 = wx(v1), x1 = wx(v0), z0 = wz(u0), z1 = wz(u1); cur = chunk((x0 + x1) / 2, (z0 + z1) / 2);
    slab(x0 - 0.05, z0 - 0.05, x1 + 0.05, z1 + 0.05, c === GK.DECK ? -0.3 : -2.2, G_Y[c], G_COL[c], { id: ids[c] });   // slight overlap so no cracks open between neighbouring slabs
    if (c === GK.DECK && x1 - x0 > 1.5) for (let z = Math.ceil(z0 / 1.7) * 1.7; z < z1; z += 1.7) slab(x0, z - 0.05, x1, z + 0.05, G_Y[c], G_Y[c] + 0.004, '#A27F55', { id: ids[c] });   // plank seams, running out to sea as in the show
  }
  // rails where the boardwalk meets open water, and piles underneath
  const wet = (u, v) => { const c = u < 0 || u >= GW || v < 0 || v >= GH ? 6 : GRID[v * GW + u]; return c === 6; }, rid = newId();
  for (const [c, u0, v0, u1, v1] of TOWN.ground) {
    if (c !== GK.DECK || (u1 - u0 < 8 && v1 - v0 < 8)) continue;
    const x0 = wx(v1), x1 = wx(v0), z0 = wz(u0), z1 = wz(u1), um = (u0 + u1) >> 1, vm = (v0 + v1) >> 1; cur = chunk((x0 + x1) / 2, (z0 + z1) / 2);
    const rail = (ax, az, bx, bz) => { if (Math.hypot(bx - ax, bz - az) < 5) return; for (const h of [0.6, 1.1]) beam([ax, CURB + h, az], [bx, CURB + h, bz], 0.08, C.white, { id: rid }); const n = Math.round(Math.hypot(bx - ax, bz - az) / 3.2); for (let i = 0; i <= n; i++) box(ax + (bx - ax) * i / n, CURB, az + (bz - az) * i / n, 0.12, 1.15, 0.12, C.white, { id: rid }); solid(Math.min(ax, bx) - 0.15, Math.min(az, bz) - 0.15, Math.max(ax, bx) + 0.15, Math.max(az, bz) + 0.15); };
    if (wet(u0 - 3, vm)) rail(x0, z0, x1, z0); if (wet(u1 + 2, vm)) rail(x0, z1, x1, z1); if (wet(um, v1 + 2)) rail(x0, z0, x0, z1); if (wet(um, v0 - 3) && v0 > 800) rail(x1, z0, x1, z1);
  }
  const pid = newId();
  for (let v = 806; v < 960; v += 13) for (let u = 566; u < 1040; u += 19) if (GRID[v * GW + u] === GK.DECK) { const x = wx(v), z = wz(u); cur = chunk(x, z); cyl(x, -2.2, z, 0.32, 1.95, C.woodD, { seg: 6, id: pid }); }
  cur = WORLD;
}

// ---------- generic buildings ----------
function lotFacade(r, front, oy) {
  const x0 = wx(r[3]), x1 = wx(r[1]), z0 = wz(r[0]), z1 = wz(r[2]);
  const o = front === 0 ? { f: Facade(x1, z0, 'n', oy), W: x1 - x0, D: z1 - z0, out: [0, -1], yaw: Math.PI } : front === 1 ? { f: Facade(x0, z1, 's', oy), W: x1 - x0, D: z1 - z0, out: [0, 1], yaw: 0 }
    : front === 2 ? { f: Facade(x1, z1, 'e', oy), W: z1 - z0, D: x1 - x0, out: [1, 0], yaw: Math.PI / 2 } : { f: Facade(x0, z0, 'w', oy), W: z1 - z0, D: x1 - x0, out: [-1, 0], yaw: -Math.PI / 2 };
  o.x0 = x0; o.x1 = x1; o.z0 = z0; o.z1 = z1; o.cx = (x0 + x1) / 2; o.cz = (z0 + z1) / 2; return o;
}
function winRow(f, u0, u1, v, n, ww, wh, trim, lit) { // a row of flat windows sharing one outline id
  const gap = (u1 - u0 - n * ww) / (n + 1), id = newId();
  for (let i = 0; i < n; i++) { const on = rnd() < lit, u = u0 + gap + i * (ww + gap); if (trim) f.box(u - 0.09, v - 0.09, ww + 0.18, wh + 0.18, 0, 0.03, trim, { id }); f.quad(u, v, ww, wh, trim ? 0.05 : 0.07, C.glass, { id: trim ? undefined : id, night: on ? C.lit : C.dark, emit: on ? 1 : 0 }); }
}
function townRow(L, o) { // terraced shop or house
  const { f, W, D } = L, wall = o.wall, trim = o.trim, fl = o.floors, gh = 3.8, fh = 3.0, H = gh + fl * fh + 0.5, near = o.near;
  f.body(W, H, D, wall); f.box(-0.12, H, W + 0.24, 0.14, -D - 0.12, 0.28, o.roof); f.box(-0.1, H - 0.34, W + 0.2, 0.34, 0, 0.2, trim);
  const n = Math.max(2, Math.round(W / 3.2));
  for (let j = 0; j < fl; j++) winRow(f, 0.2, W - 0.2, gh + 0.85 + j * fh, n, 1.0, 1.65, near ? trim : 0, 0.42);
  if (o.shop) { const id = f.box(0.3, 0, W - 0.6, gh - 0.3, 0, 0.05, trim); f.quad(0.6, 0.02, 1.1, 2.45, 0.06, o.door, { id }); f.quad(2.0, 0.7, Math.max(0.8, W - 2.7), gh - 1.9, 0.06, C.glass, { night: C.lit, emit: 1 });
    if (o.name) atlasSign(f, 0.4, gh - 1.12, W - 0.8, Math.min(0.78, (W - 0.8) / 5.2), 0.07, o.name, o.n); else f.box(0.3, gh - 1.0, W - 0.6, 0.55, 0.05, 0.09, o.band); }
  else { f.quad(0.7, 0.02, 1.05, 2.35, 0.03, o.door); winRow(f, 2.0, W - 0.2, 1.0, Math.max(1, n - 1), 1.0, 1.6, near ? trim : 0, 0.5); f.box(0, 0, W, 0.4, 0, 0.05, trim); if (o.name) atlasSign(f, 0.4, gh - 0.7, W - 0.8, Math.min(0.6, (W - 0.8) / 6), 0.05, o.name, o.n); }
  const b = backOf(f, W, D); for (let j = 0; j < fl; j++) winRow(b, 0.3, W - 0.3, gh + 0.85 + j * fh, Math.max(1, n - 1), 1.0, 1.6, 0, 0.4); b.quad(W / 2 - 0.5, 0.02, 1.0, 2.2, 0.03, '#5A5148');
  return H;
}
function townHouse(L, o) { // detached house with a pitched roof
  const { f, W, D } = L, wall = o.wall, H = o.tall ? 6.2 : 3.6, rh = Math.min(3.2, W * 0.32), id = f.body(W, H, D, wall);
  f.prism(0, H, W, rh, -D, 0, wall, { id }); const s = Math.hypot(W / 2, rh), rid = newId();
  f.slabUV(-0.35, H - 0.35 * rh / (W / 2), W / 2, H + rh, 0.16, -D - 0.3, 0.3, o.roof, { id: rid }); f.slabUV(W / 2, H + rh, W + 0.35, H - 0.35 * rh / (W / 2), 0.16, -D - 0.3, 0.3, o.roof, { id: rid });
  f.quad(W / 2 - 0.5, 0.02, 1.0, 2.2, 0.03, o.door); f.box(W / 2 - 1.1, 0, 2.2, 0.18, 0, 0.9, '#C9C2B4'); winRow(f, 0.2, W / 2 - 0.7, 1.0, 1, 1.1, 1.3, o.trim, 0.5); winRow(f, W / 2 + 0.7, W - 0.2, 1.0, 1, 1.1, 1.3, o.trim, 0.5);
  if (o.tall) winRow(f, 0.3, W - 0.3, 3.9, 2, 1.0, 1.3, o.trim, 0.4); else f.quad(W / 2 - 0.4, H + 0.3, 0.8, 0.8, 0.03, C.glass, { night: C.dark });
  const b = backOf(f, W, D); winRow(b, 0.3, W - 0.3, 1.0, 2, 1.0, 1.3, 0, 0.4);
  if (o.name) { const p = f.pt(W / 2 - 1.6, 0, 1.6), pid = box(p[0], CURB, p[2], 0.08, 1.1, 0.08, '#F4F1EA'); atlasSign(Facade(p[0] - (f.dir === 's' ? 0.9 : f.dir === 'n' ? -0.9 : 0), p[2] - (f.dir === 'w' ? 0.9 : f.dir === 'e' ? -0.9 : 0), f.dir, 0), 0, 0.75, 1.8, 0.42, 0.06, o.name, o.n); }
  return H + rh;
}
function townBig(L, rects, o) { // large building: one or more boxes from the map outline, flat roof, window bands, entrance and a big sign
  const { f, W, D } = L, wall = o.wall, trim = o.trim, H = o.h, fh = H > 12 ? 3.3 : Math.max(3.4, H / Math.max(1, Math.round(H / 4))), fl = Math.max(1, Math.round((H - 0.8) / fh)), id = f.body(W, H, D, wall), rid = newId();
  f.box(0, H, W, 0.5, -D, 0, o.roof, { id: rid }); const top = L.f.pt(0, H, 0);
  for (const r of rects) { if (r === L.r) continue; const x0 = wx(r[3]), x1 = wx(r[1]), z0 = wz(r[0]), z1 = wz(r[2]); box((x0 + x1) / 2, L.oy || 0, (z0 + z1) / 2, x1 - x0 + 0.02, H * (o.wing || 1), z1 - z0 + 0.02, wall, { id }); box((x0 + x1) / 2, (L.oy || 0) + H * (o.wing || 1), (z0 + z1) / 2, x1 - x0, 0.5, z1 - z0, o.roof, { id: rid }); solid(x0, z0, x1, z1); }
  for (let i = 0; i < 3; i++) { const s = rr(1.2, 2.6); f.box(rr(1, Math.max(1.5, W - 4)), H + 0.5, s, rr(0.6, 1.3), -rr(2, Math.max(2.5, D - 3)), -1, '#8A8C92'); }
  const n = Math.max(2, Math.round(W / 4)), ew = Math.min(W * 0.3, 6);
  for (let j = (fl > 1 ? 1 : 0); j < fl; j++) winRow(f, 0.4, W - 0.4, 1.0 + j * fh, n, Math.min(2.2, (W - 0.8) / n - 0.7), fh - 1.5, o.near ? trim : 0, 0.5);
  if (fl > 1 || o.mall) { winRow(f, 0.4, W / 2 - ew / 2 - 0.3, 0.9, Math.max(1, Math.round(n / 2) - 1), Math.min(3, W / 6), fh - 1.6, 0, 0.8); winRow(f, W / 2 + ew / 2 + 0.3, W - 0.4, 0.9, Math.max(1, Math.round(n / 2) - 1), Math.min(3, W / 6), fh - 1.6, 0, 0.8); }
  const eid = f.box(W / 2 - ew / 2, 0, ew, Math.min(3.4, H - 1), 0, 0.12, trim); f.quad(W / 2 - ew / 2 + 0.3, 0.02, ew - 0.6, Math.min(2.7, H - 1.6), 0.13, C.glass, { night: C.lit, emit: 1 }); f.box(W / 2 - ew / 2 - 0.4, Math.min(3.4, H - 1), ew + 0.8, 0.2, 0, 1.6, trim, { id: eid });
  if (o.civic) { const nc = Math.max(4, Math.min(8, Math.round(W / 5))), cw = Math.min(W - 2, nc * 3.2), u0 = W / 2 - cw / 2, cid = newId(); for (let i = 0; i < nc; i++) f.cyl(u0 + cw * i / (nc - 1), 0.6, 1.6, 0.42, H - 1.6, '#EFEADB', { seg: 8, id: cid }); f.box(u0 - 0.8, H - 1.0, cw + 1.6, 1.0, 0, 2.3, '#EFEADB'); f.prism(u0 - 0.8, H, cw + 1.6, 2.4, 0, 2.3, '#EFEADB'); for (let i = 0; i < 3; i++) f.box(u0 - 1.2, 0, cw + 2.4, 0.2 * (3 - i), 2.3 + i * 0.4, 2.7 + i * 0.4, '#D9D5CC'); }
  if (o.dome) { const c = f.pt(W / 2, H, -D / 2); cyl(c[0], H + 0.5, c[2], Math.min(W, D) * 0.2, 2.2, '#EFEADB', { seg: 14 }); addGeo(G.sph, M(c[0], H + 2.7, c[2], Math.min(W, D) * 0.44, Math.min(W, D) * 0.34, Math.min(W, D) * 0.44), o.dome === 1 ? '#8FB8A8' : o.dome); }
  if (o.cross) { const cid = f.box(W / 2 - 0.4, H - 4.2, 0.8, 2.6, 0, 0.12, '#D8342C'); f.box(W / 2 - 1.3, H - 3.3, 2.6, 0.8, 0, 0.12, '#D8342C', { id: cid }); }
  if (o.marquee) { const m = f.box(W / 2 - ew / 2 - 1.5, 3.6, ew + 3, 1.3, 0, 2.2, '#F4F1EA', { night: '#FFF6C8', emit: 1 }); f.box(W / 2 - 0.5, 4.9, 1.0, Math.max(1, H - 4), 0, 0.9, '#C8362F'); }
  if (o.stack) { const c = f.pt(W * 0.8, 0, -D * 0.7); cyl(c[0], H, c[2], 1.1, 13, '#8E3B3B', { seg: 10, top: 0.7 }); cyl(c[0], H + 13, c[2], 0.95, 0.5, '#5B2A2A', { seg: 10 }); }
  if (o.name) { const sw = Math.min(W - 1.5, Math.max(6, o.name.length * 0.62)), sh = Math.min(1.5, sw / 7); atlasSign(f, W / 2 - sw / 2, Math.max(3.9, Math.min(H - sh - 0.3, fl > 1 ? fh + 0.05 : H - sh - 0.4)), sw, sh, o.civic ? 2.34 : 0.16, o.name, o.n); }
  const b = backOf(f, W, D); for (let j = 0; j < fl; j++) winRow(b, 0.5, W - 0.5, 1.2 + j * fh, Math.max(2, n - 1), 1.6, fh - 1.7, 0, 0.4);
  return H + 0.5;
}
const BIGSPEC = { 172: { h: 11, mall: 1 }, 171: { h: 10, mall: 1 }, 173: { h: 9, mall: 1 }, 175: { h: 8, mall: 1 }, 185: { h: 22, cross: 1 }, 188: { h: 11, civic: 1, dome: 1 }, 186: { h: 12, civic: 1 }, 187: { h: 12, civic: 1 }, 133: { h: 15, civic: 1 },
  130: { h: 9 }, 131: { h: 11 }, 132: { h: 16 }, 207: { h: 9.5, school: 1 }, 122: { h: 17 }, 155: { h: 14 }, 118: { h: 10 }, 119: { h: 10, marquee: 1 }, 146: { h: 9, marquee: 1 }, 162: { h: 9, marquee: 1 }, 107: { h: 9, marquee: 1 }, 144: { h: 9 }, 145: { h: 10 },
  159: { h: 12, civic: 1 }, 160: { h: 13 }, 183: { h: 9 }, 158: { h: 8, mall: 1 }, 174: { h: 12, stack: 1 }, 140: { h: 7 }, 191: { h: 11 }, 190: { h: 7 }, 176: { h: 14 }, 170: { h: 9 }, 153: { h: 8 }, 208: { h: 8 }, 134: { h: 6.5 }, 164: { h: 6.5 }, 111: { h: 12 }, 125: { h: 10 },
  137: { h: 9 }, 116: { h: 11 }, 120: { h: 12 }, 123: { h: 12 }, 110: { h: 9 }, 147: { h: 8, civic: 1 }, 184: { h: 10 }, 135: { h: 7, dome: '#5B63D0' }, 209: { h: 3.2 }, 169: { h: 5.5 }, 121: { h: 6 }, 117: { h: 7 }, 142: { h: 8 }, 177: { h: 7 }, 127: { h: 8 }, 126: { h: 8 } };
const TALLROW = { 43: 4, 32: 4, 198: 3, 120: 4, 123: 4, 9: 5, 118: 3, 164: 2, 42: 3, 65: 3, 116: 3 };

function wharfStall(f, W, D, c1, c2, name, n) {
  const id = f.body(W, 2.5 + CURB, D, '#F1E3B8'); f.box(0.3, CURB + 1.0, W - 0.6, 1.3, 0, 0.02, '#5A3E2E', { night: '#F8D98A', emit: 1 }); f.box(0, CURB + 0.9, W, 0.12, 0, 0.35, c1); awning(f, -0.1, W + 0.2, 3.5, 2.75, 1.5, c1, [c1, c2]); f.box(0, CURB + 2.5, W, 0.9, -D, 0, c2);
  if (name) atlasSign(f, 0.2, CURB + 2.6, W - 0.4, 0.7, 0.03, name, n);
}

function buildTownLots() {
  LOTGRID = new Uint8Array(GW * GH); const stallCols = [['#D8342C', '#F4F1EA'], ['#3F7FD0', '#F7D94A'], ['#3FA65A', '#F4F1EA'], ['#8A4BC0', '#F7D94A'], ['#F08A2C', '#F4F1EA']]; let si = 0;
  for (const [n, hex, front, kind, under, rects] of TOWN.lots) {
    for (const r of rects) for (let v = r[1]; v < r[3]; v++) LOTGRID.fill(1, v * GW + r[0], v * GW + r[2]);
    const r = rects.reduce((a, b) => ((b[2] - b[0]) * (b[3] - b[1]) > (a[2] - a[0]) * (a[3] - a[1]) ? b : a)), oy = under === GK.SAND ? -0.45 : 0, L = lotFacade(r, front, oy); L.r = r; L.oy = oy;
    if (L.W < 2.5 || L.D < 2.5) continue;
    cur = chunk(L.cx, L.cz);
    const name = n ? TOWN.names[n] : '', near = Math.hypot(L.cx, L.cz) < 150, wall = hex ? '#' + hex : pick(WALLS), dark = rgb(wall)[0] + rgb(wall)[1] + rgb(wall)[2] < 1.0;
    const o = { n, name, near, wall, trim: dark ? mixc(wall, '#FFFFFF', 0.45) : hex ? mixc(wall, '#FFFFFF', 0.6) : pick(TRIMS), roof: hex ? mixc(wall, '#55545C', 0.45) : '#CFCBC2', door: pick(['#5B3A2A', '#3E2A22', '#2E4C96', '#7A2A2A', '#3F6B4F']), band: mixc(wall, '#2B2320', 0.35) };
    let top;
    if (n && TOWN_CUSTOM[n]) top = TOWN_CUSTOM[n](L, rects, o);
    else if (under === GK.DECK && !n && L.cx < -70) { if ((Math.abs(wu(L.cz) - 750) < 14 && Math.abs(wv(L.cx) - 873) < 14) || hex === '56392a' || hex === '693b14') continue;   // the bandshell and the Horror House are built by hand
      const c = stallCols[si % stallCols.length], nm = ['Balloon Darts', 'Prize Wheel', 'Duck Pond', 'Hoop Shot'][si++ % 4]; wharfStall(L.f, L.W, L.D, c[0], c[1], nm, si + 1); top = 3.6; }
    else if (kind === 'b' || BIGSPEC[n]) top = townBig(L, rects, Object.assign(o, { h: 6.5 + rnd() * 3 }, BIGSPEC[n]));
    else if (kind === 'h') top = townHouse(L, Object.assign(o, { tall: rnd() < 0.55, roof: hex ? mixc(wall, '#3B3B42', 0.6) : pick(['#6A4A44', '#55545C', '#7A5A4A', '#4F5A66']), wall: hex ? wall : pick(['#F1E7C9', '#D9E3EC', '#E9D2C0', '#DDE8D2', '#F2DDE4']) }));
    else top = townRow(L, Object.assign(o, { floors: TALLROW[n] || (rnd() < 0.3 ? 3 : 2), shop: !!n && !/House|Apartment|Apt/.test(name) || (!n && rnd() < 0.35) }));
    if (n) place(n, L.cx, L.cz, top + oy, L.cx + L.out[0] * (L[L.out[0] ? 'x1' : 'z1'] - L[L.out[0] ? 'x0' : 'z0']) / 2 + L.out[0] * 7, L.cz + L.out[1] * (L.z1 - L.z0) / 2 + L.out[1] * 7, L.yaw);
  }
  cur = WORLD;
}

function townTrees() { // parks and countryside
  const lo = (x, z, s, pine) => { const id = box(x, CURB, z, 0.3 * s, 1.6 * s, 0.3 * s, C.trunk); if (pine) { addGeo(G.cyl(6, 0.05), M(x, CURB + 3.6 * s, z, 3.0 * s, 5.2 * s, 3.0 * s), rnd() < 0.5 ? '#3F7D4A' : '#356B40'); } else { const lid = newId(); addGeo(G.sphLo, M(x, CURB + 3.2 * s, z, 3.4 * s, 2.9 * s, 3.4 * s), C.leaf, { id: lid }); addGeo(G.sphLo, M(x + 0.9 * s, CURB + 4.2 * s, z + 0.4 * s, 2.4 * s, 2.1 * s, 2.4 * s), C.leafD, { id: lid }); } solid(x - 0.2, z - 0.2, x + 0.2, z + 0.2); };
  let nl = 0, nw = 0;
  for (const [c, u0, v0, u1, v1] of TOWN.ground) {
    if (c !== GK.LAWN && c !== GK.WILD) continue;
    const x0 = wx(v1), x1 = wx(v0), z0 = wz(u0), z1 = wz(u1), area = (x1 - x0) * (z1 - z0); if (area < 90) continue;
    let k = c === GK.LAWN ? area / 1100 : area / 2600; k = Math.floor(k) + (rnd() < k % 1 ? 1 : 0);
    for (let i = 0; i < k; i++) { const u = Math.floor(rr(u0 + 1, u1 - 1)), v = Math.floor(rr(v0 + 1, v1 - 1)); if (LOTGRID[v * GW + u] || (c === GK.LAWN ? nl > 260 : nw > 420)) continue;
      let ok = true; for (const [du, dv] of [[-4, 0], [4, 0], [0, -4], [0, 4]]) { const g = GRID[Math.min(GH - 1, Math.max(0, v + dv)) * GW + Math.min(GW - 1, Math.max(0, u + du))]; if (g !== c || LOTGRID[Math.min(GH - 1, Math.max(0, v + dv)) * GW + Math.min(GW - 1, Math.max(0, u + du))]) ok = false; } if (!ok) continue;
      const x = wx(v + rnd()), z = wz(u + rnd()); if (TOWN_KEEPOUT.some(r => x > r[0] && x < r[2] && z > r[1] && z < r[3])) continue; cur = chunk(x, z); lo(x, z, rr(0.8, 1.35), c === GK.WILD && rnd() < 0.6); c === GK.LAWN ? nl++ : nw++; }
  }
  cur = WORLD;
}
const TOWN_KEEPOUT = [], TOWN_CUSTOM = {};
