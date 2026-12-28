// Complete-catalog release checks with independent answer calculations on selected lessons.
const fs=require('fs'),assert=require('node:assert/strict')
const rows=p=>fs.readFileSync(p,'utf8').trimEnd().split(/\r?\n/).map(r=>r.split('\t'))
const src=rows('catalog-source.tsv'), index=rows('assets/catalog.tsv'), lessons=rows('assets/boards.tsv')
assert.equal(src.length,4152)
assert.equal(index.length,3356)
assert.deepEqual(index.map(r=>r[0]),src.filter(r=>r[1]==='0').map(r=>r[0]))
assert.equal(new Set(index.map(r=>r[0])).size,index.length)
assert.equal(lessons.length,index.length-10)
assert.equal(rows('coverage.tsv').filter(r=>r[3]==='pending').length,0)
let total=0,refs=0,checked=new Set,identical=[]
const sum=a=>a.reduce((s,n)=>s+n,0)
const freq=a=>[...new Set(a)].map(i=>a.filter(v=>v===i).length)
for(const [k,r] of lessons.entries()){
 const [id,,title]=index[k+10],map=new Map,answers=new Set
 assert.ok(r.length>=12&&r.length%2===0&&title&&r[0].length>5&&r[1].length>3,id)
 assert.ok(!/(https?:|www\.|leetcode\.com|\[object Object\]|\bNaN\b|\bundefined\b|\bInfinity\b)/.test(r.join('\n')),id)
 for(let j=2;j<r.length;j+=2){
  const b=r[j],o=r[j+1],a=Array.from(b,Number);let v;
  assert.ok(!map.has(b)&&b.trim()&&o.length&&o.length<=20&&!/\s/.test(o),id+' '+b)
  map.set(b,o);answers.add(o);total++
  switch(+id){
   case 1952:v=Array.from({length:+b},(_,i)=>i+1).filter(i=>b%i===0).length===3?'Y':'N';break
   case 1979:v=Math.max(...a);while(Math.min(...a)%v||Math.max(...a)%v)v--;break
   case 2009:v=a.length-new Set(a).size;break
   case 2048:{let i=+b;do{i++}while([...String(i)].some(j=>String(i).split(j).length!==Number(j)+1));v=i;break}
   case 2110:v=0;for(let i=0;i<a.length;i++)for(let j=i;j<a.length&&a[j]===a[i]-j+i;j++)v++;break
   case 2166:{let bits=0;for(let i of a)bits=i===6?bits^31:bits|1<<(5-i);v=bits.toString(2).padStart(5,'0');break}
   case 2259:v=Math.max(...a.flatMap((d,i)=>d===a[0]?[Number(b.slice(0,i)+b.slice(i+1))]:[]));break
   case 2341:v=freq(a).reduce((t,i)=>t+Math.floor(i/2),0);v=''+v+(a.length-2*v);break
   case 2357:{v=0;let t=a;while(t.length){let j=Math.min(...t);t=t.map(i=>i-j).filter(Boolean);v++}break}
   case 2376:v=Array.from({length:+b},(_,i)=>String(i+1)).filter(t=>new Set(t).size===t.length).length;break
   case 2413:v=+b;while(v%2)v+=Number(b);break
   case 2483:{let best=99;for(let i=0;i<=8;i++){let t=a.filter((j,k)=>j!==+(k<i)).length;if(t<best){best=t;v=i}}break}
   case 2521:{let t=a.reduce((x,y)=>x*y,1);v=0;for(let i=2;i<=t;i++)if(!(t%i)){v++;while(t%i===0)t/=i}break}
   case 2552:{v=0;for(let i=0;i<3;i++)for(let j=i+1;j<4;j++)for(let l=j+1;l<5;l++)for(let h=l+1;h<6;h++)if(a[i]<a[l]&&a[l]<a[j]&&a[j]<a[h])v++;break}
   case 2607:{v=100;for(let i=1;i<=6;i++)for(let j=1;j<=6;j++)v=Math.min(v,sum(a.map((n,k)=>Math.abs(n-(k%2?j:i)))));break}
   case 2671:v=freq(a.slice(1)).includes(2)?'Y':'N';break
   case 2718:{let t=b.replace('/','').split('').map(Number),g=Array(9).fill(0);for(let i=0;i<9;i++){if(i<3)g[i]=t[0];if(i%3===1)g[i]=t[1];if(i>=6)g[i]=t[2];if(i%3===0)g[i]=t[3];if(i>=3&&i<6)g[i]=t[4];if(i%3===2)g[i]=t[5]}v=sum(g);break}
   case 2789:{function solve(t){let m=Math.max(...t);for(let i=1;i<t.length;i++)if(t[i-1]<=t[i])m=Math.max(m,solve([...t.slice(0,i-1),t[i-1]+t[i],...t.slice(i+1)]));return m}v=solve(a);break}
   case 2864:{let t=[...b].sort().reverse();v=t.includes('1')?t.slice(1).join('')+'1':'X';break}
   case 2914:v=(b.match(/../g)||[]).filter(i=>i==='10'||i==='01').length;break
   case 3005:{let f=freq(a);v=f.filter(i=>i===Math.max(...f)).reduce((l,i)=>l+i,0);break}
   case 3101:{v=0;for(let i=0;i<8;i++){let j=i;do{j++;v++}while(j<8&&a[j]!==a[j-1])}break}
   case 3240:{let masks=[];for(let t=0;t<512;t++){let p=t.toString(2).padStart(9,'0');if([...p].filter(i=>i==='1').length%4===0&&[0,1,2].every(i=>p[i]===p[i+6]&&p[i*3]===p[i*3+2]))masks.push(p)}v=Math.min(...masks.map(p=>[...b.replaceAll('/','')].filter((i,j)=>i!==p[j]).length));break}
   case 3340:v=a[0]+a[2]+a[4]===a[1]+a[3]+a[5]?'Y':'N';break
   case 3432:v=a.slice(1).filter((_,i)=>(sum(a.slice(0,i+1))-sum(a.slice(i+1)))%2===0).length;break
   case 3536:v=Math.max(...a.flatMap((n,i)=>a.map((m,j)=>i===j?0:n*m)));break
   case 3658:{let n=+b,l=0,h=0;for(let i=1;i<=2*n;i++)if(i%2)l+=i;else h+=i;let d=l;while(l%d||h%d)d--;v=[l,h,d].join(',');break}
   case 3726:v=Number(b.replaceAll('0',''));break
   case 3857:{let t=[0,0];for(let i=2;i<=+b;i++)t.push(Math.min(...t.slice(1).map((l,k)=>l+t[i-k-1]+(k+1)*(i-k-1))));v=t[+b];break}
   case 3947:{v=0;for(let k=0;k<64;k++){let t=a.filter((_,i)=>k>>i&1).sort().reverse();if(sum(t.filter((_,i)=>!(i%2)))<=8)v=Math.max(v,t.length)}break}
   case 4001:v=[0,1,2].map(i=>a[i]+a[i+4]).join(',');break
   case 4145:v=0;for(let i=0;i<a.length;i++)for(let l=i+1;l<a.length;l++)if(a[i]===a[l]&&!a.slice(i+1,l).includes(a[i]))v++;break
   case 4151:{let t=[];for(let j=0;j<a.length;j++){let s=0,m=10,M=0;for(let i=j;i>=0;i--){m=Math.min(m,a[i]);M=Math.max(M,a[i]);s+=Math.floor(M/m)}t.push(s)}v=t.join(',');break}
  }
  if(v!==undefined){assert.equal(String(v),o,id+' '+b);checked.add(id);refs++}
 }
 assert.ok(answers.size>=2,id)
 if([...map].every(([i,v])=>i===v))identical.push(id)
}
assert.deepEqual(identical,[])
console.log('PASS complete inventory',index.length,'public levels,',total,'boards. Additional independent answers',refs,'in',checked.size,'levels.')


