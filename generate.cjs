// Offline micro-board compiler. One deterministic solver per lesson.
// Generate the pack before signing. No network or dynamic code in the app.
const fs=require('fs'),assert=require('node:assert/strict');
let seed=34089
const r=n=>Math.floor(((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296)*n)
const seq=(n,f=i=>i)=>Array.from({length:n},(_,i)=>f(i)),pick=a=>a[r(a.length)],join=a=>a.join(''),sum=a=>a.reduce((x,y)=>x+y,0),sort=a=>a.slice().sort((x,y)=>x-y),uniq=a=>[...new Set(a)],rev=a=>[...a].reverse().join(''),yes=b=>b?'Y':'N',max=a=>Math.max(...a),min=a=>Math.min(...a)
function shuffle(a){a=[...a];for(let i=a.length-1;i;i--){let j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function sub(a,k){return seq(2**a.length,m=>a.filter((_,i)=>m>>i&1)).filter(s=>k==null||s.length===k)}
function perm(a){return a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(b=>[v,...b])):[[]]}
const str=(n,chars='ABC')=>join(seq(n,()=>pick(chars))),chunks=a=>a.flatMap((_,i)=>seq(a.length-i,k=>a.slice(i,i+k+1)))
function roman(x){let s='';for(let [v,l] of [[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']])while(x>=v){s+=l;x-=v}return s}
function parens(s){let d=0;for(let c of s){d+=c==='('?1:-1;if(d<0)return false}return !d}
function paths(a,b){if(!a||!b)return 1;return paths(a-1,b)+paths(a,b-1)}
function queen(n,p=[]){if(p.length===n)return [join(p)];return seq(n,i=>i+1).filter(x=>p.every((y,i)=>x!==y&&Math.abs(x-y)!==p.length-i)).flatMap(x=>queen(n,[...p,x]))}
const queens=[4,5,6,7,8].map(x=>queen(x))
function level(id){
const a=seq(6,()=>1+r(6)),s=join(a),b=sort(a),w=str(6),d=shuffle('123456789').slice(0,5).map(Number),k=1+r(4),x=1+r(89),y=2+r(8)
const make=(q,h,input,output)=>[q,h,String(input),String(output)]
const chain=p=>join(p)||'X'
const g=s.match(/(.)\1*/g)
switch(id){
case 11:{let z=max(sub(seq(6),2).map(([i,j])=>(j-i)*Math.min(a[i],a[j])))
return make('Each digit is a wall. Find the greatest water area between two walls.','Multiply position gap by the shorter height. Moving the taller wall inward cannot help at the same short wall.',s,z)}
case 12:case 13:{let h='I=1, V=5, X=10, L=50, C=100. IV, IX, XL and XC subtract the smaller value.';return id===12?make('Build the shortest standard Roman numeral.',h,x,roman(x)):make('Convert the Roman numeral to a number.',h,roman(x),x)}
case 14:{let p=str(k),z=[p+'A'+str(2),p+'B'+str(2),p+str(3)];return make('Build the longest beginning shared by every word.','Compare one column at a time. After a mismatch no longer beginning can work.',z.join(' '),p)}
case 15:case 18:{let m=id===15?3:4,ns=a.map(v=>v-3),goal=m===3?0:sum(ns.slice(0,4))
return make(m===3?'Count distinct value triples summing to zero.':'Count distinct value groups of four summing to the target after →.','Use distinct positions. Sort each group before counting so different orders count only once.',ns.join(' ')+(m===4?' → '+goal:''),uniq(sub(ns,m).filter(p=>sum(p)===goal).map(p=>sort(p).join())).length)}
case 16:{let t=5+r(12),tot=uniq(sub(a,3).map(sum)).sort((p,q)=>Math.abs(t-p)-Math.abs(t-q)||p-q)
return make('Pick three positions. Give the sum closest to the target after →. Choose the smaller sum on ties.','Keep the best difference so far. An exact hit ends the search.',s+' → '+t,tot[0])}
case 17:{let keys=['ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ'],m=r(8),n=r(8),pairs=[...keys[m]].flatMap(u=>[...keys[n]].map(v=>u+v)),i=r(pairs.length)
return make('Pick one letter per phone key. Build the numbered pair in alphabetical order, starting at 1.','Hold the first letter still until every second letter has had a turn.',keys[m]+' / '+keys[n]+' #'+(i+1),pairs[i])}
case 19:return make('Remove the numbered bead counting from the right, starting at 1. Rebuild the chain.','Count the offset from the tail before unlinking one bead.',s+' #'+k,s.slice(0,6-k)+s.slice(7-k))
case 20:{let m=pick(['()','[]','{}']),n=pick(['()','[]','{}']),z=pick([m+n,m[0]+n+m[1],m[0]+n[0]+m[1]+n[1],str(4,'()[]{}')])
return make('Are the brackets completely and correctly nested? Y or N.','Each closer must match the latest unmatched opener. Repeatedly erase matching adjacent pairs.',z,yes(!z.replace(/\(\)|\[\]|\{\}/g,'').replace(/\(\)|\[\]|\{\}/g,'')))}
case 21:case 23:case 88:{let j=id===23?2:3;return make(id===88?'Merge the two sorted arrays into one ascending array.':'Merge all sorted chains into one ascending chain.','Only a front bead can be the smallest remaining one. Keep repeated beads.',seq(6/j,i=>join(sort(a.slice(i*j,i*j+j)))).join(' / '),join(b))}
case 22:{let n=3+r(2),set=seq(2**(2*n),i=>i.toString(2).padStart(n*2,'0').replaceAll('0','(').replaceAll('1',')')).filter(parens),i=r(set.length)
return make('Build the numbered balanced bracket word with this many pairs. Count from 1, opening brackets first in dictionary order.','Grow only prefixes with at least as many opens as closes. Finish every open before the end.',n+' pairs #'+(i+1),set[i])}
case 24:case 25:{let m=id===24?2:2+r(3),z=s.slice(0,5);return make(id===24?'Swap neighbors in pairs starting at the left. Keep a lone tail.':'Reverse each full group of the specified size. Leave a short tail intact.','Cut into disjoint groups before reversing. A node belongs to only one group.',z+(id===25?' / '+m:''),join(seq(Math.ceil(5/m),i=>{let p=z.slice(i*m,i*m+m);return p.length===m?rev(p):p})))}
case 26:case 80:case 82:case 83:{let mode=id===80?2:id===82?0:1;return make(mode===0?'Remove every value that occurs more than once. Enter X for empty.':mode===2?'Keep up to two copies of each digit.':'Keep only the first copy of each digit in this sorted chain.','Equal sorted values form one uninterrupted run. Decide how many of each run survive.',join(b),chain(b.filter((v,i)=>mode?b[i-mode]!==v:b[i-1]!==v&&b[i+1]!==v)))}
case 27:{let v=pick(a);return make('Erase every copy of the digit after / and keep the order. X means empty.','Advance the write position only for a survivor.',s+' / '+v,chain(a.filter(t=>t!==v)))}
case 28:{let p=pick([str(2),w.slice(k,k+2)]);return make('Find the first start of the short word inside the long one. Count from 1. Enter 0 if missing.','Check overlapping starts. A partial match can hide the next start.',w+' / '+p,w.indexOf(p)+1)}
case 29:return make('How many complete groups of the divisor fit into the first number?','Double the divisor until the next double is too big. Subtract that block and continue.',x+' ÷ '+y,Math.floor(x/y))
case 30:{let u=str(2),v=str(2),z=str(1)+u+v+str(2);return make('Count starts that contain both two-letter blocks back to back in either order.','Check each four-letter window. Equal blocks must appear twice.',z+' / '+u+' '+v,chunks([...z]).map(join).filter(t=>t===u+v||t===v+u).length)}
case 31:case 46:case 47:case 60:{let p=id===47?s.slice(0,3)+s[0]:join(d.slice(0,4)),all=uniq(perm([...p]).map(join)).sort(),i=r(all.length)
return id===31?make('Rearrange to the next larger number. Wrap to smallest if last.','Find the rightmost digit that can increase. Swap with its smallest larger successor and sort the tail.',p,all[(all.indexOf(p)+1)%all.length]):id===60?make('Build the ranked arrangement of these digits, counting from 1 in ascending order.','Each first digit heads six arrangements. Each pair heads two.',sort([...p]).join('')+' #'+(i+1),all[i]):make('Find the rank of this arrangement among distinct rearrangements in ascending order. Start at 1.','Count arrangements with a smaller first digit, then a smaller second digit. Skip duplicate arrangements.',p,all.indexOf(p)+1)}
case 32:{let z=str(8,'()');return make('Find the length of the longest continuous balanced bracket block.','Start with depth zero. A negative depth breaks the block. Record the longest return to zero.',z,max([0,...chunks([...z]).filter(parens).map(p=>p.length)]))}
case 33:case 34:case 35:case 81:case 153:case 154:{let q=[34,81,154].includes(id)?b:sort(d),z=[34,35].includes(id)?q:q.slice(k).concat(q.slice(0,k)),t=pick([pick(z),y]);return make(({33:'Locate the target in the rotated row. Count from 1 or enter 0 if absent.',34:'Enter first and last target positions together, counting from 1. Use 00 if absent.',35:'Where would the target first fit in order? Count from 1, including a slot after the end.',81:'Does the rotated row contain the target? Y or N.'})[id]||'Find the minimum of this rotated sorted row.','Locate the break between ordered runs. In each sorted part, values below a target must come before it.',join(z)+(id<153?' / '+t:''),id===34?''+(z.indexOf(t)+1)+(z.lastIndexOf(t)+1):id===35?1+z.filter(v=>v<t).length:id===81?yes(z.includes(t)):id===33?z.indexOf(t)+1:min(z))}
case 36:case 37:{let symbols=shuffle('1234'),z=join([0,2,1,3].map(i=>join(seq(4,j=>symbols[(i+j)%4])))),i=r(16),v=id===37?'?':pick('1234'),q=z.slice(0,i)+v+z.slice(i+1)
return make(id===36?'Does every row, column and 2×2 box contain 1–4 once? Y or N.':'Fill the missing tile. Every row, column and 2×2 box needs 1–4 once.','Check one row at a time, then each column and box. A repeated tile displaces a required one.',q.match(/..../g).join('/'),id===36?yes(z===q):z[i])}
case 38:return make('Read runs aloud as count then digit. Join the results.','A run ends only when its digit changes. Remember to emit the final run.',s,join(g.map(v=>v.length+v[0])))
case 39:case 40:{let q=id===39?sort(uniq(a)):b,t=4+r(9)
function ways(p,left){if(!left)return 1;if(left<0||p===q.length)return 0;return ways(p+1,left)+ways(p,left-q[p])}
return make(id===39?'Count unordered combinations reaching the target after /. Reuse digits freely.':'Count distinct value combinations reaching the target after /. Each position is single use.','Choose how often to use the smallest value, then recurse on larger ones. Order never creates a new combination.',join(q)+' / '+t,id===39?ways(0,t):uniq(sub(q).filter(v=>sum(v)===t).map(join)).length)}
case 41:return make('Find the smallest missing positive integer.','Try 1 first. A duplicate cannot fill another slot.',s,seq(7,i=>i+1).find(v=>!a.includes(v)))
case 42:return make('Each digit is a column height. Find total rain trapped between columns.','At each position use the lower of the tallest left and right walls, then subtract its height.',s,sum(a.map((v,i)=>Math.min(max(a.slice(0,i+1)),max(a.slice(i)))-v)))
case 43:return make('Multiply the digit strings. Build the product.','Multiply each digit separately. Shift the tens product left one place and add the partial products.',x+' × '+(y+10),x*(y+10))
case 44:{let pat=pick([w[0]+'*'+w[5],str(1)+'?*'+str(1),'*'+str(2)+'*']);return make('Does the whole word fit? ? takes one letter and * takes any number including zero. Y or N.','Match fixed ends first. A star can either stop or absorb another letter.',w+' / '+pat,yes(new RegExp('^'+pat.replaceAll('*','.*').replaceAll('?','.')+'$').test(w)))}
case 45:case 55:{let q=a.map(v=>v%4),dist=[0,99,99,99,99,99];q.forEach((v,i)=>{for(let j=i+1;j<=i+v&&j<6;j++)dist[j]=Math.min(dist[j],1+dist[i])})
if(id===45&&dist[5]===99)return level(id)
return make(id===45?'From the first tile reach the last in the fewest jumps. Enter the jump count. Each digit caps forward distance.':'Can you reach the last tile from the first? Each digit caps forward distance. Y or N.','Track the farthest position reachable in one more jump from the current reachable range.',join(q),id===45?dist[5]:yes(dist[5]<99))}
case 48:return make('Rotate this square clockwise by a quarter turn. Join the new rows top to bottom.','The first column read from bottom to top becomes the first row.',s.slice(0,2)+'/'+s.slice(2,4),s[2]+s[0]+s[3]+s[1])
case 49:{let words=seq(5,()=>str(2));return make('Count groups whose words can rearrange into each other.','Sort the letters within each word. Equal signatures belong together.',words.join(' '),uniq(words.map(v=>join([...v].sort()))).length)}
case 50:return make('Build the power. The second number is the exponent.','Square the base for each doubling of the exponent. Multiply one more base for an odd exponent.',y+' ^ '+k,y**k)

case 51:case 52:{let j=r(5),p=queens[j],first=pick(p)[0],ok=p.filter(t=>t[0]===first)
return make(id===51?'Place one queen per row with no shared column or diagonal. Given the first column, build the smallest column sequence.':'Count safe layouts with one queen per row and this first queen column. No shared columns or diagonals.','Try unused columns from left to right. Reject a column when its distance from a previous queen equals the row gap.',(j+4)+' rows / first '+first,id===51?ok[0]:ok.length)}
case 53:case 152:{let q=a.map(v=>v-3)
return make(id===53?'Find the largest sum of a nonempty continuous block.':'Find the largest product of a nonempty continuous block.',id===53?'At each tile restart or extend the best sum ending one tile earlier.':'Track both smallest and largest products. A negative tile exchanges their roles.',q.join(' '),max(chunks(q).map(p=>id===53?sum(p):p.reduce((x,y)=>x*y))))}
case 54:case 59:{let p=[0,1,2,5,8,7,6,3,4],v=s+join(d.slice(0,3))
return make(id===54?'Start top left. Read a clockwise spiral, moving right first.':'Fill a 3×3 square in a clockwise spiral from top left, right first. Read the finished rows together.','Walk the top, right, bottom and left edges once. Then shrink inward.',id===54?v.match(/.../g).join('/'):v,join(p.map((j,i)=>v[id===54?j:p.indexOf(i)])))}
case 56:case 57:{let p=a.slice(0,3).map((v,i)=>[v,v+a[i+3]%3])
if(id===57)p=[[1,2],[5,7],[k,k+y%5]]
let z=[]
for(let [l,h] of p.slice().sort((a,b)=>a[0]-b[0]))if(!z.length||z.at(-1)[1]<l)z.push([l,h]);else z.at(-1)[1]=Math.max(z.at(-1)[1],h)
return make(id===56?'Merge overlapping ranges. Enter sorted endpoint pairs together.':'Insert the last range into the first two and merge overlaps. Join sorted endpoint pairs.','If a start is at or before the previous end, keep the farther end. Equal endpoints overlap.',p.map(v=>v.join('–')).join(' '),join(z.flat()))}
case 58:return make('Dots are spaces. Find the length of the final word.','Ignore trailing spaces before counting backward to the previous space.',str(3)+'.'+str(k)+'.'.repeat(r(4)),k)
case 61:return make('Rotate this chain right by the given step count.','Cut the last group off and put it before the remaining prefix.',s+' / '+k,s.slice(-k)+s.slice(0,-k))
case 62:return make('Count routes from top left to bottom right. Only right or down moves. Dimensions count cells.','Each cell receives paths from above and from the left. Boundary cells have only one path.',(k+1)+' × '+y,paths(k,y-1))
case 63:case 64:{let q=id===63?seq(9,i=>i%8&&r(4)===0?'X':'.'):seq(9,()=>1+r(8)),z=[]
for(let i=0;i<9;i++){
let p=i%3?z[i-1]:null,u=i>=3?z[i-3]:null
z[i]=id===63?(q[i]==='X'?0:i?Number(p)+Number(u):1):q[i]+(i?Math.min(p??99,u??99):0)}
return make(id===63?'Count paths avoiding X. Travel top left to bottom right, moving down or right.':'Find the cheapest path from top left to bottom right. Move down or right. Include both endpoints.','Use results from above and left. Add counts for routes or choose the cheaper incoming cost.',join(q).match(/.../g).join('/'),z[8])}
case 65:{let v=pick(['+','-',''])+pick(['.','',String(x)])+pick(['.','','.3'])+pick(['e','e+3','E2','',''])
if(!v)return level(id)
return make('Valid number? Y or N. Allow a sign, decimal and optional e or E with signed integer exponent.','Require at least one mantissa digit and at most one decimal point. An exponent needs its own digits.',v,yes(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/.test(v)))}
case 66:{let z=x*10+pick([9,9,k]);return make('Add one to this chain of digits.','Change trailing nines to zero and carry left until a digit can increase.',z,z+1)}
case 67:return make('Add these binary numbers and return binary.','Two ones make zero with a carry. Three ones make one with a carry.',k.toString(2)+' + '+y.toString(2),(k+y).toString(2))
case 68:{let widths=[1+r(2),1+r(2),1+r(2)],extra=2+r(4);return make('Justify this non-final line to the given width. Enter the two gap sizes together.','Subtract the letters. Distribute spaces evenly with any extra space in the left gap.',widths.map(v=>str(v)).join(' ')+' / '+(sum(widths)+extra),''+Math.ceil(extra/2)+Math.floor(extra/2))}
case 69:return make('Find the whole-number part of the square root.','Choose the greatest integer whose square does not exceed the tile.',x,Math.floor(Math.sqrt(x)))
case 70:{let n=2+r(8),z=[1,1];while(z.length<=n)z.push(z.at(-1)+z.at(-2));return make('Count ways to climb this many steps in moves of one or two.','The last move came from one or two steps below. Add the ways to those two steps.',n,z[n])}
case 71:{let q=seq(5,()=>pick(['A','B','C','.','..'])),z=[];for(let v of q)if(v==='..')z.pop();else if(v!=='.')z.push(v)
return make('Simplify the route from root. Join surviving folder letters or X for root.','A single dot stays here. Two dots remove the last folder unless already at root.','/'+q.join('/'),chain(z))}
case 72:{let u=str(3),v=str(k)
function edit(p,q){if(!p||!q)return p.length+q.length;return p[0]===q[0]?edit(p.slice(1),q.slice(1)):1+Math.min(edit(p.slice(1),q),edit(p,q.slice(1)),edit(p.slice(1),q.slice(1)))}
return make('Find the fewest single-letter inserts, deletions or replacements to transform left into right.','Matching heads need no edit. Otherwise try all three operations and keep the minimum.',u+' → '+v,edit(u,v))}
case 73:{let q=a.slice();q[k]=0;return make('Zero every row and column containing an original zero. Join rows.','Mark the original zero positions first. Newly created zeros do not spread.',join(q).match(/.../g).join('/'),join(q.map((v,i)=>i%3===k%3||Math.floor(i/3)===Math.floor(k/3)?0:v)))}
case 74:{let q=sort(shuffle('123456789').slice(0,6));return make('Locate target in the sorted grid. Enter row then column, starting at 1. Use 00 if absent.','The rows form one sorted line. Narrow by row endpoints before scanning a row.',join(q).match(/.../g).join('/')+' / '+y,q.includes(String(y))?''+(1+Math.floor(q.indexOf(String(y))/3))+(1+q.indexOf(String(y))%3):'00')}
case 75:return make('Group the color codes in the order 0, 1, 2.','Count each color, then rebuild the three blocks.',join(a.map(v=>v%3)),join(sort(a.map(v=>v%3))))
case 76:{let p=str(2);return make('Find the shortest continuous length covering both target letters. Respect repeats. Use 0 if impossible.','Expand until both letters fit. Shrink from the left while both still fit.',w+' / '+p,chunks([...w]).filter(t=>t.includes(p[0])&&t.lastIndexOf(p[1])!==-1&&t.indexOf(p[0])!==t.lastIndexOf(p[1])).sort((i,j)=>i.length-j.length)[0]?.length||0)}
case 77:case 78:case 90:{let q=id===90?a.slice(0,4):sort(d),m=id===77?2:null,goal=sum(shuffle(q).slice(0,m||k));return make(id===77?'Count pairs of positions adding to the target.':id===90?'Count distinct value subsets summing to target. Each digit is single use.':'Count subsets summing to target. Each digit is single use.','Decide include or skip for each position. For repeated values count identical sorted groups once.',join(q)+' / '+goal,uniq(sub(q,m).filter(t=>sum(t)===goal).map(t=>join(sort(t)))).length)}
case 79:{let p=str(3)
function walk(t,i,used){if(!t)return true;if(used.includes(i)||w[i]!==t[0])return false;return seq(6).some(j=>(Math.abs(j-i)===3||Math.abs(j-i)===1&&Math.floor(j/3)===Math.floor(i/3))&&walk(t.slice(1),j,used.concat(i)))}
return make('Can you trace the target word through adjacent cells? No diagonals or reuse. Y or N.','Start at each copy of the first letter. Undo a step when a branch fails.',w.match(/.../g).join('/')+' / '+p,yes(seq(6).some(i=>walk(p,i,[]))))}
case 84:return make('Find the largest rectangle under these unit-width bars.','For each continuous block multiply its width by its shortest bar.',s,max(chunks(a).map(v=>v.length*min(v))))
case 85:{let q=str(9,'01'),best=0;for(let i=0;i<9;i++)for(let j=i;j<9;j++)if(j%3>=i%3){let cells=seq(j-i+1,h=>h+i).filter(h=>h%3>=i%3&&h%3<=j%3);if(cells.every(h=>q[h]==='1'))best=Math.max(best,cells.length)}
return make('Find the area of the largest solid rectangle of ones.','Choose a top and bottom row. Count consecutive columns full of ones between them.',q.match(/.../g).join('/'),best)}
case 86:return make('Move digits below the pivot before the others. Preserve order within both groups.','Make two queues and join them. The pivot belongs in the second queue.',s+' / '+k,join(a.filter(v=>v<k).concat(a.filter(v=>v>=k))))
case 87:{let q=join(shuffle('ABCD'))
function scr(u,v){if(u===v)return true;for(let i=1;i<u.length;i++)if(scr(u.slice(0,i),v.slice(0,i))&&scr(u.slice(i),v.slice(i))||scr(u.slice(0,i),v.slice(-i))&&scr(u.slice(i),v.slice(0,-i)))return true;return false}
return make('Can ABCD become this word? Recursively split blocks into two, optionally swapping the halves at each split. Y or N.','A legal first split keeps the first block together at one end. Test every cut.',q,yes(scr('ABCD',q)))}
case 89:{let i=r(16);return make('Build the four-bit reflected Gray code for this decimal index.','Write four binary digits. Copy the first bit, then record 1 for each change from the previous bit, 0 otherwise.',i,(i^(i>>1)).toString(2).padStart(4,'0'))}
case 91:{let q=str(5,'012345')
function dec(s){return !s?1:s[0]==='0'?0:dec(s.slice(1))+(s.length>1&&+s.slice(0,2)<=26?dec(s.slice(2)):0)}
return make('Count ways to split into codes 1 through 26. No leading zeros in a code.','Try one digit or a legal two-digit code, then count the remaining suffix.',q,dec(q))}
case 92:return make('Reverse only the marked range, inclusive, counting from 1.','Cut before and after the marked section. Keep both outside pieces unchanged.',s+' / '+k+'–5',s.slice(0,k-1)+rev(s.slice(k-1,5))+s.slice(5))
case 93:{let q=str(6+r(3),'01256')
function ip(s,n){if(!n)return +!s;let c=0;for(let i=1;i<=3&&i<=s.length;i++)if(+s.slice(0,i)<=255&&(i===1||s[0]!=='0'))c+=ip(s.slice(i),n-1);return c}
return make('Count ways to insert three dots into four parts from 0 to 255. No multi-digit part starts with zero.','Try one, two or three digits per part. Stop when the remaining length cannot fit the remaining parts.',q,ip(q,4))}
case 95:case 96:{let n=1+r(6),j=1+r(n),c=[1,1,2,5,14,42,132];return make(id===95?'Count search tree shapes on keys 1 through n with this root.':'Count different binary search tree shapes on this many distinct keys.','An empty side has one shape. Multiply the left and right shape counts for each root. Add across permitted roots.',id===95?n+' root '+j:n,id===95?c[j-1]*c[n-j]:c[n])}
case 97:{let u=str(2),v=str(2),z=pick([u+v,join(shuffle(u+v)),str(4)])
return make('Can the first two words interleave into the last one while keeping each word in order? Y or N.','Assign each output letter to the next unused matching letter of either input. Backtrack on a dead end.',u+' '+v+' → '+z,yes(sub(seq(4),2).some(p=>join(p.map(i=>z[i]))===u&&join(seq(4).filter(i=>!p.includes(i)).map(i=>z[i]))===v)))}

case 94:case 98:case 99:case 100:case 101:case 102:case 103:case 104:case 105:case 106:case 107:case 108:case 109:case 110:case 111:case 112:case 113:case 114:case 116:case 117:case 124:case 129:case 144:case 145:{
let q=shuffle('123456789').slice(0,7),perm=[3,1,4,0,5,2,6],pre=[0,1,3,4,2,5,6],post=[3,4,1,5,6,2,0],show=p=>join(p.map(i=>q[i])),tree=()=>q[0]+'/'+show([1,2])+'/'+show([3,4,5,6]),tip='Rows are separated by /. Each parent owns two consecutive child slots, left before right. X is empty.'
if(id===98||id===99){let z=sort(q);perm.forEach((j,i)=>q[j]=z[i]);let [i,j]=shuffle(seq(7));if(id===99||r(2))[q[i],q[j]]=[q[j],q[i]]
return make(id===98?'Is this a strict binary search tree? Y or N.':'Two values were swapped. Enter those two digits in increasing order.',tip+' Left, root, right traversal must be strictly increasing.',tree(),id===98?yes(show(perm)===join(z)):join(sort([q[i],q[j]])))}
if(id===100||id===101){let z=q.slice();if(r(2))z[r(7)]='0';if(id===101){z[2]=z[1];z[6]=z[3];z[5]=z[4];if(r(2))z[6]='8'===z[3]?'7':'8';q=z}
return make(id===100?'Do these trees agree at every position? Y or N.':'Does this tree mirror itself? Y or N.',tip+' Compare corresponding slots, reversing rows for a mirror.',tree()+(id===100?' vs '+join(z):''),yes(id===100?join(q)===join(z):z[3]===z[6]))}
if([104,110,111,117].includes(id)){
for(let i=1;i<7;i++)if(q[(i-1)>>1]==='X'||r(3)===0)q[i]='X'
function h(i,short=false){if(!q[i]||q[i]==='X')return 0;let l=h(2*i+1,short),m=h(2*i+2,short);return 1+(short&&l&&m?Math.min(l,m):Math.max(l,m))}
if(id===117){let i=pick([1,3]);q[i]=String(k);if(i===3&&q[1]==='X')q[1]='9';let next=q.slice(i+1,i===1?3:7).find(v=>v!=='X')
return make('Find the next occupied slot to the right of the first slot on the indicated row. Use 0 if none.',tip,tree()+' row '+(i===1?2:3),next||0)}
return make(id===104?'Count nodes on the longest root-to-leaf path.':id===111?'Count nodes on the shortest root-to-leaf path.':'Do both child heights differ by at most one at every node? Y or N.',tip+' A leaf has no children. Do not finish a path at an empty slot.',tree(),id===110?yes(Math.abs(h(1)-h(2))<=1):h(0,id===111))}
if(id===105||id===106)return make('Rebuild the full seven-node tree from '+(id===105?'preorder':'postorder')+' then inorder. Join its rows top to bottom.',(id===105?'First':'Last')+' traversal digit in the first sequence gives the root. Split inorder at that digit and repeat.',show(id===105?pre:post)+' / '+show(perm),join(q))
if(id===108||id===109){let z=sort(q);return make('Build a balanced search tree by repeatedly choosing the middle of the sorted '+(id===108?'array':'chain')+'. Join the rows top to bottom.','The center becomes the root. The centers of the two halves become its children.',join(z),join([3,1,5,0,2,4,6].map(i=>z[i])))}
let paths=[[0,1,3],[0,1,4],[0,2,5],[0,2,6]],sums=paths.map(p=>sum(p.map(i=>+q[i]))),t=pick([pick(sums),y])
if(id===112||id===113)return make(id===112?'Does a root-to-leaf path sum to the target? Y or N.':'List the leaf digits ending paths with the target sum in left-to-right order. Use X for none.',tip+' Subtract each visited value from the target.',tree()+' → '+t,id===112?yes(sums.includes(t)):chain(q.slice(3).filter((v,i)=>sums[i]===t)))
if(id===116)return make('For each node in row order, write its immediate right neighbor on that row or 0 for none.',tip,tree(),'0'+q[2]+'0'+show([4,5,6])+'0')
if(id===124)return make('Find the largest sum along a path without repeated nodes. It may turn once at a common ancestor.',tip+' Check paths turning at the root and paths joining two sibling leaves.',tree(),Math.max(+q[0]+ +q[1]+ +q[2]+Math.max(q[3],q[4])+Math.max(q[5],q[6]),+q[1]+ +q[3]+ +q[4],+q[2]+ +q[5]+ +q[6]))
if(id===129)return make('Read each root-to-leaf path as a number. Add all four numbers.',tip+' Shared prefixes contribute once for each descendant leaf.',tree(),sum(paths.map(p=>+show(p))))
let [order,rule]=({94:[perm,'Traverse left, node, right recursively.'],102:[seq(7),'Join rows top down, left to right.'],103:[[0,2,1,3,4,5,6],'Join rows top down, reversing every second row.'],107:[[3,4,5,6,1,2,0],'Join rows bottom up, preserving order inside each row.'],114:[pre,'Flatten into a chain by visiting node, left, right recursively.'],144:[pre,'Traverse node, left, right recursively.'],145:[post,'Traverse left, right, node recursively.']})[id]
return make(rule+' Enter the digits together.',tip,tree(),show(order))}
case 115:{let u=str(7,'AB'),p=str(3,'AB');return make('How many ways can you keep three positions in order to spell the target?','When the first letter matches, either use it or skip it. Count position choices separately.',u+' / '+p,sub([...u],3).filter(v=>join(v)===p).length)}
case 118:case 119:{let n=2+r(7),p=[1];for(let i=0;i<n;i++)p=seq(i+2,j=>(p[j-1]||0)+(p[j]||0))
return make(id===118?'Build the last Pascal row for the given number of rows. Join values with no spaces.':'Build this Pascal row, numbering the first row 0. Join values with no spaces.','Begin with 1. Each new tile adds the two above it. Treat missing neighbors as zero.',id===118?n+1:n,join(p))}
case 120:return make('Find the least sum from top to bottom. Step straight down or one position to the right on the next row.','Replace each parent with its value plus the smaller child total.',s[0]+'/'+s.slice(1,3)+'/'+s.slice(3),a[0]+Math.min(a[1]+Math.min(a[3],a[4]),a[2]+Math.min(a[4],a[5])))
case 121:case 122:case 123:{let lim=id===121?1:id===122?3:2
function gain(i,m){if(i>=5||!m)return 0;return Math.max(gain(i+1,m),...seq(5-i,j=>a[i+1+j]-a[i]+gain(i+2+j,m-1)))}
return make('Maximize profit over daily prices with up to '+lim+' trades. Buy before selling. Hold one share at a time.','Compare skipping today with buying now and selling later. Reuse only days after that sale.',s,gain(0,lim))}
case 125:{let p=str(3),q=p+'!'+(r(2)?rev(p):str(3)).toLowerCase();return make('Ignoring punctuation and case, is this a mirror? Y or N.','Skip punctuation from both ends and compare inward.',q,yes(q.replace('!','').toUpperCase()===p+rev(p)))}
case 126:case 127:{let set=['AAA',...shuffle(['AAB','ABA','BAA','ABB','BAB','BBA']).slice(0,k),'BBB'],dist=[0],ways=[1],todo=[0]
for(let i of todo)for(let j of seq(set.length))if([...set[i]].filter((c,h)=>c!==set[j][h]).length===1){
if(dist[j]==null){dist[j]=dist[i]+1;ways[j]=0;todo.push(j)}
if(dist[j]===dist[i]+1)ways[j]+=ways[i]}
return make(id===126?'Count shortest chains from AAA to BBB changing one letter per move using only these words.':'Give the fewest words in a chain from AAA to BBB changing one letter per move. Include endpoints. Use 0 if impossible.','Explore one change at a time. Only routes from the immediately preceding layer can be shortest.',set.join(' '),id===126?ways[set.length-1]||0:(dist[set.length-1]+1)||0)}
case 128:return make('Find the length of the longest set of consecutive values. Order does not matter.','Start only where the predecessor is absent. Duplicates do not lengthen a run.',s,max(a.map(v=>{let z=v;while(a.includes(z))z++;return z-v})))
case 130:{let q=str(16,'XXXO'),safe=seq(16).filter(i=>q[i]==='O'&&([0,3].includes(i%4)||i<4||i>=12))
for(let i of safe)for(let j of seq(16))if(!safe.includes(j)&&q[j]==='O'&&Math.abs(i%4-j%4)+Math.abs((i>>2)-(j>>2))===1)safe.push(j)
return make('Count O tiles disconnected from all board edges. Move only through O, no diagonals.','Mark edge O tiles safe, then flood inward. Count unmarked O tiles.',q.match(/..../g).join('/'),[...q].filter(v=>v==='O').length-safe.length)}
case 131:case 132:case 139:case 140:{let dict=['A','BA','AB','BBA'],u=str(6,'AB')
function parts(z){if(!z)return [0];return seq(z.length,i=>z.slice(0,i+1)).filter(p=>id<139?p===rev(p):dict.includes(p)).flatMap(p=>parts(z.slice(p.length)).map(x=>x+1))}
let z=parts(u)
return make(({131:'Count ways to cut into mirror words, including no cut if valid.',132:'Find the fewest cuts leaving only mirror words.',139:'Can you build the word with A, BA, AB, BB? Reuse allowed. Y or N.',140:'Count ways to build the word with A, BA, AB, BBA. Reuse allowed.'})[id],'Try each legal first piece. Solve the leftover suffix, keeping separate choices for distinct cuts.',u,id===132?min(z)-1:id===139?yes(z.length):z.length)}
case 133:case 138:{let q=seq(4,()=>1+r(4)),letters=join(shuffle('ABCD'))
return make(id===133?'Clone a directed graph. Each node 1–4 has one neighbor shown in order. Translate the neighbors using the new names.':'Copy four nodes. Random pointers are target positions. Rebuild the pointer targets with the new names.','Map original position 1 to the first new name, 2 to the second and so on. Repeated targets share a clone.',join(q)+' → '+letters,join(q.map(i=>letters[i-1])))}
case 134:{let q=a.map(v=>v-3)
return make('The digits are net fuel changes around a loop. Starting empty, give the first start position that never goes negative. Count from 1 or 0 for none.','Try wrapping from the end to the beginning. A negative total rules out every start.',q.join(' '),1+q.findIndex((_,i)=>{let fuel=0;return q.slice(i).concat(q.slice(0,i)).every(v=>(fuel+=v)>=0)}))}
case 135:{let q=a.map(()=>1);for(let i=1;i<6;i++)if(a[i]>a[i-1])q[i]=q[i-1]+1;for(let i=4;i>=0;i--)if(a[i]>a[i+1])q[i]=Math.max(q[i],q[i+1]+1)
return make('Give the minimum total candies. Each child gets one or more and higher ratings earn more than either lower neighbor.','Sweep left to right for rising runs, then right to left for falling runs. Keep the larger requirement.',s,sum(q))}
case 136:case 137:return make('Find the only digit that appears once.','Group matching digits. Cancel full groups and keep the leftover.',join(shuffle([d[0],...Array(id===136?2:3).fill(d.slice(1,3)).flat()])),d[0])
case 141:case 142:{let q=seq(5,()=>r(6)),seen=[],p=1;while(p&&!seen.includes(p)){seen.push(p);p=q[p-1]}
return make(id===141?'Starting at node 1, does the chain loop? Each digit is a next position. Zero stops. Y or N.':'Starting at node 1, enter the first repeated position. Each digit points to the next position. Zero stops. Return 0 for no loop.','Mark each position before following its arrow. Look up position 1 at the left edge.',join(q),id===141?yes(p):p)}
case 143:return make('Weave first, last, second, second-last and so on.','Split the list in half. Reverse the second half and interleave.',s,join([0,5,1,4,2,3].map(i=>s[i])))
case 146:{let p=str(7,'ABCD'),q=[];for(let v of p){q=q.filter(c=>c!==v);q.push(v);q=q.slice(-3)}
return make('A three-slot cache sees these accesses. Give final contents oldest to newest.','Move each accessed key to newest. When full, evict the least recently touched key.',p,join(q))}
case 147:return make('Insert the final bead into the sorted chain and rebuild it.','Scan from the front until the next bead is larger. Preserve all equal values.',join(sort(a.slice(0,5)))+' + '+a[5],join(b))
case 148:return make('Reorder the linked beads into ascending order.','Split the chain in halves. Sort each half and merge by choosing the smaller head.',s,join(b))
case 149:{let q=seq(5,i=>[i,a[i]]);return make('Count the most points on one straight line. Each digit gives height at the next evenly spaced horizontal position.','A point belongs if its rise times the original run equals its run times the original rise.',join(a.slice(0,5)),max(sub(q,2).map(([[i,u],[j,v]])=>q.filter(([h,w])=>(w-u)*(j-i)===(h-i)*(v-u)).length)))}
case 150:{let op=pick(['+','×']);return make('Evaluate the postfix tokens. Each operator consumes the two latest values.','Push numbers. At each operation replace its operands with their result.',k+' '+y+' '+op+' '+a[0]+' +',(op==='+'?k+y:k*y)+a[0])}
case 151:return make('Reverse the word order and join the words without gaps.','Read words right to left while preserving letters inside each word.',w.match(/../g).join(' '),join(w.match(/../g).reverse()))
case 155:{let p=a.slice(0,4),q=pick([1,2]);return make('Push each digit onto a stack, then pop the specified count. Find the minimum left.','Each pop removes the newest tile. A saved minimum for each depth lets you undo quickly.',join(p)+' / pop '+q,min(p.slice(0,-q)))}
default:throw Error('No solver '+id)
}}
const source=fs.readFileSync('catalog-source.tsv','utf8').trim().split(/\r?\n/)
const packs=fs.readdirSync("packs").filter(p=>p.endsWith(".cjs")).sort().map(p=>require("./packs/"+p))
const ctx={r,seq,pick,join,sum,sort,uniq,rev,yes,max,min,shuffle,sub,perm,str,chunks}
const end=Number(fs.readFileSync("through.txt","utf8"))
const active=source.slice(0,end).map(s=>s.replace(/Find the String with$/i,'Rebuild a String from Shared Prefix Lengths').replace(/Leetcode Bank/i,'the Weekly Bank')).filter(s=>s.split("\t")[1]==="0")
const cache=process.env.ALGO_REUSE ? fs.readFileSync('assets/boards.tsv','utf8').trimEnd().split(/\r?\n/) : []
const modules=[]
for(const line of active.slice(10)){
 const i=Number(line.split("\t")[0])
 if(modules.length<cache.length&&i<Number(process.env.ALGO_REUSE)){modules.push(cache[modules.length]);continue}
 const solver=i<=155?level:packs.find(p=>i>=p.first&&i<=p.last)?.make
 assert.ok(solver,"Missing solver "+i)
 if(i>155)seed=34089+i*101
 const bank=new Map()
 let q,h
 for(let j=0;j<600&&(bank.size<48||new Set(bank.values()).size<2);j++){
  const [task,tip,board,result]=solver(i,ctx)
  if(q)assert.equal(task,q,"rule changed "+i);assert.ok(board&&task&&tip&&!/[\r\n\t]/.test(board+task+tip+result),String(i))
  q=task;h=tip
  if(bank.has(board))assert.equal(bank.get(board),result,"ambiguous "+i+" "+board)
  assert.ok(result.length>0&&result.length<=20&&!/NaN|undefined|Infinity|\s/.test(result),JSON.stringify({i,board,result}))
  if(bank.size<48||!new Set(bank.values()).has(result))bank.set(board,result)
 }
 assert.ok(bank.size>=5&&new Set(bank.values()).size>=2,'insufficient variation '+i)
 modules.push([q,h,...[...bank].flat()].join('\t'))
}
fs.writeFileSync('assets/boards.tsv',modules.join('\n')+'\n')
fs.writeFileSync('assets/catalog.tsv',active.join('\n')+'\n')
function literal(a){return a.map(JSON.stringify).join(',')}
const ids=active.map(z=>+z.split('\t')[0])
const groups=seq(Math.ceil(active.length/70),i=>active.slice(i*70,i*70+70))
fs.writeFileSync('src/Titles.kt','package algo\n'+groups.map((g,i)=>'private fun part'+i+'()=listOf('+literal(g.map(z=>z.split('\t')[2]))+')').join('\n')+'\nval titles=listOf('+groups.map((_,i)=>'part'+i+'()').join(',')+').flatten()\nval numbers="'+ids.join(',')+'".split(",").map{it.toInt()}\n')
fs.writeFileSync('coverage.tsv','ID\tAccess\tTitle\tContent\n'+source.map((s,i)=>s+'\t'+(s.split('\t')[1]==='1'?'premium excluded':i<end?'generated':'pending')).join('\n')+'\n')
console.log('Generated',modules.length,'levels',modules.reduce((a,m)=>a+m.split('\t').length/2-1,0),'boards')





