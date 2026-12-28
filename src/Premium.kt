package algo

class Premium(rows:List<String>,data:List<String>){
 val entries=rows.mapIndexed{i,line->
  val (no,title)=line.split('\t')
  Entry(no.toInt(),i,title)
 }
 val ids=entries.map{it.number}
 val names=entries.map{it.title}
 val bank=parseLessons(data)
 val modes=List(entries.size){listOf("Result Builder","Match Lab","Fault Finder")}
 init{
  require(ids.size==89 && ids.distinct().size==ids.size && bank.size==entries.size)
  require(ids.none{it in numbers})
 }
}
