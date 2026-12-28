package algo

import android.widget.*
import android.view.*
import android.text.*

fun Main.jobScreen(){
 val state=jobSelection
 val company=state.company
 fun up(){
  if(company==null){switchRoute(false);routes()}
  else{state.company=null;jobScreen()}
 }
 page(if(company==null)"Job Problems" else "Company Prep",::up)
 val controls=box()
 controls.setPadding(dp(12),0,dp(12),0)
 val solved=scores.keys.map{it.substringBefore('.').toInt()}.toSet()
 fun logo(c:JobCompany)=ImageView(this).apply{
  val icon=resources.getIdentifier("brand_"+c.key,"drawable",packageName)
  setImageResource(if(icon!=0)icon else resources.getIdentifier("company","drawable",packageName))
  background=shape(android.graphics.Color.WHITE,12);setPadding(dp(6),dp(6),dp(6),dp(6))
  contentDescription=c.name
 }
 fun favorite(c:JobCompany)=prefs.getBoolean("company."+c.key,false)
 fun header(c:JobCompany,refresh:()->Unit)=LinearLayout(this).apply{
  gravity=Gravity.CENTER_VERTICAL
  addView(logo(c),dp(46),dp(46))
  addView(label(if(company==null)"" else c.name,18,ink,true),LinearLayout.LayoutParams(0,-2,1f))
  addView(btn(if(favorite(c))"★" else "☆",card,amber){
   prefs.edit().putBoolean("company."+c.key,!favorite(c)).apply();refresh()
  }.apply{isFocusable=false;textSize=23f;contentDescription=if(favorite(c))"Remove ${c.name} from bookmarks" else "Bookmark ${c.name}"},dp(46),dp(46))
 }
 val overview=box()
 if(company==null){
  add(small("%,d problems    •    %d companies".format(jobs.ids.size,jobs.companies.size),teal).apply{gravity=Gravity.CENTER},overview)
  val top=root.getChildAt(0) as LinearLayout
  top.removeViewAt(2)
  top.addView(btn("⚙",card,ink){settings{jobScreen()}}.apply{textSize=22f;contentDescription="Settings and sharing"},dp(48),dp(48))
 }else{
  val hero=surface(p=7)
  hero.addView(header(company){jobScreen()})
  val done=company.entries.keys.count{it in solved}
  hero.addView(small("$done / ${company.entries.size} solved",teal))
  add(meter(done,company.entries.size),hero,dp(6))
  add(hero,overview)
  val next=company.entries.keys.filter{it !in solved}.maxByOrNull{prefs.getLong("played."+numbers[it],0L)}?:company.entries.keys.first()
  add(action(if(done==company.entries.size)"Review Problems" else "Continue Preparation"){
   details(Entry(numbers[next],next,titles[next]))
  },overview)
 }
 controls.addView(overview)
 val search=EditText(this).apply{
  hint=if(company==null)"Search 200 companies" else "Problem number or title"
  setTextColor(ink);setHintTextColor(muted);setSingleLine()
  setText(if(company==null)state.companyQuery else state.topicQuery)
  setSelection(text.length)
 }
 searchStyle(search);add(search,controls)
 search.imeOptions=android.view.inputmethod.EditorInfo.IME_ACTION_SEARCH
 search.setOnEditorActionListener{_,_,_->
  (getSystemService(android.content.Context.INPUT_METHOD_SERVICE) as android.view.inputmethod.InputMethodManager).hideSoftInputFromWindow(search.windowToken,0)
  true
 }
 root.addOnLayoutChangeListener{v,_,_,_,_,_,_,_,_->
  overview.visibility=if(v.height-v.paddingTop-v.paddingBottom<dp(560))View.GONE else View.VISIBLE
 }
 if(company==null)pills(controls,listOf("Popular","Recent","Bookmarked","A–Z"),companyTab){
  companyTab=it;state.companyOffset=0;jobScreen()
 }
 val countLabel=label("",13,teal,true)
 val list=GridView(this).apply{numColumns=if(company==null&&resources.displayMetrics.widthPixels>=dp(320))2 else 1;verticalSpacing=dp(10);horizontalSpacing=dp(10)}
 list.setPadding(dp(14),0,dp(14),dp(8))

 var rows=listOf<Int>()
 list.descendantFocusability=ViewGroup.FOCUS_BLOCK_DESCENDANTS
 lateinit var refresh:()->Unit
 val adapter=object:BaseAdapter(){
  override fun getCount()=rows.size
  override fun getItem(i:Int)=rows[i]
  override fun getItemId(i:Int)=rows[i].toLong()
  override fun getView(i:Int,old:View?,parent:ViewGroup):View{
   val k=rows[i]
   val tile=surface()

   tile.setPadding(dp(9),dp(6),dp(9),dp(6))
   if(company==null){
    val c=jobs.companies[k]
    val done=c.entries.keys.count{it in solved}
    tile.addView(header(c){state.companyOffset=list.firstVisiblePosition;refresh()})
    tile.addView(label(c.name,16,ink,true).apply{minLines=2;maxLines=2;ellipsize=android.text.TextUtils.TruncateAt.END})
    tile.addView(label("$done / ${c.entries.size} solved",14,teal))
    add(meter(done,c.entries.size),tile,dp(7))
   }else{
    tile.addView(chip("#${numbers[k]}  ·  ${jobs.difficulty[k]}",when(jobs.difficulty[k]){"Hard"->selectedBg;"Medium"->amberBg;else->greenBg},ink))
    val line=LinearLayout(this@jobScreen)
    line.gravity=Gravity.CENTER_VERTICAL
    line.addView(label(titles[k],17,ink,true),LinearLayout.LayoutParams(0,-2,1f))
    val no=numbers[k]
    line.addView(btn(if(marked(no))"★" else "☆",card,amber){
     state.topicOffset=list.firstVisiblePosition
     prefs.edit().putBoolean("star$no",!marked(no)).apply();refresh()
    }.apply{isFocusable=false;textSize=22f;contentDescription="Bookmark ${titles[k]}"},dp(46),dp(46))
    tile.addView(line)
    val status=if(k in solved)"Solved" else "Practice"
    tile.addView(label(status+if(marked(numbers[k]))"   ·   Saved" else "",14,teal))
   }
   return tile
  }
 }
 list.adapter=adapter
 fun update(){
  rows=if(company==null)companyRows(jobs.companies,state.companyQuery,companyTab,::favorite){prefs.getLong("recent."+it.key,0L)}
   else jobs.filter(company,state.period,state.topicQuery,state.level).filter{
    when(state.status){"Solved"->it in solved;"Saved"->marked(numbers[it]);"To do"->it !in solved;else->true}
   }
  countLabel.text=when{
   rows.isEmpty()&&company==null&&companyTab==2&&state.companyQuery.isBlank()->"Tap a star on a company to bookmark it."
   rows.isEmpty()&&company==null&&companyTab==1&&state.companyQuery.isBlank()->"Companies you open will appear here."
   rows.isEmpty()->"No results. Try a different search or filter."
   company==null->"${rows.size} companies   ·   ${solved.size} / ${jobs.ids.size} solved overall"
   else->"${rows.size} results   ·   ${company.entries.size} company problems"
  }
  adapter.notifyDataSetChanged()
  list.setSelection(if(company==null)state.companyOffset else state.topicOffset)
 }
 refresh=::update
 search.addTextChangedListener(object:TextWatcher{
  override fun beforeTextChanged(s:CharSequence?,a:Int,b:Int,c:Int){}
  override fun afterTextChanged(s:Editable?){}
  override fun onTextChanged(s:CharSequence?,a:Int,b:Int,c:Int){
   if(company==null){state.companyQuery=s.toString();state.companyOffset=0}
   else{state.topicQuery=s.toString();state.topicOffset=0}
   update()
  }
 })
 if(company!=null){
  val periods=mapOf(0 to "Combined",1 to "All time",2 to "2 years",4 to "1 year",8 to "6 months").filterKeys{p->p==0||company.entries.values.any{it and p!=0}}
  fun select(title:String,items:List<String>,applyValue:(String)->Unit){
   android.app.AlertDialog.Builder(this).setTitle(title).setItems(items.toTypedArray()){_,i->
    applyValue(items[i]);state.topicOffset=0;jobScreen()
   }.show()
  }
  val levels=listOf("All","Easy","Medium","Hard")
  pills(controls,levels+listOf(periods.getValue(state.period)+" ▾","Status · "+state.status+" ▾"),levels.indexOf(state.level).coerceAtLeast(0)){i->
   when(i){
    4->select("Source period",periods.values.toList()){s->state.period=periods.keys.first{periods[it]==s}}
    5->select("Progress",listOf("All","To do","Saved","Solved")){state.status=it}
    else->{state.level=if(i==0)"Any" else levels[i];state.topicOffset=0;jobScreen()}
   }
  }
 }
 add(countLabel,controls)
 root.removeView(scroll);root.addView(controls)
 root.addView(list,LinearLayout.LayoutParams(-1,0,1f))
 if(company==null)nav(3)
 list.setOnItemClickListener{_,_,i,_->
  val k=rows[i]
  if(company==null){
   state.companyOffset=list.firstVisiblePosition
   prefs.edit().putLong("recent."+jobs.companies[k].key,System.currentTimeMillis()).apply()
   state.select(jobs.companies[k]);jobScreen()
  }else{
   state.topicOffset=list.firstVisiblePosition
   details(Entry(numbers[k],k,titles[k]))
  }
 }
 update()
}
