const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/phase60.html','utf8');
const nodes=Object.fromEntries([...html.matchAll(/id="(\w+)"/g)].map(m=>[m[1],{}]));
const ctx=vm.createContext({document:{getElementById:id=>nodes[id]},assert,nodes});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
vm.runInContext(`function check(t){
 let i=(t%60+60)%60;
 const j=i<20?0:i<25?1:i<55?2:3;
 assert.equal(s,j);assert.equal(r,[20,25,55,60][j]-i);
 assert.equal(+nodes.cursor.value,i);
}
for(let i=0;i<600;i++){check(i);nodes.next.onclick()}
for(let i=0;i<60;i++){
 seek(i);nodes.prev.onclick();check(i-1);
 seek(i);nodes.jump.onclick();check(i<20?20:i<25?25:i<55?55:0);
}
nodes.b.onclick();check(20);nodes.d.onclick();check(55);nodes.start.onclick();check(0);`,ctx);
console.log('PASS phase60');

