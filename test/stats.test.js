import {test} from 'node:test';
import assert from 'node:assert';
import { mean } from '../src/stats.js';

test('mean of simple numbers', ()=>{
    assert.equal(mean([2,4,6]),4);
});


test('mean of empty array', ()=>{
    assert.throws(()=>mean([]));
});

test('mean of decimal numbers with tolerance', ()=>{
    assert.ok(Math.abs(mean([0.1,0.2])-0.15) < 1e-12);
});

test('non numbers mean', ()=>{
    assert.throws(()=>mean([2,'two',NaN]));
});

test('mean of single array', ()=>{
    assert.equal(mean([7]),7);
});


