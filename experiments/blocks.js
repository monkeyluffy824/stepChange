import { avgBetween, avgWithin } from '../src/energy.js';

const series = [100, 102, 99, 101, 100, 110, 112, 109, 111, 110];

for (let split = 2; split <= series.length - 2; split++) {
  const x = series.slice(0, split);
  const y = series.slice(split);
  console.log(
    `split after ${split}: between ${avgBetween(x, y).toFixed(2)},`,
    `within before ${avgWithin(x).toFixed(2)}, within after ${avgWithin(y).toFixed(2)}`);
}