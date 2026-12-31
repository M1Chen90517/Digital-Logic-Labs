const assert=require('node:assert/strict');
const {stage,compare}=require('./compare85');
for(let a=0;a<256;a++)for(let b=0;b<256;b++){
 const r=compare(a,b);
 assert.equal(r.hi,Math.sign(a-b));
 assert.equal(r.lo,Math.sign(a%16-b%16));
 const bits=n=>n.toString(2).padStart(8,'0');
 const diff=[...bits(a)].findIndex((v,i)=>v!==bits(b)[i]);
 assert.equal(r.first,diff<0?-1:7-diff);
}
for(let a=0;a<16;a++)for(let b=0;b<16;b++)for(let p=-1;p<=1;p++)
 assert.equal(stage(a,b,p),a===b?p:Math.sign(a-b));
for(const v of [-1,1.5,256,NaN])assert.throws(()=>compare(v,0));
assert.throws(()=>stage(0,0,2));
console.log('PASS 65536 byte pairs, 768 stage inputs');
