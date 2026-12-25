import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { welchT, tTestP } from '../src/tests.js';

const cases = JSON.parse(readFileSync(new URL('./fixtures/ttest.json', import.meta.url), 'utf8'));

const agrees = (mine, scipy, tolerance) =>
  Math.abs(mine - scipy) <= tolerance * Math.max(Math.abs(mine), Math.abs(scipy));

test('the SciPy file has 10 cases', () => assert.equal(cases.length, 10));

for (const c of cases) {
  test(`matches SciPy: ${c.name}`, () => {
    const { t, df } = welchT(c.before, c.after);
    const p = tTestP(c.before, c.after);
    assert.ok(agrees(t, c.t, 1e-9), `t: mine ${t}, SciPy ${c.t}`);
    assert.ok(agrees(df, c.df, 1e-9), `df: mine ${df}, SciPy ${c.df}`);
    assert.ok(agrees(p, c.p, 1e-6), `p: mine ${p}, SciPy ${c.p}`);
  });
}