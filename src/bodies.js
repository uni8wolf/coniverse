// The Solar System: body definitions and position formulas.
import { AU, DEG, J2000, l10, radec, norm, cross, eclToEq, dot, GAL_CENTER, PC, MPC } from './units.js';

// --- Orbit mechanics -------------------------------------------------------------------
function kepler(M, e) { // solve E - e sin E = M
  let E = M + e * Math.sin(M);
  for (let i = 0; i < 12; i++) {
    const d = (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    E -= d; if (Math.abs(d) < 1e-10) break;
  }
  return E;
}
// Position in the ecliptic frame, in units of the semi-major axis.
function orbPos(o) {
  const E = kepler(o.M, o.e);
  const xp = Math.cos(E) - o.e, yp = Math.sqrt(1 - o.e * o.e) * Math.sin(E);
  const cw = Math.cos(o.w), sw = Math.sin(o.w), cO = Math.cos(o.N), sO = Math.sin(o.N), ci = Math.cos(o.i), si = Math.sin(o.i);
  return [
    (cw * cO - sw * sO * ci) * xp + (-sw * cO - cw * sO * ci) * yp,
    (cw * sO + sw * cO * ci) * xp + (-sw * sO + cw * cO * ci) * yp,
    (sw * si) * xp + (cw * si) * yp];
}
const wrap = (d) => ((d % 360) + 540) % 360 - 180;

// Standish's orbital elements (J2000) and rates per century. Good from about 1800 to 2050.
//            a            e            i            L             peri          node          da          de          di          dL               dperi         dnode
const PLAN = {
  mercury: [0.38709927, 0.20563593, 7.00497902, 252.25032350, 77.45779628, 48.33076593, 0.00000037, 0.00001906, -0.00594749, 149472.67411175, 0.16047689, -0.12534081],
  venus:   [0.72333566, 0.00677672, 3.39467605, 181.97909950, 131.60246718, 76.67984255, 0.00000390, -0.00004107, -0.00078890, 58517.81538729, 0.00268329, -0.27769418],
  earth:   [1.00000261, 0.01671123, -0.00001531, 100.46457166, 102.93768193, 0.0, 0.00000562, -0.00004392, -0.01294668, 35999.37244981, 0.32327364, 0.0],
  mars:    [1.52371034, 0.09339410, 1.84969142, -4.55343205, -23.94362959, 49.55953891, 0.00001847, 0.00007882, -0.00813131, 19140.30268499, 0.44441088, -0.29257343],
  jupiter: [5.20288700, 0.04838624, 1.30439695, 34.39644051, 14.72847983, 100.47390909, -0.00011607, -0.00013253, -0.00183714, 3034.74612775, 0.21252668, 0.20469106],
  saturn:  [9.53667594, 0.05386179, 2.48599187, 49.95424423, 92.59887831, 113.66242448, -0.00125060, -0.00050991, 0.00193609, 1222.49362201, -0.41897216, -0.28867794],
  uranus:  [19.18916464, 0.04725744, 0.77263783, 313.23810451, 170.95427630, 74.01692503, -0.00196176, -0.00004397, -0.00242939, 428.48202785, 0.40805281, 0.04240589],
  neptune: [30.06992276, 0.00859048, 1.77004347, -55.12002969, 44.96476227, 131.78422574, 0.00026291, 0.00005105, 0.00035372, 218.45945325, -0.32241464, -0.00508664],
  pluto:   [39.48211675, 0.24882730, 17.14001206, 238.92903833, 224.06891629, 110.30393684, -0.00031596, 0.00005170, 0.00004818, 145.20780515, -0.04062942, -0.01183482],
};
function planetEl(id, T) {
  const e = PLAN[id], f = (k) => e[k] + e[k + 6] * T;
  const peri = f(4), node = f(5);
  return { a: f(0), e: f(1), i: f(2) * DEG, N: node * DEG, w: (peri - node) * DEG, M: wrap(f(3) - peri) * DEG };
}
// Small bodies with fixed elements: a (AU), e, i, node, arg of perihelion (deg), mean anomaly at J2000 (deg), period (days)
const SMALL = {
  ceres:  [2.7658, 0.0785, 10.59, 80.31, 73.60, 32.0, 1681.6],
  halley: [17.834, 0.96714, 162.26, 58.42, 111.33, null, 27510], // mean anomaly counted back from its 1986 perihelion
};
const HALLEY_PERIHELION = 2446467.4 - 2451545.0; // days relative to J2000

// The Moon: low-precision position relative to Earth, in the ecliptic frame (kilometres).
function moonRel(d) {
  const L = (218.316 + 13.176396 * d) * DEG, M = (134.963 + 13.064993 * d) * DEG, F = (93.272 + 13.229350 * d) * DEG;
  const lon = L + 6.289 * DEG * Math.sin(M), lat = 5.128 * DEG * Math.sin(F), r = 385001 - 20905 * Math.cos(M);
  return [r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat)];
}
// The Moon's path around Earth for one month starting at tDays, as points in the shared frame
// (kilometres, measured from Earth). It is tilted about 5 degrees against Earth's orbit.
export function moonPath(tDays, n = 96) {
  const out = [];
  for (let k = 0; k < n; k++) { const m = moonRel(tDays + k / n * 27.321661); out.push(eclToEq(m[0], m[1], m[2])); }
  return out;
}

// --- Moon positions --------------------------------------------------------------------
// A moon's orbit lies in its planet's equator (not the flat plane of the planets), tipped by
// inc degrees where the real orbit is tilted, and runs backwards for retro moons like Triton.
// Point at angle th of the orbit, in kilometres from the planet, in the shared equatorial frame.
function moonPoint(b, th) {
  const q = byId[b.parent].basis, i = b.inc * DEG;
  const c = Math.cos(th) * b.a, s = Math.sin(th) * b.a, y = s * Math.sin(i), z = s * Math.cos(i);
  return [c * q.x[0] + y * q.y[0] + z * q.z[0], c * q.x[1] + y * q.y[1] + z * q.z[1], c * q.x[2] + y * q.y[2] + z * q.z[2]];
}
// Where the moon is at time tDays (days since J2000), offset from its parent.
export const moonOffset = (b, tDays) => moonPoint(b, 2 * Math.PI * tDays / b.period * (b.retro ? -1 : 1) + b.phase);
// The whole circle of the moon's orbit, as n points, offset from its parent.
export function moonOrbitPts(b, n = 96) {
  return Array.from({ length: n }, (_, k) => moonPoint(b, k / n * 2 * Math.PI));
}

// --- Body definitions ------------------------------------------------------------------
// st: [value, unit] with unit h = hours, d = days, y = years, n = count
const moon = (id, parent, r, a, period, phase, extra = {}) =>
  ({ id, type: 'moon', parent, r, a, period, phase, inc: 0, tex: 'moon', tint: 0xffffff, ...extra });
export const BODIES = [
  { id: 'sun', type: 'star', parent: 'milkyway', r: 695700, tex: 'sun', pole: [286.13, 63.87], rot: 609.12, color: 0xffd27a,
    viewL: 6.75, minL: 5.99, handL: 19.4, label: [6.2, 17.0], st: [] }, // closest view: 1.4 radii wide
  { id: 'mercury', type: 'planet', parent: 'sun', r: 2439.7, tex: 'mercury', pole: [281.01, 61.45], rot: 1407.6, color: 0xb9aaa0, st: [[58.6, 'd'], [88, 'd'], [0, 'n']] },
  { id: 'venus', type: 'planet', parent: 'sun', r: 6051.8, tex: 'venus', pole: [272.76, 67.16], rot: -5832.5, color: 0xe8cf8a, st: [[243, 'd'], [225, 'd'], [0, 'n']] },
  { id: 'earth', type: 'planet', parent: 'sun', r: 6371.0, tex: 'earth', pole: null, rot: 23.9345, color: 0x6fa8ff, st: [[23.9, 'h'], [365.25, 'd'], [1, 'n']] },
  { id: 'mars', type: 'planet', parent: 'sun', r: 3389.5, tex: 'mars', pole: [317.68, 52.89], rot: 24.6229, color: 0xe07850, st: [[24.6, 'h'], [687, 'd'], [2, 'n']] },
  { id: 'jupiter', type: 'planet', parent: 'sun', r: 69911, tex: 'jupiter', pole: [268.06, 64.50], rot: 9.925, color: 0xd8b48a, st: [[9.9, 'h'], [11.9, 'y'], [95, 'n']] },
  { id: 'saturn', type: 'planet', parent: 'sun', r: 58232, tex: 'saturn', pole: [40.59, 83.54], rot: 10.656, color: 0xe6d2a0, ring: [74500, 140220], st: [[10.7, 'h'], [29.4, 'y'], [274, 'n']] },
  { id: 'uranus', type: 'planet', parent: 'sun', r: 25362, tex: 'uranus', pole: [257.31, -15.18], rot: -17.24, color: 0x9be0e0, st: [[17.2, 'h'], [84, 'y'], [28, 'n']] },
  { id: 'neptune', type: 'planet', parent: 'sun', r: 24622, tex: 'neptune', pole: [299.36, 43.46], rot: 16.11, color: 0x6a8cff, st: [[16.1, 'h'], [165, 'y'], [16, 'n']] },
  { id: 'pluto', type: 'dwarf', parent: 'sun', r: 1188.3, tex: 'moon', tint: 0xd9b48f, pole: [132.99, -6.16], rot: -153.29, color: 0xd8c8b8, st: [[6.4, 'd'], [248, 'y'], [5, 'n']] },
  { id: 'ceres', type: 'dwarf', parent: 'sun', r: 469.7, tex: 'moon', tint: 0x9a9a9a, pole: null, rot: 9.07, color: 0xaaaaaa, small: 'ceres', st: [[9.1, 'h'], [4.6, 'y'], [0, 'n']] },
  { id: 'halley', type: 'comet', parent: 'sun', r: 5.5, tex: 'moon', tint: 0xffffff, pole: null, rot: 52.8, color: 0xbfe8ff, small: 'halley', st: [] },
  { id: 'moon', type: 'moon', parent: 'earth', r: 1737.4, a: 384400, tex: 'moon', tint: 0xffffff, pole: [269.99, 66.54], rot: -655.72, color: 0xcccccc, special: 'luna', st: [[27.3, 'd']] },
  moon('phobos', 'mars', 11.3, 9376, 0.3189, 0.4, { tint: 0xb8a898 }), moon('deimos', 'mars', 6.2, 23463, 1.2624, 2.9, { tint: 0xb8a898 }),
  moon('io', 'jupiter', 1821.6, 421700, 1.7691, 0.3, { tint: 0xf0d878 }), moon('europa', 'jupiter', 1560.8, 671034, 3.5512, 2.1, { tint: 0xe8e0d0 }),
  moon('ganymede', 'jupiter', 2634.1, 1070412, 7.1546, 4.2, { tint: 0xc0b0a0 }), moon('callisto', 'jupiter', 2410.3, 1882709, 16.689, 5.5, { tint: 0x909090 }),
  moon('mimas', 'saturn', 198.2, 185539, 0.942, 1.1, { tint: 0xdadfe2 }), moon('enceladus', 'saturn', 252.1, 237948, 1.3702, 3.3, { tint: 0xf2f6f8 }),
  moon('tethys', 'saturn', 531.1, 294619, 4.3177, 5.1, { tint: 0xeee8e0 }), moon('dione', 'saturn', 561.4, 377396, 2.7369, 0.7, { tint: 0xe4e2dc }),
  moon('rhea', 'saturn', 763.8, 527108, 4.5182, 3.4, { tint: 0xe0ddd6 }),
  moon('titan', 'saturn', 2574.7, 1221870, 15.945, 0.8, { tex: 'venus', tint: 0xe0a050 }),
  moon('iapetus', 'saturn', 734.5, 3560840, 79.3215, 2.2, { tint: 0xcabca8, inc: 15.5 }),
  moon('miranda', 'uranus', 235.8, 129390, 1.4135, 4.7, { tint: 0xc4ccd0 }), moon('titania', 'uranus', 788.4, 435910, 8.706, 0.5, { tint: 0xb0a49c }), moon('oberon', 'uranus', 761.4, 583520, 13.463, 2.7, { tint: 0x9c948c }),
  moon('ariel', 'uranus', 578.9, 190900, 2.520, 4.4), moon('umbriel', 'uranus', 584.7, 266000, 4.144, 1.6),
  moon('triton', 'neptune', 1353.4, 354759, 5.877, 2.2, { tint: 0xd8ccc8, retro: true }), moon('proteus', 'neptune', 210, 117647, 1.122, 0.9),
  moon('charon', 'pluto', 606, 19591, 6.387, 1.3, { tint: 0xb8b0ac }),
  { id: 'asteroids', type: 'belt', parent: 'sun', r: 0, color: 0xcfc4b4, viewL: 8.95, label: [8.5, 10.9], labelAt: 2.75, st: [] },
  { id: 'kuiper', type: 'belt', parent: 'sun', r: 0, color: 0xb8d0e8, viewL: 11.0, label: [10.2, 12.7], labelAt: 43, st: [] },
  { id: 'milkyway', type: 'galaxy', parent: 'universe', r: 0, color: 0xfff0d0, viewL: 18.1, minL: 17.6, handL: 21.0, label: [17.0, 21.0], st: [] },
  { id: 'universe', type: 'universe', parent: null, r: 0, color: 0xdfe8ff, viewL: 23.9, minL: 21.0, label: [21.4, 24], st: [] },
];
export const byId = {};
for (const b of BODIES) byId[b.id] = b;

// Derived per-body values: viewing scale, zoom limits, label range.
// CLOSE is the closest view, measured in radii of the world: it then fills the screen, and the
// surface picture (2,048 pixels around the world) is stretched to about 4 screen pixels each.
const CLOSE = 1.4;
for (const b of BODIES) {
  if (b.type === 'moon') { b.viewL = l10(4.2 * 2 * b.r); b.minL = l10(CLOSE * b.r); b.handL = l10(7 * b.a); b.label = [b.viewL - 0.4, l10(25 * b.a)]; }
  else if (b.small || PLAN[b.id]) {
    const aAU = PLAN[b.id] ? PLAN[b.id][0] : SMALL[b.small][0];
    b.viewL = l10((b.ring ? 3.4 : 4.2) * 2 * b.r); b.minL = l10(CLOSE * b.r);
    b.handL = Math.max(l10(2.6 * aAU * AU), 9.5);
    b.label = [b.id === 'ceres' ? 9.2 : b.id === 'halley' ? 8.8 : Math.max(7.6, l10(0.05 * aAU * AU)), b.id === 'pluto' ? 11.8 : b.id === 'ceres' ? 10.6 : b.id === 'halley' ? 10.9 : 11.3];
  }
}

// --- Positions ------------------------------------------------------------------------
function basis(pole) { // right-handed frame with y along the pole
  const p = pole ? radec(pole[0], pole[1]) : [0, 0, 1];
  const ref = Math.abs(p[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1];
  const x = norm([ref[0] - p[0] * dot(ref, p), ref[1] - p[1] * dot(ref, p), ref[2] - p[2] * dot(ref, p)]);
  return { x, y: p, z: cross(x, p) };
}
for (const b of BODIES) b.basis = basis(b.pole);
const ZERO = [0, 0, 0];

export class World {
  constructor() { this.pos = {}; this.t = 0; this.gmst = 0; }
  update(tDays) {
    this.t = tDays;
    const T = tDays / 36525, P = this.pos;
    const m = moonRel(tDays), mEq = eclToEq(m[0], m[1], m[2]);
    for (const id in PLAN) {
      const o = planetEl(id, T), p = orbPos(o);
      // orbPos answers in units of the orbit's own size, so the distance is a times AU.
      P[id] = eclToEq(p[0] * o.a * AU, p[1] * o.a * AU, p[2] * o.a * AU);
    }
    for (let k = 0; k < 3; k++) P.earth[k] -= 0.0123 * mEq[k];
    P.moon = [P.earth[0] + mEq[0], P.earth[1] + mEq[1], P.earth[2] + mEq[2]];
    for (const id in SMALL) {
      const s = SMALL[id];
      const M = s[5] === null ? 360 * (tDays - HALLEY_PERIHELION) / s[6] : s[5] + 360 * tDays / s[6];
      const o = { a: s[0], e: s[1], i: s[2] * DEG, N: s[3] * DEG, w: s[4] * DEG, M: wrap(M) * DEG };
      const p = orbPos(o);
      P[id] = eclToEq(p[0] * o.a * AU, p[1] * o.a * AU, p[2] * o.a * AU);
    }
    for (const b of BODIES) {
      if (b.type === 'moon' && !b.special) {
        const pp = P[b.parent], m = moonOffset(b, tDays);
        P[b.id] = [pp[0] + m[0], pp[1] + m[1], pp[2] + m[2]];
      }
    }
    P.sun = ZERO.slice();
    // The belts are places to visit, so their positions sit on the middle of each ring,
    // in the plane of the planets. The view then lands inside the belt, not at the Sun.
    P.asteroids = eclToEq(2.75 * AU, 0, 0);
    P.kuiper = eclToEq(43 * AU, 0, 0);
    P.sol = P.sun;
    P.milkyway = GAL_CENTER; P.universe = P.sol;
    this.gmst = ((280.46061837 + 360.98564736629 * tDays) % 360) * DEG;
    this.orbitCache = {};
  }
  // Spin angle of a body, in radians, positive for prograde rotation.
  spinAngle(b) {
    if (b.id === 'earth') return this.gmst;
    if (b.special === 'luna') return 0; // handled by the renderer: locked towards Earth
    return 2 * Math.PI * this.t * 24 / b.rot;
  }
  // Points of a planet's orbit for the current epoch, in kilometres (equatorial frame).
  orbit(id, n = 360) {
    const key = id + Math.round(this.t / 365);
    if (this.orbitCache[key]) return this.orbitCache[key];
    const T = this.t / 36525, out = [];
    for (let k = 0; k < n; k++) {
      let o, a;
      if (PLAN[id]) { o = planetEl(id, T); o.M = k / n * 2 * Math.PI; a = o.a; }
      else { const s = SMALL[id]; o = { a: s[0], e: s[1], i: s[2] * DEG, N: s[3] * DEG, w: s[4] * DEG, M: k / n * 2 * Math.PI }; a = s[0]; }
      const p = orbPos(o);
      out.push(eclToEq(p[0] * a * AU, p[1] * a * AU, p[2] * a * AU));
    }
    this.orbitCache = { [key]: out };
    return out;
  }
}
export { PC, MPC };
