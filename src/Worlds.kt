package algo
import android.graphics.*
import android.view.*
import android.widget.*
import java.time.LocalDate

val Main.cobalt get()=c("0046C7")
val Main.aqua get()=c(if(dark)"174743" else "D7F4EF")
fun Main.art(name:String,h:Int,fit:Boolean=false)=ImageView(this).apply{
 val id=resources.getIdentifier(name,"drawable",packageName)
 if(id!=0)setImageResource(id)
 scaleType=if(fit)ImageView.ScaleType.FIT_CENTER else ImageView.ScaleType.CENTER_CROP
 background=shape(soft,20);clipToOutline=true
 layoutParams=LinearLayout.LayoutParams(-1,dp(h))
}
fun Main.action(s:String,color:Int=pine,fg:Int=Color.WHITE,tap:()->Unit)=btn(s,color,fg,tap).apply{
 background=shape(color,32);minHeight=dp(52)
}
fun Main.titleBar(which:Int,skip:(()->Unit)?=null){
 val bar=root.getChildAt(0) as LinearLayout
 bar.removeAllViews()
 bar.addView(markView(33))
 bar.addView(label("LogicGate",17,ink,true),LinearLayout.LayoutParams(0,-2,1f))
 if(skip!=null)bar.addView(btn("Skip Intro",paper,muted,skip))
 else{
  val days=if(LocalDate.now().toEpochDay()-num("day")<=1) num("streak") else 0
  if(resources.displayMetrics.widthPixels>=dp(350))bar.addView(chip("♨ $days",amberBg,amber).apply{contentDescription="$days day streak"})
  bar.addView(chip("ϟ ${scores.values.sum()*10}",aqua,teal).apply{contentDescription="${scores.values.sum()*10} experience points"})
  bar.addView(btn("⚙",card,ink){settings{when(which){1->catalog();2->stats();3->routes();else->home()}}}.apply{textSize=21f;contentDescription="Settings and sharing"},dp(44),dp(44))
 }
}
fun Main.navigation(selected:Int){
 val bar=LinearLayout(this).apply{setBackgroundColor(card);setPadding(dp(5),dp(4),dp(5),dp(5))}
 listOf("Home","Routes","Library","Progress").forEachIndexed{i,s->
  val v=box();v.gravity=Gravity.CENTER
  val on=selected==listOf(0,3,1,2)[i]
  val color=if(on)teal else muted
  val icon=object:View(this){
   override fun onDraw(g:Canvas){
    val p=Paint(Paint.ANTI_ALIAS_FLAG).apply{this.color=color;style=Paint.Style.STROKE;strokeWidth=1.8f;strokeCap=Paint.Cap.ROUND;strokeJoin=Paint.Join.ROUND}
    g.save();g.translate(width/2f,height/2f);g.scale(dp(21)/24f,dp(21)/24f);g.translate(-12f,-12f)
    when(i){
     0->g.drawPath(Path().apply{moveTo(3f,10f);lineTo(12f,3f);lineTo(21f,10f);lineTo(21f,21f);lineTo(15f,21f);lineTo(15f,14f);lineTo(9f,14f);lineTo(9f,21f);lineTo(3f,21f);close()},p)
     1->{g.drawCircle(5f,5f,2.2f,p);g.drawCircle(19f,19f,2.2f,p);g.drawPath(Path().apply{moveTo(5f,8f);lineTo(5f,16f);cubicTo(5f,23f,12f,23f,12f,16f);lineTo(12f,8f);cubicTo(12f,1f,19f,1f,19f,8f);lineTo(19f,16f)},p)}
     2->{g.drawRect(2f,5f,22f,20f,p);g.drawLine(12f,5f,12f,20f,p);g.drawLine(5f,9f,9f,9f,p);g.drawLine(15f,9f,19f,9f,p)}
     else->{g.drawPath(Path().apply{moveTo(6f,3f);lineTo(18f,3f);lineTo(18f,9f);cubicTo(18f,18f,6f,18f,6f,9f);close()},p);g.drawLine(12f,16f,12f,21f,p);g.drawLine(8f,21f,16f,21f,p);g.drawArc(1f,4f,10f,12f,90f,180f,false,p);g.drawArc(14f,4f,23f,12f,-90f,180f,false,p)}
    };g.restore()
   }
  }
  if(on)icon.background=shape(aqua,20)
  v.addView(icon,dp(52),dp(29));v.addView(label(s,12,color,true).apply{gravity=Gravity.CENTER})
  v.isFocusable=true;v.isSelected=on;v.setOnClickListener{
   if(job){job=false;premium=false;n=0;t=0;loadScores()}
   when(i){0->home();1->routes();2->catalog();3->stats()}
  }
  bar.addView(v,LinearLayout.LayoutParams(0,-2,1f))
 }
 root.addView(bar)
}
fun Main.welcome(){
 page("LogicGate")
 fun enter(){prefs.edit().putBoolean("welcome",true).apply();home()}
 titleBar(0,::enter)
 add(art("welcome",164),body,dp(164),10)
 fun centered(s:String,z:Int,color:Int,b:Boolean=true){add(label(s,z,color,b).apply{gravity=Gravity.CENTER},gap=0)}
 centered("ZERO CODING. PURE LOGIC.",12,teal)
 centered("Play Games. Think\nLike a Programmer.",28,ink)
 centered("Master real problem-solving through bite-sized visual puzzles. No code required.",15,muted,false)
 val panel=surface()
 panel.addView(small("TRY A 5-SECOND PUZZLE",blue))
 val msg=label("Each number doubles. Can you find the missing number?",15,ink)
 panel.addView(msg)
 val missing=label("?",22,blue,true)
 row(listOf("2","4","?","16").map{
  (if(it=="?")missing else label(it,21,ink,true)).apply{
   gravity=Gravity.CENTER;minHeight=dp(54);background=if(this===missing)outline(selectedBg,blue,14) else shape(soft,14)
  }
 },panel)
 row(listOf(6,8,10).map{x->btn("$x"){
  val ok=x==8
  msg.text=if(ok)"Correct! 4 × 2 = 8." else "Try again. Double four."
  msg.setTextColor(if(ok)teal else amber)
  missing.text=if(ok)"8" else "?"
  missing.background=if(ok)shape(greenBg,14) else outline(selectedBg,blue,14)
 }.apply{textSize=19f}},panel)
 add(panel,gap=14)
 add(action("Get Started   →",tap=::enter),root,gap=10)
}
fun Main.worlds(){
 page("Learning Routes",::home);titleBar(3)
 text("Learning Routes",25,ink,true);text("Choose a world to explore at your own pace.",15,muted)
 val totals=listOf(algo.games.size,extra.ids.size,jobs.ids.size)
 listOf("Logic Valley","Premium Problems","Job Problems").forEachIndexed{i,s->
  val storage=getSharedPreferences(listOf("trail","premium","jobs")[i],0)
  val solved=storage.all.keys.filter{it.startsWith("win:")}.map{it.substringBefore('.')}.distinct().size
  val total=totals[i]
  val col=listOf(pine,c("7333D8"),cobalt)[i]
  val tile=surface(p=8);val frame=FrameLayout(this)
  frame.addView(art("route${i+1}",128),-1,-1)
  frame.addView(chip("%,d problems".format(total)+if(i==2)" · 200 companies" else "",card,ink),FrameLayout.LayoutParams(-2,-2).apply{topMargin=dp(10);leftMargin=dp(10)})
  add(frame,tile,dp(128))
  tile.addView(label(s,21,ink,true))
  tile.addView(label(listOf("General programming logic and problem solving.","Advanced algorithmic thinking and deep challenges.","Company-specific interview preparation.")[i],15,muted))
  tile.addView(small("$solved / $total solved    ·    ${100*solved/total}%",teal))
  add(meter(solved,total,col),tile,dp(7))
  add(action("Enter Route   →",col){when(i){0->switchRoute(false);1->switchRoute(true);else->openJobs()}},tile)
  add(tile,gap=9)
 }
 nav(3)
}
fun Main.valley(focus:Int){
 if(premium){premiumPath(focus);return}
 page("LogicGate");titleBar(0)
 val start=focus/20*20;val end=minOf(start+19,games.lastIndex)
 val current=now.coerceAtMost(games.lastIndex)
 val chapter=surface(p=8)
 chapter.addView(small("LOGIC VALLEY  ·  CHAPTER ${start/20+1}",teal))
 chapter.addView(label(listOf("Number Bridges","River Bend","Pattern Pines","Logic Falls","Summit Trail")[(start/20)%5],20,ink,true))
 chapter.addView(label("${(start..end).count{count(it)>0}} of ${end-start+1} levels completed",14,muted))
 chapter.setOnClickListener{routes()};add(chapter)
 if(start>0)button("↑   Previous chapter"){trail(start-1)}
 val field=FrameLayout(this)
 val step=dp(132)
 fun y(i:Int)=(i-start)*step+step/2
 fun x(i:Int)=listOf(.5f,.32f,.5f,.68f)[i%4]
 field.addView(object:View(this){
  override fun onDraw(g:Canvas){
   val p=Paint(Paint.ANTI_ALIAS_FLAG).apply{style=Paint.Style.STROKE;strokeCap=Paint.Cap.ROUND}
   for(i in start until end){
    val top=y(i).toFloat()
    if(top+step<g.clipBounds.top||top>g.clipBounds.bottom)continue
    if(i%4==1){
     p.pathEffect=null;p.color=aqua;p.strokeWidth=dp(24).toFloat()
     g.drawPath(Path().apply{moveTo(0f,top+dp(36));cubicTo(width*.35f,top+dp(15),width*.5f,top+dp(110),width.toFloat(),top+dp(74))},p)
    }
    p.color=if(i<now)teal else c(if(dark)"465561" else "D6CFC5")
    p.strokeWidth=dp(8).toFloat();p.pathEffect=DashPathEffect(floatArrayOf(dp(12).toFloat(),dp(10).toFloat()),0f)
    g.drawPath(Path().apply{moveTo(width*x(i),top);cubicTo(width*x(i),top+step*.48f,width*x(i+1),top+step*.48f,width*x(i+1),top+step)},p)
   }
  }
 },-1,-1)
 for(i in start..end){
  val full=count(i)==games[i].size;val on=i==now
  val color=when{on->cobalt;full->c("915000");i<now->c("00745B");else->card}
  val mark=btn(when{full->"★";i<now->"✓";else->numbers[i].toString()},color,if(i<=now)Color.WHITE else muted){levelSheet(i)}
  mark.background=outline(color,if(on)blue else if(i<now)color else lineColor,40)
  mark.textSize=if(i<now)24f else 18f;mark.elevation=dp(3).toFloat()
  mark.contentDescription="Level ${numbers[i]}, ${titles[i]}"+if(i>now)", locked" else ""
  fun place(v:View,w:Int,h:Int,offset:Int){
   field.addView(v,FrameLayout.LayoutParams(dp(w),dp(h)).apply{topMargin=y(i)+dp(offset)})
   field.addOnLayoutChangeListener{view,_,_,_,_,_,_,_,_->v.translationX=(view.width*x(i)-dp(w)/2f).coerceIn(0f,maxOf(0f,view.width-dp(w).toFloat()))}
  }
  if(on){place(View(this).apply{background=shape(selectedBg,42)},78,78,-39);place(chip("UP NEXT",cobalt,Color.WHITE),91,25,-65)}
  place(mark,62,62,-31)
  place(label(if(on)titles[i] else "Level ${numbers[i]}",12,ink,true).apply{background=outline();gravity=Gravity.CENTER;maxLines=1;ellipsize=android.text.TextUtils.TruncateAt.END;setPadding(dp(4),0,dp(4),0);setOnClickListener{levelSheet(i)}},if(on)160 else 92,25,39)
 }
 add(field,body,(end-start+1)*step)
 if(end<games.lastIndex)button("Next chapter   ↓"){trail(end+1)}
 add(action(if(now==games.size)"Review Logic Valley" else "Continue Playing  ·  Level ${numbers[current]}   →"){openLevel(current)},root,gap=5)
 nav(0)
 val sc=scroll
 if(focus>start)sc.post{sc.scrollTo(0,(field.top+y(focus)-sc.height/2).coerceAtLeast(0))}
}
fun Main.openLevel(i:Int){details(Entry(numbers[i],i,titles[i]),false)}
fun Main.levelSheet(i:Int){
 val sheet=android.app.Dialog(this)
 val v=surface(p=19)
 v.addView(small("LEVEL ${numbers[i]}    ·    ${count(i)} / ${games[i].size} exercises",teal))
 v.addView(label(titles[i],21,ink,true))
 if(i>now)v.addView(label("Complete level ${numbers[i-1]} to unlock this stop.",15,muted))
 add(action(if(i>now)"Go to current level" else "Open puzzle"){sheet.dismiss();openLevel(minOf(i,now))},v)
 sheet.setContentView(v);sheet.window?.setBackgroundDrawableResource(android.R.color.transparent)
 sheet.window?.setGravity(Gravity.BOTTOM);sheet.show();sheet.window?.setLayout(-1,-2)
}
fun Main.premiumPath(focus:Int){
 page("Premium Problems",{switchRoute(false)})
 val night=c("10162A");val purple=c("7C38EF");val shade=c("201B4D");val honey=c("FFC229")
 root.setBackgroundColor(night);window.decorView.systemUiVisibility=0
 val bar=root.getChildAt(0) as LinearLayout
 (bar.getChildAt(1) as TextView).setTextColor(Color.WHITE)
 (bar.getChildAt(2) as TextView).text="$now/${games.size}"
 val active=now.coerceAtMost(games.lastIndex)
 val hero=surface(shade,purple)
 hero.addView(chip("Advanced Track   ·   ${now*100/games.size}%",purple,Color.WHITE))
 hero.addView(label(titles[active],21,Color.WHITE,true));hero.addView(label(lesson(active).rule,14,c("DCD7F8")))
 row(listOf(action("Challenge",honey,night){practiceFirst=false;choose(active)},action("Practice",night){practiceFirst=true;choose(active)}),hero)
 add(hero,gap=10)
 val start=focus/20*20;val end=minOf(start+19,games.lastIndex)
 if(start>0)add(action("Earlier topics",shade){trail(start-1)})
 var target:View?=null
 for(i in start..end){
  val line=LinearLayout(this);line.gravity=Gravity.CENTER_VERTICAL
  val activeTile=i==now
  val diamond=FrameLayout(this)
  diamond.addView(View(this).apply{rotation=45f;background=outline(if(activeTile)purple else if(i<now)honey else shade,if(i<=now)honey else c("443E68"),13)},FrameLayout.LayoutParams(dp(52),dp(52),Gravity.CENTER))
  diamond.addView(label(if(i<now)"★" else "${i+1}",16,if(i<now)night else Color.WHITE,true).apply{gravity=Gravity.CENTER},-1,-1)
  line.addView(diamond,dp(84),dp(84))
  val v=surface(shade,if(activeTile)purple else c("443E68"),6)
  v.addView(small(when{activeTile->"CURRENT CHALLENGE";i<now->if(count(i)==3)"MASTERED" else "SOLVED";else->"LOCKED  ·  #${numbers[i]}"},if(i<=now)honey else c("B4AECF"),11))
  v.addView(label(titles[i],16,Color.WHITE,true))
  line.addView(v,LinearLayout.LayoutParams(0,-2,1f))
  line.setOnClickListener{levelSheet(i)};add(line)
  if(i==focus)target=line
 }
 if(end<games.lastIndex)add(action("More topics",shade){trail(end+1)})
 val next=minOf(games.size,(now/5+1)*5)
 add(chip(if(now==games.size)"All topics solved" else "◇  Milestone    ·    ${next-now} more to reach $next",shade,honey),root,dp(46))
 nav(0)
 val sc=scroll;if(focus-start>=4)sc.post{target?.let{sc.scrollTo(0,(it.top-sc.height/2).coerceAtLeast(0))}}
}
