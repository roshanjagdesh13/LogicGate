package algo
fun testPremium(){
 fun lines(name:String)=java.io.File("assets/$name.tsv").readLines()
 val p=Premium(lines("premium"),lines("premium-boards"))
 var score:Scores=emptyMap()
 for(i in p.ids.indices){
  check(current(score,p.modes)==i)
  check(lookup(p.entries,p.ids[i].toString(),0,{false},i).single().slot==i)
  val lesson=p.bank[i]
  val map=lesson.boards.associate{it.input to it.output}
  check(map.size==lesson.boards.size)
  for(t in 0..2)for(seed in 0..199){
   val round=lesson.make(t,seed,seed%2==0)
   for(m in round.steps){
    val answer=m.answers.single()
    check(answer.all{it in m.keys} && m.accepts(answer) && !m.accepts(""))
    when(t){
     0->check(map[m.board]==answer)
     1->{
      val (inputs,legend)=m.board.split("\n\n")
      val keys=legend.split("     ").associate{it.substringAfter(" = ") to it.first()}
      check(inputs.lines().map{keys.getValue(map.getValue(it.substringAfter("    ")))}.joinToString("")==answer)
     }
     2->check(m.board.lines().mapIndexedNotNull{j,row->
      val (b,out)=row.substringAfter(")  ").split("  \u21d2  ")
      if(map[b]!=out)j+1 else null
     }.joinToString("")==answer)
    }
   }
  }
  check(award(score,i,0,2,true,p.modes)==score)
  score=award(score,i,0,2,false,p.modes)
 }
 check(current(score,p.modes)==89)
 println("PASS 89 premium levels, 267 exercises, 53400 rounds")
}

