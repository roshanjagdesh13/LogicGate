package algo

import android.content.*
import android.database.MatrixCursor
import android.net.Uri
import android.os.ParcelFileDescriptor
import android.provider.OpenableColumns
import java.io.File
import java.io.FileNotFoundException

// Only the installed base APK is exposed. No user-controlled file paths.
class ShareApk:ContentProvider(){
 companion object{
  val uri:Uri=Uri.parse("content://studio.logictrail.algo.share/LogicGate.apk")
  const val MIME="application/vnd.android.package-archive"
 }
 override fun onCreate()=true
 private fun apk(u:Uri):File{
  if(u!=uri)throw FileNotFoundException()
  return File(requireNotNull(context).applicationInfo.sourceDir)
 }
 override fun openFile(uri:Uri,mode:String):ParcelFileDescriptor{
  if(mode!="r")throw FileNotFoundException()
  return ParcelFileDescriptor.open(apk(uri),ParcelFileDescriptor.MODE_READ_ONLY)
 }
 override fun getType(u:Uri)=if(u==uri)MIME else null
 override fun query(u:Uri,p:Array<out String>?,selection:String?,args:Array<out String>?,order:String?):MatrixCursor{
  val file=apk(u)
  val columns=p?:arrayOf(OpenableColumns.DISPLAY_NAME,OpenableColumns.SIZE)
  val result=MatrixCursor(columns)
  val row=result.newRow()
  for(col in columns) row.add(when(col){
   OpenableColumns.DISPLAY_NAME->"LogicGate.apk"
   OpenableColumns.SIZE->file.length()
   else->null
  })
  return result
 }
 override fun delete(u:Uri,s:String?,args:Array<out String>?)=0
 override fun insert(u:Uri,v:ContentValues?):Uri?=null
 override fun update(u:Uri,v:ContentValues?,s:String?,args:Array<out String>?)=0
}
