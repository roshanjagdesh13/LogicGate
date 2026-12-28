package algo

fun companyRows(companies:List<JobCompany>,query:String,tab:Int,saved:(JobCompany)->Boolean,recent:(JobCompany)->Long):List<Int>{
 val hits=companies.indices.filter{companies[it].matches(query)}
 val featured=listOf("google","microsoft","apple","amazon","facebook","netflix","nvidia","spotify")
 return when(tab){
  0->hits.sortedWith(compareBy<Int>{featured.indexOf(companies[it].key).let{rank->if(rank<0)featured.size else rank}}.thenByDescending{companies[it].entries.size})
  1->hits.filter{recent(companies[it])>0}.sortedByDescending{recent(companies[it])}
  2->hits.filter{saved(companies[it])}
  else->hits.sortedBy{companies[it].name.lowercase()}
 }
}

data class JobCompany(val key:String,val entries:Map<Int,Int>){
 val name=when(key){
  "forusall"->"ForUsAll";"linkedin"->"LinkedIn";"bytedance"->"ByteDance";"ebay"->"eBay"
  "facebook"->"Facebook (Meta)";"ibm","hbo","sap","emc","hrt"->key.uppercase()
  "paypal"->"PayPal";"doordash"->"DoorDash";"bookingcom"->"Booking.com";"godaddy"->"GoDaddy"
  "jpmorgan"->"JPMorgan";"vmware"->"VMware";"servicenow"->"ServiceNow"
  else->key.split('-').joinToString(" "){it.replaceFirstChar{c->c.uppercase()}}
 }
 fun matches(query:String):Boolean{
  fun clean(s:String)=s.lowercase().filter{it.isLetterOrDigit()}
  return clean(name).contains(clean(query))||clean(key).contains(clean(query))
 }
}
class Jobs(read:(String)->List<String>,val premium:Premium){
 private val rows=read("jobs").map{it.split('\t')}
 val ids=rows.map{it[0].toInt()}
 val names=rows.map{it[1]}
 val difficulty=rows.map{it[2]}
 val slots=ids.withIndex().associate{it.value to it.index}
 val modes=ids.map{if(it<=10)algo.games[it-1] else listOf("Result Builder","Match Lab","Fault Finder")}
 private val added=read("job-boards")
 private val bank=parseLessons(added.map{it.substringAfter('\t')})
 private val newSlots=added.mapIndexed{i,s->s.substringBefore('\t').toInt() to i}.toMap()
 private val publicSlots=numbers.withIndex().associate{it.value to it.index}
 private val special=premium.ids.withIndex().associate{it.value to it.index}
 val companies=read("job-companies").map{line->
  val fields=line.split('\t')
  JobCompany(fields.first(),fields.drop(1).associate{
   slots.getValue(it.substringBefore(':').toInt()) to it.substringAfter(':').toInt()
  })
 }
 fun lesson(i:Int):Lesson{
  val no=ids[i]
  publicSlots[no]?.let{return lessons[it-10]}
  special[no]?.let{return premium.bank[it]}
  return bank[newSlots.getValue(no)]
 }
 fun round(i:Int,j:Int,seed:Int,hard:Boolean)=if(ids[i]<=10)algo.round(ids[i]-1,j,seed,hard) else lesson(i).make(j,seed,hard)
 fun filter(company:JobCompany,period:Int,query:String,level:String):List<Int>{
  val q=query.trim().removePrefix("#")
  return company.entries.filter{(slot,bits)->
   (period==0||period and bits!=0)&&(level=="Any"||difficulty[slot]==level)&&
   (q==ids[slot].toString()||names[slot].contains(q,true))
  }.keys.toList()
 }
 init{require(ids.take(10)==(1..10).toList()&&slots.size==1446&&companies.size==200)}
}
class JobSelection{
 var company:JobCompany?=null
 var companyQuery=""
 var topicQuery=""
 var period=0
 var level="Any"
 var companyOffset=0
 var topicOffset=0
 var status="All"
 fun select(c:JobCompany){
  company=c;period=0;level="Any";topicOffset=0;topicQuery="";status="All"
 }
}
