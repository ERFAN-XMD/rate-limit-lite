const{createRateLimiter}=require('../src');const limiter=createRateLimiter({max:5,windowMs:60000});console.log(limiter.check('user-1'));
