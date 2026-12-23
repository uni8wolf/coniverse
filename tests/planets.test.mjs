// Planets: each planet must sit at its true distance from the Sun, not at the Earth's distance.
// The old bug: orbit positions came out in units of the orbit's own size, and were never
// multiplied by it, so every planet was drawn within about 1 AU of the Sun.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../src/bodies.js';
import { AU } from '../src/units.js';

// a (AU) and e for each planet, the same numbers the site's formulas use.
const TRUTH = {
  mercury: [0.387, 0.2056], venus: [0.723, 0.0068], earth: [1.0, 0.0167], mars: [1.524, 0.0934],
  jupiter: [5.203, 0.0484], saturn: [9.537, 0.0539], uranus: [19.189, 0.0473],
  neptune: [30.069, 0.0086], pluto: [39.482, 0.2488], ceres: [2.766, 0.0785],
};

test('every planet sits between its closest and farthest true distance from the Sun', () => {
  const w = new World();
  for (const t of [0, 9838, -2000]) { // J2000, today, 2004
    w.update(t);
    for (const [id, [a, e]] of Object.entries(TRUTH)) {
      const r = Math.hypot(...w.pos[id]) / AU;
      assert.ok(r > a * (1 - e) - 0.15 && r < a * (1 + e) + 0.15,
        `${id} at t=${t} sits ${r.toFixed(2)} AU from the Sun, true range ${ (a * (1 - e)).toFixed(2) }–${(a * (1 + e)).toFixed(2)} AU`);
    }
  }
});

test('the planets keep their order: Saturn is farther than Jupiter, Neptune farther than Uranus', () => {
  const w = new World();
  w.update(0);
  const r = (id) => Math.hypot(...w.pos[id]) / AU;
  assert.ok(r('mars') > r('earth'), 'Mars is farther than Earth');
  assert.ok(r('jupiter') > r('mars'), 'Jupiter is farther than Mars');
  assert.ok(r('saturn') > r('jupiter'), 'Saturn is farther than Jupiter');
  assert.ok(r('uranus') > r('saturn'), 'Uranus is farther than Saturn');
  assert.ok(r('neptune') > r('uranus'), 'Neptune is farther than Uranus');
  assert.ok(r('pluto') > r('neptune') || r('pluto') > r('uranus'), 'Pluto is in the far outer Solar System');
});
