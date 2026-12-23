// Shared driver for the developer helpers: opens the site in headless Chrome through its
// debugging port and waits until the site reports that it has finished loading.
// Usage: const b = await openBrowser(); const r = await b.goto('at=earth&L=4.95'); await b.close();
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';

// First existing browser wins; override with CHROME=/path/to/browser.
const CHROME_CANDIDATES = [
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', // macOS
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/snap/bin/chromium', // Linux
];
const CHROME = process.env.CHROME || CHROME_CANDIDATES.find(existsSync) || CHROME_CANDIDATES[0];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Which GPU flags Chrome is launched with decides whether a frame takes milliseconds or seconds.
// Software rendering (SwiftShader) can take seconds per frame, and then every browser command
// waits behind the drawing loop until the helpers give up. On Linux the real GPU is used through
// the Vulkan backend instead; on macOS the software renderer is kept, where it is known to work.
// A machine that needs something else can override the whole set with CHROME_FLAGS.
export function gpuFlags(platform = process.platform) {
  if (process.env.CHROME_FLAGS !== undefined) return process.env.CHROME_FLAGS.split(' ').filter((f) => f);
  return platform === 'linux'
    ? ['--use-angle=vulkan', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader']
    : ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-gpu'];
}

export async function openBrowser({ width = 1280, height = 800 } = {}) {
  const port = 9400 + Math.floor(Math.random() * 500), phone = width < 500;
  const chrome = spawn(CHROME, ['--headless=new', '--hide-scrollbars', `--user-data-dir=${process.env.TMPDIR || '/tmp'}/coniverse_shot_${port}`,
    ...gpuFlags(), '--enable-logging=stderr', '--v=0',
    '--autoplay-policy=no-user-gesture-required',
    `--remote-debugging-port=${port}`, `--window-size=${Math.max(width, 900)},${Math.max(height, 900)}`, 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  let stderr = '';
  const exited = new Promise((res) => { chrome.once('exit', res); chrome.once('error', (e) => { stderr += '\nCHROME_MISSING ' + e.message; res(1); }); });
  chrome.stderr.on('data', (d) => { stderr += d; });

  let page = null;
  for (let i = 0; i < 100 && !page; i++) {
    await sleep(200);
    try { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch (_) {}
    if (!page && /CHROME_MISSING/.test(stderr)) break;
  }
  if (!page) { chrome.kill(); throw new Error(/CHROME_MISSING/.test(stderr) ? `Chrome was not found at ${CHROME}` : 'Chrome did not start'); }

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('no connection to Chrome')); });
  let next = 1; const waiting = new Map(), problems = [];
  // A fault that repeats every frame would otherwise be collected thousands of times.
  const note = (p) => { if (problems.length < 40) problems.push(p); };
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && waiting.has(m.id)) { waiting.get(m.id)(m); waiting.delete(m.id); }
    if (m.method === 'Runtime.exceptionThrown') {
      const d = m.params.exceptionDetails;
      // Faults from the browser's own parts (an extension's service worker) are not the page's.
      if (!/chrome-extension:|devtools:/.test(d.url || '') && !/chrome-extension:|devtools:/.test(d.exception?.description || d.text || '')) note(d.exception?.description || d.text);
    }
    // Only faults from the page itself are counted; the browser's own parts (an extension's
    // service worker, for example) sometimes shout and would hide real faults.
    if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/chrome-extension:|devtools:/.test(m.params.entry.text || '') && /Shader Error|ERROR: 0:|Uncaught/.test(m.params.entry.text)) note(m.params.entry.text);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') {
      const t = m.params.args.map((a) => a.value ?? a.description).join(' ');
      if (!/chrome-extension:|devtools:/.test(t)) note(t);
    }
  };
  const send = (method, params = {}) => new Promise((res) => { const id = next++; waiting.set(id, res); ws.send(JSON.stringify({ id, method, params })); });
  await send('Runtime.enable'); await send('Log.enable');
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: phone ? 2 : 1, mobile: phone });
  await send('Page.navigate', { url: `http://localhost:${process.env.PORT || 4173}/` });

  const b = {
    problems, chrome, send,
    // A real mouse press and release at a point, as a person's tap would arrive.
    async tap(x, y) {
      await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
      await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
      await sleep(120);
    },
    // Runs a piece of code in the page and returns its value. May be given as an async function body.
    async eval(expr, awaitPromise = true) {
      const src = typeof expr === 'string' && expr.includes('return') ? `(async () => { ${expr} })()` : expr;
      const r = await send('Runtime.evaluate', { expression: src, returnByValue: true, awaitPromise });
      if (r.result?.exceptionDetails) throw new Error('page: ' + (r.result.exceptionDetails.exception?.description || r.result.exceptionDetails.text));
      return r.result?.result?.value;
    },
    // Loads the site with the given address parameters and waits for it to finish loading.
    async goto(query = '', { settle = 700, timeout = 30000 } = {}) {
      problems.length = 0; stderr = ''; // only what belongs to the page loaded now
      const r = await send('Page.navigate', { url: `http://localhost:${process.env.PORT || 4173}/${query ? '?' + query : ''}` });
      if (r.result?.errorText) throw new Error('navigation failed: ' + r.result.errorText);
      let ready = false;
      for (let i = 0; i < timeout / 250 && !ready; i++) {
        await sleep(250);
        ready = await b.eval('!!(window.coniverse && window.coniverse.ready)', false);
      }
      if (ready && settle) await sleep(settle);
      // Faults caught while drawing are kept by the page itself and may never reach the browser's log.
      const pageErrors = ready ? await b.eval('coniverse.errors.join("\n")', false).catch(() => '') : '';
      return { ready, problems: [...new Set(problems.map((p) => String(p).split('\n')[0]))].concat(consoleProblems(), pageErrors ? [pageErrors] : []) };
    },
    async screenshot() { const shot = await send('Page.captureScreenshot', { format: 'png' }); return Buffer.from(shot.result.data, 'base64'); },
    async close() { ws.close(); chrome.kill(); return exited; },
  };
  // Browser-level lines (shader errors that never reach the console) are collected from Chrome's own log.
  // Lines from the browser's own parts (an extension's service worker) are not the page's faults.
  const consoleProblems = () => stderr.split('\n').filter((l) => /Uncaught|Shader Error|ERROR: 0:/.test(l) && !/GPU stall|program not valid|chrome-extension:|devtools:/.test(l)).map((l) => l.replace(/^.*CONSOLE/, 'CONSOLE'));
  return b;
}

// Everything a helper needs to know about one view: did it load, were there errors, was anything drawn.
export async function inspect(b, query, opts) {
  const r = await b.goto(query, opts);
  const probe = r.ready ? await b.eval('window.coniverse.probe()').catch((e) => ({ lit: 0, error: e.message })) : { lit: 0 };
  return { ...r, ...probe, problems: [...r.problems, ...(probe.error ? [probe.error] : [])] };
}

export function ensureDir(dir) { try { mkdirSync(dir, { recursive: true }); } catch (_) {} }
