package algo
fun answerLabel(move:Move,value:String,pair:Boolean,cards:Int):String{
 if(pair){
  val board=pairBoard(move)
  return value.map{board.values[it.digitToInt()-1]}.joinToString(" + "){if(it<0)"($it)" else it.toString()}+" = "+board.total(value)
 }
 return when(cards){
  1->value.mapIndexed{i,x->"${i+1} → $x"}.joinToString("   ")
  2->"Flagged cards "+value.toList().joinToString(", ")
  else->value
 }
}
val topics=listOf("Arrays","Strings","Trees","Graphs","Search & Sort","Logic & Math","Stacks & Queues","Matrices")
fun topic(title:String):Int{
 val s=title.lowercase()
 fun has(vararg words:String)=words.any{s.contains(it)}
 return when{
  has("tree","bst","ancestor","trie","n-ary")->2
  has("matrix","grid","board","sudoku","pixel","chess","rectangle","2d")->7
  has("graph","island","path","course","cities","network","route","bridge","flight","maze","road","connected","jump game")->3
  has("stack","queue","cache","parentheses","iterator")->6
  has("search","sort","find ","median","binary search","merge","kth","rank")->4
  has("letter","palindrome","string","word","prefix","suffix","vowel","character","sentence","expression","text","anagram","pattern","zigzag","alphabet")->1
  has("sum","array","sequence","pair","interval","list","window","element","water","profit","stock","triplet","duplicate","range","permutation","consecutive","subsets")->0
  else->5
 }
}
data class PairBoard(val goal:Int,val values:List<Int>){
 fun total(selection:String)=selection.sumOf{values[it.digitToInt()-1]}
 fun match(selection:String):Int?{
  if(selection.isEmpty())return null
  val first=selection.first().digitToInt()-1
  return values.indices.firstOrNull{it!=first&&values[it]+values[first]==goal}
 }
 fun explain(selection:String):String{
  val a=values[selection[0].digitToInt()-1];val b=values[selection[1].digitToInt()-1]
  val total=a+b
  val advice=if(match(selection)==null)"Try a different first tile." else if(total>goal)"Try a smaller second number." else "Try a larger second number."
  return "$a + $b = $total. The target is $goal. $advice"
 }
}
fun pairBoard(move:Move)=PairBoard(move.board.substringBefore('\n').substringAfter("Target").trim().toInt(),
 Regex("""\[\d+\]\s+(-?\d+)""").findAll(move.board).map{it.groupValues[1].toInt()}.toList())
fun String.readableBoard():String=replace(Regex("""\[(\d+)]\s*"""),"Pos $1: ").replace("⇒","  →  ")
fun String.letterTiles()=filter{!it.isWhitespace()}.map{it.toString()}
