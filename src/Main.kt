package algo
import android.app.*
import android.os.Bundle
import android.graphics.*
import android.graphics.drawable.GradientDrawable
import android.view.*
import android.widget.*
import java.time.LocalDate
import kotlin.random.Random

@Suppress("DEPRECATION")
class Main:Activity(){
 var premium=false
 var job=false
 val jobSelection=JobSelection()
 val jobs by lazy{Jobs({name->assets.open("$name.tsv").bufferedReader().use{it.readLines()}},extra)}
 fun openJobs(){
  job=true;premium=false;jobSelection.company=null;n=0;t=0
  loadScores()
  jobScreen()
 }
 val prefs get()=getSharedPreferences(if(job)"jobs" else if(premium)"premium" else "trail",0)
 val routeName get()=if(premium)"Premium Problems" else "Logic Valley"
 val extra by lazy{Premium(assets.open("premium.tsv").bufferedReader().use{it.readLines()},assets.open("premium-boards.tsv").bufferedReader().use{it.readLines()})}
 val games get()=if(job)jobs.modes else if(premium)extra.modes else algo.games
 val numbers get()=if(job)jobs.ids else if(premium)extra.ids else algo.numbers
 val titles get()=if(job)jobs.names else if(premium)extra.names else algo.titles
 val indexData get()=if(premium)extra.entries else publicIndex
 fun lesson(i:Int)=if(job)jobs.lesson(i) else if(premium)extra.bank[i] else lessons[i-10]
 fun round(i:Int,j:Int,seed:Int,hard:Boolean)=if(job)jobs.round(i,j,seed,hard) else if(premium)extra.bank[i].make(j,seed,hard) else algo.round(i,j,seed,hard)
 fun switchRoute(toPremium:Boolean){
  job=false;premium=toPremium;libraryTopic=-1
  queryText="";position=0;filterMode=0;n=0;t=0
  loadScores()
  home()
 }
 fun loadScores(){
  scores =prefs.all.filterKeys{it.startsWith("win:")}.mapKeys{it.key.drop(4)}.mapValues{it.value as Int}
 }
 fun c(hex:String)=Color.parseColor("#$hex")
 val dark get()=prefs.getBoolean("night",false)
 val ink get()=c(if(dark)"F8FAFC" else "182226")
 val muted get()=c(if(dark)"A8C8C9" else "516066")
 val paper get()=c(if(dark)"0C141F" else "FAF8F5")
 val card get()=c(if(dark)"192538" else "FFFFFF")
 val teal get()=c(if(dark)"70F1C2" else "005D58")
 val pine=c("005D58");val mint=c("D1FAE5");val gold=c("FEF3C7")
 fun dp(i:Int)=(i*resources.displayMetrics.density).toInt()
 fun shape(color:Int,r:Int=18)=GradientDrawable().apply{setColor(color);cornerRadius=dp(r).toFloat()}
 lateinit var root:LinearLayout
 lateinit var body:LinearLayout
 lateinit var scroll:ScrollView
 var back:(()->Unit)?=null
 var scores:Scores=emptyMap()
  set(value){field=value;now=if(job)games.size else current(value,games)}
 var now=0
 var n=0;var t=0
 val id get()="$n.$t"
 fun count(i:Int)=games[i].indices.count{"$i.$it" in scores}
 fun stars(v:Int)="★".repeat(v)+"☆".repeat(3-v)
 fun num(k:String)=prefs.getInt(k,0)
 override fun onCreate(b:Bundle?){
  super.onCreate(b)
  showSplash()
 }
 override fun onBackPressed(){back?.invoke()?:finish()}
 fun box()=LinearLayout(this).apply{orientation=LinearLayout.VERTICAL}
 fun label(s:String,size:Int=16,color:Int=ink,bold:Boolean=false)=TextView(this).apply{
  text=s;textSize=size*when(prefs.getInt("fontChoice",1)){0->.92f;2->1.14f;else->1f};setTextColor(color)
  if(bold)typeface=Typeface.DEFAULT_BOLD
  setLineSpacing(0f,1.06f);setPadding(dp(6),dp(5),dp(6),dp(5))
 }
 fun add(v:View,parent:LinearLayout=body,h:Int=-2,gap:Int=4){
  parent.addView(v,LinearLayout.LayoutParams(-1,h).apply{setMargins(dp(3),dp(gap),dp(3),dp(gap))})
 }
 fun text(s:String,size:Int=16,color:Int=ink,bold:Boolean=false){add(label(s,size,color,bold))}
 fun btn(s:String,bg:Int=card,fg:Int=ink,click:()->Unit)=label(s,15,fg,true).apply{
  gravity=Gravity.CENTER;minHeight=dp(50);background=if(bg==card)outline() else shape(bg,18)
  isFocusable=true;setOnClickListener{click()}
 }
 fun button(s:String,primary:Boolean=false,click:()->Unit){add(if(primary)cta(s,click) else btn(s,click=click))}
 fun row(items:List<View>,parent:LinearLayout=body){
  val line=LinearLayout(this)
  items.forEach{line.addView(it,LinearLayout.LayoutParams(0,-1,1f).apply{setMargins(dp(4),0,dp(4),0)})}
  add(line,parent,gap=3)
 }
 fun page(title:String,up:(()->Unit)?=null){
  back=up
  window.decorView.systemUiVisibility=if(dark)0 else View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR
  root=box();root.setBackgroundColor(paper)
  root.setOnApplyWindowInsetsListener{v,w->v.setPadding(w.systemWindowInsetLeft,w.systemWindowInsetTop,w.systemWindowInsetRight,w.systemWindowInsetBottom);w}
  val top=LinearLayout(this);top.gravity=Gravity.CENTER_VERTICAL
  top.setPadding(dp(14),dp(8),dp(14),dp(8))
  if(up!=null)top.addView(btn("‹",card,ink,up).apply{textSize=28f;contentDescription="Back"},dp(48),dp(50))
  else top.addView(ImageView(this).apply{setImageResource(resources.getIdentifier("mark","drawable",packageName))},dp(40),dp(40))
  top.addView(label(title,18,ink,true).apply{gravity=Gravity.CENTER;maxLines=2;ellipsize=android.text.TextUtils.TruncateAt.END},LinearLayout.LayoutParams(0,-2,1f))
  top.addView(chip("${scores.values.sum()*10} XP"))
  root.addView(top)
  scroll=ScrollView(this);body=box();body.setPadding(dp(13),dp(4),dp(13),dp(20));scroll.addView(body)
  root.addView(scroll,LinearLayout.LayoutParams(-1,0,1f))
  setContentView(root)
  if(!prefs.getBoolean("still",false)){body.alpha=0.4f;body.animate().alpha(1f).setDuration(180).start()}
 }
 fun panel(title:String,detail:String){
  val v=surface()
  v.addView(label(title,20,ink,true));v.addView(label(detail,15,muted));add(v)
 }
fun intro()=welcome()
 fun home():Unit=if(job)jobScreen() else trail(now.coerceAtMost(games.lastIndex))
 var practiceFirst=true
 fun trail(focus:Int):Unit=valley(focus)
 var libraryTopic= -1
 var companyTab=0
 fun modeToggle(refresh:()->Unit){
  row(listOf(true,false).map{practice->
   btn(if(practice)"Practice Mode" else "Challenge Mode",if(practice==practiceFirst)pine else soft,if(practice==practiceFirst)Color.WHITE else muted){
    practiceFirst=practice;refresh()
   }.apply{textSize=14f}
  })
 }

 val publicIndex by lazy { assets.open("catalog.tsv").bufferedReader().useLines{readIndex(it)} }
 var queryText=""
 var filterMode=0
 var position=0
 fun marked(no:Int)=prefs.getBoolean("star$no",false)
 fun share(){
  val send=android.content.Intent(android.content.Intent.ACTION_SEND).apply{
   type=ShareApk.MIME
   putExtra(android.content.Intent.EXTRA_STREAM,ShareApk.uri)
   putExtra(android.content.Intent.EXTRA_TEXT,"LogicGate · Play Games. Think Like a Programmer. Offline for Android 8 and newer.")
   putExtra(android.content.Intent.EXTRA_SUBJECT,"LogicGate for Android")
   clipData=android.content.ClipData.newRawUri("LogicGate.apk",ShareApk.uri)
   addFlags(android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION)
  }
  startActivity(android.content.Intent.createChooser(send,"Send LogicGate.apk"))
 }
 fun catalog(){if(job)jobScreen() else library()}
 fun resultsPage(){
  if(job){jobScreen();return}
  page("Library",::catalog)
  val search=EditText(this);searchStyle(search)
  search.hint="Number or title";search.setSingleLine();search.setTextColor(ink);search.setHintTextColor(muted)
  search.setText(queryText);search.setSelection(queryText.length)
  search.imeOptions=android.view.inputmethod.EditorInfo.IME_ACTION_SEARCH
  val countLabel=label("",14,muted,true)
  val list=ListView(this);list.divider=null;list.dividerHeight=dp(6)
  list.setPadding(dp(12),dp(5),dp(12),dp(10))
  var rows=listOf<Entry>()
  val completed=now
  val adapter=object:BaseAdapter(){
   override fun getCount()=rows.size
   override fun getItem(i:Int)=rows[i]
   override fun getItemId(i:Int)=rows[i].number.toLong()
   override fun getView(i:Int,old:View?,parent:ViewGroup):View{
    val e=rows[i]
    val tile=old as? LinearLayout ?: box().apply{
     background=shape(card);setPadding(dp(10),dp(6),dp(10),dp(6))
     addView(label("",16,ink,true));addView(label("",14,teal,true))
    }
    tile.background=when{e.slot==completed->outline(selectedBg,blue);e.slot>completed->outline(soft);else->outline()}
    (tile.getChildAt(0) as TextView).text=(if(marked(e.number))"★  " else "")+"${e.number}.  ${e.title}"
    val status=when{
     count(e.slot)>0 -> "✓ Solved  ·  ${count(e.slot)} / ${games[e.slot].size} exercises"
     e.slot>completed -> "Offline puzzles  ·  Locked"
     else -> "Play offline  ·  ${count(e.slot)} / ${games[e.slot].size} solved"
    }
    (tile.getChildAt(1) as TextView).apply{text=status;setTextColor(teal)}
    return tile
   }
  }
  list.adapter=adapter
  fun update(){
   rows=lookup(indexData,queryText,if(filterMode==3)0 else filterMode,::marked,completed).filter{(libraryTopic<0||topic(it.title)==libraryTopic)&&(filterMode!=3||count(it.slot)>0)}
   if(filterMode==4)rows=rows.filter{prefs.contains("played."+it.number)}.sortedByDescending{prefs.getLong("played."+it.number,0L)}
   countLabel.text=if(rows.isEmpty())"No matches. Try All or clear your search." else "${rows.size} results   ·   ${games.size} levels built into LogicGate"
   adapter.notifyDataSetChanged()
   list.setSelection(position.coerceIn(0,maxOf(0,rows.lastIndex)))
  }
  list.setOnItemClickListener{_,_,i,_->position=list.firstVisiblePosition;details(rows[i])}
  search.addTextChangedListener(object:android.text.TextWatcher{
   override fun beforeTextChanged(s:CharSequence?,start:Int,count:Int,after:Int){}
   override fun onTextChanged(s:CharSequence?,start:Int,before:Int,count:Int){queryText=s.toString();position=0;update()}
   override fun afterTextChanged(s:android.text.Editable?){}
  })
  search.setOnEditorActionListener{_,_,_->(getSystemService(INPUT_METHOD_SERVICE) as android.view.inputmethod.InputMethodManager).hideSoftInputFromWindow(search.windowToken,0);true}
  val controls=box();controls.setPadding(dp(10),0,dp(10),0)
  add(label(if(libraryTopic>=0)topics[libraryTopic] else if(filterMode==4)"Recently Played" else "Problem Library",22,ink,true),controls)
  add(search,controls)
  row(listOf("All","Open","Saved","Solved").mapIndexed{i,title->
   btn(title,if(filterMode==i)mint else card,if(filterMode==i)pine else ink){filterMode=i;position=0;resultsPage()}
  },controls)
  add(countLabel,controls)
  root.removeView(scroll);root.addView(controls)
  root.addView(list,LinearLayout.LayoutParams(-1,0,1f))
  nav(1)
  update()
 }
 fun details(e:Entry,fromLibrary:Boolean=true):Unit=study(e,fromLibrary)
 fun about(up:()->Unit){
  page("About LogicGate",up)
  text("LogicGate",21,teal,true)
  text("Play Games. Think Like a Programmer.")
  panel("Play offline","Solve one challenge to unlock the next level. Practice and notes are always separate from earned stars.")
  text("Sharing",19,ink,true)
  text("Share APK sends only the Android installer. Your progress and notes stay here. The recipient needs Android 8 or newer. Some messaging apps block APK files.")
  button("Share LogicGate.apk",true){share()}
  text("Job Problems uses historical company lists from harlleybastos for interview practice.")
  text("Premium Problems follows the topic list by AkashSingh3031. Repeated titles are grouped together.")
  text("Level titles adapted from the Doocs community index under CC BY-SA 4.0. Puzzle rules and boards are original.")
 }
 fun choose(i:Int):Unit=selectMode(i)
 fun compare(){
  page("Logic lab",{choose(n)})
  if((premium || n>=10)){val lesson=lesson(n);text(lesson.rule,19,ink,true);text(lesson.tip);panel("Example",lesson.boards[0].run{"$input  ⇒  $output"});return}
  games[n].forEachIndexed{j,title->text(title,20,teal,true);text(round(n,j,0,false).logic)}
 }
 var guided=false;var index=0;var errors=0;var hints=0;var stage=0;var started=0L
 var typed="";var note="";lateinit var game:Round
 fun start(practice:Boolean){
  accepted.clear()
  if(n>now)return
  prefs.edit().putLong("played."+numbers[n],System.currentTimeMillis()).apply()
  guided=practice;index=0;errors=0;hints=0;stage=0;typed="";note=""
  var seed=Random.nextInt()
  val old=prefs.getString("board$id",null)
  var signature:String
  do{game=round(n,t,seed++,!practice);signature=game.steps.toString()}while(signature==old||"h:"+signature.hashCode()==old)
  prefs.edit().putString("board$id","h:"+signature.hashCode()).apply()
  started=android.os.SystemClock.elapsedRealtime()
  play()
 }
 fun puzzleCards(m:Move){
  val inputs=m.board.substringBefore("\n\n").lines()
  val options=m.board.substringAfter("\n\n","").split("     ")
  text(m.task.substringBefore("\n\n"),16,ink,true)
  if(t==1){
   text("Match each board to a result. Tap a letter under each board. Results can be reused.",14,muted)
   val legend=label(options.joinToString("    "),17,mint,true)
   legend.gravity=Gravity.CENTER;legend.background=shape(pine);legend.setPadding(dp(12),dp(12),dp(12),dp(12));add(legend)
  }else text("Tap every card with a wrong result after ⇒. Tap again to undo.",15,muted)
  if(note.isNotEmpty())text(note,15,teal,true) else if(guided)text(m.clue,15,muted)
  val picked=CharArray(inputs.size){i->if(t==1)typed.getOrNull(i)?:'_' else if(('1'+i) in typed)'Y' else '_'}
  fun sync(){
   typed=if(t==1)String(picked) else picked.indices.filter{picked[it]=='Y'}.joinToString(""){(it+1).toString()}
  }
  inputs.forEachIndexed{i,line->
   if(t==1){
    val tile=box();tile.background=shape(card);tile.setPadding(dp(5),dp(3),dp(5),dp(6))
    tile.addView(label(line.readableBoard(),16,ink,true))
    val keys=mutableListOf<TextView>()
    fun paint(){keys.forEachIndexed{j,v->
     val on=m.keys[j]==picked[i]
     v.background=shape(if(on)mint else paper,12);v.setTextColor(if(on)pine else ink)
     v.text=(if(on)"✓ " else "")+m.keys[j]
     v.isSelected=on
    }}
    m.keys.forEach{key->keys.add(btn(key.toString()){picked[i]=key;sync();paint()})}
    paint();row(keys,tile);add(tile)
   }else{
    lateinit var tile:TextView
    fun paint(){
     val flagged=picked[i]=='Y'
     tile.background=shape(if(flagged)gold else card)
     tile.setTextColor(if(flagged)pine else ink)
     tile.text=(if(flagged)"⚑  " else "○  ")+line
     tile.isSelected=flagged
    }
    tile=btn(line){picked[i]=if(picked[i]=='Y')'_' else 'Y';sync();paint()}
    paint();add(tile)
   }
  }
  button(if(t==1)"Check matches" else "Check flags",true){
   sync()
   if(typed.isEmpty()||'_' in typed)feedback("Answer incomplete",if(t==1)"Match each row before checking." else "Flag at least one card before checking.","Keep editing"){}
   else checkMove(typed)
  }
 }


 fun play(){
  page(if(guided)"Practice" else "Challenge",{choose(n)})
  val m=game.steps[index]
  if(numbers[n]==1&&t==0&&index==0){pairGame(m);return}
  add(meter(index+1,game.steps.size),body,dp(7))
  add(chip(if(guided)"Practice Mode" else "Challenge   ·   ${(3-errors).coerceAtLeast(0)} lives",if(guided)greenBg else amberBg,if(guided)teal else amber))
  text("${games[n][t]}    ·    ${index+1}/${game.steps.size}",19,teal,true)
  if((premium || n>=10) && t>0) puzzleCards(m) else {
  val goal=surface();goal.addView(small("YOUR GOAL",teal))
  val question=if(numbers[n]==1&&t==0&&index==1)"Count the checks until the first match. Pair position 1 with each later tile from left to right, then position 2 with each later tile, and so on. Include the matching pair." else m.task.readableBoard()
  goal.addView(label(question,16,ink,true));add(goal)
  visualBoard(m)
  if(note.isNotEmpty())text(note,15,teal,true)
  else if(guided)text(m.clue,15,muted)
  if(m.choices.isNotEmpty())row(m.choices.map{v->btn(v,mint,pine){checkMove(v)}})
  else{
   val answer=label(typed.ifEmpty{"Your answer"},22,ink,true);answer.gravity=Gravity.CENTER;add(answer)
   val check=action("Check Answer"){if(typed.isNotEmpty())checkMove(typed)}
   fun update(s:String){
    typed=s.take(20);answer.text=typed.ifEmpty{"Your answer"}
    check.isEnabled=typed.isNotEmpty();check.alpha=if(check.isEnabled)1f else .45f
   }
   update(typed)
   m.keys.toList().chunked(if(m.keys.length>12)6 else 4).forEach{chunk->row(chunk.map{v->btn(v.toString()){update(typed+v)}})}
   row(listOf(btn("Reset"){update("")},btn("Delete"){update(typed.dropLast(1))}))
   add(check,root,gap=8)
   }
  }
  if(guided)add(chip("5-Stage Hint System   ·   $stage / 5",amberBg,amber))
  button(if(guided)"Hint   ${minOf(5,stage+1)} / 5" else "Need a hint?  Switch to practice"){
   showHint()
  }
  if(guided)button("Start fresh challenge"){start(false)}
 }
 val accepted=mutableListOf<String>()
 var showingResult=false
 fun feedback(title:String,detail:String,next:String,continuePlay:()->Unit){
  if(showingResult)return
  showingResult=true
  val paused=android.os.SystemClock.elapsedRealtime()
  val dialog=Dialog(this)
  val v=surface(p=18)
  val correct=title=="Correct!"
  val color=if(correct)teal else if(dark)c("FFB4AC") else c("A21C29")
  v.addView(label(title,25,color,true))
  v.addView(label(detail,17,ink))
  add(action(next){dialog.dismiss();showingResult=false;started+=android.os.SystemClock.elapsedRealtime()-paused;continuePlay()},v)
  dialog.setCancelable(false)
  dialog.setContentView(ScrollView(this).apply{addView(v)})
  dialog.window?.setBackgroundDrawableResource(android.R.color.transparent)
  dialog.show()
  dialog.window?.setLayout(minOf(dp(400),resources.displayMetrics.widthPixels-dp(28)),-2)
 }
 fun checkMove(value:String){
  if(showingResult||index>=game.steps.size)return
  val m=game.steps[index]
  val pair=numbers[n]==1&&t==0&&index==0
  val cards=(premium||n>=10)&&t>0
  val shown=answerLabel(m,value,pair,if(cards)t else 0)
  if(!m.accepts(value)){
   errors++
   val switched=errors>=3&&!guided
   if(switched)guided=true
   val explanation=if(pair)pairBoard(m).explain(value) else m.clue
   val status=when{
    switched->"You’ve used all three lives. This round is now practice."
    guided->"Practice • Try as many times as you need."
    errors==2->"1 life left."
    else->"2 lives left."
   }
   feedback("Incorrect answer","Your answer    $shown\n\n$explanation\n\n$status","Try Again"){
    if(pair)typed=if(pairBoard(m).match(value)!=null)value.take(1) else ""
    else if(!cards)typed=""
    note="";play()
   }
   return
  }
  accepted.add(shown)
  stage=0;note="";typed="";index++
  if(index==game.steps.size){finishRound();return}
  val status=if(guided)"Practice only. Win a challenge to save this problem in Solved." else "Finish the remaining steps to save this challenge in Solved."
  feedback("Correct!","Your answer    $shown\n\nStep $index of ${game.steps.size} passed.\n$status","Next Step"){play()}
 }
  fun finishRound(){
  val seconds=maxOf(1,((android.os.SystemClock.elapsedRealtime()-started)/1000).toInt())
  val old=now;val points=(3-errors).coerceAtLeast(1)
  val gain=(points-(scores[id]?:0)).coerceAtLeast(0)*10
  scores=award(scores,n,t,points,guided,games,job)
  val edit=prefs.edit().putInt("time",num("time")+seconds).putInt("moves",num("moves")+index+errors).putInt("errors",num("errors")+errors).putInt("hints",num("hints")+hints)
  if(!guided){
   edit.putLong("solvedAt.$n",System.currentTimeMillis())
   if(hints==0)edit.putInt("cleanRun",1)
   edit.putInt("win:$id",scores.getValue(id)).putInt("best$id",minOf(prefs.getInt("best$id",Int.MAX_VALUE),seconds))
   val day=LocalDate.now().toEpochDay().toInt()
   if(day!=num("day")){
    val streak=if(day==num("day")+1)num("streak")+1 else 1
    edit.putInt("day",day).putInt("streak",streak).putInt("longest",maxOf(streak,num("longest")))
   }
   edit.putString("last",games[n][t])
  }
  edit.apply()
  complete(seconds,points,gain,old)
 }
 fun stats():Unit=dashboard()
}
