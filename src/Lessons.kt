package algo
import kotlin.random.Random

data class Board(val input:String,val output:String)
class Lesson(val rule:String,val tip:String,val boards:List<Board>){
 val keys=boards.flatMap{it.output.toList()}.distinct().sorted().joinToString("")
 val outputs=boards.map{it.output}.distinct()
 fun make(t:Int,seed:Int,hard:Boolean):Round{
  val rng=Random(seed)
  val cards=boards.shuffled(rng)
  val moves=mutableListOf<Move>()
  fun add(b:String,q:String,a:String,k:String,h:String=tip){
   moves+=Move(b,"$rule\n\n$q",listOf(a),h,k,emptyList())
  }
  val strategy=when(t){
   0->{
    for(card in cards.take(if(hard)3 else 2)){
     add(card.input,"Build the result with the tiles below.",card.output,keys)
    }
    "Build the result"
   }
   1->{
    val group=cards.take(if(hard)4 else 3).toMutableList()
    if(group.all{it.output==group[0].output})group[group.lastIndex]=cards.first{it.output!=group[0].output}
    val labels="ABCD"
    val targets=group.map{it.output}.distinct().shuffled(rng)
    val inputs=group.mapIndexed{i,v->"${i+1}    ${v.input}"}.joinToString("\n")
    val options=targets.mapIndexed{i,v->"${labels[i]} = $v"}.joinToString("     ")
    add("$inputs\n\n$options","Match each numbered board to its result. Enter one letter per board in order. Letters may repeat.",group.map{labels[targets.indexOf(it.output)]}.joinToString(""),labels.take(targets.size))
    "Match inputs to outcomes"
   }
   else->{
    val group=cards.take(if(hard)5 else 4)
    val wrong=group.indices.shuffled(rng).take(rng.nextInt(1,group.size)).sorted()
    val report=group.mapIndexed{i,v->
     val result=if(i in wrong)outputs.filter{it!=v.output}.random(rng) else v.output
     "${i+1})  ${v.input}  ⇒  $result"
    }.joinToString("\n")
    add(report,"Find every faulty result after ⇒. Tap their row numbers in increasing order.",wrong.joinToString(""){(it+1).toString()},(1..group.size).joinToString(""))
    "Find counterexamples"
   }
  }
  return Round("$strategy • $tip",moves)
 }
}
var lessons=listOf<Lesson>()
fun loadLessons(lines:Sequence<String>){
 val rows=lines.toList()
 lessons=parseLessons(rows)
 require(lessons.size==titles.size-10)
}
fun parseLessons(rows:List<String>):List<Lesson> = object:AbstractList<Lesson>(){
  override val size=rows.size
  private var previous=-1
  private lateinit var cached:Lesson
  override fun get(index:Int):Lesson{
   if(previous==index)return cached
   val line=rows[index]
  val cols=line.split('\t')
  val cards=cols.drop(2).chunked(2).map{Board(it[0],it[1])}
  require(cards.size>=5 && cards.map{it.output}.distinct().size>=2)
   cached=Lesson(cols[0],cols[1],cards)
   previous=index
   return cached
  }
 }
