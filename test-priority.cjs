const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/priority.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`for(const n of [false,true])for(let i=0;i<(n?512:256);i++){
 const v=encode(n,n?2*i:i);
 const idx=i===0?-1:Math.floor(Math.log2(i))+Number(n);
 assert.equal(v.best,idx);assert.equal(v.out,(n?15:7)-Math.max(0,idx));
}
nodes.example.onclick();assert.match(nodes.winner.textContent,/I6/);
nodes.keys.onclick({target:{dataset:{key:'6'}}});assert.match(nodes.winner.textContent,/I2/);
nodes.mode.onclick();assert.equal(mask,0);assert.equal(nine,true);`,ctx);
console.log('PASS priority');

