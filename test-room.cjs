const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/room.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`for(let prev=-1;prev<=1;prev++)for(let v=0;v<=400;v++){
 const low=prev===-1?189:180, high=prev===1?271:280;
 assert.equal(classify(v,prev),Number(v>=high)-Number(v<=low));
}
for(const goal of [0,1,1,1,1,0]){nodes.demo.onclick();assert.equal(q,goal)}
nodes.reset.onclick();nodes.more.onclick();assert.equal(t,231);
nodes.less.onclick();assert.equal(t,230);sample(0);nodes.less.onclick();assert.equal(t,0);`,ctx);
console.log('PASS room');

