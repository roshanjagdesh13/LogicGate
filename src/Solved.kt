package algo

data class Completed(val track:Int,val slot:Int,val wins:Int,val stars:Int,val date:Long)
fun completedProblems(track:Int,storage:Map<String,*>,modes:List<List<String>>):List<Completed>{
 val groups=mutableMapOf<Int,MutableList<Int>>()
 for((key,value) in storage){
  if(!key.startsWith("win:")||value !is Int||value !in 1..3)continue
  val parts=key.drop(4).split('.')
  if(parts.size!=2)continue
  val i=parts[0].toIntOrNull()?:continue
  val j=parts[1].toIntOrNull()?:continue
  if(i !in modes.indices||j !in modes[i].indices)continue
  groups.getOrPut(i){mutableListOf()}.add(value)
 }
 return groups.map{(i,s)->Completed(track,i,s.size,s.sum(),storage["solvedAt.$i"] as? Long?:0L)}
}
