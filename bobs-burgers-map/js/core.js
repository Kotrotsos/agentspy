'use strict';
/* Ocean Avenue: geometry builder. Everything static is merged into one
   vertex-coloured mesh; each part carries an id so the ink pass can outline it. */
const T = THREE;

// ---------- palette (sampled from show stills) ----------
const C = {
  glass: '#A6DBF2', lit: '#FBE89A', dark: '#1B2542', ink: '#2B2320',
  road: '#4B4A52', walk: '#B9B7BE', curb: '#9C9AA3', silver: '#B9C0C6', metal: '#8D949C',
  bobG: '#9BE04A', bobGd: '#7CC436', bobY: '#F4EC4A', bobYd: '#D9CF34', signR: '#E0251B', signY: '#F7E948',
  doorBr: '#8A4B2A', doorBrD: '#6E3A20',
  mortB: '#2E77D8', mortBd: '#2262BE', mortL: '#A3A9D6', mortLd: '#7F86BC', mortA: '#1F4E79', gold: '#F2B632', mortDoor: '#C4641E',
  storeO: '#DFA04E', storeT: '#F08A1D', storeC: '#FBF3A0',
  brick: '#8E3B3B', brickD: '#742E30', stone: '#A9A6A8',
  pestoW: '#F3E9A8', pestoA: '#2F8F7E', pestoR: '#C8414B',
  lilac: '#9C97E0', lilacD: '#817BCB', red: '#C22B38',
  bank: '#B7C448', bankT: '#3E9C86', bankS: '#2B4C9B',
  petal: '#F2A58E', mint: '#8FD4A0',
  hotel: '#DCD28F', hotelT: '#9A5560',
  wood: '#B08A5E', woodD: '#8C6B45', pole: '#7A5A3C', roof: '#4A4A52', roofD: '#3B3B42',
  leaf: '#4E9A4A', leafD: '#3C7D3C', trunk: '#8A6A43', sand: '#E9D9A6', sea: '#5FB6C9',
  wharfY: '#F2C744', wheelO: '#F08A2C', wheelP: '#D0569B', white: '#F4F1EA'
};

// ---------- seeded random ----------
let _seed = 20110109; // series premiere date
function rnd() { _seed |= 0; _seed = _seed + 0x6D2B79F5 | 0; let t = Math.imul(_seed ^ _seed >>> 15, 1 | _seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const rr = (a, b) => a + rnd() * (b - a);
const pick = a => a[Math.floor(rnd() * a.length)];

// ---------- batches ----------
const newBatch = () => ({ pos: [], nor: [], col: [], ncol: [], emit: [], id: [] });
const WORLD = newBatch();
let cur = WORLD;
let _idc = 1;
const newId = () => { _idc++; return ((_idc * 67) % 253 + 2) / 255; };
const SOLIDS = [], LABELS = [], SIGNS = [], DYN = {}, FLOORS = [], ROOMS = [];
let INT = 0; // while set, parts are interior: they glow warm at night as if the lights are on

const _colc = new T.Color(), colCache = {};
function rgb(c) { if (Array.isArray(c)) return c; let v = colCache[c]; if (!v) { _colc.set(c); v = colCache[c] = [_colc.r, _colc.g, _colc.b]; } return v; }
const nightOf = c => [c[0] * 0.24 + 0.012, c[1] * 0.28 + 0.018, c[2] * 0.44 + 0.045];

const _v = new T.Vector3(), _n = new T.Vector3(), _nm = new T.Matrix3();
function addGeo(geo, mat, color, o) {
  o = o || {};
  const p = geo.attributes.position, n = geo.attributes.normal, b = cur;
  _nm.getNormalMatrix(mat);
  const id = o.id !== undefined ? o.id : newId();
  const c = rgb(color), nc = o.night ? rgb(o.night) : INT ? [c[0] * 0.95 + 0.02, c[1] * 0.85 + 0.01, c[2] * 0.6] : nightOf(c), e = o.emit !== undefined ? o.emit : INT ? 0.92 : 0;
  for (let i = 0; i < p.count; i++) {
    _v.fromBufferAttribute(p, i).applyMatrix4(mat); b.pos.push(_v.x, _v.y, _v.z);
    _n.fromBufferAttribute(n, i).applyMatrix3(_nm).normalize(); b.nor.push(_n.x, _n.y, _n.z);
    b.col.push(c[0], c[1], c[2]); b.ncol.push(nc[0], nc[1], nc[2]); b.emit.push(e); b.id.push(id);
  }
  return id;
}

// ---------- unit geometries ----------
const gc = {};
const geoOf = (k, make) => gc[k] || (gc[k] = (g => g.index ? g.toNonIndexed() : g)(make()));
const G = {
  box: geoOf('box', () => new T.BoxGeometry(1, 1, 1)),
  cyl: (seg, top, t0, tl) => geoOf(`c${seg}_${top}_${t0}_${tl}`, () => new T.CylinderGeometry(0.5 * (top === undefined ? 1 : top), 0.5, 1, seg || 12, 1, false, t0 || 0, tl === undefined ? Math.PI * 2 : tl)),
  sph: geoOf('sph', () => new T.SphereGeometry(0.5, 10, 7)),
  quad: geoOf('quad', () => new T.PlaneGeometry(1, 1)),
  sphLo: geoOf('sphlo', () => new T.SphereGeometry(0.5, 6, 4)),
  slab: geoOf('slab', () => { const g = new T.BoxGeometry(1, 1, 1).toNonIndexed(), p = g.attributes.position.array, n = g.attributes.normal.array, P = [], N = []; for (let i = 0; i < n.length; i += 9) if (n[i + 1] > -0.5) { for (let k = 0; k < 9; k++) { P.push(p[i + k]); N.push(n[i + k]); } } const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); return o; }),
  prism: geoOf('prism', () => {
    const g = new T.BufferGeometry();
    const A = [-.5, 0, .5], B = [.5, 0, .5], Cc = [0, 1, .5], D = [-.5, 0, -.5], E = [.5, 0, -.5], F = [0, 1, -.5];
    const tris = [A, B, Cc, E, D, F, A, Cc, F, A, F, D, B, E, F, B, F, Cc, A, D, E, A, E, B];
    g.setAttribute('position', new T.Float32BufferAttribute(tris.flat(), 3)); g.computeVertexNormals(); return g;
  })
};

const _m = new T.Matrix4(), _m2 = new T.Matrix4(), _q = new T.Quaternion(), _e = new T.Euler(), _p = new T.Vector3(), _s = new T.Vector3();
function M(x, y, z, sx, sy, sz, rx, ry, rz) { _e.set(rx || 0, ry || 0, rz || 0, 'YXZ'); _q.setFromEuler(_e); return _m.compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz)); }

// ---------- world-space primitives (y is the base, not the centre) ----------
const box = (x, y, z, w, h, d, color, o) => addGeo(G.box, M(x, y + h / 2, z, w, h, d, 0, o && o.ry, o && o.rz), color, o);
const cyl = (x, y, z, r, h, color, o) => { o = o || {}; return addGeo(G.cyl(o.seg || 12, o.top), M(x, y + h / 2, z, r * 2, h, r * 2, o.rx, o.ry, o.rz), color, o); };
const sph = (x, y, z, sx, sy, sz, color, o) => addGeo(G.sph, M(x, y, z, sx, sy, sz, 0, o && o.ry), color, o);
const _a = new T.Vector3(), _b = new T.Vector3(), _up = new T.Vector3(0, 1, 0), _lm = new T.Matrix4();
function beam(a, b, t, color, o) { // box strut between two points
  _a.set(a[0], a[1], a[2]); _b.set(b[0], b[1], b[2]);
  const L = _a.distanceTo(_b); _up.set(0, 1, 0); if (Math.abs(_b.y - _a.y) > 0.999 * L) _up.set(1, 0, 0);
  _lm.lookAt(_a, _b, _up); _q.setFromRotationMatrix(_lm);
  _p.addVectors(_a, _b).multiplyScalar(0.5);
  return addGeo(G.box, _m.compose(_p, _q, _s.set(t, (o && o.t2) || t, L)), color, o);
}
DYN.wires = newBatch();
function wire(a, b, sag, color, o) { // sagging cable
  const id = newId(), N = 7, keep = cur; let prev = a; cur = DYN.wires;
  for (let i = 1; i <= N; i++) { const k = i / N, p = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k - sag * 4 * k * (1 - k), a[2] + (b[2] - a[2]) * k]; beam(prev, p, 0.05, color || '#3A3230', Object.assign({ id }, o)); prev = p; }
  cur = keep;
}
const slab = (x0, z0, x1, z1, y0, y1, color, o) => addGeo(G.slab, M((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, x1 - x0, y1 - y0, z1 - z0), color, o); // box without a bottom
// the wider town is built into tiles so the renderer can skip the ones that are off screen
const CHUNKS = {};
const chunk = (x, z) => { const k = Math.floor((x + 400) / 240) + ',' + Math.floor((z + 700) / 240); return CHUNKS[k] || (CHUNKS[k] = newBatch()); };
const mixc = (a, b, t) => { const p = rgb(a), q = rgb(b); return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t]; };
const solid = (x0, z0, x1, z1, y0, y1) => SOLIDS.push(y0 === undefined ? [Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1)] : [Math.min(x0, x1), Math.min(z0, z1), Math.max(x0, x1), Math.max(z0, z1), y0, y1]);
const label = (name, x, y, z, major, mz) => LABELS.push({ name, x, y, z, major: !!major, mz });

// ---------- signs: canvas textures on their own quads ----------
const signDefs = [];
function mkTex(w, h, draw) {
  const k = Math.min(160, 1024 / Math.max(w, h)), cv = document.createElement('canvas');
  cv.width = Math.max(32, Math.round(w * k)); cv.height = Math.max(32, Math.round(h * k));
  const tex = new T.CanvasTexture(cv); tex.anisotropy = 4;
  const def = { cv, draw, tex, redraw() { const x = cv.getContext('2d'); x.clearRect(0, 0, cv.width, cv.height); def.draw(x, cv.width, cv.height); tex.needsUpdate = true; } };
  def.redraw(); signDefs.push(def); return def;
}
function fitFont(x, s, weight, fam, size, maxW) { x.font = `${weight} ${size}px ${fam}`; const w = x.measureText(s).width; if (w > maxW) { size *= maxW / w; x.font = `${weight} ${size}px ${fam}`; } return size; }
function txt(x, s, cx, cy, o) { // centred text with optional ink outline
  const size = fitFont(x, s, o.weight || 400, o.fam || F.caps, o.size, o.maxW || 1e9);
  x.textAlign = o.align || 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  if (o.stroke) { x.strokeStyle = o.stroke; x.lineWidth = o.lw || size * 0.09; x.strokeText(s, cx, cy); }
  x.fillStyle = o.fill; x.fillText(s, cx, cy); return size;
}
const F = { caps: '"Anton", "Arial Narrow", Impact, sans-serif', ui: '"Barlow Condensed", "Arial Narrow", sans-serif', script: '"Pacifico", "Brush Script MT", cursive', serif: 'Georgia, "Times New Roman", serif' };
function plate(x, W, H, bg, border, bw) { x.fillStyle = border || bg; x.fillRect(0, 0, W, H); const b = bw === undefined ? Math.round(H * 0.08) : bw; x.fillStyle = bg; x.fillRect(b, b, W - 2 * b, H - 2 * b); }

// ---------- facade frame: u to the viewer's right, v up, d out of the wall ----------
function Facade(ox, oz, dir, oy) {
  const U = { s: [1, 0, 0], n: [-1, 0, 0], w: [0, 0, 1], e: [0, 0, -1] }[dir], D = { s: [0, 0, 1], n: [0, 0, -1], w: [-1, 0, 0], e: [1, 0, 0] }[dir];
  const m = new T.Matrix4().set(U[0], 0, D[0], ox, 0, 1, 0, oy || 0, U[2], 0, D[2], oz, 0, 0, 0, 1);
  const f = { m, dir };
  const put = (geo, mm, color, o) => addGeo(geo, _m2.multiplyMatrices(m, mm), color, o);
  f.pt = (u, v, d) => { const p = new T.Vector3(u, v, d).applyMatrix4(m); return [p.x, p.y, p.z]; };
  f.box = (u, v, w, h, d0, d1, color, o) => put(G.box, M(u + w / 2, v + h / 2, (d0 + d1) / 2, w, h, Math.abs(d1 - d0)), color, o);
  f.geo = (geo, u, v, d, sx, sy, sz, color, o) => put(geo, M(u, v, d, sx, sy, sz, o && o.rx, o && o.ry, o && o.rz), color, o);
  f.cyl = (u, v, d, r, h, color, o) => put(G.cyl((o && o.seg) || 12, o && o.top), M(u, v + h / 2, d, r * 2, h, r * 2), color, o);
  f.sph = (u, v, d, sx, sy, sz, color, o) => put(G.sph, M(u, v, d, sx, sy, sz), color, o);
  // disc / half-disc facing the street (arches, scallops, lamps)
  f.disc = (u, v, d, r, t, color, o) => put(G.cyl(16, 1, o && o.half ? (o.half === 'bot' ? -Math.PI / 2 : Math.PI / 2) : 0, o && o.half ? Math.PI : Math.PI * 2), M(u, v, d + t / 2, r * 2, t, r * 2 * ((o && o.sy) || 1), Math.PI / 2), color, o);
  f.quad = (u, v, w, h, d, color, o) => put(G.quad, M(u + w / 2, v + h / 2, d, w, h, 1), color, o);
  f.prism = (u, v, w, h, d0, d1, color, o) => put(G.prism, M(u + w / 2, v, (d0 + d1) / 2, w, h, Math.abs(d1 - d0)), color, o);
  f.slabVD = (u, w, v0, d0, v1, d1, t, color, o) => put(G.box, M(u + w / 2, (v0 + v1) / 2, (d0 + d1) / 2, w, t, Math.hypot(v1 - v0, d1 - d0), Math.atan2(v0 - v1, d1 - d0)), color, o);
  f.slabUV = (u0, v0, u1, v1, t, d0, d1, color, o) => put(G.box, M((u0 + u1) / 2, (v0 + v1) / 2, (d0 + d1) / 2, Math.hypot(u1 - u0, v1 - v0), t, Math.abs(d1 - d0), 0, 0, Math.atan2(v1 - v0, u1 - u0)), color, o);
  // curved bow front: chord w, sagitta s, centred on u
  f.bow = (u, v, w, h, s, color, o) => { const r = (w * w / 4 + s * s) / (2 * s), a = Math.asin(w / 2 / r); put(G.cyl(18, 1, -a, 2 * a), M(u, v + h / 2, s - r, r * 2 * ((o && o.k) || 1), h, r * 2 * ((o && o.k) || 1)), color, o); return { r, a, c: s - r }; };
  f.body = (W, H, Dp, color, o) => { const a = f.pt(0, 0, 0), b = f.pt(W, 0, -Dp); solid(a[0], a[2], b[0], b[2]); return f.box(0, 0, W, H, -Dp, 0, color, o); };
  f.win = (u, v, w, h, o) => {
    o = o || {}; const d = o.d || 0, ft = o.ft === undefined ? 0.1 : o.ft, out = o.out === undefined ? 0.1 : o.out, fr = o.fr || C.white;
    const lit = o.lit === undefined ? rnd() < 0.5 : (typeof o.lit === 'number' ? rnd() < o.lit : o.lit);
    const nc = lit ? (o.litCol || C.lit) : C.dark, fid = newId(), fo = { id: fid };
    if (o.see || o.open) { if (o.see) glass(f, u, v, w, h, d + 0.05, o.glint); o = Object.assign({}, o, { glint: false }); }
    const gid = o.see || o.open ? fid : f.box(u, v, w, h, d, d + 0.04, o.gl || C.glass, { night: nc, emit: lit ? 1 : 0 });
    if (ft > 0) { f.box(u - ft, v - ft, ft, h + 2 * ft, d, d + out, fr, fo); f.box(u + w, v - ft, ft, h + 2 * ft, d, d + out, fr, fo); f.box(u, v + h, w, ft, d, d + out, fr, fo); f.box(u, v - ft, w, ft, d, d + out, fr, fo); }
    const mt = o.mt || 0.06;
    for (let i = 1; i <= (o.mx || 0); i++) f.box(u + w * i / ((o.mx || 0) + 1) - mt / 2, v, mt, h, d, d + out * 0.8, fr, fo);
    for (let i = 1; i <= (o.my || 0); i++) f.box(u, v + h * i / ((o.my || 0) + 1) - mt / 2, w, mt, d, d + out * 0.8, fr, fo);
    if (o.sill) f.box(u - ft - 0.08, v - ft - 0.1, w + 2 * ft + 0.16, 0.1, d, d + out + 0.12, o.sillCol || fr, fo);
    if (o.glint) for (const k of [0.32, 0.62]) f.geo(G.quad, u + w * k, v + h * (0.75 - k * 0.3), d + 0.046, Math.min(w, h) * 0.34, 0.04, 1, '#EAF7FD', { rz: 0.85, id: gid, night: nc, emit: lit ? 1 : 0 });
    return gid;
  };
  f.door = (u, w, h, color, o) => { // panelled door with frame
    o = o || {}; const fr = o.fr || C.white, id = f.box(u, 0, w, h, 0, 0.06, color), fid = newId();
    f.box(u - 0.1, 0, 0.1, h + 0.1, 0, 0.12, fr, { id: fid }); f.box(u + w, 0, 0.1, h + 0.1, 0, 0.12, fr, { id: fid }); f.box(u, h, w, 0.1, 0, 0.12, fr, { id: fid });
    const cols = o.cols || 2, rows = o.rows || 3, pw = (w - 0.12 * (cols + 1)) / cols, ph = (h - 0.25 - 0.12 * rows) / rows;
    if (o.glass) f.win(u + 0.14, h * 0.42, w - 0.28, h * 0.5, { ft: 0, d: 0.06, lit: o.lit, glint: w > 0.7 });
    else for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) f.box(u + 0.12 + i * (pw + 0.12), 0.2 + j * (ph + 0.12), pw, ph, 0.06, 0.085, o.panel || color);
    f.box(u + (o.hand === 'l' ? 0.1 : w - 0.18), h * 0.45, 0.08, 0.14, 0.06, 0.14, o.knob || C.gold, { id });
    return id;
  };
  f.sign = (u, v, w, h, d, def, o) => { // textured quad; shares an id with its backing board when given
    o = o || {}; const g = new T.PlaneGeometry(w, h), id = o.id !== undefined ? o.id : newId();
    g.setAttribute('aId', new T.Float32BufferAttribute([id, id, id, id], 1));
    const mesh = new T.Mesh(g); mesh.matrixAutoUpdate = false; mesh.matrix.multiplyMatrices(m, M(u + w / 2, v + h / 2, d, 1, 1, 1)); mesh.matrixWorldNeedsUpdate = true;
    mesh.userData = { def, glow: o.glow === undefined ? 1 : o.glow }; mesh.frustumCulled = false; SIGNS.push(mesh); return mesh;
  };
  f.lamp = (u, v, d, col) => { const id = newId(); f.box(u - 0.03, v, 0.06, 0.06, 0, d, col || C.metal, { id }); f.box(u - 0.03, v - 0.25, 0.06, 0.3, d - 0.06, d, col || C.metal, { id }); f.cyl(u, v - 0.42, d - 0.03, 0.13, 0.18, col || C.metal, { id, top: 0.4, seg: 8 }); };
  return f;
}

// windows on a grid, used by every filler building
function winGrid(f, u0, u1, v0, floors, fh, n, o) {
  o = o || {}; const ww = o.w || 1.0, wh = o.h || 1.7, gap = (u1 - u0 - n * ww) / (n + 1);
  for (let j = 0; j < floors; j++) for (let i = 0; i < n; i++) f.win(u0 + gap + i * (ww + gap), v0 + j * fh, ww, wh, Object.assign({ my: 1, sill: true }, o));
}

// ---------- interiors: tinted glass, multi-level floors, walls with openings, swinging doors ----------
DYN.glass = newBatch(); DYN.doors = [];
function glass(f, u, v, w, h, d, glint) {
  const keep = cur; cur = DYN.glass; const id = f.quad(u, v, w, h, d, C.glass, { night: '#2A3A60', emit: 0 });
  if (glint) for (const k of [0.32, 0.62]) f.geo(G.quad, u + w * k, v + h * (0.75 - k * 0.3), d + 0.004, Math.min(w, h) * 0.34, 0.04, 1, '#FFFFFF', { rz: 0.85, id, night: '#8FA3C8', emit: 0 });
  cur = keep;
}
function floorAt(x0, z0, x1, z1, y, color, o) { FLOORS.push({ x0, z0, x1, z1, y }); return color ? box((x0 + x1) / 2, y - 0.1, (z0 + z1) / 2, x1 - x0, 0.1, z1 - z0, color, o) : 0; }
const ramp = (x0, z0, x1, z1, axis, y0, y1) => FLOORS.push({ x0, z0, x1, z1, axis, y0, y1 }); // y0 at the low coordinate, y1 at the high one
const room = (name, x0, z0, x1, z1, y, y2) => ROOMS.push({ name, x0, z0, x1, z1, y, y2 }); // y2: the room spans heights y..y2 (stairs)
/* Wall along x or z. Two skins, so each side takes its room's paint: `ca` faces north/west, `cb` south/east.
   open: [from, to, bottom, top, casingColour?] holes along the wall; holes that start above knee height stay solid. */
function iwall(o) {
  const ax = Math.abs(o.x1 - o.x0) > Math.abs(o.z1 - o.z0), t = o.t || 0.1, a0 = ax ? Math.min(o.x0, o.x1) : Math.min(o.z0, o.z1), a1 = ax ? Math.max(o.x0, o.x1) : Math.max(o.z0, o.z1), c = ax ? o.z0 : o.x0;
  const ia = o.ida !== undefined ? o.ida : newId(), ib = o.idb !== undefined ? o.idb : newId(), ops = (o.open || []).slice().sort((p, q) => p[0] - q[0]);
  const part = (p0, p1, v0, v1) => { if (p1 - p0 < 0.004 || v1 - v0 < 0.004) return; const m = (p0 + p1) / 2, L = p1 - p0; for (const [off, col, id, ext] of [[-t / 4, o.ca, ia, o.extA], [t / 4, o.cb || o.ca, ib, o.extB]]) { const po = ext ? { id, emit: 0, night: nightOf(rgb(col)) } : { id }; ax ? box(m, v0, c + off, L, v1 - v0, t / 2, col, po) : box(c + off, v0, m, t / 2, v1 - v0, L, col, po); } };
  const sol = (p0, p1) => ax ? solid(p0, c - t / 2, p1, c + t / 2, o.y0, o.y1) : solid(c - t / 2, p0, c + t / 2, p1, o.y0, o.y1);
  let p = a0;
  for (const [q0, q1, v0, v1, cas] of ops) {
    if (q0 > p) { part(p, q0, o.y0, o.y1); sol(p, q0); } part(q0, q1, o.y0, v0); part(q0, q1, v1, o.y1); if (v0 > o.y0 + 0.45) sol(q0, q1); p = q1;
    if (cas) { const id = newId(), k = 0.07, w = t + 0.05, bx = (m, v, L, hh) => ax ? box(m, v, c, L, hh, w, cas, { id }) : box(c, v, m, w, hh, L, cas, { id }); bx(q0 - k / 2, v0, k, v1 - v0 + k); bx(q1 + k / 2, v0, k, v1 - v0 + k); bx((q0 + q1) / 2, v1, q1 - q0, k); if (v0 > o.y0 + 0.45) bx((q0 + q1) / 2, v0 - k, q1 - q0 + 2 * k, k); }
  }
  if (a1 > p) { part(p, a1, o.y0, o.y1); sol(p, a1); }
  return [ia, ib];
}
/* Hinged leaf, built around the hinge at the origin running along +x; the app swings it open when you walk up.
   a0 is the closed yaw, a1 the open yaw (0 = leaf points east, PI/2 = north, PI = west, -PI/2 = south). */
function door(x, y, z, a0, a1, w, h, kind, color, o) {
  o = o || {}; const keep = cur, b = newBatch(); cur = b; const id = newId(), t = 0.05;
  if (kind === 'glass') { for (const [bx, by, bw, bh] of [[0, 0, 0.09, h], [w - 0.09, 0, 0.09, h], [0.09, 0, w - 0.18, 0.12], [0.09, h - 0.09, w - 0.18, 0.09]]) box(bx + bw / 2, by, 0, bw, bh, t, color, { id }); box(w / 2, 0.12, 0, w - 0.18, h - 0.21, 0.02, C.glass, { night: C.lit, emit: 1 }); box(w - 0.16, h * 0.42, 0, 0.05, 0.4, 0.12, '#70777E', { id }); }
  else { box(w / 2, 0, 0, w, h, t, color, { id }); const cols = o.cols || 2, rows = o.rows || 3, pw = (w - 0.1 * (cols + 1)) / cols, ph = (h - 0.2 - 0.1 * rows) / rows;
    if (kind === 'port') { for (const s of [-1, 1]) addGeo(G.cyl(16), M(w / 2, h * 0.68, s * 0.03, 0.36, 0.02, 0.62, Math.PI / 2), '#BFE3F2'); box(w / 2, h * 0.38, 0, w - 0.2, 0.5, t + 0.02, o.panel || '#B9C0C6'); }
    else if (kind === 'panel') for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) box(0.1 + i * (pw + 0.1) + pw / 2, 0.15 + j * (ph + 0.1), 0, pw, ph, t + 0.03, o.panel || color);
    for (const s of [-1, 1]) box(w - 0.12, h * 0.45, s * 0.05, 0.07, 0.07, 0.07, o.knob || '#D9B24A', { id }); }
  cur = keep; const d = { b, x, y, z, a0, a1, w, signs: [] }; DYN.doors.push(d); return d;
}

// ---------- one shared texture for the business name signs across town ----------
const ATLAS = { cells: [], pos: [], nor: [], uv: [], id: [], CW: 340, CH: 44, COLS: 6, S: 2048 };
const SIGN_STYLES = [['#FBF3D0', '#2B2320', 0], ['#2F5FAE', '#F7F1D0', 0], ['#C8362F', '#FFF6D8', 0], ['#2E7D4F', '#FDF6D8', 0], ['#F6C6D4', '#9B2C55', 1], ['#3B2A4A', '#F7D774', 0], ['#F7E948', '#C8362F', 0], ['#F4F1EA', '#2F5FAE', 1], ['#2B2320', '#F7E948', 0], ['#F2A65A', '#3B2A22', 0]];
function atlasSign(f, u, v, w, h, d, text, n) {
  const A = ATLAS, i = A.cells.length, cx = (i % A.COLS) * A.CW, cy = Math.floor(i / A.COLS) * A.CH, frac = Math.min(1, (w / h) / (A.CW / A.CH));
  if (cy + A.CH > A.S) return;
  A.cells.push({ text, n, frac, cx, cy });
  const u0 = (cx + A.CW * (1 - frac) / 2) / A.S, u1 = (cx + A.CW * (1 + frac) / 2) / A.S, v1 = 1 - cy / A.S, v0 = 1 - (cy + A.CH) / A.S;
  const p = [f.pt(u, v, d), f.pt(u + w, v, d), f.pt(u + w, v + h, d), f.pt(u, v + h, d)], o = f.pt(0, 0, 0), q = f.pt(0, 0, 1), id = newId(), uvs = [[u0, v0], [u1, v0], [u1, v1], [u0, v1]];
  for (const k of [0, 1, 2, 0, 2, 3]) { A.pos.push(p[k][0], p[k][1], p[k][2]); A.nor.push(q[0] - o[0], q[1] - o[1], q[2] - o[2]); A.uv.push(uvs[k][0], uvs[k][1]); A.id.push(id); }
}
function drawAtlas(x) {
  const A = ATLAS; x.clearRect(0, 0, A.S, A.S);
  for (const c of A.cells) { const st = SIGN_STYLES[c.n % SIGN_STYLES.length], w = A.CW * c.frac, x0 = c.cx + (A.CW - w) / 2;
    x.fillStyle = st[0]; x.fillRect(c.cx, c.cy, A.CW, A.CH); x.strokeStyle = st[1]; x.lineWidth = 2; x.strokeRect(x0 + 3, c.cy + 3, w - 6, A.CH - 6);
    txt(x, st[2] ? c.text : c.text.toUpperCase(), c.cx + A.CW / 2, c.cy + A.CH * 0.55, { size: A.CH * (st[2] ? 0.54 : 0.6), fam: st[2] ? F.script : F.caps, fill: st[1], maxW: w - 20 }); }
}
