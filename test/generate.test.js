import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mulberry32, randomNormal, makeSeries } from '../src/generate.js';
import { mean, stdDev } from '../src/stats.js';

const close = (a, b, tol) => Math.abs(a - b) < tol;

test('mulberry32: same seed gives the same sequence', () => {
  const a = mulberry32(42), b = mulberry32(42);
  for (let i = 0; i < 5; i++) assert.equal(a(), b());
});
test('mulberry32: different seeds give different sequences', () => {
  assert.notEqual(mulberry32(1)(), mulberry32(2)());
});
test('mulberry32: values are from 0 (included) to 1 (excluded)', () => {
  const rand = mulberry32(7);
  for (let i = 0; i < 10000; i++) { const x = rand(); assert.ok(x >= 0 && x < 1); }
});
test('randomNormal: mean about 0 and spread about 1', () => {
  const rand = mulberry32(123);
  const draws = Array.from({ length: 20000 }, () => randomNormal(rand));
  assert.ok(close(mean(draws), 0, 0.05), `mean was ${mean(draws)}`);
  assert.ok(close(stdDev(draws), 1, 0.05), `stdDev was ${stdDev(draws)}`);
});
test('makeSeries: returns n values', () => {
  assert.equal(makeSeries({ n: 50, level: 100, noise: 2, seed: 1 }).length, 50);
});
test('makeSeries: no noise gives an exact step', () => {
  assert.deepEqual(
    makeSeries({ n: 6, level: 100, noise: 0, jumpAt: 3, jumpSize: 10, seed: 1 }),
    [100, 100, 100, 110, 110, 110]);
});
test('makeSeries: no jumpAt means no jump', () => {
  assert.deepEqual(makeSeries({ n: 3, level: 50, noise: 0, seed: 1 }), [50, 50, 50]);
});
test('makeSeries: same seed gives identical series', () => {
  const opts = { n: 100, level: 100, noise: 3, jumpAt: 50, jumpSize: 5, seed: 99 };
  assert.deepEqual(makeSeries(opts), makeSeries(opts));
});
test('makeSeries: different seeds give different series', () => {
  assert.notDeepEqual(
    makeSeries({ n: 10, level: 100, noise: 3, seed: 1 }),
    makeSeries({ n: 10, level: 100, noise: 3, seed: 2 }));
});
test('makeSeries: levels before and after the jump are right', () => {
  const s = makeSeries({ n: 2000, level: 100, noise: 5, jumpAt: 1000, jumpSize: 10, seed: 7 });
  assert.ok(close(mean(s.slice(0, 1000)), 100, 1), `before: ${mean(s.slice(0, 1000))}`);
  assert.ok(close(mean(s.slice(1000)), 110, 1), `after: ${mean(s.slice(1000))}`);
});
test('makeSeries: noise sets the standard deviation', () => {
  const s = makeSeries({ n: 5000, level: 100, noise: 4, seed: 3 });
  assert.ok(close(stdDev(s), 4, 0.25), `stdDev was ${stdDev(s)}`);
});
test('makeSeries: bad options throw', () => {
  assert.throws(() => makeSeries({ n: 0, level: 100, seed: 1 }), Error);
  assert.throws(() => makeSeries({ n: 10, level: 100, noise: -1, seed: 1 }), Error);
  assert.throws(() => makeSeries({ n: 10, level: 100, jumpAt: 11, seed: 1 }), Error);
  assert.throws(() => makeSeries({ n: 10, level: 100 }), Error);
});