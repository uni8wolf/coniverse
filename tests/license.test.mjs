// The project's split licences, its credits, and the AI-assistance note must stay in step with
// the code and with the credits shown in the site's seven languages. The shipped text may say
// that AI helped write the code, but it names no tools and describes no workflow: the notes on
// how the project is built stay in the developer's local files. It never mentions where the
// idea for the project came from.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { T, LANGS } from '../src/text.js';

const file = (p) => new URL('../' + p, import.meta.url);
const read = (p) => readFileSync(file(p), 'utf8');

// How each language names the AI that helped write the code.
const aiTerms = { zh: 'AI', en: /\bAI\b/, ja: 'AI', de: /\bKI\b/, es: /\bIA\b/, fr: /\bIA\b/, ar: 'الذكاء الاصطناعي' };

test('the project ships the split licence files and the credits', () => {
  for (const f of ['LICENSE.md', 'CREDITS.md', 'LICENSES/MIT.txt', 'LICENSES/MIT-three.js.txt',
    'LICENSES/BSD-3-Clause-d3-celestial.txt', 'LICENSES/CC-BY-4.0.txt', 'LICENSES/CC-BY-SA-4.0.txt']) {
    assert.ok(existsSync(file(f)), `${f} is missing`);
  }
  const lic = read('LICENSE.md');
  for (const part of ['MIT', 'CC BY 4.0', 'CC BY-SA 4.0', 'BSD-3-Clause', 'assets/audio']) assert.ok(lic.includes(part), `LICENSE.md is missing ${part}`);
  assert.match(lic, /\bAI\b|الذكاء الاصطناعي/, 'LICENSE.md must note the AI-written code');
  const readme = read('README.md');
  assert.match(readme, /LICENSE\.md/);
  assert.match(readme, /CREDITS\.md/);
});

test('the shipped documents name the AI help without describing how it was used', () => {
  for (const p of ['README.md', 'README.zh-CN.md', 'LICENSE.md', 'CREDITS.md']) {
    const t = read(p);
    assert.ok(!/cocosmos/i.test(t), `${p} mentions Cocosmos`);
    // Workflow words: if any of these appear near AI, the text is telling how, not just that.
    for (const m of t.matchAll(/.{0,60}\b(?:AI|KI|IA)\b.{0,60}|.{0,60}الذكاء الاصطناعي.{0,60}/gi)) {
      assert.ok(!/claude|codex|copilot|cursor|prompt|session|assistant file|CLAUDE\.md/i.test(m[0]),
        `${p} describes how the AI was used: …${m[0].replace(/\n/g, ' ')}…`);
    }
  }
});

test('every language credits the code licence and AI assistance', () => {
  for (const lang of LANGS) {
    const body = T[lang].creditBody;
    assert.ok(body.includes('MIT'), `${lang} credits do not mention MIT`);
    assert.ok(body.includes('CC BY 4.0'), `${lang} credits do not mention CC BY 4.0`);
    assert.ok(body.includes('CC BY-SA 4.0'), `${lang} credits do not mention CC BY-SA 4.0`);
    const ai = aiTerms[lang];
    const hit = typeof ai === 'string' ? body.includes(ai) : ai.test(body);
    assert.ok(hit, `${lang} credits do not mention AI assistance`);
    assert.ok(!/claude|codex|copilot|prompt|session/i.test(body), `${lang} credits name a tool or workflow`);
  }
});
