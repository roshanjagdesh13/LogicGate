exports.first=501;exports.last=600
exports.make=function make(id,C){
const {r,seq,pick,join,sum,sort,uniq,rev,yes,max,min,shuffle,sub,perm,str,chunks}=C
const a=seq(6,()=>1+r(6)),s=join(a),b=sort(a),w=str(6),d=shuffle('123456789').slice(0,6).map(Number),k=1+r(4),x=1+r(89),y=2+r(8)
const f=(q,h,i,o)=>[q,h,String(i),String(o)],cat=p=>join(p)||'X',count=(p,t)=>[...p].filter(v=>v===t).length,abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',prime=v=>v>1&&!seq(Math.floor(Math.sqrt(v))-1,i=>i+2).some(j=>v%j===0),bits=x.toString(2),ds=join(d),slash=q=>q.join('/'),rows=q=>slash(q.match(/.../g)),grid=str(9,'01')
const col=v=>v>26?col(Math.floor((v-1)/26))+abc[(v-1)%26]:abc[v-1]
const digits=p=>[...String(p)].map(Number)
const sets=(n,t)=>sub(seq(n,i=>i+1),t)
const P=(q,h,o,i=s)=>f(q,h,i,o),B=(q,h,v,i=s)=>P(q+' Y or N.',h,yes(v),i),z=str(6,'0123'),A=[...w],v=seq(9,()=>r(6)),m=rows(join(v)),L=x%12+2,U=uniq(a),F=n=>seq(n,i=>i+1),pairs=sub(seq(6),2),prod=t=>t.reduce((p,i)=>p*i,1),pal=u=>u===rev(u),adj=i=>seq(9).filter(j=>Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))===1),gcd=(a,b)=>b?gcd(b,a%b):a,inc=t=>t.every((n,i)=>!i||n>t[i-1]),windows=(u,n)=>seq(u.length-n+1,i=>u.slice(i,i+n)),freq=u=>Object.fromEntries(uniq(u).map(t=>[t,count(u,t)])),D=sort(d),T=join(D)
const u=str(8,'01'),words=seq(3,()=>str(3)),ints=seq(3,i=>[a[i],a[i]+a[i+3]%3+1]),wt=n=>count(n.toString(2),'1'),triples=sub(a,3),tri=p=>sum(p)>2*max(p),flat=t=>t.flat(),ab=str(7,'AB'),idx=p=>cat(F(6).filter(i=>p(i-1))),st=t=>join([...t].sort()),long=ps=>max([0,...ps.map(q=>q.length)]),left=s.slice(0,3),right=s.slice(3),short=w.slice(0,3),tail=w.slice(3),g=grid.split('').map(Number),board=s[0]+'/'+s.slice(1,3)+'/'+s.slice(3),modes=t=>uniq(t).filter(n=>count(t,n)===max(Object.values(freq(t))))
switch(id){
case 501:return P('Join the most common keys in increasing order. Inorder shown.','Track lengths of equal runs.',join(modes(b)),join(b))
case 502:{let q=a.slice(0,3),p=a.slice(3),n=k;for(let i=0;i<2;i++){let best=max(q.map((v,j)=>v<=n?p[j]:0));if(!best)break;let h=q.findIndex((v,j)=>v<=n&&p[j]===best);n+=best;q[h]=99}
return P('Given initial capital, required capital above and profits below, maximize final capital in up to two distinct projects.','Take the largest affordable profit first. Requirements are thresholds, not costs.',n,k+' : '+rows(s))}
case 503:return P('Find next strictly greater digit clockwise from marked position from 1. X if absent.','Wrap once only.',a.concat(a).slice(k,k+5).find(v=>v>a[k-1])||'X',s+' #'+k)
case 504:return require('./0401.cjs').make(id,C)
case 506:return P('Join finish ranks in input order. Highest score ranks 1.','Count strictly higher scores then add one.',join(d.map(v=>6-D.indexOf(v))),ds)
case 507:{let q=pick([x,6,28]);return B('Does this equal the sum of its smaller positive divisors?','Pair divisors across the square root. Exclude the number itself.',sum(F(q-1).filter(i=>q%i===0))===q,q)}
case 508:return P('Find the smallest most frequent subtree total. Complete tree.','Add child totals into parents before counting.',min(modes([sum(a),a[1]+a[3]+a[4],a[2]+a[5],...a.slice(3)])),board)
case 509:{let p=[0,1];while(p.length<=L)p.push(p.at(-1)+p.at(-2));return P('Find Fibonacci term n. Terms 0 and 1 are 0 and 1.','Add the previous two terms.',p[L],L)}
case 511:return P('Each digit is a login day. Return earliest day per player in row order.','Group by player and take minimum date.',String(min(a.slice(0,3)))+min(a.slice(3)),rows(s))
case 513:return P('Take the leftmost value on the deepest row.','Visit rows in order and remember each first value.',a[3],board)
case 514:{let p=join(shuffle('ABCDE')),z=str(3,'ABCDE'),i=0,n=3;for(let t of z){let j=p.indexOf(t),d=Math.abs(i-j);n+=Math.min(d,5-d);i=j}return P('Spell the target on a circular dial starting at its first letter. Count moves plus presses.','Use the shorter direction between consecutive letters. Each selection costs one.',n,p+'/'+z)}
case 515:return P('Join maximum values per tree row.','Finish one row before starting another.',s[0]+Math.max(a[1],a[2])+max(a.slice(3)),board)
case 516:return P('Longest mirror subsequence length? Allow gaps.','Preserve matching ends or skip one end.',long(sub(A).filter(t=>pal(join(t)))),w)
case 517:{let t=sum(a)/6,h=0;return P('Fewest simultaneous rounds to equalize? Each machine may send one unit to a neighbor each round. X if impossible.','Check whole average, maximum local surplus and maximum absolute prefix imbalance.',Number.isInteger(t)?Math.max(max(a)-t,...a.map(j=>Math.abs(h+=j-t))):'X')}
case 518:{let p=[1,...Array(L).fill(0)];for(let i of U)for(let j=i;j<=L;j++)p[j]+=p[j-i];return P('Count combinations totaling target with unlimited use. Ignore order.','Process one coin type at a time to avoid counting permutations.',p[L],join(U)+'/'+L)}
case 519:return P('A random flip chooses uniformly among remaining zeros. How many possible cells?','Count only unflipped cells.',count(grid,'0'),rows(grid))
case 520:{let p=str(4,'aB');return B('All uppercase, all lowercase or first letter alone uppercase?','Check whether the suffix is uniform and which case starts it.',/^(B+|B?a+)$/.test(p),p)}
case 521:case 522:{let p=id===521?[short,pick([short,tail])]:pick([words,[short,short,short]]);return P('Longest subsequence belonging to exactly one listed word? Enter X if none.','Here lengths match. A unique whole word wins. Duplicate words share all their subsequences.',p.some(t=>count(p,t)===1)?3:'X',p.join(' '))}
case 523:return B('Is some block of at least two digits divisible in sum by the divisor?','Look for equal prefix remainders two or more steps apart.',chunks(a).some(t=>t.length>1&&sum(t)%y===0),s+'/'+y)
case 524:{let p=[short.slice(0,2),tail,str(4)];return P('Pick the longest listed word obtainable by deletions. Alphabetical tie break.','Trace candidates in order, taking the earliest possible letter.',p.filter(t=>sub(A,t.length).map(join).includes(t)).sort((a,b)=>b.length-a.length||a.localeCompare(b))[0],w+' : '+p.join(' '))}
case 525:return P('Longest block with equally many ones and zeros?','Equal prefix balances enclose a balanced span.',long(chunks([...u]).filter(t=>sum(t.map(Number))*2===t.length)),u)
case 526:{let n=2+r(5);return P('Count arrangements of 1 through n where every position divides its value or vice versa.','Start at position 1 and place a legal unused value each time.',perm(F(n)).filter(p=>p.every((j,i)=>j%(i+1)===0||(i+1)%j===0)).length,n)}
case 528:{let n=r(sum(a))+1;return P('Each digit owns that many tickets in order. Which position owns the marked ticket? Count from 1.','Accumulate until you first reach the ticket number.',F(6).find(i=>sum(a.slice(0,i))>=n),s+' #'+n)}
case 529:return P('Reveal the safe center. How many adjacent mines marked 1, including diagonals?','Check all surrounding cells exactly once.',sum(g)-g[4],rows(grid.slice(0,4)+'?'+grid.slice(5)))
case 530:{let p=D.slice(0,4);return P('Smallest difference between distinct keys in this inorder traversal?','Only neighbors in sorted order can minimize the difference.',min(F(3).map(i=>p[i]-p[i-1])),join(p))}
case 532:return P('Count distinct value pairs with the given absolute difference.','Look for each distinct smaller value plus the gap.',U.filter(i=>U.includes(i+k)).length,s+'/'+k)
case 535:return P('Assign codes 1,2,… to new destinations in first-seen order. Join the codes used.','Reuse the same code for each repeat.',join(A.map(t=>1+uniq(w).indexOf(t))),w)
case 537:return P('Multiply two complex numbers shown as real,imaginary pairs. Give the real component.','Real products add normally but i squared is negative one.',a[0]*a[2]-a[1]*a[3],s.slice(0,2)+' / '+s.slice(2,4))
case 538:return P('Sorted tree keys. Replace the marked key by the sum of all keys at least as large. Count from 1.','Accumulate backward from the greatest key.',sum(D.slice(k-1)),T+' #'+k)
case 539:{let p=sort(d.slice(0,3).map(i=>i*130));return P('Clock readings are minutes after midnight. Find the smallest circular minute gap.','Include the gap across midnight.',min([p[1]-p[0],p[2]-p[1],1440+p[0]-p[2]]),p.join(' '))}
case 540:return P('Find the single unpaired sorted value.','Pairs change alignment after the singleton.',d[0],join(sort([d[0],d[1],d[1],d[2],d[2]])))
case 541:return P('Reverse the first k letters of every block of 2k. Reverse a shorter remainder fully.','Move by twice the given length after each reversal.',join(seq(Math.ceil(6/(2*k)),i=>rev(w.slice(2*i*k,2*i*k+k))+w.slice(2*i*k+k,2*i*k+2*k))),w+'/'+k)
case 542:{let t=g.indexOf(0)<0?[0,...g.slice(1)]:g;return P('Replace each tile by steps to its nearest zero. Move by edges. Join rows.','Each zero spreads a layer of distances outward.',join(seq(9,i=>min(seq(9,j=>t[j]?10:Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0)))))),rows(join(t)))}
case 543:{let t=r(8),p=[1,1,1,t&1,t&2,t&4,r(2)],n=0;function h(i){if(!p[i])return 0;let l=h(i*2+1),j=h(i*2+2);n=Math.max(n,l+j);return 1+Math.max(l,j)}h(0);return P('Find longest path in edges. Full slots by row, X for empty.','At each node combine the longest left and right arms.',n,'1/23/'+join(p.slice(3).map((v,i)=>v?i+4:'X')))}
case 546:{function best(t){let n=0;for(let m of t.matchAll(/(.)\1*/g))n=Math.max(n,m[0].length**2+best(t.slice(0,m.index)+t.slice(m.index+m[0].length)));return n}
return P('Erase runs for their length squared. Remaining letters close up. Maximize total.','Removing a short run can join two large runs.',best(w),w)}
case 547:{let q=[0,1,2,3];sub(seq(4),2).forEach(([i,j],n)=>{if(u[n]==='1'){let t=q[i];q=q.map(v=>v===t?q[j]:v)}});return P('Count connected groups of four towns. Bits show roads 12,13,14,23,24,34.','Each road merges the groups containing its ends.',uniq(q).length,u.slice(0,6))}
case 550:return P('Three players each logged in twice. Count players returning the very next day after first login. Each pair shows days.','Compare the two dates per player regardless of order.',s.match(/../g).filter(([i,j])=>Math.abs(i-j)===1).length,s.match(/../g).join(' '))
case 551:{let p=str(6,'PLLA');return B('Eligible for attendance award? Fewer than two A and no run of three L.','Track total absences separately from consecutive late days.',count(p,'A')<2&&!p.includes('LLL'),p)}
case 552:{let n=1+r(7);function ways(i,a,l){return !i?1:ways(i-1,a,0)+(a?0:ways(i-1,1,0))+(l<2?ways(i-1,a,l+1):0)}
return P('Count length n attendance strings of P,A,L with at most one A and no LLL.','Track whether A was used and the current trailing L count.',ways(n,0,0),n)}
case 553:return P('Three positive numbers divided in order. Choose parentheses for maximum value. Enter its floor.','Dividing by a fraction multiplies by its reciprocal.',Math.floor(a[0]*a[2]/a[1]),left)
case 554:{let p=seq(3,()=>1+r(4));return P('Each row gives two brick widths. Fewest bricks crossed by one interior vertical line?','Cross at the most common internal boundary.',3-max(Object.values(freq(p))),slash(p.map(i=>''+i+(5-i))))}
case 556:{let p=left;return P('Build next larger number using exactly the same digits. X if impossible.','Increase the rightmost possible digit then sort the remaining tail.',perm([...p]).map(join).sort().find(t=>t>p)||'X',p)}
case 557:return P('Reverse each word independently and join.','Retain word order.',rev(short)+rev(tail),short+' '+tail)
case 558:return P('Combine two 2×2 images by OR. Join rows.','A pixel is on if either matching input is on.',join(seq(4,i=>u[i]|u[i+4])),u.slice(0,4)+' / '+u.slice(4))
case 559:{let p=seq(5,i=>r(i+1)),h=[1];p.forEach(i=>h.push(h[i]+1));return P('Node 1 is root. Digits give parent numbers for nodes 2 through 6. Maximum depth in nodes?','Each child adds one to its parent depth.',max(h),join(p.map(i=>i+1)))}
case 560:return P('Count continuous blocks summing to the target.','Seek an earlier prefix that is exactly the target lower.',chunks(a).filter(q=>sum(q)===y).length,s+'/'+y)
case 561:return P('Pair all digits to maximize the sum of pair minimums.','Pair sorted neighbors to minimize value lost.',b[0]+b[2]+b[4])
case 563:return P('Tree tilt is the sum over nodes of absolute left minus right subtree totals. Complete tree. Find tilt.','Leaves contribute zero. Missing children have total zero.',Math.abs(a[3]-a[4])+a[5]+Math.abs(a[1]+a[3]+a[4]-a[2]-a[5]),board)
case 564:return P('Nearest different nonnegative mirror number? Choose smaller on ties.','Compare candidates above and below in increasing distance.',seq(200).filter(i=>i!==x&&pal(String(i))).sort((a,b)=>Math.abs(x-a)-Math.abs(x-b)||a-b)[0],x)
case 565:{let t=shuffle(F(6));return P('Each position points to the displayed next position from 1. Longest loop length?','Trace until returning to the start.',max(F(6).map(i=>{let n=1,j=t[i-1];while(i!==j){n++;j=t[j-1]}return n})),join(t))}
case 566:return P('Reshape the two rows into three rows of two. Join the first column.','Read across the old rows before splitting into new pairs.',s[0]+s[2]+s[4],rows(s))
case 567:{let p=str(3);return B('Does any permutation of the target occur continuously?','Compare counts in each three-tile window.',windows(w,3).some(t=>st(t)===st(p)),w+'/'+p)}
case 570:return P('Each employee names their manager. Enter any manager with at least five reports, X if none.','Group employees by the manager letter.',count(ab,'A')>=5?'A':count(ab,'B')>=5?'B':'X',ab)
case 572:{let p=pick([s[1]+s.slice(3,5),str(3,'123456')]);return B('Is the three-node candidate a complete subtree? Top-down rows, then candidate root and children.','Match both shape and values. Only one non-root node has two children.',p===s[1]+s.slice(3,5),board+' : '+p)}
case 575:return P('Take half the candies. Maximum distinct types you can keep?','Both available types and number of slots limit the result.',Math.min(3,U.length))
case 576:{let n=k;function exits(i,h){if(!h)return 0;return 4-adj(i).length+sum(adj(i).map(j=>exits(j,h-1)))}
return P('Start on a 3×3 board in row order from 1. Count ways to leave in at most the given steps moving by edges.','Count an exit immediately. Continue only paths still inside.',exits(y-1,n),y+' / '+n)}
case 577:{let p=str(6,'X1234');return P('Join staff positions from 1 with bonuses below 3 or missing. X marks missing and also means no results.','Include missing values before comparing amounts.',idx(i=>p[i]==='X'||+p[i]<3),p)}
case 581:{let p=seq(6).filter(i=>a[i]!==b[i]);return P('Shortest continuous length to sort so the entire row becomes ordered?','Find first and last mismatches against a sorted copy.',p.length?p.at(-1)-p[0]+1:0)}
case 583:{let p=sub([...short]).map(join);return P('Minimum individual deletions to make both words identical?','Keep a longest common subsequence in both words.',6-2*long(sub([...tail]).map(join).filter(t=>p.includes(t))),short+'/'+tail)}
case 584:{let p=str(6,'12X');return P('Join customer positions from 1 whose referrer is not 2. Include missing X. X if none.','Exclude only explicit matches.',idx(i=>p[i]!=='2'),p)}
case 585:return P('Top shows prior values, bottom locations. Join positions from 1 with repeated prior value but unique location. X for none.','Count each column attribute independently.',cat(F(3).filter(i=>count(left,left[i-1])>1&&count(right,right[i-1])===1)),rows(s))
case 586:return P('Who placed most orders? Alphabetically first on ties.','Keep one counter per customer.',modes(w).sort()[0],w)
case 587:{let p=shuffle('012345678').slice(0,6);function side(i,j,h){return (j%3-i%3)*((h/3|0)-(i/3|0))-(h%3-i%3)*((j/3|0)-(i/3|0))}
return P('Tiles use positions 0–8 on a 3×3 grid in row order. How many marked tiles lie on the outer convex fence, including straight edges?','A boundary tile admits a line through another tile with all remaining points on one side.',p.filter(i=>p.some(j=>j!==i&&p.every(h=>side(i,j,h)>=0))).length,join(p))}
case 589:case 590:return P('Root has three children. First child owns the final two nodes. Enter '+(id===589?'preorder.':'postorder.'),'Visit children left to right. Record each parent '+(id===589?'before':'after')+' them.',join((id===589?[0,1,4,5,2,3]:[4,5,1,2,3,0]).map(i=>s[i])),s[0]+"/"+s.slice(1,4)+"/"+s.slice(4))
case 591:{let [i,j,h,l]=A,t=pick([i+j+j+i,i+j+h+l]);return B('First two tags open, last two close. Is the nesting valid?','Closers must match the most recent unclosed name.',pal(t),t)}
case 592:{let n=a[0]*a[3]+a[2]*a[1],m=a[1]*a[3],g=gcd(n,m);return P('Add the two fractions. Enter reduced numerator/denominator including /1.','Cross multiply then divide both terms by their greatest common factor.',n/g+'/'+m/g,s[0]+'/'+s[1]+' + '+s[2]+'/'+s[3])}
case 593:{let p=pick([k,y]);return B('Axis-aligned corners shown as pairs. Do they form a square?','Compare width with height.',p===k,'00 0'+p+' '+k+'0 '+k+p)}
case 594:return P('Longest subsequence whose maximum minus minimum is exactly 1?','Combine counts of adjacent values only when both exist.',max([0,...U.filter(i=>U.includes(i+1)).map(i=>count(a,i)+count(a,i+1))]))
case 595:return P('Area above, population below. Join country positions from 1 where area reaches 3 or population reaches 5. X for none.','One satisfied threshold is enough.',cat(F(3).filter(i=>a[i-1]>=3||a[i+2]>=5)),rows(s))
case 596:return P('Each student joins the indicated class. Return a class with five or more students. X if none.','Group students by letter before checking the threshold.',uniq(ab).find(t=>count(ab,t)>=5)||'X',ab)
case 598:return P('Each pair gives height and width of a top-left rectangle. Add one per covering rectangle. How many cells attain maximum?','All rectangles overlap in the smallest height by smallest width.',Math.min(a[0],a[2],a[4])*Math.min(a[1],a[3],a[5]),s.match(/../g).join(' '))
case 599:{let p=join(shuffle('ABCD')),q=join(shuffle('ABCD')),v=[...p].map((t,i)=>i+q.indexOf(t));return P('Join names with minimum combined position in alphabetical order.','Add both ranks for each name.',st([...p].filter((t,i)=>v[i]===min(v))),p+'/'+q)}
case 600:return P('Count integers zero through n whose binary digits never contain 11.','A one forces the next lower bit to zero.',seq(x+1).filter(i=>!i.toString(2).includes('11')).length,x)

default:throw Error('Missing '+id)
}}


