// Desktop installers: the Electron wrapper, the builder settings and the GitHub workflow must
// stay in step, and the server used inside the app must be reusable on its own.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { createConiverseServer } from '../server.mjs';

const file = (p) => new URL('../' + p, import.meta.url);
const read = (p) => readFileSync(file(p), 'utf8');

test('the reusable server serves the site from a given folder', async () => {
  const root = fileURLToPath(file('.'));
  const server = createConiverseServer(root);
  const port = await new Promise((res, rej) => {
    server.once('error', rej);
    server.listen(0, '127.0.0.1', () => res(server.address().port));
  });
  try {
    const r = await fetch(`http://127.0.0.1:${port}/`);
    assert.equal(r.status, 200);
    assert.match(await r.text(), /Coniverse/);
    assert.equal((await fetch(`http://127.0.0.1:${port}/../etc/passwd`)).status, 404);
  } finally { await new Promise((res) => server.close(res)); }
});

test('package.json defines the Electron app and installer targets', () => {
  const pkg = JSON.parse(read('package.json'));
  assert.equal(pkg.main, 'electron/main.mjs');
  assert.ok(existsSync(file('electron/main.mjs')));
  for (const s of ['electron', 'dist:mac', 'dist:win', 'dist:linux']) assert.ok(pkg.scripts[s], `missing script ${s}`);
  assert.equal(pkg.build.mac.target[0].target, 'dmg');
  assert.equal(pkg.build.win.target[0].target, 'nsis');
  assert.equal(pkg.build.linux.target[0], 'AppImage');
  assert.ok(pkg.devDependencies.electron, 'electron is not a devDependency');
  assert.ok(pkg.devDependencies['electron-builder'], 'electron-builder is not a devDependency');
  const files = pkg.build.files.join('\n');
  assert.match(files, /electron\/\*\*/);
  assert.match(files, /src\/\*\*/);
  assert.match(files, /assets\/textures/);
  assert.match(files, /assets\/music/);
  assert.match(files, /assets\/audio/, 'the Magpie narration is cleared (NVIDIA Open Model License) and ships in the installers');
  assert.match(files, /LICENSE\.md/);
  assert.match(files, /CREDITS\.md/);
  assert.match(files, /LICENSES/);
  assert.doesNotMatch(files, /tests\/|tools\//);
});

test('the Electron main process is locked down and serves over loopback only', () => {
  const main = read('electron/main.mjs');
  assert.match(main, /contextIsolation:\s*true/);
  assert.match(main, /nodeIntegration:\s*false/);
  assert.match(main, /sandbox:\s*true/);
  assert.match(main, /127\.0\.0\.1/);
  assert.match(main, /setWindowOpenHandler/);
  assert.match(main, /will-navigate/);
  assert.match(main, /setPermissionRequestHandler/);
  assert.match(main, /requestSingleInstanceLock/);
});

test('the GitHub workflow builds all three installers on their own systems', () => {
  const yml = read('.github/workflows/build-installers.yml');
  for (const part of ['macos-latest', 'windows-latest', 'ubuntu-latest', 'npm ci', 'npm test', 'upload-artifact',
    'dist:mac', 'dist:win', 'dist:linux', 'action-gh-release']) {
    assert.ok(yml.includes(part), `workflow is missing ${part}`);
  }
  assert.match(yml, /tags:|v\*/);
});

test('the README explains installing the desktop app on Windows and macOS', () => {
  const readme = read('README.md');
  for (const part of ['dmg', 'exe', 'AppImage', 'Gatekeeper', 'SmartScreen', 'npm run dist:mac', 'npm run dist:win']) {
    assert.ok(readme.includes(part), `README is missing ${part}`);
  }
});
