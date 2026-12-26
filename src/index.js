function createRateLimiter(options={}){const windowMs=options.windowMs||60000;const max=options.max||60;const hits=new Map();
function check(key,now=Date.now()){const id=String(key);let item=hits.get(id);if(!item||now>=item.resetAt){item={count:0,resetAt:now+windowMs};hits.set(id,item);}item.count++;const allowed=item.count<=max;return{allowed,limit:max,remaining:Math.max(0,max-item.count),resetAt:item.resetAt,retryAfterMs:allowed?0:item.resetAt-now};}
function reset(key){if(key===undefined)hits.clear();else hits.delete(String(key));}
return{check,reset,size:()=>hits.size};}
module.exports={createRateLimiter};
