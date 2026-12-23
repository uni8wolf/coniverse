import { test } from 'node:test';
import assert from 'node:assert/strict';
import { fmtDist, nice, AU, LY, PC } from '../src/units.js';

test('distances are worded in units a child can picture', () => {
  assert.equal(fmtDist(384400), '384,400 km');
  assert.equal(fmtDist(384400, 'zh'), '384,400 km');
  assert.equal(fmtDist(5e6, 'en'), '5 million km');
  assert.equal(fmtDist(5e6, 'zh'), '500 万公里');
  assert.equal(fmtDist(1.3 * AU, 'en'), '1.3 AU');
  assert.equal(fmtDist(4.24 * LY, 'en'), '4.24 light-years');
  assert.equal(fmtDist(4.24 * LY, 'zh'), '4.24 光年');
  assert.equal(fmtDist(2.5e6 * LY, 'en'), '2.5 million light-years');
  assert.equal(fmtDist(2.5e6 * LY, 'zh'), '250 万光年');
  assert.equal(fmtDist(9.3e10 * LY, 'zh'), '930 亿光年');
});
test('a bad distance never produces NaN in words', () => {
  assert.equal(fmtDist(0, 'en'), '0 km');
  for (const v of [-1, NaN, Infinity]) assert.equal(fmtDist(v, 'en'), '—', 'an unknown distance shows a dash');
});
test('the ruler uses 1, 2 or 5 times a power of ten', () => {
  assert.equal(nice(1), 1); assert.equal(nice(3.1), 2); assert.equal(nice(7.2), 5); assert.equal(nice(7.2e5), 5e5);
});
test('unit conversions agree with each other', () => {
  assert.ok(Math.abs(PC / LY - 3.2616) < 0.001);
  assert.ok(Math.abs(AU - 1.496e8) < 1e4);
});
