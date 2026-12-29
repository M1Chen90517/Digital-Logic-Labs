'use strict';
// bit n of a function is F(A,B,C), with n = 4A+2B+C.
const KMap=(()=>{
  const ids=Array.from({length:8},(_,i)=>i);
  const count=x=>ids.filter(i=>x&(1<<i)).length;
  const cubes=[];
  for(let fixed=0;fixed<8;fixed++){
    for(let values=0;values<8;values++){
      if(values&~fixed)continue;
      const cells=ids.filter(n=>(n&fixed)===values);
      const mask=cells.reduce((m,i)=>m|(1<<i),0);
      const term=[4,2,1].map((b,i)=>fixed&b?'ABC'[i]+(values&b?'':'′'):'').join('')||'1';
      cubes.push({cells,mask,term,cost:count(fixed)});
    }
  }
  function solve(f){
    if(!Number.isInteger(f)||f<0||f>255)throw RangeError('真值表应为 8 位');
    const legal=cubes.filter(c=>(c.mask&f)===c.mask);
    const primes=legal.filter(c=>!legal.some(d=>d!==c&&(c.mask&d.mask)===c.mask));
    const memo=new Map([[0,{groups:[],cost:0}]]);
    function cover(left){
      if(memo.has(left))return memo.get(left);
      let best;
      const first=left&-left;
      for(const c of primes){
        if(!(c.mask&first))continue;
        const rest=cover(left&~c.mask);
        const alt={groups:[c,...rest.groups],cost:c.cost+rest.cost};
        if(!best||alt.groups.length<best.groups.length||
          (alt.groups.length===best.groups.length&&alt.cost<best.cost))best=alt;
      }
      memo.set(left,best);return best;
    }
    const solution=cover(f);
    return {...solution,expression:solution.groups.map(g=>g.term).join(' + ')||'0'};
  }
  return {solve,order:[0,1,3,2,4,5,7,6]};
})();
if(typeof module!=='undefined')module.exports=KMap;
