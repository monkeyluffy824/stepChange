import test from 'node:test';
import assert from 'node:assert/strict';
import { comparePaired } from '../src/paired.js';
import { makeSeries } from '../src/generate.js';

const runs = (level, seed, noise = 2) => makeSeries({ n: 10, level, noise, seed });

test('10% slower is reported as slower', () => {
  const result = comparePaired(runs(100, 1), runs(110, 2));
  assert.equal(result.verdict, 'slower');
  assert.ok(result.change > 7 && result.change < 13, `change was ${result.change}`);
});
test('10% faster is reported as faster', () => {
  const result = comparePaired(runs(100, 1), runs(90, 2));
  assert.equal(result.verdict, 'faster');
  assert.ok(result.change < -7 && result.change > -13, `change was ${result.change}`);
});
test('same settings with another seed is no change', () =>
  assert.equal(comparePaired(runs(100, 1), runs(100, 2)).verdict, 'no change'));

test('a real but tiny change is ignored', () => {
  const result = comparePaired(runs(100, 1, 0.1), runs(101, 2, 0.1));
  assert.ok(result.tRes < 0.001);
  assert.equal(result.verdict, 'no change');
});
test('minMagnitude can be lowered to report it', () =>
  assert.equal(comparePaired(runs(100, 1, 0.1), runs(101, 2, 0.1), { minMagnitude: 0.5 }).verdict, 'slower'));
test('a big but unconvincing change is ignored', () => {
  const result = comparePaired([90, 112, 89, 111, 100], [100, 122, 99, 121, 110]);
  assert.equal(result.change, 10);
  assert.equal(result.verdict, 'no change');
});
test('maxPValue can be raised to report it', () =>
  assert.equal(
    comparePaired([90, 112, 89, 111, 100], [100, 122, 99, 121, 110], { maxPValue: 0.2 }).verdict,
    'slower'));

test('one crazy run does not hide a slowdown', () => {
  const before = [50, 51, 49, 50, 52, 50, 51, 49];
  const after = [55, 56, 54, 55, 57, 55, 56, 250];
  const result = comparePaired(before, after);
  assert.ok(result.tRes > 0.2);
  assert.equal(result.verdict, 'slower');
});
test('5 clear runs are enough thanks to the t-test', () => {
  const result = comparePaired([100, 102, 99, 101, 100], [110, 112, 109, 111, 110]);
  assert.ok(result.mRes > 0.001);
  assert.equal(result.verdict, 'slower');
});

test('identical runs give 0% and no change', () => {
  const result = comparePaired([0, 0, 0], [0, 0, 0]);
  assert.equal(result.change, 0);
  assert.equal(result.verdict, 'no change');
});
test('fewer than 2 runs is an error', () => {
  assert.throws(() => comparePaired([100], [110, 111]));
  assert.throws(() => comparePaired([100, 101], [110]));
}); 