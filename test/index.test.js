const test=require('node:test');const assert=require('node:assert/strict');const{createRateLimiter}=require('../src');
test('blocks after limit',()=>{const l=createRateLimiter({max:2,windowMs:1000});assert.equal(l.check('u',0).allowed,true);assert.equal(l.check('u',1).allowed,true);assert.equal(l.check('u',2).allowed,false);assert.equal(l.check('u',1001).allowed,true);});
