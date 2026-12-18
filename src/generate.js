/**
 * Seeded random number generator (mulberry32).
 * @param {number} seed
 * @returns {() => number} returns a number from 0 (included) to 1 (excluded) on each call // stanard function noty built by me
 */
export function mulberry32(seed) {
  let a = seed | 0;
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function randomNormal(random){
    const u1= 1-random();
    const u2= random();
    const r = Math.sqrt(-2*Math.log(u1));
    const theta = 2*Math.PI*u2;

    return r*Math.cos(theta);
}

export function makeSeries({n, level, noise=0, jumpAt=n, jumpSize=0, seed}){
    makeSeriesValidations({n, noise, jumpAt, seed});
    const res =[];
    const arr = Array.from({ length: n }, (_, i) => i);
     const random = mulberry32(seed);
    arr.forEach(i=> res[i]= level+ (i>=jumpAt ? jumpSize:0) + noise*randomNormal(random));
    return res;

}

function makeSeriesValidations({n, noise, jumpAt, seed}){
    if(n<= 0 || Number.isNaN(n) || !Number.isInteger(n) || !Number.isFinite(n)){
        throw new Error('n is not valid');
    }

    if(noise < 0 || !Number.isFinite(noise)){
        throw new Error('noise is not valid')
    }

    if(!Number.isFinite(jumpAt) || jumpAt < 0 || jumpAt > n){
        throw new Error('jumpAt is not valid');
    }

    if(!Number.isFinite(seed) || !Number.isInteger(seed) || seed <0){
        throw new Error('seed is not valid');
    }
}