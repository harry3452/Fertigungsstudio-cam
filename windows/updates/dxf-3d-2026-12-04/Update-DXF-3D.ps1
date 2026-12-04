param([string]$ZielOrdner = (Join-Path $env:LOCALAPPDATA 'Programs\Fertigungsstudio CAM'))
$ErrorActionPreference='Stop'
$changes=@();$backup=$null
try {
 $root=[IO.Path]::GetFullPath($ZielOrdner).TrimEnd('\')
 $html=Join-Path $root 'Quellcode\fertigungsstudio-oberflaeche.html'
 $bridge=Join-Path $root 'Serve-Fertigungsstudio-UI.ps1'
 if(!(Test-Path -LiteralPath $html -PathType Leaf) -or !(Test-Path -LiteralPath $bridge -PathType Leaf)){throw 'PathForge-Installation nicht gefunden / PathForge installation not found.'}
 foreach($process in @(Get-Process CNCPathForgeStudio -ErrorAction SilentlyContinue)){if($process.Path -and $process.Path.StartsWith($root+'\',[StringComparison]::OrdinalIgnoreCase)){throw 'PathForge zuerst schliessen / Close PathForge first.'}}
 $manifest=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'manifest.json') -Raw | ConvertFrom-Json
 $current=(Get-FileHash -LiteralPath $html).Hash
 if($manifest.baseHtmlHashes -notcontains $current -and $current -ne $manifest.htmlHash){throw 'Unbekannter Programmstand. Nichts geaendert. / Unknown application version; nothing changed.'}
 $currentBridge=(Get-FileHash -LiteralPath $bridge).Hash
 if($manifest.baseBridgeHashes -notcontains $currentBridge -and $currentBridge -ne $manifest.bridgeHash){throw 'Unbekannte lokale Bruecke. Nichts geaendert. / Unknown local bridge; nothing changed.'}
 $payload=[IO.Path]::GetFullPath((Join-Path $PSScriptRoot 'payload')).TrimEnd('\')
 Write-Host 'Update-Dateien pruefen / Verifying update files ...'
 Add-Type -TypeDefinition ([IO.File]::ReadAllText((Join-Path $PSScriptRoot 'Verify-Update.cs')))
 $relative=[string[]]@($manifest.files | ForEach-Object {$_.path})
 $sizes=[long[]]@($manifest.files | ForEach-Object {$_.size})
 $hashes=[string[]]@($manifest.files | ForEach-Object {$_.sha256})
 [PathForgeDrawingVerify]::Files($payload,$relative,$sizes,$hashes)
 $id=(Get-Date -Format yyyyMMdd-HHmmss)+'-'+[guid]::NewGuid().ToString('N').Substring(0,8)
 $stage=Join-Path $root ('.drawing-update-'+$id)
 $backup=Join-Path $root ('Update-Sicherungen\DXF-3D-'+$id)
 foreach($path in @($stage,$backup)){if(![IO.Path]::GetFullPath($path).StartsWith($root+'\',[StringComparison]::OrdinalIgnoreCase)){throw 'Invalid update target.'};[void][IO.Directory]::CreateDirectory($path)}
 Write-Host 'CAD-Komponente vorbereiten / Staging CAD component ...'
 Copy-Item -LiteralPath (Join-Path $payload 'tools\drawing') -Destination (Join-Path $stage 'drawing') -Recurse
 Copy-Item -LiteralPath (Join-Path $payload 'CNC-PathForge-Studio.html'),(Join-Path $payload 'Serve-Fertigungsstudio-UI.ps1') -Destination $stage
 # Verify the staged files too, before touching the previous installation.
 $stagedRelative=[string[]]@($relative | ForEach-Object {$_ -replace '^tools/drawing/','drawing/'})
 [PathForgeDrawingVerify]::Files($stage,$stagedRelative,$sizes,$hashes)
 [void][IO.Directory]::CreateDirectory((Join-Path $root 'tools'))
 $changes=@(
  @{target=(Join-Path $root 'tools\drawing');source=(Join-Path $stage 'drawing');backup=(Join-Path $backup 'drawing');saved=$false;installed=$false},
  @{target=$html;source=(Join-Path $stage 'CNC-PathForge-Studio.html');backup=(Join-Path $backup 'application.html');saved=$false;installed=$false},
  @{target=$bridge;source=(Join-Path $stage 'Serve-Fertigungsstudio-UI.ps1');backup=(Join-Path $backup 'Serve-Fertigungsstudio-UI.ps1');saved=$false;installed=$false}
 )
 foreach($change in $changes){if(Test-Path -LiteralPath $change.target){Move-Item -LiteralPath $change.target -Destination $change.backup;$change.saved=$true};Move-Item -LiteralPath $change.source -Destination $change.target;$change.installed=$true}
 Write-Host 'DXF zu 3D installiert. PathForge starten: Datei > Aus DXF erstellen.' -ForegroundColor Green
 Write-Host 'DXF to 3D installed. Start PathForge: File > Create from DXF.' -ForegroundColor Green
 Write-Host ('Sicherung / Backup: '+$backup)
 exit 0
} catch {
 $failure=[string]$_.Exception.Message
 for($i=$changes.Count-1;$i -ge 0;$i--){$change=$changes[$i];try{if($change.installed -and (Test-Path -LiteralPath $change.target)){Move-Item -LiteralPath $change.target -Destination ($change.backup+'.failed-new')};if($change.saved -and (Test-Path -LiteralPath $change.backup)){Move-Item -LiteralPath $change.backup -Destination $change.target}}catch{Write-Host ('Ruecksicherung pruefen / Check rollback: '+$change.target) -ForegroundColor Red}}
 Write-Host ('Update nicht installiert / Update not installed: '+$failure) -ForegroundColor Red
 if($backup){Write-Host ('Sicherung / Backup: '+$backup)}
 exit 1
}
