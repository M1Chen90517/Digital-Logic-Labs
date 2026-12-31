const assert=require('node:assert/strict');
const {readClock,formatClock,advance}=require('./clock160');
const fmt=n=>new Date(n*1000).toISOString().slice(11,19);
let state=readClock('00:00');
for(let n=0;n<86400;n++){
  const hold=advance(state,false);
  assert.deepEqual(hold.next,state);
  assert.ok(hold.changes.every(c=>!c.carry&&c.action==='保持'));
  const {next,changes}=advance(state);
  assert.equal(formatClock(next),fmt(n+1));
  assert.equal(formatClock(state),fmt(n));
  [86400,36000,3600,600,60,10].forEach((div,i)=>{
    assert.equal(changes[i].carry,(n+1)%div===0||(i===1&&n===86399));
  });
  state=next;
}
assert.equal(advance(readClock('23:59:59')).changes[0].action,'同步装零');
for(const s of ['24:00','23:60:00','01:02:60',''])assert.throws(()=>readClock(s));
assert.throws(()=>advance([2,4,0,0,0,0]));
console.log('PASS 86400 transitions and 86400 holds, all six carry flags');
