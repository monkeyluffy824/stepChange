import { test } from 'node:test';
import assert from 'node:assert/strict';
import { welchT } from '../src/tests.js';

const close = (a, b, tol = 1e-6) => Math.abs(a - b) < tol;
const before = [100, 102, 99, 101, 100];
const after = [110, 112, 109, 111, 110];

test('worked example: t is about 13.87', () => assert.ok(close(welchT(before, after).t, 13.8675049)));
test('worked example: df is 8', () => assert.ok(close(welchT(before, after).df, 8)));
test('a speed-up gives a negative t', () => assert.ok(close(welchT(after, before).t, -13.8675049)));
test('no gap gives t = 0', () => assert.equal(welchT([1, 2, 3], [1, 2, 3]).t, 0));
test('same gap, more noise: smaller t', () => {
  const noisyBefore = [90, 112, 89, 111, 100], noisyAfter = [100, 122, 99, 121, 110];
  assert.ok(welchT(noisyBefore, noisyAfter).t < 2);
});
test('different sizes and noise match SciPy', () => {
  const { t, df } = welchT([10, 12, 11, 13], [14, 18, 11, 20, 16, 17]);
  assert.ok(close(t, 3.117691453623979), `t was ${t}`);
  assert.ok(close(df, 7.0754716981132075), `df was ${df}`);
});
test('no noise at all: any gap is infinitely clear', () => {
  assert.equal(welchT([3, 3, 3], [31, 31, 31]).t, Infinity);
  assert.equal(welchT([3, 3, 3], [3, 3, 3]).t, 0);
});
test('groups need at least two values', () => assert.throws(() => welchT([5], [6, 7]), /at least two/i));
test('no noise, faster: minus_Infinity', ()=>{
    assert.equal(welchT( [31, 31, 31], [3, 3, 3]).t, -Infinity);
});
test('inputs are not changed', () => {
  const a = [3, 1, 2], b = [6, 4, 5];
  welchT(a, b);
  assert.deepEqual([a, b], [[3, 1, 2], [6, 4, 5]]);
});