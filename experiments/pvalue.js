import { makeSeries } from '../src/generate.js';
import { permutationTest } from '../src/permutation.js';

const PAIRS = 1000;      // how many before/after pairs to test per case
const SHUFFLES = 1000;   // shuffles per permutation test
const ALPHA = 0.05;      // call it a change when p < 0.05
const N = 20;            // commits in each group

/**
 * Runs PAIRS before/after comparisons and returns the share with p < ALPHA.
 * @param {{ level: number, noise: number }} before
 * @param {{ level: number, noise: number }} after
 */
function shareFlagged(before, after) {
  let flagged = 0;
  for (let s = 1; s <= PAIRS; s++) {
    const beforeData = makeSeries({ n: N, ...before, seed: 2 * s });
    const afterData = makeSeries({ n: N, ...after, seed: 2 * s + 1 });
    const p = permutationTest(beforeData, afterData, { shuffles: SHUFFLES, seed: s });
    if (p < ALPHA) flagged++;
  }
  return flagged / PAIRS;
}

const pct = (x) => `${(x * 100).toFixed(1)}%`;

console.log(`Each case: ${PAIRS} pairs of ${N} vs ${N} commits, flagged when p < ${ALPHA}\n`);

const noChange = shareFlagged({ level: 100, noise: 4 }, { level: 100, noise: 4 });
console.log(`No change (noise 4):            flagged ${pct(noChange)}  <- false alarms, should be about 5%`);

const noisy = shareFlagged({ level: 100, noise: 4 }, { level: 103, noise: 4 });
console.log(`3% slowdown, noisy (noise 4):   flagged ${pct(noisy)}  <- real change found`);

const quiet = shareFlagged({ level: 100, noise: 0.5 }, { level: 103, noise: 0.5 });
console.log(`3% slowdown, quiet (noise 0.5): flagged ${pct(quiet)}  <- the 5% rule caught this 0 times in 20`);