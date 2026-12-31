'use strict';
function stage(x,y,prior){
  if(![x,y].every(i=>Number.isInteger(i)&&i>=0&&i<16)||![-1,0,1].includes(prior))
    throw RangeError('需要两个四位数与一个合法比较结果');
  for(let i=3;i>=0;i--){
    const delta=((x>>i)&1)-((y>>i)&1);
    if(delta)return delta;
  }
  return prior;
}
function compare(a,b){
  if(![a,b].every(i=>Number.isInteger(i)&&i>=0&&i<=255))throw RangeError('请输入两个无符号字节');
  const lo=stage(a&15,b&15,0);
  return {lo,hi:stage(a>>4,b>>4,lo),first:31-Math.clz32(a^b)};
}
if(typeof module!=='undefined')module.exports={stage,compare};
