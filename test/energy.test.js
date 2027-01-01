import test from 'node:test';
import assert from 'node:assert/strict';
import { distanceTable,avgBetween, avgWithin } from '../src/energy.js';
import { makeSeries } from '../src/generate.js';

const week3 = [100, 102, 99, 101, 100, 110, 112, 109, 111, 110];

test('distanceTable: a small example', () =>
  assert.deepEqual(distanceTable([100, 102, 99]), [
    [0, 2, 1],
    [2, 0, 3],
    [1, 3, 0],
  ]));
test('distanceTable: one row and one column per value', () => {
  const table = distanceTable(week3);
  assert.equal(table.length, 10);
  for (const row of table) assert.equal(row.length, 10);
});
test('distanceTable: the diagonal is all zeros', () => {
  const table = distanceTable(week3);
  for (let i = 0; i < table.length; i++) assert.equal(table[i][i], 0);
});
test('distanceTable: [i][j] equals [j][i], and nothing is negative', () => {
  const table = distanceTable(makeSeries({ n: 30, level: 100, noise: 4, seed: 1 }));
  for (let i = 0; i < 30; i++) {
    for (let j = 0; j < 30; j++) {
      assert.equal(table[i][j], table[j][i]);
      assert.ok(table[i][j] >= 0);
    }
  }
});
test('distanceTable: adding 1000 to every value changes nothing', () =>
  assert.deepEqual(distanceTable(week3.map((v) => v + 1000)), distanceTable(week3)));
test('distanceTable: does not change the input', () => {
  const series = [3, 1, 2];
  distanceTable(series);
  assert.deepEqual(series, [3, 1, 2]);
});


const before = week3.slice(0, 5);
const after = week3.slice(5);
const close = (a, b) => Math.abs(a - b) < 1e-9;

test('avgBetween: the two sides of the split are 10 apart', () =>
  assert.ok(close(avgBetween(before, after), 10)));
test('avgBetween: works with different sizes', () =>
  assert.ok(close(avgBetween([1, 3], [5, 6, 10]), 5)));
test('avgBetween: the order of the sides does not matter', () =>
  assert.ok(close(avgBetween([1, 3], [5, 6, 10]), avgBetween([5, 6, 10], [1, 3]))));
test('avgWithin: each side of the split is 1.4', () => {
  assert.ok(close(avgWithin(before), 1.4));
  assert.ok(close(avgWithin(after), 1.4));
});
test('avgWithin: two values have just one distance', () =>
  assert.equal(avgWithin([5, 8]), 3));
test('avgWithin: equal values give 0', () =>
  assert.equal(avgWithin([7, 7, 7]), 0));
test('with no change, all three averages are similar', () => {
  const x = makeSeries({ n: 50, level: 100, noise: 4, seed: 1 });
  const y = makeSeries({ n: 50, level: 100, noise: 4, seed: 2 });
  const between = avgBetween(x, y);
  assert.ok(Math.abs(between - avgWithin(x)) < 1, `${between} vs ${avgWithin(x)}`);
  assert.ok(Math.abs(between - avgWithin(y)) < 1, `${between} vs ${avgWithin(y)}`);
});
test('too few values is an error, not NaN', () => {
  assert.throws(() => avgWithin([5]));
  assert.throws(() => avgBetween([], [5]));
});