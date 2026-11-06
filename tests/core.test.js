import {test} from 'node:test';import assert from 'node:assert/strict';import * as c from '../dist/core.js';
test('backpropagation learns all four XOR cases',()=>{const m=c.create();const before=c.train(m,1),after=c.train(m,6000);assert.ok(after<before/5);for(const [a,b,t]of [[-1,-1,0],[-1,1,1],[1,-1,1],[1,1,0]])assert.equal(c.predict(m,[a,b]).y>.5,t===1);assert.equal(m.epochs,6001)});
