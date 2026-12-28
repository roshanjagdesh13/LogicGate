exports.first=401;exports.last=500
exports.make=function make(id,C){
const {r,seq,pick,join,sum,sort,uniq,rev,yes,max,min,shuffle,sub,perm,str,chunks}=C
const a=seq(6,()=>1+r(6)),s=join(a),b=sort(a),w=str(6),d=shuffle('123456789').slice(0,6).map(Number),k=1+r(4),x=1+r(89),y=2+r(8)
const f=(q,h,i,o)=>[q,h,String(i),String(o)],cat=p=>join(p)||'X',count=(p,t)=>[...p].filter(v=>v===t).length,abc='ABCDEFGHIJKLMNOPQRSTUVWXYZ',prime=v=>v>1&&!seq(Math.floor(Math.sqrt(v))-1,i=>i+2).some(j=>v%j===0),bits=x.toString(2),ds=join(d),slash=q=>q.join('/'),rows=q=>slash(q.match(/.../g)),grid=str(9,'01')
const col=v=>v>26?col(Math.floor((v-1)/26))+abc[(v-1)%26]:abc[v-1]
const digits=p=>[...String(p)].map(Number)
const sets=(n,t)=>sub(seq(n,i=>i+1),t)
const P=(q,h,o,i=s)=>f(q,h,i,o),B=(q,h,v,i=s)=>P(q+' Y or N.',h,yes(v),i),z=str(6,'0123'),A=[...w],v=seq(9,()=>r(6)),m=rows(join(v)),L=x%12+2,U=uniq(a),F=n=>seq(n,i=>i+1),pairs=sub(seq(6),2),prod=t=>t.reduce((p,i)=>p*i,1),pal=u=>u===rev(u),adj=i=>seq(9).filter(j=>Math.abs(i%3-j%3)+Math.abs((i/3|0)-(j/3|0))===1),gcd=(a,b)=>b?gcd(b,a%b):a,inc=t=>t.every((n,i)=>!i||n>t[i-1]),windows=(u,n)=>seq(u.length-n+1,i=>u.slice(i,i+n)),freq=u=>Object.fromEntries(uniq(u).map(t=>[t,count(u,t)])),D=sort(d),T=join(D)
const ar=t=>t.length>=3&&t.slice(2).every((v,i)=>v-t[i+1]===t[1]-t[0]),u=str(8,'01'),words=seq(3,()=>str(3)),ints=seq(3,i=>[a[i],a[i]+a[i+3]%3+1]),wt=n=>count(n.toString(2),'1')
switch(id){
case 401:{let h=r(12),n=r(60);return P('How many LEDs light for this hour and minute?','Count ones in the two binary fields separately.',wt(h)+wt(n),h+':'+String(n).padStart(2,'0'))}
case 402:return P('Delete the specified number of digits to minimize the number. Preserve order.','Drop larger digits before smaller ones. If still necessary remove from the end.',sub(a,6-k).map(join).sort()[0],s+'/'+k)
case 403:{let q=[0,1,...sort(shuffle(F(10).slice(1)).slice(0,4))]
function can(i,j){return i===5||q.some((t,h)=>h>i&&Math.abs(t-q[i]-j)<=1&&can(h,t-q[i]))}
return B('Jump from 0 to 1, then forward using last distance or one more or less. Reach the end?','Store reachable jump lengths at each stone.',can(1,1),q.join(' '))}
case 404:return P('Sum only left children with no children of their own. Complete tree in rows.','Ignore the left child of the root because it has children.',a[3]+a[5],s[0]+'/'+s.slice(1,3)+'/'+s.slice(3))
case 405:case 504:{let radix=id===405?16:7;return P('Convert decimal to base '+radix+'.','Repeatedly divide by the base. Read remainders backward. A through F mean 10 through 15.',x.toString(radix).toUpperCase(),x)}
case 406:{let q=d.slice(0,4);return P('Each pair is height and count of taller people ahead. Join heights in queue order.','Place tallest first. Insert each shorter person at their stated zero-based position.',join(q),shuffle(q.map((n,i)=>''+n+q.slice(0,i).filter(t=>t>n).length)).join(' '))}
case 407:return P('How much water can this 3×3 terrain hold? Escape along edges only.','The center is the only interior tile. Its lowest edge neighbor is the spillway.',Math.max(0,min(adj(4).map(i=>v[i]))-v[4]),m)
case 409:return P('Longest mirror length rearranging any letters?','Use every pair and at most one unpaired center.',Math.min(6,1+sum(uniq(w).map(t=>count(w,t)&~1))),w)
case 410:return P('Cut once into two nonempty pieces. Minimize the larger sum.','Compare each prefix total with what remains.',min(F(5).map(i=>Math.max(sum(a.slice(0,i)),sum(a.slice(i))))))
case 412:{let n=pick([x,k*3,k*5,k*15]);return P('Use F for multiples of 3, B for 5, FB for both. Otherwise enter the number.','Check both divisibility rules before returning.',(n%3?'':'F')+(n%5?'':'B')||n,n)}
case 413:case 446:return P('Count '+(id===413?'continuous blocks':'position subsequences allowing gaps')+' of length at least three with constant step.','Each adjacent difference must match the first.',(id===413?chunks(a):sub(a)).filter(ar).length)
case 414:return P('Find third highest distinct digit. If missing, use the highest.','Keep only the three largest distinct values.',uniq(b).at(-3)||max(a))
case 415:case 445:return P('Add the two digit rows. Most significant digit first.','Work from the right. Pass each carry left.',+s.slice(0,3)+ +s.slice(3),rows(s))
case 416:return B('Can all digits be split into two groups of equal sum?','Find a subset worth half the total.',sub(a).some(t=>sum(t)*2===sum(a)))
case 417:{let q=[4];for(let i of q)for(let j of adj(i))if(!q.includes(j)&&v[j]<=v[i])q.push(j)
return B('Can water from the center reach both ocean borders? Top or left is one, bottom or right the other.','Move to an equal or lower neighbor along a shared edge. Explore separate routes.',q.some(i=>i<3||i%3===0)&&q.some(i=>i>5||i%3===2),m)}
case 419:{let p=str(4,'01');return P('Count straight ships marked 1. Each ship is a separate edge-connected run.','Count starts with no occupied tile above or left.',count(p,'1'),p[0]+'0'+p[1]+'/000/'+p[2]+'0'+p[3])}
case 420:{let t=str(7,'aB1');return P('A seven-character key needs lowercase, uppercase and a digit, with no triple repeats. Fewest replacements?','Each run needs one change per three letters. Use those changes to fill missing kinds.',Math.max(3-uniq(t).length,sum(t.match(/(.)\1*/g).map(p=>Math.floor(p.length/3)))),t)}
case 421:return P('Maximum decimal XOR of any two tiles?','A bit contributes when the two bits differ. Prioritize high bits.',max(pairs.map(([i,j])=>a[i]^a[j])))
case 423:{let q=a.slice(0,3);return P('Unscramble English digit names and join digits ascending.','Look for unique letters such as X in SIX and W in TWO.',join(sort(q)),join(shuffle(join(q.map(i=>'X ONE TWO THREE FOUR FIVE SIX'.split(' ')[i])))))}
case 424:return P('Longest continuous block made uniform by replacing at most one letter?','Subtract the most frequent count from the window length.',max(chunks(A).filter(t=>max(Object.values(freq(t)))>=t.length-1).map(t=>t.length)),w)
case 427:{let t=u.slice(0,4);return P('Encode a 2×2 binary square. Use one bit if uniform, otherwise Q then all four bits in row order.','Compare every tile to the first before splitting.',uniq(t).length===1?t[0]:'Q'+t,t.slice(0,2)+'/'+t.slice(2))}
case 429:return P('Root has three children. Only the first has two children. Convert the shown preorder to joined rows.','After the root and first child, the next two belong to the deepest row.',s.slice(0,2)+s.slice(4)+s.slice(2,4))
case 430:return P('The lower row hangs from node 2 of the upper row. Flatten by visiting children before continuing.','Save the third node and return to it after the child chain.',s.slice(0,2)+s.slice(3)+s[2],rows(s))
case 432:return P('Each letter increments its counter. Enter highest then lowest positive key. Break ties alphabetically.','Ignore absent keys. Resolve ties separately for each extreme.',[1,-1].map(j=>uniq(w).sort((p,q)=>j*(count(w,q)-count(w,p))||p.localeCompare(q))[0]).join(''),w)
case 433:{let bank=shuffle(['AAC','ACA','CAA','ACC','CAC','CCA']).slice(0,3).concat('CCC'),q=['AAA'],dist={AAA:0};for(let p of q)for(let t of bank)if(!(t in dist)&&[...p].filter((c,i)=>c!==t[i]).length===1){q.push(t);dist[t]=dist[p]+1}
return P('Change AAA to CCC using listed genes. Fewest one-letter changes? X if impossible.','Expand all genes one change away before considering two changes.',dist.CCC||'X',bank.join(' '))}
case 434:{let t=str(9,'A..');return P('Count word segments. Dots mean spaces.','A nonspace starts a word if first or preceded by a space.',t.split('.').filter(Boolean).length,t)}
case 435:return P('Fewest ranges to remove so no interiors overlap? Touching endpoints allowed.','Keep the earliest ending range, then discard conflicts.',3-max(sub(ints).filter(p=>p.sort((a,b)=>a[0]-b[0]).every(([l],i)=>!i||p[i-1][1]<=l)).map(t=>t.length)),ints.map(join).join(' '))
case 436:{let q=d.slice(0,3),p=q.map((v,i)=>v+a[i+3]%2);return P('Find the smallest start at least the displayed end. X if absent.','Sort the starts and take the first one that qualifies.',sort(q).find(v=>v>=p[0])||'X',join(q)+' end '+p[0])}
case 437:{let q=[...a];return P('Count downward paths summing to target in a complete tree. Start anywhere.','For each end climb to the root counting matching totals.',sum(seq(6,i=>{let n=0,t=0;while(i>=0){n+=q[i];if(n===y)t++;i=(i-1)>>1}return t})),s[0]+'/'+s.slice(1,3)+'/'+s.slice(3)+' → '+y)}
case 438:{let p=str(2);return P('Join start positions of target rearrangements, from 1. X for none.','Slide a two-letter window. Accept either order.',cat(F(5).filter(i=>[p,rev(p)].includes(w.slice(i-1,i+1)))),w+'/'+p)}
case 440:return require('./revisions.cjs').make(id,C)
case 441:return P('How many full rows of sizes 1,2,3,… fit this coin budget?','Stop before the next triangular total exceeds the budget.',Math.floor((Math.sqrt(8*x+1)-1)/2),x)
case 442:{let q=shuffle([...d.slice(0,4),...shuffle(d.slice(0,4)).slice(0,2)]);return P('Join repeated digits in ascending order.','Track which values have already occurred.',join(sort(uniq(q).filter(i=>count(q,i)>1))),join(q))}
case 443:return P('Compress each run as letter then length. Omit counts of one.','Only adjacent copies combine.',join(w.match(/(.)\1*/g).map(t=>t[0]+(t.length>1?t.length:''))),w)
case 447:return P('Count ordered triples of distinct line points where the first is equally far from the other two.','Each symmetric pair around a center counts twice.',sum(d.map(i=>d.filter(j=>i!==j&&d.includes(2*i-j)).length)),ds)
case 448:return P('Join missing digits 1 through 6 in ascending order. X for none.','Mark observed values once.',cat(F(6).filter(i=>!a.includes(i))))
case 449:return P('Convert sorted keys into preorder of a balanced search tree. Choose upper middle at each split.','Visit root then recursively left and right.',join([3,1,0,2,5,4].map(i=>D[i])),T)
case 450:return P('Delete the root of this three-node search tree. Replace by its successor. Join root then remaining child.','Smallest value to the right becomes root.',T[2]+T[0],T[1]+'/'+T[0]+T[2])
case 451:return P('Group letters by descending frequency. Break ties alphabetically.','Sort by count first, letter second.',join(A.sort((p,q)=>count(w,q)-count(w,p)||p.localeCompare(q))),w)
case 452:{let n=0,h=-1;for(let [l,j]of ints.slice().sort((p,q)=>p[1]-q[1]))if(l>h){h=j;n++}
return P('Fewest shots hitting all closed ranges? A shot hits every range containing its position.','Shoot at the smallest remaining end.',n,ints.map(join).join(' '))}
case 453:case 462:return P(id===453?'Fewest moves to equalize if each move increments all but one tile?':'Fewest unit increases or decreases on individual tiles to equalize?',id===453?'Equivalent to reducing one value toward the minimum.':'Pair the two extremes repeatedly. A median minimizes distance.',sum(a.map(t=>Math.abs(t-b[id===453?0:2]))))
case 454:{let t=seq(4,()=>seq(2,()=>r(5)-2));return P('Count ways to select one position per row for total zero.','Match opposite sums of row pairs.',sum(t[0].flatMap(i=>t[1].flatMap(j=>t[2].map(l=>count(t[3],-i-j-l))))),slash(t.map(q=>q.join(' '))))}
case 455:{let p=sort(a.slice(0,3));for(let c of sort(a.slice(3)))if(c>=p[0])p.shift();return P('Most children fed? Needs above and single-use cookie sizes below. Each child gets one sufficient cookie.','Pair smallest need with smallest sufficient cookie.',3-p.length,rows(s))}
case 456:return B('Do three positions in order have values low, high, middle with strict inequalities?','For each middle position seek a smaller earlier tile and a later tile between them.',sub(a,3).some(([i,j,k])=>i<k&&k<j))
case 457:{let q=a.map(t=>t>3?3-t:t);return B('Is there a circular loop longer than one tile using jumps of a single sign?','Follow signed offsets with wraparound. Reject a sign change or a self jump.',q.some((t,i)=>{let z=[];while(q[i]*t>0&&!z.includes(i)){z.push(i);i=(i+q[i]+6)%6}return z.includes(i)&&z.length-z.indexOf(i)>1}),q.join(' '))}
case 458:return P('One hidden faulty box. Each sensor can report three states. Minimum sensors to identify the box?','With n sensors there are three raised to n different reports.',seq(8).find(i=>3**i>=x),x)
case 459:{let t=pick([w,w.slice(0,2).repeat(3)]);return B('Is the word a shorter block repeated two or more times?','Only divisors of the length can be block sizes.',[1,2,3].some(n=>t.slice(0,n).repeat(6/n)===t),t)}
case 460:{let t='AB'+str(5,'AB');return P('A two-slot cache has seen these accesses. Which key leaves when C arrives? Least frequent, oldest last use on ties.','Count uses then compare final positions.',[...'AB'].sort((i,j)=>count(t,i)-count(t,j)||t.lastIndexOf(i)-t.lastIndexOf(j))[0],t)}
case 461:return P('How many bit positions differ?','Align at the right and count the ones after XOR.',wt(x^y),bits+'/'+y.toString(2))
case 463:return P('Find total perimeter of all 1 cells.','Count four edges per cell minus one per adjacent occupied neighbor.',sum(seq(9,i=>grid[i]==='1'?4-adj(i).filter(j=>grid[j]==='1').length:0)),rows(grid))
case 464:{function win(p,n){return p.some(i=>i>=n||!win(p.filter(t=>t!==i),n-i))}
return B('Players alternate taking unused digits 1–5. Can first force the combined total to reach target on their turn?','A winning pick reaches target or leaves no winning reply.',win(F(5),L),L)}
case 466:{let z=w.repeat(k),t=str(2),n=0;for(let c of z)if(c===t[n%2])n++;return P('Repeat left word the indicated times. How many repeated copies of the right word fit as a subsequence?','Match the earliest available letter. Continue across repetition boundaries.',n>>1,w+' ×'+k+' / '+t)}
case 467:return P('Count distinct continuous blocks following the repeating alphabet ABCABC…','Each next letter must be the cyclic successor. Count each spelling once.',uniq(chunks(A).filter(q=>q.every((t,i)=>!i||'BCA'['ABC'.indexOf(q[i-1])]===t)).map(join)).length,w)
case 468:{let t=[x,y,k,pick([x,x+220,'0'+y])];return B('Is this a valid dotted IPv4 address?','Four decimal parts, each at most 255 with no leading zeros.',t.every(j=>+j<=255&&String(+j)===String(j)),t.join('.'))}
case 470:{let i=1+r(7),j=1+r(7),n=7*(i-1)+j;return P('Two draws 1–7 select a row then column. Number cells 1–49. Cycle 1–10 through first 40. Return X to reroll later cells.','Skip seven cells per completed row. Reject the uneven tail.',n>40?'X':1+(n-1)%10,i+','+j)}
case 472:{let q=['A','AB','BC','C'];function ways(t){return !t||q.some(v=>t.startsWith(v)&&ways(t.slice(v.length)))}return B('Can this word be built from two or more pieces A, AB, BC and C?','Try each legal prefix and solve the remaining suffix.',ways(w),w)}
case 473:{let p=pick([a,[k,k,k,k]]);function fill(i,t){if(i===p.length)return uniq(t).length===1;return t.some((n,j)=>n+p[i]<=sum(p)/4&&fill(i+1,t.map((u,h)=>u+(j===h?p[i]:0))))}
return B('Can all sticks make four equal sides without breaking any?','Total must divide by four. Place longer sticks first.',fill(0,[0,0,0,0]),join(p))}
case 474:{let p=u.match(/../g);return P('Most words selectable with at most three zeros and two ones total?','Track both budgets. Each word can be taken only once.',max(sub(p).filter(t=>count(join(t),'0')<=3&&count(join(t),'1')<=2).map(t=>t.length)),p.join(' '))}
case 475:return P('Smallest shared heater radius covering houses in row one from heaters in row two?','Find the nearest heater per house. Keep the largest distance.',max(a.slice(0,3).map(t=>min(a.slice(3).map(v=>Math.abs(t-v))))),rows(s))
case 476:return P('Flip every shown binary bit. Keep leading zeros.','Exchange 1 and 0 at each position.',join([...bits].map(t=>1-t)),bits)
case 477:return P('Sum differing-bit counts over every unordered pair of decimal tiles.','For each bit multiply number of ones by number of zeros.',sum(pairs.map(([i,j])=>wt(a[i]^a[j]))))
case 478:return B('Does this candidate point lie in the circle centered at zero? Radius follows /. Include edge.','Compare sum of squared coordinates with squared radius.',a[0]**2+a[1]**2<=y*y,s.slice(0,2)+' / '+y)
case 479:{let t=2+y;return P('Largest mirror product of two numbers from 1 through the limit? Reuse allowed.','Try factor pairs and check whether the product reads the same in reverse.',max(F(t).flatMap(n=>F(t).map(j=>n*j)).filter(n=>pal(String(n)))),t)}
case 480:return P('Slide three positions at a time with stride one. Join window medians.','Sort the three values and take the middle.',join(windows(a,3).map(t=>sort(t)[1])))
case 481:{let t='122';for(let i=2;t.length<x;i++)t+=String(3-t.at(-1)).repeat(+t[i]);return P('Count ones in the first n symbols of the self-describing 122… sequence.','Start 122. Read run lengths from the third symbol, appending alternating runs of 1 then 2.',count(t.slice(0,x),'1'),x)}
case 482:return P('Group letters in pairs from the right. Insert hyphens between groups.','Only the first block may be shorter.',w.match(/../g).join('-'),w.slice(0,k)+'-'+w.slice(k))
case 483:{let n=x+2;return P('Smallest base at least 2 writing this number entirely as ones?','Try sums of successive powers starting with 1. Base n minus one always gives 11.',F(n).find(j=>{if(j<2)return false;let q=1;while(q<n)q=q*j+1;return q===n}),n)}
case 485:return P('Longest uninterrupted run of ones?','Reset on every zero.',max(u.split('0').map(t=>t.length)),u)
case 486:{let p=a.slice(0,5);function diff(t){return t.length?Math.max(t[0]-diff(t.slice(1)),t.at(-1)-diff(t.slice(0,-1))):0}return B('Players take either end, scoring its value. Can first guarantee at least a tie?','Subtract the best reply from each proposed score.',diff(p)>=0,join(p))}
case 488:{let t=pick(['AABB','AABC','AACB','AACC','BBAA','BBCA','BBAC','BBCC','CCAB','CCAA','CCBB','CCBA']);return P('Add one letter to the initial pair so three equal adjacent tiles vanish. Enter the surviving line, X for empty.','Remove the whole same-color run including any matching followers.',t.slice(2).replace(new RegExp('^'+t[0]+'+'),'')||'X',t)}
case 491:return P('Count distinct nondecreasing subsequences of length at least two.','Skip or keep each tile. Distinct positions giving the same string count once.',uniq(sub(a).filter(p=>p.length>=2&&join(sort(p))===join(p)).map(join)).length)
case 492:return P('Return the shorter side of the closest-to-square integer rectangle with this area.','Find the largest divisor at most the square root.',max(F(x).filter(i=>i*i<=x&&x%i===0)),x)
case 493:return P('Count earlier tiles strictly more than twice a later tile, counting all pairs.','Fix the right position and count qualifying earlier values.',pairs.filter(([i,j])=>a[i]>2*a[j]).length)
case 494:return P('Count ways to place + or − before every tile to reach the target.','The positive subset needs half the total plus half the target.',sub(a).filter(p=>2*sum(p)===sum(a)+k).length,s+'/'+k)
case 495:return P('Each sorted hit starts a duration shown after /. Count distinct affected seconds including each start.','Count overlapping seconds only once.',uniq(D.flatMap(t=>seq(k,i=>t+i))).length,T+'/'+k)
case 496:return P('Find the first greater digit right of the indicated position from 1. X if absent.','Stop at the first strictly larger tile.',d.slice(k).find(n=>n>d[k-1])||'X',ds+' #'+k)
case 497:return P('Two separate rectangles have the shown counts of lattice columns and rows. How many candidate points overall?','Multiply dimensions separately before adding.',a[0]*a[1]+a[2]*a[3],a[0]+'×'+a[1]+' / '+a[2]+'×'+a[3])
case 498:return P('Traverse diagonals from top left, alternating up-right then down-left. Join tiles.','Cells on one diagonal share the sum of their coordinates.',join([0,1,3,6,4,2,5,7,8].map(i=>v[i])),m)
case 500:{let p=str(4,'QWAS');return B('Can this word use a single keyboard row? Rows QW and AS.','Each letter must share the row of the first.',/^[QW]+$|^[AS]+$/.test(p),p)}
default:throw Error('Missing '+id)
}}

