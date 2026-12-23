// The project's split licences and its credits must stay in step with the code and with the
// credits shown in the site's seven languages. The credit text names the licence of every part,
// and it does not mention how the code was written or where the idea came from: those notes live
// only in the developer's local files and must not ship.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { T, LANGS } from '../src/text.js';

const file = (p) => new URL('../' + p, import.meta.url);
const read = (p) => readFileSync(file(p), 'utf8');

// Every way the shipped text may name a code-writing assistant or the project that inspired it.
const aiTerms = { zh: 'AI', en: /\bAI\b/, ja: 'AI', de: /\bKI\b/, es: /\bIA\b/, fr: /\bIA\b/, ar: 'الذكاء الاصطناعي' };

test('the project ships the split licence files and the credits', () => {
  for (const f of ['LICENSE.md', 'CREDITS.md', 'LICENSES/MIT.txt', 'LICENSES/MIT-three.js.txt',
    'LICENSES/BSD-3-Clause-d3-celestial.txt', 'LICENSES/CC-BY-4.0.txt', 'LICENSES/CC-BY-SA-4.0.txt']) {
    assert.ok(existsSync(file(f)), `${f} is missing`);
  }
  const lic = read('LICENSE.md');
  for (const part of ['MIT', 'CC BY 4.0', 'CC BY-SA 4.0', 'BSD-3-Clause', 'assets/audio']) assert.ok(lic.includes(part), `LICENSE.md is missing ${part}`);
  const readme = read('README.md');
  assert.match(readme, /LICENSE\.md/);
  assert.match(readme, /CREDITS\.md/);
});

test('the shipped documents and credits stay private about tools and inspiration', () => {
  for (const p of ['README.md', 'README.zh-CN.md', 'LICENSE.md', 'CREDITS.md']) {
    assert.ok(!/\bAI\b|الذكاء الاصطناعي/i.test(read(p)), `${p} still mentions AI`);
    assert.ok(!/cocosmos/i.test(read(p)), `${p} still mentions Cocosmos`);
  }
});

test('every language credits the licence of every part, and nothing else', () => {
  for (const lang of LANGS) {
    const body = T[lang].creditBody;
    assert.ok(body.includes('MIT'), `${lang} credits do not mention MIT`);
    assert.ok(body.includes('CC BY 4.0'), `${lang} credits do not mention CC BY 4.0`);
    assert.ok(body.includes('CC BY-SA 4.0'), `${lang} credits do not mention CC BY-SA 4.0`);
    const ai = aiTerms[lang];
    const hit = typeof ai === 'string' ? body.includes(ai) : ai.test(body);
    assert.ok(!hit, `${lang} credits still mention AI assistance`);
  }
});
