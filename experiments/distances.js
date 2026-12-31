import { distanceTable } from '../src/energy.js';

const series = [100, 102, 99, 101, 100, 110, 112, 109, 111, 110];
console.table(distanceTable(series));