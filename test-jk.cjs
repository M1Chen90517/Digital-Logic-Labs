const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/jk.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext("for(let s=0;s<2;s++)for(let x=0;x<256;x++){let y=s;for(let i=0;i<8;i+=2){const p=(x>>i)&3;const z=edge(p>>1,p&1,y);assert.equal(z,[y,0,1,1-y][p]);y=z}}\nnodes.j.onclick();assert.equal(q,0);nodes.clock.onclick();assert.equal(q,1);nodes.k.onclick();nodes.clock.onclick();assert.equal(q,0);nodes.clock.onclick();nodes.reset.onclick();assert.equal(q,0)",ctx);console.log("PASS jk");
