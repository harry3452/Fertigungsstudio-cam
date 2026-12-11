param(
 [Parameter(Mandatory=$true)][string]$RuntimeDir,
 [Parameter(Mandatory=$true)][string]$ToolDir,
 [Parameter(Mandatory=$true)][string]$BuildRoot,
 [string]$DrawingRuntimeDir,
 [string]$SourceRevision,
 [switch]$StageOnly
)
$ErrorActionPreference='Stop'
$ProgressPreference='SilentlyContinue'
$repo = (Resolve-Path (Join-Path $PSScriptRoot '..\..')).Path
& node (Join-Path $repo 'windows\assert-public-ui.cjs')
if($LASTEXITCODE -ne 0){throw 'Public preview lock validation failed'}
$runtime = (Resolve-Path -LiteralPath $RuntimeDir).Path
$tools = (Resolve-Path -LiteralPath $ToolDir).Path
$build = [IO.Path]::GetFullPath($BuildRoot)
if(Test-Path -LiteralPath (Join-Path $build 'payload')) { throw 'Use a fresh build directory; existing payload will not be overwritten.' }
$payload = Join-Path $build 'payload'
New-Item -ItemType Directory -Force -Path $payload | Out-Null
foreach($file in @('preview_server.exe','tools\step\fst-step-import.exe')) {
 if(!(Test-Path -LiteralPath (Join-Path $runtime $file))) { throw "Missing runtime: $file" }
}
$expectedBackend='C14EE876646FC46D017E255ADCA65A5CCF3CDDD8157504009758CD58DDBF98E7'
$expectedStep='8BC8C903AB243F62FB764D82AE6ED4932EC08D3FC850B2A635F941C1B88E8430'
if((Get-FileHash (Join-Path $runtime 'preview_server.exe')).Hash -ne $expectedBackend) { throw 'Unexpected CAM runtime snapshot' }
if((Get-FileHash (Join-Path $runtime 'tools\step\fst-step-import.exe')).Hash -ne $expectedStep) { throw 'Unexpected STEP runtime snapshot' }
$lock=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'runtime-lock.json') -Raw | ConvertFrom-Json
foreach($entry in $lock.files) {
 $candidate=Join-Path $runtime ($entry.path.Replace('/','\'))
 if(!(Test-Path -LiteralPath $candidate -PathType Leaf)) { throw ("Missing pinned runtime file: "+$entry.path) }
 if((Get-Item -LiteralPath $candidate).Length -ne $entry.size -or (Get-FileHash -LiteralPath $candidate).Hash -ne $entry.sha256) { throw ("Runtime integrity mismatch: "+$entry.path) }
}
Copy-Item -LiteralPath (Join-Path $runtime 'preview_server.exe') -Destination $payload
New-Item -ItemType Directory -Force -Path (Join-Path $payload 'tools') | Out-Null
Copy-Item -LiteralPath (Join-Path $runtime 'tools\step') -Destination (Join-Path $payload 'tools\step') -Recurse
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'Serve-Fertigungsstudio-UI.ps1'),(Join-Path $PSScriptRoot 'Install-Update.ps1') -Destination $payload
if($DrawingRuntimeDir){
 $drawing=(Resolve-Path -LiteralPath $DrawingRuntimeDir).Path
 foreach($name in @('python.exe','drawing_cli.py','drawing_geometry.py','laser_geometry.py')){if(!(Test-Path -LiteralPath (Join-Path $drawing $name) -PathType Leaf)){throw "Missing drawing runtime: $name"}}
 foreach($name in @('drawing_cli.py','drawing_geometry.py','laser_geometry.py')) { if((Get-FileHash -LiteralPath (Join-Path $drawing $name)).Hash -ne (Get-FileHash -LiteralPath (Join-Path $repo ('windows\drawing\'+$name))).Hash) { throw "Drawing helper differs from current source: $name" } }
 Copy-Item -LiteralPath $drawing -Destination (Join-Path $payload 'tools\drawing') -Recurse
 # Bytecode caches are regenerable, path-dependent build artefacts, not runtime inputs.
 $drawingPayload=[IO.Path]::GetFullPath((Join-Path $payload 'tools\drawing'))
 foreach($cacheDir in @(Get-ChildItem -LiteralPath $drawingPayload -Directory -Recurse -Filter '__pycache__' | Sort-Object FullName -Descending)) {
  $resolvedCache=[IO.Path]::GetFullPath($cacheDir.FullName)
  if(!$resolvedCache.StartsWith($drawingPayload+'\',[StringComparison]::OrdinalIgnoreCase)){throw 'Invalid bytecode cache path'}
  Remove-Item -LiteralPath $resolvedCache -Recurse -Force
 }
 Copy-Item -LiteralPath (Join-Path $repo 'windows\drawing\requirements-lock.txt') -Destination (Join-Path $payload 'tools\drawing\requirements-lock.txt')
}
$sourceDir=Join-Path $payload 'Quellcode'
New-Item -ItemType Directory -Force -Path $sourceDir | Out-Null
Copy-Item -LiteralPath (Join-Path $repo 'windows\CNC-PathForge-Studio.html') -Destination (Join-Path $sourceDir 'fertigungsstudio-oberflaeche.html')
Copy-Item -LiteralPath (Join-Path $repo 'windows\assets') -Destination (Join-Path $sourceDir 'PathForge-Assets') -Recurse
$hostSources=Join-Path $payload 'Sources\DesktopHost'
New-Item -ItemType Directory -Force -Path $hostSources | Out-Null
Get-ChildItem -LiteralPath $PSScriptRoot -File | Copy-Item -Destination $hostSources
Copy-Item -LiteralPath (Join-Path $repo 'LICENSE'),(Join-Path $repo 'NOTICE') -Destination $payload
$licenses=Join-Path $payload 'THIRD_PARTY'
New-Item -ItemType Directory -Force -Path $licenses | Out-Null
Copy-Item -LiteralPath (Join-Path $runtime 'tools\step\THIRD_PARTY') -Destination (Join-Path $licenses 'STEP') -Recurse
New-Item -ItemType Directory -Force -Path (Join-Path $licenses 'WebView2') | Out-Null
Copy-Item -LiteralPath (Join-Path $tools 'webview2\LICENSE.txt'),(Join-Path $tools 'webview2\NOTICE.txt') -Destination (Join-Path $licenses 'WebView2')
$numpyLicenses=Join-Path $runtime 'tools\step\_internal\numpy-2.4.6.dist-info\licenses'
if(Test-Path -LiteralPath $numpyLicenses) { Copy-Item -LiteralPath $numpyLicenses -Destination (Join-Path $licenses 'NumPy') -Recurse }
foreach($file in @('VTK-Copyright.txt','PyInstaller-COPYING.txt')) { $src=Join-Path $tools ('third-party-sources\'+$file); if(!(Test-Path -LiteralPath $src)) { throw "Missing third-party license $file" }; Copy-Item -LiteralPath $src -Destination $licenses }
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'README-install.txt'),(Join-Path $PSScriptRoot 'README-install.en.txt') -Destination $payload
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'THIRD-PARTY-NOTICES.md') -Destination $licenses
$sdk=Join-Path $tools 'webview2\lib\net462'
foreach($name in @('Microsoft.Web.WebView2.Core.dll','Microsoft.Web.WebView2.WinForms.dll')) { Copy-Item -LiteralPath (Join-Path $sdk $name) -Destination $payload }
Copy-Item -LiteralPath (Join-Path $tools 'webview2\runtimes\win-x64\native\WebView2Loader.dll') -Destination $payload
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'DesktopHost.exe.config') -Destination (Join-Path $payload 'CNCPathForgeStudio.exe.config')
$csc=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
& $csc /nologo /target:winexe /platform:x64 /optimize+ "/win32manifest:$(Join-Path $PSScriptRoot 'DesktopHost.manifest')" "/win32icon:$(Join-Path $repo 'windows\assets\CNC-PathForge-Studio.ico')" "/out:$(Join-Path $payload 'CNCPathForgeStudio.exe')" /reference:System.dll /reference:System.Core.dll /reference:System.Drawing.dll /reference:System.Windows.Forms.dll /reference:System.Web.Extensions.dll "/reference:$(Join-Path $sdk 'Microsoft.Web.WebView2.Core.dll')" "/reference:$(Join-Path $sdk 'Microsoft.Web.WebView2.WinForms.dll')" (Join-Path $PSScriptRoot 'DesktopHost.cs') (Join-Path $PSScriptRoot 'Updates.cs')
if($LASTEXITCODE -ne 0) { throw 'Desktop host compilation failed' }
$revision=if($SourceRevision){if($SourceRevision -notmatch '^[a-f0-9]{40}$'){throw 'Invalid source revision'};$SourceRevision}else{(& git -C $repo rev-parse HEAD).Trim()}
$info=[ordered]@{Version='0.3.10-preview.20261211';SourceRevision=$revision;HtmlSHA256=(Get-FileHash (Join-Path $sourceDir 'fertigungsstudio-oberflaeche.html')).Hash.ToLowerInvariant();WebView2Sdk='1.0.4370.26';RuntimeProvenance='Pinned legacy runtime snapshot; packaging is reproducible with these inputs, full CAM/STEP source rebuild remains tracked separately.';BackendSHA256=$expectedBackend.ToLowerInvariant();StepHelperSHA256=$expectedStep.ToLowerInvariant();UserDataIncluded=$false}
$info.BuildVariant='public-preview'
$info.MachineUseAllowed=$false
$info.NcExportBlocked=$true
$info.DrawingRuntimeBundled=[bool]$DrawingRuntimeDir
if($DrawingRuntimeDir) { $info.DrawingRequirementsSHA256=(Get-FileHash -LiteralPath (Join-Path $repo 'windows\drawing\requirements-lock.txt')).Hash.ToLowerInvariant() }
$info | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $payload 'BUILD-INFO.json') -Encoding UTF8
# Node is optional; use bounded parallel I/O when available, otherwise retain PowerShell hashing.
if(Get-Command node -ErrorAction SilentlyContinue){
 & node (Join-Path $PSScriptRoot 'Build-Payload-Manifest.cjs') $payload
 if($LASTEXITCODE -ne 0){throw 'Payload manifest generation failed'}
}else{
$manifest = Get-ChildItem -LiteralPath $payload -Recurse -File | Sort-Object FullName | ForEach-Object { [ordered]@{Path=$_.FullName.Substring($payload.Length+1).Replace('\','/');Size=$_.Length;SHA256=(Get-FileHash -LiteralPath $_.FullName).Hash.ToLowerInvariant()} }
$manifest | ConvertTo-Json -Depth 4 | Set-Content -LiteralPath (Join-Path $payload 'PAYLOAD-MANIFEST.json') -Encoding UTF8
}
if(!$StageOnly) {
 $runtimeInstaller=Join-Path $tools 'MicrosoftEdgeWebView2RuntimeInstallerX64.exe'
 $signature=Get-AuthenticodeSignature -LiteralPath $runtimeInstaller
 if($signature.Status -ne 'Valid' -or $signature.SignerCertificate.Subject -notmatch 'Microsoft') { throw 'Offline WebView2 signature invalid' }
 & (Join-Path $tools 'inno\ISCC.exe') "/DPayloadDir=$payload" "/DOfflineWebView=$runtimeInstaller" "/DOutputDir=$build" (Join-Path $PSScriptRoot 'PathForge.iss')
 if($LASTEXITCODE -ne 0) { throw 'Setup compilation failed' }
}
Write-Output "Payload: $payload"
