param([Parameter(Mandatory=$true)][string]$Archive)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$expected=[Collections.Generic.HashSet[string]]::new()
$tags=@('alltime','2year','1year','6months')
foreach($line in Get-Content "$PSScriptRoot/../assets/job-companies.tsv"){
 $parts=$line.Split([char]9)
 foreach($entry in $parts[1..($parts.Length-1)]){
  $number,$mask=$entry.Split(':')
  foreach($k in 0..3){
   if(([int]$mask -band (1 -shl $k)) -ne 0){
    if(!$expected.Add("$($parts[0])_$($tags[$k]).csv/$number")){throw "Duplicate $entry"}
   }
  }
 }
}
$archiveFile=[IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $Archive).Path)
$records=0
try{
 foreach($file in $archiveFile.Entries){
  if($file.Name -notlike '*.csv'){continue}
  $r=[IO.StreamReader]::new($file.Open())
  try{$rows=$r.ReadToEnd() | ConvertFrom-Csv}finally{$r.Dispose()}
  foreach($row in $rows){
   $key="$($file.Name)/$($row.ID)"
   if(!$expected.Remove($key)){throw "Unmatched or duplicate row $key"}
   $records++
  }
 }
}finally{$archiveFile.Dispose()}
if($expected.Count -or $records -ne 20453){throw "Unmatched $($expected.Count) records"}
Write-Output "PASS independent archive comparison $records rows and zero differences"
