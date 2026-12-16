import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mean, median, stdDev } from '../src/stats.js';

const close = (a, b, tol = 1e-9) => Math.abs(a - b) < tol;

// mean (Day 1)
test('mean of simple numbers', () => assert.equal(mean([2, 4, 6]), 4));
test('mean of a single value', () => assert.equal(mean([7]), 7));
test('mean of a benchmark series', () => assert.ok(close(mean([100, 102, 99, 101, 100]), 100.4)));
test('mean with decimals uses a tolerance', () => assert.ok(close(mean([0.1, 0.2]), 0.15, 1e-12)));
test('mean: empty array throws', () => assert.throws(() => mean([]), /empty/i));
test('mean: non-numbers are rejected', () => assert.throws(() => mean([1, 'two', 3])));

// median
test('median of an odd-length list', () => assert.equal(median([3, 1, 2]), 2));
test('median of an even-length list', () => assert.equal(median([99, 100, 101, 500]), 100.5));
test('median of a single value', () => assert.equal(median([42]), 42));
test('median sorts numbers as numbers', () => assert.equal(median([10, 9, 100]), 10));
test('median does not change the input array', () => {
  const input = [3, 1, 2];
  median(input);
  assert.deepEqual(input, [3, 1, 2]);
});
test('median: empty array throws', () => assert.throws(() => median([]), /empty/i));
test('median: non-numbers are rejected', () => assert.throws(() => median([1, null, 3])));

// standard deviation
test('stdDev matches Python statistics.stdev', () =>
  assert.ok(close(stdDev([2, 4, 4, 4, 5, 5, 7, 9]), 2.138089935299395)));
test('stdDev of identical values is 0', () => assert.equal(stdDev([100, 100, 100]), 0));
test('stdDev measures wobble', () => assert.ok(close(stdDev([50, 150, 100]), 50)));
test('stdDev ignores the level', () =>
  assert.ok(close(stdDev([12, 14, 14, 14, 15, 15, 17, 19]), stdDev([2, 4, 4, 4, 5, 5, 7, 9]))));
test('stdDev needs at least two values', () => assert.throws(() => stdDev([5]), /at least two/i));
test('stdDev: non-numbers are rejected', () => assert.throws(() => stdDev([1, NaN, 3])));