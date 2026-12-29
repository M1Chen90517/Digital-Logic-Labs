const assert=require('node:assert/strict'),{solve,order}=require('./kmap.js');
// Independent oracle: combine all 27 possible products using 0/1 dynamic programming.
// Weight 100 for a product plus one per literal guarantees lexicographic cost.
const best=Array(256).fill(Infinity);best[0]=0;
for(const a of ['0','1','-'])for(const b of ['0','1','-'])for(const c of ['0','1','-']){
  const s=a+b+c, match=new RegExp('^'+s.replaceAll('-','.')+'$');
  let mask=0;
  for(let i=0;i<8;i++)if(match.test(i.toString(2).padStart(3,'0')))mask|=1<<i;
  const prev=best.slice();
  for(let f=0;f<256;f++)best[f|mask]=Math.min(best[f|mask],prev[f]+100+s.replaceAll('-','').length);
}
for(let f=0;f<256;f++){
  const {groups,cost,expression}=solve(f);
  assert.equal(groups.length*100+cost,best[f]);
  assert.equal(groups.reduce((v,g)=>v|g.mask,0),f);
  for(let n=0;n<8;n++){
    const high=expression.split(' + ').some(term=>term==='1'||(term!=='0'&&
      term.match(/[ABC]′?/g).every(x=>Boolean(n&(4>>'ABC'.indexOf(x[0])))===(x.length===1))));
    assert.equal(+high,(f>>n)&1);
  }
}
assert.deepEqual(order,[0,1,3,2,4,5,7,6]);
assert.equal(solve(0x55).expression,'C′');
assert.equal(solve(0xe8).groups.length,3);
assert.equal(solve(0x96).groups.length,4);
assert.throws(()=>solve(256));
console.log('PASS | all 256 functions, 2048 evaluations, independent cost optimum');
