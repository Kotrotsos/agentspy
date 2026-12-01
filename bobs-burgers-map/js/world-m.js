'use strict';
/* Wonder Wharf at walking height, from episode frames: the lane that ends at the Funhouse, with the Ring Toss in the tall
   plank building on one side and the "Wonder Wharf Welcomes You!" mural, its benches and the Dizzy Dog costume on the other;
   the fortune teller's blue-shingled shop with the crystal ball and the giant clam outside (taken here to be the wiki's
   Clamstradamus); the Prizes arcade beside the coaster's hedge and board fence; the two food rows with their painted boards
   (Popcorn, Sausage, Funnel Cakes, Frankfurts by the wheel; Ice Cream, Hot Pizza, Shish Kabob, Hot Nachos and Smoothies at
   the fenced terrace); the Novelties and Souvenirs kiosk; and the Scramble Pan's fried-egg cars inside their navy pan.
   The frames fix how each thing looks and what stands next to what. Where they stand on the deck is still an arrangement. */
function plankLines(f, u0, u1, v0, v1, step, col, id, d) { for (let u = u0 + step; u < u1 - 0.05; u += step) f.quad(u, v0, 0.035, v1 - v0, (d || 0) + 0.012, col, { id }); }
function shingles(f, u0, u1, v0, v1, col, id) { let k = 0; for (let v = v0 + 0.36; v < v1; v += 0.36, k++) { f.quad(u0, v, u1 - u0, 0.03, 0.012, col, { id }); for (let u = u0 + (k % 2 ? 0.32 : 0.64); u < u1 - 0.05; u += 0.64) f.quad(u, v - 0.36, 0.025, 0.36, 0.012, col, { id }); } }
function signBoard(f, u, v, w, h, d, o) { // painted board: a title, with optional small lines above and below it
  const id = f.box(u, v, w, h, d - 0.1, d, o.bg), def = mkTex(w, h, (c, W, H) => {
    c.fillStyle = o.bg; c.fillRect(0, 0, W, H); if (o.edge) { c.strokeStyle = o.edge; c.lineWidth = H * 0.06; c.strokeRect(H * 0.05, H * 0.05, W - H * 0.1, H - H * 0.1); }
    const ty = o.sup && o.sub ? 0.51 : o.sup ? 0.6 : o.sub ? 0.43 : 0.54, ts = o.sup && o.sub ? 0.42 : o.sup || o.sub ? 0.5 : 0.62;
    if (o.sup) txt(c, o.sup, W / 2, H * 0.17, { size: H * 0.15, fill: o.small || o.fg, fam: F.ui, weight: 700, maxW: W * 0.8 });
    txt(c, o.title, W / 2, H * ty, { size: H * ts, fill: o.fg, stroke: o.stroke, fam: o.fam || F.caps, maxW: W * 0.88 });
    if (o.sub) txt(c, o.sub, W / 2, H * 0.85, { size: H * 0.16, fill: o.small || o.fg, fam: F.ui, weight: 700, maxW: W * 0.8 });
  });
  f.sign(u, v, w, h, d + 0.012, def, { id, glow: 0.6 }); return id;
}
function foodStall(x, z, dir, W, D, o) { // counter stall under a plain canvas awning, with a tall painted board lit by two gooseneck lamps
  cur = chunk(x, z); const f = FC(x, z, dir, W), H = o.h || 2.8, BH = 1.5;
  f.body(W, H, D, o.body || '#E9DFC2'); f.box(0.3, 1.0, W - 0.6, H - 1.35, 0, 0.02, '#4A3A30', { night: '#F8D98A', emit: 1 });
  f.box(0.15, 0, W - 0.3, 0.9, 0, 0.06, o.front || '#D3C7A2'); f.box(-0.05, 0.9, W + 0.1, 0.1, 0, 0.42, o.counter || '#C9D0D6');
  for (let i = 0; i < 3; i++) f.box(0.7 + i * (W - 2.4) / 2, 1.72, 1.0, 0.62, 0.02, 0.035, i === 1 ? '#3A3F46' : '#F4F1EA');           // menu boards on the back wall
  const a = f.slabVD(-0.15, W + 0.3, H + 0.05, 0, H - 0.5, 1.5, 0.07, o.awn); f.box(-0.15, H - 0.74, W + 0.3, 0.26, 1.45, 1.52, o.awn, { id: a });
  signBoard(f, 0, H + 0.12, W, BH, 0, o); f.box(0, H, W, 0.06, -D, 0, '#8A8C92');
  for (const u of [W * 0.25, W * 0.75]) { const id = fpipe(f, [[u, H + 0.12 + BH, -0.05], [u, H + BH + 0.5, -0.05], [u, H + BH + 0.56, 0.3], [u, H + BH + 0.44, 0.44]], 0.022, '#2B2B30', { seg: 5 }); f.cyl(u, H + BH + 0.3, 0.46, 0.1, 0.13, '#2B2B30', { seg: 6, top: 0.5, id }); }
  if (o.inside) o.inside(f, W, H, D);
  const p = f.pt(W / 2, 0, o.fd || 4), c = f.pt(W / 2, 0, -D / 2); spot(o.name, c[0], c[2], H + BH + 1, p[0], p[2]); return f;
}
function parkBench(x, z, dir) { // slatted bench with a back and black cast-iron ends; dir is the way the sitter faces
  const f = FC(x, z, dir, 1.9), id = newId(), WD = '#9A6A3E', IR = '#2B2B30';
  for (let i = 0; i < 3; i++) f.box(0.06, 0.42, 1.78, 0.035, -0.15 - i * 0.14, -0.03 - i * 0.14, WD, { id });
  for (let i = 0; i < 3; i++) f.box(0.06, 0.56 + i * 0.13, 1.78, 0.1, -0.5, -0.46, WD, { id });
  for (const u of [0, 1.84]) { const e = f.box(u, 0, 0.06, 0.44, -0.46, -0.02, IR); f.box(u, 0.44, 0.06, 0.52, -0.52, -0.45, IR, { id: e }); f.box(u, 0.62, 0.06, 0.05, -0.46, -0.04, IR, { id: e }); f.box(u, 0.44, 0.06, 0.2, -0.09, -0.03, IR, { id: e }); }
  const a = f.pt(0, 0, -0.52), b = f.pt(1.9, 0, 0); solid(a[0], a[2], b[0], b[2], DK, DK + 1.0);
}
function railRun(xa, za, xb, zb, col, gaps) { // posts and two rails; `gaps` are [from, to] distances along the run left open
  const L = Math.hypot(xb - xa, zb - za), n = Math.round(L / 1.6), id = newId(), at = t => [xa + (xb - xa) * t, za + (zb - za) * t], open = s => (gaps || []).some(g => s > g[0] && s < g[1]);
  cur = chunk((xa + xb) / 2, (za + zb) / 2);
  for (let i = 0; i <= n; i++) { const p = at(i / n); if (!open(L * i / n)) box(p[0], DK, p[1], 0.09, 1.05, 0.09, col, { id }); if (i < n && !open(L * (i + 0.5) / n)) { const q = at((i + 1) / n); for (const h of [0.55, 1.0]) beam([p[0], DK + h, p[1]], [q[0], DK + h, q[1]], 0.06, col, { id }); solid(p[0] - 0.06, p[1] - 0.06, q[0] + 0.06, q[1] + 0.06, DK, DK + 1.1); } }
}
function drawWelcome(c, w, h) { // the retro poster: sunburst over the sea, the wheel at the left edge, block letters and a script line
  c.fillStyle = '#9CC4C0'; c.fillRect(0, 0, w, h); const sx = w * 0.7, sy = h * 0.6;
  c.fillStyle = '#C9DDC8'; for (let i = 0; i < 14; i++) { const a0 = Math.PI + i * Math.PI / 14, a1 = a0 + Math.PI / 28; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + Math.cos(a0) * w, sy + Math.sin(a0) * w); c.lineTo(sx + Math.cos(a1) * w, sy + Math.sin(a1) * w); c.closePath(); c.fill(); }
  c.fillStyle = '#EEF1E6'; for (const [x, y, r] of [[0.56, 0.13, 0.09], [0.63, 0.11, 0.07], [0.94, 0.28, 0.08], [0.87, 0.31, 0.06]]) { c.beginPath(); c.ellipse(w * x, h * y, h * r * 1.7, h * r, 0, 0, 7); c.fill(); }
  c.fillStyle = '#F4EBC8'; c.beginPath(); c.arc(sx, sy, h * 0.2, 0, 7); c.fill();
  c.fillStyle = '#3F6F9A'; c.fillRect(0, h * 0.64, w, h * 0.36); c.fillStyle = '#2F5F8A'; c.fillRect(0, h * 0.82, w, h * 0.18);
  const wx0 = w * 0.07, wy0 = h * 0.5, R = h * 0.5; c.strokeStyle = '#C9A46A'; c.lineWidth = h * 0.04; c.beginPath(); c.arc(wx0, wy0, R, 0, 7); c.stroke(); c.lineWidth = h * 0.02; c.beginPath(); c.arc(wx0, wy0, R * 0.8, 0, 7); c.stroke();
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; c.beginPath(); c.moveTo(wx0, wy0); c.lineTo(wx0 + Math.cos(a) * R, wy0 + Math.sin(a) * R); c.stroke(); } c.fillStyle = '#C9A46A'; c.beginPath(); c.arc(wx0, wy0, h * 0.06, 0, 7); c.fill();
  for (const [s, x, y] of [['WONDER', 0.38, 0.2], ['WHARF', 0.43, 0.45]]) { txt(c, s, w * x + h * 0.025, h * y + h * 0.03, { size: h * 0.26, fill: '#5B1A1A', maxW: w * 0.34 }); txt(c, s, w * x, h * y, { size: h * 0.26, fill: '#C8362F', maxW: w * 0.34 }); }
  txt(c, 'Welcomes You!', w * 0.5, h * 0.78, { size: h * 0.2, fill: '#E3B84A', fam: F.script, maxW: w * 0.46 });
}

function buildWharfLanes() {
  const WX = WHEEL.x, WZ = WHEEL.z, plush = (f, u, v, d, c) => { f.geo(G.sphLo, u, v, d, 0.3, 0.32, 0.2, c); f.geo(G.sphLo, u, v + 0.22, d + 0.02, 0.2, 0.2, 0.16, c); };

  // ================= the Funhouse, closing the lane =================
  { const x = -84, zc = 9.5, W = 9, D = 9, H = 4.4, PU = '#8C6BB5', PUd = '#5E4390', PK = '#E87AA8', DKc = '#241A33', RD = '#B5283C'; cur = chunk(x + D / 2, zc);
    const f = FC(x, zc, 'w', W), id = f.body(W, H, D, PU); f.box(0.4, H, 4.8, 1.5, -3.5, 0, PU, { id }); f.box(-0.15, H, W + 0.3, 0.12, -D - 0.15, 0.1, '#6F5490');
    for (const [u, v, w] of [[-0.1, 0, W + 0.2], [-0.1, H - 0.3, W + 0.2], [0.3, H + 1.25, 5.0]]) f.box(u, v, w, 0.28, 0, 0.14, PK); for (const u of [-0.12, W - 0.2]) f.box(u, 0, 0.32, H, 0, 0.16, PK);
    const sid = f.disc(2.9, H + 1.5, -0.3, 2.5, 0.3, RD, { half: 'top', sy: 0.5 });
    f.sign(1.3, H + 1.56, 3.2, 0.74, 0.012, mkTex(3.2, 0.74, (c, w, h) => { c.fillStyle = RD; c.fillRect(0, 0, w, h); txt(c, 'FUNHOUSE', w / 2, h * 0.56, { size: h * 0.8, fill: '#F7D774', stroke: '#5B1420', maxW: w * 0.95 }); }), { id: sid, glow: 0.7 });
    // the horned face over the door
    const hid = f.disc(2.9, 3.3, 0.14, 0.9, 0.1, PUd); for (const s of [-1, 1]) { f.prism(2.9 + s * 0.6 - 0.22, 3.92, 0.44, 0.7, 0.14, 0.24, PUd, { id: hid }); f.disc(2.9 + s * 0.36, 3.42, 0.24, 0.26, 0.03, '#F4F1EA'); f.disc(2.9 + s * 0.36, 3.38, 0.27, 0.1, 0.02, '#1E1826'); }
    f.box(2.79, 2.78, 0.22, 0.34, 0.24, 0.32, '#F2B33A'); f.box(2.0, 0.28, 1.8, 1.95, 0.14, 0.17, DKc); f.box(1.86, 0.28, 2.08, 2.1, 0, 0.14, PK);
    // the barrel entrance and the window over it
    f.disc(6.2, 1.6, 0.02, 1.3, 0.14, PK); f.disc(6.2, 1.6, 0.16, 1.05, 0.02, DKc); for (let i = 0; i < 2; i++) f.disc(6.2, 1.6, 0.18 + i * 0.01, 0.78 - i * 0.36, 0.01, i ? DKc : '#3F2D5E');
    f.box(5.6, 3.1, 1.3, 0.8, 0, 0.06, PK); f.box(5.72, 3.2, 1.06, 0.6, 0.06, 0.07, DKc, { night: '#F8D98A', emit: 1 });
    spot('Funhouse', x + D / 2, zc, H + 3.4, x - 7, zc); }

  // ================= the tall plank building: Ring Toss on its seaward end, two stalls on its north wall =================
  { const x0 = -110, x1 = -97, z0 = 2.5, z1 = 7, H = 7.6, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, L = x1 - x0, Wd = z1 - z0, PL = '#7A5A45', PLd = '#5E4434', YG = '#C9C06A'; cur = chunk(cx, cz);
    const id = box(cx, DK, cz, L, H, Wd, PL); solid(x0, z0, x1, z1); box(cx, DK + H, cz, L + 0.3, 0.14, Wd + 0.3, '#4A3A30');
    const fs = Facade(x0, z1, 's', DK), fn = Facade(x1, z0, 'n', DK), fw = Facade(x0, z0, 'w', DK), fe = Facade(x1, z1, 'e', DK);
    plankLines(fs, 0, L, 0, H, 0.5, PLd, id); plankLines(fn, 0, L, 3.0, H, 0.5, PLd, id); plankLines(fe, 0, Wd, 0, H, 0.5, PLd, id); plankLines(fw, 0, Wd, 3.3, H, 0.5, PLd, id);
    // lane side: a timber rail at head height, posts, the dark door with its lamp
    { const b = fs.box(0, 3.0, L, 0.16, 0, 0.07, PLd); for (const u of [0.05, 4.4, 8.7, L - 0.21]) fs.box(u, 0, 0.16, 3.0, 0, 0.07, PLd, { id: b }); fs.box(L - 3.9, 0, 1.0, 2.2, 0, 0.04, '#33333A'); fs.lamp(L - 3.4, 2.72, 0.3, '#2B2B30'); }
    // the Ring Toss
    const sid = fw.box(0.12, 0, Wd - 0.24, 1.02, 0, 0.14, YG); plankLines(fw, 0.12, Wd - 0.12, 0, 1.0, 0.3, '#A8A055', sid, 0.14);
    fw.sign(0.75, 0.22, 3.0, 0.6, 0.152, mkTex(3.0, 0.6, (c, w, h) => { plate(c, w, h, '#F1EBD2', '#2E7D4F', h * 0.1); txt(c, 'RING TOSS', w / 2, h * 0.56, { size: h * 0.66, fill: '#2E7D4F', fam: F.serif, weight: 700, maxW: w * 0.86 }); }), { id: sid, glow: 0.5 });
    fw.box(0.2, 1.02, Wd - 0.4, 1.95, 0, 0.02, '#2F3F6A', { night: '#F8D98A', emit: 1 }); for (const u of [0.05, Wd - 0.21]) fw.box(u, 0, 0.16, 3.1, 0, 0.18, YG, { id: sid }); fw.box(0.05, 2.97, Wd - 0.1, 0.16, 0, 0.18, YG, { id: sid }); fw.box(0, 1.0, Wd, 0.07, 0, 0.3, '#B8AF5A');
    { const PZ = ['#6FA8DC', '#E889B0', '#E8A04A', '#6FB05A', '#B48AD8']; for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) plush(fw, 0.55 + i * 0.42, 2.38 - r * 0.5, 0.1, PZ[(i + r * 2) % 5]); for (let i = 0; i < 10; i++) fw.cyl(0.9 + i * 0.3, 1.07, 0.12 + (i % 2) * 0.1, 0.045, 0.3, '#3FA65A', { seg: 6, top: 0.45 }); }
    { const aw = fw.slabVD(-0.1, Wd + 0.2, 3.3, 0, 2.62, 1.9, 0.06, '#3F6FD0'); for (let u = 0.5; u < Wd; u += 0.62) fw.slabVD(u, 0.05, 3.312, 0, 2.632, 1.9, 0.07, '#2F58B0', { id: aw }); for (const u of [0.1, Wd - 0.1]) beam(fw.pt(u, 1.95, 0.1), fw.pt(u, 2.64, 1.8), 0.05, '#4A3A30'); }
    spot('Ring Toss', x0 + 1, cz, 4.4, x0 - 5, cz);
    // Fries, shutter down, under its green and yellow awning
    { const W = 4.2, H2 = 2.9, f = FC(-100.6, z0 - 2.2, 'n', W); cur = chunk(-100.6, z0 - 1); f.body(W, H2, 2.2, '#6FA85F'); f.box(0.3, 1.0, W - 0.6, 1.5, 0, 0.03, '#D5D8DA'); for (let v = 1.12; v < 2.45; v += 0.13) f.quad(0.3, v, W - 0.6, 0.02, 0.043, '#A9AEB3');
      f.box(-0.05, 0.9, W + 0.1, 0.1, 0, 0.3, '#3F5FA8'); awning(f, -0.1, W + 0.2, H2 + 0.05, H2 - 0.5, 1.2, '#6FB05A', ['#6FB05A', '#C9D36A']); signBoard(f, 0.2, H2 + 0.1, W - 0.4, 0.75, 0, { bg: '#4E9A55', edge: '#E8C84A', fg: '#F6E3C8', title: 'FRIES' }); }
    // the plush-prize game beside it, purple and yellow
    { const W = 4.6, H2 = 2.9, PUc = '#6B4FA0', YL = '#E8C84A', f = FC(-105.6, z0 - 2.2, 'n', W), b = f.body(W, H2, 2.2, PUc); for (let u = 0.5; u < W; u += 1.0) f.box(u, 0, 0.5, 0.9, 0, 0.012, YL, { id: b });
      f.box(0.3, 1.0, W - 0.6, 1.55, 0, 0.02, '#3A2F5A', { night: '#F8D98A', emit: 1 }); f.box(-0.05, 0.9, W + 0.1, 0.1, 0, 0.3, PUc); const PZ = ['#5FC0B0', '#E889B0', '#E8A04A', '#8AD0E8', '#6FB05A']; for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) plush(f, 0.62 + i * 0.48, 2.0 - r * 0.52, 0.1, PZ[(i + r) % 5]);
      awning(f, -0.1, W + 0.2, H2 + 0.05, H2 - 0.5, 1.2, PUc, [PUc, YL]); }
    // a tarpaulined cart with brass wheels parked at the building's far end
    { const x = -95.2, z = 4.7; cur = chunk(x, z); const t = box(x, DK + 0.5, z, 1.3, 0.7, 2.4, '#3F5A45'); addGeo(G.sph, M(x, DK + 1.2, z, 1.3, 0.75, 2.4), '#3F5A45', { id: t }); for (const sx of [-0.72, 0.72]) for (const sz of [-0.75, 0.75]) addGeo(G.cyl(10), M(x + sx, DK + 0.42, z + sz, 0.84, 0.08, 0.84, 0, 0, Math.PI / 2), '#C9A23A'); solid(x - 0.75, z - 1.25, x + 0.75, z + 1.25); } }

  // ================= the fortune teller's: blue shingles, the crystal ball and the giant clam on their plinth =================
  { const x0 = -113, x1 = -105, z0 = -12.5, z1 = -6, H = 6.4, cx = -109, cz = -9.25, SH = '#5F7396', SHd = '#4C5F82', TR = '#D9D2C0', GD = '#C9A23A'; cur = chunk(cx, cz);
    const id = box(cx, DK, cz, 8, H, 6.5, SH); solid(x0, z0, x1, z1); box(cx, DK + H - 0.3, cz, 8.2, 0.3, 6.7, TR); box(cx, DK + H, cz, 8.4, 0.2, 6.9, '#7E868E');
    const fs = Facade(x0, z1, 's', DK), fe = Facade(x1, z1, 'e', DK), fw = Facade(x0, z0, 'w', DK), fn = Facade(x1, z0, 'n', DK);
    shingles(fs, 0, 8, 0, H - 0.3, SHd, id); shingles(fe, 0, 6.5, 0, H - 0.3, SHd, id); shingles(fw, 0, 6.5, 0, H - 0.3, SHd, id); shingles(fn, 0, 8, 0, H - 0.3, SHd, id);
    // door with its little window and ring handle, and the brass lantern beside it
    { const d = fs.box(6.0, 0, 1.2, 2.36, 0, 0.05, TR); fs.box(6.1, 0, 1.0, 2.26, 0.05, 0.08, '#7A4A2E', { id: d }); fs.box(6.2, 1.5, 0.38, 0.5, 0.08, 0.09, '#27303C', { night: '#F8D98A', emit: 1 }); fs.box(6.38, 1.5, 0.02, 0.5, 0.09, 0.095, '#7A4A2E'); fs.box(6.2, 1.74, 0.38, 0.02, 0.09, 0.095, '#7A4A2E'); fs.disc(6.95, 1.05, 0.08, 0.07, 0.02, '#2B2B30');
      const l = fs.box(7.47, 2.14, 0.1, 0.06, 0, 0.22, GD); fs.box(7.4, 1.72, 0.24, 0.4, 0.1, 0.34, GD, { id: l }); fs.box(7.43, 1.78, 0.18, 0.28, 0.34, 0.35, '#F4E9B0', { night: '#FFF0B0', emit: 1 }); fs.prism(7.36, 2.12, 0.32, 0.16, 0.06, 0.38, GD, { id: l }); }
    // the recess and the plinth
    { const n = fs.box(3.85, 0, 1.9, 3.0, 0, 0.04, TR); fs.box(3.95, 0, 1.7, 2.9, 0.04, 0.05, '#6F86A8', { id: n });
      const px = x0 + 4.8, pz = z1 + 0.62, b = box(px, DK, pz, 1.4, 0.12, 1.05, TR); const pb = box(px, DK + 0.12, pz, 1.2, 1.0, 0.88, SH); shingles(Facade(px - 0.6, pz + 0.44, 's', DK + 0.12), 0, 1.2, 0, 1.0, SHd, pb); box(px, DK + 1.12, pz, 1.4, 0.1, 1.05, TR, { id: b }); solid(px - 0.7, z1, px + 0.7, pz + 0.53);
      const y = DK + 1.22, bx = px - 0.42, cxm = px + 0.2; cyl(bx, y, pz, 0.1, 0.08, GD, { seg: 8, top: 0.7 }); addGeo(G.sph, M(bx, y + 0.25, pz, 0.36, 0.36, 0.36), '#8A4BC0', { night: '#C89AF0', emit: 0.8 });
      const sh = addGeo(G.sph, M(cxm, y + 0.4, pz, 0.84, 0.8, 0.5), '#EBDCC0'); for (let i = -3; i <= 3; i++) { const a = i * 0.36; beam([cxm, y + 0.05, pz + 0.2], [cxm + Math.sin(a) * 0.4, y + 0.4 + Math.cos(a) * 0.38, pz + 0.19 + 0.06 * Math.cos(a * 1.4)], 0.025, '#CDB98F', { id: sh }); }
      const sk = addGeo(G.sphLo, M(cxm, y + 0.9, pz, 0.22, 0.2, 0.22), '#F1ECD8'); box(cxm, y + 0.76, pz + 0.02, 0.13, 0.07, 0.12, '#F1ECD8', { id: sk }); for (const s of [-1, 1]) box(cxm + s * 0.045, y + 0.88, pz + 0.1, 0.045, 0.05, 0.02, '#2B2B30'); }
    // a window under a striped canopy further along, and the upstairs windows
    fs.win(1.2, 1.1, 1.6, 1.5, { fr: TR, lit: true }); awning(fs, 0.95, 2.1, 3.25, 2.75, 0.9, '#8A6A43', ['#8A6A43', '#E9DCC0']); for (const u of [1.45, 5.6]) fs.win(u, 4.0, 1.1, 1.4, { fr: TR, my: 1, lit: 0.5 }); fe.win(2.7, 4.0, 1.1, 1.4, { fr: TR, my: 1, lit: 0.5 });
    spot('Clamstradamus', x0 + 4.8, z1 + 0.6, 3.0, x0 + 4.8, z1 + 4.4); }

  // ================= the maroon building with the welcome mural, its benches and barrels, and the Dizzy Dog costume =================
  { const x0 = -118, x1 = -106, z0 = 13, z1 = 16.5, H = 5.2, MR = '#8E4A4A', cx = -112, cz = 14.75; cur = chunk(cx, cz); const id = box(cx, DK, cz, 12, H, 3.5, MR); solid(x0, z0, x1, z1); box(cx, DK + H, cz, 12.3, 0.14, 3.8, '#5B3A3A');
    const f = Facade(x1, z0, 'n', DK), fw = Facade(x0, z0, 'w', DK);
    for (const [u, v, w, h] of [[0.5, 3.9, 0.5, 0.3], [11.2, 2.2, 0.4, 0.6], [10.5, 0.6, 0.6, 0.25], [1.6, 0.9, 0.3, 0.5]]) f.quad(u, v, w, h, 0.012, '#7C3F40', { id }); for (const [u, v, w, h] of [[0.6, 3.2, 0.4, 0.7], [2.3, 1.6, 0.5, 0.3], [1.2, 0.5, 0.3, 0.5]]) fw.quad(u, v, w, h, 0.012, '#7C3F40', { id });
    const mid = f.box(3.3, 1.55, 6.0, 2.3, 0, 0.07, '#3F5A4A'); f.sign(3.45, 1.7, 5.7, 2.0, 0.082, mkTex(5.7, 2.0, drawWelcome), { id: mid, glow: 0.35 });
    const vAt = d => 4.75 - 0.25 * d, cid = f.slabVD(2.2, 9.6, vAt(0), 0, vAt(2), 2.0, 0.1, '#B58A4A'); for (let d = 0.3; d < 1.95; d += 0.33) f.slabVD(2.2, 9.6, vAt(d) + 0.012, d, vAt(d + 0.04) + 0.012, d + 0.04, 0.1, '#8E6A35', { id: cid });
    for (const u of [2.5, 7.0, 11.5]) { const b = f.box(u - 0.07, 3.42, 0.14, 0.26, 0, 0.04, '#8E959B'); beam(f.pt(u, 3.55, 0.03), f.pt(u, 4.2, 1.95), 0.07, '#8E959B', { id: b }); beam(f.pt(u, 4.62, 0.03), f.pt(u, 4.2, 1.95), 0.07, '#8E959B', { id: b }); }
    parkBench(x1 - 4.75, z0 - 0.56, 'n'); parkBench(x1 - 7.95, z0 - 0.56, 'n');
    for (const [bx, bz] of [[x1 - 0.55, z0 - 0.5], [x1 - 1.3, z0 - 0.45]]) { cur = chunk(bx, bz); const b = cyl(bx, DK, bz, 0.34, 0.92, '#4A3A30', { seg: 10 }); for (const h of [0.15, 0.7]) cyl(bx, DK + h, bz, 0.36, 0.06, '#2B2B30', { seg: 10, id: b }); solid(bx - 0.34, bz - 0.34, bx + 0.34, bz + 0.34); }
    cur = chunk(x0 + 1, z0 - 1); dizzyDog(x0 + 1.3, z0 - 0.95, 0, -1, 0.74, false, true);
    spot('Welcome mural', cx, cz, H + 0.4, cx, z0 - 4.5); }

  // ================= the coaster's board fence and hedge, and the Prizes arcade facing it =================
  { const FN = '#5E4434', hedge = (xa, za, xb, zb) => { const L = Math.hypot(xb - xa, zb - za), n = Math.round(L / 1.0), id = newId(); cur = chunk((xa + xb) / 2, (za + zb) / 2); for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; addGeo(G.sphLo, M(xa + (xb - xa) * t, DK + 0.5, za + (zb - za) * t, 1.25, 1.15 + (i % 3) * 0.12, 0.95), i % 2 ? C.leaf : C.leafD, { id }); } };
    cur = chunk(-99, 14); const a = box(-99.5, DK, 14.25, 13.0, 1.75, 0.08, FN); for (let x = -105.5; x < -93.1; x += 0.55) box(x, DK, 14.2, 0.03, 1.75, 0.012, '#4A3528', { id: a }); hedge(-105.6, 13.6, -93.2, 13.6); solid(-106, 13.1, -93, 14.3); solid(-92.3, 10.7, -90.5, 15);   // the fence stops short of the coaster's boarding ramp, which comes down into the lane here
    cur = chunk(-91, 36); const b = box(-90.65, DK, 37, 0.08, 1.75, 22, FN); for (let z = 26.3; z < 48; z += 0.55) box(-90.6, DK, z, 0.012, 1.75, 0.03, '#4A3528', { id: b }); hedge(-90.0, 26, -90.0, 48); solid(-90.7, 26, -89.5, 48);
    const x = -84, zc = 20, W = 8, D = 6.5, H = 3.3, GN = '#8FCB86', GNd = '#5FA85F', PUc = '#8A5FB0'; cur = chunk(x + D / 2, zc);
    const f = FC(x, zc, 'w', W), bf = FC(x + 1.8, zc, 'w', W); bf.body(W, H, D - 1.8, GN); bf.box(0.3, 0, W - 0.6, 2.5, 0, 0.02, '#3A2F4A', { night: '#C8B8F0', emit: 1 });
    f.box(-0.2, H, W + 0.4, 0.35, -D - 0.1, 0.25, GNd); for (const u of [0.05, W / 2 - 0.15, W - 0.35]) f.box(u, 0, 0.3, H, 0.02, 0.32, PUc); f.box(0, 0, W, 0.03, -1.8, 0.3, '#6A5A7A');
    const sid = f.box(0.6, H + 0.35, W - 1.2, 1.25, -0.2, 0.1, GNd);
    f.sign(0.85, H + 0.47, W - 1.7, 1.0, 0.112, mkTex(W - 1.7, 1.0, (c, w, h) => { c.fillStyle = '#5FA85F'; c.fillRect(0, 0, w, h); c.fillStyle = '#D8E08A'; c.beginPath(); c.ellipse(w / 2, h / 2, w * 0.46, h * 0.42, 0, 0, 7); c.fill(); txt(c, 'PRIZES', w / 2, h * 0.55, { size: h * 0.62, fill: '#8A4BC0', stroke: '#4A2A7A', maxW: w * 0.72 }); }), { id: sid, glow: 0.7 });
    for (let i = 0; i < 5; i++) { const u = 0.75 + i * 1.42, c = bf.box(u, 0, 0.8, 1.75, 0.03, 0.75, i % 2 ? '#7A5FA8' : '#6A4F98'), sc = ['#3F7FD0', '#E8C84A', '#3FA6A0', '#E8773A', '#3F7FD0'][i]; bf.box(u + 0.08, 1.0, 0.64, 0.5, 0.75, 0.76, sc, { night: sc, emit: 1 }); bf.box(u, 1.75, 0.8, 0.28, 0.1, 0.8, '#E8C84A', { id: c }); bf.box(u + 0.05, 0.75, 0.7, 0.1, 0.75, 0.95, '#2B2B30', { id: c }); }
    solid(x + 1.0, zc - W / 2, x + D, zc + W / 2); for (const u of [0.05, W / 2 - 0.15, W - 0.35]) { const p = f.pt(u + 0.15, 0, 0.17); solid(p[0] - 0.18, p[2] - 0.18, p[0] + 0.18, p[2] + 0.18); }
    spot('Prizes arcade', x + D / 2, zc, H + 2.2, x - 4.5, zc); }

  // ================= the food row by the wheel, and the Novelties and Souvenirs kiosk at its end =================
  [['Popcorn', -70.3, { title: 'POPCORN', sup: 'BUTTER CRISPY', sub: 'BEVERAGES', bg: '#D8574F', fg: '#F7D94A', awn: '#3F6FA8' }],
   ['Sausage', -63.4, { title: 'SAUSAGE', sub: 'HOT DOGS', bg: '#D9B95A', fg: '#7A3F22', awn: '#A9743E' }],
   ['Funnel Cakes', -56.5, { title: 'Funnel Cakes', fam: F.script, bg: '#5FB59A', fg: '#F9B8D4', stroke: '#8A2F5A', awn: '#3AA6A0' }],
   ['Frankfurts', -49.6, { title: 'FRANKFURTS', sup: 'ALL BEEF', sub: 'FRENCH FRIES', bg: '#E7708A', fg: '#F7D94A', awn: '#3F8FB0' }]].forEach(([name, z, o]) => foodStall(-122, z, 'w', 6.8, 5, Object.assign({ name }, o)));
  { const x = -119.5, z = -39.5, S = 5, H = 2.7, PKc = '#D85FA0', GNc = '#4E9A55'; cur = chunk(x, z); box(x, DK, z, S, H, S, PKc); solid(x - S / 2, z - S / 2, x + S / 2, z + S / 2);
    const r = box(x, DK + H, z, S + 1.0, 0.7, S + 1.0, GNc); addGeo(G.cyl(4, 0.12), M(x, DK + H + 0.7 + 0.8, z, (S + 1.0) * 1.414, 1.6, (S + 1.0) * 1.414, 0, Math.PI / 4), '#5FB06A'); cyl(x, DK + H + 2.3, z, 0.1, 0.6, '#F2C744', { seg: 6 }); addGeo(G.sphLo, M(x, DK + H + 3.0, z, 0.36, 0.36, 0.36), '#F2C744');
    const defs = ['NOVELTIES', 'SOUVENIRS'].map(t => mkTex(S + 0.4, 0.54, (c, w, h) => { c.fillStyle = GNc; c.fillRect(0, 0, w, h); txt(c, t, w / 2, h * 0.56, { size: h * 0.8, fill: '#8A4BC0', stroke: '#F7D94A', lw: h * 0.07, maxW: w * 0.9 }); }));
    [['w', -1, 0, 0], ['s', 0, 1, 1], ['e', 1, 0, 0], ['n', 0, -1, 1]].forEach(([dir, ax, az, k]) => { FC(x + ax * (S / 2 + 0.5), z + az * (S / 2 + 0.5), dir, S + 1.0).sign(0.3, H + 0.08, S + 0.4, 0.54, 0.012, defs[k], { id: r, glow: 0.6 });
      const g = FC(x + ax * S / 2, z + az * S / 2, dir, S); g.box(0.4, 0.95, S - 0.8, H - 1.2, 0, 0.02, '#4A2A45', { night: '#F8D98A', emit: 1 }); g.box(0.3, 0.85, S - 0.6, 0.1, 0, 0.3, GNc); for (const u of [0, S - 0.3]) g.box(u, 0, 0.3, H, 0, 0.06, GNc);
      for (let i = 0; i < 4; i++) { const c = ['#5B8AD8', '#8A5FC0', '#F4F1EA', '#E8C84A'][(i + k) % 4], t = g.box(0.75 + i * 0.95, 1.5, 0.6, 0.66, 0.03, 0.06, c); g.box(0.6 + i * 0.95, 1.96, 0.9, 0.2, 0.03, 0.06, c, { id: t }); } });
    spot('Novelties and Souvenirs', x, z, H + 3.4, x - 6.5, z); }

  // ================= the food court: boards as in the frames, and the fenced terrace of umbrella tables in front =================
  [['Coffees & Smoothies', { title: 'SMOOTHIES', sup: 'COFFEES', bg: '#4A3470', fg: '#F1E6C8', awn: '#C9B68A', h: 3.3 }], ['Hot Nachos', { title: 'HOT NACHOS', bg: '#D4576A', fg: '#F7D94A', awn: '#C9B68A' }], ['Shish Kabob', { title: 'SHISH KABOB', bg: '#6B4FA0', fg: '#F7D94A', awn: '#C9B68A' }],
   ['Hot Pizza', { title: 'HOT PIZZA', bg: '#C8463C', fg: '#F7D94A', awn: '#C9B68A' }], ['Ice Cream', { title: 'ICE CREAM', sub: 'YOGURT CUPS', bg: '#4E7FC2', fg: '#F7D94A', awn: '#E8C84A' }], ['Cotton Candy', { title: 'COTTON CANDY', bg: '#E8A04A', fg: '#7A3F22', awn: '#F2A0C0' }], ['Snacks', { title: 'SNACKS', bg: '#3F8F8A', fg: '#F4F1EA', awn: '#C9B68A' }]]
    .forEach(([name, o], i) => foodStall(-152, 4 + i * 9, 'e', 8, 5, Object.assign({ name }, o)));
  { const RC = '#6F86A6', xw = -148.4, xe = -138.4, za = -1, zb = 63, UM = [['#C9B68A', '#BDA97C'], ['#5FA05A', '#4E8F4A'], ['#E8C84A', '#D9B93A'], ['#D8342C', '#F4F1EA'], null];
    railRun(xw, za, xw, zb, RC, [[4, 7], [22, 25], [40, 43], [58, 61]]); railRun(xe, za, xe, zb, RC, [[8, 11], [30, 33], [52, 55]]); railRun(xw, za, xe, za, RC, [[4, 6.5]]); railRun(xw, zb, xe, zb, RC, [[4, 6.5]]);
    let k = 0; for (let z = 3; z < 61; z += 5.6) for (const x of [-145.6, -141.2]) { cur = chunk(x, z); const u = UM[k++ % UM.length], zz = z + (x < -143 ? 0 : 2.6); if (u) picnic(x, zz, u[0], u[1]); else picnic(x, zz); }
    for (const z of [10, 34, 56]) { cur = chunk(-150.2, z); trashCan(-150.4, z + 4.5); } }

  // ================= the Scramble Pan: fried-egg cars inside a navy pan with oval lamps round the wall =================
  { const x = WX - 27.7, z = WZ - 27.9, r = 5.4, NV = '#27305A', YK = '#F2B93A'; cur = chunk(x, z);
    const pid = cyl(x, DK, z, r + 0.25, 0.3, NV, { seg: 24 }); cyl(x, DK + 0.3, z, r - 0.2, 0.06, '#3A4060', { seg: 24 }); addGeo(G.box, M(x - r - 2.2, DK + 0.5, z, 4.6, 0.25, 0.9), NV, { id: pid });
    const wid = newId(); for (let i = 0; i < 24; i++) { const a = (i + 0.5) / 24 * Math.PI * 2; if (i === 0 || i === 23) continue; const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
      addGeo(G.box, M(px, DK + 0.8, pz, 0.24, 1.0, r * 2 * Math.PI / 24 + 0.06, 0, -a), NV, { id: wid }); for (const s of [-1, 1]) addGeo(G.sphLo, M(x + Math.cos(a) * (r + s * 0.13), DK + 0.92, z + Math.sin(a) * (r + s * 0.13), 0.1, 0.3, 0.52, 0, -a), '#D8E05A', { night: '#F4FF8A', emit: 1 }); }
    for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5 + 0.3, px = x + Math.cos(a) * 3.1, pz = z + Math.sin(a) * 3.1, e = cyl(px, DK + 0.36, pz, 1.42, 0.07, '#F7F3E6', { seg: 14 }); cyl(px + Math.cos(a + 1.3) * 0.95, DK + 0.36, pz + Math.sin(a + 1.3) * 0.95, 0.78, 0.07, '#F7F3E6', { seg: 10, id: e });
      const y = addGeo(G.sph, M(px, DK + 0.5, pz, 2.1, 1.7, 2.1), YK); cyl(px, DK + 1.3, pz, 0.46, 0.05, '#D99A1F', { seg: 12, id: y }); cyl(px, DK + 1.35, pz, 0.2, 0.05, '#C9D0D6', { seg: 8 }); }
    cyl(x, DK + 0.36, z, 0.3, 4.5, '#8E959B', { seg: 8 }); const u = newId(); for (let i = 0; i < 10; i++) addGeo(G.cyl(2, 0.02, i * Math.PI / 5, Math.PI / 5), M(x, DK + 5.6, z, r * 2 + 1.4, 1.5, r * 2 + 1.4), i % 2 ? '#3AA6A0' : '#F7D94A', { id: u });
    board(x + r + 1.4, z + 3.6, 'e', DK + 2.7, 4.6, 0.95, (c, w, h) => { plate(c, w, h, NV, '#F2B93A', h * 0.09); txt(c, 'SCRAMBLE PAN', w / 2, h * 0.56, { size: h * 0.62, fill: '#F2B93A', maxW: w * 0.88 }); }, { back: NV, pole: NV });
    solid(x - r - 0.3, z - r - 0.3, x + r + 0.3, z - 1.2); solid(x - r - 0.3, z + 1.2, x + r + 0.3, z + r + 0.3); solid(x - r - 0.3, z - 1.2, x - 1.5, z + 1.2); spot('Scramble Pan', x, z, 6.5, x + 8.5, z); }
  cur = WORLD;
}
