export function distanceTable(series){
    distanceTableValidations(series);

    const table =[];

    for(let i in series){
        table[i]=[];
        for(let j in series){
            table[i][j]= Math.abs(series[i]-series[j]);
        }
    }

    return table;
}

export function avgBetween(x,y){
    avgBetValidation(x,y);

    let sum=0;
    for(const a of x){
        for(const b of y){
            sum += Math.abs(a-b);
        }
    }

    return sum/(x.length*y.length);
}

export function avgWithin(x){
    if(!x || x?.length <2 ) throw new Error();
    
    let sum =0;
    for(let i = 0; i< x.length; i++){
        for(let j = i+1; j< x.length; j++){
            sum += Math.abs(x[i]-x[j]);
        }
    }
    const pairs = x?.length*(x?.length-1)/2;
    return sum/pairs;
}

function avgBetValidation(x,y){
    if(!x || !y || x?.length <=0 || y?.length <=0) throw new Error();
}

function distanceTableValidations(series){
    if(!series || series?.length <=0) throw new Error();
}