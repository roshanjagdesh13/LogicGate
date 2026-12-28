const fs=require('fs'),assert=require('node:assert/strict')
function csv(s){
 let quoted=false,v='',r=[],rows=[]
 function push(){r.push(v.trim());v=''}
 for(let i=0;i<s.length;i++){
  let c=s[i]
  if(c==='"'){
   if(quoted&&s[i+1]==='"'){v+='"';i++}
   else quoted=!quoted
  }else if(!quoted&&c===',')push()
  else if(!quoted&&(c==='\r'||c==='\n')){
   push();if(r.some(Boolean))rows.push(r);r=[]
  }else v+=c
 }
 assert(!quoted);push();if(r.some(Boolean))rows.push(r)
 return rows
}
function parse(files){
 const out=[],seen=new Set(),counts={}
 for(const {name,csv:s} of files){
  const [,company,period]=name.match(/^(.+)_(alltime|6months|1year|2year)\.csv$/i)||[]
  assert(company&&!seen.has(name),name);seen.add(name)
  const data=csv(s)
  if(data[0]?.[0].toUpperCase()==='ID')data.shift()
  counts[name]=data.length
  for(const row of data){
   const [id,title,accept,difficulty,freq]=row
   assert(row.length===6&&/^[1-9]\d*$/.test(id)&&title&&/^(Easy|Medium|Hard)$/i.test(difficulty)&&!/[\t\r\n]/.test(row.join('')),JSON.stringify([name,row]))
   out.push([company,period,+id,title,difficulty,freq,accept])
  }
 }
 return {counts,out}
}
if(require.main===module){
 const data=parse(JSON.parse(fs.readFileSync(process.argv[2],'utf8')))
 const {out,counts}=data
 console.log(Object.keys(counts).length,'files',out.length,'rows',new Set(out.map(r=>r[0])).size,'companies',new Set(out.map(r=>r[2])).size,'ids')
 fs.writeFileSync(__dirname+'/snapshot.json',JSON.stringify(data))
}
module.exports={parse,csv}
