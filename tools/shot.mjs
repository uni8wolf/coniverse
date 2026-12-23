// Developer helper: renders the site in headless Chrome and saves a screenshot.
// Waits until the site has finished loading, so a slow load is not mistaken for a blank view.
// Prints any browser or shader error, and refuses a blank picture, so a broken shader or a view
// that shows nothing is never mistaken for a working one. Exit status is 1 when something is wrong.
// Usage: node tools/shot.mjs <name> "<url query>" [width] [height]
// Example: node tools/shot.mjs earth "at=earth&L=4.95"
// A width under 500 is a phone (see also tools/phone.sh).
import { writeFileSync } from 'node:fs';
import { openBrowser, inspect, ensureDir } from './browser.mjs';

const [name, query = '', w = 1280, h = 800] = process.argv.slice(2), W = +w, H = +h;
if (!name) { console.error('usage: node tools/shot.mjs <name> "<url query>" [width] [height]'); process.exit(2); }
const OUT = process.env.OUTDIR || '/tmp/coniverse_fetch/shots';
let b;
try {
  b = await openBrowser({ width: W, height: H });
  const r = await inspect(b, query);
  if (r.error) r.problems.push(r.error);
  if (!r.ready) r.problems.push('The site did not finish loading within 30 seconds.');
  if (r.ready && r.lit <= 0) r.problems.push('The picture is blank.');
  const errs = r.problems.filter((p) => !/context lost/i.test(p));
  if (errs.length) { console.log(errs.slice(0, 12).join('\n')); console.log(`FAILED: ${name} (${query})`); process.exit(1); }
  ensureDir(OUT);
  writeFileSync(`${OUT}/${name}.png`, await b.screenshot());
  console.log(`saved ${OUT}/${name}.png`);
} catch (e) { console.error(e.message); process.exitCode = 1; }
finally { if (b) await b.close(); }
