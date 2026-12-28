package algo
import android.graphics.*
import android.view.*
import android.widget.*

fun Main.pills(parent:LinearLayout,choices:List<String>,selected:Int,onClick:(Int)->Unit){
 val strip=HorizontalScrollView(this).apply{isHorizontalScrollBarEnabled=false}
 val line=LinearLayout(this)
 choices.forEachIndexed{i,title->
  val b=btn(title,if(i==selected)pine else card,if(i==selected)Color.WHITE else ink){onClick(i)}
  b.textSize=14f;b.minHeight=dp(43);b.setPadding(dp(14),dp(5),dp(14),dp(5));b.isSelected=i==selected
  line.addView(b,LinearLayout.LayoutParams(-2,-2).apply{rightMargin=dp(7)})
  if(i==selected)strip.post{strip.scrollTo((b.left-dp(55)).coerceAtLeast(0),0)}
 }
 strip.addView(line);add(strip,parent)
}
fun Main.library(){
 page("LogicGate",::home);titleBar(1)
 text(if(premium)"Premium Library" else "Problem Library",25,ink,true)
 text("Explore by topic or jump back into your saved puzzles.",15,muted)
 val search=EditText(this);searchStyle(search);search.hint="Search by name or number";search.setSingleLine()
 search.setHintTextColor(muted);search.setTextColor(ink);search.imeOptions=android.view.inputmethod.EditorInfo.IME_ACTION_SEARCH
 search.setOnEditorActionListener{_,_,_->queryText=search.text.toString();filterMode=0;libraryTopic=-1;position=0;resultsPage();true}
 row(listOf(search,btn("Search",pine,Color.WHITE){queryText=search.text.toString();filterMode=0;libraryTopic=-1;position=0;resultsPage()} ).let{views->
  val line=LinearLayout(this);line.addView(views[0],LinearLayout.LayoutParams(0,-2,1f));line.addView(views[1],dp(78),dp(48));listOf(line)
 })
 fun browse(mode:Int,category:Int= -1){libraryTopic=category;queryText="";position=0;filterMode=mode;resultsPage()}
 val counts=IntArray(topics.size);indexData.forEach{counts[topic(it.title)]++}
 pills(body,listOf("All Topics","Solved","Recently Played","Saved (${indexData.count{marked(it.number)}})","Unlocked"),0){
  when(it){0->browse(0);1->solvedPage{library()};2->browse(4);3->browse(2);4->browse(1)}
 }
 val symbols=listOf("▦","ABC","⑂","◎","⌕","Σ","≡","▤")
 topics.indices.filter{counts[it]>0}.chunked(2).forEach{pair->
  row(pair.map{i->
   val v=surface()
   v.addView(chip(symbols[i],listOf(selectedBg,aqua,greenBg,amberBg)[i%4],listOf(blue,teal,teal,amber)[i%4]))
   v.addView(label(topics[i],16,ink,true));v.addView(label("${counts[i]} puzzles",14,muted))
   v.isFocusable=true;v.setOnClickListener{browse(0,i)};v
  })
 }
 button("Explore Puzzle Interfaces   →"){lab()};nav(1)
}
fun Main.disclosure(title:String,block:LinearLayout.()->Unit){
 val v=surface(p=6);val inside=box();inside.visibility=View.GONE
 lateinit var toggle:TextView
 toggle=btn("$title    ⌄"){
  val open=inside.visibility!=View.VISIBLE
  if(open&&inside.childCount==0)inside.block()
  inside.visibility=if(open)View.VISIBLE else View.GONE
  toggle.text=title+if(open)"    ⌃" else "    ⌄"
 }
 toggle.gravity=Gravity.CENTER_VERTICAL;toggle.background=null
 v.addView(toggle);v.addView(inside);add(v)
}
fun Main.study(e:Entry,fromLibrary:Boolean,returnTo:(()->Unit)?=null){
 val i=e.slot;val no=e.number
 page("Level $no",returnTo?:{if(job)jobScreen() else if(fromLibrary)resultsPage() else home()})
 val bar=root.getChildAt(0) as LinearLayout
 bar.removeViewAt(2)
 val saved=btn(if(marked(no))"★" else "☆",card,amber){}
 saved.contentDescription="Bookmark problem";saved.textSize=22f
 saved.setOnClickListener{prefs.edit().putBoolean("star$no",!marked(no)).apply();saved.text=if(marked(no))"★" else "☆"}
 bar.addView(saved,dp(46),dp(46))
 text(e.title,25,ink,true)
 val demo=round(i,0,1,false).steps.first()
 val obj=surface();obj.addView(small("YOUR GOAL",teal))
 val pair=no==1
 obj.addView(label(if(pair)"Find two numbers that add up to 9." else demo.task.substringBefore("\n\n"),17,ink,true));add(obj)
 val example=surface();example.addView(small("VISUAL EXAMPLE    ·    STEP BY STEP",teal))
 if(pair){
  add(chip("TARGET       9",selectedBg,blue),example,dp(46))
  example.addView(small("AVAILABLE NUMBERS"))
  tiles(listOf("2","7","11","15"),example,setOf(0,1),4)
  add(chip("2     +     7     =     9",greenBg,teal).apply{textSize=20f},example,dp(55))
 }else{
  visualBoard(demo,example,i)
  example.addView(label("Example answer    ${demo.answers.first()}",16,teal,true))
 }
 add(example)
 disclosure("How it works"){
  addView(label(if(pair)"Tap 2 and 7. Their sum is 9, so they form a matching pair. In a new round the numbers will change." else demo.clue,15))
  addView(label(round(i,0,1,false).logic,14,muted))
 }
 disclosure("Important rules"){
  addView(label(if(pair)"Choose two different positions. Tap a selected tile again to remove it. Any correct pair works." else "Follow the goal for each board. Practice with hints or complete a challenge independently to earn stars.",15))
  addView(label(games[i].joinToString("  ·  "),14,teal))
 }
 disclosure("Personal notes  ·  saved locally"){
  listOf("What is the goal?","Work through an example","What could you remember?","Edge cases").forEachIndexed{j,q->
   val key="note.$no.$j";addView(label(q,14,teal,true))
   val input=EditText(this@study);input.setTextColor(ink);input.background=shape(soft);input.setPadding(dp(12),dp(12),dp(12),dp(12));input.setText(prefs.getString(key,""))
   input.addTextChangedListener(object:android.text.TextWatcher{
    override fun beforeTextChanged(s:CharSequence?,start:Int,count:Int,after:Int){}
    override fun onTextChanged(s:CharSequence?,start:Int,before:Int,count:Int){}
    override fun afterTextChanged(s:android.text.Editable?){prefs.edit().putString(key,s.toString()).apply()}
   });addView(input)
  }
 }
 if(i>now)text("Complete #${numbers[i-1]} first to unlock this level.",14,muted)
 add(action(if(i>now)"Go to current level" else "▷   Start Playing",cobalt){choose(minOf(now,i))},root,gap=8)
}
fun Main.selectMode(i:Int){
 n=i;page(titles[i],::home)
 if(i>now){text("Complete #${numbers[i-1]} first.");return}
 modeToggle{choose(i)}
 text(if(practiceFirst)"Learn with hints and unlimited retries." else "Solve independently to earn stars and unlock the next level.",14,muted)
 val next=games[i].indices.firstOrNull{"$i.$it" !in scores}?:0
 for(j in games[i].indices){
  val key="$i.$j";val preferred=j==next;val title=games[i][j]
  val v=surface(card,if(preferred)blue else lineColor)
  val head=LinearLayout(this);head.gravity=Gravity.CENTER_VERTICAL
  head.addView(chip(if(preferred)"Recommended" else if(key in scores)"Best ${num("best$key")}s" else "Not yet played",if(preferred)selectedBg else soft,if(preferred)blue else muted))
  head.addView(label(stars(scores[key]?:0),17,amber,true).apply{gravity=Gravity.END},LinearLayout.LayoutParams(0,-2,1f))
  v.addView(head);v.addView(label(title,19,ink,true))
  val first=round(i,j,1,false)
  v.addView(label(when(title){
   "Result Builder"->"Build the correct answer using interactive tiles."
   "Match Lab"->"Match each example with its correct result."
   "Fault Finder"->"Find the answers that break the rule."
   "Pair Detective"->"Tap two numbers that reach the target."
   else->first.steps.first().task.substringBefore("\n\n")
  },14,muted))
  if(preferred&&numbers[i]==1&&j==0)add(chip("2     +     7     =     9",soft,blue),v,dp(42))
  add(action("Play $title",if(preferred)cobalt else soft,if(preferred)Color.WHITE else ink){t=j;start(practiceFirst)},v)
  add(v,gap=8)
 }
 button("Review the rules"){compare()}
}
fun Main.complete(seconds:Int,points:Int,gain:Int,old:Int){
 page("Complete",::home);root.removeViewAt(0)
 val receipt=surface(greenBg,teal)
 receipt.addView(label("Congratulations! You solved it!",23,teal,true))
 receipt.addView(label("Your answer    "+accepted.last(),16,ink,true))
 receipt.addView(label(if(guided)"Practice complete. Win a challenge to add this problem to Solved." else "Challenge complete. Saved to Solved on this device.",15,teal))
 add(receipt)
 add(art("reward",108,true).apply{background=null},body,dp(108))
 fun middle(s:String,size:Int,fg:Int){add(label(s,size,fg,true).apply{gravity=Gravity.CENTER},gap=0)}
 if(!guided)middle(stars(points),32,amber)
 middle("LEVEL ${numbers[n]}   ·   "+if(guided)"PRACTICE COMPLETE" else "COMPLETE",13,teal)
 middle(titles[n]+when{guided->" practiced";count(n)==games[n].size->" mastered!";else->" solved!"},23,ink)
 row(listOf(metric("XP earned",if(guided)"0" else "+$gain",card,teal),metric("Time","%d:%02d".format(seconds/60,seconds%60)),metric("Accuracy","${100*index/(index+errors).coerceAtLeast(1)}%",card,teal)))
 val v=surface()
 val done=if(job)games.indices.count{count(it)>0} else now
 val start=n/20*20;val end=minOf(start+20,games.size)
 v.addView(small(when{guided->"PRACTICE";job->"COMPANY PREP";now>old&&now<games.size->"UNLOCKED";else->"MILESTONE"},blue))
 v.addView(label(when{guided->"Play a challenge for credit";job->"$done job problems solved";now==games.size->"All levels solved";now>old->"Level ${numbers[now]} · ${titles[now]}";else->"${count(n)} of ${games[n].size} exercises solved"},17,ink,true))
 if(!job){v.addView(small("Chapter ${start/20+1}   ·   ${(start until end).count{count(it)>0}} / ${end-start}"));add(meter((now-start).coerceAtLeast(0),end-start),v,dp(8))}
 add(v,gap=10)
 if(!guided)button("✓  Saved to Solved   ·   View list"){solvedPage{home()}}
 disclosure("Why it works"){
  addView(label(game.logic,15))
  game.steps.forEachIndexed{i,m->
   addView(label("Step ${i+1}  ✓   Your answer    ${accepted[i]}",16,teal,true))
   addView(label(m.board.readableBoard()+"\n"+m.clue,14,muted))
  }
 }
 add(action(when{guided->"Start Challenge";job->"Back to Company";n<games.lastIndex->"Next Level    →";else->"Review"}){
  when{guided->start(false);job->jobScreen();n<games.lastIndex->openLevel(n+1);else->choose(n)}
 },root)
 row(listOf(btn("Replay"){start(guided)},btn("Modes"){choose(n)},btn("Home"){home()}),root)
}
