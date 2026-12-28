package algo

import android.graphics.*
import android.graphics.drawable.GradientDrawable
import android.view.*
import android.widget.*

val Main.lineColor get()=c(if(dark)"33454B" else "E5E0D8")
val Main.soft get()=c(if(dark)"1E2B31" else "F2EFE9")
val Main.blue get()=c(if(dark)"92B8FF" else "0046C7")
val Main.selectedBg get()=c(if(dark)"132B51" else "DBEAFE")
val Main.greenBg get()=c(if(dark)"133F36" else "D1FAE5")
val Main.amberBg get()=c(if(dark)"493313" else "FEF3C7")
val Main.amber get()=c(if(dark)"FFCD75" else "984200")
fun Main.outline(fill:Int=card,stroke:Int=lineColor,r:Int=19)=shape(fill,r).apply{setStroke(dp(if(stroke==blue)2 else 1).coerceAtLeast(1),stroke)}
fun Main.surface(fill:Int=card,border:Int=lineColor,p:Int=11)=box().apply{
 background=outline(fill,border);setPadding(dp(p),dp(p),dp(p),dp(p));elevation=dp(2).toFloat()
}
fun Main.small(s:String,fg:Int=muted,size:Int=12)=label(s,size,fg,true).apply{
 typeface=Typeface.create("monospace",Typeface.BOLD)
}
fun Main.chip(s:String,bg:Int=greenBg,fg:Int=teal)=small(s,fg).apply{
 gravity=Gravity.CENTER;background=shape(bg,13);setPadding(dp(10),dp(5),dp(10),dp(5))
}
fun Main.meter(done:Int,total:Int,fg:Int=teal)=object:View(this){
 val pen=Paint(Paint.ANTI_ALIAS_FLAG)
 override fun onDraw(g:Canvas){
  val r=height/2f
  pen.color=lineColor;g.drawRoundRect(0f,0f,width.toFloat(),height.toFloat(),r,r,pen)
  pen.color=fg;g.drawRoundRect(0f,0f,width*(done.toFloat()/total.coerceAtLeast(1)).coerceIn(0f,1f),height.toFloat(),r,r,pen)
 }
}
fun Main.cta(s:String,onTap:()->Unit)=btn(s,pine,Color.WHITE,onTap).apply{minHeight=dp(51);elevation=dp(2).toFloat()}
fun Main.searchStyle(input:EditText){
 input.background=outline();input.setPadding(dp(16),dp(11),dp(16),dp(11));input.textSize=15f
}
fun Main.settingButton(action:()->Unit)=btn("☷",card,ink,action).apply{
 contentDescription="Settings and sharing";textSize=23f
}
fun Main.markView(size:Int)=ImageView(this).apply{
 setImageResource(resources.getIdentifier("mark","drawable",packageName))
 contentDescription="LogicGate";layoutParams=LinearLayout.LayoutParams(dp(size),dp(size))
}
fun Main.showSplash(){
 val view=box().apply{gravity=Gravity.CENTER;setBackgroundColor(paper)}
 view.addView(markView(82));view.addView(label("LogicGate",32,ink,true))
 view.addView(label("Zero Coding. Pure Logic.",15,teal,true))
 setContentView(view)
 view.postDelayed({
  if(!isFinishing&&!isDestroyed){
   if(lessons.isEmpty())assets.open("boards.tsv").bufferedReader().useLines{loadLessons(it)}
   loadScores()
   if(prefs.contains("welcome"))home() else intro()
  }
 },if(prefs.getBoolean("still",false))0L else 480L)
}
fun Main.brandHeader(selected:Int)=titleBar(selected)
fun Main.nav(selected:Int)=navigation(selected)
fun Main.routes():Unit=worlds()
fun Main.settings(up:()->Unit):Unit=preferencesPage(up)
fun Main.metric(title:String,value:String,fill:Int=card,fg:Int=ink)=surface(fill,p=7).apply{addView(label(title,12,muted,true));addView(small(value,fg,16))}
