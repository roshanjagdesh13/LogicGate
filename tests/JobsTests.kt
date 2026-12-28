package algo
fun testJobs(){
 fun read(name:String)=java.io.File("assets/$name.tsv").readLines()
 val jobs=Jobs(::read,Premium(read("premium"),read("premium-boards")))
 check(jobs.companies.sumOf{it.entries.size}==7134)
 check(jobs.companies.flatMap{it.entries.keys}.toSet()==jobs.ids.indices.toSet())
 val f=jobs.companies.single{it.matches("ForUsAll")}
 check(jobs.filter(f,1,"","Any").map{jobs.ids[it]}.toSet()==setOf(272,828))
 check(jobs.filter(f,2,"#272","Hard").size==1)
 check(jobs.filter(f,2,"828","Any").isEmpty())
 var total=0
 for(c in jobs.companies){
  check(c.matches(c.key))
  for(p in listOf(1,2,4,8))total+=jobs.filter(c,p,"","Any").size
 }
 check(total==20453)
 var rounds=0
 for(i in jobs.ids.indices){
  check(award(emptyMap(),i,0,2,false,jobs.modes,true)["$i.0"]==2)
  check(award(emptyMap(),i,0,2,true,jobs.modes,true).isEmpty())
  for(j in jobs.modes[i].indices)for(seed in 0 until 20){
   val g=jobs.round(i,j,seed,seed%2==0)
   check(g.steps.isNotEmpty())
   for(m in g.steps)for(a in m.answers)check(a.isNotEmpty()&&m.accepts(a)&&(a in m.choices||a.all{it in m.keys}))
   rounds++
  }
 }
 println("PASS Job Problems $total memberships, $rounds rounds, ForUsAll 272 and 828")
}
