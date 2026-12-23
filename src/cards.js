// What an info card shows and what "Read to me" says. A card has two layers: a short story
// (facts) that is shown first and read aloud, and a detailed part (detail) behind "More" that is
// only read with the eyes. Generic stars, galaxies and moons have a short generic story and no
// detailed part. Nothing here needs a browser, so it is tested by tests/cards.test.mjs.
import { textFor, genericText } from './text.js';
import { fmtDist, LY } from './units.js';

// The name shown over the card and on the label: the translated body name when there is one,
// otherwise the catalogue's Chinese name in Chinese, or the English name everywhere else.
export function nameOf(obj, lang) {
  const t = textFor(lang).bodies[obj.text || obj.id];
  if (t && t.n) return t.n;
  if (lang === 'zh' && obj.zh) return obj.zh;
  return obj.en || obj.id;
}

// Everything the card shows about a body: { n, tag, f, s, d }. A body with a story of its own
// returns the language's entry (already merged with English for the growing languages); any
// other body gets the generic introduction, with its distance when it is a nearby star.
export function cardFacts(obj, lang) {
  const t = textFor(lang).bodies[obj.text || obj.id];
  if (t && Array.isArray(t.f) && t.f.length) return t;
  const extra = obj.distLy ? (obj.distLy < 100 ? fmtDist(obj.distLy * LY, lang).replace(' km', '') : null) : null;
  return { n: null, tag: '', f: genericText(obj.id, lang, nameOf(obj, lang), extra), s: [], d: [] };
}

// The detailed part shown behind "More", or an empty list when there is none.
export function detailFor(obj, lang) {
  const ct = cardFacts(obj, lang);
  return Array.isArray(ct.d) ? ct.d : [];
}

// The sentences the Read button speaks: the name, the tagline and the short story — never the
// detailed part. A generic introduction already begins with the name, so it is not said twice.
export function readParts(obj, lang) {
  const name = nameOf(obj, lang), ct = cardFacts(obj, lang);
  const facts = Array.isArray(ct.f) ? ct.f : [];
  if (ct.tag || !facts.length) return [name, ct.tag, ...facts].filter(Boolean);
  if (facts[0].startsWith(name)) return facts.filter(Boolean);
  return [name, ...facts].filter(Boolean);
}

// The same words as one string, with spaces between sentences; this is exactly what a recorded
// narration is made from (tools/build-audio.mjs) and what the browser voice reads as a fallback.
export function spokenText(obj, lang) {
  return readParts(obj, lang).join(' ');
}
