const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/vote4.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext("for(let x=0;x<16;x++){let [a,b,c,d]=[1,2,4,8].map(i=>Number(!!(x&i)));const [n,v,t]=vote(x);assert.equal(n,a+b+c+d);assert.equal(v,!!(a*b*c+a*b*d+a*c*d+b*c*d));assert.equal(t,2*a+b+c+d>=3)}nodes.a.onclick();nodes.b.onclick();assert.equal(m,3);nodes.reset.onclick();assert.equal(m,0)",ctx);console.log("PASS vote4");
