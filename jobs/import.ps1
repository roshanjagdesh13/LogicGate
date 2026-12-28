param([Parameter(Mandatory=$true)][string]$Archive)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip=[IO.Compression.ZipFile]::OpenRead((Resolve-Path -LiteralPath $Archive).Path)
try{
 $files=@($zip.Entries | Where-Object { $_.Name -like '*.csv' -and $_.FullName -notlike '__MACOSX/*' })
 if(!$files.Count){throw 'No CSV entries'}
 $rows=foreach($file in $files){
  if($file.Length -gt 16MB){throw "Unexpected size $($file.Name)"}
  $r=[IO.StreamReader]::new($file.Open(),[Text.UTF8Encoding]::new($false,$true))
  try{$content=$r.ReadToEnd()}finally{$r.Dispose()}
  [PSCustomObject]@{name=$file.Name;csv=$content}
 }
 [IO.File]::WriteAllText("$PSScriptRoot/../build/jobs-input.json",(ConvertTo-Json -InputObject @($rows) -Compress),[Text.UTF8Encoding]::new($false))
}finally{$zip.Dispose()}
node "$PSScriptRoot/import.cjs" "$PSScriptRoot/../build/jobs-input.json"
if($LASTEXITCODE){throw 'Job list validation failed'}
