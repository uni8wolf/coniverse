// Moons: where each moon sits around its planet, and which moons exist. No browser needed.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BODIES, World, moonOffset, moonOrbitPts, byId } from '../src/bodies.js';
import { DEG, radec, dot, cross } from '../src/units.js';

const moons = BODIES.filter((b) => b.type === 'moon' && !b.special);
const angleDeg = (u, v) => Math.acos(Math.max(-1, Math.min(1, dot(u, v) / (Math.hypot(...u) * Math.hypot(...v))))) / DEG;
const poleOf = (id) => radec(byId[id].pole[0], byId[id].pole[1]);
// The time when the moon stands at 90 degrees of its own orbit (a quarter turn round the planet).
const quarter = (b) => (Math.PI / 2 - b.phase) * b.period / (2 * Math.PI);
// An angle between lines (a ring's normal has two valid directions) is always 90° at most.
const lineAngle = (a, b) => Math.min(angleDeg(a, b), 180 - angleDeg(a, b));

test('every moon circles its own planet, in the planet’s equator', () => {
  for (const b of moons) {
    const off = moonOffset(b, quarter(b));
    assert.ok(Math.abs(Math.hypot(...off) - b.a) < b.a * 1e-6, `${b.id} stays at its own distance`);
    const ang = angleDeg(off, poleOf(b.parent));
    assert.ok(Math.abs(ang - (90 - (b.inc || 0))) < 0.5,
      `${b.id} sits ${ang.toFixed(1)}° from ${b.parent}’s pole, expected ${90 - (b.inc || 0)}°`);
  }
});

test('the rings of moons stand up with their planet, not flat like the sky', () => {
  // The old code laid every moon's ring in the sky's flat plane. The ring's normal should
  // instead match the planet's own tipped axis: 6.5° from straight up for Saturn, 105° for
  // sideways Uranus, 46.5° for Neptune.
  const north = [0, 0, 1];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  for (const planet of ['saturn', 'uranus', 'neptune']) {
    const b = moons.find((m) => m.parent === planet);
    const pts = moonOrbitPts(b, 8);
    const nrm = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]));
    const expected = Math.abs(90 - Math.abs(byId[planet].pole[1]));
    const ang = lineAngle(nrm, north);
    assert.ok(Math.abs(ang - expected) < 1,
      `${b.id}’s ring around ${planet} stands ${ang.toFixed(1)}° from the sky’s plane, expected about ${expected.toFixed(1)}°`);
  }
});

test('the big moons that were missing are here, with their true sizes and orbits', () => {
  const truth = {
    tethys: ['saturn', 531.1, 294619, 4.3177],
    dione: ['saturn', 561.4, 377396, 2.7369],
    rhea: ['saturn', 763.8, 527108, 4.5182],
    iapetus: ['saturn', 734.5, 3560840, 79.3215],
    miranda: ['uranus', 235.8, 129390, 1.4135],
  };
  for (const [id, [parent, r, a, period]] of Object.entries(truth)) {
    const b = byId[id];
    assert.ok(b && b.type === 'moon', `${id} exists`);
    assert.equal(b.parent, parent, `${id} belongs to ${parent}`);
    assert.ok(Math.abs(b.r - r) < 1, `${id}’s radius is ${r} km`);
    assert.ok(Math.abs(b.a - a) / a < 0.01, `${id}’s distance is about ${a} km`);
    assert.ok(Math.abs(b.period - period) / period < 0.01, `${id}’s period is about ${period} days`);
    assert.ok(b.a > 2.3 * byId[parent].r, `${id} orbits outside its planet`);
  }
});

test('the odd orbits are kept: Iapetus is tilted, Triton runs backwards', () => {
  const iapetus = byId.iapetus;
  assert.ok(Math.abs(iapetus.inc - 15.5) < 0.5, `Iapetus is tilted ${iapetus.inc}°, expected about 15.5°`);
  assert.equal(byId.triton.retro, true, 'Triton orbits backwards');
  assert.ok(!byId.io.retro, 'Io runs the normal way');
});

test('the Moon keeps its own careful path, and every moon rides on its planet', () => {
  assert.equal(byId.moon.special, 'luna', 'our Moon still has its own position formula');
  const w = new World();
  w.update(0);
  for (const b of moons) {
    const P = w.pos, pp = P[b.parent];
    const d = Math.hypot(P[b.id][0] - pp[0], P[b.id][1] - pp[1], P[b.id][2] - pp[2]);
    assert.ok(Math.abs(d - b.a) < b.a * 0.01, `${b.id} rides ${d.toFixed(0)} km from ${b.parent}`);
  }
  const dMoon = Math.hypot(...[0, 1, 2].map((k) => w.pos.moon[k] - w.pos.earth[k]));
  assert.ok(dMoon > 350000 && dMoon < 410000,
    `our Moon sits ${dMoon.toFixed(0)} km away, within the real 356,500–406,700 km`);
});
