'use strict';
/* World assembly, and the surface people walk on. */
const WALLS = ['#D98C5F', '#C7A0C9', '#7FB2D9', '#E6CF4E', '#A8423F', '#6FB7A8', '#D9B36A', '#8E5C9B', '#B7C448', '#F2A58E', '#7F95A8', '#C96B7A', '#5F8FBF', '#E3B15A', '#9DBF6A'];
const TRIMS = ['#F4F1EA', '#F7E7C6', '#F4F1EA', '#5E7386', '#8D6A9A', '#2E7D4F', '#3F63B5'];
function buildWorld() {
  buildGround(); buildTownGround();
  buildBobs(); buildBobsInside(); buildApartment(); buildBobsServices(); buildMorts(); buildStore(); buildNorthRow();
  buildPestos(); buildStationery(); buildBank(); buildHotel(); buildSouthRow();
  buildWharf(); buildTownLots(); buildWharfRides(); buildWharfMovie(); buildWharfLanes(); buildLandmarks(); townTrees(); buildProps(); buildHorizon();
  // the fourteen hand-built places of the core block, by their numbers on the town map
  for (const [n, x, s, top] of [[1, -50.5, -1, 15], [2, -41, -1, 12], [3, -32.5, -1, 12], [4, -23.6, -1, 12], [5, -12, -1, 14], [6, 0, -1, 12], [7, 10.3, -1, 15], [8, 31, -1, 12], [9, -49, 1, 22], [10, -38.5, 1, 12], [11, -23.5, 1, 14], [12, -12.5, 1, 10], [13, 0, 1, 10], [14, 12, 1, 12]])
    place(n, x, s * (FZ + 7), top, x, s * 3, s < 0 ? 0 : Math.PI);
  DYN.wheelParts = buildWheel();
}
// Height of the floor under a walker at (x, z) whose feet are at y: the highest surface within a step up.
// In the core block that is the road or the kerb; inside the restaurant whichever storey or stair you are on; elsewhere the town map's ground.
function groundAt(x, z, y) {
  let best = -1e9; const lim = y + 0.65;
  if (!(x > -4 && x < 4 && z > -FZ - BD && z < -FZ)) {
    let g = CURB;
    if (inCore(x, z)) { for (const r of ROADS) if (x > r[0] && x < r[2] && z > r[1] && z < r[3]) { g = 0; break; } }
    else { const c = townClass(x, z); g = c > 0 ? G_Y[c] : c < 0 ? CURB : -1.2; }
    if (g <= lim) best = g;
  }
  for (const f of FLOORS) if (x >= f.x0 && x <= f.x1 && z >= f.z0 && z <= f.z1) { const h = f.axis ? f.y0 + (f.y1 - f.y0) * (f.axis === 'x' ? (x - f.x0) / (f.x1 - f.x0) : (z - f.z0) / (f.z1 - f.z0)) : f.y; if (h <= lim && h > best) best = h; }
  return best > -1e8 ? best : y;
}
const isWater = (x, z) => { if (inCore(x, z)) return false; const c = townClass(x, z); return c === 0 || c === GK.WATER; };
const roomAt = (x, z, y) => ROOMS.find(r => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1 && (r.y === null ? y > BOB.F1 + 0.3 && y < BOB.F2 - 0.05 || z > -12.9 && y < BOB.F2 - 0.05 : r.y2 !== undefined ? y > r.y - 0.3 && y < r.y2 : Math.abs(y - r.y) < 1.2));
