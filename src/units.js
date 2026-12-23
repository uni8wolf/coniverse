// Units, frames and small vector helpers. All positions are kilometres in one shared
// frame: origin at the Sun, x towards right ascension 0, z towards the north pole.
export const AU = 1.495978707e8;
export const LY = 9.4607304725808e12;
export const PC = 3.0856775814913673e13;
export const MPC = PC * 1e6;
export const DEG = Math.PI / 180;
export const J2000 = Date.UTC(2000, 0, 1, 12);
export const LMIN = 0.8;    // log10 of the closest view, in kilometres; each world has its own limit (bodies.js)
export const LMAX = 23.95;  // log10 of the observable universe's diameter
export const FOV = 50;

export const l10 = Math.log10;
export const pow10 = (l) => Math.pow(10, l);
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const ease = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export function radec(raDeg, decDeg) {
  const a = raDeg * DEG, d = decDeg * DEG;
  return [Math.cos(d) * Math.cos(a), Math.cos(d) * Math.sin(a), Math.sin(d)];
}
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export function norm(a) { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }

const EPS = 23.4392911 * DEG; // tilt of Earth's orbit against its equator
export function eclToEq(x, y, z) {
  return [x, y * Math.cos(EPS) - z * Math.sin(EPS), y * Math.sin(EPS) + z * Math.cos(EPS)];
}

// Galactic frame: x towards the galactic centre, z towards the galactic north pole.
export const GAL = (() => {
  const zg = radec(192.85948, 27.12825), xg = radec(266.4051, -28.936175);
  const yg = norm(cross(zg, xg)), x = norm(cross(yg, zg));
  return { x, y: yg, z: norm(cross(x, yg)) };
})();
export function galToEq(x, y, z) {
  const g = GAL;
  return [
    x * g.x[0] + y * g.y[0] + z * g.z[0],
    x * g.x[1] + y * g.y[1] + z * g.z[1],
    x * g.x[2] + y * g.y[2] + z * g.z[2]];
}
export const R_SUN_KPC = 8.2;  // Sun's distance from the galactic centre
export const GAL_CENTER = galToEq(R_SUN_KPC * 1e3 * PC, 0, 0); // kilometres

// A seeded random generator so the procedural parts look the same on every visit.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

// Round numbers for the scale ruler: 1, 2 or 5 times a power of ten.
export function nice(x) { const p = Math.pow(10, Math.floor(l10(x))); const m = x / p; return (m >= 5 ? 5 : m >= 2 ? 2 : 1) * p; }
export function fmtNum(x) {
  if (x >= 100) return Math.round(x).toLocaleString('en-US');
  if (x >= 10) return x.toFixed(1).replace(/\.0$/, '');
  return x.toFixed(2).replace(/\.?0+$/, '');
}
// Distance in words.
export function fmtDist(km, lang) {
  if (!(km >= 0) || !Number.isFinite(km)) return '—'; // an unknown distance shows a dash, never "NaN"
  if (km < 1e6) return fmtNum(km) + ' km';
  if (km < 0.05 * AU) return lang === 'zh' ? fmtNum(km / 1e4) + ' 万公里' : fmtNum(km / 1e6) + ' million km';
  if (km < 1e13) return fmtNum(km / AU) + (lang === 'zh' ? ' 天文单位' : ' AU');
  const ly = km / LY;
  if (ly < 1e4) return fmtNum(ly) + (lang === 'zh' ? ' 光年' : ' light-years');
  if (ly < 1e8) return lang === 'zh' ? fmtNum(ly / 1e4) + ' 万光年' : fmtNum(ly / 1e6) + ' million light-years';
  return lang === 'zh' ? fmtNum(ly / 1e8) + ' 亿光年' : fmtNum(ly / 1e9) + ' billion light-years';
}
