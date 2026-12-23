// The browser helpers drive Chrome headless. Which GPU flags Chrome is launched with decides
// whether the site renders in milliseconds or in seconds: software rendering (SwiftShader) can
// take seconds per frame, and then every browser command starves behind the drawing loop. These
// tests pin the choice of flags per platform, without opening a browser.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gpuFlags } from '../tools/browser.mjs';

test('Linux uses the real GPU through Vulkan, not forced software rendering', () => {
  const f = gpuFlags('linux');
  assert.ok(f.includes('--use-angle=vulkan'), 'should ask for the Vulkan backend');
  assert.ok(f.includes('--ignore-gpu-blocklist'), 'should unblock the machine GPU');
  assert.ok(!f.includes('--disable-gpu'), 'must not switch the GPU off');
  assert.ok(!f.includes('--use-angle=swiftshader'), 'must not force software rendering');
});

test('macOS keeps the software renderer that is known to work there', () => {
  const f = gpuFlags('darwin');
  assert.ok(f.includes('--use-angle=swiftshader'), 'should use SwiftShader as before');
});

test('CHROME_FLAGS replaces the whole set, for machines that need something else', () => {
  process.env.CHROME_FLAGS = ' --use-angle=swiftshader --enable-unsafe-swiftshader ';
  try {
    assert.deepEqual(gpuFlags('linux'), ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']);
    assert.deepEqual(gpuFlags('darwin'), ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']);
  } finally {
    delete process.env.CHROME_FLAGS;
  }
});
