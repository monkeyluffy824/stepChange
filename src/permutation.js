import { mean} from './stats.js';
import { mulberry32 } from './generate.js';

export function shuffleInPlace(arr, rand){
    shuffleInPlaceValidations(arr,rand);
    let i = arr.length-1;
    while(i>0){
        let j = Math.floor(rand()*(i+1));
        let temp = arr[j];
        arr[j] = arr[i];
        arr[i] = temp;
        i -=1;
    }

    return arr;
}

export function permutationTest(before, after, {shuffles = 2000, seed =1}={}){
    permutationTestValidations(shuffles);
    let count =0;
    const observed = mean(after)- mean(before);
    const pooled = [...before, ...after];
    const rand = mulberry32(seed);
    let shuffle = shuffles;
    while(shuffle >0){
        shuffleInPlace(pooled, rand);
        count += (mean(pooled.slice(before.length))-mean(pooled.slice(0,before.length))) >= observed ? 1:0;
        shuffle -= 1;
    }

    return (count+1)/(shuffles+1);
}

function shuffleInPlaceValidations(arr, rand){
    if(!arr || arr.length ==0){
        throw new Error();
    }

    if(!rand){
        throw new Error();
    }
}

function permutationTestValidations(shuffles){
    if(!Number.isInteger(shuffles)|| shuffles<=0){
        throw new Error();
    }
}