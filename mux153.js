'use strict';
const signals=['0','1','C','¬C'];
const correct=['C','¬C','¬C','C','0','C','C','1'];
function inspect(wires){
  if(!Array.isArray(wires)||wires.length!==8||!Array.from(wires).every(s=>signals.includes(s)))
    throw Error('需要八根有效接线');
  return Array.from({length:8},(_,i)=>{
    const channel=i>>1,c=i&1;
    const values=[0,1,c,1-c];
    const read=p=>values[signals.indexOf(wires[p])];
    const out=read(channel)+2*read(4+channel);
    const expected=(i>>2)+((i>>1)&1)+c;
    return {channel,out,expected,ok:out===expected};
  });
}
if(typeof module!=='undefined')module.exports={inspect,signals,correct};
