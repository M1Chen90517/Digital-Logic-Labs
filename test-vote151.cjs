const assert=require('node:assert/strict');
const {wire,checkRule}=require('./vote151');
assert.deepEqual([1,2,3].map(wire),[0xfe,0xe8,0x80]);
for(let n=1;n<=3;n++){
 let valid=0;
 for(let mask=0;mask<256;mask++){
  const rows=checkRule(mask,n);
  if(rows.every(x=>x.ok))valid++;
  let i=0;
  for(const a of [0,1])for(const b of [0,1])for(const c of [0,1]){
   const x=rows[i++];
   assert.equal(x.addr,4*a+2*b+c);
   assert.equal(x.count,a+b+c);
   assert.equal(x.expected,Number(a+b+c>=n));
   assert.equal(x.direct,Math.floor(mask/2**x.addr)%2);
   assert.equal(x.inverse,1-x.direct);
   assert.equal(x.ok,x.direct===x.expected);
  }
 }
 assert.equal(valid,1);
}
assert.throws(()=>wire(0));
assert.throws(()=>checkRule(256,1));
console.log('PASS 3 rules × 256 masks × 8 votes');
