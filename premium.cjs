// Folder inventory from https://github.com/AkashSingh3031/Complete-LeetCode-Premium-Problems
const folders=[
 "0156-binary-tree-upside-down",
 "0157-read-n-characters-given-read4",
 "0158-read-n-characters-given-read4-ii-call-multiple-times",
 "0159-longest-substring-with-at-most-two-distinct-characters",
 "0161-one-edit-distance",
 "0163-missing-ranges",
 "0170-two-sum-iii-data-structure-design",
 "0186-reverse-words-in-a-string-ii",
 "0243-shortest-word-distance",
 "0244-shortest-word-distance-ii",
 "0245-shortest-word-distance-iii",
 "0246-strobogrammatic-number",
 "0247-strobogrammatic-number-ii",
 "0248-strobogrammatic-number-iii",
 "0249-group-shifted-strings",
 "0250-count-univalue-subtrees",
 "0251-flatten-2d-vector",
 "0252-meeting-rooms",
 "0253-meeting-rooms-ii",
 "0254-factor-combinations",
 "0255-verify-preorder-sequence-in-binary-search-tree",
 "0256-paint-house",
 "0259-3sum-smaller",
 "0261-graph-valid-tree",
 "0265-paint-house-ii",
 "0266-palindrome-permutation",
 "0267-palindrome-permutation-ii",
 "0269-alien-dictionary",
 "0270-closest-binary-search-tree-value",
 "0271-encode-and-decode-strings",
 "0272-closest-binary-search-tree-value-ii",
 "0276-paint-fence",
 "0277-find-the-celebrity",
 "0280-wiggle-sort",
 "0281-zigzag-iterator",
 "0285-inorder-successor-in-bst",
 "0286-walls-and-gates",
 "0288-unique-word-abbreviation",
 "0291-word-pattern-ii",
 "0293-flip-game",
 "0294-flip-game-ii",
 "0296-best-meeting-point",
 "0298-binary-tree-longest-consecutive-sequence",
 "0302-smallest-rectangle-enclosing-black-pixels",
 "0305-number-of-islands-ii",
 "0308-range-sum-query-2d-mutable",
 "0311-sparse-matrix-multiplication",
 "0314-binary-tree-vertical-order-traversal",
 "0317-shortest-distance-from-all-buildings",
 "0320-generalized-abbreviation",
 "0323-number-of-connected-components-in-an-undirected-graph",
 "0325-maximum-size-subarray-sum-equals-k",
 "0333-largest-bst-subtree",
 "0339-nested-list-weight-sum",
 "0340-longest-substring-with-at-most-k-distinct-characters",
 "0346-moving-average-from-data-stream",
 "0348-design-tic-tac-toe",
 "0351-android-unlock-patterns",
 "0353-design-snake-game",
 "0356-line-reflection",
 "0358-rearrange-string-k-distance-apart",
 "0359-logger-rate-limiter",
 "0360-sort-transformed-array",
 "0361-bomb-enemy",
 "0362-design-hit-counter",
 "0364-nested-list-weight-sum-ii",
 "0366-find-leaves-of-binary-tree",
 "0369-plus-one-linked-list",
 "0370-range-addition",
 "0379-design-phone-directory",
 "0408-valid-word-abbreviation",
 "0411-minimum-unique-word-abbreviation",
 "0418-sentence-screen-fitting",
 "0422-valid-word-square",
 "0425-word-squares",
 "0426-convert-binary-search-tree-to-sorted-doubly-linked-list",
 "0428-serialize-and-deserialize-n-ary-tree",
 "0431-encode-n-ary-tree-to-binary-tree",
 "0439-ternary-expression-parser",
 "0444-sequence-reconstruction",
 "0465-optimal-account-balancing",
 "0469-convex-polygon",
 "0471-encode-string-with-shortest-length",
 "0484-find-permutation",
 "0487-max-consecutive-ones-ii",
 "0489-robot-room-cleaner",
 "0490-the-maze",
 "0499-the-maze-iii",
 "0505-the-maze-ii",
 "0758-convert-binary-search-tree-to-sorted-doubly-linked-list",
 "0765-serialize-and-deserialize-n-ary-tree",
 "0771-encode-n-ary-tree-to-binary-tree",
 "0865-robot-room-cleaner"
]
const fs=require('fs'),assert=require('node:assert/strict')
const source=fs.readFileSync('catalog-source.tsv','utf8').trim().split(/\r?\n/).map(l=>l.split('\t'))
const ids=new Map()
for(const f of folders){const slug=f.slice(5);if(!ids.has(slug))ids.set(slug,+f.slice(0,4))}
assert.equal(ids.size,89)
let seed=782
const R=n=>((seed=Math.imul(seed,1664525)+1013904223>>>0)>>>8)%n
const arr=(n,f)=>Array.from({length:n},(_,i)=>f(i)),sum=a=>a.reduce((x,y)=>x+y,0),str=a=>a.join(''),max=a=>Math.max(...a),min=a=>Math.min(...a),sort=a=>a.slice().sort((x,y)=>x-y)
function make(id){
 const a=arr(6,()=>1+R(6)),[x,y,z,u,v,w]=a,s=str(a),word=str(a.map(i=>'ABC'[i%3])),bits=str(a.map(i=>i%2)),q=1+R(5)
 const P=(r,h,b,o)=>[r,h,String(b),String(o)],B=(r,h,b,o)=>P(r+' 1 = yes, 0 = no.',h,b,+!!o)
 const subs=t=>arr(t.length,i=>arr(t.length-i,j=>t.slice(i,i+j+1))).flat(),long=(t,f)=>max([0,...subs(t).filter(f).map(b=>b.length)])
 const uniq=t=>new Set(t).size,tree=x+' / '+y+' '+z,pts=[[x,y],[z,u],[v,w]],points=pts.map(str).join(' '),dist=(p,b)=>Math.abs(p[0]-b[0])+Math.abs(p[1]-b[1])
 const flip=n=>str([...String(n)].reverse().map(c=>({0:0,1:1,6:9,9:6,8:8})[c]??'X'))===String(n)
 const ed=arr(3,i=>a[i]%2),edges=['AB','AC','BC'].filter((_,i)=>ed[i]).join(' ')||'none'
 const sorted=sort([...new Set(a)]),target=q+2
 const grid=str(arr(9,()=>R(2))),board=grid.match(/.../g).join('/'),near=i=>[i-3,i+3,i%3?i-1:-1,i%3<2?i+1:-1].filter(j=>j>=0&&j<9)
 const seen=new Set(),flood=i=>{if(seen.has(i)||grid[i]!='1')return 0;seen.add(i);return 1+sum(near(i).map(flood))}
 const ab=word.slice(0,3),cd=word.slice(3),h=1+R(3)
 switch(id){
case 156:return P('Root / left right. Flip upside down. Give new root, left, right as three digits.','The old left child becomes root. Its sibling moves left.',tree,[y,z,x].join(''))
case 157:return P('File length / requested count. How many read4 calls fill the request or reach the known end?','Take the smaller count and round up in groups of four.',(x+2)+'/'+(z+1),Math.ceil(Math.min(x+2,z+1)/4))
case 158:return P('Two successive read sizes. Count unused buffered characters after both. Unlimited file, reads in fours.','Subtract total demand from the next multiple of four.',x+' '+y,(8-(x+y)%4)%4)
case 159:case 340:{let k=id===159?2:h;return P('Longest contiguous length using at most '+(id===159?'two letters.':'K letters. K / text.'),'Slide the start forward when too many letters appear.',id===159?word:k+'/'+word,long(word,b=>uniq(b)<=k))}
case 161:return B('Exactly one edit apart? Equal length words.','Exactly one position must differ.',ab+' '+cd,[...ab].filter((c,i)=>cd[i]!==c).length===1)
case 163:return P('Count missing ranges from 1 to 6 inclusive.','Count starts of absent runs.',str(sorted),arr(6,i=>i+1).filter(i=>!a.includes(i)&&(i===1||a.includes(i-1))).length)
case 170:return B('Added digits / target. Do two distinct positions sum to target?','Only search after each chosen digit.',s+'/'+target,a.some((n,i)=>a.slice(i+1).includes(target-n)))
case 186:return P('Reverse the order of three words. Omit spaces in the result.','Read whole pairs from right to left.',word.match(/../g).join(' '),word.slice(4)+word.slice(2,4)+word.slice(0,2))
case 243:case 244:case 245:{let t='A'+word+'CB',d=c=>min([...t].flatMap((b,i)=>[...t].map((l,j)=>b==='A'&&l===c&&i!==j?Math.abs(i-j):99)))
return P(id===243?'Minimum index gap from A to B.':id===244?'Add minimum A to B gap and minimum B to A gap.':'Smallest gap between distinct A positions.','Neighbors are one step apart.',t,id===245?d('A'):d('B')*(id===244?2:1))}
case 246:{let n=str(arr(2,()=>[1,6,8,9][R(4)]));return B('Same after a half turn?','Reverse order and swap 6 with 9.',n,flip(n))}
case 247:return P('Build a rotationally symmetric four digit number from the given first two digits.','Mirror the pair, exchanging 6 and 9.',[1,6,8,9][x%4]+''+[1,6,8,9][y%4],''+[1,6,8,9][x%4]+[1,6,8,9][y%4]+[1,9,8,6][y%4]+[1,9,8,6][x%4])
case 248:return P('Count half-turn symmetric numbers from 10 through this limit.','Check 11, 69, 88 and 96.',10+x*10+y,arr(x*10+y+1,i=>i+10).filter(flip).length)
case 249:return P('How many groups of pairs under uniform cyclic shifts of A B C?','Group by the cyclic step from first to second.',word.match(/../g).join(' '),uniq([0,2,4].map(i=>(3+a[i+1]-a[i])%3)))
case 250:if(q===1)return P('Root / children. Count subtrees with just one distinct value.','Each leaf counts separately.',x+' / '+x+' '+x,3);return P('Root / children. Count subtrees with just one distinct value.','Each leaf counts separately.',tree,2+ +(x===y&&y===z))
case 251:return P('Rows separated by /. After skipping two entries, give the next three digits.','Ignore row breaks.',s.slice(0,h)+'/'+s.slice(h),s.slice(2,5))
case 252:case 253:{let b=pts.map(([i,j])=>[i,i+j]),n=max(arr(12,k=>b.filter(([i,j])=>i<=k&&k<j).length)),t=b.map(l=>l.join('-')).join(' ')
return id===252?B('Can one person attend all meetings? Endpoints may touch.','Check for any overlapping times.',t,n===1):P('Minimum meeting rooms. Endpoints may touch.','Find peak simultaneous meetings.',t,n)}
case 254:{let n=x*y+2;return P('Count unordered factor pairs with both factors above one.','Try divisors up to the square root.',n,arr(n,i=>i+2).filter(i=>i*i<=n&&n%i===0).length)}
case 255:return B('Valid strict BST preorder of three nodes?','Reject repeats and any return to the left after entering the right.',s.slice(0,3),uniq([x,y,z])===3&&!(y>x&&z<x))
case 256:case 265:{let n=id===256?3:4,b=arr(n,()=>1+R(6)),c=a.slice(0,n);return P('Two houses / one cost per color. Minimum total using different colors.','For each first color, try every other second color.',str(c)+'/'+str(b),min(c.flatMap((l,i)=>b.map((r,j)=>i===j?99:l+r))))}
case 259:return P('Digits / limit. Count index triples with sum strictly below limit.','Use increasing indices to avoid repeats.',s+'/'+(target+5),sum(a.map((l,i)=>sum(a.slice(i+1).map((r,j)=>a.slice(i+j+2).filter(o=>l+r+o<target+5).length)))))
case 261:return B('Vertices A B C. Do the listed edges make a tree?','Three vertices need exactly two distinct edges.',edges,sum(ed)===2)
case 266:return B('Can these letters form a palindrome?','Even length needs every frequency even.',word,[...'ABC'].every(c=>word.split(c).length%2))
case 267:return P('How many distinct palindromes can these letters form?','Arrange half the copies and mirror them.',ab+ab,uniq(ab)===1?1:uniq(ab)===2?3:6)

case 269:return P('Sorted alien words. Which letter must come first among the two differing letters?','Use the first differing position.',ab+' '+ab.slice(0,2)+'ABC'[z%3==2?0:z%3+1],ab[2])
case 270:case 272:{let t=sort([...new Set([...a,1,6])]);return P('BST keys / target. Give '+(id===270?'closest key.':'two closest keys, nearest first.')+' Prefer smaller keys on ties.','Rank keys by absolute distance.',str(t)+'/'+q,str(t.sort((l,r)=>Math.abs(l-q)-Math.abs(r-q)).slice(0,id===270?1:2)))}
case 271:return P('Prefix each word with its length. Join without spaces.','Count letters separately for each word.',word.slice(0,h)+' '+word.slice(h),h+word.slice(0,h)+(6-h)+word.slice(h))
case 276:return P('Number of ways to paint these posts with two colors. No three consecutive posts alike.','After counts 2 and 4, double the sum of the previous two.',x,[2,4,6,10,16,26][x-1])
case 277:return P('A knows B, B knows C, A knows C. Bits give yes (1) or no (0). Others false. Who is known by everyone else and knows nobody? Use X for none.','Only C can qualify.',bits.slice(0,3),ed[1]&&ed[2]?'C':'X')
case 280:return P('Sort the digits then swap positions 2 and 3, then 4 and 5 for a wave.','Use one-based positions.',s,str([0,2,1,4,3,5].map(i=>sort(a)[i])))
case 281:return P('Alternate digits from both rows, starting with the first.','Take one digit from each row in turn.',s.slice(0,3)+'/'+s.slice(3),str([x,u,y,v,z,w]))
case 285:return P('BST keys / query. Next strictly larger key or 0 if absent.','Scan the sorted keys.',str(sorted)+'/'+q,sorted.find(i=>i>q)||0)
case 286:return P('Grid coordinates as row-column pairs. First is a room, others are gates. Nearest distance without walls?','Add row and column differences.',points,Math.min(dist(pts[0],pts[1]),dist(pts[0],pts[2])))
case 288:return B('Does the first word have a unique abbreviation among both words? Identical words count once.','Check first and last letters.',ab+' '+cd,ab===cd||x%3!==u%3||z%3!==w%3)
case 291:return B('Can pattern XYX generate the string using two distinct nonempty pieces?','Try a repeated prefix of length one or two.',word,[1,2].some(i=>word.endsWith(word.slice(0,i))&&word.slice(i,-i)!==word.slice(0,i)))
case 293:return P('Count moves replacing adjacent 11 with 00.','Overlapping pairs are separate moves.',bits,subs(bits).filter(t=>t==='11').length)
case 294:{function win(t){return [...t].some((c,i)=>t.slice(i,i+2)==='11'&&!win(t.slice(0,i)+'00'+t.slice(i+2)))}return B('Players alternate turning 11 into 00. Can first player force a win? No move loses.','Look for a move leaving no winning reply.',bits,win(bits))}
case 296:return P('Three row-column pairs. Minimum total walking distance to one meeting point.','Use the median row and median column.',points,sum(pts.map(p=>dist(p,[sort([x,z,v])[1],sort([y,u,w])[1]]))))
case 298:return P('Root / children. Longest downward path increasing by one, in nodes.','Check both child values against root plus one.',tree,1+ +[y,z].includes(x+1))
case 302:return P('Three black pixels as row-column pairs. Area of smallest enclosing pixel rectangle.','Include both boundary rows and columns.',points,(max([x,z,v])-min([x,z,v])+1)*(max([y,u,w])-min([y,u,w])+1))
case 305:return P('After adding the marked land cells (1), how many islands?','Flood each unseen group horizontally and vertically.',board,arr(9,i=>flood(i)).filter(Boolean).length)
case 308:return P('Two rows / replacement for top left. Sum the first two columns after replacement.','Skip the third column.',s.slice(0,3)+'/'+s.slice(3)+'/'+q,q+y+u+v)
case 311:return P('Row times column. Give the dot product.','Multiply aligned digits and sum.',bits.slice(0,3)+' '+s.slice(3),ed[0]*u+ed[1]*v+ed[2]*w)
case 314:return P('Root / left right. Read columns from left to right.','Root is in the center.',tree,str([y,x,z]))
case 317:return P('First row-column pair is empty land. Total walking distance to both other buildings on an open grid?','Sum horizontal and vertical steps.',points,dist(pts[0],pts[1])+dist(pts[0],pts[2]))
case 320:return P('Count abbreviations of this word including unchanged and fully shortened.','Each letter can stay or join a counted run.',word.slice(0,x),2**x)
case 323:return P('Count connected groups among A B C, including isolated vertices.','Each edge joining two separate groups reduces the count by one.',edges,Math.max(1,3-sum(ed)))
case 325:return P('Digits / target. Longest contiguous length summing to target, or 0.','Grow each window until its sum reaches the target.',s+'/'+target,long(a,b=>sum(b)===target))
case 333:return P('Root / children. Size of largest complete rooted subtree that is a strict BST.','If the whole tree fails, try a leaf.',tree,y<x&&x<z?3:1)
case 339:case 364:return P('Weighted sum. '+(id===339?'Weights 1,2,3 from outside in.':'Weights 3,2,1 from outside in.'),'Multiply each value by its depth weight.', '['+x+',['+y+',['+z+']]]',id===339?x+2*y+3*z:3*x+2*y+z)
case 346:return P('Moving average of last three digits, rounded down.','Ignore older readings.',s,Math.floor((u+v+w)/3))
case 348:return B('Does X have a completed row, column or diagonal? Dots are empty.','Check eight lines.',board.replaceAll('1','X').replaceAll('0','.'),['012','345','678','036','147','258','048','246'].some(t=>[...t].every(i=>grid[i]==='1')))
case 351:{let l=1+R(9),r=1+R(9);return B('On a 3 by 3 keypad numbered 1 to 9 in row order, is this first move valid?','Reject a repeat or a jump over an unused midpoint.',l+' to '+r,l!==r&&!['13','17','19','28','37','39','46','79'].includes(str(sort([l,r]))))}
case 353:return P('Snake starts at column 3 on a five-cell line. Count safe moves before it exits. 1 right, 0 left.','Track the current column after every move.',bits,(()=>{let p=3;for(let i=0;i<6;i++){p+=+bits[i]?1:-1;if(p<1||p>5)return i}return 6})())
case 356:return B('Three x coordinates on one horizontal line. Is the multiset mirror symmetric?','The middle must be the midpoint of the extremes.',s.slice(0,3),sum([x,y,z])===3*sort([x,y,z])[1])
case 358:return B('Can the letters be rearranged with no equal neighbors?','The largest group needs enough separating letters.',word,[...'ABC'].every(c=>word.split(c).length<=4))
case 359:{let last=-10;return P('Same message at these times. Count prints if at least 3 seconds must pass since last print.','Only successful prints reset the timer.',str(sort(a)),sort(a).filter(i=>{if(i-last<3)return false;last=i;return true}).length)}
case 360:return P('Transform every digit d into |d - 3| and sort the results.','Measure each distance from 3.',s,str(sort(a.map(i=>Math.abs(i-3)))))
case 361:return P('Bomb at center. Enemies are 1. Count hits along rows and columns, no walls. Ignore center.','Skip corners.',board,sum([1,3,5,7].map(i=>+grid[i])))
case 362:return P('Hit times. Count hits in the last three seconds at time 6, excluding time 3.','Keep times 4 through 6.',str(sort(a)),a.filter(i=>i>3).length)
case 366:return P('Root / children. Remove leaves left to right in rounds. Give removal order.','The root survives the first round.',tree,str([y,z,x]))
case 369:{let d=s.slice(0,3)+R(10);return P('Linked digits. Give the number after adding one.','Carry from the last digit.',d,+d+1)}
case 370:return P('Six zeros. Add one to each of two inclusive ranges, using positions 1 to 6. Give all digits.','Overlap receives two.',[sort([x,y]),sort([z,u])].map(t=>t.join('-')).join(' '),str(arr(6,i=>[[x,y],[z,u]].filter(t=>min(t)<=i+1&&max(t)>=i+1).length)))
case 379:return P('Directory numbers 1 through 7. Given assigned numbers, find the smallest free one.','Start at one and skip occupied numbers.',str(sorted),arr(7,i=>i+1).find(i=>!a.includes(i)))

case 408:return B('Valid abbreviation? A digit skips that many letters.','Check length and both ends.',word+' '+ab[0]+q+cd[2],q===4)
case 411:return P('Two distinct words. Which earliest position can be kept to distinguish the first? Start at 1.','Abbreviate all other letters.',ab+' '+(ab===cd?'XYZ':cd),ab===cd?1:[...ab].findIndex((c,i)=>cd[i]!==c)+1)
case 418:return P('Screen columns / one-word sentence. How many copies fit on one row with one space between copies?','No trailing space needed.',(x+5)+'/'+word.slice(0,h),Math.floor((x+6)/(h+1)))
case 422:return B('Is this square equal to its transpose?','Compare the off-diagonal characters.',word.slice(0,2)+'/'+word.slice(2,4),word[1]===word[2])
case 425:return P('First row / candidate rows. How many listed choices complete a symmetric two-row word square? Count duplicates.','Second row must start with the second letter of row one.',word.slice(0,2)+'/'+word.slice(2,4)+' '+word.slice(4),+(word[2]===word[1])+ +(word[4]===word[1]))
case 426:return P('BST keys / start. After converting to a sorted circular list, which key follows start?','Wrap from largest to smallest.',str(sorted)+'/'+x,sorted[(sorted.indexOf(x)+1)%sorted.length])
case 428:return P('Root / leaf children. Serialize as preorder pairs of value then child count.','Leaves have zero children.',x+'/'+s.slice(1,1+h),''+x+h+a.slice(1,1+h).map(i=>i+'0').join(''))
case 431:return P('Root / children. In left-child right-sibling encoding, follow left then right. Which value?','Find the second child.',x+'/'+s.slice(1,4),z)
case 439:return P('Evaluate the conditional expression. T chooses first, F second.','Use the letter before the question mark.',(x%2?'T':'F')+'?'+y+':'+z,x%2?y:z)
case 444:return B('Can ABC be uniquely reconstructed from these ordered pairs?','Both adjacent relations must be known.',edges,ed[0]&&ed[2])
case 465:return P('A paid B, B paid C, C paid A. Given amounts in order, minimum transfers to settle?','Count nonzero balances. Two need one payment, three need two.',s.slice(0,3),Math.max(0,[x-z,y-x,z-y].filter(Boolean).length-1))
case 469:return B('Polygon (0,0) (4,0) (x,y) (0,4). Strictly convex? Board gives x,y.','The third vertex must lie beyond the diagonal joining its neighbors.',x+','+y,x+y>4)
case 471:return P('Copies / word. Shorter length of plain repetition and count[word] encoding?','Count one digit and both brackets.',x+'/'+ab,Math.min(3*x,6))
case 484:{let t=bits.slice(0,4).replaceAll('1','I').replaceAll('0','D'),b=[],r=[];for(let i=0;i<=4;i++){b.push(i+1);if(t[i]!=='D'){r.push(...b.reverse());b=[]}}return P('Smallest permutation of 12345 matching increases I and decreases D.','Reverse each descending run.',t,str(r))}
case 487:return P('Longest run of ones after flipping at most one zero.','Keep at most one zero inside your window.',bits,long(bits,b=>b.split('0').length<=2))
case 489:return P('Robot starts at top left. How many open cells (1) can it clean using four directions?','Follow reachable cells without counting repeats.',board.replace(/^./,'1'),(()=>{if(grid[0]==='1')return flood(0);return 1+flood(1)+flood(3)})())
case 490:case 499:case 505:{
 const t='1'+grid.slice(1,8)+'1',d=arr(9,()=>99);d[0]=0
 for(let j=0;j<9;j++)for(let i=0;i<9;i++)for(let step of [-3,3,-1,1]){
 let k=i;while(near(k).includes(k+step)&&t[k+step]==='1'){k+=step;if(id===499&&k===4)break}
 d[k]=Math.min(d[k],d[i]+Math.abs(k-i)/Math.abs(step))}
 const b=t.match(/.../g).join('/'),hint='Turn only when blocked. Try every direction at each stop.'
 if(id===490)return B('Roll from top left through ones until blocked. Can you stop at bottom right?',hint,b,d[8]<99)
 const n=d[id===499?4:8]
 return P('Roll from top left through ones until blocked. Fewest cells traveled to '+(id===499?'fall into the center hole (0 means sealed)':'stop at bottom right')+'? Use 0 if impossible.',hint,b,n===99?0:n)}
default:throw Error(id)
}}
const catalog=[],rows=[]
for(const id of ids.values()){
 const [no,flag,title]=source[id-1];assert.equal(flag,'1');assert.equal(+no,id)
 catalog.push(no+'\t'+title)
 const m=new Map();let rule,tip
 for(let i=0;i<500&&(m.size<48||new Set(m.values()).size<2);i++){
 const [r,h,b,o]=make(id);assert(!rule||rule===r,id);rule=r;tip=h
 assert(!m.has(b)||m.get(b)===o,id+' '+b);assert(/^[A-Z0-9]{1,12}$/.test(o),id);m.set(b,o)}
 assert(m.size>=5&&new Set(m.values()).size>=2,id+' '+m.size)
 rows.push([rule,tip,...[...m].flat()].join('\t'))
}
fs.writeFileSync('assets/premium.tsv',catalog.join('\n')+'\n')
fs.writeFileSync('assets/premium-boards.tsv',rows.join('\n')+'\n')
console.log('Premium levels',rows.length,'boards',rows.reduce((n,r)=>n+r.split('\t').length/2-1,0))


const included=new Set(ids.values())
const coverage=fs.readFileSync('coverage.tsv','utf8').split(/\r?\n/).map(line=>{
 const cols=line.split('\t')
 if(cols[1]==='1')cols[3]=included.has(+cols[0])?'premium route':'outside repository'
 return cols.join('\t')
})
fs.writeFileSync('coverage.tsv',coverage.join('\n'))
