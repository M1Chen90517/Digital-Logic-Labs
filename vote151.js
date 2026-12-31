'use strict';
function wire(minVotes){
  if(![1,2,3].includes(minVotes))throw RangeError('票数应在 1 至 3 之间');
  let mask=0;
  for(let i=0;i<8;i++){
    const count=(i>>2)+((i>>1)&1)+(i&1);
    if(count>=minVotes)mask|=1<<i;
  }
  return mask;
}
function checkRule(mask,minVotes){
  if(!Number.isInteger(mask)||mask<0||mask>255)throw RangeError('需要八位接线编码');
  const target=wire(minVotes);
  return Array.from({length:8},(_,addr)=>{
    const direct=(mask>>addr)&1,expected=(target>>addr)&1;
    const count=addr.toString(2).split('1').length-1;
    return {addr,direct,inverse:direct^1,expected,count,ok:direct===expected};
  });
}
if(typeof module!=='undefined')module.exports={wire,checkRule};
