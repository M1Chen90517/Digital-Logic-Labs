const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/adder2.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<2;z++){
 const m=run(x,y,z);
 assert.equal(m.h*4+m.s1*2+m.s0,x+y+z);
 assert.equal(m.k,Math.floor((x%2+y%2+z)/2));assert.equal(m.cmp,Math.sign(x-y));
}
nodes.ex2.onclick();assert.match(nodes.sum.textContent,/100/);
nodes.ex3.onclick();nodes.cin.onclick();assert.match(nodes.sum.textContent,/011/);
nodes.ex1.onclick();nodes.a1.onclick();nodes.b0.onclick();assert.equal(a,3);assert.equal(b,0);`,ctx);
console.log('PASS adder2');

