import { mean,stdDev} from './stats.js';
import jstat from 'jstat';

const {jStat} = jstat;

export function welchT(before,after){
    const meanAfter = mean(after);
    const meanBefore = mean(before);
    const vAfter = Math.pow(stdDev(after),2);
    const vBefore = Math.pow(stdDev(before),2);

    const t = meanAfter === meanBefore ? 0 : (meanAfter-meanBefore)/Math.sqrt(((vAfter/after.length) + (vBefore/before.length)));

    const se = ((Math.pow((vAfter/after.length),2))/(after.length-1) + (Math.pow((vBefore/before.length),2))/(before.length-1));

    if(se === 0){
        return {t: ( meanAfter === meanBefore ) ? 0: (Math.sign(meanAfter-meanBefore)*Infinity), df: before.length +after.length -2}
    }


    const df = Math.pow(((vAfter/after.length) + (vBefore/before.length)),2) / se ;

    
    return {t, df};

}


export function tTestP(before,after){
    const {t, df} = welchT(before,after);
    return (t === Infinity || t === -Infinity) ? 0: 2*jStat.studentt.cdf(-Math.abs(t),df);
}

