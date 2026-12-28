exports.first=1101;exports.last=1250
exports.make=function make(id,C){
const {r,seq,pick,join,sum,sort,uniq,rev,yes,max,min,shuffle,sub,perm,str,chunks}=C
const a=seq(6,()=>1+r(6)),s=join(a),b=sort(a),w=str(6),d=shuffle('123456789').slice(0,6).map(Number),k=1+r(4),x=1+r(89),y=2+r(8)
const f=(q,h,i,o)=>[q,h,String(i),String(o)],cat=p=>join(p)||'X',count=(p,t)=>[...p].filter(v=>v===t).length,abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',prime=v=>v>1&&!seq(Math.floor(Math.sqrt(v))-1,i=>i+2).some(j=>v%j===0),bits=x.toString(2),ds=join(d),slash=q=>q.join('/'),rows=q=>slash(q.match(/.../g)),grid=str(9,'01')
const col=v=>v>26?col(Math.floor((v-1)/26))+abc[(v-1)%26]:abc[v-1]
const digits=p=>[...String(p)].map(Number)
const sets=(n,t)=>sub(seq(n,i=>i+1),t)
const P=(q,h,o,i=s)=>f(q,h,i,o),B=(q,h,v,i=s)=>P(q+' Y or N.',h,yes(v),i),z=str(6,'0123'),A=[...w],v=seq(9,()=>r(6)),m=rows(join(v)),L=x%12+2,U=uniq(a),F=n=>seq(n,i=>i+1),pairs=sub(seq(6),2),prod=t=>t.reduce((p,i)=>p*i,1),pal=u=>u===rev(u),adj=i=>seq(9).filter(j=>Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))===1),gcd=(a,b)=>b?gcd(b,a%b):a,inc=t=>t.every((n,i)=>!i||n>t[i-1]),windows=(u,n)=>seq(u.length-n+1,i=>u.slice(i,i+n)),freq=u=>Object.fromEntries(uniq(u).map(t=>[t,count(u,t)])),D=sort(d),T=join(D)
const u=str(8,'01'),words=seq(3,()=>str(3)),ints=seq(3,i=>[a[i],a[i]+a[i+3]%3+1]),wt=n=>count(n.toString(2),'1'),triples=sub(a,3),tri=p=>sum(p)>2*max(p),flat=t=>t.flat(),ab=str(7,'AB'),idx=p=>cat(F(6).filter(i=>p(i-1))),st=t=>join([...t].sort()),long=ps=>max([0,...ps.map(q=>q.length)]),left=s.slice(0,3),right=s.slice(3),short=w.slice(0,3),tail=w.slice(3),g=grid.split('').map(Number),board=s[0]+'/'+s.slice(1,3)+'/'+s.slice(3),modes=t=>uniq(t).filter(n=>count(t,n)===max(Object.values(freq(t))))
const bits3=rows(grid),pair=p=>p.match(/../g),small=seq(4,()=>1+r(4)),subA=sub(a),sc=chunks(a),N=(p,q)=>Math.abs(p%3-q%3)+Math.abs((p/3|0)-(q/3|0)),choose=(t,i)=>t[i]??'X',Y=shuffle('ABCDE'),H=q=>q.map(join).join(' '),fact=n=>n===0?1:n*fact(n-1),money=ints.map(join).join(' '),bin=t=>t.toString(2),Q=(q,h,t,o)=>P(q,h,o,t)
const subseq=(p,q)=>sub([...q],p.length).map(join).includes(p),cnt=(a,f)=>a.filter(f).length,ord=seq(6),ranges=seq(3,i=>[a[i],a[i]+a[i+3]]),gaps=p=>p.slice(1).map((t,i)=>t-p[i]),arr=t=>[...t],matrix=t=>t.match(/.../g).join('/'),square=n=>n*n,span=t=>max(t)-min(t),decs=t=>[...t].map(Number),sumAt=(q,p)=>sum(p.map(i=>q[i])),dirs=seq(4),rt=t=>[...t].reverse(),cyc=(t,i)=>t.slice(i).concat(t.slice(0,i)),gt=t=>t.every((v,i)=>!i||t[i-1]<=v),find=(q,F)=>q.find(F)??'X',quiz=(rule,clue,v)=>P(rule,clue,v,w),truth=(rule,clue,v)=>B(rule,clue,v,w)
const subset=t=>sub(t).slice(1),cubes=q=>q.map(t=>t**3),balance=t=>F(t).map(n=>1/n),ordered=(p,h)=>p.every((v,i)=>!i||h(v,p[i-1])),path=(a,b)=>Math.abs(a-b),over=(l,h,u,v)=>Math.max(0,Math.min(h,v)-Math.max(l,u)),dim=(a,h)=>a.map((t,i)=>h(t,i)),df=(p,q)=>cnt(arr(p),(v,i)=>v!==q[i]),rate=t=>sum(t)/t.length,wrap=(t,i)=>cyc(t,i%t.length),ABC=t=>abc.indexOf(t),pieces=seq(4,i=>str(2)),size=p=>uniq(p).length,rad=seq(9),sides=q=>q.map(v=>v.length),best=p=>Math.max(0,...p),I=F(6),digits4=join(small),num=n=>seq(n).map(String),form=t=>t.map(v=>v.join('')).join(' '),cSum=p=>p.reduce((t,v)=>t+v,0)
const t=seq(4,()=>1+r(5)),q=join(t),e=seq(5,()=>r(4)),p=join(e),W=str(7,'ABC'),two=pair(s),cells=shuffle(rad),low=q=>q.toLowerCase(),binary=i=>parseInt(i,2),times=(n,f)=>seq(n,f),points=two.map(digits),sq=v=>v*v,cut=t=>seq(t.length-1,i=>[t.slice(0,i+1),t.slice(i+1)]),withIndex=p=>p.map((v,i)=>[v,i]),vals=Object.values,high=t=>max(vals(freq(t))),n=1+r(8),char=c=>String.fromCharCode(c),group=t=>rt(t),isqrt=i=>Math.floor(Math.sqrt(i)),windows2=t=>windows(t,2),dist=(i,j)=>Math.abs(i-j),I3=seq(3),S=(q,h,v)=>P(q,h,v,s),numP=(q,h,v)=>P(q,h,v,x),R=(q,h,v)=>P(q,h,v,m),G=(q,h,v)=>P(q,h,v,bits3),U8=(q,h,v)=>P(q,h,v,u),uniqSub=p=>uniq(subset(arr(p)).map(join)),shortest=p=>min(sides(p))
const odd=i=>i%2!==0,ev=i=>i%2===0,ab4=ab.slice(0,4),a3=a.slice(0,3),b3=a.slice(3),allSubsets=sub(ord),each=(q,f)=>arr(q).every(f),loose=q=>q.map(t=>t.join('–')).join(' '),by=(p,f)=>p.slice().sort((a,b)=>f(a)-f(b)),argmax=t=>t.indexOf(max(t))+1,argmin=t=>t.indexOf(min(t))+1,ij=t=>seq(t.length),firstIndex=(p,h)=>p.findIndex(h)+1,ln=(p,t)=>p.filter(c=>t.includes(c)),cost=(t,f)=>sum(t.map(f)),pick2=shuffle(I).slice(0,2),marks=arr(u),nums=decs(u),sqdist=(i,j)=>sq(i%3-j%3)+sq((i/3|0)-(j/3|0)),grp=q=>q.map(t=>t.join(',')).join(' '),say=(h,t,o)=>P(h,'Work left to right and keep only the current state.',o,t)
switch(id){
case 1103:{let t=[0,0,0],n=x;for(let i=0;n>0;i++){let v=Math.min(i+1,n);t[i%3]+=v;n-=v}return P('Three people receive 1,2,3,4,… candies in turn until empty. How many does first get?','Count turns 1,4,7,… including any partial gift.',t[0],x)}
case 1104:{let i=y,p=[];while(i){p.unshift(i);let j=2**Math.floor(Math.log2(i));i=(3*j-1-i)>>1}
return P('Join path labels from root to target. Rows are 1 then 32 then 4567 then 15 down to 8.','Reflect the current label across the row endpoints before halving.',join(p),y)}
case 1105:{function h(i){if(i===3)return 0;let b=0,t=0,c=100;for(let j=i;j<3;j++){b+=a[j];if(b>7)break;t=Math.max(t,a[j+3]);c=Math.min(c,t+h(j+1))}return c}
return P('Shelf width 7. Book widths above heights. Minimum total shelf height preserving order?','Each shelf costs its tallest book. Try every legal break.',h(0),rows(s))}
case 1106:{let j=pick(['AND','OR']),l=pick(['AND','OR']),h=(n,m,p)=>p==='AND'?n&m:n|m
return P('Evaluate inner parentheses before the outer operation. 1 true, 0 false.','AND needs both ones. OR needs at least one.',h(g[0],h(g[1],g[2],l),j),g[0]+' '+j+' ('+g[1]+' '+l+' '+g[2]+')')}
case 1108:return P('Replace each address dot with a dot inside square brackets.','Copy digits and wrap all three separators individually.',t.join('[.]'),t.join('.'))
case 1109:return P('Three closed flight ranges each add one seat. Join seats on flights 1–9.','Begin a booking at its left endpoint. End it one step after the right.',join(F(9).map(i=>cnt(ints,([l,h])=>l<=i&&i<=h))),money)
case 1110:{let q=pick2;return P('Complete tree of seven nodes in row order. Remove these two. How many trees remain?','Every survivor whose parent is missing starts a tree.',cnt(F(7),i=>!q.includes(i)&&(i===1||q.includes(i>>1))),join(q))}
case 1111:{let p=pick(['()','(())','((()))','()()','((())())','(((())))','((((()))))']);let n=0,h=0;for(let i of p)h=Math.max(h,n+=i==='('?1:-1);return P('Split pairs into two balanced subsequences. Minimize the greater nesting depth.','Alternate nested pairs between the two groups.',Math.ceil(h/2),p)}
case 1114:{let t=join(shuffle('ABC'));return P('Workers arrive in this order. Required execution ABC. Fewest adjacent swaps to arrange?','Count out-of-order pairs.',cnt(sub(arr(t),2),([a,b])=>a>b),t)}
case 1115:{let t=pick(['A','B'])+str(5,'AB');return P('Two workers must alternate AB starting A. First failing position from 1, zero for valid.','Odd positions require A.',firstIndex(arr(t),(v,i)=>v!=='AB'[i%2]),t)}
case 1116:return P('Merge zero, odd and even workers. Insert a zero immediately before each integer from 1 through n.','After zero, hand control to the next number’s parity.',join(F(n).map(i=>'0'+i)),n)
case 1117:return P('Most complete HHO groups from these workers?','Divide hydrogen supply by two, then check oxygen.',Math.min(Math.floor(count(ab,'A')/2),count(ab,'B')),ab.replaceAll('A','H').replaceAll('B','O'))
case 1122:return S('Sort by priority 3 then 1 then other values ascending.','Collect all copies of each priority first.',join(by(a,t=>t===3?-1:t===1?0:t)))
case 1123:return require('./revisions.cjs').make(id,C)
case 1124:return S('Longest stretch with more days above 3 than days at most 3?','Give long days +1 and other days −1. Seek positive totals.',long(sc.filter(t=>cnt(t,n=>n>3)*2>t.length)))
case 1125:{let p=[...pieces,'C'];return P('Fewest people covering skills A, B and C? X if impossible.','Combine skill sets, counting each person once.',shortest(sub(p).filter(t=>size(join(t))===3))===Infinity?'X':shortest(sub(p).filter(t=>size(join(t))===3)),p.join(' '))}
case 1128:return P('Count unordered pairs of equivalent dominoes. Reversal allowed.','Sort the two ends before comparing.',cnt(sub(pieces,2),([i,j])=>st(i)===st(j)),pieces.join(' '))
case 1129:{let p=str(4,'RB');return P('Diamond routes start to end have these two color pairs. Count routes with alternating colors.','Compare first and second edges of each route.',cnt(pair(p),t=>t[0]!==t[1]),pair(p).join(' '))}
case 1130:return P('Merge adjacent groups paying product of their maximum leaves. Minimize total until one group remains.','Try each of the two possible first merges.',Math.min(a[0]*a[1]+Math.max(a[0],a[1])*a[2],a[1]*a[2]+Math.max(a[1],a[2])*a[0]),left)
case 1131:return P('Pick two columns maximizing absolute top gap plus absolute bottom gap plus column distance.','Compare all three pairs of columns.',max(sub(I3,2).map(([i,j])=>path(a[i],a[j])+path(a[i+3],a[j+3])+j-i)),rows(s))
case 1137:{let p=[0,1,1];while(p.length<=L)p.push(sum(p.slice(-3)));return P('Term n starting 0,1,1 at index zero.','Each new term sums the previous three.',p[L],L)}
case 1138:{let p=str(3,'ABCDEF'),j=0,t=0;for(let v of p){let i=ABC(v);t+=Math.abs(i%5-j%5)+Math.abs((i/5|0)-(j/5|0));j=i}
return P('Board ABCDE with F below A. Start A. Fewest edge steps spelling target in order, presses free.','Add row and column gaps between letters.',t,p)}
case 1139:return G('Largest square area with all-one border?','The center of a 3×3 square need not be one.',g.every((v,i)=>i===4||v)?9:[0,1,3,4].some(i=>[0,1,3,4].every(j=>g[i+j]))?4:+g.includes(1))
case 1140:{function h(i,m){return i>=6?0:sum(a.slice(i))-min(F(Math.min(6-i,2*m)).map(j=>h(i+j,Math.max(j,m))))}
return S('Players take 1 to twice M piles from front. M starts at 1 then becomes max of M and last take. Best first total?','Subtract the opponent’s best remaining score from available total.',h(0,1))}
case 1141:return quiz('Count distinct users active today. Each letter is a login.','Multiple logins by one user count once.',size(w))
case 1143:return P('Longest common subsequence length? Gaps allowed.','Match equal heads or skip one head when different.',long(sub(arr(short)).map(join).filter(t=>subseq(t,tail))),short+'/'+tail)
case 1144:return S('Fewest unit decreases to alternate strict highs and lows? Either start allowed.','Choose which parity holds valleys. Lower each valley below both neighbors.',min([0,1].map(j=>cost(ord,i=>i%2===j?Math.max(0,a[i]+1-Math.min(a[i-1]??99,a[i+1]??99)):0))))
case 1145:return B('Complete tree of seven. After first claims shown node, can second claim a neighboring branch of four or more?','Removing the root leaves equal halves. Check the parent side otherwise.',n<8&&n!==1,n===8?1:n)
case 1146:return P('First row stored at snapshot 0, second at 1. Read position 2 from each and join.','Later changes do not alter earlier versions.',s[1]+s[4],rows(s))
case 1147:{function h(t){if(!t)return 0;for(let i=1;2*i<=t.length;i++)if(t.slice(0,i)===t.slice(-i))return 2+h(t.slice(i,-i));return 1}
return quiz('Most chunks forming a mirror list? Opposite chunks must be identical words.','Use the shortest matching nonoverlapping ends first.',h(w))}
case 1148:return P('Authors above viewers. Join distinct self-viewing authors sorted, X for none.','Match vertically and deduplicate.',cat(uniq(short).filter(c=>I3.some(i=>short[i]===c&&tail[i]===c)).sort()),short+'/'+tail)
case 1154:return P('Day number from January 1 in a non-leap year? Month/day shown.','Add days in all earlier months.',sum([31,28,31,30,31,30,31].slice(0,n-1))+y,n+'/'+y)
case 1155:return P('Ordered two-die outcomes with target sum? Six sides each.','For every first face check the required second face.',cnt(I,i=>I.includes(L-i)),L)
case 1156:return quiz('Longest equal run after at most one swap?','Within a candidate run at most one tile can differ and enough copies must exist globally.',long(chunks(A).filter(p=>uniq(w).some(t=>count(p,t)>=p.length-1&&count(w,t)>=p.length))))
case 1157:return P('Majority in first five tiles? X if none.','A strict majority requires three copies.',a.find(v=>count(a.slice(0,5),v)>=3)||'X',s.slice(0,5))
case 1158:return P('Buyers above order years below. Join A,B,C counts in year 2.','Filter by year before grouping.',join(arr('ABC').map(v=>cnt(ord,i=>w[i]===v&&z[i]==='2'))),w+'/'+z)
case 1160:return P('Count listed words buildable from the first tiles. Restore tiles after each attempt.','Do not reuse a letter within one word.',cnt(pieces,t=>arr(t).every(c=>count(short,c)>=count(t,c))),short+' / '+pieces.join(' '))
case 1161:return P('Level with greatest sum? Root is 1. Earliest tie.','Add each row before comparing.',argmax([a[0],a[1]+a[2],sum(b3)]),board)
case 1162:return G('Greatest edge distance from a zero to nearest one? X if either missing.','Spread from all ones together.',size(grid)===1?'X':max(rad.map(i=>min(rad.filter(j=>g[j]).map(j=>N(i,j))))))
case 1163:return quiz('Alphabetically last continuous substring?','For a fixed start the whole suffix ranks last.',ord.map(i=>w.slice(i)).sort().at(-1))
case 1164:return P('Prices at days 2,4,6. Query shown day. Default price 10 before changes.','Select the latest effective day.',y<2?10:a[Math.min(2,(y>>1)-1)],left+'/'+y)
case 1169:return B('Same customer in two different cities. Are both flagged if within six ten-minute units?','Subtract the smaller timestamp from the larger.',Math.abs(k-y)<=6,k+','+y)
case 1170:{let h=t=>count(t,st(t)[0]);return P('Count listed words with more copies of their smallest letter than the query before /.','Find each word’s own smallest letter first.',cnt(words,t=>h(t)>h(short)),short+'/'+words.join(' '))}
case 1171:{let t=a.map(i=>i-3),q=t.slice();for(let i=0;i<q.length;){let j=q.length;while(j>i&&sum(q.slice(i,j)))j--;if(j>i)q.splice(i,j-i);else i++}
return P('Erase the leftmost zero-sum block, longest on ties. Repeat. How many nodes survive?','Equal prefix totals enclose a zero-sum range.',q.length,t.join(' '))}
case 1172:return P('Push left to right into first nonfull stack. Capacity two. Pop from stack 2 then push marked tile. Join stack tops left to right.','The next push fills the gap in stack 2.',s[1]+k+s[5],s+'/'+k)
case 1174:return P('Three order days above desired days. Count immediate requests.','Match days in the same column.',3-df(left,right),rows(s))
case 1175:{let i=cnt(F(n),prime);return P('Count permutations placing prime values in prime positions from 1 through n.','Permute primes and nonprimes independently. One is not prime.',fact(i)*fact(n-i),n)}
case 1177:{let t=str(6,'ABCDE');return B('Can rearranging after at most one letter replacement yield a mirror?','With even length at most two letter counts may be odd.',cnt(vals(freq(t)),odd)<=2,t)}
case 1178:return P('Count words containing A and using only A and B.','Reject any C or missing A.',cnt(words,t=>t.includes('A')&&!t.includes('C')),words.join(' '))
case 1179:return P('Month IDs 1–3 above (0 ignored), revenue below. Join totals January to March, 0 if missing.','Group sales by month.',join(F(3).map(i=>sum(I3.filter(j=>+p[j]===i).map(j=>+z[j])))),p.slice(0,3)+'/'+z.slice(0,3))
case 1184:return P('Circular edge lengths. Shorter distance from stop 1 to stop 4?','Compare both three-edge routes.',Math.min(sum(a3),sum(b3)))
case 1185:return P('Month begins Monday. Return weekday number 1 Monday through 7 Sunday for shown date.','Every seven days resets the cycle.',1+(x%28)%7,1+x%28)
case 1186:{let t=a.map(n=>n-3);return P('Maximum continuous sum allowing one deletion? Keep at least one tile.','Drop a negative minimum from a block only if another tile remains.',max(chunks(t).map(p=>sum(p)-(p.length>1?Math.min(0,min(p)):0))),t.join(' '))}
case 1187:return P('Make the first row strictly increasing with fewest replacements from second. X if impossible.','Try replacement candidates above the last chosen value.',min(a3.reduce((p,v)=>p.flatMap(t=>[v,...b3].map(j=>t.concat(j))),[[]]).filter(inc).map(t=>df(t,a3)).concat(9))===9?'X':min(a3.reduce((p,v)=>p.flatMap(t=>[v,...b3].map(j=>t.concat(j))),[[]]).filter(inc).map(t=>df(t,a3))),rows(s))
case 1189:{let t=join(shuffle('BAN'+str(6,'LO')));return P('How many BALLOON words from these tiles?','Each copy needs two L and two O.',+(count(t,'L')>=2&&count(t,'O')>=2),t)}
case 1190:return P('Reverse inside each pair, innermost first. Remove parentheses.','Letters in both pairs reverse twice.',w[0]+w[4]+w[2]+w[3]+w[1]+w[5],w[0]+'('+w[1]+'('+w[2]+w[3]+')'+w[4]+')'+w[5])
case 1191:{let t=a3.map(v=>v-3);return P('Repeat the row twice. Largest continuous sum, allowing empty?','Compare best interior block with a suffix followed by a prefix.',best(chunks(t.concat(t)).map(sum)),t.join(' '))}
case 1192:{let q=shuffle(sub(F(4),2)).slice(0,4);return P('Count bridges. Removing a bridge disconnects its endpoints.','Remove each edge and explore alternate routes.',cnt(q,t=>{let p=[t[0]];for(let i of p)for(let e of q)if(e!==t&&e.includes(i))for(let j of e)if(!p.includes(j))p.push(j);return !p.includes(t[1])}),H(q))}
case 1193:return P('Approval bits above amounts. Total approved amount?','Sum only columns with a one.',sum(a.filter((v,i)=>+u[i])),u.slice(0,6)+'/'+s)
case 1195:return require('./revisions.cjs').make(id,C)
case 1200:return P('Smallest absolute gap between two values?','Sort before checking neighbors.',min(gaps(sort(d.slice(0,3)))),ds.slice(0,3))
case 1201:return P('Ranked positive multiple of 2,3 or 5 counting overlaps once. Start from 1.','Count each integer satisfying at least one rule once.',F(40).filter(i=>[2,3,5].some(j=>i%j===0))[L-1],L)
case 1202:return quiz('Swap positions 1 and 3 or 3 and 5 repeatedly. Smallest resulting word?','Odd positions are connected and can be sorted.',join(A.map((t,i)=>i%2?t:st(w[0]+w[2]+w[4])[i>>1])))
case 1203:{let t=shuffle(perm(F(4)).map(q=>join(q.slice(0,2))));let b=uniq(t).slice(0,2);return P('Pairs impose order. Keep 12 together in either order and 34 together. Smallest valid sequence or X.','Order the two groups before checking requirements within them.',perm(F(4)).map(join).find(t=>path(t.indexOf('1'),t.indexOf('2'))===1&&path(t.indexOf('3'),t.indexOf('4'))===1&&b.every(([i,j])=>t.indexOf(i)<t.indexOf(j)))||'X',b.join(' '))}
case 1204:return S('Board in order until weight 12 would be exceeded. Last boarding position from 1?','Stop at the first excess.',cnt(I,i=>sum(a.slice(0,i))<=12))
case 1206:return P('Skip list has express stops at positions 1,3,5. Return last express value at most target or X.','Never jump past target.',D.filter((v,i)=>ev(i)&&v<=y).at(-1)||'X',T+'/'+y)
case 1207:return B('Are all observed frequencies different?','Compare the number of counters with the number of different counts.',size(vals(freq(a)))===U.length)
case 1208:return P('Longest aligned block transformable with budget 2? A to C costs 2, neighbors 1.','Accumulate absolute letter differences.',long(chunks(I3.map(i=>path(ABC(short[i]),ABC(tail[i])))).filter(t=>sum(t)<=2)),short+'/'+tail)
case 1209:{let p=ab;while(/AAA|BBB/.test(p))p=p.replace(/AAA|BBB/,'');return P('Erase leftmost identical triples until stable.','Recheck neighbors after every deletion.',p,ab)}
case 1210:{let p=str(4,'01');return P('Horizontal snake occupies top left two tiles of 3×2. Count legal slides right, down and rotations clockwise. Board has two rows; zeros free.','Right needs the next top tile. Down and rotation each require both lower tiles under the snake free.',+(p[0]==='0')+2*+(p.slice(1,3)==='00'),'00'+p[0]+'/'+p.slice(1))}
case 1211:return S('Ratings below 3 are poor. How many poor responses?','Two is below the cutoff. Three qualifies.',cnt(a,n=>n<3))
case 1217:return S('Move all chips to one position. Two-step jumps free, one step costs one. Minimum cost?','Only switching parity costs.',Math.min(cnt(a,odd),cnt(a,ev)))
case 1218:return S('Longest subsequence increasing by exactly one per step?','Extend a previous sequence ending one lower.',long(subA.filter(t=>gaps(t).every(i=>i===1))))
case 1219:{function h(i,p){return !v[i]?0:v[i]+best(adj(i).filter(j=>!p.includes(j)).map(j=>h(j,p.concat(j))))}
return R('Maximum gold along an edge path without revisits? Cannot enter zeros.','Try each starting point, undoing marks after each branch.',max(rad.map(i=>h(i,[i]))))}
case 1220:{let a=[1,1,1,1,1];for(let i=1;i<n;i++){let [b,c,d,e,h]=a;a=[c+d+h,b+d,c+e,d,d+e]}return P('Count length n paths. Next options A:E E:AI I:AEOU O:IU U:A. Start anywhere.','Track counts by final vowel. Add counts over incoming edges.',sum(a),n)}
case 1221:{let t=join(shuffle('LLLRRR'));return P('Most balanced pieces with equal L and R?','Cut each time running balance returns to zero.',cnt(I,i=>count(t.slice(0,i),'L')===i/2),t)}
case 1222:return G('King in center ignores center bit. Count surrounding queens marked 1 attacking him.','Each adjacent tile occupies a different ray.',sum(g)-g[4])
case 1223:return P('Two-face die. Count length n sequences avoiding triples of one face.','Track endings of length one or two. Changing faces resets run length.',cnt(seq(2**n,i=>bin(i).padStart(n,'0')),v=>!/000|111/.test(v)),n)
case 1224:return S('Longest prefix where deleting exactly one item makes remaining frequencies equal?','Try each deletion and compare nonzero counts.',max(I.filter(n=>sub(a.slice(0,n),n-1).some(t=>size(vals(freq(t)))<=1))))
case 1226:return U8('Eight diners sit in a ring. Ones want to eat. Most who can eat together without adjacent diners?','Compare excluding the first seat with excluding its neighbors.',long(sub(seq(8)).filter(q=>q.every(i=>nums[i]&&!q.includes((i+1)%8)))))
case 1227:return require('./revisions.cjs').make(id,C)
case 1232:return B('Are the three coordinate pairs collinear?','Compare cross products of both displacements.',(a[2]-a[0])*(a[5]-a[1])===(a[4]-a[0])*(a[3]-a[1]),two.join(' '))
case 1233:{let t=uniq([short,tail,short[0],w.slice(1,3)]);return P('Each letter is one nested directory. Count roots remaining after removing subdirectories.','Exclude paths beginning with a shorter listed path.',cnt(t,v=>!t.some(q=>q!==v&&v.startsWith(q))),t.join(' '))}
case 1234:{let t=str(8,'ABCD');return P('Shortest single block to replace so each letter A–D appears twice?','Every outside count must be at most two.',rad.find(n=>seq(9-n).some(i=>high(t.slice(0,i)+t.slice(i+n))<=2)),t)}
case 1235:return P('Three jobs: unit-length start times above profits below. Only one per start. Maximum profit?','Take the highest profit at each distinct time.',sum(uniq(a3).map(v=>max(b3.filter((_,j)=>a3[j]===v)))),rows(s))
case 1237:return P('Count ordered positive pairs with product equal to target.','Each divisor determines one partner.',cnt(F(x),j=>x%j===0),x)
case 1238:return P('Rotate Gray cycle 01326754 to start at the marked digit. Enter the result.','Cut before the marked digit then append the earlier prefix.',cyc('01326754','01326754'.indexOf(String(n-1))),n-1)
case 1239:return P('Maximum length joining listed words without repeating any letter?','Reject both internal repeats and reused letters.',long(sub(pieces).map(join).filter(v=>size(v)===v.length)),pieces.join(' '))
case 1240:return P('Fewest whole squares tiling a rectangle of height 2 and shown width?','Use as many 2×2 squares as possible. Odd width leaves two singles.',(n>>1)+2*(n%2),n)
case 1247:{let p=ab.slice(0,3),q=ab.slice(3,6),h=cnt(I3,i=>p[i]==='A'&&q[i]==='B'),j=df(p,q)-h;return P('Fewest swaps exchanging one letter across rows to make rows equal? X if impossible.','Two identical mismatches take one swap. Opposite leftover mismatches take two.',odd(h+j)?'X':(h>>1)+(j>>1)+2*(h%2),p+'/'+q)}
case 1248:return P('Count continuous blocks with exactly the specified odd count.','Convert odds to one and evens to zero.',cnt(sc,t=>cnt(t,odd)===k),s+'/'+k)
case 1249:return require('./revisions.cjs').make(id,C)
case 1250:return B('Can integer multiples of these values sum to 1? Negative multipliers allowed.','The greatest common divisor must be one.',a.reduce(gcd)===1)

default:throw Error('Missing '+id)
}}



