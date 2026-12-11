param([Parameter(Mandatory=$true)][string]$BuildRoot,[Parameter(Mandatory=$true)][string]$AssetDir)
$ErrorActionPreference='Stop'
$version='0.3.10'
$setupName="CNC-PathForge-Studio-$version-preview-Windows-x64-Setup.exe"
$setupFile=Join-Path $BuildRoot $setupName
if(!(Test-Path -LiteralPath $setupFile -PathType Leaf)){throw 'Build installer first'}
$stage=Join-Path $BuildRoot 'full-zip-content'
if(Test-Path -LiteralPath $stage){throw 'Use a fresh staging directory'}
New-Item -ItemType Directory -Path $stage,$AssetDir -Force | Out-Null
Copy-Item -LiteralPath $setupFile -Destination $stage
$english=@"
CNC PathForge Studio $version - complete Windows 10/11 x64 package

1. Extract the complete ZIP to a normal folder.
2. Close an already running CNC PathForge Studio.
3. Run $setupName (or Start-Setup.cmd).
4. Launch CNC PathForge Studio from the Windows Start menu.
5. Choose English under Settings > Language (gear icon; Einstellungen > Sprache).

This is the COMPLETE current installer. No older application, source-code ZIP,
individual update packages, Python installation or Rust toolchain is required.
STEP import requires the installed application. Do not start the HTML in Chrome.
Missing WebView2 Runtime is included in the installer for offline installation.

Includes the 11 December 2026 public preview. No machine tests. Milling and turning
NC export is locked; calculation and simulation remain available. See release notes for strategy
scope, user confirmations and pending tests. New strategy previews do not
generate NC output.

No private models, libraries or browser profile included. Your own project files
remain your responsibility. This unsigned development preview is not approved
NC/machine-control software; documented feature limitations still apply.

Sources and tasks: https://github.com/harry3452/Fertigungsstudio-cam
Release, checksums and corresponding OCCT sources:
https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-preview.20261211
"@
$german=@"
CNC PathForge Studio $version - vollstaendiges Windows-10/11-x64-Paket

1. ZIP vollstaendig in einen normalen Ordner entpacken.
2. Ein bereits laufendes CNC PathForge Studio schliessen.
3. $setupName oder Start-Setup.cmd starten.
4. Installierte Anwendung ueber das Windows-Startmenue starten.
5. Sprache unter Einstellungen > Sprache waehlen.

Vollstaendiger aktueller Installer, keine Vorversion oder Einzelupdates noetig.
Kein Python/Rust-Werkzeug noetig. STEP-Import im installierten Programm nutzen,
nicht die HTML aus einem Quellcode-ZIP direkt im Browser oeffnen.
Fehlende WebView2-Laufzeit wird vom Setup offline mitgeliefert.

Oeffentliche Vorschau vom 11.12.2026: Keine Maschinentests. Fraes-/Dreh-NC-Export
gesperrt; Berechnung und Simulation bleiben nutzbar. Umfang und offene Tests stehen in
den Releasehinweisen. Neue Strategievorschauen erzeugen keine NC-Ausgabe. Keine privaten Projekte,
Bibliotheken oder Browserprofile enthalten. Eigene Projekte separat sichern.
Unsignierte Entwicklungsvorschau, keine Maschinenfreigabe.

Quellen: https://github.com/harry3452/Fertigungsstudio-cam
Release/Pruefsummen/OCCT-Quellen:
https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-preview.20261211
"@
[IO.File]::WriteAllText((Join-Path $stage 'README-FIRST.en.txt'),$english,[Text.UTF8Encoding]::new($false))
[IO.File]::WriteAllText((Join-Path $stage 'LIESMICH.txt'),$german,[Text.UTF8Encoding]::new($false))
$launcher="@echo off`r`nstart `"`" /wait `"%~dp0$setupName`"`r`nexit /b %errorlevel%`r`n"
[IO.File]::WriteAllText((Join-Path $stage 'Start-Setup.cmd'),$launcher,[Text.ASCIIEncoding]::new())
$sums=Get-ChildItem -LiteralPath $stage -File | Sort-Object Name | ForEach-Object {(Get-FileHash -LiteralPath $_.FullName).Hash.ToLowerInvariant()+'  '+$_.Name}
[IO.File]::WriteAllLines((Join-Path $stage 'SHA256SUMS.txt'),$sums,[Text.UTF8Encoding]::new($false))
Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip=Join-Path $AssetDir "CNC-PathForge-Studio-$version-Windows-x64-Full.zip"
if(Test-Path -LiteralPath $zip){throw 'Existing ZIP will not be overwritten'}
[IO.Compression.ZipFile]::CreateFromDirectory($stage,$zip,[IO.Compression.CompressionLevel]::NoCompression,$false)
Write-Output "Complete ZIP: $zip"
