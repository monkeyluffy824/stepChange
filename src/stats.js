

/*
    * returns the mean of given array, input values must be numbers only.
    * @param {number[]} values
    * @returns {number} 
*/


export function mean(arr){
    emptyArrayCheck(arr);
    let sum =0;
    arr.forEach(val=>{
        sum+=val;
    });
    return sum/arr.length;
}

/*
    * returns the median of given array, input values must be numbers only.
    * @param {number[]} values
    * @returns {number} 
*/
export function median(arr){
    emptyArrayCheck(arr);
    const temp = Array.from(arr);
    temp.sort((a, b) => a - b);
    const middle = Math.floor(arr.length/2);
    if(arr.length%2 === 0 ){
        return (temp[middle-1] + temp[middle])/2;
    }else{
        return temp[middle];
    }
   
}

export function stdDev(arr){
    emptyArrayCheck(arr);
    stdValidations(arr);
    const mea = mean(arr);
    let sum =0;
    arr.forEach(val=>{
        sum += Math.pow((val-mea),2);
    });

    return Math.sqrt(sum/(arr.length-1));
}

function emptyArrayCheck(arr){
    if(!arr || !Array.isArray(arr)){
        throw new Error('input is not a proper array');
    }

    if(arr.length === 0){
        throw new Error('Empty Array Received');
    }

    arr.forEach(val=>{
        if(!Number.isFinite(val) || Number.isNaN(val)){
            throw new Error(`Invalid Value- {val}`); 
        }
    });
}


function stdValidations(arr){
    if(arr.length< 2){
        throw new Error('stdDev needs at least two values');
    }
}
