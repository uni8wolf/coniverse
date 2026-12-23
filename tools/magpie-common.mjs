// Shared logic for the Magpie narration builder: the task list it records from, the decision of
// what needs (re)recording, and manifest pruning. Pure Node — no GPU, no model, no network — so
// tests/magpie-audio.test.mjs can exercise all of it without the venv.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { BODIES } from '../src/bodies.js';
import { LANGS } from '../src/text.js';
import { spokenText } from '../src/cards.js';
import { audioPath, audioLang, storyObjects, VOICES, SPEAKERS } from '../src/audio.js';

export const sha1 = (s) => createHash('sha1').update(s).digest('hex');

// Magpie locale codes are not the site's two-letter codes everywhere: bare 'ar' silently falls
// back to the English tokenizer and every Arabic character is dropped, so Arabic must be 'ar-SA'.
export const MAGPIE_LANG = { zh: 'zh', en: 'en', ja: 'ja', de: 'de', es: 'es', fr: 'fr', ar: 'ar-SA' };

// Every world that has a card, in every language the site speaks: one recording per
// assets/audio/<lang>/<id>.mp3. Same task list the page reads back through audioPath().
export function buildTasks(root) {
  const read = (p) => JSON.parse(readFileSync(join(root, p), 'utf8'));
  const objects = storyObjects(BODIES, read('data/star-names.json'), read('data/galaxy-names.json'));
  const tasks = new Map();
  for (const obj of objects) for (const lang of LANGS) {
    const path = audioPath(obj, lang), al = audioLang(obj, lang);
    const text = spokenText(obj, lang);
    const prev = tasks.get(path);
    if (prev && prev.text !== text) throw new Error(`${path} would be recorded from two different texts`);
    if (!prev) {
      const speakerIdx = SPEAKERS[VOICES[al]];
      if (speakerIdx === undefined) throw new Error(`no Magpie speaker chosen for ${al} (${path})`);
      tasks.set(path, { path, lang: al, id: obj.id, text, hash: sha1(text), voice: VOICES[al], speakerIdx });
    }
  }
  return tasks;
}

// Which tasks must be recorded: missing or changed words, a missing or size-mismatched file, a
// different speaker than the one recorded (an entry without a voice, e.g. from the Edge era,
// counts as different), or everything when --force.
export function planTodo(tasks, manifest, root, force) {
  return [...tasks.values()].filter((t) => {
    const file = join(root, t.path), old = manifest.files && manifest.files[t.path];
    return force || !old || old.text !== t.hash || old.voice !== t.voice || !existsSync(file) || statSync(file).size !== old.bytes;
  });
}

// Manifest paths that no longer belong to a card (a world was renamed or removed).
export function stalePaths(tasks, manifest) {
  return Object.keys(manifest.files || {}).filter((p) => !tasks.has(p));
}

// Drop manifest entries for worlds that no longer exist, so the manifest never lists a
// recording the page can no longer ask for.
export function pruneManifest(tasks, manifest) {
  const files = {};
  for (const path of [...tasks.keys()].sort()) if (manifest.files[path]) files[path] = manifest.files[path];
  return { ...manifest, files };
}
