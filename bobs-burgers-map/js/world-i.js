'use strict';
/* Landmarks of the wider town and the rebuilt Wonder Wharf, placed from the fan map. */
const siteM = n => { const s = TOWN.sites[n]; return { x0: wx(s[3]), x1: wx(s[1]), z0: wz(s[0]), z1: wz(s[2]), cx: (wx(s[3]) + wx(s[1])) / 2, cz: (wz(s[0]) + wz(s[2])) / 2 }; };
function ellipse(x, y, z, rx, rz, t, color, o) { return addGeo(G.cyl(28), M(x, y + t / 2, z, rx * 2, t, rz * 2), color, o); }
function flag(x, z, h, col) { const id = cyl(x, CURB, z, 0.07, h, '#D9D9D4', { seg: 6 }); box(x + 0.75, CURB + h - 1.0, z, 1.5, 0.9, 0.04, col || '#C8362F'); }
function sailboat(x, z, ry, hull) { const id = addGeo(G.box, M(x, -0.9, z, 6.5, 0.9, 2.1, 0, ry), hull || '#F4F1EA'); addGeo(G.box, M(x - Math.cos(ry) * 0.6, -0.2, z + Math.sin(ry) * 0.6, 2.4, 0.7, 1.5, 0, ry), '#E8E2D0', { id }); cyl(x, -0.5, z, 0.06, 7.5, '#C9C6BE', { seg: 5 }); addGeo(G.box, M(x + Math.cos(ry) * 1.3, 3.2, z - Math.sin(ry) * 1.3, 2.6, 5.2, 0.04, 0, ry), '#FFFFFF'); }

function carousel(x, z) { // after the series' aerial: red scalloped canopy over a striped top, pink steps, horses in every colour, a red flag
  const cols = ['#3F9FD8', '#F7D94A', '#3FA65A', '#E86AB0', '#F4F1EA', '#8A4BC0'], RD = '#D8342C';
  cyl(x, DK, z, 5.3, 0.22, '#F2A0A8', { seg: 24 }); cyl(x, DK + 0.22, z, 4.9, 0.22, '#F7B8BC', { seg: 24 }); cyl(x, DK + 0.44, z, 1.0, 3.9, '#F7D94A', { seg: 12 });
  const rid = cyl(x, DK + 4.2, z, 5.1, 0.75, RD, { seg: 24 }); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; addGeo(G.cyl(10, 1, -Math.PI / 2, Math.PI), M(x + Math.cos(a) * 5.1, DK + 4.22, z + Math.sin(a) * 5.1, 1.95, 0.14, 1.3, Math.PI / 2, Math.PI / 2 - a), RD, { id: rid }); addGeo(G.sphLo, M(x + Math.cos(a) * 5.16, DK + 4.6, z + Math.sin(a) * 5.16, 0.7, 0.34, 0.7), '#F7C9C0', { night: '#FFF2A0', emit: 1 }); }
  const u = newId(); for (let i = 0; i < 16; i++) addGeo(G.cyl(2, 0.02, i * Math.PI / 8, Math.PI / 8), M(x, DK + 4.95 + 1.0, z, 10.4, 2.0, 10.4), cols[i % 6], { id: u });
  cyl(x, DK + 6.9, z, 0.05, 1.6, '#8E959B', { seg: 4 }); box(x + 0.45, DK + 8.1, z, 0.9, 0.5, 0.03, RD);
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + 0.2, r = i % 2 ? 3.9 : 2.8, hx = x + Math.cos(a) * r, hz = z + Math.sin(a) * r, y = DK + 1.25 + (i % 3) * 0.35, ry = Math.PI / 2 - a, c = ['#D8342C', '#F7D94A', '#3FA65A', '#E86AB0', '#3F9FD8', '#F4F1EA', '#C98A4B'][i % 7], t = [Math.sin(ry), Math.cos(ry)];
    cyl(hx, DK + 0.44, hz, 0.04, 3.8, '#D9D9D4', { seg: 5 }); const h = addGeo(G.box, M(hx, y, hz, 0.36, 0.5, 1.15, 0, ry), c); addGeo(G.box, M(hx + t[0] * 0.62, y + 0.42, hz + t[1] * 0.62, 0.26, 0.62, 0.3, 0.5, ry), c, { id: h }); addGeo(G.box, M(hx + t[0] * 0.86, y + 0.66, hz + t[1] * 0.86, 0.24, 0.26, 0.5, 0, ry), c, { id: h }); for (const k of [-0.4, 0.4]) addGeo(G.box, M(hx + t[0] * k, y - 0.5, hz + t[1] * k, 0.3, 0.55, 0.12, 0, ry), c, { id: h }); }
  solid(x - 4.4, z - 4.4, x + 4.4, z + 4.4); return 8;
}
function coaster() { // the Scream-I-Cane, white timber, on the Pesto's side of the entrance as on the map and in the show
  const s = siteM(212), z0 = Math.max(s.z0, 16), z1 = s.z1, x0 = s.x0 + 4, x1 = -86, P2 = (a, b, h) => new T.Vector3(x0 + (x1 - x0) * a, h, z0 + (z1 - z0) * b);
  const pts = [P2(0.9, 0.05, 5), P2(0.95, 0.5, 15), P2(0.88, 0.95, 6), P2(0.5, 0.98, 17), P2(0.1, 0.92, 9), P2(0.05, 0.5, 5), P2(0.3, 0.2, 12), P2(0.55, 0.45, 5), P2(0.7, 0.72, 10), P2(0.4, 0.7, 4), P2(0.25, 0.45, 8), P2(0.6, 0.12, 4)];
  const cv = new T.CatmullRomCurve3(pts, true, 'catmullrom', 0.5), N = 130, P = cv.getSpacedPoints(N), Wt = C.white, rid = newId(), sid = newId(); let prev = null;
  for (let i = 0; i < N; i++) { const a = P[i], b = P[i + 1], tx = b.x - a.x, tz = b.z - a.z, l = Math.hypot(tx, tz) || 1, nx = -tz / l * 0.55, nz = tx / l * 0.55;
    for (const k of [-1, 1]) beam([a.x + nx * k, a.y, a.z + nz * k], [b.x + nx * k, b.y, b.z + nz * k], 0.14, '#C9C6BE', { id: rid });
    beam([a.x - nx * 1.3, a.y - 0.12, a.z - nz * 1.3], [a.x + nx * 1.3, a.y - 0.12, a.z + nz * 1.3], 0.12, Wt, { id: sid });
    if (i % 2 === 0) { for (const k of [-1, 1]) { const px = a.x + nx * k * 1.25, pz = a.z + nz * k * 1.25; beam([px, CURB, pz], [px, a.y - 0.1, pz], 0.24, Wt, { id: sid }); }
      if (prev) { for (let h = 2.2; h < Math.min(a.y, prev.y) - 0.6; h += 2.6) beam([prev.x, h, prev.z], [a.x, h, a.z], 0.16, Wt, { id: sid }); if (Math.min(a.y, prev.y) > 3) beam([prev.x, CURB, prev.z], [a.x, Math.min(a.y, prev.y) - 0.6, a.z], 0.14, Wt, { id: sid }); } prev = a; } }
  for (const k of [9, 11, 13]) { const a = P[k], b = P[k + 1], c = beam([a.x, a.y + 0.75, a.z], [b.x, b.y + 0.75, b.z], 1.3, '#C2337A', { t2: 0.95 }); beam([a.x, a.y + 1.3, a.z], [b.x, b.y + 1.3, b.z], 1.1, '#F2A0C8', { t2: 0.12, id: c }); }   // the magenta train on the lift hill
  { const p = P[0], px = p.x + 3.3, pz = p.z + 2.4, py = p.y - 0.9, id = box(px, py - 0.3, pz, 4.4, 0.3, 9, C.wood); for (const [a, b] of [[-2, -4.2], [2, -4.2], [-2, 4.2], [2, 4.2]]) box(px + a, DK, pz + b, 0.25, py - 0.3 - DK, 0.25, Wt, { id }); box(px + 0.6, py, pz + 3, 2.6, 2.3, 2.6, '#B5503A'); addGeo(G.cyl(4, 0.05), M(px + 0.6, py + 2.3 + 0.75, pz + 3, 4.8, 1.5, 4.8, 0, Math.PI / 4), '#D8342C'); beam([px + 1.2, DK, pz - 10.5], [px + 1.2, py - 0.15, pz - 4.5], 1.6, C.wood, { t2: 0.2, id }); const r = newId(); for (const s2 of [-1, 1]) beam([px + 1.2 + s2 * 0.8, DK + 1, pz - 10.5], [px + 1.2 + s2 * 0.8, py + 0.9, pz - 4.5], 0.08, Wt, { id: r }); }
  solid(x0 - 1, z0 - 1, x1 + 1, z1 + 1); place(212, (x0 + x1) / 2, (z0 + z1) / 2, 19, x1 + 3, z0 - 3, -Math.PI / 4);
}
function ballpark() { // home plate in the corner nearest the avenue and the sea, stands along both foul lines, as drawn on the map
  const s = siteM(213), hx = wx(857), hz = wz(925), R = Math.min(s.x1 - hx, s.z1 - hz) - 3, Bl = '#4F6F9F', id = newId();
  addGeo(G.cyl(20, 1, 0, Math.PI / 2), M(hx, CURB + 0.03, hz, R * 0.9, 0.06, R * 0.9), '#E3C79A'); addGeo(G.cyl(20, 1, 0, Math.PI / 2), M(hx + 1.5, CURB + 0.06, hz + 1.5, R * 0.5, 0.05, R * 0.5), '#9DCB8F');
  for (const [a, b] of [[0, 0], [R * 0.3, 0], [0, R * 0.3], [R * 0.3, R * 0.3]]) box(hx + 1.5 + a, CURB + 0.1, hz + 1.5 + b, 0.6, 0.06, 0.6, '#F4F1EA');
  for (let i = 0; i < 6; i++) { box((hx - 2 + s.x1) / 2, CURB, hz - 2.5 - i * 1.5, s.x1 - hx + 2, 1.0 + i * 0.9, 1.5, i % 2 ? Bl : '#5F82B5', { id }); box(hx - 2.5 - i * 1.5, CURB, (hz - 2 + s.z1) / 2, 1.5, 1.0 + i * 0.9, s.z1 - hz + 2, i % 2 ? Bl : '#5F82B5', { id }); }
  solid(hx - 12, hz - 12, s.x1, hz - 1.6); solid(hx - 12, hz - 12, hx - 1.6, s.z1);
  const wid = newId(); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 24, b = (i + 1) * Math.PI / 24; beam([hx + Math.cos(a) * R, CURB + 1.6, hz + Math.sin(a) * R], [hx + Math.cos(b) * R, CURB + 1.6, hz + Math.sin(b) * R], 0.3, '#3F5A86', { t2: 3.2, id: wid }); }
  for (const a of [0.15, 0.8, 1.42]) { const lx = hx + Math.cos(a) * (R + 2), lz = hz + Math.sin(a) * (R + 2), t = cyl(lx, CURB, lz, 0.25, 17, '#70777E', { seg: 6 }); box(lx, CURB + 17, lz, 3.2, 1.6, 0.5, '#DCE3EC', { night: '#FFF6C8', emit: 1, ry: -a }); }
  place(213, hx + R * 0.35, hz + R * 0.35, 12, hx + R * 0.4, hz + R * 0.4, Math.PI * 0.75);
}
function buildWharf() {
  const zA = wz(570), zB = wz(1037), Yc = C.wharfY, XF = -70.6;
  { // the sea is one big sheet under everything, left open under Bob's building so it does not flood the basement; packed earth
    // fills the ring between that opening and the walls, which is what the basement cutaway shows around the cellar
    const id = newId(), o = { night: '#0E2740', id }, X0 = -1680, X1 = 1920, hx0 = -4.8, hx1 = 4.8, hz0 = -FZ - BD - 0.8, hz1 = -FZ + 1.5, e = newId();
    for (const [x0, z0, x1, z1] of [[X0, X0, hx0, X1], [hx1, X0, X1, X1], [hx0, X0, hx1, hz0], [hx0, hz1, hx1, X1]]) box((x0 + x1) / 2, -1.6, (z0 + z1) / 2, x1 - x0, 0.4, z1 - z0, C.sea, o);
    for (const [x0, z0, x1, z1] of [[hx0, hz0, -4, hz1], [4, hz0, hx1, hz1], [-4, -FZ, 4, hz1], [-4, hz0, 4, -FZ - BD]]) box((x0 + x1) / 2, -2.9, (z0 + z1) / 2, x1 - x0, 2.58, z1 - z0, '#7A7468', { id: e, emit: 0 }); }
  for (const [a, b] of [[zA, -4.6], [4.6, zB]]) { box(XF, CURB, (a + b) / 2, 0.35, 1.7, b - a, Yc); for (let z = a + 3; z < b - 1; z += 6) box(XF, CURB, z, 0.6, 2.0, 0.6, '#E0B030'); solid(XF - 0.3, a, XF + 0.3, b); }
  for (const s of [-1, 1]) { box(XF, CURB, s * 4.6, 1.1, 5.4, 1.1, Yc); box(XF, CURB + 5.4, s * 4.6, 1.4, 0.3, 1.4, '#E0B030'); solid(XF - 0.6, s * 4.6 - 0.6, XF + 0.6, s * 4.6 + 0.6); }
  const tex = mkTex(8.4, 2.6, (x, cw, ch) => { x.fillStyle = Yc; x.fillRect(0, 0, cw, ch); arcText(x, 'WONDER', cw / 2, ch * 2.2, ch * 1.75, ch * 0.34, F.caps, '#D8342C', '#7A1F18'); txt(x, 'WHARF', cw / 2, ch * 0.78, { size: ch * 0.34, fill: '#D8342C', stroke: '#7A1F18', lw: ch * 0.02 }); });
  for (const dir of ['e', 'w']) { const f = Facade(dir === 'e' ? XF + 0.25 : XF - 0.25, dir === 'e' ? 4.6 : -4.6, dir), id = f.box(0, 4.6, 9.2, 1.5, -0.25, 0, Yc); f.disc(4.6, 6.1, -0.25, 4.6, 0.25, Yc, { half: 'top', sy: 0.42, id }); f.sign(0.4, 4.7, 8.4, 2.6, 0.012, tex, { id }); for (let i = 0; i < 13; i++) { const a = Math.PI * (i + .5) / 13; f.sph(4.6 - Math.cos(a) * 4.45, 6.12 + Math.sin(a) * 1.82, 0.05, 0.22, 0.22, 0.2, '#FFF6C2', { night: '#FFF2A0', emit: 1 }); } }
  coaster(); ballpark();
  place(210, wx(880), wz(693), 2, -78, 0, Math.PI / 2);
}

// ---------- custom lots ----------
TOWN_CUSTOM[211] = (L) => { // Wonder Wheel: the app spins the wheel batch around WHEEL
  WHEEL.x = L.cx; WHEEL.z = L.cz;
  for (const sx of [-1.6, 1.6]) for (const sz of [-8.5, 8.5]) { beam([WHEEL.x + sx, WHEEL.y, WHEEL.z], [WHEEL.x + sx * 1.6, CURB, WHEEL.z + sz], 0.55, C.wheelP); solid(WHEEL.x + sx * 1.6 - 0.5, WHEEL.z + sz - 0.5, WHEEL.x + sx * 1.6 + 0.5, WHEEL.z + sz + 0.5); }
  cyl(WHEEL.x, WHEEL.y, WHEEL.z, 0.9, 4.2, '#B0457F', { seg: 10, rz: Math.PI / 2 }); box(WHEEL.x, CURB, WHEEL.z, 6.5, 0.5, 20, '#8F7A66'); return WHEEL.y + WHEEL.R;
};
TOWN_CUSTOM[214] = (L) => { let i = 0; for (const c of ['#C5BDE4', '#F7E948', '#4F5FD0']) { const z = L.cz, x = L.x1 - 1.6 - i * 3.3; cyl(x, CURB, z, 1.3, 2.3, c, { seg: 8 }); cyl(x, CURB + 2.3, z, 1.7, 1.3, i % 2 ? '#D8342C' : '#F4F1EA', { seg: 8, top: 0.05 }); solid(x - 1.2, z - 1.2, x + 1.2, z + 1.2); i++; } return 4; };
TOWN_CUSTOM[215] = (L) => { const r = Math.min(L.x1 - L.x0, L.z1 - L.z0) / 2; ellipse(L.cx, CURB, L.cz, (L.x1 - L.x0) / 2, (L.z1 - L.z0) / 2, 0.3, '#F4B0C8'); addGeo(G.sph, M(L.cx, CURB, L.cz, r * 1.7, r * 1.25, r * 1.7), '#9A7445'); cyl(L.cx, CURB + r * 0.55, L.cz, r * 0.2, 0.5, '#5B3E26', { seg: 10 }); sph(L.cx + r * 0.5, CURB + r * 0.5, L.cz + r * 0.3, 1.6, 1.3, 1.6, '#6B4A2E'); solid(L.cx - r * 0.8, L.cz - r * 0.8, L.cx + r * 0.8, L.cz + r * 0.8); return r * 0.7 + 1; };
TOWN_CUSTOM[216] = (L, rects, o) => { const { f, W, D } = L; f.body(W, 5.2, D, '#3FBF6A'); f.box(-0.3, 5.2, W + 0.6, 0.5, -D - 0.3, 0.3, '#F7D94A'); for (let i = 0; i < Math.floor(W / 2.2); i++) f.quad(0.6 + i * 2.2, 0.6, 1.5, 3.4, 0.03, '#CFEFF7', { night: '#9FD0E8', emit: 0.6 }); atlasSign(f, 0.5, 4.2, W - 1, 0.8, 0.05, o.name, 216); return 5.7; };
TOWN_CUSTOM[217] = (L, rects, o) => { const { f, W, D } = L, id = f.body(W, 6, D, '#5A4A6A'); f.prism(0, 6, W, 3.2, -D, 0, '#3A2F48'); f.box(W * 0.68, 6, W * 0.2, 5, -D * 0.5, -D * 0.2, '#4A3C5A'); f.quad(W / 2 - 0.9, 0.02, 1.8, 2.8, 0.03, '#1E1826'); for (const u of [0.15, 0.7]) f.quad(W * u, 3.4, W * 0.14, 1.6, 0.03, '#F2C230', { night: '#FFD860', emit: 1 }); atlasSign(f, W / 2 - 3, 2.95, 6, 0.7, 0.05, o.name, 215); return 9.5; };
TOWN_CUSTOM[207] = (L, rects, o) => { // Wagstaff School: dark red brick, green trim, steps and a flag
  const top = townBig(L, rects, Object.assign(o, { h: 9.5, wall: '#8E3B3B', trim: '#3F7D4F', roof: '#5A2A2C', near: true })), { f, W } = L;
  for (let i = 0; i < 4; i++) f.box(W / 2 - 4, 0, 8, 0.22 * (4 - i), 0.12 + i * 0.4, 0.52 + i * 0.4, '#B8B4B5'); const p = f.pt(W / 2 + 7, 0, 5); flag(p[0], p[2], 9);
  const q = f.pt(W / 2 - 14, 0, 10); return top; };
TOWN_CUSTOM[191] = (L, rects, o) => { const top = townBig(L, rects, Object.assign(o, { h: 10, wall: '#A257B0', trim: '#F4F1EA', roof: '#5A3A6A' })), { f, W, D } = L; for (const u of [0.12, 0.88]) { const p = f.pt(W * u, 0, -1); cyl(p[0], 0, p[2], 2.4, 13.5, '#B56AC2', { seg: 10 }); cyl(p[0], 13.5, p[2], 3.0, 4.5, '#5A3A6A', { seg: 10, top: 0.02 }); } return top + 6; };
TOWN_CUSTOM[190] = (L, rects, o) => { const { f, W, D } = L, id = f.body(W, 5, D, '#C8362F'); f.prism(0, 5, W, 3, -D, 0, '#C8362F', { id }); const rid = newId(); f.slabUV(-0.4, 4.75, W / 2, 8.1, 0.2, -D - 0.4, 0.4, '#5A2A2C', { id: rid }); f.slabUV(W / 2, 8.1, W + 0.4, 4.75, 0.2, -D - 0.4, 0.4, '#5A2A2C', { id: rid }); f.quad(W / 2 - 1.8, 0.02, 3.6, 3.4, 0.03, '#F4F1EA'); atlasSign(f, W / 2 - 4, 3.7, 8, 0.9, 0.05, o.name, 190);
  const fid = newId(), p0 = f.pt(-8, 0, 3), p1 = f.pt(W + 8, 0, 22), xa = Math.min(p0[0], p1[0]), xb = Math.max(p0[0], p1[0]), za = Math.min(p0[2], p1[2]), zb = Math.max(p0[2], p1[2]); for (const h of [0.6, 1.2]) for (const [a, b] of [[[xa, za], [xb, za]], [[xb, za], [xb, zb]], [[xb, zb], [xa, zb]], [[xa, zb], [xa, za]]]) beam([a[0], h, a[1]], [b[0], h, b[1]], 0.1, '#F4F1EA', { id: fid }); TOWN_KEEPOUT.push([xa, za, xb, zb]); return 8.5; };
TOWN_CUSTOM[140] = (L, rects, o) => { const top = townBig(L, rects, Object.assign(o, { h: 7, wall: '#EFE4B5', trim: '#2F5FAE', roof: '#2F5FAE' })); flag(L.x0 - 1.5, L.cz, 10, '#2F5FAE'); for (const [u, v, a] of [[66, 900, 0], [92, 900, 0], [118, 900, 0], [152, 900, 0], [176, 900, 0], [70, 922, 0.2], [176, 925, -0.2], [40, 880, 1.2]]) sailboat(wx(v), wz(u), a + Math.PI / 2, pick(['#F4F1EA', '#2F5FAE', '#C8362F'])); return top; };

function buildLandmarks() {
  // Planetarium: grey hall with the blue dome
  { const s = siteM(135); cur = chunk(s.cx, s.cz); const id = box(s.cx, CURB, s.cz, (s.x1 - s.x0) * 0.5, 6, (s.z1 - s.z0) * 0.85, '#9A9AA3'); solid(s.cx - (s.x1 - s.x0) * 0.25, s.cz - (s.z1 - s.z0) * 0.42, s.cx + (s.x1 - s.x0) * 0.25, s.cz + (s.z1 - s.z0) * 0.42); addGeo(G.sph, M(s.cx, CURB + 6, s.cz, 24, 17, 24), '#5B63D0'); const f = Facade(s.cx - (s.x1 - s.x0) * 0.25, s.cz - 6, 'w'); f.quad(4.5, 0.2, 3, 3, 0.03, C.glass, { night: C.lit, emit: 1 }); atlasSign(f, 2, 3.6, 8, 1.0, 0.05, TOWN.names[135], 135); place(135, s.cx, s.cz, 15, s.x0 - 8, s.cz, -Math.PI / 2); }
  // Hackenbush Downs: the oval in front of its grandstand
  { const s = siteM(184); cur = chunk(s.cx, s.cz); ellipse(s.cx, CURB, s.cz, (s.x1 - s.x0) * 0.46, (s.z1 - s.z0) * 0.46, 0.06, '#B8835A'); ellipse(s.cx, CURB + 0.06, s.cz, (s.x1 - s.x0) * 0.3, (s.z1 - s.z0) * 0.34, 0.05, '#8FC47F'); const id = newId(); for (let i = 0; i < 28; i++) { const a = i / 28 * Math.PI * 2; box(s.cx + Math.cos(a) * (s.x1 - s.x0) * 0.385, CURB, s.cz + Math.sin(a) * (s.z1 - s.z0) * 0.4, 0.12, 1.0, 0.12, '#F4F1EA', { id }); } TOWN_KEEPOUT.push([s.x0, s.z0, s.x1, s.z1]); }
  // Carniapolis: a ring of rides round a centre pole
  { const s = siteM(179), r = Math.min(s.x1 - s.x0, s.z1 - s.z0) * 0.36; cur = chunk(s.cx, s.cz); const cols = ['#F08A2C', '#3F7FD0', '#F7E948', '#8A4BC0', '#C8362F', '#3FA65A', '#8FD0F0'];
    cols.forEach((c, i) => { const a = i / cols.length * Math.PI * 2, x = s.cx + Math.cos(a) * r, z = s.cz + Math.sin(a) * r, id = addGeo(G.box, M(x, CURB + 1.5, z, 3.2, 3, 9, 0, -a), c); addGeo(G.box, M(x, CURB + 3.2, z, 4, 0.4, 9.8, 0, -a), '#F4F1EA', { id }); solid(x - 3, z - 3, x + 3, z + 3); });
    cyl(s.cx, CURB, s.cz, 0.3, 14, '#D9D9D4', { seg: 6 }); addGeo(G.cyl(8, 0.05), M(s.cx, CURB + 12.5, s.cz, 9, 4, 9), '#C8362F'); place(179, s.cx, s.cz, 15, s.cx, s.z0 - 6, Math.PI); }
  // Mount Wang and the state park clearing
  { const s = siteM(195); cur = chunk(s.cx, s.cz); const id = addGeo(G.cyl(7, 0.3), M(s.cx, 16, s.cz, 46, 32, 42), '#A9A6A8'); addGeo(G.cyl(6, 0.1), M(s.cx + 3, 40, s.cz - 2, 22, 22, 20, 0, 0.5), '#BDBBB6', { id }); addGeo(G.cyl(6, 0.2), M(s.cx - 12, 9, s.cz + 9, 22, 18, 22, 0, 1), '#9A9799', { id }); solid(s.x0, s.z0, s.x1, s.z1); TOWN_KEEPOUT.push([s.x0 - 6, s.z0 - 6, s.x1 + 6, s.z1 + 6]); place(195, s.cx, s.cz, 52, s.x0 - 12, s.cz, -Math.PI / 2);
    const px = wx(122), pz = wz(1863); cur = chunk(px, pz); const f = Facade(px - 4, pz + 9, 's'), cid = f.body(8, 3.4, 6, '#8A5A34'); f.prism(-0.4, 3.4, 8.8, 2.4, -6.4, 0.4, '#4F6B4A'); f.quad(3.4, 0.02, 1.2, 2.3, 0.03, '#3E2A22'); atlasSign(f, 0.5, 2.5, 7, 0.75, 0.05, TOWN.names[194], 194); place(194, px, pz, 6, px, pz + 18, 0); }
  // City Park: bandstand by the lake
  { const x = wx(215) - 40, z = wz(597); cur = chunk(x, z); const id = cyl(x, CURB, z, 4, 0.5, '#F4F1EA', { seg: 8 }); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; cyl(x + Math.cos(a) * 3.6, CURB + 0.5, z + Math.sin(a) * 3.6, 0.14, 3.2, '#F4F1EA', { seg: 5, id }); } cyl(x, CURB + 3.7, z, 4.6, 2.2, '#3F7D6A', { seg: 8, top: 0.05 }); solid(x - 3.5, z - 3.5, x + 3.5, z + 3.5); place(189, wx(215), wz(597), 3, x - 8, z, -Math.PI / 2); }
  // Houseboat community: finger docks and boats
  { const s = siteM(193); cur = chunk(s.cx, s.cz); const id = newId(); for (let i = 0; i < 3; i++) { const z = s.z0 + (s.z1 - s.z0) * (0.18 + i * 0.32); box((s.x0 + s.x1) / 2 + 6, -0.3, z, s.x1 - s.x0 - 8, 0.45, 2.2, C.wood, { id }); for (let k = 0; k < 4; k++) for (const sd of [-1, 1]) { const x = s.x0 + 10 + k * (s.x1 - s.x0 - 22) / 3, hz = z + sd * 5.2, h = addGeo(G.box, M(x, -0.75, hz, 9, 1.1, 4.4), '#2B2B30'); addGeo(G.box, M(x, 0.9, hz, 6.5, 2.4, 3.6), pick(['#F4F1EA', '#8FC6CF', '#E8B9C8', '#F3E7A6', '#B7D98F']), { id: undefined }); addGeo(G.box, M(x, 2.2, hz, 7, 0.2, 4), '#55545C'); } }
    place(193, s.cx, s.cz, 5, s.x1 + 6, s.cz, Math.PI / 2); }
  // Wagstaff playground
  { const x = wx(405), z = wz(560); cur = chunk(x, z); box(x, CURB, z, 9, 0.03, 9, '#8A8C92'); cyl(x + 3.5, CURB, z, 0.08, 3.2, '#D9D9D4', { seg: 5 }); box(x + 3.2, CURB + 2.7, z, 0.1, 0.9, 1.3, '#F4F1EA'); }
  cur = WORLD;
}
function buildHorizon() { // land, hills and clouds beyond the edges of the map
  const zL = wz(13), zR = wz(1988), xT = wx(13), W = '#62A86C', id = newId();
  for (const [x0, z0, x1, z1] of [[-70.6, zL - 1500, 1900, zL], [-70.6, zR, 1900, zR + 1500], [xT, zL, 1900, zR]]) slab(x0, z0, x1, z1, -2.2, CURB, W, { id });
  for (const [z0, z1] of [[zL - 1500, zL], [zR, zR + 1500]]) slab(-130, z0, -70.6, z1, -2.2, -0.4, C.sand);
  const hill = geoOf('hill', () => new T.SphereGeometry(0.5, 22, 9, 0, Math.PI * 2, 0, Math.PI / 2));
  for (const [x, z, sx, sy, sz, c] of [[1500, -900, 1100, 260, 900, '#8FB58F'], [1700, 100, 1000, 340, 1000, '#86AD92'], [1500, 1100, 1100, 240, 900, '#8FB58F'], [700, -1900, 1300, 300, 700, '#86AD92'], [600, 2100, 1300, 260, 700, '#8CB394'], [2300, -500, 1200, 520, 1500, '#9DB6C4'], [2200, 1300, 1200, 460, 1200, '#9DB6C4']]) addGeo(hill, M(x, -6, z, sx, sy, sz), c);
  // the taller downtown on the skyline, as in the show's aerial shots
  for (let i = 0; i < 26; i++) { const x = rr(560, 760), z = rr(-560, -150), h = rr(26, 70), w = rr(16, 30); box(x, 0, z, w, h, rr(16, 30), pick(['#A9B3C2', '#B9B4C6', '#9FB0BF', '#C2BDB2'])); }
  for (let i = 0; i < 13; i++) { const a = i / 13 * Math.PI * 2 + rr(-0.2, 0.2), r = rr(1800, 2700), x = 200 + Math.cos(a) * r, z = 100 + Math.sin(a) * r, y = rr(380, 620), cid = newId(), n = 4 + Math.floor(rnd() * 3), s = rr(3, 5);
    for (let k = 0; k < n; k++) sph(x + (k - n / 2) * 26 * s + rr(-6, 6), y + rr(-4, 9) * s, z + rr(-12, 12), rr(42, 70) * s, rr(20, 34) * s, rr(34, 50) * s, '#FFFFFF', { id: cid, night: '#2A3A5E', ry: -a }); }
}
