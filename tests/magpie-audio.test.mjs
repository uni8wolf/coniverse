// The Magpie narration builder: the task list it records from, which files it (re)records,
// and how the manifest is pruned. Pure logic — no GPU, no model, no network.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { buildTasks, planTodo, pruneManifest, stalePaths, MAGPIE_LANG, sha1 } from '../tools/magpie-common.mjs';
import { LANGS } from '../src/text.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

test('the task list covers every world in every language with the paths the site plays', () => {
  const tasks = buildTasks(root);
  assert.ok(tasks.size > 700, `every world times every language (${tasks.size} recordings)`);
  for (const [path, t] of tasks) {
    assert.match(path, /^assets\/audio\/(zh|en|ja|de|es|fr|ar)\/[\w-]+\.mp3$/, `${path} is a narration path`);
    assert.equal(path, `assets/audio/${t.lang}/${t.id}.mp3`, `${path} files under its language`);
    assert.equal(typeof t.text, 'string');
    assert.ok(t.text.length > 10, `${path} has real words to speak`);
    assert.equal(t.hash, sha1(t.text), `${path} carries the hash of the words it speaks`);
    assert.ok(LANGS.includes(t.lang), `${t.lang} is one of the seven site languages`);
    assert.equal(typeof t.speakerIdx, 'number', `${path} names a Magpie speaker index`);
  }
});

test('the site languages map to the Magpie locale codes the model expects', () => {
  assert.equal(MAGPIE_LANG.ar, 'ar-SA', 'Arabic must use ar-SA: bare "ar" silently speaks English tokens');
  assert.equal(MAGPIE_LANG.zh, 'zh');
  assert.equal(MAGPIE_LANG.ja, 'ja');
  assert.equal(MAGPIE_LANG.en, 'en');
  for (const lang of LANGS) assert.equal(typeof MAGPIE_LANG[lang], 'string', `${lang} has a Magpie locale`);
});

test('planTodo records only what is missing, changed, or forced', () => {
  const tmp = join(root, 'tests/.tmp-magpie');
  mkdirSync(tmp, { recursive: true });
  const file = join(tmp, 'sample.mp3');
  writeFileSync(file, 'x'.repeat(1000));
  const tasks = new Map([['tests/.tmp-magpie/sample.mp3', { path: 'tests/.tmp-magpie/sample.mp3', lang: 'en', id: 'sample', text: 'hello', hash: sha1('hello'), voice: 'Aria', speakerIdx: 0 }]]);
  const good = { files: { 'tests/.tmp-magpie/sample.mp3': { text: sha1('hello'), bytes: 1000, voice: 'Aria' } } };

  assert.deepEqual(planTodo(tasks, good, root, false), [], 'up to date: nothing to record');
  assert.equal(planTodo(tasks, good, root, true).length, 1, '--force records again');
  assert.equal(planTodo(tasks, { files: {} }, root, false).length, 1, 'no manifest entry: record');
  const changed = { files: { 'tests/.tmp-magpie/sample.mp3': { text: sha1('other words'), bytes: 1000, voice: 'Aria' } } };
  assert.equal(planTodo(tasks, changed, root, false).length, 1, 'words changed: record');
  const otherVoice = { files: { 'tests/.tmp-magpie/sample.mp3': { text: sha1('hello'), bytes: 1000, voice: 'Jason' } } };
  assert.equal(planTodo(tasks, otherVoice, root, false).length, 1, 'speaker changed: record');
  const noVoice = { files: { 'tests/.tmp-magpie/sample.mp3': { text: sha1('hello'), bytes: 1000 } } };
  assert.equal(planTodo(tasks, noVoice, root, false).length, 1, 'a manifest entry with no voice (Edge era) is re-recorded');
  const wrongBytes = { files: { 'tests/.tmp-magpie/sample.mp3': { text: sha1('hello'), bytes: 999 } } };
  assert.equal(planTodo(tasks, wrongBytes, root, false).length, 1, 'file size differs from manifest: record');
  rmSync(tmp, { recursive: true, force: true });
});

test('pruneManifest keeps only paths that are still tasks', () => {
  const tasks = new Map([['assets/audio/en/sun.mp3', { path: 'assets/audio/en/sun.mp3' }]]);
  const kept = pruneManifest(tasks, { files: { 'assets/audio/en/sun.mp3': { text: 'a', bytes: 1 }, 'assets/audio/en/gone.mp3': { text: 'b', bytes: 2 } } });
  assert.deepEqual(Object.keys(kept.files), ['assets/audio/en/sun.mp3'], 'the vanished world is dropped from the manifest');
  assert.deepEqual(stalePaths(tasks, { files: { 'assets/audio/en/gone.mp3': {} } }), ['assets/audio/en/gone.mp3'], 'stalePaths names the orphaned entry');
});
