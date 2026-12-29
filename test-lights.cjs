const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/lights.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{style:{}}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`var mockTick=null;globalThis.setInterval=(cb,ms)=>{assert.equal(ms,250);mockTick=cb;return 1};globalThis.clearInterval=()=>{mockTick=null};for(const d of [1,2,4,8,16])for(const en of [true,false]){
 let a=0,r=0;
 for(let n=0;n<4096;n++){
 const m=decode(n,d,en);
 assert.equal(m.addr,a);assert.equal(m.rest,r);
 for(let j=0;j<8;j++)assert.equal((m.mask>>j)&1,Number(!en||a!==j));
 if(++r===d){r=0;a=(a+1)%8}
 }}
nodes.pulse.onclick();nodes.skip.onclick();assert.equal(total,4);
nodes.enable.checked=false;nodes.enable.onchange();assert.match(nodes.bits.textContent,/关闭/);
nodes.play.onclick();mockTick();assert.equal(total,5);nodes.play.onclick();assert.equal(mockTick,null);
nodes.div.value='8';nodes.div.onchange();assert.equal(total,0);
nodes.skip.onclick();assert.equal(total,8);nodes.reset.onclick();assert.equal(total,0);`,ctx);
console.log('PASS lights');
