// Chinese names in the built data files are Simplified Chinese: the constellation names come from
// d3-celestial in Traditional Chinese, so they are converted when the data is built and must not
// slip back into the labels.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f) => JSON.parse(readFileSync(new URL('../data/' + f, import.meta.url), 'utf8'));
const traditional = '寶鷹壇獵馬鯨圓鴿髮烏鴉劍魚爐雙鶴時鐘長蠍獅貓顯蒼蠅鳳繪羅網規儀遠鏡處飛搖';
const hasTraditional = (s) => [...String(s || '')].filter((ch) => traditional.includes(ch));

test('constellation names are in Simplified Chinese', () => {
  const cons = read('constellations.json');
  assert.ok(cons.length >= 88, 'the constellation catalogue is complete');
  for (const c of cons) assert.deepEqual(hasTraditional(c.zh), [], `${c.en}: ${c.zh}`);
  assert.equal(cons.find((c) => c.id === 'Sex').zh, '六分仪座');
});

test('star names are in Simplified Chinese', () => {
  for (const s of read('star-names.json')) assert.deepEqual(hasTraditional(s.zh), [], `${s.en}: ${s.zh}`);
});
