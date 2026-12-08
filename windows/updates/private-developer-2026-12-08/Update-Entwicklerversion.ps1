param([string]$AppRoot)
$ErrorActionPreference='Stop'
$stage=$null;$moved=$false;$backup=$null
try {
 $package=$PSScriptRoot
 $manifest=Get-Content -LiteralPath (Join-Path $package 'manifest.json') -Raw | ConvertFrom-Json
 if($manifest.format -ne 'cpf-html-test-update-v1' -or $manifest.resultHash -notmatch '^[a-f0-9]{64}$'){throw 'Invalid update manifest / Ungueltiges Updatemanifest.'}
 $source=Join-Path $package 'CNC-PathForge-Studio.html'
 if((Get-FileHash -LiteralPath $source -Algorithm SHA256).Hash.ToLowerInvariant() -ne $manifest.resultHash){throw 'Update checksum mismatch / Update-Pruefsumme falsch.'}
 if(!$AppRoot){$AppRoot=Join-Path $env:LOCALAPPDATA 'Programs\Fertigungsstudio CAM'}
 $program=(Resolve-Path -LiteralPath $AppRoot).Path
 $exe=Join-Path $program 'CNCPathForgeStudio.exe'
 $target=Join-Path $program 'Quellcode\fertigungsstudio-oberflaeche.html'
 if(!(Test-Path -LiteralPath $exe -PathType Leaf) -or !(Test-Path -LiteralPath $target -PathType Leaf)){throw 'Choose the complete PathForge installation / Vollstaendige Installation waehlen.'}
 foreach($proc in @(Get-Process -Name 'CNCPathForgeStudio' -ErrorAction SilentlyContinue)){try{$location=$proc.Path}catch{$location=$null};if($location -and [string]::Equals($location,$exe,[StringComparison]::OrdinalIgnoreCase)){throw 'Close PathForge before updating / PathForge vor dem Update schliessen.'}}
 $current=(Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash.ToLowerInvariant()
 if($current -eq $manifest.resultHash){Write-Host 'Already installed / Bereits installiert.';exit 0}
 if($manifest.baseHashes -notcontains $current){throw 'Unknown application state; no changes made / Unbekannter Programmstand; nichts geaendert.'}
 $stamp=(Get-Date -Format 'yyyyMMdd-HHmmss')+'-'+[guid]::NewGuid().ToString('N').Substring(0,8)
 $backup=Join-Path $program ('Backups\Private-Entwicklerversion-'+$stamp)
 New-Item -ItemType Directory -Path $backup | Out-Null
 $saved=Join-Path $backup 'fertigungsstudio-oberflaeche.html'
 Copy-Item -LiteralPath $target -Destination $saved
 if((Get-FileHash -LiteralPath $saved -Algorithm SHA256).Hash.ToLowerInvariant() -ne $current){throw 'Backup verification failed / Sicherungspruefung fehlgeschlagen.'}
 $stage=Join-Path (Split-Path -Parent $target) ('.cpf-tooling-'+$stamp+'.tmp')
 Copy-Item -LiteralPath $source -Destination $stage
 if((Get-FileHash -LiteralPath $stage -Algorithm SHA256).Hash.ToLowerInvariant() -ne $manifest.resultHash){throw 'Staged copy mismatch / Kopierpruefung fehlgeschlagen.'}
 Move-Item -LiteralPath $stage -Destination $target -Force
 $moved=$true
 if((Get-FileHash -LiteralPath $target -Algorithm SHA256).Hash.ToLowerInvariant() -ne $manifest.resultHash){throw 'Final checksum mismatch / Zielpruefung fehlgeschlagen.'}
 Write-Host 'Two-tool post update installed. Restart PathForge and recalculate paths. / Private-Entwicklerversion-Testupdate installiert. PathForge neu starten und Bahnen neu berechnen.' -ForegroundColor Green
 Write-Host ('Backup / Sicherung: '+$backup)
 exit 0
} catch {
 $failure=$_.Exception.Message
 if($moved -and $backup){try{Copy-Item -LiteralPath (Join-Path $backup 'fertigungsstudio-oberflaeche.html') -Destination $target -Force}catch{Write-Warning 'Restore the backup manually / Sicherung manuell wiederherstellen.'}}
 Write-Host $failure -ForegroundColor Red
 exit 1
} finally {if($stage -and (Test-Path -LiteralPath $stage)){Remove-Item -LiteralPath $stage -Force}}
