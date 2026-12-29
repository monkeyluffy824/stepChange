import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { ranks, mannWhitneyU, mannWhitneyP,tTestP } from '../src/tests.js';

const cases = JSON.parse(readFileSync(new URL('./fixtures/mannwhitney.json', import.meta.url), 'utf8'));

test('ranks: ties share the average rank', () =>
  assert.deepEqual(ranks([10, 20, 20, 30]), [1, 2.5, 2.5, 4]));
test('ranks: come back in the original order', () =>
  assert.deepEqual(ranks([30, 10, 20]), [3, 1, 2]));
test('ranks: sorts as numbers, not as text', () =>
  assert.deepEqual(ranks([100, 9, 20]), [3, 1, 2]));
test('ranks: three equal values', () =>
  assert.deepEqual(ranks([5, 7, 5, 5]), [2, 4, 2, 2]));
test('ranks: does not change the input', () => {
  const values = [3, 1, 2];
  ranks(values);
  assert.deepEqual(values, [3, 1, 2]);
});

test('mannWhitneyU: the size of an outlier does not matter', () =>
  assert.equal(mannWhitneyU([50, 52, 51], [53, 60, 52]), mannWhitneyU([50, 52, 51], [53, 250, 52])));
test('mannWhitneyU: both directions add up to all the pairs', () => {
  const x = [90, 112, 89, 111, 100];
  const y = [100, 122, 99, 121];
  assert.equal(mannWhitneyU(x, y) + mannWhitneyU(y, x), 5 * 4);
});
test('mannWhitneyU: identical runs give half of the pairs', () =>
  assert.equal(mannWhitneyU([7, 7, 7], [7, 7, 7]), 4.5));

test('the SciPy file has 8 cases', () => assert.equal(cases.length, 8));
for (const c of cases) {
  test(`mannWhitneyU matches SciPy: ${c.name}`, () =>
    assert.equal(mannWhitneyU(c.before, c.after), c.u));
}

const agrees = (mine, scipy) => Math.abs(mine - scipy) <= 1e-6 * Math.max(mine, scipy);

for (const c of cases) {
  test(`mannWhitneyP matches SciPy: ${c.name}`, () => {
    const p = mannWhitneyP(c.before, c.after);
    assert.ok(agrees(p, c.p), `mine ${p}, SciPy ${c.p}`);
  });
}
test('mannWhitneyP: identical runs give p = 1', () =>
  assert.equal(mannWhitneyP([7, 7, 7], [7, 7, 7]), 1));
test('mannWhitneyP: U exactly in the middle gives p = 1', () =>
  assert.ok(agrees(mannWhitneyP([1, 4], [2, 3]), 1)));
test('mannWhitneyP: slower and faster give the same p', () => {
  const x = [10, 12, 11, 13];
  const y = [14, 18, 11, 20, 16, 17];
  assert.ok(agrees(mannWhitneyP(x, y), mannWhitneyP(y, x)));
});
test('catches the slowdown that the t-test misses', () => {
  const before = [50, 51, 49, 50, 52, 50, 51, 49];
  const after = [55, 56, 54, 55, 57, 55, 56, 250];
  assert.ok(tTestP(before, after) > 0.2);
  assert.ok(mannWhitneyP(before, after) < 0.001);
});