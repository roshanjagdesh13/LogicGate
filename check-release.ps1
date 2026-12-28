$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
Add-Type -AssemblyName System.IO.Compression.FileSystem
$bt="$env:ANDROID_HOME\build-tools\37.0.0"
$apk='LogicGate.apk'
$badging=(& "$bt\aapt.exe" dump badging $apk) -join "`n"
if($LASTEXITCODE -or !$badging.Contains("package: name='studio.logictrail.algo' versionCode='11' versionName='1.1'") -or !$badging.Contains("application-label:'LogicGate'") -or !$badging.Contains("launchable-activity: name='algo.Main'")){throw 'Package identity invalid'}
$zip=[IO.Compression.ZipFile]::OpenRead("$PWD\$apk")
function Read-ArchiveBytes($file,$key){
 $s=$file.GetEntry($key).Open()
 $buffer=[IO.MemoryStream]::new()
 try{$s.CopyTo($buffer);return ,$buffer.ToArray()}finally{$s.Dispose();$buffer.Dispose()}
}
try{
 $dex=[Text.Encoding]::UTF8.GetString((Read-ArchiveBytes $zip 'classes.dex'))
 foreach($text in 'LogicGate.apk','LogicGate for Android','About LogicGate','content://studio.logictrail.algo.share/LogicGate.apk','Settings & Sharing','Zero Coding. Pure Logic.','win:','board','trail','premium','jobs','note.'){
  if(!$dex.Contains($text)){throw "Missing $text"}
 }
 if($dex -cmatch '\bAlgo\b'){throw 'Legacy display name in code'}
 if($dex -match 'LogicGate[- ]+v?\d+\.\d+|Version 2\.0\.0'){throw 'Version shown with app name'}
 foreach($text in 'Congratulations! You solved it!','Correct!','Incorrect answer','Next Step','Try Again','Saved to Solved on this device.','View Solved Problems','solvedAt.','Search solved problems','Puzzle Interfaces','Company Prep','Continue Preparation','Practice Mode','Your Progress'){
  if(!$dex.Contains($text)){throw "Missing screen text $text"}
 }
 foreach($asset in 'welcome','route1','route2','route3','reward','brand_apple','brand_amazon','brand_facebook','brand_google','brand_netflix','brand_nvidia','brand_microsoft','brand_spotify','company','mark','monogram','launcher'){
  if(!($zip.Entries | Where-Object {$_.Name -eq "$asset.png" -or $_.Name -eq "$asset.xml"})){throw "Missing illustration or logo $asset"}
 }
 Write-Output 'PASS name-only branding, Solved screen references, illustrations and company graphics'
 if(Test-Path 'LogicGate-v0.7.apk'){
  $prior=[IO.Compression.ZipFile]::OpenRead("$PWD\LogicGate-v0.7.apk")
  try{
   $matched=0
   foreach($e in $prior.Entries | Where-Object { $_.FullName.StartsWith('assets/') -and $_.Name }){
    $key=$e.FullName
    if([Convert]::ToBase64String((Read-ArchiveBytes $zip $key)) -cne [Convert]::ToBase64String((Read-ArchiveBytes $prior $key))){throw "Changes to prior data $key"}
    $matched++
   }
   if($matched -ne 7){throw "Unexpected asset count $matched"}
   Write-Output "PASS all $matched v0.7 game assets byte-identical"
  }finally{$prior.Dispose()}
 }
 Write-Output 'PASS LogicGate launcher, application ID, version, sharing and stored progress references'
}finally{$zip.Dispose()}
