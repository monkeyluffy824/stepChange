import { test } from 'node:test';
import assert from 'node:assert/strict';
import { thresholdDetector } from '../src/naive.js';

test('flat series: no alerts', () => assert.deepEqual(thresholdDetector([100, 100, 100], 5), []));
test('10% slower is flagged at its index', () => assert.deepEqual(thresholdDetector([100, 110], 5), [1]));
test('4% slower is below a 5% threshold', () => assert.deepEqual(thresholdDetector([100, 104], 5), []));
test('exactly 5% is not more than 5%', () => assert.deepEqual(thresholdDetector([100, 105], 5), []));
test('getting faster is never an alert', () => assert.deepEqual(thresholdDetector([100, 80], 5), []));
test('several alerts', () => assert.deepEqual(thresholdDetector([100, 110, 110, 121], 5), [1, 3]));
test('slow creep is missed', () => assert.deepEqual(thresholdDetector([100, 104, 108, 112], 5), []));
test('bad input throws', () => {
  assert.throws(() => thresholdDetector([], 5), Error);
  assert.throws(() => thresholdDetector([100, 110], -1), Error);
});