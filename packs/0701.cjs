exports.first=701;exports.last=800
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
const coverage=F(11).map(j=>cnt(ranges,([l,h])=>l<=j&&j<h))
switch(id){
case 701:return P('Insert the target into a search tree. Return the new inorder values.','Keep all keys sorted.',join(sort(d.slice(0,4).concat(d[4]))),join(sort(d.slice(0,4)))+'/'+d[4])
case 703:return P('After all arrivals enter the indicated largest value. Count repeats.','Keep only the top k after each arrival.',b.at(-k),s+'/'+k)
case 704:return P('Find target position from 1 or zero if absent.','Eliminate half after comparing the middle.',1+D.indexOf(y),T+'/'+y)
case 705:return P('Insert all digits then delete the target. Join set values ascending, X for empty.','Repeated inserts have no effect.',cat(uniq(b).filter(n=>n!==k)),s+'/'+k)
case 706:return P('Each pair assigns digit one as key and digit two as value. Last value of target? X if absent.','Read pairs backward until the key appears.',rt(pair(s)).find(t=>+t[0]===k)?.[1]||'X',pair(s).join(' ')+' / '+k)
case 707:return P('Insert target immediately after node two. Join new list.','Preserve the old successor.',left.slice(0,2)+y+left[2],left+'/'+y)
case 709:{let t=str(5,'AaBb');return P('Convert all letters to lowercase.','Case changes but position stays fixed.',t.toLowerCase(),t)}
case 710:return P('From 1–7 exclude blacklisted digits. Join eligible picks ascending.','Repeated exclusions remove one option.',join(F(7).filter(n=>!a.includes(n))))
case 712:{let cost=t=>sum(arr(t).map(c=>c.charCodeAt(0)));return P('Minimum deletion cost to make words identical. A=65 B=66 C=67.','Keep the largest total value common subsequence in both words.',cost(w)-2*max(sub(arr(short)).map(join).filter(t=>subseq(t,tail)).map(cost)),short+'/'+tail)}
case 713:return P('Count continuous blocks whose product is below the target.','Shrink a growing window whenever the product reaches the limit.',cnt(sc,t=>prod(t)<L),s+'/'+L)
case 714:{let h=-99,p=0;for(let t of a)[h,p]=[Math.max(h,p-t),Math.max(p,h+t-k)];return P('Maximize profit trading one share at a time. Pay the given fee per sale.','Track best cash with and without a share separately.',p,s+' fee '+k)}
case 715:return B('Do the first two closed ranges together cover the whole third range?','Merge touching or overlapping intervals before testing.',seq(ints[2][1]-ints[2][0],i=>i+ints[2][0]).every(i=>ints.slice(0,2).some(([l,h])=>l<=i&&i<h)),money)
case 717:{let p=u+'0',i=0;while(i<u.length)i+=1+ +p[i];return B('Tokens are 0, 10 and 11. Is the final token a single zero?','A leading one always consumes two bits.',i===u.length,p)}
case 718:return P('Longest shared continuous block length?','Compare aligned runs from every pair of starts.',long(chunks(arr(left)).map(join).filter(t=>right.includes(t))),rows(s))
case 719:return P('Rank all absolute pair gaps ascending including repeats. Return marked rank from 1.','Include zero for equal digits.',sort(pairs.map(([i,j])=>Math.abs(a[i]-a[j])))[k-1],s+'/'+k)
case 720:{let t=shuffle(['A','B','AB','BA','ABC','BAB','AA','AAC']).slice(0,6);return P('Longest word with every nonempty prefix listed? First alphabetically on ties, X if none.','Reject a word as soon as a shorter prefix is absent.',t.filter(p=>F(p.length).every(j=>t.includes(p.slice(0,j)))).sort((a,b)=>b.length-a.length||a.localeCompare(b))[0]||'X',t.join(' '))}
case 721:{let t=pair(s),n=3;for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++)if(arr(t[i]).some(c=>t[j].includes(c))){t[i]+=t.splice(j,1)[0];n--;j=i}return P('Each account lists two contact digits. Merge accounts sharing any contact. How many remain?','A newly merged account inherits every contact.',n,pair(s).join(' '))}
case 722:return P('Remove bracketed comments and everything after #. Join visible letters.','Resume at the first character after the closing bracket.',w[0]+w[3],w[0]+'['+w.slice(1,3)+']'+w[3]+'#'+w.slice(4))
case 724:return P('First position where left and right totals match? Count from 1, zero if none.','Exclude the pivot itself from both sides.',a.findIndex((t,i)=>sum(a.slice(0,i))===sum(a.slice(i+1)))+1)
case 725:return P('Split chain into specified count of near-equal parts, longer first. Join last digit of each.','Give one extra tile to each early part until the remainder is gone.',join(F(k).map(i=>s[i*Math.floor(6/k)+Math.min(i,6%k)-1])),s+'/'+k)
case 726:return P('Count H atoms after expanding the formula.','Multiply everything in brackets by the suffix then add outside copies.',k*y+a[0],'(H'+k+'O)'+y+'H'+a[0])
case 728:return B('Is the number divisible by each digit and free of zero?','Reject zero before checking divisibility.',digits(x).every(t=>t&&x%t===0),x)
case 729:case 731:case 732:{let q=seq(9,i=>cnt(ints,([l,h])=>l<=i&&i<h));return P(id===732?'Maximum simultaneous bookings? Ends excluded.':'Can all bookings fit with capacity '+(id===729?1:2)+'? Ends excluded. Y or N.','Sweep endpoints. An ending frees its slot before a new arrival.',id===732?max(q):yes(max(q)<=(id===729?1:2)),money)}
case 730:return quiz('Count distinct nonempty mirror subsequences.','Skip or keep letters. Count identical spellings once.',uniq(sub(A).map(join).filter(t=>t&&pal(t))).length)
case 733:{let q=[4];for(let i of q)for(let j of adj(i))if(g[j]===g[4]&&!q.includes(j))q.push(j);return P('How many cells change when recoloring the center region?','Expand along edges through equal colors only.',q.length,bits3)}
case 735:{let q=a.map(t=>t<=3?t:3-t),h=[];for(let n of q){while(n<0&&h.at(-1)>0&&h.at(-1)<-n)h.pop();if(n<0&&h.at(-1)>0){if(h.at(-1)===-n)h.pop()}else h.push(n)}
return P('Positive moves right, negative left. Smaller magnitude disappears on collision, ties destroy both. Count survivors.','Only a new left mover facing a previous right mover can collide.',h.length,q.join(' '))}
case 736:return P('Bind x, then evaluate the nested sum and product.','Substitute the bound value twice.',k*(k+y),'x='+k+' : x × (x+'+y+')')
case 738:{let n=x*10+k;while(!gt(digits(n)))n--;return P('Largest number at or below target whose digits never decrease?','At a drop reduce the earlier digit and fill the tail with nines. Check again.',n,x*10+k)}
case 739:return P('For each day join wait lengths to a strictly warmer day. Use zero if none.','Stop at the first warmer reading.',join(a.map((t,i)=>a.slice(i+1).findIndex(n=>n>t)+1)))
case 740:return P('Take all copies of chosen values for their total points. Never choose consecutive values. Maximize.','Combine copies first, then skip neighbors.',max(sub(sort(U)).filter(q=>!gaps(q).includes(1)).map(q=>sum(a.filter(v=>q.includes(v))))))
case 741:{let p=uniq(perm([1,1,3,3]).map(join)).map(t=>{let q=[0];for(let c of t)q.push(q.at(-1)+ +c);return q})
return P('Send two routes top left to bottom right moving down or right. Most ones collected counting each cell once?','Consider where the paths can separate. Overlaps pay once.',max(p.flatMap(q=>p.map(t=>sumAt(g,uniq(q.concat(t)))))),bits3)}
case 743:return P('Delays AB, AC, BC in order. Time until both B and C hear from A?','Compare direct AC against going through B then keep the later arrival.',Math.max(a[0],Math.min(a[1],a[0]+a[2])),left)
case 744:{let p=st(Y.slice(0,3)),q=pick(Y);return P('Next strictly greater letter than target? Wrap to first.','Skip the target itself.',arr(p).find(c=>c>q)||p[0],p+'/'+q)}
case 745:return P('Last word starting A and ending B? Position from 1 or 0 if missing.','Check both ends then prefer the latest match.',max([0,...F(3).filter(i=>/^A.B$/.test(words[i-1]))]),words.join(' '))
case 746:{let p=[0,0];for(let i=2;i<=6;i++)p[i]=Math.min(p[i-1]+a[i-1],p[i-2]+a[i-2]);return P('Start on tile 1 or 2. Pay each visited tile. Move one or two steps. Cheapest cost to leave the row?','Compare the two ways into each new position.',p[6])}
case 747:return B('Is the largest value at least twice every other one?','Compare the two largest.',max(a.slice(0,3))>=2*sort(a.slice(0,3))[1],left)
case 748:{let p=[short,tail,w.slice(0,4)];return P('Find the shortest word containing A and B, earliest tie. X if absent.','Check both required letters before comparing lengths.',p.find(t=>t.includes('A')&&t.includes('B'))||'X',p.join(' '))}
case 749:{let seen=new Set,n=0;for(let i of seq(9))if(g[i]&&!seen.has(i)){let q=[i],t=new Set;seen.add(i);for(let j of q)for(let h of adj(j))if(!g[h])t.add(h);else if(!seen.has(h)){seen.add(h);q.push(h)}n=Math.max(n,t.size)}
return P('Which connected infection threatens most distinct zeros? Enter the count. Ones are infected.','Explore edge-connected regions and count each neighboring zero once per region.',n,bits3)}
case 752:return P('From 000 reach this lock setting. Fewest single-digit wheel clicks? Wrap 9 to 0.','Choose shorter direction per wheel.',sum(a.slice(0,3).map(i=>Math.min(i,10-i))),left)
case 753:return P('Count distinct two-bit windows already covered in this binary sequence.','Slide by one, retaining overlapping pairs.',uniq(windows(u,2)).length,u)
case 754:{let n=0,t=0;while(t<x||(t-x)%2)t+=++n;return P('From zero step left or right by 1 then 2 then 3 and so on. Fewest steps to target?','A direction change removes twice its step length. Match distance and parity.',n,x)}
case 756:{let t=shuffle(['AAA','ABA','AAB','BAB','BBB','BBA']).slice(0,4),q=ab.slice(0,3);function top(p){return t.filter(v=>v.startsWith(p)).map(v=>v[2])}
return B('Each triple allows two letters to support the third. Can this base form a three-row pyramid?','Choose both middle letters before checking the apex.',top(q.slice(0,2)).some(i=>top(q.slice(1)).some(j=>top(i+j).length)),q+' / '+t.join(' '))}
case 757:return P('Fewest integers so each closed range contains at least two selected integers?','Share chosen endpoints across overlapping ranges.',min(sub(F(9)).filter(q=>ints.every(([l,h])=>cnt(q,j=>l<=j&&j<=h)>=2)).map(t=>t.length)),money)
case 761:{let t=seq(3,()=>pick(['10','1100','111000']));return P('Reorder whole balanced binary blocks for largest joined value.','Compare adjacent blocks in both orders.',perm(t).map(join).sort().at(-1),t.join(' '))}
case 762:return P('Count numbers from 1 through n with a prime number of set bits.','Count binary ones then reject zero, one and composite counts.',cnt(F(x),i=>prime(wt(i))),x)
case 763:{let i=0,q=[];while(i<6){let h=i,t=i;while(i<=h)h=Math.max(h,w.lastIndexOf(w[i++]));q.push(i-t)}
return quiz('Make the most cuts keeping each letter in a single block. Join lengths.','Extend to the last copy of each letter encountered.',join(q))}
case 764:{let n=0;for(let i of seq(9))if(g[i])n=Math.max(n,i===4&&adj(i).every(j=>g[j])?2:1);return P('Largest plus order? Center alone counts 1, center with four arms counts 2. Ones only.','Only the middle can support four arms.',n,bits3)}
case 765:{let q=shuffle(F(6)),p=q.slice(),n=0;for(let i of [0,2,4]){let j=p.indexOf(p[i]%2?p[i]+1:p[i]-1);if(j!==i+1){n++;[p[j],p[i+1]]=[p[i+1],p[j]]}}
return P('Couples 12,34,56 must share seat pairs. Fewest arbitrary swaps?','Fix each wrong pair by bringing in the partner.',n,join(q))}
case 766:{let q=pick([v,[...v.slice(0,4),v[0],v[1],v[6],v[3],v[0]]]);return B('All descending right diagonals constant?','Compare each interior tile to its upper left neighbor.',[4,5,7,8].every(i=>q[i]===q[i-4]),rows(join(q)))}
case 767:return truth('Can you rearrange with no equal neighbors?','Each extra occurrence needs a separator.',max(Object.values(freq(w)))<=3)
case 768:case 769:{let q=id===768?a:shuffle(seq(6));return P('Most blocks sortable separately so the joined result is sorted?','Cut where prefix maximum never exceeds suffix minimum.',1+cnt(F(5),i=>max(q.slice(0,i))<=min(q.slice(i))),join(q))}
case 770:return P('Collect the coefficient of x after expansion.','Only products containing exactly one x contribute.',k+y,'(x+'+k+')(x+'+y+')')
case 771:return quiz('How many jewels if A and C are jewels?','Repeated jewels count separately.',count(w,'A')+count(w,'C'))
case 773:{let p=shuffle('123450'),i=p.indexOf('0');return P('Blank is 0. Join all digits able to slide into it, ascending.','Only shared edges allow a slide.',st(seq(6).filter(j=>N(i,j)===1).map(j=>p[j])),rows(join(p)))}
case 775:{let p=pick([d,D,[D[1],D[0],...D.slice(2)]]);return B('Are all inversions adjacent?','A nonneighbor smaller than an earlier tile violates the rule.',pairs.every(([i,j])=>j===i+1||p[i]<p[j]),join(p))}
case 777:{let t=str(5,'LRX');return P('Count legal moves. L goes left into X. R goes right into X.','Look for XL or RX.',cnt(windows(t,2),v=>['XL','RX'].includes(v)),t)}
case 778:{let t=0;for(;t<6;t++){if(v[0]>t)continue;let q=[0];for(let i of q)for(let j of adj(i))if(!q.includes(j)&&v[j]<=t)q.push(j);if(q.includes(8))break}
return P('Minimum water level opening an edge path from top left to bottom right? Tile opens at its digit.','Raise the threshold until the endpoints connect.',t,m)}
case 779:return P('Start 0. Substitute 0→01 and 1→10 four times. Give bit at position from 1.','The second half flips the first half each round.',wt(x%16)%2,x%16+1)
case 780:{let p=k,q=y;while(p!==q)if(p>q)p-=q;else q-=p;return B('Reach target from (1,1) by adding either coordinate into the other?','Reverse by subtracting the smaller from the larger.',p===1,k+','+y)}
case 781:return P('Each rabbit reports how many others share its color. Minimum total rabbits?','Equal reports n fit in groups of n+1, rounding groups upward.',sum(uniq(z).map(t=>Math.ceil(count(z,t)/(+t+1))*(+t+1))),z)
case 782:{let t=u.slice(0,4);return B('Can row or column swaps make this 2×2 grid alternate both ways?','Each row and each column needs both bits.',t==='0110'||t==='1001',t.slice(0,2)+'/'+t.slice(2))}
case 783:return require('./revisions.cjs').make(id,C)
case 784:{let t=str(5,'A1B2');return P('Count possible case variations. Digits fixed.','Each letter independently doubles the choices.',2**cnt(arr(t),i=>i==='A'||i==='B'),t)}
case 785:{let q=sub(seq(4),2).filter((_,i)=>+u[i]);return B('Can vertices be colored with two colors so every edge connects unlike colors? Edges on 1–4.','Each edge forces the opposite color at the far end.',sub(dirs).some(t=>q.every(([i,j])=>t.includes(i)!==t.includes(j))),H(q.map(p=>p.map(i=>i+1)))||'none')}
case 786:{let q=sub([1,2,3,5,7],2).sort(([i,j],[p,h])=>i*h-p*j);return P('Rank proper fractions from 1,2,3,5,7 by increasing value. Return numerator/denominator.','Compare fractions by cross multiplication.',q[x%10].join('/'),x%10+1)}
case 787:return P('Flight costs AB, BC and AC. Cheapest route A to C with at most one stop?','Compare direct travel against both legs.',Math.min(a[0]+a[1],a[2]),left)
case 788:return B('Is every digit rotatable and at least one changed?','0,1,8 stay. 2,5,6,9 change. Others fail.',!/3|4|7/.test(String(x))&&/[2569]/.test(String(x)),x)
case 789:return B('From origin can you beat the ghost to target? First pair ghost, second pair target. Move by edges.','Compare Manhattan distances. A tie loses.',a[2]+a[3]<Math.abs(a[0]-a[2])+Math.abs(a[1]-a[3]),s.slice(0,2)+'/'+s.slice(2,4))
case 790:{let t=[1,1,2];while(t.length<=L)t.push(2*t.at(-1)+t.at(-3));return P('Count domino and L-tromino tilings of a two-row strip of this width.','Start counts 1,1,2 for widths 0,1,2. Double previous and add three widths back.',t[L],L)}
case 791:return P('Sort by custom alphabet C then A then B.','Count each letter first.',join(A.sort((i,j)=>'CAB'.indexOf(i)-'CAB'.indexOf(j))),w)
case 792:return P('How many listed words are subsequences of the first? Allow gaps.','Match each letter at its earliest unused position.',cnt(words,p=>subseq(p,w)),w+' / '+words.join(' '))
case 793:{let z=seq(5*x+6).filter(i=>Math.floor(i/5)+Math.floor(i/25)+Math.floor(i/125)===x);return P('Count factorials with exactly this many trailing zeros.','Each fifth factor adds a zero. Multiples of 25 and 125 add extras, skipping some totals.',z.length,x)}
case 794:{let t=str(9,'XO.'),win=c=>['012','345','678','036','147','258','048','246'].some(p=>arr(p).every(i=>t[i]===c)),n=count(t,'X')-count(t,'O');return B('Reachable tic-tac-toe board? X starts, dot empty. Stop at first win.','Counts differ by zero or one. A winner must be the last to play.',(n===0||n===1)&&(!win('X')||n===1)&&(!win('O')||n===0),rows(t))}
case 795:return P('Count continuous blocks with maximum from 3 through 5.','Count blocks bounded by five minus those bounded by two.',cnt(sc,p=>max(p)>=3&&max(p)<=5))
case 796:{let t=pick([tail,cyc(short,k%3)]);return B('Is the second word a rotation of the first?','Search inside two copies of the first.',(short+short).includes(t),short+'/'+t)}
case 797:{let t=sub(F(4),2).filter((_,i)=>+u[i]);function paths(i){return i===4?1:sum(t.filter(([j])=>i===j).map(([,j])=>paths(j)))}
return P('Count directed routes from 1 to 4. Each pair is a forward edge.','At a branch add the number of paths from each destination.',paths(1),H(t)||'none')}
case 798:{let p=ord.map(i=>cnt(cyc(a,i),(v,j)=>v<=j));return P('Best left rotation count? A digit scores when at most its zero-based position. Earliest tie.','Compare scores across all six shifts.',p.indexOf(max(p)))}
case 799:{let t=x%10;return P('Pour into a triangle of unit glasses. Excess splits equally below. How many quarters fill the center glass of row three? Cap at four.','Subtract top capacity. Next remove the two second-row capacities. Half of remaining flow reaches center.',Math.max(0,Math.min(4,2*(t-3))),t)}

default:throw Error('Missing '+id)
}}


