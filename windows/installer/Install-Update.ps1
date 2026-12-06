# Wait for the saved application to exit, install verified package, restart.
param([Parameter(Mandatory=$true)][string]$Installer,[Parameter(Mandatory=$true)][string]$Hash,[Parameter(Mandatory=$true)][string]$AppRoot,[Parameter(Mandatory=$true)][int]$HostPid,[Parameter(Mandatory=$true)][string]$ExpectedVersion,[switch]$IsolatedTest,[string]$TestReport)
$ErrorActionPreference='Stop'
$root=[IO.Path]::GetFullPath($AppRoot)
$exe=Join-Path $root 'CNCPathForgeStudio.exe'
$cache=[IO.Path]::GetFullPath((Join-Path $env:LOCALAPPDATA 'CNC PathForge Studio\Updates'))
$package=[IO.Path]::GetFullPath($Installer)
$log=Join-Path $cache ('install-'+[guid]::NewGuid().ToString('N')+'.log')
try {
 if(!$package.StartsWith($cache+'\',[StringComparison]::OrdinalIgnoreCase) -or [IO.Path]::GetExtension($package) -ne '.exe'){throw 'Invalid update package path'}
 if($root -match '["\r\n]' -or !(Test-Path -LiteralPath (Join-Path $root 'BUILD-INFO.json'))){throw 'Invalid installed application folder'}
 if($Hash -notmatch '^[a-f0-9]{64}$' -or (Get-FileHash -LiteralPath $package -Algorithm SHA256).Hash.ToLowerInvariant() -ne $Hash){throw 'SHA256 mismatch'}
 $hostProcess=Get-Process -Id $HostPid -ErrorAction SilentlyContinue
 if($hostProcess){if([IO.Path]::GetFullPath($hostProcess.Path) -ne $exe){throw 'Unexpected application process'};if(!$hostProcess.WaitForExit(60000)){throw 'Application did not close; update cancelled'}}
 # Existing installer keeps browser profile and personal files; silent update never forces a process closed.
 $extra=@();if($IsolatedTest){$extra=@('/ISOLATEDTEST=1')}
 $installed=Start-Process -FilePath $package -ArgumentList ($extra+@('/SILENT','/SUPPRESSMSGBOXES','/NORESTART','/NOCLOSEAPPLICATIONS',('/DIR="'+$root+'"'),('/LOG="'+$log+'"'))) -WindowStyle Hidden -Wait -PassThru
 if($installed.ExitCode -notin @(0,3010)){throw ('Installer failed: '+$installed.ExitCode)}
 $info=Get-Content -LiteralPath (Join-Path $root 'BUILD-INFO.json') -Raw | ConvertFrom-Json
 if($info.Version -ne $ExpectedVersion){throw 'Installed version mismatch'}
 Remove-Item -LiteralPath $package -ErrorAction SilentlyContinue
 if($IsolatedTest -and $TestReport){[IO.File]::WriteAllText($TestReport,'{"ok":true}')}else{Start-Process -FilePath $exe -WorkingDirectory $root -WindowStyle Hidden}
} catch {
 if($IsolatedTest -and $TestReport){[IO.File]::WriteAllText($TestReport,($_.Exception.Message));exit 1}
 Add-Type -AssemblyName System.Windows.Forms
 [Windows.Forms.MessageBox]::Show(('Update failed / Update fehlgeschlagen: '+$_.Exception.Message+"`nLog: "+$log),'CNC PathForge Studio') | Out-Null
 # If a second app window prevented installation, never launch another instance here.
}
