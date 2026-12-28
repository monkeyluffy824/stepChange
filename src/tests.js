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

export function ranks(values){
    const order = values.map((value,index)=>({value,index}));
    order.sort((x,y)=>x.value-y.value);
    const result = [];
    let start =0;
    console.log(order);
    while(start < order.length){
        let end = start;
        while(end + 1 < order.length &&
    order[end].value === order[end + 1].value){
            end += 1;
        }
        const rank = ((start+1) + (end+1))/2;
        for (let i = start; i <= end; i++) {
            result[order[i].index] = rank;
        }
        start = end+1;
    }

    return result;
}

export function mannWhitneyU(before,after){
    whitnwyValidation(before,after);

    const arr = ranks([...before,...after]);
    let sum =0;
    for(let i= before.length; i< arr.length; i++){
        sum +=arr[i];
    }

    return sum - ((after.length*(after.length+1))/2)
}

function whitnwyValidation(before,after){
    if(!before || before.length === 0){
        throw new Error();
    }

    if(!after || after.length === 0){
        throw new Error();
    }
}
