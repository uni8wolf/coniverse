// The GitHub Pages deployment must ship every file the site loads, and the site must keep using
// relative addresses so it works from the Pages subpath (https://<user>.github.io/coniverse/).
import { test } from 'node:test';
import { readdirSync, existsSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const file = (p) => new URL('../' + p, import.meta.url);
const read = (p) => readFileSync(file(p), 'utf8');

// What a visitor's browser needs after the installer is gone: the page, its stylesheet,
// the module code, the data files, the textures and sounds, and the 3D engine.
const NEEDED = ['index.html', 'style.css', 'src', 'data', 'assets', 'vendor'];

test('the deploy workflow packages every part of the site', () => {
  assert.ok(existsSync(file('.github/workflows/deploy.yml')), '.github/workflows/deploy.yml is missing');
  const wf = read('.github/workflows/deploy.yml');
  assert.match(wf, /deploy-pages/, 'the workflow must deploy a Pages artifact');
  for (const part of NEEDED) {
    assert.match(wf, new RegExp(`(^|[^\\w-])${part.replace('.', '\\.')}(?![\\w-])`, 'm'),
      `the workflow's packaging step does not mention ${part}`);
  }
});

test('every file the page asks for exists in the repository', () => {
  const html = read('index.html');
  // src="..." and href="..." that are not data: URIs or #links must be real files.
  for (const [, url] of html.matchAll(/\b(?:src|href)="(?!data:|#)([^"]+)"/g)) {
    assert.ok(existsSync(file(url)), `index.html points at ${url}, which does not exist`);
  }
  for (const part of ['src', 'data', 'assets/audio', 'assets/music', 'assets/textures', 'vendor']) {
    assert.ok(existsSync(file(part)) && readdirSync(file(part)).length > 0, `${part} is missing or empty`);
  }
});

test('the site uses only relative addresses, so it works from the Pages subpath', () => {
  const html = read('index.html');
  for (const [, url] of html.matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    assert.doesNotMatch(url, /^\/(?!\/)/, `index.html uses the absolute address ${url}`);
  }
  for (const f of readdirSync(file('src'))) {
    if (!f.endsWith('.js')) continue;
    const code = read('src/' + f);
    // A leading slash inside a string would resolve against the domain root, not /coniverse/.
    const bad = code.match(/['"`]\/(?:data|assets|vendor|src)\//);
    assert.equal(bad, null, `src/${f} uses an absolute address: ${bad && bad[0]}`);
  }
});
