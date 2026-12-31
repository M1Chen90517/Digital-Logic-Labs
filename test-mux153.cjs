const assert=require('node:assert/strict');
const {inspect,signals,correct}=require('./mux153');
let solutions=0;
for(let n=0;n<65536;n++){
  const wiring=Array.from({length:8},(_,i)=>signals[(n>>(2*i))&3]);
  const rows=inspect(wiring);
  rows.forEach((r,i)=>{
    const a=i>>2,b=(i>>1)&1,c=i&1;
    assert.equal(r.expected,(a^b^c)+2*((a&b)|(a&c)|(b&c)));
    assert.equal(r.ok,r.expected===r.out);
  });
  if(rows.every(r=>r.ok)){solutions++;assert.deepEqual(wiring,correct);}
}
assert.equal(solutions,1);
assert.throws(()=>inspect(Array(8)));
console.log('PASS 65536 wirings × 8 inputs, one solution');
