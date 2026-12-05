param([Parameter(Mandatory=$true)][string]$WebView2SdkDir)
$ErrorActionPreference='Stop'
$repo=(Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path
$sdk=(Resolve-Path -LiteralPath $WebView2SdkDir).Path
$out=Join-Path $PSScriptRoot 'Desktop'
New-Item -ItemType Directory -Force -Path $out | Out-Null
$manifestPath=Join-Path $PSScriptRoot 'manifest.json'
$manifest=Get-Content -LiteralPath $manifestPath -Raw | ConvertFrom-Json
foreach($name in @('Microsoft.Web.WebView2.Core.dll','Microsoft.Web.WebView2.WinForms.dll')){
 $file=Join-Path $sdk ('lib\net462\'+$name)
 $expected=($manifest.desktop | Where-Object {$_.name -eq $name}).sha256
 if((Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash -ne $expected){throw "Unexpected SDK file: $name"}
 Copy-Item -LiteralPath $file -Destination $out -Force
}
$loader=Join-Path $sdk 'runtimes\win-x64\native\WebView2Loader.dll'
if((Get-FileHash -LiteralPath $loader -Algorithm SHA256).Hash -ne ($manifest.desktop | Where-Object {$_.name -eq 'WebView2Loader.dll'}).sha256){throw 'Unexpected WebView2 loader'}
Copy-Item -LiteralPath $loader -Destination $out -Force
Copy-Item -LiteralPath (Join-Path $repo 'windows\installer\DesktopHost.exe.config') -Destination (Join-Path $out 'CNCPathForgeStudio.exe.config') -Force
$csc=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
& $csc /nologo /target:winexe /platform:x64 /optimize+ "/win32manifest:$(Join-Path $repo 'windows\installer\DesktopHost.manifest')" "/win32icon:$(Join-Path $repo 'windows\assets\CNC-PathForge-Studio.ico')" "/out:$(Join-Path $out 'CNCPathForgeStudio.exe')" /reference:System.dll /reference:System.Core.dll /reference:System.Drawing.dll /reference:System.Windows.Forms.dll /reference:System.Web.Extensions.dll "/reference:$(Join-Path $out 'Microsoft.Web.WebView2.Core.dll')" "/reference:$(Join-Path $out 'Microsoft.Web.WebView2.WinForms.dll')" (Join-Path $repo 'windows\installer\DesktopHost.cs')
if($LASTEXITCODE -ne 0){throw 'Host build failed'}
foreach($entry in $manifest.desktop){$entry.sha256=(Get-FileHash -LiteralPath (Join-Path $out $entry.name) -Algorithm SHA256).Hash.ToLowerInvariant()}
$manifest.hostBaseHashes=@($manifest.hostBaseHashes)+@(($manifest.desktop | Where-Object {$_.name -eq 'CNCPathForgeStudio.exe'}).sha256) | Select-Object -Unique
$manifest | ConvertTo-Json -Depth 10 | Set-Content -LiteralPath $manifestPath -Encoding UTF8
Write-Host 'Desktop payload rebuilt. Review new manifest hashes before packaging.'
