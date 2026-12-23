// People download Coniverse from GitHub and start it on Windows or macOS without installing
// packages. The launchers, the npm script and the README must agree on how that works.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = (p) => new URL('../' + p, import.meta.url);
const read = (p) => readFileSync(file(p), 'utf8');

test('package scripts start and serve the site without dependencies', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.type, 'module');
  assert.equal(pkg.scripts.start, 'node serve.mjs --open');
  assert.equal(pkg.scripts.serve, 'node serve.mjs');
  assert.match(pkg.scripts.test, /node --test/);
  assert.match(pkg.engines.node, />=18/);
  assert.ok(!pkg.dependencies || Object.keys(pkg.dependencies).length === 0, 'the site needs no packages');
});

test('the macOS launcher runs the server, explains a missing Node.js and stays open on error', () => {
  const script = read('start-mac.command');
  assert.match(script, /node serve\.mjs --open/);
  assert.match(script, /nodejs\.org/);
  assert.match(script, /command -v node/);
  assert.match(script, /Press Return/);
  if (process.platform !== 'win32') {
    const mode = statSync(fileURLToPath(file('start-mac.command'))).mode;
    assert.ok((mode & 0o111) !== 0, 'start-mac.command must be executable');
  }
});

test('the Windows launcher runs the server and explains a missing Node.js', () => {
  const script = read('start-windows.bat');
  assert.match(script, /node serve\.mjs --open/);
  assert.match(script, /nodejs\.org/);
  assert.match(script, /where node/i);
  assert.match(script, /pause/i);
  assert.match(script, /cd \/d "%~dp0"/i);
});

test('the README explains downloading from GitHub and running on both systems', () => {
  const readme = read('README.md');
  for (const phrase of ['GitHub', 'Download ZIP', 'Windows', 'macOS', 'start-windows.bat', 'start-mac.command',
    'node serve.mjs', 'npm start', 'http://localhost:4173', 'nodejs.org']) {
    assert.ok(readme.includes(phrase), `README is missing: ${phrase}`);
  }
});
