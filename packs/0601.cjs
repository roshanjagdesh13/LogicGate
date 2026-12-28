exports.first=601;exports.last=700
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
switch(id){
case 601:return P('Join positions in runs of at least three days with attendance 4 or more. X for none.','Extend each consecutive qualifying run both ways.',idx(i=>windows(a,3).some((t,j)=>i>=j&&i<j+3&&min(t)>=4)))
case 602:{let t=shuffle(sub([...'ABCD'],2)).slice(0,4);return P('Each pair is a friendship. Who has most friends? First alphabetically on ties.','Count both ends of every edge.',modes(join(t.flat())).sort()[0],H(t))}
case 605:{let p=pick(['000000','010010','100000','001000','100001','010000','001010','101000']),n=0,t=[...p];for(let i=0;i<t.length;i++)if(![t[i-1],t[i],t[i+1]].includes('1')){n++;t[i]='1'}return P('How many more flowers can fit? Ones are planted. Never place adjacent flowers.','Plant at the earliest safe zero.',n,p)}
case 606:return P('Encode root and two leaves as root(left)(right).','Enclose each child separately.',s[0]+'('+s[1]+')('+s[2]+')',s[0]+'/'+s.slice(1,3))
case 607:return P('A,B,C sell items. These sellers served Red. Who did not? Alphabetical or X.','Subtract the observed set from ABC.',cat([...'ABC'].filter(t=>!w.includes(t))),w)
case 608:{let q=F(5).map(i=>r(i)+1);return P('Parent IDs for nodes 2–6. Join leaf IDs ascending.','A leaf is never listed as a parent.',join(F(6).filter(i=>!q.includes(i))),join(q))}
case 609:return P('Letters represent file contents. Join file numbers from 1 with a duplicate, X for none.','Group equal contents and include all members of repeated groups.',idx(i=>count(w,w[i])>1),w)
case 610:return B('Can these three lengths make a nonflat triangle?','Shorter two must exceed the longest together.',tri(a.slice(0,3)),left)
case 611:return P('Count position triples forming nonflat triangles.','Sort each triple. Its two shorter lengths must exceed the largest together.',triples.filter(tri).length)
case 617:return P('Merge two root-left-right trees. Sum matching positions and join results.','Add roots, then corresponding children. Multi-digit values stay together.',join(seq(3,i=>a[i]+a[i+3])),rows(s))
case 619:return P('Largest digit appearing once? X if none.','Remove all repeated groups.',b.filter(t=>count(a,t)===1).at(-1)||'X')
case 620:return P('Ratings in ID order starting at 1. Zero means boring. Join nonboring odd IDs by rating descending, lower ID first on ties. X if none.','Filter before sorting.',cat([1,3,5].filter(j=>+z[j-1]).sort((i,j)=>z[j-1]-z[i-1])),z)
case 621:{let h=max(Object.values(freq(w)));return P('Fewest slots scheduling all tasks with two slots between equal letters? Idles allowed.','Lay out most frequent tasks three slots apart. Fill gaps with others.',Math.max(6,3*(h-1)+modes(w).length),w)}
case 622:case 641:return P('Capacity four. Load first four digits, remove two from '+(id===622?'front':'back')+', then append last two. Join queue front first.','Only logical order matters when storage wraps.',id===622?s.slice(2):s.slice(0,2)+s.slice(4))
case 623:return P('Insert two copies of the marked value below the root. Join tree values in preorder.','Old left and right children hang under their respective new parents.',s[0]+k+s[1]+k+s[2],left+'/'+k)
case 624:return P('Choose one from each sorted row. Largest absolute gap?','Compare opposite extremes from different rows.',max(a.slice(0,3).flatMap(t=>a.slice(3).map(h=>Math.abs(t-h)))),slash([join(sort(a.slice(0,3))),join(sort(a.slice(3)))]))
case 626:return P('Exchange seats in pairs. Leave the last unpaired.','Swap positions 1 and 2 then 3 and 4.',s[1]+s[0]+s[3]+s[2]+s[4],s.slice(0,5))
case 627:{let t=str(6,'MF');return P('Swap all M and F labels simultaneously.','Read each original label exactly once.',join([...t].map(i=>i==='M'?'F':'M')),t)}
case 628:{let t=a.map(n=>n-3);return P('Greatest product of three distinct positions?','Compare three largest against two smallest times the largest.',max(sub(t,3).map(prod)),t.join(' '))}
case 629:{let n=3+r(3),j=r(5);return P('Count permutations of 1 through n with the indicated number of inversions.','An inversion is a larger tile before a smaller one. Inserting the largest adds one per tile after it.',perm(F(n)).filter(p=>sum(p.map((v,i)=>p.slice(i+1).filter(t=>t<v).length))===j).length,n+' / '+j)}
case 630:{let p=seq(3,i=>[a[i],a[i+3]+2]);return P('Each pair gives duration and deadline. Most courses completed from day zero without overlap?','Order selected courses by earlier deadlines. Running time must meet each deadline.',long(sub(p).filter(q=>q.sort((i,j)=>i[1]-j[1]).every((v,i)=>sum(q.slice(0,i+1).map(t=>t[0]))<=v[1]))),H(p))}
case 632:return P('Smallest range width covering one digit from each pair?','Choose one per pair then subtract minimum from maximum.',min(sub(seq(6),3).filter(t=>uniq(t.map(i=>i>>1)).length===3).map(t=>max(t.map(i=>a[i]))-min(t.map(i=>a[i])))),pair(s).join(' '))
case 633:return B('Can two integer squares sum to this? Zero allowed.','Try one square then check the remainder.',seq(10).some(i=>Number.isInteger(Math.sqrt(x-i*i))),x)
case 636:return P('Outer activity runs for the first duration including one inner call of second duration. Outer exclusive time?','Subtract time spent inside the child.',x,(x+k)+' / '+k)
case 637:return P('Three siblings on one tree row. Give the mean rounded down.','The mean equals the sum divided by row width.',Math.floor(sum(a.slice(0,3))/3),left)
case 638:return P('Buy two of each item. Prices are first two digits. Third buys one of each together. Minimum cost?','Compare each bundle against two single purchases.',2*Math.min(a[0]+a[1],a[2]),left)
case 639:{let p=pick(['*'+k,k+'*','*'+y,y+'*']);return P('Count decodings using 1–26, where * stands for any digit 1–9.','Every substitution permits two separate digits. Also count legal two-digit codes.',9+F(9).filter(n=>+p.replace('*',n)<=26).length,p)}
case 640:return P('Solve for x.','Subtract the constant then divide by the coefficient.',y,k+'x+'+a[0]+'='+(k*y+a[0]))
case 643:return P('Highest two-tile moving average? Use .5 only for halves.','Compare neighbor sums then divide the largest by two.',max(windows(a,2).map(sum))/2)
case 645:{let p=shuffle(F(6)),[i,j]=p; p[0]=j;return P('In 1–6 find the duplicate then the missing digit. Join both.','One count is two and one is zero.',String(j)+i,join(shuffle(p)))}
case 646:return P('Longest chain of ranges with each start strictly after previous end?','Sort by earliest end before selecting.',long(sub(ints).filter(p=>p.sort((t,u)=>t[0]-u[0]).every((v,i)=>!i||v[0]>p[i-1][1]))),money)
case 647:return P('Count all continuous mirror blocks including single letters.','Expand around letters and gaps separately.',chunks(A).filter(t=>pal(join(t))).length,w)
case 648:return P('Replace this word with the shortest matching root among A, AB, BC, C. Otherwise keep it.','Test prefixes from shortest to longest.',['A','C','AB','BC'].find(p=>w.startsWith(p))||w,w)
case 649:{let q=[...ab];while(uniq(q).length>1){let t=q.shift();q.splice(q.findIndex(i=>i!==t),1);q.push(t)}return P('First senator removes the next opponent then returns to the back. Which party survives?','Each round removes exactly one opponent.',q[0],ab)}
case 650:{let n=L,t=0;for(let j=2;n>1;j++)while(n%j===0){n/=j;t+=j}return P('Start with A. Fewest Copy All and Paste actions to reach this length?','Each multiplication by a factor costs that factor in operations. Split composite factors.',t,L)}
case 652:return P('Two leaves in each of two different branches. Join duplicated leaf values once ascending or X.','Each leaf is a one-node subtree.',cat(uniq([...z.slice(0,4)]).sort().filter(i=>count(z.slice(0,4),i)>1)),z.slice(0,4))
case 653:return B('Do two search-tree keys add to the target? Inorder shown.','Compare the two ends and shrink the interval.',sub(D,2).some(t=>sum(t)===L),T+'/'+L)
case 654:{function pre(p){if(!p.length)return '';let i=p.indexOf(max(p));return p[i]+pre(p.slice(0,i))+pre(p.slice(i+1))}return P('Build a tree with largest tile as root, splitting the two sides recursively. Join preorder.','Output the root before left and right parts.',pre(d),ds)}
case 655:{let p=str(k,'LR'),n=8;[...p].forEach((v,i)=>n+=(v==='L'?-1:1)*2**(3-i));return P('Tree printed in 31 columns with root at 16. Follow direction path. Give final column.','First offset is 8, then halve at each step. Left subtracts.',n+8,p)}
case 657:{let t=str(6,'UDLR');return B('Does the robot return home?','Opposite moves must cancel on both axes.',count(t,'L')===count(t,'R')&&count(t,'D')===count(t,'U'),t)}
case 658:return P('Join the three closest digits to the target in ascending order. Prefer smaller on ties.','Rank by absolute gap first, digit second.',join(sort([...D].sort((i,j)=>Math.abs(y-i)-Math.abs(y-j)).slice(0,3))),T+'/'+y)
case 659:{let p=pick([b,[k,k+1,k+2,k+2,k+3,k+4]]),ok=t=>t.every((v,i)=>!i||v===t[i-1]+1)
return B('Split all tiles into one or more consecutive runs of length at least three?','With six tiles try a single run or two triples.',ok(p)||sets(6,3).some(t=>ok(p.filter((_,i)=>t.includes(i+1)))&&ok(p.filter((_,i)=>!t.includes(i+1)))),join(p))}
case 661:return P('Average the center and all its neighbors including diagonals. Round down.','Use all nine values once.',Math.floor(sum(v)/9),m)
case 662:{let t=str(4,'01');return P('Width of this lowest row, including internal gaps? Ones mark nodes. Use 0 for empty.','Count from first to last occupied slot.',t.includes('1')?t.lastIndexOf('1')-t.indexOf('1')+1:0,t)}
case 664:{function turns(p){if(!p)return 0;let n=1+turns(p.slice(1));for(let i=1;i<p.length;i++)if(p[i]===p[0])n=Math.min(n,turns(p.slice(1,i))+turns(p.slice(i)));return n}return P('Each turn paints one letter over a continuous range. Overwrites allowed. Fewest turns?','Equal letters can share a stroke if you repaint the gap later.',turns(w),w)}
case 665:return B('Can changing at most one tile make the row nondecreasing?','Check whether removing the troublesome position leaves the rest ordered.',sub(a,5).some(p=>join(p)===join(sort(p))))
case 667:{let p=shuffle('12345');return P('Count distinct absolute gaps between neighbors.','Ignore direction and repeated gaps.',uniq(F(4).map(i=>Math.abs(p[i]-p[i-1]))).length,join(p))}
case 668:return P('In a 3×4 multiplication table, find the indicated smallest entry counting repeats from 1.','Each row contains multiples of its row number.',sort(F(3).flatMap(i=>F(4).map(j=>j*i)))[x%12],1+x%12)
case 669:return P('Trim this inorder search tree to inclusive range 3–7. Join remaining keys or X.','Skip below the lower bound and stop above the upper bound.',cat(D.filter(i=>i>=3&&i<=7)),T)
case 670:return P('Maximize by swapping at most two positions.','Replace the first improvable digit with the rightmost largest digit after it.',max([+s,...pairs.map(([i,j])=>{let p=a.slice();[p[i],p[j]]=[p[j],p[i]];return +join(p)})]))
case 671:return P('Parent values are child minima. Given the leaves, find the second smallest distinct tree value. X if none.','Parent values already occur among leaves.',uniq(b)[1]||'X')
case 672:{let n=k,l=1+r(3),p=new Set;function walk(t,h){if(!h)return p.add(t);for(let f of [i=>true,i=>i%2,i=>!(i%2),i=>i%3===1])walk(join(F(n).map(i=>+t[i-1]^+!!f(i))),h-1)}
walk('1'.repeat(n),l);return P('All on. Count distinct states after exact presses. Buttons flip all, odd, even, or positions 1,4,…','Flipping the same set twice cancels it.',p.size,n+' bulbs / '+l)}
case 673:{let p=subA.filter(inc);return P('Count longest strictly increasing subsequences by position.','Count all paths tied for maximum length.',p.filter(q=>q.length===long(p)).length)}
case 674:return P('Longest continuously rising length?','Restart on each non-increase.',long(sc.filter(inc)))
case 675:{let p=shuffle(seq(9)).slice(0,4);return P('Start top left on a clear 3×3 grid. Visit trees from 1 to 4 in order. Fewest edge moves?','Each leg costs row difference plus column difference.',sum(p.map((v,i)=>N(v,p[i-1]??0))),rows(join(seq(9,i=>p.indexOf(i)+1))))}
case 676:return B('Can one letter change transform the first word into the second? Exactly one required.','Count differing columns.',seq(3).filter(i=>short[i]!==tail[i]).length===1,short+'/'+tail)
case 677:return P('Each letter is a key assigned the digit below. Later assignments overwrite. Final value of A, zero if absent?','Scan backward to find the last write.',a[w.lastIndexOf('A')]||0,w+'/'+s)
case 678:{let p=str(5,'()*');function match(t,h){if(h<0)return false;if(!t)return !h;return (t[0]!=='('&&match(t.slice(1),h-1))||(t[0]!==')'&&match(t.slice(1),h+1))||(t[0]==='*'&&match(t.slice(1),h))}
return B('Can stars stand for open, close or empty to balance this word?','Keep all possible nonnegative depths. Finish at zero.',match(p,0),p)}
case 679:{function solve(t){if(t.length===1)return Math.abs(t[0]-24)<1e-8;return t.some((p,i)=>t.some((q,j)=>j!==i&&[p+q,p-q,p*q,q?p/q:NaN].some(v=>isFinite(v)&&solve(t.filter((_,h)=>h!==i&&h!==j).concat(v)))))}
return B('Reach 24 using all four digits once with +, −, ×, ÷ and grouping?','Combine a pair then solve for the three remaining values.',solve(a.slice(0,4)),s.slice(0,4))}
case 680:return B('Can at most one deletion make a mirror?','At the first mismatch try skipping either side.',pal(w)||sub(A,5).some(p=>pal(join(p))),w)
case 682:{let q=[a[0],a[1]],p=pick(['+','D','C']);if(p==='+')q.push(sum(q));else if(p==='D')q.push(q[1]*2);else q.pop()
return P('Find total score. + appends sum of last two, D appends double last, C deletes last.','Apply the symbol before totaling the stack.',sum(q),s.slice(0,2)+p)}
case 684:case 685:{let p=shuffle('1234'),t=[p[0]+p[1],p[1]+p[2],p[2]+p[3],p[0]+p[2]];if(r(2))[t[2],t[3]]=[t[3],t[2]]
return P(id===684?'Remove the edge that first closes an undirected cycle. Enter that pair.':'Remove the later incoming edge to the node with two parents. Enter the directed pair.','Test whether removing the candidate leaves a tree.',p[0]+p[2],t.join(' '))}
case 686:{let q=pick([tail,(short+short).slice(1,5)]);return P('Fewest copies of the first word containing the second continuously? X if impossible.','Check wraparound matches across boundaries.',F(3).find(i=>short.repeat(i).includes(q))||'X',short+'/'+q)}
case 687:{let q=str(3);return P('Longest equal-letter path in edges? Root then two children.','An edge contributes only if its child equals the root.',count(q,q[0])-1,q)}
case 688:{let i=1+r(16);return P('Knight on a 4×4 grid numbered by row from 1. Count legal landings among eight jumps.','Move two squares along one axis and one along the other.',seq(16).filter(j=>Math.abs(((i-1)>>2)-(j>>2))*Math.abs((i-1)%4-j%4)===2).length,i)}
case 689:return P('Pick three disjoint single-tile windows maximizing total. Join positions from 1 in ascending order.','Take the three greatest values, then restore their position order.',join(F(6).filter(i=>d[i-1]>=D[3])),ds)
case 690:return P('First three staff report as a team: leader then two direct reports. Sum their importance.','Include the leader as well as both reports.',sum(a.slice(0,3)),left)
case 691:{let q=str(5,'AB');return P('Fewest AB stickers to supply the word? Letters may be rearranged or discarded.','Each sticker supplies one of each letter. The larger demand determines count.',max(Object.values(freq(q))),q)}
case 692:return P('Letters stand for words. Join up to two most frequent distinct words. Alphabetical ties.','Count first, then sort by frequency and letter.',join(uniq(w).sort((i,j)=>count(w,j)-count(w,i)||i.localeCompare(j)).slice(0,2)),w)
case 693:return B('Does the binary string alternate throughout?','Reject either repeated bit pair.',!/00|11/.test(bits),bits)
case 695:{let t=g.slice();function size(i){if(!t[i])return 0;t[i]=0;return 1+sum(adj(i).map(size))}return P('Largest edge-connected island of ones?','Mark each visited tile to avoid double counting.',max(seq(9,size)),bits3)}
case 696:return P('Count continuous blocks of two equal-length runs of opposite bits.','Each neighboring pair of runs contributes its shorter length.',chunks([...u]).filter(q=>/^(0+1+|1+0+)$/.test(join(q))&&count(q,'1')*2===q.length).length,u)
case 697:return P('Shortest block preserving the highest digit frequency?','For each most frequent digit, measure first through last occurrence.',min(modes(a).map(i=>a.lastIndexOf(i)-a.indexOf(i)+1)))
case 698:return B('Split all tiles into three groups of equal sum?','Target one third of the total. Fill two disjoint groups and the rest follow.',sub(seq(6)).some(q=>sum(q.map(i=>a[i]))*3===sum(a)&&sub(a.filter((_,i)=>!q.includes(i))).some(t=>sum(t)*3===sum(a))))
case 699:{let h=Array(15).fill(0);for(let [p,t]of ints){let high=max(h.slice(p,t))+t-p;h.fill(high,p,t)}return P('Squares fall in order over the given half-open spans. Final tallest height?','Side equals end minus start. Land on highest covered surface.',max(h),money)}
case 700:return B('Does the search tree contain the marked key? Inorder shown.','Use the sorted middle to rule out half.',D.includes(y),T+'/'+y)

default:throw Error('Missing '+id)
}}

