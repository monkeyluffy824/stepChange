import { test } from 'node:test';
import assert from 'node:assert/strict';
import { shuffleInPlace, permutationTest } from '../src/permutation.js';
import { mulberry32, makeSeries } from '../src/generate.js';
import { mean } from '../src/stats.js';

test('shuffle keeps exactly the same values', () => {
  const arr = [5, 1, 4, 2, 3];
  shuffleInPlace(arr, mulberry32(1));
  assert.deepEqual([...arr].sort((a, b) => a - b), [1, 2, 3, 4, 5]);
});
test('shuffle is repeatable with the same seed', () => {
  const a = shuffleInPlace([1, 2, 3, 4, 5, 6], mulberry32(9));
  const b = shuffleInPlace([1, 2, 3, 4, 5, 6], mulberry32(9));
  assert.deepEqual(a, b);
});
test('shuffle is fair: all 6 orders of [0, 1, 2] appear about equally', () => {
  const rand = mulberry32(42), counts = {};
  for (let i = 0; i < 6000; i++) {
    const key = shuffleInPlace([0, 1, 2], rand).join('');
    counts[key] = (counts[key] || 0) + 1;
  }
  assert.equal(Object.keys(counts).length, 6);
  for (const c of Object.values(counts)) assert.ok(c > 850 && c < 1150, `count was ${c}`);
});
test('a clear 10% slowdown gives a tiny p-value', () => {
  const before = makeSeries({ n: 20, level: 100, noise: 4, seed: 1 });
  const after = makeSeries({ n: 20, level: 110, noise: 4, seed: 2 });
  assert.ok(permutationTest(before, after) < 0.01);
});
test('a speed-up is not evidence of a slowdown', () => {
  const before = makeSeries({ n: 20, level: 110, noise: 4, seed: 1 });
  const after = makeSeries({ n: 20, level: 100, noise: 4, seed: 2 });
  assert.ok(permutationTest(before, after) > 0.9);
});
test('with no real change, p-values average about 0.5', () => {
  const ps = [];
  for (let s = 1; s <= 20; s++) {
    const before = makeSeries({ n: 20, level: 100, noise: 4, seed: s });
    const after = makeSeries({ n: 20, level: 100, noise: 4, seed: s + 1000 });
    ps.push(permutationTest(before, after, { shuffles: 500, seed: s }));
  }
  assert.ok(mean(ps) > 0.3 && mean(ps) < 0.7, `average p was ${mean(ps)}`);
});
test('the same seed gives the same p-value', () => {
  const before = [10, 12, 11, 13], after = [12, 14, 13, 15];
  assert.equal(permutationTest(before, after, { seed: 5 }), permutationTest(before, after, { seed: 5 }));
});
test('p is never 0: with 100 shuffles the smallest possible p is 1/101', () => {
  const before = makeSeries({ n: 20, level: 100, noise: 1, seed: 1 });
  const after = makeSeries({ n: 20, level: 150, noise: 1, seed: 2 });
  assert.equal(permutationTest(before, after, { shuffles: 100 }), 1 / 101);
});
test('tiny groups cannot give a tiny p-value', () => {
  const p = permutationTest([1, 1, 1], [100, 100, 100]);
  assert.ok(p > 0.03 && p < 0.08, `p was ${p}`);
});
test('bad input throws', () => {
  assert.throws(() => permutationTest([], [1, 2]));
  assert.throws(() => permutationTest([1, 2], [3, 4], { shuffles: 0 }));
});