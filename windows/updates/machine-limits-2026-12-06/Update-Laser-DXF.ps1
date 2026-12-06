param([string]$ZielDatei=(Join-Path $env:LOCALAPPDATA 'Programs\Fertigungsstudio CAM\Quellcode\fertigungsstudio-oberflaeche.html'))
$ErrorActionPreference='Stop'
$states=@();$temps=@()
try {
 $manifest=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'manifest.json') -Raw | ConvertFrom-Json
 $target=[IO.Path]::GetFullPath($ZielDatei)
 $sourceDir=Split-Path -Parent $target
 if((Split-Path -Leaf $sourceDir) -ne 'Quellcode'){throw 'Die Programmdatei muss im Quellcode-Ordner liegen. / Application file must be inside Quellcode.'}
 $program=Split-Path -Parent $sourceDir
 $drawing=Join-Path $program 'tools\drawing'
 if(!(Test-Path -LiteralPath (Join-Path $drawing 'python.exe') -PathType Leaf)){throw 'Vollstaendige DXF-Komponente fehlt. Erst den Vollinstaller 0.3.5 installieren. / Complete DXF runtime missing. Install full version 0.3.5 first.'}
 $jobs=@(
  @{Source=(Join-Path $PSScriptRoot 'CNC-PathForge-Studio.html');Target=$target;Hash=$manifest.resultHash;Allowed=@($manifest.baseHashes)+@($manifest.resultHash)},
  @{Source=(Join-Path $PSScriptRoot 'drawing_cli.py');Target=(Join-Path $drawing 'drawing_cli.py');Hash=$manifest.cliHash;Allowed=@($manifest.cliBaseHashes)+@($manifest.cliHash)},
  @{Source=(Join-Path $PSScriptRoot 'laser_geometry.py');Target=(Join-Path $drawing 'laser_geometry.py');Hash=$manifest.laserHash;Allowed=@($manifest.laserHash);Optional=$true}
 )
 $complete=$true
 foreach($job in $jobs){
  if((Get-FileHash -LiteralPath $job.Source).Hash.ToLowerInvariant() -ne $job.Hash){throw 'Update-Datei veraendert oder unvollstaendig. / Update payload changed or incomplete.'}
  if(Test-Path -LiteralPath $job.Target){
   if(!(Test-Path -LiteralPath $job.Target -PathType Leaf)){throw 'Unerwarteter Zielpfad. / Unexpected destination path.'}
   $old=(Get-FileHash -LiteralPath $job.Target).Hash.ToLowerInvariant()
   if($job.Allowed -notcontains $old){throw 'Unbekannter Programmstand. Es wurde nichts geaendert. / Unknown source version. Nothing changed.'}
   if($old -ne $job.Hash){$complete=$false}
  }elseif(!$job.Optional){throw 'Programmdatei fehlt. / Required application file missing.'}else{$complete=$false}
 }
 if($complete){Write-Host 'Laser-DXF-Update bereits installiert. / Laser DXF update already installed.';exit 0}
 $stamp=(Get-Date -Format 'yyyyMMdd-HHmmss-fff')+'-'+[guid]::NewGuid().ToString('N').Substring(0,8)
 $backup=Join-Path $program ('Backups\Laser-DXF-'+$stamp)
 New-Item -ItemType Directory -Path $backup -Force | Out-Null
 foreach($job in $jobs){
  $exists=Test-Path -LiteralPath $job.Target -PathType Leaf
  $saved=Join-Path $backup (Split-Path -Leaf $job.Target)
  if($exists){Copy-Item -LiteralPath $job.Target -Destination $saved}
  $states+=@{Target=$job.Target;Backup=$saved;Existed=$exists;Hash=$job.Hash;Moved=$false}
  $temp=$job.Target+'.laser-dxf-'+$stamp+'.tmp';$temps+=$temp
  Copy-Item -LiteralPath $job.Source -Destination $temp
  if((Get-FileHash -LiteralPath $temp).Hash.ToLowerInvariant() -ne $job.Hash){throw 'Kopierpruefung fehlgeschlagen. / Staged copy verification failed.'}
 }
 for($i=0;$i -lt $jobs.Count;$i++){Move-Item -LiteralPath $temps[$i] -Destination $jobs[$i].Target -Force;$states[$i].Moved=$true}
 foreach($job in $jobs){if((Get-FileHash -LiteralPath $job.Target).Hash.ToLowerInvariant() -ne $job.Hash){throw 'Zielpruefung fehlgeschlagen. / Installed hash verification failed.'}}
 Write-Host 'Laser-DXF-Import aktualisiert. Programm neu starten. / Laser DXF import updated. Restart application.' -ForegroundColor Green
 Write-Host ('Originaldateien / Original files: '+$backup)
 exit 0
} catch {
 $failure=$_.Exception.Message
 foreach($state in $states){if(!$state.Moved){continue};try{if($state.Existed){Copy-Item -LiteralPath $state.Backup -Destination $state.Target -Force}else{Remove-Item -LiteralPath $state.Target -Force}}catch{Write-Warning ('Wiederherstellung manuell pruefen / Check rollback manually: '+$state.Target)}}
 Write-Host $failure -ForegroundColor Red
 exit 1
} finally {
 foreach($temp in $temps){if(Test-Path -LiteralPath $temp -PathType Leaf){Remove-Item -LiteralPath $temp -Force -ErrorAction SilentlyContinue}}
}
