import { comparePaired } from '../src/paired.js';
import { makeSeries } from '../src/generate.js';

const comparisons = 1000;

for (const noise of [4, 1]) {
  console.log(`Noise ${noise}`);
  for (const level of [100, 103, 105, 110]) {
    let reported = 0;
    for (let i = 1; i <= comparisons; i++) {
      const before = makeSeries({ n: 10, level: 100, noise, seed: 2 * i });
      const after = makeSeries({ n: 10, level, noise, seed: 2 * i + 1 });
      if (comparePaired(before, after).verdict !== 'no change') reported++;
    }
    console.log(`  level ${level}: ${reported} of ${comparisons} reported`);
  }
}