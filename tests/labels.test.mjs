// Names on the screen: where two of them may go, and how they stay on the screen.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { namesOverlap, keepOnScreen, keepOnScreenY, placeNames, namePriority } from '../src/labels.js';

test('two names overlap when their boxes, with a small gap, touch', () => {
  const a = { x: 640, y: 388, w: 80 }, b = { x: 676, y: 368, w: 130 };
  assert.ok(namesOverlap(a, b), 'as in the picture where "Barnard\'s Galaxy" was printed over "Milky Way"');
  assert.ok(!namesOverlap(a, { x: 640, y: 340, w: 80 }), 'one above the other, far enough apart');
  assert.ok(!namesOverlap(a, { x: 900, y: 388, w: 80 }), 'side by side, far enough apart');
  assert.ok(namesOverlap({ x: 100, y: 100, w: 300 }, { x: 250, y: 100, w: 20 }), 'a long name reaches further than a short one');
  assert.ok(!namesOverlap({ x: 100, y: 100, w: 20 }, { x: 250, y: 100, w: 20 }), 'two short names at the same distance do not touch');
});

test('a name is kept whole on the screen, however narrow the screen', () => {
  assert.equal(keepOnScreen(640, 80, 1280), 640, 'a name in the middle stays where it is');
  assert.equal(keepOnScreen(10, 120, 390), 66, 'a name at the left edge moves in by half its width');
  assert.equal(keepOnScreen(385, 120, 390), 324, 'a name at the right edge moves in');
  assert.equal(keepOnScreen(-50, 120, 390), 66);
  assert.equal(keepOnScreen(5000, 120, 390), 324);
  assert.equal(keepOnScreen(195, 500, 390), 195, 'a name wider than the screen stays centred');
  assert.equal(keepOnScreen(200, NaN, 390), 200, 'a width that is not a number leaves the name alone');
  assert.equal(keepOnScreen(200, 80, 0), 200, 'no screen size leaves the name alone');
});

test('a name is kept whole from top to bottom too', () => {
  assert.equal(keepOnScreenY(640, 800), 640, 'a name in the middle stays where it is');
  assert.equal(keepOnScreenY(10, 800), 24, 'a name whose top is above the screen moves down by one row');
  assert.equal(keepOnScreenY(-50, 800), 24);
  assert.equal(keepOnScreenY(900, 800), 800, 'a name below the screen moves up to the bottom edge');
  assert.equal(keepOnScreenY(200, 0), 200, 'no screen size leaves the name alone');
  assert.ok(Number.isNaN(keepOnScreenY(NaN, 800)), 'a position that is not a number stays as it is, to be skipped');
});

test('the first names in order keep their place and a later name that would cover one is left out', () => {
  const names = [{ x: 640, y: 388, w: 80, name: 'Milky Way' }, { x: 676, y: 368, w: 130, name: "Barnard's Galaxy" }, { x: 300, y: 500, w: 120, name: 'Andromeda' }, { x: 676, y: 368, w: 130, name: 'again' }];
  assert.deepEqual(placeNames(names).map((c) => c.name), ['Milky Way', 'Andromeda']);
});

test('no more names than there is room for are placed, and a damaged name is skipped', () => {
  const many = Array.from({ length: 40 }, (_, i) => ({ x: 10 + i * 30, y: 100, w: 20, name: 'n' + i }));
  assert.equal(placeNames(many, 7).length, 7);
  assert.deepEqual(placeNames([{ x: NaN, y: 100, w: 20 }, { x: 10 }, { x: 10, y: 50, w: 20, name: 'ok' }]).map((c) => c.name), ['ok']);
  assert.deepEqual(placeNames([]), []);
  assert.deepEqual(placeNames(null), []);
});

test('the Sun and Earth come first, then planets, then other kinds of world', () => {
  assert.equal(namePriority({ id: 'sun', type: 'star' }), 0, 'the Sun is a star body but still comes first');
  assert.equal(namePriority({ id: 'earth', type: 'planet' }), 0, 'Earth is a planet body but comes before other planets');
  assert.equal(namePriority({ id: 'mars', type: 'planet' }), 1);
  assert.equal(namePriority({ id: 'moon', type: 'moon' }), 1.5);
  assert.equal(namePriority({ id: 'pluto', type: 'dwarf' }), 2);
  assert.equal(namePriority({ id: 'asteroids', type: 'belt' }), 2.5);
  assert.equal(namePriority({ id: 'sirius', type: 'star' }), 4);
  assert.equal(namePriority({ id: 'sirius', type: 'star', prio: 1.2 }), 1.2, 'a body may set its own priority');
  assert.equal(namePriority(null), 99);
});

test('a name that would collide tries another place around its world, and shifted names come back where they went', () => {
  const first = { x: 640, y: 400, w: 80, name: 'Sun' };
  const second = { x: 640, y: 400, w: 80, name: 'Earth', alts: [{ x: 640, y: 372 }, { x: 500, y: 400 }] };
  const placed = placeNames([first, second]);
  assert.deepEqual(placed.map((c) => c.name), ['Sun', 'Earth']);
  assert.equal(placed[1].x, 640, 'the first free alternative beside the first name is used');
  assert.equal(placed[1].y, 372);
  assert.equal(first.x, 640, 'the earlier name is not moved');
  const blocked = placeNames([first, { x: 640, y: 372, w: 80, name: 'Other' }, second, { x: 640, y: 400, w: 80, name: 'Third', alts: [{ x: NaN }, { x: 640, y: 428 }] }]);
  assert.deepEqual(blocked.map((c) => c.name), ['Sun', 'Other', 'Earth', 'Third'], 'a damaged alternative is skipped and the next free one is kept');
  assert.equal(blocked[3].y, 428);
});

test('a name is left out when it would cover a button or panel already on the screen', () => {
  const buttons = { x: 330, y: 110, w: 300, h: 96 }; // as wide and tall as the top-right buttons on a phone
  const names = [{ x: 330, y: 100, w: 60, name: 'on them' }, { x: 330, y: 30, w: 60, name: 'over their top edge, which a one-row test would miss' },
    { x: 330, y: 150, w: 60, name: 'below them' }, { x: 60, y: 100, w: 60, name: 'beside them' }, { x: 330, y: 6, w: 60, name: 'above them' }]; // the last ends 8 pixels above the buttons, so it does not touch them
  assert.deepEqual(placeNames(names, 26, [buttons]).map((c) => c.name), ['below them', 'beside them', 'above them'], 'the one that clears the buttons is kept');
  assert.deepEqual(placeNames(names).map((c) => c.name).length, 5, 'without a panel every name has room');
  assert.deepEqual(placeNames([{ x: 10, y: 10, w: 20, name: 'ok' }], 26, [{ x: NaN }, null]).map((c) => c.name), ['ok'], 'a damaged panel is ignored and not returned');
});
