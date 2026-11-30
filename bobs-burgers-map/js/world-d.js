'use strict';
/* The Wonder Wheel's moving parts, street furniture and parked cars. The wharf itself is laid out in world-i.js. */
const WHEEL = { x: -114, y: 19.5, z: -32, R: 15.5 };
function buildWheel() { // returns {wheel: batch, car: batch}; the app spins them
  const R = WHEEL.R, O = C.wheelO, wheel = newBatch(), car = newBatch(); cur = wheel; const id = newId(), N = 16;
  for (const sx of [-1, 1]) for (let i = 0; i < N; i++) { const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N, p = (t, r) => [sx * 1.0, Math.cos(t) * r, Math.sin(t) * r];
    beam(p(a, R), p(b, R), 0.42, O, { id }); beam(p(a, R * 0.62), p(b, R * 0.62), 0.22, O, { id }); beam([sx * 0.9, 0, 0], p(a, R), 0.24, i % 2 ? O : '#F4A950', { id });
    if (sx > 0) beam([-1, Math.cos(a) * R, Math.sin(a) * R], [1, Math.cos(a) * R, Math.sin(a) * R], 0.14, '#C9C6BE', { id });
    for (const k of [0, 0.5]) { const t = a + k * 2 * Math.PI / N, lc = ['#3FBF6A', '#F7D94A', '#3F7FD0', '#E86AB0', '#F4F1EA'][(i * 2 + k * 2) % 5]; addGeo(G.sphLo, M(sx * 1.22, Math.cos(t) * R, Math.sin(t) * R, 0.44, 0.44, 0.44), lc, { night: lc, emit: 1 }); } }
  cyl(0, -1.3, 0, 1.5, 2.6, C.wheelP, { seg: 12, rz: Math.PI / 2 }); for (const sx of [-1, 1]) { addGeo(G.sphLo, M(sx * 1.4, 0, 0, 0.7, 1.9, 1.9), '#B88AD8'); for (let i = 0; i < 10; i++) { const t = i * Math.PI / 5, lc = ['#D8342C', '#3F7FD0', '#3FBF6A', '#F7D94A'][i % 4]; addGeo(G.sphLo, M(sx * 1.25, Math.cos(t) * 2.6, Math.sin(t) * 2.6, 0.3, 0.3, 0.3), lc, { night: lc, emit: 1 }); } }
  cur = car; const cid = box(0, -2.3, 0, 1.5, 1.1, 1.7, '#D8342C'); box(0, -1.2, 0, 1.6, 0.12, 1.8, '#F4F1EA', { id: cid }); for (const z of [-0.8, 0.8]) box(0, -1.2, z, 0.08, 1.2, 0.08, '#C9C6BE', { id: cid }); box(0, -0.15, 0, 1.7, 0.2, 1.9, '#F7D94A');
  cur = WORLD; return { wheel, car };
}

function streetLamp(x, z, col, arm) {
  const id = cyl(x, CURB, z, 0.1, 5.4, col || '#3F4A52', { seg: 8 }); cyl(x, CURB, z, 0.2, 0.7, col || '#3F4A52', { seg: 8, id });
  box(x, CURB + 5.3, z + (arm || 0) * 0.35, 0.12, 0.12, 0.2 + Math.abs(arm || 0) * 0.7, col || '#3F4A52', { id });
  sph(x, CURB + 5.25 - (arm ? 0.2 : -0.3), z + (arm || 0) * 0.7, 0.55, 0.42, 0.55, '#F2EFD8', { night: '#FFF0B0', emit: 1 }); solid(x - 0.15, z - 0.15, x + 0.15, z + 0.15);
}
function tree(x, z, s, sparse) {
  box(x, CURB, z, 1.3, 0.02, 1.3, '#5B4636'); const id = cyl(x, CURB, z, 0.13 * s, 2.6 * s, C.trunk, { seg: 6, top: 0.7 });
  beam([x, 2.4 * s, z], [x + 0.7 * s, 3.5 * s, z + 0.2], 0.12 * s, C.trunk, { id }); beam([x, 2.2 * s, z], [x - 0.6 * s, 3.4 * s, z - 0.2], 0.1 * s, C.trunk, { id });
  const lid = newId(), n = sparse ? 4 : 6; for (let i = 0; i < n; i++) sph(x + rr(-1, 1) * s * (sparse ? 0.8 : 0.9), (sparse ? 3.5 : 3.9) * s + rr(-0.4, 0.9) * s, z + rr(-1, 1) * s * 0.8, rr(1.3, 2.1) * s * (sparse ? 0.7 : 1), rr(1.1, 1.7) * s * (sparse ? 0.7 : 1), rr(1.3, 2.1) * s * (sparse ? 0.7 : 1), i % 2 ? C.leaf : C.leafD, { id: lid });
  if (sparse) { const g = newId(); for (const [a, b] of [[-.3, -.3], [.3, -.3], [.3, .3], [-.3, .3]]) box(x + a, CURB, z + b, 0.04, 1.3, 0.04, '#3A3A40', { id: g }); for (const h of [0.5, 1.25]) { box(x, CURB + h, z - 0.3, 0.64, 0.04, 0.04, '#3A3A40', { id: g }); box(x, CURB + h, z + 0.3, 0.64, 0.04, 0.04, '#3A3A40', { id: g }); box(x - 0.3, CURB + h, z, 0.04, 0.04, 0.64, '#3A3A40', { id: g }); box(x + 0.3, CURB + h, z, 0.04, 0.04, 0.64, '#3A3A40', { id: g }); } }
  solid(x - 0.2, z - 0.2, x + 0.2, z + 0.2);
}
function pole(x, z, lean) {
  const top = [x + (lean || 0), 10, z], id = beam([x, CURB, z], top, 0.26, C.pole); const arms = [];
  for (const h of [9.5, 8.6]) { const cx = x + (lean || 0) * h / 10; box(cx, h, z, 0.14, 0.14, 2.3, C.pole, { id }); for (const s of [-1, 0, 1]) { box(cx, h + 0.14, z + s, 0.08, 0.14, 0.08, '#D9D9D4', { id }); if (h > 9) arms.push([cx, h + 0.28, z + s]); } }
  cyl(x + (lean || 0) * 0.78 + 0.3, 7.2, z, 0.28, 0.9, '#8A8C92', { seg: 8 }); solid(x - 0.18, z - 0.18, x + 0.18, z + 0.18); return arms;
}
function car(x, z, color, kind, flip) { // parked parallel to Ocean Avenue; u runs nose to tail (or tail to nose when flipped)
  const van = kind === 'van', wag = kind === 'wagon', L = van ? 5.2 : wag ? 4.8 : 4.4, w = 1.8, f = Facade(flip ? x + L / 2 : x - L / 2, z, flip ? 'n' : 's');
  const id = f.box(0, 0.32, L, van ? 0.75 : 0.56, -w / 2, w / 2, color), c0 = van ? 1.0 : 1.25, c1 = van || wag ? L - 0.12 : L - 0.95, ch = van ? 1.0 : 0.6, cy = van ? 1.07 : 0.88;
  f.box(c0, cy, c1 - c0, ch, -w / 2 + 0.05, w / 2 - 0.05, color, { id });
  const gl = (u, v, gw, gh) => { for (const s of [-1, 1]) f.box(u, v, gw, gh, s * (w / 2 - 0.045) - 0.015, s * (w / 2 - 0.045) + 0.015, C.glass, { night: '#22304D' }); };
  if (van) gl(c0 + 0.15, cy + 0.42, 1.0, 0.45); else { gl(c0 + 0.15, cy + 0.1, 0.95, 0.42); gl(c0 + 1.2, cy + 0.1, 0.95, 0.42); if (wag) gl(c0 + 2.25, cy + 0.1, c1 - c0 - 2.45, 0.42); }
  f.box(c0 - 0.012, cy + (van ? 0.42 : 0.1), 0.03, van ? 0.45 : 0.42, -w / 2 + 0.2, w / 2 - 0.2, C.glass, { night: '#22304D' }); if (!van) f.box(c1 - 0.018, cy + 0.1, 0.03, 0.42, -w / 2 + 0.2, w / 2 - 0.2, C.glass, { night: '#22304D' });
  for (const u of [0.9, L - 0.95]) for (const s of [-1, 1]) { const wid = f.geo(G.cyl(18), u, 0.33, s * (w / 2 - 0.12), 0.66, 0.24, 0.66, '#33333A', { rx: Math.PI / 2 }); f.geo(G.cyl(12), u, 0.33, s * (w / 2 - 0.1), 0.32, 0.26, 0.32, '#A9ADB3', { rx: Math.PI / 2 }); }
  const bid = newId(); f.box(-0.08, 0.3, 0.14, 0.2, -w / 2, w / 2, '#A9ADB3', { id: bid }); f.box(L - 0.06, 0.3, 0.14, 0.2, -w / 2, w / 2, '#A9ADB3', { id: bid });
  for (const s of [-1, 1]) { f.box(-0.02, 0.6, 0.04, 0.16, s * 0.6 - 0.15, s * 0.6 + 0.15, '#FFF3B0', { night: '#5A5440' }); f.box(L - 0.02, 0.6, 0.04, 0.16, s * 0.62 - 0.14, s * 0.62 + 0.14, '#D8342C'); }
  if (wag) { const r = newId(); for (const s of [-1, 1]) f.box(c0 + 0.5, cy + ch + 0.1, c1 - c0 - 0.8, 0.04, s * 0.6 - 0.02, s * 0.6 + 0.02, '#A9ADB3', { id: r }); for (let k = 0; k < 4; k++) f.box(c0 + 0.6 + k * 0.85, cy + ch, 0.04, 0.12, -0.62, 0.62, '#A9ADB3', { id: r }); }
  if (kind === 'taxi') f.box(c0 + 0.9, cy + ch, 0.5, 0.18, -0.2, 0.2, '#F4F1EA', { night: '#FFF2A0', emit: 1 });
  const a = f.pt(0, 0, -w / 2), b = f.pt(L, 0, w / 2); solid(a[0], a[2], b[0], b[2]); return f;
}

function buildProps() {
  // utility poles on the Bob's side with sagging lines, as in the aerial stills
  const zp = -RW - 0.75, xs = [-47, -21.5, 19.5, 60, 100], arms = xs.map((x, i) => pole(x, zp, i === 1 ? 0.5 : i === 2 ? -0.3 : 0));
  for (let i = 0; i < xs.length - 1; i++) for (let k = 0; k < 3; k++) wire(arms[i][k], arms[i + 1][k], 0.9);
  wire(arms[1][2], [-3.85, 9.95, -FZ + 0.1], 0.6); wire(arms[1][0], [-12, 12.6, -FZ + 0.3], 0.5); wire(arms[2][0], [10, 13.6, -FZ + 0.4], 0.5); wire(arms[2][2], [20, 11.6, -FZ + 0.2], 0.4);
  wire(arms[1][2], [-6, 8.6, FZ - 0.2], 1.1); wire(arms[2][2], [9, 11, FZ - 0.2], 1.0); wire(arms[1][2], [-20, 12.2, FZ - 0.2], 1.0); wire(arms[0][2], [-40, 12, FZ - 0.9], 0.9);
  const fa = [[-58, -40], [-58, 36], [-58, -88], [-58, 85]].map(([x, z]) => pole(x, z)); wire(fa[0][1], fa[2][1], 1.2); wire(fa[1][1], fa[3][1], 1.2);
  // hydrant in front of Mort's
  { const x = -23.6, z = -RW - 0.8, id = cyl(x, CURB, z, 0.17, 0.52, '#D8342C', { seg: 8 }); sph(x, CURB + 0.52, z, 0.36, 0.3, 0.36, '#D8342C', { id }); cyl(x, CURB, z, 0.22, 0.08, '#B52A24', { seg: 8, id }); box(x, CURB + 0.3, z, 0.5, 0.12, 0.12, '#B52A24', { id }); cyl(x, CURB + 0.64, z, 0.05, 0.1, '#B52A24', { seg: 6, id }); solid(x - 0.2, z - 0.2, x + 0.2, z + 0.2); }
  // the young tree and blue mailbox outside the Store Next Door
  tree(5.4, -RW - 0.9, 1, true);
  { const x = 8.9, z = -RW - 0.95, B = '#2F58B8', id = box(x, CURB + 0.14, z, 0.62, 0.86, 0.6, B); addGeo(G.cyl(10, 1, -Math.PI / 2, Math.PI), M(x, CURB + 1.0, z, 0.6, 0.62, 0.6, 0, 0, Math.PI / 2), B, { id }); for (const [a, b] of [[-.26, -.25], [.26, -.25], [.26, .25], [-.26, .25]]) box(x + a, CURB, z + b, 0.06, 0.16, 0.06, '#24448F', { id }); box(x, CURB + 0.9, z + 0.305, 0.42, 0.1, 0.02, '#1F3B7C', { id }); solid(x - 0.3, z - 0.3, x + 0.3, z + 0.3); }
  for (const [x, s] of [[4.2, -1], [-2.2, -1], [-9, -1], [12, -1], [-4, 1], [3, 1], [-15, 1], [-26, 1], [22, -1], [-34, -1]]) { const z = s * (RW + 0.55), id = cyl(x, CURB, z, 0.04, 1.05, '#8A8C92', { seg: 6 }); box(x, CURB + 1.05, z, 0.16, 0.28, 0.12, '#70747A', { id }); }
  for (const [x, s] of [[-36, -1], [-6, 1], [27, -1], [-30, 1], [14, 1], [-52, -1], [74, 1], [88, -1], [120, 1]]) streetLamp(x, s * (RW + 0.7), null, -s);
  for (const [x, s, sc] of [[-33, -1, 1.1], [-41, 1, 1], [24, 1, 1.15], [31.5, -1, 1], [-52.5, 1, 0.9], [20.5, 1, 0.9], [64, -1, 1.2], [78, 1, 1.1], [96, -1, 1], [112, 1, 1.2], [-58, -34, 1.1], [-58, 64, 1.2]]) tree(x, Math.abs(s) === 1 ? s * (RW + 1.0) : s, sc);
  for (const [x, z, c] of [[-17.2, RW + 0.8, '#D8342C'], [-16.4, RW + 0.8, '#3F7FD0']]) { box(x, CURB, z, 0.5, 1.0, 0.45, c); solid(x - 0.25, z - 0.25, x + 0.25, z + 0.25); }
  for (const [x, z] of [[-55, -RW - 0.8], [35, RW + 0.8], [-10.5, -RW - 0.8], [9.5, RW + 0.8]]) { const id = cyl(x, CURB, z, 0.3, 0.85, '#4F6B5A', { seg: 8, top: 1.15 }); cyl(x, CURB + 0.85, z, 0.36, 0.07, '#3F574A', { seg: 8, id }); solid(x - 0.3, z - 0.3, x + 0.3, z + 0.3); }
  // parked cars: the family wagon out front, an exterminator van, a cab by the hotel
  car(1.2, -RW + 1.05, '#B5352E', 'wagon');
  const v = car(-12.5, -RW + 1.05, '#F4F1EA', 'van');
  v.sign(1.9, 1.15, 3.0, 0.8, 0.905, mkTex(3.0, 0.8, (x, cw, ch) => { plate(x, cw, ch, '#F4F1EA', '#D8342C', ch * 0.06); txt(x, 'RATS ALL FOLKS!', cw / 2, ch * 0.38, { size: ch * 0.42, fill: '#D8342C', maxW: cw * 0.9 }); txt(x, 'EXTERMINATORS', cw / 2, ch * 0.76, { size: ch * 0.24, fam: F.ui, weight: 700, fill: C.ink, maxW: cw * 0.9 }); }), { glow: 0.35 });
  car(-46, RW - 1.05, '#F2C230', 'taxi', true); car(-22, RW - 1.05, '#4E9A5A', 'sedan', true); car(13, RW - 1.05, '#5B7FC7', 'sedan', true); car(27, -RW + 1.05, '#8E6BB0', 'sedan'); car(-36, -RW + 1.05, '#D98C5F', 'wagon');
  label('Ocean Avenue', 22, 0.4, 0, false); label('Front Street', -64.5, 0.4, 40, false); label('Alley', 12, 0.4, -FZ - BD - 2.2, false);
}
