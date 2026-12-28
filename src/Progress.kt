package algo

import android.graphics.*
import android.view.*
import android.widget.*
import java.time.LocalDate

fun Main.dashboard(){
 page("LogicGate",::home);titleBar(2)
 text("Your Progress",25,ink,true)
 text("$routeName   ·   Saved privately on this device.",14,muted)
 val moves=num("moves");val accuracy=if(moves>0)100*(moves-num("errors"))/moves else 0
 val mastered=games.indices.count{count(it)==games[it].size}
 val metrics=surface()
 val ring=FrameLayout(this)
 ring.addView(object:View(this){
  override fun onDraw(canvas:Canvas){
   val p=Paint(Paint.ANTI_ALIAS_FLAG).apply{style=Paint.Style.STROKE;strokeCap=Paint.Cap.ROUND;strokeWidth=dp(9).toFloat();color=lineColor}
   val radius=minOf(width,height)/2f-dp(8)
   canvas.drawCircle(width/2f,height/2f,radius,p);p.color=teal
   canvas.drawArc(width/2f-radius,height/2f-radius,width/2f+radius,height/2f+radius,-90f,3.6f*accuracy,false,p)
  }
 },-1,-1)
 ring.addView(label((if(moves==0)"—" else "$accuracy%")+"\nAccuracy",14,ink,true).apply{gravity=Gravity.CENTER},-1,-1)
 val info=LinearLayout(this);info.gravity=Gravity.CENTER_VERTICAL;info.addView(ring,dp(106),dp(106))
 val right=box();val seconds=num("time")
 right.addView(label("$now solved   ·   $mastered mastered",15,ink,true))
 right.addView(label("${scores.values.sum()*10} XP   ·   ${seconds/3600}h ${seconds%3600/60}m",14,teal,true))
 right.addView(label("${scores.size} exercises",14,muted))
 info.addView(right,LinearLayout.LayoutParams(0,-2,1f));metrics.addView(info);add(metrics)
 add(action("View Solved Problems   →"){solvedPage{stats()}})
 val insights=surface()
 insights.addView(label("Topic Insights",18,ink,true))
 val grouped=scores.entries.groupBy{topic(titles[it.key.substringBefore('.').toInt()])}
 val ranks=grouped.map{(k,v)->k to 100*v.sumOf{it.value}/(3*v.size)}.sortedByDescending{it.second}
 if(ranks.isEmpty())insights.addView(label("Finish a challenge to see your topic strengths.",15,muted))
 else{
  insights.addView(label("Stars earned on completed exercises",13,muted))
  listOf(ranks.first(),ranks.last()).distinct().forEachIndexed{j,(k,rate)->
   insights.addView(label(topics[k]+if(j==0)"   ·   $rate%" else "   ·   $rate% to review",15,ink,true))
   add(meter(rate,100,if(j==0)teal else amber),insights,dp(8))
  }
  val slot=grouped.getValue(ranks.last().first).minBy{it.value}.key.substringBefore('.').toInt()
  add(action("Review   ·   ${titles[slot]}   →",selectedBg,blue){openLevel(slot)},insights)
 }
 add(insights)
 text("Achievements",19,ink,true)
 val streak=if(LocalDate.now().toEpochDay()-num("day")<=1)num("streak") else 0
 val badges=listOf("7-Day Streak" to (num("longest")>=7),"100 Solved" to (now>=100),"Zero Hints" to (num("cleanRun")>0||scores.isNotEmpty()&&num("hints")==0),"First Spark" to (now>0),"Perfect Round" to (3 in scores.values),"Full Mastery" to (mastered>0),"Curious Thinker" to (now>=10),"Valley Crown" to (now==games.size))
 for(group in badges.chunked(3))row(group.map{(title,on)->label((if(on)"★" else "◇")+"\n$title",13,if(on)teal else muted,true).apply{background=outline(if(on)greenBg else card);gravity=Gravity.CENTER;minHeight=dp(76)}})
 text("Streak $streak days   ·   Best ${num("longest")} days",14,teal,true)
 text("$moves moves    ·    ${num("errors")} mistakes    ·    ${num("hints")} hints",14,muted)
 button("Settings & Sharing"){settings(::stats)}
 nav(2)
}
fun Main.preferencesPage(up:()->Unit){
 page("Settings & Sharing",up)
 val title=LinearLayout(this).apply{gravity=Gravity.CENTER_VERTICAL;setPadding(dp(16),dp(14),dp(16),dp(14));background=outline()}
 title.addView(markView(45));title.addView(label("LogicGate",22,ink,true));add(title)
 add(small("APPEARANCE & ACCESSIBILITY"))
 val v=surface()
 fun toggle(name:String,key:String){
  val control=Switch(this).apply{
   text=name;setTextColor(ink);textSize=16f;minHeight=dp(54);isChecked=prefs.getBoolean(key,false)
   setOnCheckedChangeListener{_,on->prefs.edit().putBoolean(key,on).apply();preferencesPage(up)}
  }
  add(control,v)
 }
 toggle("Dark Mode","night");toggle("Reduce Animations","still")
 val options=listOf("Compact","Standard","Large")
 add(btn("Text Size      ·      "+options[prefs.getInt("fontChoice",1).coerceIn(0,2)],soft,ink){
  android.app.AlertDialog.Builder(this).setTitle("Text Size").setItems(options.toTypedArray()){_,i->
   prefs.edit().putInt("fontChoice",i).apply();preferencesPage(up)
  }.show()
 },v);add(v)
 add(small("OFFLINE & SHARING"))
 val data=surface();data.addView(label("100% Offline Storage",18,teal,true))
 data.addView(label("Your progress, bookmarks and personal notes stay on this device.",15,muted))
 data.addView(small("Installer   %.1f MB".format(java.io.File(applicationInfo.sourceDir).length()/1000000.0)))
 add(action("Share LogicGate APK Directly"){share()},data)
 data.addView(label("Only the installer is shared.",13,muted));add(data)
 button("About LogicGate"){about{preferencesPage(up)}}
}
