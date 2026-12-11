import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../dist/core.js';
test('backpropagation learns all four XOR cases',()=>{const m=c.create();const before=c.train(m,1),after=c.train(m,6000);assert.ok(after<before/5);for(const [a,b,t]of [[-1,-1,0],[-1,1,1],[1,-1,1],[1,1,0]])assert.equal(c.predict(m,[a,b]).y>.5,t===1);assert.equal(m.epochs,6001)});

test('invalid training settings preserve the current model',()=>{
 const model=c.create(),before=structuredClone(model);
 for(const epochs of [NaN,Infinity,0,-2,1.2,10001])assert.throws(()=>c.train(model,epochs),RangeError);
 for(const rate of [NaN,Infinity,0,-1,1.01])assert.throws(()=>c.train(model,1,rate),RangeError);
 assert.deepEqual(model,before);
});

test('logit-space cross-entropy remains finite and nonnegative for saturated predictions',()=>{
 const model=c.create();
 model.bias=1000;
 assert.equal(c.crossEntropy(model),500);
 model.bias=-1000;
 assert.equal(c.crossEntropy(model),500);
 const regular=c.create(),before=c.crossEntropy(regular);
 assert.ok(c.train(regular,3000)<before*.01);
});
