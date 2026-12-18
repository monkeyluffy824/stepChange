import { mulberry32, randomNormal, makeSeries } from '../src/generate.js';
import { mean, stdDev } from '../src/stats.js';
import { thresholdDetector } from '../src/naive.js';

const SEEDS = 20;

// Experiment A: a noisy benchmark with no real change.
let totalFalseAletrs = 0;
for(let i=1; i<= SEEDS; i++){
    const alerts = thresholdDetector(makeSeries({n:100,level:100,noise: 4,seed: i}),5);
    totalFalseAletrs += alerts.length;
}
console.log(`Experiment A  Average False Alerts: ${(totalFalseAletrs/SEEDS).toFixed(1)}`);

// Experiment B: quiet 3% slowdowm
let totalAlerts =0;
for(let i=1; i<= SEEDS; i++){
    const alerts = thresholdDetector(makeSeries({n:100,level:100,noise: 0.5, jumpAt:50, jumpSize:3, seed: i}),5);
    if(alerts.includes(50)){
        totalAlerts++;
    }
}

console.log(`Experiment B  Average  Alerts: ${totalAlerts}`);

// Experiment C: slow creep
const creep =[];
for(let i=0; i< 100; i++){
    creep.push(100 + 0.1*i);
}
const creepAlerts = thresholdDetector(creep,5);
const totalRaise = (creep[creep.length-1] - creep[0])/creep[0] *100;
console.log(`Experiment C  total Alerts: ${creepAlerts.length} and total Raise ${totalRaise}`);

// Experiment D  reducing pct
totalFalseAletrs = 0;
for(let i=1; i<= SEEDS; i++){
    const alerts = thresholdDetector(makeSeries({n:100,level:100,noise: 4,seed: i}),2);
    totalFalseAletrs += alerts.length;
}
console.log(`Experiment D: A Re-run Average False Alerts: ${(totalFalseAletrs/SEEDS).toFixed(1)}`);

// Experiment B: quiet 3% slowdowm
totalAlerts =0;
for(let i=1; i<= SEEDS; i++){
    const alerts = thresholdDetector(makeSeries({n:100,level:100,noise: 0.5, jumpAt:50, jumpSize:3, seed: i}),2);
    if(alerts.includes(50)){
        totalAlerts++;
    }
}

console.log(`Experiment D: B Re-run  Average  Alerts: ${(totalAlerts)}`);