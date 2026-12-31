import test from 'node:test';
import assert from 'node:assert/strict';
import { distanceTable } from '../src/energy.js';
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