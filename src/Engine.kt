package algo
import kotlin.random.Random


val difficulty="EMMHMMMEMH"
val games=listOf(
 "Pair Detective|Missing Partner|Twin Explorers|Target Scanner|Duplicate Trap",
 "Carry Train|Lost Carriage|Place Builder",
 "Moving Fence|Record Run|Repeat Radar",
 "Merge Stream|Balanced Cut|Rank Finder",
 "Mirror Hunt|Ripple Rings|Inner Echo",
 "Switchback|Rail Reader|Cycle Jump",
 "Digit Extractor|Reverse Forge|Overflow Gate",
 "Token Trail|Number Tank|Limit Watch",
 "Mirror Pairs|Half Turn|Broken Symmetry",
 "Star Weaver|Reachable Shores|Pattern Trace").map{it.split('|')} + List(titles.size-10){listOf("Result Builder","Match Lab","Fault Finder")}
data class Move(val board:String,val task:String,val answers:List<String>,val clue:String,val keys:String,val choices:List<String>){
 fun accepts(s:String)=s in answers
}
data class Round(val logic:String,val steps:List<Move>)
typealias Scores=Map<String,Int>
fun current(scores:Scores,games:List<List<String>> = algo.games)=(games.indices).firstOrNull{n->games[n].indices.none{(scores["$n.$it"]?:0)>0}}?:games.size
fun award(scores:Scores,n:Int,t:Int,stars:Int,practice:Boolean,games:List<List<String>> = algo.games,openPractice:Boolean=false):Scores{
 require(n in games.indices && t in games[n].indices && (openPractice||n<=current(scores,games)))
 if(practice)return scores
 require(stars in 1..3)
 val key="$n.$t"
 return scores+(key to maxOf(scores[key]?:0,stars))
}
fun String.tiles()=toList().joinToString("  ")
fun List<*>.line()=joinToString("   ")
fun String.ranges()=indices.flatMap{i->(i+1..length).map{substring(i,it)}}
fun String.mirror()=this==reversed()
fun round(n:Int,t:Int,seed:Int,hard:Boolean):Round{
 if(n>=10)return lessons[n-10].make(t,seed,hard)
 val r=Random(seed)
 val steps=mutableListOf<Move>()
 fun ask(b:String,q:String,a:Any,h:String,k:String="0123456789",vararg options:String){
  steps+=Move(b,q,if(a is List<*>)a.map{it.toString()} else listOf(a.toString()),h,k,options.toList())
 }
 val size=if(hard) 7 else 5
 fun word(len:Int=size)=String(CharArray(len){"ABCD".random(r)})
 val signed="-0123456789"
 val logic=when(n){
 0->{
  val nums=(-5..14).shuffled(r).take(size)
  val target=nums.takeLast(2).sum()
  val sorted=nums.sorted()
  val head="Target  $target"
  when(t){
   0->{
    val a=nums.shuffled(r)
    val pairs=a.indices.flatMap{i->(i+1..a.lastIndex).filter{a[i]+a[it]==target}.map{j->i+1 to j+1}}
    ask("$head\n"+a.mapIndexed{i,v->"[${i+1}]  $v"}.chunked(3).joinToString("\n"){it.line()},"Enter two position numbers together, in either order. Pick different tiles whose values add to $target.",pairs.flatMap{(i,j)->listOf("$i$j","$j$i")},"Fix one tile. Subtract its value from the target and look for the difference among other tiles.",(1..size).joinToString(""))
    val (i,j)=pairs.first()
    ask(a.line()+"\n$head","Now test pairs in order (12, 13, … then 23, 24, …). How many checks up to and including the first match?",(1 until i).sumOf{size-it}+j-i,"The first tile has ${size-1} partners. Each new tile has one fewer. Stop at the first match.")
    "Exhaustive search • Fix one position and test only later partners. This covers every pair once. Up to n(n−1)/2 checks, constant extra space."
   }
   1->{
    for((i,v) in nums.withIndex()){
     val seen=nums.take(i)
     val b="$head   •   Incoming  $v\nStored   ${seen.line().ifEmpty{"empty"}}"
     ask(b,"What value would complete this pair?",target-v,"Subtract the incoming number from the target.",signed)
     val hit=target-v in seen
     ask(b,"Use a stored partner or keep this tile for later?",if(hit)"Pair" else "Store","Check earlier tiles only. A tile cannot pair with itself.","","Pair","Store")
     if(hit)break
    }
    "Hash lookup • Store earlier positions by value. Each new tile needs one complement lookup. Average linear time and linear memory."
   }
   2->{
    var l=0;var u=size-1
    while(l<u){
     val sum=sorted[l]+sorted[u]
     ask("$head\n"+sorted.subList(l,u+1).line(),"Compare the two ends. Which move keeps a possible solution?",if(sum==target)"Pair" else if(sum<target)"Drop left" else "Drop right","If even the largest partner is too small, discard the smallest tile. Reverse that rule for a high sum.","","Drop left","Pair","Drop right")
     if(sum==target)break
     if(sum<target)l++ else u--
    }
    "Two pointers • A discarded end cannot work with any remaining partner. Sorting costs O(n log n), then one linear scan. Keep original positions if returning indices."
   }
   3->{
    val a=sorted-nums.last()
    val goal=target-nums.last()
    ask("$head   •   Fixed  ${nums.last()}","Find the missing partner value.",goal,"Subtract the fixed tile.",signed)
    var lo=0;var hi=a.lastIndex
    while(lo<=hi){
     val m=(lo+hi)/2
     ask("Find  $goal\n"+a.subList(lo,hi+1).line(),"Enter the middle value to probe. Use the left middle for even lengths.",a[m],"Count from each end toward the center.",signed)
     if(a[m]==goal)break
     if(a[m]<goal)lo=m+1 else hi=m-1
    }
    "Binary search • Remove the fixed tile and probe the middle of sorted candidates. Each comparison eliminates half. Logarithmic time per search after sorting."
   }
   else->{
    val x=r.nextInt(-5,6)
    for(c in listOf(1,2,3).shuffled(r)){
     val a=(List(c){x}+List(4){x+r.nextInt(1,5)}).shuffled(r)
     ask("Target  ${2*x}\n"+a.line(),"How many different pairs of positions hit the target? Count each pair once.",c*(c-1)/2,"Count copies of $x. Each can partner with every other copy. Divide by two for reversed pairs.")
    }
    "Frequency counting • One copy cannot pair with itself. For k equal tiles there are k(k−1)/2 distinct pairs. One linear pass counts them."
   }
  }
 }
 1->{
  val a=r.nextInt(150,999);val b=r.nextInt(50,if(hard)999 else 100)
  fun chain(x:Int)=x.toString().reversed()
  val board="Units first\n${chain(a).tiles()}\n${chain(b).tiles()}"
  when(t){
   0->{
    var carry=0
    for(i in chain(a+b).indices){
     val x=chain(a).getOrNull(i)?.digitToInt()?:0;val y=chain(b).getOrNull(i)?.digitToInt()?:0
     val v=x+y+carry
     ask("$board\nColumn ${i+1}    •    Carry in  $carry","Enter the result digit then the outgoing carry. For 14, enter 41.","${v%10}${v/10}","Add $x and $y and the incoming carry. Keep the units and pass the tens.")
     carry=v/10
    }
    "Carry propagation • Read one node from each chain. Missing nodes contribute zero. Carry one extra digit forward, even beyond the last node. Linear time, constant working memory."
   }
   1->{
    val i=r.nextInt(3)
    ask("${chain(a).replaceRange(i,i+1,"?").tiles()}\n+  ${chain(b).tiles()}\n=  ${chain(a+b).tiles()}","All chains start with units. Repair the missing digit in the first chain.",chain(a)[i],"Read the chains backwards as numbers. Subtract the second number from the result.")
    ask(board,"How many nodes are needed for the sum?",chain(a+b).length,"A final carry adds one extra node.")
    "Inverse addition • Subtracting the known chain uniquely reconstructs the missing one. Borrowing reverses carrying. Linear time."
   }
   else->{
    for(x in listOf(a,b))ask(chain(x).tiles(),"Convert this units-first chain to an ordinary number.",x,"The left node counts ones, the next tens, then hundreds.")
    ask(board,"Build the sum chain with units first. Keep any leading zero nodes.",chain(a+b),"Add the ordinary numbers and emit the units first.")
    "Place value • Node i represents a digit times 10 raised to i, starting at zero. Linear digit visits. Long chains can exceed fixed integer storage."
   }
  }
 }
 2,4->{
  val pal=n==4
  val s=if(pal)word(2)+"ABA"+word(if(hard)4 else 2) else word(size+2)
  val b=s.tiles()
  val valid=s.ranges().filter{if(pal)it.mirror() else it.toSet().size==it.length}
  val best=valid.maxOf{it.length}
  fun longest(){ask(b,if(pal)"Build a longest continuous block that reads the same backwards." else "Build a longest continuous block with no repeated letter.",valid.filter{it.length==best}.distinct(),"Keep the original order with no gaps. Compare lengths before choosing.","ABCD")}
  when{
   pal && t==1->{
    for(i in 1..3){
     var d=0
     while(i-d>=0 && i+d<s.length && s[i-d]==s[i+d])d++
     ask(b,"Center on position ${i+1} (count from 1). Enter the full mirror block reached by growing equally on both sides.",s.substring(i-d+1,i+d),"Expand one pair at a time until letters differ or you hit an edge.","ABCD")
    }
    "Center expansion • A mismatch stops all larger mirrors at this center. Test both letters and gaps for a complete search. Quadratic time, constant extra space."
   }
   pal && t==2->{
    for(i in 0..3){
     val part=s.substring(i,i+4)
     ask(part.tiles(),"Prepend the fewest letters to make a mirror. Enter the whole result.",(0..4).map{part.takeLast(it).reversed()+part}.first{it.mirror()},"Keep the longest mirrored prefix intact. Reverse the leftover tail and put it in front.","ABCD")
    }
    "Mirror construction • The unpaired tail must appear reversed on the left. Checking every prefix directly takes quadratic time and the result needs linear space."
   }
   pal->{longest();"Substring search • Test matching ends and move inward. Checking all intervals directly takes cubic time, with constant workspace using indices."}
   t==0->{
    var start=0
    for(i in 1..s.lastIndex){
     start=maxOf(start,s.take(i).lastIndexOf(s[i])+1)
     ask(s.take(i+1).tiles(),"Enter the longest repeat-free tail ending at the newest letter.",s.substring(start,i+1),"Trim from the left through the earlier copy of the new letter, if it is still inside.","ABCD")
    }
    "Sliding window • Move the left boundary only forward. Both ends cross each letter at most once. Linear time with memory for letters in the window."
   }
   t==1->{longest();"Range search • Try each start until the first repeat. Longer ranges from that start cannot work. Quadratic time and one set of letters."}
   else->{
    for(i in 1..s.lastIndex)ask(s.take(i+1).tiles(),"Where did the newest letter last appear BEFORE this turn? Count from 1. Enter 0 if new.",s.take(i).lastIndexOf(s[i])+1,"Find the nearest earlier copy, scanning backwards.")
    ask(b,"Use those repeat positions. What is the longest repeat-free length?",best,"After a repeat, move past the previous copy without moving backwards.")
    "Last-seen table • Remember each letter’s latest index to jump past duplicates. Linear time and one entry per distinct letter."
   }
  }
 }
 3->{
  val all=(1..30).shuffled(r).take(size+2).sorted()
  val a=all.shuffled(r).take(3).sorted();val b=all-a.toSet()
  val mid=all.size/2
  val board="A   ${a.line()}\nB   ${b.line()}"
  when(t){
   0->{
    var x=a;var y=b
    for(v in all.take(mid+1)){
     ask("A   ${x.line()}\nB   ${y.line()}","Take the smaller front value to build the merged list. Enter that number.",v,"Only the front of each sorted line can be smallest.")
     x=x-v;y=y-v
    }
   }
   1->{
    val cut=all.take(mid+1)
    ask(board,"Split off the smallest ${mid+1} numbers across both lists. How many come from A?",cut.count{it in a},"Choose prefixes so neither selected end exceeds either unselected start.")
    ask(board,"How many come from B?",cut.count{it in b},"The two counts must add to ${mid+1}.")
   }
   else->for(v in a)ask(board,"Enter the position of $v after merging. Count from 1.",all.indexOf(v)+1,"Count smaller numbers in both lines and add one.")
  }
  ask(board,"Enter the median, the middle value of the combined list.",all[mid],"Leave exactly $mid smaller and $mid larger numbers.")
  listOf("Partial merge • Stop halfway. Linear time and constant working space with two cursors.","Partition • The largest selected value is the middle. Binary search the shorter list’s cut for logarithmic time and constant space.","Rank • Count smaller values to locate a distinct number. Searching sorted lines for each candidate trades repeated searches for constant working space.")[t]
 }
 5->{
  val rows=if(hard)4 else 3
  val s=word(size+3);val period=2*rows-2
  fun rail(i:Int)=1+minOf(i%period,period-i%period)
  val board="$rows rows\n"+s.tiles()
  when(t){
   0->ask(board,"Start at row 1, travel down then up, bouncing at each edge. Enter one row number per letter.",s.indices.joinToString(""){rail(it).toString()},"Do not repeat an edge when turning.")
   1->for(j in 1..rows)ask(board,"Travel down then up from row 1. Collect just the letters on row $j in visit order.",s.filterIndexed{i,_->rail(i)==j},"Write row numbers under the letters, changing direction at top and bottom.","ABCD")
   else->for(j in 1..rows)ask(board,"The path bounces from 1 to $rows and back. Enter the first two visit positions for row $j together, counting from 1.",(0..20).filter{rail(it)==j}.take(2).joinToString(""),"The cycle takes $period steps. Extend beyond the word if needed.")
  }
  ask(board,"Build the converted word by reading row 1 left to right, then row 2 and so on.",s.indices.sortedBy{rail(it)}.map{s[it]}.joinToString(""),"Group letters by row, keeping their original order inside each row.","ABCD")
  listOf("Direction tracking • Flip direction only at edges. One pass and one cursor plus row buffers.","Row buckets • Letters retain arrival order within each row. Appending to row buffers uses linear time and space.","Cycle indexing • Each full descent and ascent repeats after twice the row count minus two. Jump between visits for linear time and constant workspace plus output.")[t]
 }
 6->{
  val x=r.nextInt(102,987)*10+r.nextInt(0,5)
  val s=x.toString()
  when(t){
   0->for(i in s.indices)ask(s.dropLast(i),"Peel off the last digit. Enter what remains, then a dot and the removed digit (e.g. 23.4 for 234).",s.dropLast(i+1).ifEmpty{"0"}+"."+s.reversed()[i],"Division by ten gives the remaining whole part. The remainder is the last digit.","0123456789.")
   1->for(i in s.indices)ask("Source   −$x\nDigits taken   ${i+1}","Move digits from the right into a new number. Enter the signed result so far, without leading zeros.",-s.reversed().take(i+1).toInt(),"Multiply the magnitude built so far by ten and add the next digit. Keep the sign.",signed)
   else->for(v in listOf(1463847412,1563847412,r.nextInt(1000000000,1999999999)).shuffled(r)){
    val y=v.toString().reversed().toLong()
    ask("$v\nMaximum   2147483647","Reverse the digits. Enter the result or 0 if it exceeds the maximum.",if(y>Int.MAX_VALUE)0L else y,"Compare reversed digits to the limit from left to right.")
   }
  }
  listOf("Digit extraction • Integer division removes the units digit. One step per digit and constant memory.","Accumulator • Shift the result by one decimal place before adding a digit. Linear in digit count with constant memory.","Overflow guard • Compare against the limit divided by ten before appending. If equal, compare the final digit too. Constant memory.")[t]
 }
 7->{
  val digits=r.nextInt(120,999).toString()
  when(t){
   0->for(s in listOf("  -0${digits}x8"," +${digits}.5"," +-${digits}","${digits} 42").shuffled(r)){
    val raw=s.trimStart()
    val token=if(raw.first() in "+-")raw.drop(1) else raw
    ask("‹"+s.replace(' ','·')+"›","Each · is a space. Skip initial spaces and one optional sign. Enter the exact digit run, or X for none.",token.takeWhile{it.isDigit()}.ifEmpty{"X"},"Stop at the first non-digit after the optional sign. Keep leading zeros.","0123456789X")
   }
   1->for(i in digits.indices)ask("  −0${digits}end\nAfter ${i+2} digits","Include the initial zero in your count. Enter the signed value collected so far.",-digits.take(i+1).toInt(),"Read left to right, multiplying the magnitude by ten before each new digit.",signed)
   else->for(v in listOf(2147483647L+r.nextInt(-9,10),-2147483648L-r.nextInt(-9,10),-digits.toLong()))
    ask("‹${v}abc›\n−2147483648 to 2147483647","Read the integer prefix and clamp it to this range.",v.coerceIn(-2147483648L,2147483647L),"Keep an in-range value. Replace an out-of-range value by its nearest endpoint.",signed)
  }
  listOf("Scanner • Only initial spaces and one sign are optional. Stop at the first invalid character. Linear scan, constant state.","Decimal parsing • Shift by ten for each accepted digit and apply the sign. Linear time with a bounded accumulator.","Saturation • Stop growing at the appropriate signed limit. The negative range extends one unit further. Linear time, constant space.")[t]
 }
 8->{
  val a=r.nextInt(100,999).toString()
  val s=a+a.reversed()
  when(t){
   0->for(i in 0..2)ask(s.substring(i,6-i).tiles(),"Peel the two outer digits. Enter the remaining string or X if empty. Preserve zeros.",s.substring(i+1,5-i).ifEmpty{"X"},"Matching ends leave a smaller mirror to check.","0123456789X")
   1->for(i in 1..3)ask(s.tiles(),"Reverse only the last $i digits. Enter this new half as a number.",s.takeLast(i).reversed().toInt(),"Extract from the right and append to a new number.")
   else->for(i in 0..2){
    val j=r.nextInt(3,6)
    val b=s.replaceRange(j,j+1,((s[j].digitToInt()+r.nextInt(1,10))%10).toString())
    ask(b.tiles(),"The left half is correct. Enter the faulty position (from 1), then its replacement digit.","${j+1}${s[j]}","Compare positions 1 and 6, 2 and 5, then 3 and 4.")
   }
  }
  val z=if(r.nextBoolean())s else s.replaceRange(4,5,((s[4].digitToInt()+1)%10).toString())
  ask(z.tiles(),"Enter the first left position that fails the mirror test, counting from 1. Enter 0 for a perfect mirror.",if(z==s)0 else 2,"Compare each digit with its opposite.")
  listOf("Outer pairs • Every opposite pair must agree. Move both ends inward in linear time with two indices.","Half reversal • Stop when the reversed half reaches the remaining half. Ignore the middle digit for odd lengths. Constant space.","Symmetry • Each position fixes its opposite. One scan detects every mismatched pair with constant working memory.")[t]
 }
 else->{
  val a="AB".random(r);val b=if(a=='A')'B' else 'A'
  val count=r.nextInt(1,size)
  val s=a.toString().repeat(count)+b+a
  when(t){
   0->for(p in listOf("$a*$b.","$a*$a$b$a",".*$a")){
    val suffix=p.drop(2)
    ask("$s\n$p","A dot matches one letter. A star repeats the preceding symbol zero or more times. How many letters must the starred part consume for a full match?",s.length-suffix.length,"Reserve one letter for each symbol after the star. Check the remaining prefix.")
   }
   1->for(p in listOf("$a*","$a*$b","$a*$b.*")){
    val re=Regex(p)
    ask("$s\n$p","Enter all matching prefix lengths in ascending order together. Include 0 for empty. Dot means any letter, star means zero or more of the previous symbol.",(0..s.length).filter{re.matches(s.take(it))}.joinToString(""),"Try stopping after every letter. The entire pattern must fit the chosen prefix.")
   }
   else->for(p in listOf(".*$b$a","$a*.$a",".*$a*")){
    val parts=Regex("[AB.][*]?").findAll(p).map{it.value}.toList()
    val ways=mutableListOf<String>()
    fun walk(i:Int,j:Int,path:String){
     if(i==parts.size){if(j==s.length)ways+=path;return}
     for(k in 0..s.length-j)if(Regex(parts[i]).matches(s.substring(j,j+k)))walk(i+1,j+k,path+k)
    }
    walk(0,0,"")
    ask("$s\n"+parts.line(),"Enter one digit per group showing how many letters it consumes. Cover the whole word. Dot takes any letter. Star allows zero or more repetitions.",ways,"Plain groups consume exactly one. Leave enough letters for the last group.")
   }
  }
  listOf("Suffix budgeting • Each plain symbol needs one letter. With a single star the remaining length is fixed. Linear time and constant workspace.","Reachability • Track all prefixes each pattern part can reach. A star may stay or advance. Dynamic programming costs text length times pattern length, with one row of memory.","Backtracking • Assign a span to each group. Retry a shorter span if the suffix fails. Branching can be exponential. Remembering repeated states saves work.")[t]
 }
 }
 return Round(logic,steps)
}
