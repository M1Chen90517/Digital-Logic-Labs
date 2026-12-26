const solve=require('./logic'), assert=require('node:assert/strict')
for(let i=0;i<8;i++){
  const a=i>>2,b=i>>1&1,c=i&1,n=a+b+c,d=a-b-c
  assert.deepEqual(solve(a,b,c),[[n%2,+(n>=2)],[(d+2)%2,+(d<0)],[+(n>1)],[n,+(n>=2)]])
}
console.log('PASS 4 circuits x 8 states')
