// [sum, carry], [difference, borrow], vote, [fault count, alarm]
function solve(a,b,c){
  const p=a^b, majority=(a&b)|(a&c)|(b&c)
  return [[p^c,(a&b)|(p&c)], [p^c,((1-a)&b)|((1-p)&c)],
          [majority], [a+b+c,majority]]
}
if(typeof module!=='undefined')module.exports=solve
