// A very basic detector which fails are multiple real world scenarios but a;ll test are passed.


export function thresholdDetector(series, pct){
    thresoldValidations(series,pct);
    let arr=[];
    for(let i=1; i< series.length; i++){
        const change = (series[i]-series[i-1])/series[i-1]*100;
        if(change > pct){
            arr.push(i);
        }
    }

    return arr;
}

function thresoldValidations(series, pct){
    if(pct < 0 || !Number.isFinite(pct)){
        throw new Error('pct should be positive');
    }

    if(!series || series?.length ==0){
        throw new Error('Series cant be empty');
    }
}