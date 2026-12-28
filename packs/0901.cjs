exports.first=901;exports.last=1000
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
const comp=(p,edge)=>{let groups=[];for(let i of p){let near=groups.filter(t=>t.some(j=>edge(i,j)));groups=groups.filter(t=>!near.includes(t));groups.push([i,...near.flat()])}return groups},rule=str(4,'DI'),matches=t=>F(4).every(i=>(t[i]>t[i-1])===(rule[i-1]==='I')),G=shuffle(rad).slice(0,6),t=seq(4,()=>r(6)),prs=pair(s)
switch(id){
case 901:{let n=1;while(n<6&&a[5-n]<=a[5])n++;return P('Stock span of final day including today?','Scan backward until a higher price blocks you.',n)}
case 902:return P('Count positive numbers at most target using only listed reusable digits.','List one-digit candidates first then allowed tens and units.',cnt(F(x),n=>digits(n).every(j=>small.includes(j))),join(uniq(small))+'/'+x)
case 903:case 942:{let q=perm(seq(5)).filter(matches);return P(id===903?'Count permutations of 0–4 obeying I increase and D decrease.':'Smallest arrangement of 0–4 matching I increase and D decrease?','Try unused digits in increasing order and reject a wrong step.',id===903?q.length:join(q[0]),rule)}
case 904:return P('Longest continuous block with at most two fruit types?','Move left end forward when a third type appears.',long(sc.filter(t=>size(t)<=2)))
case 905:return P('Even digits before odd, preserving order inside each group.','Use two queues.',join(a.filter(i=>i%2===0).concat(a.filter(i=>i%2))))
case 906:return P('Count positive squares at most target where both number and square root are mirrors.','Check roots only up to the square root of the limit.',cnt(F(20),i=>i*i<=x*10&&pal(String(i))&&pal(String(i*i))),x*10)
case 907:return P('Sum minimums of all continuous blocks.','Fix each starting point and maintain the minimum while extending.',sum(sc.map(min)))
case 908:return P('Change each digit by any amount up to k either way. Minimum possible range?','Move both extremes inward. Stop at zero when they meet.',Math.max(0,span(a)-2*k),s+'/'+k)
case 909:{let p=1+r(7),q=1+r(7);return P('Tokens on 1–12 start at 1. Roll shown first number. Landing on marked square sends you to 12. Final position?','Apply a jump only on exact landing.',p+1===q?12:p+1,p+' / '+q)}
case 910:return P('Add or subtract exactly k on each tile. Minimize the range.','Sort and try raising a prefix while lowering the rest.',min(seq(7,h=>span(b.map((v,i)=>v+(i<h?k:-k))))),s+'/'+k)
case 911:return P('Leader after marked vote from 1? Most recent vote among tied leaders wins.','Update the leader when a count reaches the current best.',rt(w.slice(0,k)).find(c=>modes(w.slice(0,k)).includes(c)),w+'/'+k)
case 912:return P('Sort digits ascending.','Count each value and emit in order.',join(b))
case 913:{let q=shuffle(F(5)).slice(0,2);return B('Line with hole 0. Mouse moves first. Can it reach 0 before the cat catches it? Positions mouse,cat. Both move one each turn.','The cat blocks the only route when between mouse and hole.',q[0]<q[1],q.join(','))}
case 914:return B('Split all cards into same-sized groups of identical digits, at least two per group?','Look for a shared divisor of all frequencies.',Object.values(freq(a)).reduce(gcd)>1)
case 915:return P('Shortest nonempty left prefix with every value at most every remaining digit? X if no split.','Compare prefix maximum with suffix minimum.',find(F(5),i=>max(a.slice(0,i))<=min(a.slice(i))))
case 916:return P('Count words supplying both A and C.','Check each required letter independently.',cnt(words,t=>t.includes('A')&&t.includes('C')),words.join(' '))
case 917:{let t=str(7,'AB12'),q=arr(t).filter(c=>+c!==+c);return P('Reverse letters only, leaving digits fixed.','Read letters backward into the original letter slots.',t.replace(/[AB]/g,()=>q.pop()),t)}
case 918:{let p=a.map(v=>v-3);return P('Maximum nonempty circular block sum, at most one lap?','Compare ordinary blocks with wrapping suffix plus prefix.',max(ord.flatMap(i=>I.map(j=>sum(cyc(p,i).slice(0,j))))),p.join(' '))}
case 919:return P('Complete tree has this many nodes. Which parent number from 1 receives the next node?','Number by rows. A child at i belongs to floor of i divided by two.',(L+1)>>1,L)
case 920:{let n=2+r(5);return P('Play every one of n distinct tracks at least once in n+1 slots, no adjacent repeats. Count schedules.','Choose the repeated track, choose two nonadjacent slots, then permute all other tracks.',n*n*(n-1)/2*fact(n-1),n)}
case 921:return require('./revisions.cjs').make(id,C)
case 922:{let q=shuffle(F(6)),ev=q.filter(v=>v%2===0),od=q.filter(v=>v%2);return P('Alternate even and odd starting even. Keep order within each group.','Read from the even and odd queues in turns.',join(ord.map(i=>(i%2?od:ev).shift())),join(q))}
case 923:return P('Count triples of positions adding to the target.','Keep different positions even when the digits match.',cnt(triples,p=>sum(p)===L),s+'/'+L)
case 924:case 928:{let t=ab.slice(0,5),i=pick(F(4)),j=5
return P('Letters are disconnected fully linked communities. Two marked members are infected. Remove one to minimize final infections. Lower position on ties.','A community with another source remains infected. Otherwise save the larger community.',t[i-1]===t[j-1]||count(t,t[i-1])>=count(t,t[4])?i:5,t+' / '+i+'5')}
case 925:{let t=pick([tail,short[0]+short]);let j=0,ok=true;for(let i=0;i<t.length;i++)if(short[j]===t[i])j++;else if(i===0||t[i]!==t[i-1])ok=false
return B('Could holding keys too long turn the first word into the second?','Extra symbols must repeat the previously typed character.',ok&&j===3,short+'/'+t)}
case 926:return P('Minimum bit flips for all zeros before all ones?','Try each split counting ones before and zeros after.',min(rad.map(i=>count(u.slice(0,i),'1')+count(u.slice(i),'0'))),u)
case 927:{let t=pick([grid,u.slice(0,3).repeat(3)]);return B('Can three nonempty parts have equal binary value? Leading zeros allowed.','Compare significant bits and trailing zeros.',sub(F(8),2).some(([i,j])=>size([t.slice(0,i),t.slice(i,j),t.slice(j)].map(z=>parseInt(z,2)))===1),t)}
case 929:{let q=seq(4,()=>str(1)+pick(['.','+',''])+str(1));return P('Same mail domain. Count distinct local names ignoring dots and everything from + onward.','Normalize names before counting.',size(q.map(t=>t.split('+')[0].replaceAll('.',''))),q.join(' '))}
case 930:return P('Count continuous binary blocks with target sum.','Seek earlier prefix totals smaller by the target.',cnt(chunks(decs(u)),p=>sum(p)===k),u+'/'+k)
case 931:{let p=v.slice(0,3);for(let h of [3,6])p=seq(3,i=>v[h+i]+min(p.slice(Math.max(0,i-1),i+2)));return P('Minimum falling sum from top to bottom? Step down, down left or down right.','Store the cheapest arrival per column.',min(p),m)}
case 932:{let p=shuffle('12345');return B('Does any middle tile equal the average of a tile before and one after? Gaps allowed.','Test whether twice the middle equals the sum of the other two.',sub(p,3).some(([i,j,k])=>+i+ +k===2*j),join(p))}
case 933:return P('Sorted request times. Count calls in the final three time units including both endpoints.','Discard anything earlier than last time minus three.',cnt(D,i=>i>=D[5]-3),T)
case 934:{let [i,j]=G;if(N(i,j)<2)return make(id,C);return P('Connect the two islands by turning zeros to ones. Fewest changes? Share edges.','Count the cells between endpoints on a shortest grid route.',N(i,j)-1,rows(join(rad.map(n=>+(n===i||n===j)))))}
case 935:{let p=['46','68','79','48','039','', '017','26','13','24'];return P('Knight starts on this phone key. Count possible next keys. Use standard 1–9 keypad with 0 below 8.','Move two rows and one column or vice versa.',p[x%10].length,x%10)}
case 936:{let t=str(5,'AB?');return P('First position from 1 where AB can be erased? ? matches either. Must erase a visible letter. Zero if none.','Each visible tile must agree with the stamp.',windows(t,2).findIndex(p=>['AB','A?','?B'].includes(p))+1,t)}
case 937:{let p=[short,tail,left,right];return P('Sort letter logs alphabetically before digit logs. Preserve digit order. Join logs.','Separate logs by first character.',join([short,tail].sort())+s,p.join(' '))}
case 938:return P('Sum sorted search tree keys from 3 through 7.','Ignore keys beyond either inclusive boundary.',sum(D.filter(i=>i>=3&&i<=7)),T)
case 939:case 963:{let q=sub(G,4).map(p=>{let l=sort(sub(p,2).map(([i,j])=>square(i%3-j%3)+square((i/3|0)-(j/3|0))));if(l[0]===l[1]&&l[2]===l[3]&&l[4]===l[5]&&l[4]===l[0]+l[2]&&(id===963||size(p.map(i=>i%3))===2))return Math.sqrt(l[0]*l[2]);return 0}).filter(Boolean)
return P('Tiles numbered 0–8 in row order on 3×3. Minimum '+(id===939?'axis-aligned ':'')+'rectangle area using marked corners? Zero if absent.','Rectangle diagonals have equal lengths and a shared midpoint.',q.length?min(q):0,join(G))}
case 940:return quiz('Count distinct nonempty subsequences.','Each tile can be kept or skipped. Merge repeated results.',size(subset(A).map(join)))
case 941:{let p=pick([d,[1,3,y+4,4,2,1]]);return B('Strict rise followed by strict fall with both slopes?','A valid peak is interior with no flats.',F(4).some(i=>inc(p.slice(0,i+1))&&inc(rt(p.slice(i)))),p.join(' '))}
case 943:{let p=uniq(words);return P('Shortest string length containing all listed words as blocks?','Try word orders and overlap the largest matching suffix with each prefix.',min(perm(p).map(q=>q.reduce((t,w)=>t.includes(w)?t:t+w.slice(max(seq(4).filter(i=>t.endsWith(w.slice(0,i))))),'').length)),words.join(' '))}
case 944:case 955:case 960:{let ok=q=>id===955?gt(words.map(t=>join(q.map(i=>t[i])))):words.every(t=>gt(q.map(i=>t[i])))
return P(id===944?'Count columns not sorted top down.':id===955?'Fewest columns to delete so words are alphabetically ordered top down?':'Fewest columns to delete so every row is sorted within itself?',id===944?'Count a bad column only once.':'Try keeping the largest valid common set of columns.',id===944?cnt(seq(3),i=>!gt(words.map(t=>t[i]))):3-long(sub(seq(3)).filter(ok)),words.join(' '))}
case 945:{let h=0,n=0;for(let v of b){h=Math.max(h+1,v);n+=h-v}return P('Fewest increments for distinct values?','Sort and assign each the smallest free value at least as large.',n)}
case 946:{let t=join(shuffle('12345')),q=[],i=0;for(let c of '12345'){q.push(c);while(q.length&&q.at(-1)===t[i]){q.pop();i++}}return B('Can pushing 12345 in order with interleaved pops yield this pop order?','Pop as soon as the requested value reaches the top.',!q.length,t)}
case 947:return P('On a 3×3 grid indexed 0–8 by row, remove a stone sharing a row or column with another. Most removals?','Leave one stone per connected group.',4-comp(G.slice(0,4),(i,j)=>i%3===j%3||(i/3|0)===(j/3|0)).length,join(G.slice(0,4)))
case 948:{let q=b.slice(),p=k,h=0,n=0;while(q.length){if(p>=q[0]){p-=q.shift();n=Math.max(n,++h)}else if(h){p+=q.pop();h--}else break}return P('Spend a token value for a point or a point for its value. Use tokens once. Highest score starting with shown energy?','Buy cheapest points. Sell the most expensive token only if needed.',n,s+'/'+k)}
case 949:{let p=str(4,'012345');return P('Latest valid 24-hour HHMM using all digits? X if absent.','Try hours from 23 down and require minutes below 60.',perm(arr(p)).map(join).filter(t=>+t.slice(0,2)<24&&+t.slice(2)<60).sort().at(-1)||'X',p)}
case 950:{let q=[];for(let i of rt(D)){if(q.length)q.unshift(q.pop());q.unshift(i)}return P('Build deck revealing ascending cards. Reveal first then move next to back repeatedly.','Reconstruct backwards from largest. Move last to front before adding next smaller.',join(q),ds)}
case 951:return B('Two root-left-right trees. Can swapping children make them identical?','Roots must agree and child multisets must match.',s[0]===s[3]&&st(s.slice(1,3))===st(s.slice(4)),rows(s))
case 952:return P('Largest group connected by shared factors above one?','Common factors create links even when endpoints connect indirectly.',long(comp(d,(i,j)=>gcd(i,j)>1)),ds)
case 953:return B('Are the words in order under C before B before A?','Compare first differing letters under reversed order.',short>=tail,short+'/'+tail)
case 954:{let p=pick([a,[1,2,2,4,3,6]]),q=p.slice(),ok=true;while(q.length){let i=min(q);q.splice(q.indexOf(i),1);if(!q.includes(i*2)){ok=false;break}q.splice(q.indexOf(i*2),1)}
return B('Can all digits pair as one double the other?','The smallest remaining tile must pair with its double.',ok,join(shuffle(p)))}
case 956:{let p=sub(ord),z=0;for(let t of p){let h=sumAt(a,t);if(h>z&&p.some(q=>sumAt(a,q)===h&&q.every(i=>!t.includes(i))))z=h}return P('Build two equal towers from disjoint sticks. Unused sticks allowed. Greatest height?','Assign each stick to left, right or neither.',z)}
case 957:return P('After one day internal bits become 1 if neighbors agree, 0 otherwise. Ends become 0. Join bits.','Only use yesterday’s neighbors.','0'+join(I.map(i=>+(u[i-1]===u[i+1])))+'0',u)
case 958:{let t=pick([grid.slice(0,4),'1000','1100','1110']);return B('Earlier tree rows are full. Last row uses 1 for present. Is the tree complete?','No occupied node may follow a gap.',!t.includes('01'),t)}
case 959:{let p=str(4,'LR.'),q=seq(16);function link(i,j){let t=q[i];q=q.map(v=>v===t?q[j]:v)}for(let i of dirs){let h=i*4;if(i<2)link(h+2,h+8);if(i%2===0)link(h+1,h+7)
if(p[i]!=='R'){link(h,h+1);link(h+2,h+3)}if(p[i]!=='L'){link(h,h+3);link(h+1,h+2)}}
return P('How many regions in a 2×2 square? L slopes down right, R up right, dot blank.','Split each cell into four triangles. Join across unblocked borders.',size(q),p.slice(0,2)+'/'+p.slice(2))}
case 961:return P('Which value fills exactly half the tiles?','Find the repeated value.',d[0],join(shuffle([d[0],d[0],d[0],...d.slice(1,4)])))
case 962:return P('Largest position gap with earlier digit at most later digit? Zero if none.','Choose a low left boundary and scan from far right.',best(pairs.filter(([i,j])=>a[i]<=a[j]).map(([i,j])=>j-i)))
case 964:return P('Use only the base and addition to express the target. Fewest plus signs?','Count copies then count gaps between copies.',k-1,y+' / '+y*k)
case 965:{let p=pick([s,String(k).repeat(6)]);return B('Do all tree nodes share the same value?','Compare every value with the root.',size(p)===1,p)}
case 966:{let p=str(4,'AEBC');return P('Replace vowels with * to build a vowel-insensitive matching key.','A and E are the vowels here. Leave consonants in place.',p.replace(/[AE]/g,'*'),p)}
case 967:return P('Count two-digit numbers with indicated absolute digit gap.','Leading digit cannot be zero. Try both directions.',cnt(seq(90,i=>i+10),i=>Math.abs((i/10|0)-i%10)===y),y)
case 968:return P('A chain tree with n nodes. Fewest cameras covering self and adjacent nodes?','One camera covers at most three consecutive nodes.',Math.ceil(L/3),L)
case 969:return P('Flip the prefix ending at the largest tile. Join resulting digits.','Find the maximum before reversing.',rev(ds.slice(0,d.indexOf(D[5])+1))+ds.slice(d.indexOf(D[5])+1),ds)
case 970:return P('Count distinct sums of powers of 2 and powers of 3 at most the target. Exponent zero allowed.','List powers through the bound then deduplicate sums.',size(seq(7).flatMap(i=>seq(5,j=>2**i+3**j)).filter(n=>n<=x)),x)
case 971:{let p=pick([left,s[0]+s[2]+s[1],right]);return P('Root-left-right tree then target preorder. Fewest child swaps? X if impossible.','A swap preserves the root.',p===left?0:p===s[0]+s[2]+s[1]?1:'X',left+'/'+p)}
case 972:{let n=x%8,t=pick([n+1,y]);return B('Do these decimals agree? Parentheses repeat forever.','Repeating nines carry into the preceding decimal digit.',n+1===t,'0.'+n+'(9) / 0.'+t)}
case 973:return P('Three coordinate pairs. Enter closest pair to origin, first on ties.','Compare squared distances.',prs.sort((p,q)=>sum(digits(p).map(square))-sum(digits(q).map(square)))[0],pair(s).join(' '))
case 974:return P('Count consecutive blocks with sum divisible by the divisor.','Equal prefix remainders form a valid block.',cnt(sc,p=>sum(p)%y===0),s+'/'+y)
case 975:{function good(i,up){if(i===5)return true;let q=ord.filter(j=>j>i&&(up?a[j]>=a[i]:a[j]<=a[i])).sort((j,h)=>(up?1:-1)*(a[j]-a[h]));return q.length&&good(q[0],!up)}
return P('Count starts reaching last. Jump right to smallest value at least current, then largest at most current. Alternate. Earliest tie.','Start at the end and remember both possible next directions.',cnt(ord,i=>good(i,true)))}
case 976:return P('Largest nonflat triangle perimeter or zero?','Compare two shorter sides against longest.',best(triples.filter(tri).map(sum)))
case 977:{let q=sort(a.map(i=>i-4));return P('Square all tiles then join sorted squares.','Largest absolute value is at an end.',join(sort(q.map(square))),q.join(' '))}
case 978:return P('Longest continuous block alternating strict rises and falls?','A tie breaks the run.',long(sc.filter(t=>gaps(t).every((n,i,p)=>n&&(!i||n*p[i-1]<0)))))
case 979:{let p=[0,0,0];seq(3,()=>p[r(3)]++);return P('Root then two leaves. Fewest parent-child coin transfers to give each node one?','Each leaf must send or receive its absolute deviation from one.',Math.abs(p[1]-1)+Math.abs(p[2]-1),join(p))}
case 980:{let [i,j]=G;function ways(n,q){if(n===j)return +(q.length===9);return sum(adj(n).filter(t=>!q.includes(t)).map(t=>ways(t,q.concat(t))))}
return P('On a 3×3 grid numbered 0–8 by row, count edge routes from first to second visiting every tile exactly once.','Do not reach the goal until all other cells are used.',ways(i,[i]),i+' → '+j)}
case 981:return P('A key takes these values at times 1,3,5. Return latest value by query time.','Take last time at or below query.',left[Math.min(2,(y-1)>>1)],left+'/'+y)
case 982:return P('Count ordered triples of positions with bitwise AND zero. Positions may repeat.','Compute each pair mask then count compatible third tiles.',sum(t.flatMap(i=>t.map(j=>cnt(t,l=>(i&j&l)===0)))),join(t))
case 983:{let q=sort(U);function cost(p){return !p.length?0:Math.min(3+cost(p.slice(1)),5+cost(p.filter(i=>i>=p[0]+3)))}
return P('Travel on shown days. Day pass costs 3 and three-day pass costs 5. Least total?','Buy the next pass on the first uncovered day.',cost(q),join(q))}
case 984:{let q=uniq(perm([...ab.slice(0,5)]).map(join)).sort();return P('Rearrange to alphabetically first string without AAA or BBB, X if impossible.','Prefer A only if remaining counts still fit.',q.find(p=>!/AAA|BBB/.test(p))||'X',ab.slice(0,5))}
case 985:return P('Increment the marked position by one from 1. Return new sum of even digits.','Remove an old even contribution before adding a new one.',sum(a.map((n,i)=>n+(i+1===k)).filter(n=>!(n%2))),s+' #'+k)
case 986:{let q=sort(d.slice(0,2)),p=sort(d.slice(2,4));return P('Intersect closed ranges. Join endpoints or X for none.','Take larger start and smaller end.',q[1]<p[0]||p[1]<q[0]?'X':''+Math.max(q[0],p[0])+Math.min(q[1],p[1]),join(q)+'/'+join(p))}
case 987:return P('Complete tree rows. Join center-column values top down, smaller value first on ties.','Left then right and right then left return to center.',s[0]+join(sort(a.slice(4))),board)
case 988:return P('Root then two leaf letters. Build alphabetically first leaf-to-root word.','Compare the leaf letters before the shared root.',st(short.slice(1))[0]+short[0],short)
case 989:return P('Add the indicated amount to the three-digit chain.','Propagate carries toward the left.',+left+y,left+' + '+y)
case 990:{let q=pieces.slice(0,2),p=pieces[2],z=comp(arr('ABC'),(a,b)=>q.some(t=>t.includes(a)&&t.includes(b)))
return B('First two pairs mean equal, final pair unequal. Can all hold?','Merge equal symbols and test whether the unequal pair falls in one group.',!z.some(g=>arr(p).every(t=>g.includes(t))),q.join(' ')+' / '+p)}
case 991:{let n=x,j=0;while(n>k){n=n%2?n+1:n/2;j++}return P('Transform first into second by doubling or subtracting one. Fewest moves?','Work backward. Increment odd targets and halve even targets until at or below start.',j+k-n,k+' → '+x)}
case 992:return P('Count continuous blocks with exactly the specified number of distinct values.','Grow from each start until too many distinct digits appear.',cnt(sc,p=>size(p)===k),s+'/'+k)
case 993:{let [i,j]=shuffle(F(7));return B('Complete tree positions 1–7 by rows. Cousins at same depth with different parents?','Parents are positions divided by two rounded down.',i>=4&&j>=4&&(i>>1)!==(j>>1),i+','+j)}
case 994:{let p=shuffle(rad).slice(0,k);return P('All other cells are fresh. Rot crosses edges once per minute. Time to spread everywhere?','Take the largest distance to a nearest rotten tile R.',max(rad.map(i=>min(p.map(j=>N(i,j))))),rows(join(rad.map(i=>p.includes(i)?'R':'.'))))}
case 995:{let p=decs(u),n=0;for(let i=0;i<=8-k;i++)if(!p[i]){n++;for(let j=0;j<k;j++)p[i+j]^=1}
return P('Fewest flips of k consecutive bits to make all ones? X if impossible.','The leftmost zero forces a flip starting there once earlier bits are fixed.',p.every(Boolean)?n:'X',u+'/'+k)}
case 996:return P('How many distinct permutations have perfect-square sums for each adjacent pair?','Build one neighbor at a time and avoid duplicate orders.',size(perm(t).filter(q=>ordered(q,(a,b)=>Number.isInteger(Math.sqrt(a+b)))).map(join)),join(t))
case 997:{let p=shuffle(perm([1,2,3]).map(q=>join(q.slice(0,2)))).slice(0,y%4+1);return P('Trust edges among 1–3. Who trusts nobody and is trusted by both others? X if none.','Check incoming and outgoing counts separately.',find(F(3),i=>cnt(p,v=>+v[1]===i)===2&&!p.some(v=>+v[0]===i)),p.join(' '))}
case 998:return P('Append final digit to a maximum tree sequence. Give new root.','The root always holds the largest value.',max(a),s.slice(0,5)+' + '+s[5])
case 999:{let t=str(8,'PB.');return P('Rook has four two-cell rays shown near to far. P pawn, B blocker, dot empty. Count captures.','Only first occupied cell of each ray matters.',cnt(pair(t),p=>p.replaceAll('.','')[0]==='P'),pair(t).join(' '))}
case 1000:{function bestCost(p){if(p.length===1)return 0;return min(seq(p.length-1,i=>p[i]+p[i+1]+bestCost([...p.slice(0,i),p[i]+p[i+1],...p.slice(i+2)])))}
return P('Merge adjacent pairs until one remains. Each merge costs its sum. Minimum total?','Try each first merge, then solve the shorter line.',bestCost(t),join(t))}

default:throw Error('Missing '+id)
}}


