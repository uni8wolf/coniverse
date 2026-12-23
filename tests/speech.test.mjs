// Reading text aloud: cutting it into pieces the speech engine does not stumble over, and
// picking the best voice the browser offers. Nothing here needs a browser, so it is tested.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chunks, pickVoice } from '../src/speech.js';

test('the story is cut at sentence ends, punctuation kept', () => {
  const t = '太阳是一颗恒星。它非常非常大！还有别的吗？有，很多。';
  assert.deepEqual(chunks(t), ['太阳是一颗恒星。', '它非常非常大！', '还有别的吗？', '有，很多。']);
});

test('English sentences are cut too, and the final piece without a mark is kept', () => {
  assert.deepEqual(chunks('A star is a ball of gas. It shines!'),
    ['A star is a ball of gas.', 'It shines!']);
  assert.deepEqual(chunks('no marks here at all'), ['no marks here at all']);
});

test('a piece longer than the limit is split again at a comma, then anywhere', () => {
  const long = '这一句很长，'.repeat(30) + '结束。'; // 210 chars, no long sentence
  const parts = chunks(long, 180);
  assert.ok(parts.every((p) => p.length <= 180), 'every piece within the limit');
  assert.equal(parts.join(''), long, 'no word lost');
  const hard = 'x'.repeat(300);
  assert.deepEqual(chunks(hard, 180).length, 2, 'a run with no comma is cut in two');
});

test('the best voice for a language wins: a reliable local voice over a network one', () => {
  const voices = [
    { name: 'Daniel', lang: 'en-GB', localService: false },
    { name: 'Ting-Ting', lang: 'zh-CN', localService: true },
    { name: 'Google 普通话（中国大陆）', lang: 'zh-CN', localService: false },
    { name: 'Yu-shu', lang: 'zh-TW', localService: true },
  ];
  assert.equal(pickVoice(voices, 'zh').name, 'Ting-Ting',
    'the local voice wins: a network voice cannot load where the network forbids it and fails silently');
  assert.equal(pickVoice(voices, 'en').name, 'Daniel');
  assert.equal(pickVoice(voices, 'fr'), null, 'no French voice offered');
});

test('damaged input never breaks the choice', () => {
  assert.equal(pickVoice([], 'zh'), null);
  assert.equal(pickVoice(null, 'zh'), null);
  assert.equal(pickVoice([{ name: '', lang: 12, localService: 'yes' }], 'zh'), null);
  assert.deepEqual(chunks(''), []);
  assert.deepEqual(chunks(null), []);
});
