package algo
data class Entry(val number:Int,val slot:Int,val title:String)
fun readIndex(lines:Sequence<String>):List<Entry> = lines.mapIndexed{i,line->
 val fields=line.split('\t')
 check(fields.size==3 && fields[0].toInt()==numbers[i] && fields[1]=="0" && fields[2]==titles[i])
 Entry(numbers[i],i,fields[2])
}.toList()
fun lookup(index:List<Entry>,query:String,mode:Int,marked:(Int)->Boolean,limit:Int=games.size):List<Entry>{
 val q=query.trim().removePrefix("#").trim()
 val number=q.toIntOrNull()
 val words=q.split(Regex("\\s+"))
 return index.filter{entry->
  (when(mode){1->entry.slot<=limit;2->marked(entry.number);3->entry.slot<limit;else->true}) &&
  (if(number!=null)entry.number==number else words.all{entry.title.contains(it,true)})
 }
}
