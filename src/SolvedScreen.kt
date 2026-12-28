package algo
import android.widget.*
import android.view.*
import android.text.*

fun Main.solvedPage(exit:()->Unit){
 val origin=if(job)2 else if(premium)1 else 0
 val names=listOf("Logic Valley","Premium Problems","Job Problems")
 val ids=listOf(algo.numbers,extra.ids,jobs.ids)
 val labels=listOf(algo.titles,extra.names,jobs.names)
 val modes=listOf(algo.games,extra.modes,jobs.modes)
 fun activate(track:Int){job=track==2;premium=track==1;n=0;t=0;loadScores()}
 var selected=0
 var query=""
 var offset=0
 fun draw(){
  activate(origin)
  page("Solved",exit)
  val records=listOf("trail","premium","jobs").flatMapIndexed{i,key->
   completedProblems(i,getSharedPreferences(key,0).all,modes[i])
  }.sortedWith(compareByDescending<Completed>{it.date}.thenBy{it.track}.thenBy{it.slot})
  val controls=box();controls.setPadding(dp(10),0,dp(10),0)
  val search=EditText(this);searchStyle(search);search.hint="Search solved problems";search.setSingleLine()
  search.setTextColor(ink);search.setHintTextColor(muted);search.setText(query);search.setSelection(query.length)
  add(search,controls)
  pills(controls,listOf("All","Valley","Premium","Jobs"),selected){selected=it;offset=0;draw()}
  val summary=label("",14,teal,true);add(summary,controls)
  val list=ListView(this);list.divider=null;list.dividerHeight=dp(8);list.setPadding(dp(13),0,dp(13),dp(8))
  var rows=records
  val adapter=object:BaseAdapter(){
   override fun getCount()=rows.size
   override fun getItem(i:Int)=rows[i]
   override fun getItemId(i:Int)=i.toLong()
   override fun getView(i:Int,old:View?,parent:ViewGroup):View{
    val r=rows[i];val a=r.track;val k=r.slot
    val v=surface()
    v.addView(small("✓ Solved   ·   "+names[a],teal))
    v.addView(label("#${ids[a][k]}   ${labels[a][k]}",17,ink,true))
    v.addView(label("${r.wins} / ${modes[a][k].size} exercises    ·    ${r.stars} stars",14,muted))
    return v
   }
  }
  list.adapter=adapter
  fun update(){
   val q=query.trim().removePrefix("#")
   rows=records.filter{(selected==0||it.track==selected-1)&&(q==ids[it.track][it.slot].toString()||labels[it.track][it.slot].contains(q,true))}
   summary.text=when{
    rows.isNotEmpty()->"${rows.size} solved in selected routes"
    q.isNotEmpty()->"No matches. Try another title or number."
    else->"Win a challenge to save a solved problem here. Practice doesn’t award stars."
   }
   adapter.notifyDataSetChanged();list.setSelection(offset)
  }
  search.addTextChangedListener(object:TextWatcher{
   override fun beforeTextChanged(s:CharSequence?,a:Int,b:Int,c:Int){}
   override fun afterTextChanged(s:Editable?){}
   override fun onTextChanged(s:CharSequence?,a:Int,b:Int,c:Int){query=s.toString();offset=0;update()}
  })
  list.setOnItemClickListener{_,_,i,_->
   offset=list.firstVisiblePosition
   val r=rows[i];activate(r.track)
   study(Entry(numbers[r.slot],r.slot,titles[r.slot]),false){draw()}
  }
  root.removeView(scroll);root.addView(controls);root.addView(list,LinearLayout.LayoutParams(-1,0,1f));update()
 }
 draw()
}
