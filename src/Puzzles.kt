package algo
import android.graphics.*
import android.view.*
import android.widget.*

fun Main.tiles(values:List<String>,parent:LinearLayout=body,selected:Set<Int> = emptySet(),cols:Int=5,click:((Int)->Unit)?=null){
 values.indices.chunked(cols).forEach{group->
  row(group.map{i->
   val on=i in selected
   label(values[i],if(cols>=6)16 else 19,if(on)Color.WHITE else ink,true).apply{
    minHeight=dp(if(cols>=6)42 else 50);gravity=Gravity.CENTER;background=if(on)shape(cobalt,12) else outline(soft,lineColor,12)
    if(click!=null){isFocusable=true;setOnClickListener{click(i)}}
   }
  },parent)
 }
}
fun Main.treeView(nodes:List<String>,v:LinearLayout){
 val frame=FrameLayout(this)
 frame.addView(object:View(this){
  override fun onDraw(canvas:Canvas){
   val p=Paint(Paint.ANTI_ALIAS_FLAG).apply{color=muted;strokeWidth=dp(2).toFloat()}
   for(x in listOf(.27f,.73f))canvas.drawLine(width*.5f,dp(27).toFloat(),width*x,dp(97).toFloat(),p)
  }
 },-1,-1)
 nodes.take(3).forEachIndexed{i,s->
  val node=label(s,18,if(i==0)Color.WHITE else ink,true).apply{gravity=Gravity.CENTER;background=shape(listOf(pine,greenBg,soft)[i],28)}
  frame.addView(node,FrameLayout.LayoutParams(dp(51),dp(51)).apply{topMargin=dp(if(i==0)1 else 70)})
  frame.addOnLayoutChangeListener{f,_,_,_,_,_,_,_,_->node.translationX=f.width*listOf(.5f,.27f,.73f)[i]-dp(25).toFloat()}
 }
 add(frame,v,dp(124))
}
fun Main.visualBoard(m:Move,parent:LinearLayout=body,slot:Int=n){
 val raw=m.board.trim();val kind=topic(titles[slot]);val flat=raw.filterNot{it.isWhitespace()}
 val rule=m.task.lowercase()
 val matrix=raw.split('/')
 when{
  slot==0&&!premium&&t==0&&raw.startsWith("Target")->{
   val board=pairBoard(m)
   parent.addView(chip("TARGET   ${board.goal}",selectedBg,blue))
   tiles(board.values.map{it.toString()},parent,cols=4)
  }
  slot==0&&!premium&&t==0&&raw.contains("\nTarget")->{
   parent.addView(chip("TARGET   "+raw.substringAfter("Target").trim(),selectedBg,blue))
   raw.substringBefore('\n').trim().split(Regex("""\s+""")).withIndex().toList().chunked(4).forEach{group->
    row(group.map{(i,x)->box().apply{
     add(label(x,20,ink,true).apply{gravity=Gravity.CENTER;background=outline(soft)},this,dp(50))
     add(label("Pos ${i+1}",12,muted,true).apply{gravity=Gravity.CENTER},this,gap=0)
    }},parent)
   }
  }
  kind==2&&raw.matches(Regex("""\d/\d\d"""))&&rule.contains("root")->treeView(raw.replace("/","").letterTiles(),parent)
  (kind==7||rule.contains("row"))&&matrix.size in 2..5&&matrix.all{it.length==matrix[0].length&&it.length in 2..6&&it.all{c->c.isLetterOrDigit()}}->matrix.forEach{tiles(it.letterTiles(),parent,cols=it.length)}
  kind==6&&rule.contains("stack")&&rule.contains("bottom")&&raw.matches(Regex("[0-9]{2,8}"))->
   raw.reversed().forEachIndexed{i,x->add(chip("$x"+if(i==0)"    TOP" else "",if(i==0)selectedBg else soft,ink),parent,dp(38))}
  flat.matches(Regex("[A-Za-z]{2,16}"))->tiles(flat.letterTiles(),parent,cols=if(flat.length==7)7 else 6)
  raw.matches(Regex("[0-9]{3,12}"))&&(kind==0||rule.contains("digits")||rule.contains("each digit")||rule.contains("sequence"))->tiles(raw.letterTiles(),parent,cols=6)
  raw.matches(Regex("""-?\d+(\s+-?\d+){1,11}"""))->tiles(raw.split(Regex("""\s+""")),parent,cols=4)
  else->add(label(raw.readableBoard(),18,ink,true).apply{gravity=Gravity.CENTER;setPadding(dp(9),dp(14),dp(9),dp(14));background=outline(soft)},parent)
 }
}
fun Main.lab(){
 page("Puzzle Interfaces",::catalog)
 val a=surface();a.addView(small("STRING PUZZLE     ·     LETTER BLOCKS",teal));a.addView(label("Match the outer letters to check if the word reads the same backwards.",15))
 val letters=box();a.addView(letters);val feedback=label("Tap the first R, then the last R.",14,teal,true);a.addView(feedback)
 var depth=0;var first=-1
 fun drawWord(){
  letters.removeAllViews()
  tiles("RACECAR".letterTiles(),letters,(0 until 7).filter{it<depth||it>6-depth||it==first}.toSet(),7){i->
   when{
    depth==3->{depth=0;first=-1;feedback.text="Start at either end."}
    i!=depth&&i!=6-depth->feedback.text="Start with the two outermost unmatched letters."
    first<0->{first=i;feedback.text="Now tap the matching letter at the other end."}
    first!=i->{depth++;first=-1;feedback.text=if(depth==3)"Palindrome! Tap any tile to restart." else "Match the next pair."}
   };drawWord()
  }
 }
 drawWord();add(a)
 val b=surface();b.addView(small("TREE PUZZLE     ·     HIERARCHY",teal));treeView(listOf("8","3","10"),b)
 val result=label("Which child is greater than 8?",15);b.addView(result)
 row(listOf(3,10).map{x->btn("$x"){result.text=if(x>8)"Correct. 10 is on the right." else "3 is smaller than 8. Try again."}},b);add(b)
 val s=surface();s.addView(small("STACK PUZZLE     ·     LAST IN, FIRST OUT",teal))
 val stack=mutableListOf(12,24);val area=box();s.addView(area)
 fun drawStack(){area.removeAllViews();if(stack.isEmpty())area.addView(label("Empty stack"))
  stack.reversed().forEachIndexed{i,x->add(chip("$x"+if(i==0)"  (Top)" else "",if(i==0)cobalt else soft,if(i==0)Color.WHITE else ink),area,dp(37))}
 }
 drawStack();row(listOf(action("Push"){if(stack.size<6)stack.add(12*(stack.size+1));drawStack()},btn("Pop"){if(stack.isNotEmpty())stack.removeAt(stack.lastIndex);drawStack()}),s);add(s)
 val grid=surface();grid.addView(small("MATRIX PUZZLE     ·     ROWS",teal))
 val zone=box();grid.addView(zone);val total=label("",16);grid.addView(total)
 fun drawGrid(r:Int){
  zone.removeAllViews();tiles((1..6).map{it.toString()},zone,(3*r..3*r+2).toSet(),3){drawGrid(it/3)}
  total.text="Row ${r+1} sum = ${6+9*r}. Tap a tile to select its row."
 }
 drawGrid(0);add(grid)
}
fun Main.showHint(){
 guided=true;stage=minOf(5,stage+1);hints++
 val m=game.steps[index]
 note=when(stage){
  1->m.clue
  2->game.logic
  3->"The answer uses ${m.answers.first().length} characters. "+m.clue
  4->"Begin with ${m.answers.first().first()}. "+m.clue
  else->"Try ${m.answers.first()}."
 }
 play()
}
fun Main.pairGame(m:Move){
 val problem=pairBoard(m)
 val goal=problem.goal
 val top=root.getChildAt(0) as LinearLayout
 top.removeViewAt(2)
 val mode=top.getChildAt(1) as TextView
 top.addView(btn(if(guided)"Hint  $stage/5" else "Hint",amberBg,amber){
  if(guided)showHint() else android.app.AlertDialog.Builder(this).setTitle("Switch to practice?")
   .setMessage("Hints let you keep playing without earning stars this round.")
   .setPositiveButton("Show hint"){_,_->showHint()}.setNegativeButton("Cancel",null).show()
 }.apply{minHeight=dp(40)})
 add(meter(index+1,game.steps.size),body,dp(6))
 val cardBox=surface()
 cardBox.addView(small("YOUR GOAL",teal))
 cardBox.addView(label("Pick two numbers that add up to $goal",20,ink,true))
 cardBox.addView(chip("TARGET   $goal",selectedBg,blue));add(cardBox)
 add(small("AVAILABLE NUMBERS     ·     TAP TWO"))
 val numbersBox=box();add(numbersBox)
 val answer=surface(soft);answer.addView(small("YOUR ANSWER"))
 val equation=LinearLayout(this).apply{gravity=Gravity.CENTER}
 fun operand()=label("?",20,blue,true).apply{gravity=Gravity.CENTER;background=outline(card,blue,14)}
 val left=operand();val right=operand();val result=operand()
 for(v in listOf(left,label("+",18,ink,true),right,label("=",18,ink,true),result)){
  equation.addView(v,if(v==left||v==right||v==result)LinearLayout.LayoutParams(0,dp(54),1f) else LinearLayout.LayoutParams(-2,-2))
 }
 add(equation,answer)
 val guide=label("",15,amber,true).apply{background=outline(amberBg,amber);setPadding(dp(12),dp(12),dp(12),dp(12))}
 val check=action("Check Answer"){if(typed.length==2)checkMove(typed)}
  val keys=mutableListOf<TextView>()
 val descriptions=mutableListOf<TextView>()
 fun paint(){
  mode.text=if(guided)"Practice  ·  1 of ${game.steps.size}" else "Challenge  ·  ${3-errors} lives"
  val next=if(stage>=3)problem.match(typed) else null
  keys.forEachIndexed{i,tile->
   val on=('1'+i) in typed
   tile.isSelected=on;tile.background=when{on->shape(cobalt,15);next==i->outline(amberBg,amber);else->outline()}
   tile.setTextColor(when{on->Color.WHITE;next==i->amber;else->ink})
   descriptions[i].text=when{on->"Selected";next==i->"Hint";else->"Pos ${i+1}"}
   tile.contentDescription="Position ${i+1}, ${problem.values[i]}"+if(on)", selected" else ""
  }
  val values=typed.map{problem.values[it.digitToInt()-1].toString()}
  left.text=values.getOrNull(0)?:"?";right.text=values.getOrNull(1)?:"?"
  result.text=if(typed.length==2)problem.total(typed).toString() else goal.toString()
  result.background=shape(selectedBg,14)
  check.isEnabled=typed.length==2;check.alpha=if(check.isEnabled)1f else .42f
  guide.visibility=if(stage>0)View.VISIBLE else View.GONE
  guide.text=if(stage>0){
   val first=problem.values[typed.firstOrNull()?.digitToInt()?.minus(1)?: (m.answers.first()[0].digitToInt()-1)]
   val hint=when(stage){
    1->"Start with one number. Tap it again to undo."
    2->"Subtract the first number from $goal to find its partner."
    3->if(typed.isEmpty())"Try starting with $first." else if(next==null)"There is no matching tile for $first. Choose a different number." else "With $first, look for ${goal-first}."
    4->"Try ${problem.values[m.answers.first()[0].digitToInt()-1]} as your first tile."
    else->m.answers.first().map{problem.values[it.digitToInt()-1]}.joinToString(" + ")+" = $goal"
   }
   "Hint $stage of 5\n$hint"
  }else ""
 }
 fun select(i:Int){
  val key='1'+i
  if(key in typed)typed=typed.replace(key.toString(),"") else if(typed.length<2)typed+=key
  note="";paint()
 }
 problem.values.indices.chunked(4).forEach{part->
  row(part.map{i->
   val v=box()
   val tile=btn(problem.values[i].toString()){select(i)}.apply{textSize=21f;minHeight=dp(58)}
   keys.add(tile);v.addView(tile,LinearLayout.LayoutParams(-1,-2))
   val caption=label("Pos ${i+1}",11,muted,true).apply{gravity=Gravity.CENTER}
   descriptions.add(caption);v.addView(caption);v
  },numbersBox)
 }
 row(listOf(btn("Undo"){typed=typed.dropLast(1);note="";paint()},btn("Reset"){typed="";note="";paint()}),answer)
 add(guide);add(answer)
 if(guided)button("Fresh challenge"){start(false)}
 add(check,root,gap=8);paint()
}
