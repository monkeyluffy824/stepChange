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

function distanceTableValidations(series){
    if(!series || series?.length <=0) throw new Error();
}