const fs=require('fs'),assert=require('assert/strict')
const read=f=>fs.readFileSync(f,'utf8').trim().split(/\r?\n/).map(l=>l.split('\t'))
const ids=read('assets/catalog.tsv').map(p=>+p[0]),all=read('catalog-source.tsv').filter(p=>p[1]==='0').map(p=>+p[0])
assert.deepEqual(ids,all.slice(0,ids.length))
const banks=read('assets/boards.tsv')
assert.equal(banks.length,ids.length-10)
let cases=0,reference=0,checked=new Set
for(let [i,row] of banks.entries()){
 const id=ids[i+10],inputs=new Map
 for(let j=2;j<row.length;j+=2){
  const input=row[j],o=row[j+1],a=[...input].map(Number)
  assert.ok(input.length>0&&o.length>0&&!inputs.has(input))
  cases++;inputs.set(input,o)
  let expected
  switch(id){
   case 1653:expected=7;for(let mask=0;mask<128;mask++){let v=a.map((_,i)=>mask>>i&1?input[i]:'').join('');if(!v.includes('BA'))expected=Math.min(expected,7-v.length)}break
   case 1664:expected=a.filter((_,j)=>a.filter((_,i)=>i!==j).reduce((t,v,i)=>t+(i%2?v:-v),0)===0).length;break
   case 1689:expected=0;while(a.some(i=>i)){for(let i in a)if(a[i])a[i]--;expected++}break
   case 1695:expected=0;for(let i=0;i<6;i++){let t=0,b=new Set;for(let v of a.slice(i)){if(b.has(v))break;t+=v;b.add(v);expected=Math.max(expected,t)}}break
   case 1703:{let h=a.flatMap((v,i)=>v?[i]:[]);expected=100;for(let i=0;i+h.length<=8;i++)expected=Math.min(expected,h.reduce((t,j,k)=>t+Math.abs(j-k-i),0));break}
   case 1716:expected=0;for(let i=0;i<Number(input);i++)expected+=1+(i%7)+Math.trunc(i/7);break
   case 1723:{let h=new Set([0]),total=0;for(let v of a){total+=v;for(let t of [...h])h.add(t+v)}expected=Math.min(...[...h].filter(v=>2*v>=total));break}
   case 1749:{let t=[0];for(let v of input.split(' '))t.push(t.at(-1)+Number(v));expected=Math.max(...t)-Math.min(...t);break}
   case 1752:expected=a.some((_,i)=>input.slice(i)+input.slice(0,i)===a.slice().sort().join(''))?'Y':'N';break
   case 1753:expected=0;while(a.sort().at(-2)>0){a[2]--;a[1]--;expected++}break
   case 1798:{let h=new Set([0]);for(let v of a)for(let t of [...h])h.add(v+t);expected=0;while(h.has(expected))expected++;break}
   case 1800:expected=0;for(let i=0,t=0;i<a.length;i++){t=a[i]>a[i-1]?t+a[i]:a[i];expected=Math.max(expected,t)}break
   case 1819:{let h=new Set;for(let i=1;i<=6;i++){let b=a.filter(v=>v%i===0);if(b.length&&![2,3,5].some(j=>b.every(v=>v%(j*i)===0)))h.add(i)}expected=h.size;break}
   case 1830:{let h=new Set;function visit(t,l){if(!l)h.add(t);for(let j=0;j<l.length;j++)visit(t+l[j],l.slice(0,j)+l.slice(j+1))}visit('',input);expected=[...h].sort().indexOf(input);break}
   case 1863:expected=0;for(let i=0;i<16;i++)expected+=a.reduce((v,j,k)=>i>>k&1?v^j:v,0);break
   case 1887:expected=0;while(new Set(a).size>1){let m=Math.max(...a);a[a.indexOf(m)]=Math.max(...a.filter(v=>v!==m));expected++}break

   case 160:{const [p,q]=input.split(' / ');expected=[...p].find(c=>q.includes(c))||'X';break}
   case 162:expected=1+a.findIndex((v,j)=>v>(a[j-1]??0)&&v>(a[j+1]??0));break
   case 164:{const q=[...new Set(a)].sort();expected=Math.max(0,...q.slice(1).map((v,i)=>v-q[i]));break}
   case 172:{let z=1n;for(let i=1n;i<=+input;i++)z*=i;expected=String(z).match(/0*$/)[0].length;break}
   case 178:expected=a.map(v=>1+[...new Set(a)].sort().reverse().indexOf(v)).join('');break
   case 190:expected=Number.parseInt([...input].reverse().join(''),2).toString(2).padStart(8,'0');break
   case 191:{let n=parseInt(input,2);expected=0;while(n){expected++;n&=n-1}break}
   case 198:case 213:{const rob=t=>t.reduce(([x,y],n)=>[y,Math.max(y,x+n)],[0,0])[1];expected=id===198?rob(a):Math.max(rob(a.slice(1)),rob(a.slice(0,-1)));break}
   case 201:{let [l,h]=input.split('–').map(Number),k=0;while(l<h){k++;l>>=1;h>>=1}expected=l<<k;break}
   case 204:{let z=0;for(let i=2;i<+input;i++){let v=true;for(let j=2;j<i;j++)if(i%j===0)v=false;z+=+v}expected=z;break}
   case 206:expected=a.reduce((t,n)=>n+t,'');break
   case 217:expected=new Set(a).size<a.length?'Y':'N';break
   case 258:expected=1+(+input-1)%9;break
   case 300:{let ends=[];for(let v of a){let i=ends.findIndex(n=>n>=v);if(i<0)i=ends.length;ends[i]=v}expected=ends.length;break}
   case 319:expected=Array.from({length:+input},(_,i)=>i+1).filter(v=>Math.sqrt(v)%1===0).length;break
   case 342:case 326:{let p=+input;while(p>1)p/=id===342?4:3;expected=p===1?'Y':'N';break}
   case 376:{let up=1,down=1;a.slice(1).forEach((v,i)=>{if(v>a[i])up=down+1;if(v<a[i])down=up+1});expected=Math.max(up,down);break}
   case 407:{let t=input.split('/').join('').split('').map(Number);expected=0;for(let h=t[4]+1;[1,3,5,7].every(j=>t[j]>=h);h++)expected++;break}
   case 409:expected=input.length-Math.max(0,[...new Set(input)].filter(v=>(input.split(v).length-1)%2).length-1);break
   case 421:{expected=0;for(let p of a)for(let q of a)expected=Math.max(expected,p^q);break}
   case 441:expected=0;for(let n=+input;n>expected;)n-=++expected;break
   case 463:{let q=input.split('/');expected=0;for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(q[i][j]==='1')expected+=4-2*(q[i-1]?.[j]==='1')-2*(q[i][j-1]==='1');break}
   case 485:expected=Math.max(0,...(input.match(/1+/g)||[]).map(t=>t.length));break
   case 493:expected=0;for(let i=1;i<a.length;i++)expected+=a.slice(0,i).filter(v=>v>2*a[i]).length;break
  }
  if(expected!==undefined){checked.add(id);reference++;assert.equal(String(expected),o,id+' '+input)}
 }
}
console.log('Independent checks:',reference,'boards in',checked.size,'levels. Verified structure:',cases,'boards')

