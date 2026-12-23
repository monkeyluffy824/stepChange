import { mean,stdDev} from './stats.js';

export function welchT(before,after){
    const meanAfter = mean(after);
    const meanBefore = mean(before);
    const vAfter = Math.pow(stdDev(after),2);
    const vBefore = Math.pow(stdDev(before),2);

    const t = meanAfter === meanBefore ? 0 : (meanAfter-meanBefore)/Math.sqrt(((vAfter/after.length) + (vBefore/before.length)));

    const df = Math.pow(((vAfter/after.length) + (vBefore/before.length)),2) / ((Math.pow((vAfter/after.length),2))/(after.length-1) + (Math.pow((vBefore/before.length),2))/(before.length-1));

    
    return {t, df};

}

