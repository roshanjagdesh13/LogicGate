$ErrorActionPreference='Stop'
Set-Location $PSScriptRoot
$bt="$env:ANDROID_HOME\build-tools\37.0.0"
$android="$env:ANDROID_HOME\platforms\android-36\android.jar"
$stdlib=(Get-Item "$HOME\.gradle\wrapper\dists\gradle-9.5.0-bin\*\*\lib\kotlin-stdlib-2.3.20.jar" | Select-Object -First 1)
$lib=$stdlib.DirectoryName
New-Item -Force -ItemType Directory build | Out-Null
function CheckExit { if($LASTEXITCODE){throw "Build failed ($LASTEXITCODE)"} }
node generate.cjs
CheckExit
node premium.cjs
CheckExit
node jobs/generate.cjs
CheckExit
node premium-audit.cjs
CheckExit
node audit.cjs
CheckExit
node release-audit.cjs
CheckExit
java -Xms24m -Xmx416m -XX:ActiveProcessorCount=2 -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -XX:ReservedCodeCacheSize=64m -cp "$lib\*" org.jetbrains.kotlin.cli.jvm.K2JVMCompiler -no-stdlib -no-reflect -jvm-target 1.8 -classpath "$stdlib;$android" src tests -d build/code.jar
CheckExit
java -Xms24m -Xmx416m -XX:ActiveProcessorCount=2 -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -XX:ReservedCodeCacheSize=64m -cp "build/code.jar;$stdlib" algo.TestsKt
CheckExit
& "$bt\aapt2.exe" compile --dir res -o build/res.zip
CheckExit
& "$bt\aapt2.exe" link -A assets -I $android --manifest AndroidManifest.xml -o build/raw.apk build/res.zip
CheckExit
java -Xms24m -Xmx416m -XX:ActiveProcessorCount=2 -XX:+UseSerialGC -XX:TieredStopAtLevel=1 -XX:ReservedCodeCacheSize=64m -cp "$bt\lib\d8.jar" com.android.tools.r8.D8 --release --lib $android --min-api 26 --output build build/code.jar "$stdlib"
CheckExit
jar uf build/raw.apk -C build classes.dex
CheckExit
& "$bt\zipalign.exe" -f 4 build/raw.apk build/aligned.apk
CheckExit
if(!(Test-Path build/test.jks)){keytool -genkeypair -keystore build/test.jks -storepass android -keypass android -alias logicgate -dname "CN=LogicGate Development" -keyalg RSA -validity 10000; CheckExit}
java -Xmx96m -XX:+UseSerialGC -jar "$bt\lib\apksigner.jar" sign --ks build/test.jks --ks-pass pass:android --out LogicGate.apk build/aligned.apk
CheckExit
java -Xmx96m -XX:+UseSerialGC -jar "$bt\lib\apksigner.jar" verify --verbose LogicGate.apk
CheckExit
& "$bt\aapt.exe" dump badging LogicGate.apk | Select-Object -First 10





