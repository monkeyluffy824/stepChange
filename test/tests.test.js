import { test } from 'node:test';
import assert from 'node:assert/strict';
import {  makeSeries } from '../src/generate.js';
import { welchT, tTestP } from '../src/tests.js';
import {  permutationTest } from '../src/permutation.js';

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

test('tTestP: worked example matches SciPy', () =>
  assert.ok(close(tTestP(before, after), 7.071086608820116e-7, 1e-12)));
test('tTestP: different sizes and noise match SciPy', () =>
  assert.ok(close(tTestP([10, 12, 11, 13], [14, 18, 11, 20, 16, 17]), 0.016668014830092656, 1e-9)));
test('tTestP: a noisy gap is not convincing', () =>
  assert.ok(close(tTestP([90, 112, 89, 111, 100], [100, 122, 99, 121, 110]), 0.1890322574976098, 1e-9)));
test('tTestP: equal means give p = 1', () => assert.ok(close(tTestP([1, 2, 3], [1, 2, 3]), 1, 1e-9)));
test('tTestP: slower and faster give the same p', () =>
  assert.ok(close(tTestP(before, after), tTestP(after, before), 1e-15)));
test('tTestP: a huge t still gives a p above 0', () => {
  const quiet = makeSeries({ n: 20, level: 100, noise: 0.1, seed: 1 });
  const slow = makeSeries({ n: 20, level: 110, noise: 0.1, seed: 2 });
  const p = tTestP(quiet, slow);
  assert.ok(p > 0 && p < 1e-20, `p was ${p}`);
});
test('tTestP: no noise at all', () => {
  assert.equal(tTestP([3, 3, 3], [31, 31, 31]), 0);
  assert.ok(close(tTestP([3, 3, 3], [3, 3, 3]), 1, 1e-9));
});
test('tTestP: half of p is close to the permutation test', () => {
  const b = makeSeries({ n: 20, level: 100, noise: 4, seed: 10 });
  const a = makeSeries({ n: 20, level: 102, noise: 4, seed: 11 });
  const shuffled = permutationTest(b, a, { shuffles: 20000 });
  assert.ok(close(tTestP(b, a) / 2, shuffled, 0.02), `${tTestP(b, a) / 2} vs ${shuffled}`);
});