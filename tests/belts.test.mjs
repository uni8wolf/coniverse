// Belts: the asteroid and Kuiper belts are places to visit, so the view must land on the ring.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { World } from '../src/bodies.js';
import { AU } from '../src/units.js';

const fromSun = (w, id) => Math.hypot(...w.pos[id]);

test('the belts sit on their own rings, not on the Sun', () => {
  const w = new World();
  w.update(0);
  const dAst = fromSun(w, 'asteroids'), dKui = fromSun(w, 'kuiper');
  assert.ok(Math.abs(dAst - 2.75 * AU) < 0.5 * AU,
    `the asteroid belt view lands ${(dAst / AU).toFixed(2)} AU from the Sun, expected about 2.75`);
  assert.ok(Math.abs(dKui - 43 * AU) < 5 * AU,
    `the Kuiper belt view lands ${(dKui / AU).toFixed(1)} AU from the Sun, expected about 43`);
});

test('the belts stay on the ring at other times too', () => {
  const w = new World();
  for (const t of [-5000, 20000]) {
    w.update(t);
    assert.ok(Math.abs(fromSun(w, 'asteroids') - 2.75 * AU) < 0.01, `asteroid ring at t=${t}`);
    assert.ok(Math.abs(fromSun(w, 'kuiper') - 43 * AU) < 0.01, `Kuiper ring at t=${t}`);
  }
});
