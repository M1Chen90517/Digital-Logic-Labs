const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/modulo.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`for(let M=2;M<=256;M++)for(let x=0;x<M;x++)for(let e of [false,true])for(let r of [false,true]){
 const [a,b]=step(x,M,e,r);
 assert.equal(a,r?0:(x+Number(e))%M);
 assert.equal(b,Number(!r&&e&&x+1===M));
}
nodes.restart.onclick();nodes.last.onclick();assert.equal(q,24);nodes.edge.onclick();assert.equal(q,0);assert.equal(c,1);
nodes.base.value=16;nodes.apply.onclick();assert.equal(m,16);
nodes.base.value=1;nodes.apply.onclick();assert.equal(m,16);
nodes.last.onclick();nodes.clear.checked=true;nodes.edge.onclick();assert.equal(c,0);assert.equal(q,0);`,ctx);
console.log('PASS modulo');

