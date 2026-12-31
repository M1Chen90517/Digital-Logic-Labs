'use strict';
function readClock(time){
  if(!/^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d)?$/.test(time))throw Error('请输入有效的 24 小时时间');
  return (time.length===5?time+':00':time).replaceAll(':','').split('').map(Number);
}
function formatClock(d){return d.join('').match(/../g).join(':')}
function advance(d,enable=true){
  if(!Array.isArray(d)||d.length!==6||!Array.from(d).every(v=>Number.isInteger(v)&&v>=0&&v<=9)
      ||d[2]>5||d[4]>5||10*d[0]+d[1]>23)throw Error('非法 BCD 时间');
  const next=d.slice(),changes=[];
  let carry=enable;
  // 所有组合判定来自前一拍，不能先清掉 23 的个位再去判断十位。
  const late=d[0]===2&&d[1]===3;
  for(let i=5;i>=0;i--){
    let action='保持';
    if(carry){
      const loadZero=((i===2||i===4)&&d[i]===5)||(i<=1&&late);
      carry=loadZero||d[i]===9;
      next[i]=carry?0:d[i]+1;
      action=loadZero?'同步装零':carry?'十进制回绕':'加一';
    }
    changes[i]={action,carry};
  }
  return {next,changes};
}
if(typeof module!=='undefined')module.exports={readClock,formatClock,advance};
