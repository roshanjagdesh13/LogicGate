package algo
fun main(){ testCatalog(); testPremium(); testJobs(); testVisuals()
 var score:Scores=emptyMap()
 var runs=0
 for(n in games.indices){
  check(current(score)==n)
  if(n<games.lastIndex)check(runCatching{award(score,n+1,0,1,false)}.isFailure)
  check(award(score,n,0,3,true)==score)
  for(t in games[n].indices){
   for(seed in 0..199){
    val g=round(n,t,seed,seed%2==0)
    check(g.steps.isNotEmpty())
    for(m in g.steps){
     check(m.answers.isNotEmpty()&&!m.accepts("")&&!m.accepts("!"))
     for(a in m.answers)check(m.accepts(a)&&(a in m.choices||a.all{it in m.keys})){"$n.$t $m"}
    }
    val first=g.steps.first()
    if(n==0 && t==0){
     val z=Regex("-?[0-9]+").findAll(first.board).map{it.value.toInt()}.toList()
     val a=z.drop(1).chunked(2).map{it.last()}
     var scan=0
     for(i in a.indices)for(j in a.indices){
      val ok=i!=j&&a[i]+a[j]==z.first()
      check(first.accepts("${i+1}${j+1}")==ok)
      if(j>i && scan>=0){scan++;if(ok)scan=-scan}
     }
     check(g.steps.last().accepts((-scan).toString()))
    }
    if(n==3){
     val a=Regex("[0-9]+").findAll(first.board).map{it.value.toInt()}.toList()
     check(g.steps.last().accepts(a.single{x->a.count{it<x}==a.count{it>x}}.toString()))
    }
    if(n==2&&t==1||n==4&&t==0){
     val s=first.board.replace(" ","")
     val possible=mutableSetOf<String>()
     for(i in s.indices)for(j in i..s.lastIndex){
      val q=s.substring(i,j+1)
      if(q.indices.all{k->if(n==2)q.indexOf(q[k])==k else q[k]==q[q.lastIndex-k]})possible.add(q)
     }
     check(first.answers.toSet()==possible.filter{it.length==possible.maxOf{q->q.length}}.toSet())
    }
    runs++
   }
   score=award(score,n,t,3,false)
   check(current(score)==n+1&&award(score,n,t,1,false)==score)
  }
 }
 println("PASS $runs rounds, ${score.size} exercises, all progression gates")
}
fun testCatalog(){
 val data=java.io.File("assets/catalog.tsv").useLines{readIndex(it)}
 java.io.File("assets/boards.tsv").useLines{loadLessons(it)}
 check(data.map{it.number}==numbers && numbers.zipWithNext().all{it.first<it.second})
 check(lookup(data,"#160",1,{false},155).single().slot==155)
 check(lookup(data,"#156",0,{false}).isEmpty())
 check(lookup(data,"#162",1,{false},155).isEmpty())
 check(data.size==games.size&&games.all{it.size>=3})
 check(lookup(data,"#155",0,{false}).single().title=="Min Stack")
 check(lookup(data,"",1,{false},0).size==1)
 check(lookup(data,"",2,{it==100}).single().number==100)
 check(lookup(data,"",3,{false},5).size==5)
 for((i,lesson) in lessons.withIndex()){
  val map=lesson.boards.associate{it.input to it.output}
  check(map.size==lesson.boards.size)
  for((input,output) in map){
   check(output.length in 1..20 && output.all{it in lesson.keys})
   val a=input.mapNotNull{it.digitToIntOrNull()}
   when(numbers[i+10]){
    11->check(output.toInt()==a.indices.maxOf{x->a.indices.maxOf{y->(y-x)*minOf(a[x],a[y])}})
    24->check(input.chunked(2).joinToString(""){it.reversed()}==output)
    26,83->check(output==a.distinct().joinToString(""))
    41->check(output.toInt()==(1..7).first{it !in a})
    42->check(output.toInt()==(1..6).sumOf{h->a.indices.count{j->a[j]<h&&a.take(j).any{it>=h}&&a.drop(j+1).any{it>=h}}})
    66->check(output.toInt()==input.toInt()+1)
    69->check(output.toInt().let{it*it<=input.toInt()&&(it+1)*(it+1)>input.toInt()})
    75,148->check(output==a.sorted().joinToString(""))
    121->check(output.toInt()==a.indices.maxOf{j->a[j]-a.take(j+1).min()})
    122->check(output.toInt()==a.zipWithNext().sumOf{(l,r)->maxOf(0,r-l)})
   }
  }
  for(seed in 0..19){
   val m=lesson.make(2,seed,true).steps.single()
   val wrong=m.board.lines().mapIndexedNotNull{j,line->
    val (b,out)=line.substringAfter(")  ").split("  ⇒  ")
    if(map.getValue(b)!=out)j+1 else null
   }
   check(m.accepts(wrong.joinToString("")))
   val p=lesson.make(1,seed,true).steps.single()
   val parts=p.board.split("\n\n")
   val answers=parts[1].split("     ").associate{it.substringAfter(" = ") to it.first()}
   check(p.accepts(parts[0].lines().map{answers.getValue(map.getValue(it.substringAfter("    ")))}.joinToString("")))
  }
 }
 println("PASS offline games, filters, matching and fault detection")
}

