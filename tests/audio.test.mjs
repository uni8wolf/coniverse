// Recorded narration: which file belongs to a card in a language, and that every file the site
// asks for exists and was recorded from the same words the card shows.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { BODIES } from '../src/bodies.js';
import { LANGS } from '../src/text.js';
import { audioLang, audioPath, storyObjects, VOICES, SPEAKERS, RATE } from '../src/audio.js';
import { spokenText } from '../src/cards.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const sha1 = (s) => createHash('sha1').update(s).digest('hex');

test('every language has its own recording for translated stories and generic introductions', () => {
  assert.equal(audioLang({ id: 'sun' }, 'zh'), 'zh');
  assert.equal(audioPath({ id: 'sun' }, 'zh'), 'assets/audio/zh/sun.mp3');
  assert.equal(audioLang({ id: 'sun' }, 'de'), 'de', 'German has its own Sun story');
  assert.equal(audioLang({ id: 'venus' }, 'de'), 'de', 'German has its own Venus story');
  assert.equal(audioPath({ id: 'venus' }, 'de'), 'assets/audio/de/venus.mp3');
  assert.equal(audioPath({ id: 'phobos' }, 'ja'), 'assets/audio/ja/phobos.mp3', 'generic moons speak the page language');
  const star = { id: 's12345', type: 'star', en: 'Test Star', zh: '测试星' };
  assert.equal(audioPath(star, 'zh'), 'assets/audio/zh/s12345.mp3');
  assert.equal(audioPath({ id: 's5386', text: 'proxima' }, 'ja'), 'assets/audio/ja/s5386.mp3', 'a named star is keyed by its catalogue entry (proxima) but filed under its object id');
});

test('a Magpie speaker is chosen for each of the seven languages and damaged input gives no path', () => {
  for (const lang of LANGS) {
    assert.equal(typeof VOICES[lang], 'string');
    assert.notEqual(SPEAKERS[VOICES[lang]], undefined, `${lang} uses a Magpie speaker that exists (${VOICES[lang]})`);
  }
  assert.equal(VOICES.en, 'Aria', 'English is narrated by Aria, as chosen on 2026-12-23');
  assert.equal(RATE, null, 'Magpie has no rate control; the manifest records null instead of an Edge percent');
  assert.equal(audioPath(null, 'zh'), '');
  assert.equal(audioPath({}, 'zh'), '');
  assert.equal(audioLang({ id: 'sun' }, 'xx'), 'en', 'an unknown language falls back to English');
});

test('every card has a recorded narration file whose words match what the card says', () => {
  const manifest = JSON.parse(readFileSync(join(root, 'assets/audio/manifest.json'), 'utf8'));
  const starNames = JSON.parse(readFileSync(join(root, 'data/star-names.json'), 'utf8'));
  const galaxyNames = JSON.parse(readFileSync(join(root, 'data/galaxy-names.json'), 'utf8'));
  const objects = storyObjects(BODIES, starNames, galaxyNames);
  assert.ok(objects.length > 100, `the whole site is covered (${objects.length} objects)`);
  const seen = new Set();
  for (const obj of objects) for (const lang of LANGS) {
    const path = audioPath(obj, lang);
    assert.equal(audioLang(obj, lang), lang, `${obj.id} in ${lang} speaks ${lang}, not a fallback`);
    assert.equal(path, `assets/audio/${lang}/${obj.id}.mp3`);
    if (seen.has(path)) continue;
    seen.add(path);
    const entry = manifest.files[path];
    assert.ok(entry, `the manifest lists ${path}`);
    assert.equal(entry.text, sha1(spokenText(obj, lang)), `${path} was recorded from the card's current words`);
    const file = join(root, path);
    assert.ok(existsSync(file), `${path} exists`);
    assert.equal(statSync(file).size, entry.bytes, `${path} is whole`);
    assert.ok(entry.bytes > 500, `${path} is not empty`);
  }
  for (const lang of Object.keys(manifest.voices)) assert.equal(manifest.voices[lang], VOICES[lang]);
  assert.equal(manifest.rate, RATE);
});
