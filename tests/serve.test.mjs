// The little file server must refuse what it should refuse and say so plainly when it cannot start.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { createServer } from 'node:net';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('../', import.meta.url));
const freePort = () => new Promise((res) => { const s = createServer(); s.listen(0, '127.0.0.1', () => { const p = s.address().port; s.close(() => res(p)); }); });
const start = (port) => new Promise((res) => {
  const p = spawn(process.execPath, ['serve.mjs', String(port)], { cwd: ROOT });
  let out = ''; p.stdout.on('data', (d) => { out += d; if (/running/.test(out)) res(p); });
  p.stderr.on('data', (d) => { out += d; });
  p.exit = () => { out = ''; return out; };
  p.out = () => out;
});
const get = async (port, path, method = 'GET') => { const r = await fetch(`http://127.0.0.1:${port}${path}`, { method }); const t = await r.text(); return { status: r.status, type: r.headers.get('content-type'), body: t }; };

test('the server serves the site with the right types and refuses what is outside it', async () => {
  const port = await freePort(), p = await start(port);
  try {
    const page = await get(port, '/');
    assert.equal(page.status, 200); assert.match(page.type, /text\/html/); assert.match(page.body, /Coniverse/);
    assert.match((await get(port, '/src/main.js')).type, /javascript/);
    assert.match((await get(port, '/style.css')).type, /text\/css/);
    assert.match((await get(port, '/data/stars.bin')).type, /octet-stream/);
    assert.match((await get(port, '/assets/textures/2k_sun.jpg')).type, /image\/jpeg/);
    const missing = await get(port, '/no/such/file.png');
    assert.equal(missing.status, 404); assert.equal(missing.body, 'Not found');
    assert.equal((await get(port, '/..%2f..%2f..%2fetc/passwd')).status, 403); // outside the folder: never a file
    assert.ok(!/root:/.test((await get(port, '/..%2f..%2f..%2fetc/passwd')).body));
    const head = await fetch(`http://127.0.0.1:${port}/`, { method: 'HEAD' });
    assert.equal(head.status, 200); assert.equal(await head.text(), '');
  } finally { p.kill(); }
});
test('--open works with a port and still starts the server when opening is turned off', async () => {
  const port = await freePort();
  const p = spawn(process.execPath, ['serve.mjs', '--open', String(port)], { cwd: ROOT, env: { ...process.env, CONIVERSE_NO_OPEN: '1' } });
  let out = '';
  await new Promise((res, rej) => {
    p.stdout.on('data', (d) => { out += d; if (/running/.test(out)) res(); });
    p.stderr.on('data', (d) => { out += d; });
    p.on('exit', (code) => rej(new Error('server exited early: ' + code + ' ' + out)));
  });
  try {
    assert.match((await get(port, '/')).body, /Coniverse/);
  } finally { p.kill(); }
});
test('--open asks the operating system to open the site', { skip: process.platform !== 'darwin' }, async () => {
  const { mkdtempSync, writeFileSync, readFileSync, chmodSync, existsSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const dir = mkdtempSync(join(tmpdir(), 'coniverse-open-')), marker = join(dir, 'opened.txt'), fake = join(dir, 'open');
  writeFileSync(fake, `#!/bin/sh\nprintf "%s" "$1" > "${marker}"\n`);
  chmodSync(fake, 0o755);
  const port = await freePort();
  const p = spawn(process.execPath, ['serve.mjs', String(port), '--open'], { cwd: ROOT, env: { ...process.env, PATH: dir + ':' + process.env.PATH, CONIVERSE_NO_OPEN: '' } });
  let out = '';
  await new Promise((res, rej) => {
    p.stdout.on('data', (d) => { out += d; if (/running/.test(out)) res(); });
    p.stderr.on('data', (d) => { out += d; });
    p.on('exit', (code) => rej(new Error('server exited early: ' + code + ' ' + out)));
  });
  try {
    for (let i = 0; i < 40 && !existsSync(marker); i++) await new Promise((r) => setTimeout(r, 50));
    assert.equal(existsSync(marker), true, 'the browser was not asked to open');
    assert.equal(readFileSync(marker, 'utf8'), `http://localhost:${port}`);
  } finally { p.kill(); }
});
test('a bad port gives a clear message instead of a stack trace', async () => {
  const p = spawn(process.execPath, ['serve.mjs', 'not-a-port'], { cwd: ROOT });
  let out = ''; p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; });
  const code = await new Promise((res) => p.on('exit', res));
  assert.equal(code, 1);
  assert.match(out, /port/i);
  assert.doesNotMatch(out, /at .*\.mjs/);
});
test('a port that is already taken gives a clear message instead of a stack trace', async () => {
  const port = await freePort(), first = await start(port), second = spawn(process.execPath, ['serve.mjs', String(port)], { cwd: ROOT });
  let out = ''; second.stdout.on('data', (d) => { out += d; }); second.stderr.on('data', (d) => { out += d; });
  const code = await new Promise((res) => second.on('exit', res));
  first.kill();
  assert.equal(code, 1);
  assert.match(out, new RegExp(String(port)));
  assert.match(out, /already/i);
  assert.doesNotMatch(out, /at .*\.mjs/);
});
