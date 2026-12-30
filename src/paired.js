import { mannWhitneyP, tTestP } from "./tests.js";
import { median } from "./stats.js";
export function comparePaired(before,after,{maxPValue=0.001, minMagnitude= 5}={}){
    comparedPairValidations(before,after);
    const medAfter = median(after);
    const medBefore = median(before);
    const change = medAfter === medBefore ? 0 : (medAfter-medBefore)/medBefore*100;

    const tRes = tTestP(before,after);
    const mRes = mannWhitneyP(before,after);

    const significant = tRes < maxPValue || mRes < maxPValue;
    const bigEnough = Math.abs(change) >= minMagnitude;
    const verdict =  significant && bigEnough ? change >0 ? 'slower': 'faster': 'no change';

    return {change, tRes, mRes, verdict};
}


function comparedPairValidations(before,after){
    if(!before || !after|| before?.length <= 2 || after?.length <= 2) return new Error();
}