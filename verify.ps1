$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
Add-Type -AssemblyName System.IO.Compression.FileSystem
$bt="$env:ANDROID_HOME\build-tools\37.0.0"
function Read-Signer($name){
 $digest=java -Xmx96m -XX:+UseSerialGC -jar "$bt\lib\apksigner.jar" verify --print-certs $name | Select-String 'certificate SHA-256 digest'
 if(!$digest -or $LASTEXITCODE){throw 'Signature check failed'}
 "$digest"
}
$current=Read-Signer 'LogicGate.apk'
if(Test-Path 'LogicGate-v0.7.apk'){
 if((Read-Signer 'LogicGate-v0.7.apk') -ne $current){throw 'Different signer'}
 Write-Output 'Upgrade certificate matches 0.7.'
}else{Write-Warning 'No prior APK. Upgrade comparison skipped.'}
& "$bt\zipalign.exe" -c 4 LogicGate.apk
if($LASTEXITCODE){throw 'Alignment mismatch'}
$zip=[IO.Compression.ZipFile]::OpenRead("$PWD\LogicGate.apk")
try{
 foreach($asset in 'catalog.tsv','boards.tsv','premium.tsv','premium-boards.tsv','jobs.tsv','job-boards.tsv','job-companies.tsv'){
  $lineReader=[IO.StreamReader]::new($zip.GetEntry("assets/$asset").Open())
  if($lineReader.ReadToEnd() -cne (Get-Content "assets/$asset" -Encoding UTF8 -Raw)){throw "Pack mismatch $asset"}
  $lineReader.Dispose()
 }
 foreach($e in $zip.Entries){
  $stream=$e.Open()
  $mem=[IO.MemoryStream]::new();$stream.CopyTo($mem);$stream.Dispose()
  $raw=[Text.Encoding]::ASCII.GetString($mem.ToArray()).Replace([string][char]0,'')
  if($raw -match 'leetcode|android.intent.action.VIEW|android.permission.INTERNET'){throw "External navigation found $($e.FullName)"}
  $mem.Dispose()
 }
 Write-Output 'Verified signature, alignment, pack integrity, no LeetCode strings, web intents or network permission.'
}finally{$zip.Dispose()}


