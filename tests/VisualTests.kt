package algo
fun testVisuals(){
 val saved=mutableMapOf<String,Any>("star1" to true,"played.1" to 12L,"win:5.0" to 3,"win:99999.0" to 1)
 for(track in 0..2){
  check(completedProblems(track,saved,games)==listOf(Completed(track,5,1,3,0L)))
 }
 saved["win:5.1"]=2;saved["solvedAt.5"]=44L;saved["win:5.0"]=3
 check(completedProblems(2,saved.toMap(),games).single()==Completed(2,5,2,5,44L))
 println("PASS solved list, legacy wins, sparse IDs, replays, separate bookmarks and routes")
 var taps=0
 for(seed in 0..199)for(hard in listOf(false,true)){
  val m=round(0,0,seed,hard).steps.first()
  val p=pairBoard(m)
  check(answerLabel(m,"ABC",false,1)=="1 → A   2 → B   3 → C")
  check(answerLabel(m,"13",false,2)=="Flagged cards 1, 3")
  check(answerLabel(m,"-12",false,0)=="-12")
  val size=if(hard)7 else 5
  check(p.values.size==size)
  for(i in 1..size)for(j in 1..size)if(i!=j){
   val key="$i$j"
   check(answerLabel(m,key,true,0).substringAfter(" = ").toInt()==p.total(key))
   check(m.accepts(key)==(p.total(key)==p.goal))
   if(m.accepts(key))check(p.match(key)==j-1) else check(p.explain(key).isNotEmpty())
   taps++
  }
 }
 val companies=listOf("microsoft","google","amazon").map{JobCompany(it,mapOf(1 to 1))}
 fun rows(tab:Int,q:String="")=companyRows(companies,q,tab,{it.key=="amazon"},{companies.indexOf(it).toLong()})
 check(rows(0)==listOf(1,0,2)&&rows(1)==listOf(2,1)&&rows(2)==listOf(2)&&rows(3)==listOf(2,1,0))
 check(rows(0,"Goo")==listOf(1))
 check(titles.all{topic(it) in topics.indices})
 println("Verified $taps tile combinations, company tab ordering, search and topic coverage.")
}
