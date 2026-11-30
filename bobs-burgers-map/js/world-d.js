'use strict';
/* Wonder Wharf at the west end of Ocean Avenue, plus street furniture and parked cars. */
const WHEEL = { x: -114, y: 19.5, z: -32, R: 15.5 };
function buildWharf() {
  const X0 = -69.5, X1 = -165, Z = 78, Yc = C.wharfY;
  box(-600, -1.6, 0, 1100, 0.4, 1900, C.sea, { night: '#0E2740' });                       // ocean
  for (const s of [-1, 1]) box(-86, -1.3, s * (Z + 130), 34, 1.35, 260, C.sand);          // beaches either side
  for (let i = 0; i < 38; i++) box(X0 - (i + .5) * 2.513, -1.5, 0, 2.513, 1.65, 2 * Z, i % 2 ? C.wood : '#A88357'); // plank deck
  for (let x = -80; x > X1; x -= 12) for (const z of [-Z + 1, -26, 26, Z - 1]) cyl(x, -1.6, z, 0.35, 1.5, C.woodD, { seg: 6 });
  // yellow boundary wall along Front Street, with the entrance arch facing Ocean Avenue
  for (const s of [-1, 1]) { const id = box(-70.6, CURB, s * (4.6 + (Z - 4.6) / 2), 0.35, 1.7, Z - 4.6, Yc); for (let z = 9; z < Z; z += 6) box(-70.6, CURB, s * z, 0.6, 2.0, 0.6, '#E0B030'); solid(-70.9, s > 0 ? 4.6 : -Z, -70.3, s > 0 ? Z : -4.6); }
  for (const s of [-1, 1]) { box(-70.6, CURB, s * 4.6, 1.1, 5.4, 1.1, Yc); box(-70.6, CURB + 5.4, s * 4.6, 1.4, 0.3, 1.4, '#E0B030'); solid(-71.2, s * 4.6 - 0.6, -70, s * 4.6 + 0.6); }
  const tex = mkTex(8.4, 2.6, (x, cw, ch) => { x.fillStyle = Yc; x.fillRect(0, 0, cw, ch); arcText(x, 'WONDER', cw / 2, ch * 2.2, ch * 1.75, ch * 0.34, F.caps, '#D8342C', '#7A1F18'); txt(x, 'WHARF', cw / 2, ch * 0.78, { size: ch * 0.34, fill: '#D8342C', stroke: '#7A1F18', lw: ch * 0.02 }); });
  for (const dir of ['e', 'w']) { const f = Facade(dir === 'e' ? -70.35 : -70.85, dir === 'e' ? 4.6 : -4.6, dir), id = f.box(0, 4.6, 9.2, 1.5, -0.25, 0, Yc); f.disc(4.6, 6.1, -0.25, 4.6, 0.25, Yc, { half: 'top', sy: 0.42, id }); f.sign(0.4, 4.7, 8.4, 2.6, 0.012, tex, { id }); for (let i = 0; i < 13; i++) { const a = Math.PI * (i + .5) / 13; f.sph(4.6 - Math.cos(a) * 4.45, 6.12 + Math.sin(a) * 1.82, 0.05, 0.22, 0.22, 0.2, '#FFF6C2', { night: '#FFF2A0', emit: 1 }); } }
  // ticket booth with a starry roof
  { const x = -78, z = 9; cyl(x, CURB, z, 1.7, 2.6, '#3F6FC0', { seg: 10 }); cyl(x, CURB + 2.6, z, 2.1, 1.8, '#27418F', { seg: 10, top: 0.05 }); for (let i = 0; i < 6; i++) sph(x + Math.sin(i) * 1.2, CURB + 3.2 + (i % 2) * 0.4, z + Math.cos(i) * 1.2, 0.25, 0.25, 0.25, '#F7D94A'); solid(x - 1.5, z - 1.5, x + 1.5, z + 1.5); }
  // midway stalls with striped canopies
  const stall = (x, z, w, c1, c2) => { const f = Facade(x, z, 'e'), id = f.box(0, CURB, w, 2.5, -3.2, 0, '#F1E3B8'); f.box(0.3, CURB + 1.0, w - 0.6, 1.3, 0, 0.02, '#5A3E2E', { night: '#F8D98A', emit: 1 }); f.box(0, CURB + 0.9, w, 0.12, 0, 0.35, c1); awning(f, -0.1, w + 0.2, 3.5, 2.75, 1.5, c1, [c1, c2]); f.box(0, CURB + 2.5, w, 0.9, -3.2, 0, c2); const a = f.pt(0, 0, 0), b = f.pt(w, 0, -3.2); solid(a[0], a[2], b[0], b[2]); };
  [[-84, 44, 9, '#D8342C', '#F4F1EA'], [-84, 56, 9, '#3F7FD0', '#F7D94A'], [-84, 68, 8, '#3FA65A', '#F4F1EA'], [-84, -14, 7, '#8A4BC0', '#F7D94A'], [-98, 66, 10, '#F08A2C', '#F4F1EA']].forEach(a => stall(...a));
  // carousel
  { const x = -90, z = 26, cols = ['#D8342C', '#F7D94A', '#3F7FD0', '#3FA65A', '#F08A2C', '#C06AD0']; cyl(x, CURB, z, 6, 0.4, '#C94F7C', { seg: 20 }); cyl(x, CURB + 0.4, z, 0.9, 4.2, '#F7D94A', { seg: 10 }); const rid = cyl(x, CURB + 4.3, z, 6.3, 0.45, '#F4F1EA', { seg: 20 });
    for (let i = 0; i < 12; i++) { addGeo(G.cyl(2, 0.02, i * Math.PI / 6, Math.PI / 6), M(x, CURB + 6.1, z, 12.8, 2.7, 12.8), cols[i % 6], { id: rid }); const a = i * Math.PI / 6 + 0.2, hx = x + Math.sin(a) * 4.6, hz = z + Math.cos(a) * 4.6; cyl(hx, CURB + 0.4, hz, 0.05, 3.9, '#D9D9D4', { seg: 5 }); box(hx, CURB + 1.3 + (i % 2) * 0.5, hz, 1.1, 0.55, 0.35, pick(['#F4F1EA', '#C98A4B', '#6B4A2E', '#E8B98A']), { ry: a + Math.PI / 2 }); }
    sph(x, CURB + 7.6, z, 0.6, 0.6, 0.6, '#F7D94A'); solid(x - 4.3, z - 4.3, x + 4.3, z + 4.3); label('Carousel', x, 10, z); }
  // Wonder Wheel supports (the wheel itself is animated, see buildWheel)
  for (const sx of [-1.6, 1.6]) for (const sz of [-8.5, 8.5]) { beam([WHEEL.x + sx, WHEEL.y, WHEEL.z], [WHEEL.x + sx * 1.6, CURB, WHEEL.z + sz], 0.55, C.wheelP); solid(WHEEL.x + sx * 1.6 - 0.5, WHEEL.z + sz - 0.5, WHEEL.x + sx * 1.6 + 0.5, WHEEL.z + sz + 0.5); }
  cyl(WHEEL.x, WHEEL.y, WHEEL.z, 0.9, 4.2, '#B0457F', { seg: 10, rz: Math.PI / 2 }); box(WHEEL.x, CURB, WHEEL.z, 6.5, 0.5, 20, '#8F7A66');
  label('Wonder Wheel', WHEEL.x, WHEEL.y + WHEEL.R + 4, WHEEL.z, true);
  // white wooden coaster along the north edge
  { const pts = [[-78, 5, -70], [-100, 14, -72], [-128, 6, -70], [-152, 16, -66], [-158, 9, -48], [-146, 5, -42], [-128, 12, -50], [-104, 5, -52], [-84, 9, -50], [-76, 4, -58]].map(p => new T.Vector3(...p));
    const cv = new T.CatmullRomCurve3(pts, true, 'catmullrom', 0.5), N = 110, P = cv.getSpacedPoints(N), Wt = C.white, rid = newId(), sid = newId(); let prevPost = null;
    for (let i = 0; i < N; i++) { const a = P[i], b = P[i + 1], tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l * 0.55, nz = tx / l * 0.55;
      for (const s of [-1, 1]) beam([a.x + nx * s, a.y, a.z + nz * s], [b.x + nx * s, b.y, b.z + nz * s], 0.14, '#C9C6BE', { id: rid });
      beam([a.x - nx * 1.3, a.y - 0.12, a.z - nz * 1.3], [a.x + nx * 1.3, a.y - 0.12, a.z + nz * 1.3], 0.12, Wt, { id: sid });
      if (i % 2 === 0) { for (const s of [-1, 1]) { const px = a.x + nx * s * 1.25, pz = a.z + nz * s * 1.25; beam([px, CURB, pz], [px, a.y - 0.1, pz], 0.24, Wt, { id: sid }); }
        if (prevPost) { for (let h = 2.2; h < Math.min(a.y, prevPost.y) - 0.6; h += 2.6) beam([prevPost.x, h, prevPost.z], [a.x, h, a.z], 0.16, Wt, { id: sid }); if (Math.min(a.y, prevPost.y) > 3) beam([prevPost.x, CURB, prevPost.z], [a.x, Math.min(a.y, prevPost.y) - 0.6, a.z], 0.14, Wt, { id: sid }); }
        prevPost = a; } }
    solid(-160, -74, -76, -40); label('Scream-I-Cane', -118, 20, -62); }
  { const mh = sph(-134, CURB, 44, 15, 9, 13, '#9A7445'); cyl(-134, CURB + 4.3, 44, 1.6, 0.5, '#6B4A2E', { seg: 10 }); solid(-140, 39, -128, 49); label('Mole Hill', -134, 8, 44);
    const hm = box(-150, CURB, 14, 9, 5, 8, '#4E9A6A'); box(-150, CURB + 5, 14, 9.6, 0.5, 8.6, '#F7D94A'); for (let i = 0; i < 4; i++) box(-145.45, CURB + 0.6, 11 + i * 2, 0.06, 3.4, 1.4, '#BFE3F2'); solid(-154.5, 10, -145.5, 18); label('House of Mirrors', -150, 8, 14);
    const hh = box(-150, CURB, -14, 9, 5.5, 8, '#5A4A6A'); addGeo(G.prism, M(-150, CURB + 5.5, -14, 9.6, 3, 8.6), '#3A2F48'); box(-145.45, CURB, -14, 0.08, 2.6, 1.6, '#1E1826'); solid(-154.5, -18, -145.5, -10); label('Horror House', -150, 10, -14); }
  // rails at the seaward edges and a few lamp posts
  { const id = newId(), R = (a, b) => { for (const h of [0.6, 1.15]) beam([a[0], CURB + h, a[1]], [b[0], CURB + h, b[1]], 0.08, C.white, { id }); const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 3); for (let i = 0; i <= n; i++) box(a[0] + (b[0] - a[0]) * i / n, CURB, a[1] + (b[1] - a[1]) * i / n, 0.12, 1.2, 0.12, C.white, { id }); };
    R([-72, -Z + 0.3], [X1 + 0.3, -Z + 0.3]); R([X1 + 0.3, -Z + 0.3], [X1 + 0.3, Z - 0.3]); R([X1 + 0.3, Z - 0.3], [-72, Z - 0.3]); solid(X1 - 1, -Z, X1 + 0.5, Z); solid(X1, -Z - 1, X0, -Z + 0.5); solid(X1, Z - 0.5, X0, Z + 1); }
  for (const [x, z] of [[-80, -4], [-80, 34], [-104, 6], [-128, 20], [-140, -20], [-104, 46]]) streetLamp(x, z, '#3C6E64');
  label('Wonder Wharf', -100, 12, 4, true);
}
function buildWheel() { // returns {wheel: batch, car: batch}; the app spins them
  const R = WHEEL.R, O = C.wheelO, wheel = newBatch(), car = newBatch(); cur = wheel; const id = newId(), N = 16;
  for (const sx of [-1, 1]) for (let i = 0; i < N; i++) { const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N, p = (t, r) => [sx * 1.0, Math.cos(t) * r, Math.sin(t) * r];
    beam(p(a, R), p(b, R), 0.42, O, { id }); beam(p(a, R * 0.62), p(b, R * 0.62), 0.22, O, { id }); beam([sx * 0.9, 0, 0], p(a, R), 0.24, i % 2 ? O : '#F4A950', { id });
    if (sx > 0) { beam([-1, Math.cos(a) * R, Math.sin(a) * R], [1, Math.cos(a) * R, Math.sin(a) * R], 0.14, '#C9C6BE', { id }); sph(1.2, Math.cos(a) * R, Math.sin(a) * R, 0.4, 0.4, 0.4, '#FFF6C2', { night: '#FFF2A0', emit: 1 }); } }
  cyl(0, -1.3, 0, 1.5, 2.6, C.wheelP, { seg: 12, rz: Math.PI / 2 });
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
  const fa = [[-58, -40], [-58, 45], [-58, -90], [-58, 100]].map(([x, z]) => pole(x, z)); wire(fa[0][1], fa[2][1], 1.2); wire(fa[1][1], fa[3][1], 1.2);
  // hydrant in front of Mort's
  { const x = -23.6, z = -RW - 0.8, id = cyl(x, CURB, z, 0.17, 0.52, '#D8342C', { seg: 8 }); sph(x, CURB + 0.52, z, 0.36, 0.3, 0.36, '#D8342C', { id }); cyl(x, CURB, z, 0.22, 0.08, '#B52A24', { seg: 8, id }); box(x, CURB + 0.3, z, 0.5, 0.12, 0.12, '#B52A24', { id }); cyl(x, CURB + 0.64, z, 0.05, 0.1, '#B52A24', { seg: 6, id }); solid(x - 0.2, z - 0.2, x + 0.2, z + 0.2); }
  // the young tree and blue mailbox outside the Store Next Door
  tree(5.4, -RW - 0.9, 1, true);
  { const x = 8.9, z = -RW - 0.95, B = '#2F58B8', id = box(x, CURB + 0.14, z, 0.62, 0.86, 0.6, B); addGeo(G.cyl(10, 1, -Math.PI / 2, Math.PI), M(x, CURB + 1.0, z, 0.6, 0.62, 0.6, 0, 0, Math.PI / 2), B, { id }); for (const [a, b] of [[-.26, -.25], [.26, -.25], [.26, .25], [-.26, .25]]) box(x + a, CURB, z + b, 0.06, 0.16, 0.06, '#24448F', { id }); box(x, CURB + 0.9, z + 0.305, 0.42, 0.1, 0.02, '#1F3B7C', { id }); solid(x - 0.3, z - 0.3, x + 0.3, z + 0.3); }
  for (const [x, s] of [[4.2, -1], [-2.2, -1], [-9, -1], [12, -1], [-4, 1], [3, 1], [-15, 1], [-26, 1], [22, -1], [-34, -1]]) { const z = s * (RW + 0.55), id = cyl(x, CURB, z, 0.04, 1.05, '#8A8C92', { seg: 6 }); box(x, CURB + 1.05, z, 0.16, 0.28, 0.12, '#70747A', { id }); }
  for (const [x, s] of [[-36, -1], [-6, 1], [27, -1], [-30, 1], [14, 1], [-52, -1], [74, 1], [88, -1], [120, 1]]) streetLamp(x, s * (RW + 0.7), null, -s);
  for (const [x, s, sc] of [[-33, -1, 1.1], [-41, 1, 1], [24, 1, 1.15], [31.5, -1, 1], [-52.5, 1, 0.9], [20.5, 1, 0.9], [64, -1, 1.2], [78, 1, 1.1], [96, -1, 1], [112, 1, 1.2], [-58, -30, 1.1], [-58, 60, 1.2]]) tree(x, Math.abs(s) === 1 ? s * (RW + 1.0) : s, sc);
  for (const [x, z, c] of [[-17.2, RW + 0.8, '#D8342C'], [-16.4, RW + 0.8, '#3F7FD0']]) { box(x, CURB, z, 0.5, 1.0, 0.45, c); solid(x - 0.25, z - 0.25, x + 0.25, z + 0.25); }
  for (const [x, z] of [[-55, -RW - 0.8], [35, RW + 0.8], [-10.5, -RW - 0.8], [9.5, RW + 0.8]]) { const id = cyl(x, CURB, z, 0.3, 0.85, '#4F6B5A', { seg: 8, top: 1.15 }); cyl(x, CURB + 0.85, z, 0.36, 0.07, '#3F574A', { seg: 8, id }); solid(x - 0.3, z - 0.3, x + 0.3, z + 0.3); }
  // parked cars: the family wagon out front, an exterminator van, a cab by the hotel
  car(1.2, -RW + 1.05, '#B5352E', 'wagon');
  const v = car(-12.5, -RW + 1.05, '#F4F1EA', 'van');
  v.sign(1.9, 1.15, 3.0, 0.8, 0.905, mkTex(3.0, 0.8, (x, cw, ch) => { plate(x, cw, ch, '#F4F1EA', '#D8342C', ch * 0.06); txt(x, 'RATS ALL FOLKS!', cw / 2, ch * 0.38, { size: ch * 0.42, fill: '#D8342C', maxW: cw * 0.9 }); txt(x, 'EXTERMINATORS', cw / 2, ch * 0.76, { size: ch * 0.24, fam: F.ui, weight: 700, fill: C.ink, maxW: cw * 0.9 }); }), { glow: 0.35 });
  car(-46, RW - 1.05, '#F2C230', 'taxi', true); car(-22, RW - 1.05, '#4E9A5A', 'sedan', true); car(13, RW - 1.05, '#5B7FC7', 'sedan', true); car(27, -RW + 1.05, '#8E6BB0', 'sedan'); car(-36, -RW + 1.05, '#D98C5F', 'wagon');
  label('Ocean Avenue', 22, 0.4, 0, false); label('Front Street', -64.5, 0.4, 40, false); label('Alley', 12, 0.4, -FZ - BD - 2.2, false);
}
