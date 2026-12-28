const fs=require('fs'),assert=require('node:assert/strict')
const rows=name=>fs.readFileSync('assets/'+name+'.tsv','utf8').trimEnd().split(/\r?\n/).map(r=>r.split('\t'))
const index=rows('premium'),data=rows('premium-boards')
let count=0
data.forEach((row,i)=>{
 const id=+index[i][0]
 for(let j=2;j<row.length;j+=2){
  const b=row[j],o=row[j+1],a=Array.from(b,Number)
  let result
  switch(id){
   case 156:result=b[4]+b[6]+b[0];break
   case 158:{let n=0;for(const k of b.split(' ').map(Number)){while(n<k)n+=4;n-=k}result=n;break}
   case 159:case 340:{
    let [k,s]=id===159?[2,b]:b.split('/'),start=0;result=0
    for(let r=1;r<=s.length;r++){while(new Set(s.slice(start,r)).size>k)start++;result=Math.max(result,r-start)}
    break
   }
   case 246:result=+['11','69','88','96'].includes(b);break
   case 248:result=[11,69,88,96].filter(x=>x<=+b).length;break
   case 250:result=new Set(b.match(/\d/g)).size===1?3:2;break
   case 267:{
    const halves=new Set()
    for(let x=0;x<3;x++)for(let y=0;y<3;y++)if(x!==y)halves.add(b[x]+b[y]+b[3-x-y])
    result=halves.size;break
   }
   case 276:result=Array.from({length:2**+b},(_,x)=>x.toString(2).padStart(+b,'0')).filter(t=>!/000|111/.test(t)).length;break
   case 369:result=+b+1;break
   case 487:result=Math.max(...a.map((_,k)=>a.map((x,j)=>j===k?1:x).join('').split('0').reduce((m,t)=>Math.max(m,t.length),0)));break
   case 490:case 499:case 505:{
    const grid=b.split('/'),goal=id===499?4:8,queue=[[0,0,0]],seen=new Set()
    result=0
    while(queue.length){
     queue.sort((a,b)=>b[0]-a[0])
     let [cost,r,c]=queue.pop()
     if(seen.has(r*3+c))continue
     seen.add(r*3+c)
     if(r*3+c===goal){result=id===490?1:cost;break}
     for(const [x,y] of [[1,0],[-1,0],[0,1],[0,-1]]){
      let k=0
      while(grid[r+x*(k+1)]?.[c+y*(k+1)]==='1'){k++;if(id===499&&r+x*k===1&&c+y*k===1)break}
      if(k)queue.push([cost+k,r+x*k,c+y*k])
     }
    }
    break
   }
  }
  if(result!==undefined){assert.equal(String(result),o,id+' '+b);count++}
 }
})
console.log('PASS premium independent answers',count)
