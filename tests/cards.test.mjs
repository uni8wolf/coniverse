// What an info card shows and what the Read button says: the short story in layers, with the
// detailed part shown on the card but left out of the reading.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nameOf, cardFacts, readParts, detailFor } from '../src/cards.js';
import { T, LANGS } from '../src/text.js';

test('a planet card has a short story and a detailed part, and only the short one is read aloud', () => {
  const mars = { id: 'mars', type: 'planet' };
  for (const lang of ['zh', 'en']) {
    const ct = cardFacts(mars, lang);
    assert.equal(nameOf(mars, lang), T[lang].bodies.mars.n);
    assert.equal(ct.tag, T[lang].bodies.mars.tag);
    assert.ok(ct.f.length > 0 && ct.d.length > 0);
    const read = readParts(mars, lang).join(' ');
    for (const f of ct.f) assert.ok(read.includes(f), `${lang}: short fact is read`);
    for (const d of ct.d) assert.ok(!read.includes(d), `${lang}: detailed info is not read`);
    assert.deepEqual(detailFor(mars, lang), ct.d);
  }
});

test('every major planet has both layers in Chinese and English', () => {
  for (const id of ['mercury', 'venus', 'earth', 'mars', 'jupiter', 'saturn', 'uranus', 'neptune']) {
    for (const lang of ['zh', 'en']) {
      const ct = cardFacts({ id, type: 'planet' }, lang);
      assert.ok(ct.f.length > 0, `${lang}.${id} short story`);
      assert.ok(ct.d.length > 0, `${lang}.${id} detail`);
    }
  }
});

test('a generic star or moon keeps its generic short story and has no detailed part', () => {
  const star = { id: 's12345', type: 'star', en: 'Test Star', zh: '测试星', distLy: 5.2 };
  const ct = cardFacts(star, 'zh');
  assert.equal(nameOf(star, 'zh'), '测试星');
  assert.ok(ct.f[0].includes('测试星'));
  assert.deepEqual(ct.d, []);
  assert.deepEqual(detailFor(star, 'zh'), []);
  assert.deepEqual(readParts(star, 'zh'), ct.f, 'the name is not read twice');
  const moon = { id: 'phobos', type: 'moon' };
  const m = cardFacts(moon, 'en');
  assert.equal(m.tag, '');
  assert.deepEqual(m.d, []);
  assert.ok(readParts(moon, 'en')[0].startsWith('Phobos'));
});

test('every language shows its own translated story and detailed part, never the English fallback', () => {
  for (const lang of ['ja', 'de', 'es', 'fr', 'ar']) for (const id of ['venus', 'mars', 'uranus', 'neptune', 'pluto']) {
    const ct = cardFacts({ id, type: 'planet' }, lang);
    assert.deepEqual(ct.f, T[lang].bodies[id].f, `${lang}.${id} short story is its own`);
    assert.deepEqual(ct.d, T[lang].bodies[id].d, `${lang}.${id} detail is its own`);
    assert.notDeepEqual(ct.f, T.en.bodies[id].f, `${lang}.${id} is not English`);
    assert.notDeepEqual(ct.d, T.en.bodies[id].d, `${lang}.${id} detail is not English`);
  }
});

test('in every language only the short story is read, never the detailed part', () => {
  for (const lang of LANGS) for (const id of ['venus', 'mars', 'jupiter', 'pluto', 'andromeda', 'universe']) {
    const ct = cardFacts({ id, type: 'planet' }, lang);
    const read = readParts({ id, type: 'planet' }, lang).join(' ');
    for (const f of ct.f) assert.ok(read.includes(f), `${lang}.${id}: short fact is read`);
    for (const d of ct.d) assert.ok(!read.includes(d), `${lang}.${id}: detail is not read`);
  }
});
