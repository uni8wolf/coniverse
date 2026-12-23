// Every language tells every story in full (short and detailed), in the same structure, with
// English as the fallback if a future translation is ever missing something.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { T, textFor, LANGS } from '../src/text.js';

const keys = (o) => Object.keys(o).sort();
for (const lang of ['zh', 'en']) {
  test(`${lang} has the same interface keys as the other reference language`, () => {
    const other = lang === 'zh' ? 'en' : 'zh';
    assert.deepEqual(keys(T[lang]).filter((k) => k !== 'bodies'), keys(T[other]).filter((k) => k !== 'bodies'));
    assert.deepEqual(keys(T[lang].bodies), keys(T[other].bodies));
  });
}
test('every zh and en body entry is either a story with facts or marked as a generic moon', () => {
  for (const lang of ['zh', 'en']) for (const [id, b] of Object.entries(T[lang].bodies)) {
    const story = Array.isArray(b.f) && b.f.length > 0 && b.f.every((s) => typeof s === 'string' && s.length > 0);
    assert.ok(story || b.generic === 'moon', `${lang}.${id} has no story`);
    assert.ok(typeof b.n === 'string' && b.n.length > 0, `${lang}.${id} has no name`);
  }
});
test('every story has a detailed part too, in both reference languages', () => {
  for (const lang of ['zh', 'en']) for (const [id, b] of Object.entries(T[lang].bodies)) {
    if (!Array.isArray(b.f)) continue;
    assert.ok(Array.isArray(b.d) && b.d.length > 0 && b.d.every((s) => typeof s === 'string' && s.length > 0), `${lang}.${id} has no detailed part`);
  }
});
test('a growing language gets the detailed part through textFor whenever it has a story', () => {
  for (const lang of ['ja', 'de', 'es', 'fr', 'ar']) for (const [id, b] of Object.entries(textFor(lang).bodies)) {
    if (!Array.isArray(b.f)) continue;
    assert.ok(Array.isArray(b.d) && b.d.length > 0 && b.d.every((s) => typeof s === 'string' && s.length > 0), `${lang}.${id} has no detailed part after the merge`);
  }
});
test('a story in one reference language covers the same body in the other', () => {
  for (const [id, b] of Object.entries(T.zh.bodies)) {
    assert.ok(T.en.bodies[id], `en is missing ${id}`);
    if (Array.isArray(b.f)) assert.ok(Array.isArray(T.en.bodies[id].f), `en.${id} has no story`);
  }
});

// --- the five growing languages: ja, de, es, fr, ar

test('all seven languages tell every story, in both layers, with a name and a tagline', () => {
  const authored = Object.keys(T.en.bodies).filter((id) => Array.isArray(T.en.bodies[id].f));
  assert.ok(authored.length >= 54, `every authored body is checked (${authored.length})`);
  for (const lang of LANGS) for (const id of authored) {
    const b = T[lang].bodies[id];
    assert.ok(b, `${lang} is missing ${id}`);
    assert.ok(typeof b.n === 'string' && b.n.length > 0, `${lang}.${id} has no name`);
    assert.ok(typeof b.tag === 'string' && b.tag.length > 0, `${lang}.${id} has no tagline`);
    assert.ok(Array.isArray(b.f) && b.f.length > 0 && b.f.every((s) => typeof s === 'string' && s.length > 0), `${lang}.${id} has no short story`);
    assert.ok(Array.isArray(b.d) && b.d.length > 0 && b.d.every((s) => typeof s === 'string' && s.length > 0), `${lang}.${id} has no detailed part`);
    if (lang !== 'en') {
      assert.notDeepEqual(b.f, T.en.bodies[id].f, `${lang}.${id} short story is translated, not English`);
      assert.notDeepEqual(b.d, T.en.bodies[id].d, `${lang}.${id} detail is translated, not English`);
    }
  }
});

test('the twelve minor moons have a name in every language', () => {
  const moons = ['phobos', 'deimos', 'enceladus', 'mimas', 'tethys', 'dione', 'rhea', 'titania', 'oberon', 'ariel', 'umbriel', 'proteus'];
  for (const lang of LANGS) for (const id of moons) {
    const b = T[lang].bodies[id];
    assert.ok(b && typeof b.n === 'string' && b.n.length > 0, `${lang}.${id} has no name`);
    assert.equal(b.generic, 'moon', `${lang}.${id} is still a generic moon`);
  }
});

test('the five other languages use only keys the reference languages know', () => {
  for (const lang of ['ja', 'de', 'es', 'fr', 'ar']) {
    const known = keys(T.zh).filter((k) => k !== 'bodies');
    const extra = keys(T[lang]).filter((k) => k !== 'bodies' && !known.includes(k));
    assert.deepEqual(extra, [], `${lang} has unknown keys: ${extra.join(', ')}`);
    for (const id of Object.keys(T[lang].bodies || {})) assert.ok(T.zh.bodies[id], `${lang}.${id} is no known body`);
  }
});
test('every entry a growing language has is whole: a name, and a story only with facts', () => {
  for (const lang of ['ja', 'de', 'es', 'fr', 'ar']) for (const [id, b] of Object.entries(T[lang].bodies || {})) {
    assert.ok(typeof b.n === 'string' && b.n.length > 0, `${lang}.${id} has no name`);
    if (b.f !== undefined) {
      const story = Array.isArray(b.f) && b.f.length > 0 && b.f.every((s) => typeof s === 'string' && s.length > 0);
      assert.ok(story || b.generic === 'moon', `${lang}.${id} has neither story nor generic mark`);
    }
  }
});
test('textFor merges a growing language over English, with no holes', () => {
  for (const lang of ['ja', 'de', 'es', 'fr', 'ar']) {
    const t = textFor(lang);
    assert.deepEqual(keys(t).filter((k) => k !== 'bodies'), keys(T.en).filter((k) => k !== 'bodies'), `${lang} falls back to a full interface`);
    assert.deepEqual(keys(t.bodies), keys(T.en.bodies), `${lang} falls back to every body`);
    for (const [id, b] of Object.entries(t.bodies)) {
      assert.ok(typeof b.n === 'string' && b.n.length > 0, `${lang}.${id} has no name after the merge`);
      if (Array.isArray(b.f)) assert.ok(b.f.length > 0 && b.f.every((s) => typeof s === 'string' && s.length > 0), `${lang}.${id} has a broken story after the merge`);
    }
  }
});
test('an unknown language falls back to plain English', () => {
  const t = textFor('xx');
  assert.equal(t.home, T.en.home);
  assert.equal(t.bodies.earth.n, 'Earth');
  assert.equal(textFor('zh').brand, T.zh.brand);
  assert.equal(textFor('en').brand, T.en.brand);
});
test('the language list is what the interface offers, in order', () => {
  assert.deepEqual(LANGS, ['zh', 'en', 'ja', 'de', 'es', 'fr', 'ar']);
});
