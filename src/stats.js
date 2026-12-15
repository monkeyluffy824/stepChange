

/*
    * returns the mean of given array, input values must be numbers only.
    * @param {number[]} values
    * @returns {number} 
*/


export function mean(arr){
    if(!arr || !Array.isArray(arr)){
        throw new Error('input is not a proper array');
    }

    if(arr.length === 0){
        throw new Error('Empty Array Received');
    }

    let sum =0;

    arr.forEach(val=>{
        if(!Number.isFinite(val) || Number.isNaN(val)){
            throw new Error(`Invalid Value- {val}`); 
        }
        sum+=val;
    });

    return sum/arr.length;
}