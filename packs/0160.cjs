exports.first=160;exports.last=200
exports.make=function make(id,C){
const {r,seq,pick,join,sum,sort,uniq,rev,yes,max,min,shuffle,sub,perm,str,chunks}=C
const a=seq(6,()=>1+r(6)),s=join(a),b=sort(a),w=str(6),d=shuffle('123456789').slice(0,6).map(Number),k=1+r(4),x=1+r(89),y=2+r(8)
const f=(q,h,i,o)=>[q,h,String(i),String(o)],cat=p=>join(p)||'X',count=(p,t)=>[...p].filter(v=>v===t).length,abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',prime=v=>v>1&&!seq(Math.floor(Math.sqrt(v))-1,i=>i+2).some(j=>v%j===0),bits=x.toString(2),ds=join(d),slash=q=>q.join('/'),rows=q=>slash(q.match(/.../g)),grid=str(9,'01')
const col=v=>v>26?col(Math.floor((v-1)/26))+abc[(v-1)%26]:abc[v-1]
const digits=p=>[...String(p)].map(Number)
const sets=(n,t)=>sub(seq(n,i=>i+1),t)
switch(id){
case 160:{let p=join(shuffle('ABCDE')),u=p.slice(0,2)+p.slice(k+1),v=p.slice(2, k+1)+p.slice(k+1)
if(!v||!p.slice(k+1))v='FG'
return f('Each letter is a node identity. Enter the first shared node, or X if disjoint.','Line up the tails. Shared nodes force the same remaining chain.',u+' / '+v,[...u].find(z=>v.includes(z))||'X')}
case 162:return f('Find the leftmost peak position from 1. A peak beats both neighbors. Outside is lower.','Stop at the first downward step, or take the final tile if always rising.',ds,1+d.findIndex((v,i)=>v>(d[i-1]||0)&&v>(d[i+1]||0)))
case 164:return f('Find the largest gap between neighbors after sorting.','Sort from low to high. Compare each tile only with the one before it.',s,max(b.slice(1).map((v,i)=>v-b[i])))
case 165:{let p=pick([k,y]),z=pick([x,y]);return f('Which version is newer? L for left, R for right, E for equal.','Compare integer sections in order. Ignore leading zeros within a section.',k+'.0'+y+' / '+p+'.'+z,k===p&&y===z?'E':k>p||k===p&&y>z?'L':'R')}
case 166:{let n=x%y,h='',seen=new Map()
while(n&&!seen.has(n)){seen.set(n,h.length);n*=10;h+=Math.floor(n/y);n%=y}
return f('Write the recurring digit block of this fraction. Use X if it terminates.','In long division the first repeated remainder marks where the loop began.',x+'/'+y,n?h.slice(seen.get(n)):'X')}
case 167:{let z=sort(d),p=pick(sub(z,2)),t=sum(p);return f('Choose two different positions summing to target. Enter the earliest pair in order from 1.','Begin at both ends. Drop the smaller end for a low sum or the larger for a high one.',join(z)+' / '+t,join(sets(6,2).find(([i,j])=>z[i-1]+z[j-1]===t)))}
case 168:case 171:{let j=x*5;return f(id===168?'Convert a column number to letters. A is 1 and Z is 26.':'Convert these column letters to a number. A is 1 and Z is 26.','Each earlier place is worth 26 times as much. Subtract one before taking each base-26 remainder.',id===168?j:col(j),id===168?col(j):j)}
case 169:{let z=shuffle([y,y,y,y,...a.slice(0,3)]);return f('Find the value occupying more than half the slots.','Cancel pairs of unlike values. A strict majority will survive.',join(z),y)}
case 172:return f('Count trailing zeros of the product from 1 through this number.','Every five paired with a two adds a zero. Multiples of 25 contribute a second five.',x,Math.floor(x/5)+Math.floor(x/25))
case 173:case 230:{let p=sort(d),z=[p[3],p[1],p[5],p[0],p[2],p[4]]
return f(id===173?'Advance a search tree iterator the given number of steps. Join the values visited.':'Find the numbered smallest value in this search tree, starting at 1.','Rows read top down. Visit left subtree, parent, right subtree for ascending order.',z[0]+'/'+join(z.slice(1,3))+'/'+join(z.slice(3))+' #'+k,id===173?join(p.slice(0,k)):p[k-1])}
case 174:{let v=a.map(n=>n-4),need=[]
for(let i=5;i>=0;i--)need[i]=Math.max(1,(i===5?1:Math.min(i%3===2?99:need[i+1],need[i+3]??99))-v[i])
return f('Find least starting health to cross two rows from top left to bottom right. Move right or down. Apply every room and stay above zero.','Work backward from one health after the exit. Choose the cheaper next room and subtract the current change.',v.slice(0,3).join(' ')+' / '+v.slice(3).join(' '),need[0])}
case 175:{let p=join(shuffle('ABCD')),v=shuffle('ABCD').slice(0,3)
return f('For each person in the first row return the matching city digit from the second. Use X for missing.','Preserve people in their original order. A missing match still occupies a slot.',p+' / '+v.map((t,i)=>t+a[i]).join(' '),join([...p].map(t=>a[v.indexOf(t)]||'X')))}
case 176:case 177:{let j=id===176?2:k;return f('Return the indicated highest distinct salary from 1. X if missing.','Remove duplicates and read from largest to smallest.',s+' #'+j,uniq(b).at(-j)||'X')}
case 178:return f('Assign dense ranks in input order. Highest score gets 1. Join ranks.','A rank is one plus the number of distinct larger scores.',s,join(a.map(v=>uniq(a).filter(t=>t>v).length+1)))
case 179:{let z=[String(x),s.slice(0,2),s[2],s[3]];return f('Arrange the number blocks into the largest possible single number.','Compare both ways of placing each pair side by side.',z.join(' '),join(z.sort((p,q)=>Number(q+p)-Number(p+q))))}
case 180:{let v=pick([s,s.slice(0,2)+String(y).repeat(3)+s[5]]);return f('Find the first digit occurring three times in a row, or X.','Reset the run length when the digit changes.',v,v.match(/(.)\1\1/)?.[1]||'X')}
case 181:return f('Managers are above their employees. Enter columns from 1 where employee pay is higher. X for none.','Compare vertically. Equal pay does not qualify.',s.slice(0,3)+'/'+s.slice(3),cat([1,2,3].filter(i=>a[i-1]<a[i+2])))
case 182:case 196:return f(id===182?'Each letter represents an email. Join repeated emails once each alphabetically. Use X if none.':'Each letter is an email. Delete later duplicates and join surviving row numbers from 1.','Group equal letters by their earliest position.',w,id===182?cat(uniq(w).filter(t=>count(w,t)>1).sort()):join(uniq(w).map(t=>w.indexOf(t)+1)))
case 183:{let z=str(5,'ABCDE');return f('Customers A to E each have an account. Which never ordered? Join alphabetically, X for none.','Remove every customer present in the order history.',z,cat([...'ABCDE'].filter(t=>!z.includes(t))))}
case 184:case 185:{let v=str(8,'123456'),j=id===184?1:3
return f('Two departments have four salaries each. Join staff positions 1–8 in the top '+j+' distinct salaries of their own department. Include ties.','Rank within each department independently. Count distinct salaries strictly above each person.',v.slice(0,4)+'/'+v.slice(4),join(seq(8,i=>i+1).filter(i=>uniq(i<=4?v.slice(0,4):v.slice(4)).filter(t=>t>v[i-1]).length<j)))}
case 187:{let z=str(3,'ACGT'),u=z+pick([z,str(3,'ACGT')])+str(2,'ACGT'),t=seq(6,i=>u.slice(i,i+3))
return f('In this short DNA lab, find the first three-letter block to appear again. Enter it on its second sighting, X if none.','Slide one letter at a time. Keep every block seen, including overlaps.',u,t.find((v,i)=>t.indexOf(v)<i)||'X')}
case 188:case 198:case 213:{let z=seq(6),p=id===188?sub(z).filter(u=>u.length%2===0&&u.length<=2*k).map(u=>sum(u.map((j,i)=>a[j]*(i%2?1:-1)))):sub(z).filter(u=>u.every(j=>!u.includes(j+1))&&(id===198||!u.includes(0)||!u.includes(5))).map(u=>sum(u.map(j=>a[j])))
return f(id===188?'Maximize profit from the given trade limit. Buy and sell on separate days. Finish each trade before buying again.':'Take the largest total without adjacent houses.'+(id===213?' The first and last houses touch.':''),id===188?'Compare skipping today with buying and choosing a later sale. Taking no trade earns zero.':'Compare skipping the first house against taking it and excluding its neighbors.',s+(id===188?' / '+k:''),max(p))}
case 189:return f('Rotate the digit row right by the given number of places.','Move a suffix to the front without reversing its order.',s+' / '+k,s.slice(-k)+s.slice(0,-k))
case 190:case 191:{let v=bits.padStart(8,'0');return f(id===190?'Reverse all eight bits. Keep every zero.':'Count the set bits in this register.','Read from the low end, moving one place at a time.',v,id===190?rev(v):count(v,'1'))}
case 192:return f('Each letter stands for a word. Join frequencies for A, B and C in that order.','Keep one counter per letter. A missing word has frequency zero.',w,join([...'ABC'].map(v=>count(w,v))))
case 193:{let q=seq(3,()=>pick(['ddd-ddd-dddd','(ddd) ddd-dddd','dd-ddd-dddd','(ddd)ddd-dddd','ddd ddd dddd']))
return f('Each d means one digit. Join valid row numbers from 1 or X. Accept ddd-ddd-dddd or (ddd) ddd-dddd only.','Check the exact number of digits, punctuation and spaces from both ends.',slash(q),cat(q.flatMap((v,i)=>/^(?:ddd-|\(ddd\) )ddd-dddd$/.test(v)?[i+1]:[])))}
case 194:return f('Transpose this two-row table. Join the new rows.','Every original column becomes one new row.',rows(s),join([0,3,1,4,2,5].map(i=>s[i])))
case 195:{let v=str(8+k,'ABCD');return f('Each letter represents a line. Retrieve line 10, X if absent.','Start at one and stop at the tenth line. A short stream has no tenth line.',v,v[9]||'X')}
case 197:return f('Daily temperatures appear in order. Join day numbers warmer than the previous day. Use X if none.','Day 1 has no previous day. Look only one step back.',s,cat(a.flatMap((v,i)=>v>a[i-1]?[i+1]:[])))
case 199:case 226:case 257:case 297:{let q=ds+String(y)
if(id===199)return f('View the tree from its right. Join visible values top down. X means missing.','Take the last occupied position in each row.',q[0]+'/'+q.slice(1,3)+'/'+q.slice(3,6)+'X',q[0]+q[2]+q[5])
if(id===257)return f('Find the root-to-leaf path for the indicated leaf number from the left, counting from 1.','Each pair of leaves shares a parent. Divide the zero-based leaf position by two and round down.',q[0]+'/'+q.slice(1,3)+'/'+q.slice(3)+' #'+k,q[0]+q[k<=2?1:2]+q[k+2])
return f(id===226?'Mirror this full tree. Join the rows from top to bottom.':'Serialize this full tree in root-left-right order. Use each value once.',id===226?'Every swap reverses a sibling pair. Together the swaps reverse each row.':'Record a parent before recursively visiting each branch.',q[0]+'/'+q.slice(1,3)+'/'+q.slice(3),join((id===226?[0,2,1,6,5,4,3]:[0,1,3,4,2,5,6]).map(i=>q[i])))}
case 200:{let z=[...grid],n=0
function visit(i){if(z[i]!=='1')return;z[i]='0';if(i%3)visit(i-1);if(i%3<2)visit(i+1);visit(i-3);visit(i+3)}
for(let i=0;i<9;i++)if(z[i]==='1'){visit(i);n++}
return f('Count separate islands of 1 tiles. Only shared edges connect.','Start a flood at each unseen 1 and mark every reachable neighbor before starting again.',rows(grid),n)}

default:throw Error('Missing '+id)
}}

