// Stars: reading the catalogue, and the rules for a star seen close up. Nothing here needs a
// browser or three.js, so it is tested in tests/stars.test.mjs.
import { LY, PC, pow10, smooth, clamp } from './units.js';

// Each row of data/stars.bin (built by tools/build-data.py) is: x, y, z in parsecs, the star's
// brightness (magnitude: smaller is brighter), its colour index (B minus V: below 0 blue, 0.65 like
// the Sun, above 1.5 orange-red), 1 for a star too faint for the naked eye, and one spare number.
// Returns the arrays the drawing code uses, with positions in megaparsecs. A value that is missing
// or damaged becomes that of a plain, faint, Sun-coloured star, so a damaged file cannot break the
// picture with numbers like NaN.
export function unpackStars(buf) {
  const n = Math.floor(buf.length / 7);
  const pos = new Float32Array(n * 3), mag = new Float32Array(n), ci = new Float32Array(n), kind = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const o = i * 7;
    pos[i * 3] = buf[o] / 1e6; pos[i * 3 + 1] = buf[o + 1] / 1e6; pos[i * 3 + 2] = buf[o + 2] / 1e6;
    mag[i] = Number.isFinite(buf[o + 3]) ? buf[o + 3] : 6;
    ci[i] = Number.isFinite(buf[o + 4]) ? buf[o + 4] : 0.65;
    kind[i] = buf[o + 5] >= 0.5 ? 1 : 0;
  }
  return { pos, mag, ci, kind };
}

export const BALL_VIEW = 13.85;   // log10 of the view width (km) that "Take me there" uses for a star
export const BALL_CLOSEST = 13.4; // log10 of the closest view of a star
export const BALL_FROM = 14.3;    // the ball begins to appear when the view is closer than this

// How a star is drawn when the view is close to it. A star's real disc is far too small to see
// from any view this wide (Proxima Centauri, from the closest view, is a ten-thousandth of a
// pixel), so it is drawn as a plain ball that grows as the view comes closer.
// L: log10 of the view width in kilometres. off: distance from the view target to the star (km).
// width: the view width (km).
// Returns { alpha, r } where r is the radius of the star's disc as a fraction of the view height,
// or null when the star should stay a dot.
export function starBall(L, off, width) {
  if (!Number.isFinite(L) || !Number.isFinite(off) || !(width > 0) || !Number.isFinite(width) || off < 0) return null;
  const alpha = (1 - smooth(13.9, BALL_FROM, L)) * (1 - smooth(0.06, 0.2, off / width));
  if (alpha <= 0.001) return null;
  return { alpha, r: Math.min(0.42, 0.2 * pow10((BALL_VIEW - L) * 0.75)) };
}

// The star nearest to a point, from a catalogue of rows that each hold x, y, z in parsecs
// followed by other numbers. Returns the row number, or -1 when there is none (nothing loaded,
// a stride of zero, or a point that is not a point).
// The Sun is the catalogue's first row, at the origin. It is left out: the Solar System layer
// draws the Sun itself, and a second, much larger Sun would appear beside it.
export function nearestStar(buf, stride, p) {
  if (!(stride > 0) || !(buf.length >= stride) || !p || !p.every(Number.isFinite)) return -1;
  let best = -1, bd = Infinity;
  for (let i = 0; i + 2 < buf.length; i += stride) {
    if (buf[i] === 0 && buf[i + 1] === 0 && buf[i + 2] === 0) continue;
    const d = Math.hypot(buf[i] * PC - p[0], buf[i + 1] * PC - p[1], buf[i + 2] * PC - p[2]);
    if (d < bd) { bd = d; best = i / stride; }
  }
  return best;
}

// Colour of a star (red, green, blue from 0 to 1, in the same terms as the star dots) from its
// B minus V magnitude: below 0 hot and blue, 0.6 like the Sun, above 1.5 orange-red.
// A missing or damaged value gives a Sun-like white.
export function starColour(bv) {
  const t = clamp(((Number.isFinite(bv) ? bv : 0.6) + 0.4) / 2.4, 0, 1);
  const mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const blue = [0.62, 0.74, 1], white = [1, 0.97, 0.9], red = [1, 0.33, 0.1];
  return t < 0.5 ? mix(blue, white, t * 2) : mix(white, red, (t - 0.5) * 2);
}

// How strongly the constellation lines are drawn (0 to 1). They are a picture of the sky as seen
// from the Sun, drawn on a shell around the Sun, so they fade away once the view leaves the Sun's
// neighbourhood and would only be a tangle. d: distance of the view target from the Sun (km).
export function lineFade(d) {
  if (!Number.isFinite(d) || d < 0) return 0;
  return 1 - smooth(0.3 * LY, 1.5 * LY, d);
}
