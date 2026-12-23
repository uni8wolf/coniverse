// Stars: reading the catalogue, and a star seen close up. Neither needs a browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { unpackStars, starBall, nearestStar, starColour, lineFade } from '../src/stars.js';
import { LY, PC, l10 } from '../src/units.js';

// Rows as data/stars.bin holds them: x, y, z in parsecs, brightness (magnitude), colour index
// (B minus V), then 1 for a star too faint for the naked eye and 0 for one you can see.
const row = (x, y, z, mag, ci, kind) => [x, y, z, mag, ci, kind, 0];
const close = (a, b) => Math.abs(a - b) < 1e-6; // the file holds 32-bit floats, so values are near, not exactly equal

test('each star gets its own brightness, colour and kind from the right columns', () => {
  const buf = new Float32Array([...row(-0.494, 2.477, -0.759, -1.44, 0.009, 0), ...row(-0.472, -0.362, -1.151, 11.01, 1.807, 1)]);
  const s = unpackStars(buf);
  assert.equal(s.mag.length, 2);
  assert.ok(close(s.mag[0], -1.44), 'Sirius is the brightest star');
  assert.ok(close(s.ci[0], 0.009), 'Sirius is white with a hint of blue');
  assert.equal(s.kind[0], 0, 'Sirius is visible to the naked eye');
  assert.ok(close(s.mag[1], 11.01), 'Proxima Centauri is faint');
  assert.ok(close(s.ci[1], 1.807), 'Proxima Centauri is orange-red');
  assert.equal(s.kind[1], 1, 'Proxima Centauri is too faint for the naked eye');
});

test('positions are in megaparsecs, as the far layer draws them', () => {
  const s = unpackStars(new Float32Array(row(2, -4, 6, 1, 0.6, 0)));
  assert.ok([2e-6, -4e-6, 6e-6].every((v, k) => Math.abs(s.pos[k] - v) < 1e-12));
});

test('a damaged file gives plain stars instead of broken numbers', () => {
  const s = unpackStars(new Float32Array([1, 2, 3, NaN, Infinity, NaN, 0]));
  assert.ok(close(s.mag[0], 6), 'a missing brightness becomes a faint naked-eye star');
  assert.ok(close(s.ci[0], 0.65), 'a missing colour becomes the colour of the Sun');
  assert.equal(s.kind[0], 0, 'a missing kind becomes a star you can see');
  const faint = unpackStars(new Float32Array([1, 2, 3, 9, 1.2, 1, 0]));
  assert.equal(faint.kind[0], 1);
});

test('a missing or truncated file is handled', () => {
  assert.equal(unpackStars(new Float32Array(0)).mag.length, 0, 'nothing loaded');
  const s = unpackStars(new Float32Array([...row(1, 2, 3, 4, 0.5, 0), 9, 9, 9, 9])); // a row cut short at the end
  assert.equal(s.mag.length, 1, 'the cut-short row is left out');
  assert.ok(close(s.mag[0], 4));
});

// --- a star seen close up

const TAKE_ME_THERE = 13.85;   // the view "Take me there" uses for every star
const CLOSEST = 13.4;         // the closest view of a star
const proximaKm = 1.2959 * PC;

test('a star is a dot from the nearby-stars view and a ball when the view is close to it', () => {
  assert.equal(starBall(14.6, 0, 10 ** 14.6), null, 'nearby stars: still a dot');
  const b = starBall(TAKE_ME_THERE, 0, 10 ** TAKE_ME_THERE);
  assert.ok(b, 'the take-me-there view shows the ball');
  assert.equal(b.alpha, 1);
  assert.ok(b.r > 0.15 && b.r < 0.25, `the disc is about a fifth of the view height, got ${b.r}`);
});

test('the ball grows as the view comes closer, and never fills the whole screen', () => {
  let last = 0;
  for (let L = 14.29; L >= CLOSEST; L -= 0.05) {
    const b = starBall(L, 0, 10 ** L);
    assert.ok(b, `no ball at L=${L}`);
    assert.ok(b.r >= last, `the ball shrank at L=${L}`);
    assert.ok(b.r <= 0.45, `the ball is too large at L=${L}: ${b.r}`);
    last = b.r;
  }
  assert.ok(starBall(CLOSEST, 0, 10 ** CLOSEST).r >= 0.4, 'the closest view shows a large star');
});

test('the ball fades in and out instead of jumping', () => {
  let last = 0;
  for (let L = 14.4; L >= 13.8; L -= 0.02) { const a = starBall(L, 0, 10 ** L)?.alpha ?? 0; assert.ok(a >= last - 1e-9, `alpha went down at L=${L}`); last = a; }
  assert.equal(starBall(14.4, 0, 10 ** 14.4), null);
  const across = [0, 0.04, 0.1, 0.15, 0.2, 0.3].map((f) => starBall(TAKE_ME_THERE, f * 10 ** TAKE_ME_THERE, 10 ** TAKE_ME_THERE)?.alpha ?? 0);
  assert.deepEqual(across.map((a) => a > 0), [true, true, true, true, false, false], 'a star a quarter of the view away is a dot again');
  assert.ok(across[2] > across[3], 'fades with distance');
});

test('damaged numbers give no ball rather than a wrong one', () => {
  assert.equal(starBall(NaN, 0, 1e14), null);
  assert.equal(starBall(13.5, NaN, 1e14), null);
  assert.equal(starBall(13.5, Infinity, 1e14), null);
  assert.equal(starBall(13.5, 0, 0), null);
  assert.equal(starBall(13.5, 0, NaN), null);
  assert.equal(starBall(13.5, 0, -1), null);
});

test('the nearest star to the view target is found, and bad input gives none', () => {
  // three stars in parsecs, stored seven numbers apart as in data/stars.bin
  const buf = new Float32Array(21);
  [0.5, 0, 0].forEach((v, k) => { buf[k] = v; });
  [10, 0, 0].forEach((v, k) => { buf[7 + k] = v; });
  [0, -3, 0].forEach((v, k) => { buf[14 + k] = v; });
  assert.equal(nearestStar(buf, 7, [0.4 * PC, 0, 0]), 0);
  assert.equal(nearestStar(buf, 7, [9 * PC, 0, 0]), 1);
  assert.equal(nearestStar(buf, 7, [0, -2.9 * PC, 0]), 2);
  assert.equal(nearestStar(buf, 7, [0, 0, 0]), 0, 'ties go to the first star');
  assert.equal(nearestStar(new Float32Array(0), 7, [0, 0, 0]), -1, 'no stars loaded');
  assert.equal(nearestStar(buf, 7, [NaN, 0, 0]), -1);
  assert.equal(nearestStar(buf, 0, [0, 0, 0]), -1, 'a stride of zero would never end');
  assert.equal(nearestStar(buf, 7, [1e30, 0, 0]), 1, 'a target far outside the sky still gives a star');
});

test('the Sun, which the catalogue lists at its centre, is never the star drawn as a ball', () => {
  // the Sun at the origin, then a star one parsec away
  const buf = new Float32Array([...row(0, 0, 0, -26.7, 0.65, 0), ...row(1, 0, 0, 4, 0.6, 0)]);
  assert.equal(nearestStar(buf, 7, [0, 0, 0]), 1, 'from the Sun, the nearest other star is chosen');
  assert.equal(nearestStar(buf, 7, [0.5 * PC, 0, 0]), 1);
  const onlySun = unpackStars(new Float32Array(row(0, 0, 0, -26.7, 0.65, 0)));
  assert.equal(onlySun.mag.length, 1, 'the Sun is still drawn as a star in the sky');
});

test('the ball is chosen for Proxima Centauri when the view is on Proxima, and not when it is on the Sun', () => {
  const view = l10(10 ** TAKE_ME_THERE);
  const onProxima = starBall(TAKE_ME_THERE, 0, view), onSun = starBall(TAKE_ME_THERE, proximaKm, view);
  assert.equal(onProxima.alpha, 1);
  assert.equal(onSun, null, 'from the Sun, Proxima is a dot among the others');
  assert.ok(proximaKm / 10 ** 13.85 > 0.2, 'at this view the Sun and Proxima are half a view apart');
});

test('a star colour comes from its B minus V value, and a damaged value gives white', () => {
  const inRange = (c) => c.length === 3 && c.every((v) => v >= 0 && v <= 1);
  const blue = starColour(-0.3), sun = starColour(0.65), red = starColour(1.8);
  for (const c of [blue, sun, red, starColour(NaN), starColour(undefined), starColour(99), starColour(-99)]) assert.ok(inRange(c), 'colour outside 0 to 1: ' + c);
  assert.ok(blue[2] > blue[0], 'a hot star is blue');
  assert.ok(red[0] > red[2] * 2, 'a red dwarf is clearly red');
  assert.ok(sun[0] > 0.9 && sun[2] > 0.8, 'a Sun-like star is near white');
  assert.ok(Math.abs(sun[0] - sun[2]) < Math.abs(red[0] - red[2]), 'a red star is redder than a Sun-like star');
  assert.deepEqual(starColour(NaN), starColour(0.6));
});

test('constellation lines stay around the Sun and are gone by the time you reach a star', () => {
  assert.equal(lineFade(0), 1);
  assert.equal(lineFade(4.24 * LY), 0, 'Proxima Centauri is 4.24 light-years away');
  assert.equal(lineFade(NaN), 0);
  const f = lineFade(1 * LY);
  assert.ok(f > 0 && f < 1, 'fades gradually');
});
