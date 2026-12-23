// URL address parameters must never be able to break the page: anything invalid falls back to the default.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseParams, fmtDate, MAX_DAYS, findTarget } from '../src/params.js';

test('an empty address gives all defaults', () => {
  const p = parseParams('');
  assert.deepEqual(Object.keys(p).filter((k) => p[k] !== null && p[k] !== false), []);
});

test('valid parameters are read', () => {
  const p = parseParams('?lang=zh&L=4.5&speed=5&t=100&at=earth&az=1.5&el=-0.2&sel=moon&nohud=1');
  assert.deepEqual(p, { lang: 'zh', L: 4.5, speed: 5, t: 100, at: 'earth', az: 1.5, el: -0.2, sel: 'moon', nohud: true });
});

test('a language the site does not have falls back to the browser language instead of crashing', () => {
  assert.equal(parseParams('?lang=xx').lang, null);
  assert.equal(parseParams('?lang=fr').lang, 'fr', 'French is one of the seven languages now');
  assert.equal(parseParams('?lang=ZH').lang, 'zh');
  assert.equal(parseParams('?lang=').lang, null);
});

test('numbers that are not numbers are ignored', () => {
  const p = parseParams('?L=abc&t=NaN&az=Infinity&speed=x&el=1e400');
  assert.equal(p.L, null); assert.equal(p.t, null); assert.equal(p.az, null); assert.equal(p.speed, null); assert.equal(p.el, null);
});

test('numbers out of range are clamped to safe values', () => {
  assert.equal(parseParams('?L=-3').L, 0.8);
  assert.equal(parseParams('?L=99').L, 23.95);
  assert.equal(parseParams('?speed=-1').speed, 0);
  assert.equal(parseParams('?speed=7').speed, 6);
  assert.equal(parseParams('?speed=2.7').speed, 2);
  assert.equal(parseParams('?t=1e12').t, MAX_DAYS);
  assert.equal(parseParams('?t=-1e12').t, -MAX_DAYS);
});

test('a name is limited to plain letters and digits', () => {
  assert.equal(parseParams('?at=<img onerror=alert(1)>').at, null);
  assert.equal(parseParams('?at=s5386').at, 's5386');
  assert.equal(parseParams('?at=').at, null);
});

test('the date is shown for the start moment, for far dates and for dates before the year 1', () => {
  assert.equal(fmtDate(0), '2000-01-01');
  assert.equal(fmtDate(1), '2000-01-02');
  assert.equal(fmtDate(365.25 * 3 + 0.1), '2003-01-01');
  assert.equal(fmtDate(-730.5), '1998-01-01');
  const far = fmtDate(MAX_DAYS);
  assert.match(far, /^-?\d{6}-\d{2}-\d{2}$/);
  assert.ok(!far.includes('NaN') && !far.includes('undefined'));
});
test("the hand-written calendar agrees with the computer's one for the years 1 to 9999", () => {
  for (let y of [1, 4, 100, 400, 1582, 1600, 1900, 1972, 2000, 2024, 2100, 2400, 9999]) {
    for (const [m, d] of [[1, 1], [2, 28], [3, 1], [12, 31]]) {
      const t = (new Date(0).setUTCFullYear(y, m - 1, d) - Date.UTC(2000, 0, 1, 12)) / 86400000;
      assert.equal(fmtDate(t), `${String(y).padStart(4, '0')}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`);
    }
  }
  assert.equal(fmtDate((new Date(0).setUTCFullYear(-1, 11, 31) - Date.UTC(2000, 0, 1, 12)) / 86400000), '-000001-12-31'); // the day before year 1 is 31 December of year -1
});

// --- finding the place an address asks for: a plain body id, or a far star or galaxy by its text key

test('an address may name a star or galaxy by its text key, not only a Solar System body', () => {
  const objects = { sun: { id: 'sun' }, s12: { id: 's12', text: 'proxima' }, g0224: { id: 'g0224', text: 'andromeda' } };
  assert.equal(findTarget(objects, 'sun'), objects.sun, 'a body id still works');
  assert.equal(findTarget(objects, 'proxima'), objects.s12, 'a star is found by its text key');
  assert.equal(findTarget(objects, 'andromeda'), objects.g0224, 'a galaxy is found by its text key');
});

test('a damaged or unknown address gives nothing to fly to, not a crash', () => {
  const objects = { sun: { id: 'sun' } };
  assert.equal(findTarget(objects, 'sirius'), null, 'a key nothing has is null');
  assert.equal(findTarget(objects, null), null, 'no key at all');
  assert.equal(findTarget({}, 'sun'), null, 'an empty sky');
  assert.equal(findTarget({ s1: {} }, 'x'), null, 'an object without keys is skipped');
});
