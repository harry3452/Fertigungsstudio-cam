param([string]$ZielOrdner=(Join-Path $env:LOCALAPPDATA 'Programs\Fertigungsstudio CAM'))
$ErrorActionPreference='Stop'
$changes=@();$applied=@()
try {
 $root=[IO.Path]::GetFullPath($ZielOrdner)
 $html=Join-Path $root 'Quellcode\fertigungsstudio-oberflaeche.html'
 $manifest=Get-Content -LiteralPath (Join-Path $PSScriptRoot 'manifest.json') -Raw | ConvertFrom-Json
 if(!(Test-Path -LiteralPath $html -PathType Leaf)){throw 'Programmdatei fehlt / App HTML missing'}
 $legacy=Join-Path $root 'Desktop\Fertigungsstudio.Desktop.exe'
 $modern=Join-Path $root 'CNCPathForgeStudio.exe'
 if(Test-Path -LiteralPath $modern){$exe=$modern;$desktop=$root;$exeName='CNCPathForgeStudio.exe'}elseif(Test-Path -LiteralPath $legacy){$exe=$legacy;$desktop=Split-Path -Parent $legacy;$exeName='Fertigungsstudio.Desktop.exe'}else{throw 'Windows-Starter fehlt / Desktop host missing'}
 foreach($process in Get-Process -Name 'CNCPathForgeStudio','Fertigungsstudio.Desktop' -ErrorAction SilentlyContinue){if($process.Path -eq $exe){throw 'Programm zuerst schliessen / Close the app first'}}
 $oldHtml=(Get-FileHash -LiteralPath $html -Algorithm SHA256).Hash.ToLowerInvariant()
 if($oldHtml -ne $manifest.resultHash -and $manifest.baseHashes -notcontains $oldHtml){throw 'Unbekannter HTML-Ausgangsstand / Unknown HTML version'}
 $oldHost=(Get-FileHash -LiteralPath $exe -Algorithm SHA256).Hash.ToLowerInvariant()
 if($manifest.hostBaseHashes -notcontains $oldHost){throw 'Unbekannter Windows-Starter / Unknown desktop host'}
 $changes+=@{Source=(Join-Path $PSScriptRoot 'CNC-PathForge-Studio.html');Target=$html;Hash=$manifest.resultHash}
 foreach($entry in $manifest.desktop){
  $name=$entry.name
  if($name -eq 'CNCPathForgeStudio.exe'){$name=$exeName}
  if($name -eq 'CNCPathForgeStudio.exe.config'){$name="$exeName.config"}
  $changes+=@{Source=(Join-Path $PSScriptRoot ('Desktop\'+$entry.name));Target=(Join-Path $desktop $name);Hash=$entry.sha256}
 }
 foreach($change in $changes){if(!(Test-Path -LiteralPath $change.Source) -or (Get-FileHash -LiteralPath $change.Source -Algorithm SHA256).Hash -ne $change.Hash){throw 'Update unvollstaendig/veraendert / Corrupt update payload'}}
 $backup=Join-Path $root ('Update-Sicherungen\Projektwechsel-'+(Get-Date -Format yyyyMMdd-HHmmss-fff))
 New-Item -ItemType Directory -Force -Path $backup | Out-Null
 for($i=0;$i -lt $changes.Count;$i++){
  $change=$changes[$i];$change.Existed=Test-Path -LiteralPath $change.Target
  if($change.Existed){$change.Backup=Join-Path $backup ($i.ToString()+'-'+[IO.Path]::GetFileName($change.Target));Copy-Item -LiteralPath $change.Target -Destination $change.Backup}
  $change.Temp=$change.Target+'.projektwechsel-'+[guid]::NewGuid().ToString('N')+'.tmp'
  Copy-Item -LiteralPath $change.Source -Destination $change.Temp
  if((Get-FileHash -LiteralPath $change.Temp -Algorithm SHA256).Hash -ne $change.Hash){throw 'Kopierpruefung fehlgeschlagen / Copied payload hash mismatch'}
 }
 foreach($change in $changes){Move-Item -LiteralPath $change.Temp -Destination $change.Target -Force;$applied+=,$change}
 Write-Host 'Projektwechsel und Speicherschutz aktualisiert / Update installed.' -ForegroundColor Green
 Write-Host "Sicherung / Backup: $backup"
 exit 0
} catch {
 foreach($change in $applied){try{if($change.Existed){Copy-Item -LiteralPath $change.Backup -Destination $change.Target -Force}else{Remove-Item -LiteralPath $change.Target -Force}}catch{Write-Host "ROLLBACK FEHLGESCHLAGEN / FAILED: $($change.Target)" -ForegroundColor Red}}
 Write-Host "Update fehlgeschlagen / failed: $($_.Exception.Message)" -ForegroundColor Red
 exit 1
} finally {
 foreach($change in $changes){if($change.Temp -and (Test-Path -LiteralPath $change.Temp)){Remove-Item -LiteralPath $change.Temp -Force -ErrorAction SilentlyContinue}}
}
