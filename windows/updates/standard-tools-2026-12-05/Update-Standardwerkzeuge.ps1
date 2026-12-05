param([string]$ZielDatei = (Join-Path $env:LOCALAPPDATA 'Programs\Fertigungsstudio CAM\Quellcode\fertigungsstudio-oberflaeche.html'))
$ErrorActionPreference = 'Stop'
try {
    $manifest = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'manifest.json') -Raw | ConvertFrom-Json
    $payload = Join-Path $PSScriptRoot 'CNC-PathForge-Studio.html'
    if (!(Test-Path -LiteralPath $ZielDatei -PathType Leaf)) { throw "Programmdatei nicht gefunden: $ZielDatei" }
    if ((Get-FileHash -LiteralPath $payload -Algorithm SHA256).Hash -ne $manifest.resultHash) { throw 'Die Update-Datei ist unvollstaendig oder veraendert. Bitte ZIP erneut entpacken.' }
    $currentHash = (Get-FileHash -LiteralPath $ZielDatei -Algorithm SHA256).Hash
    if ($currentHash -eq $manifest.resultHash) { Write-Host 'Dieses Update ist bereits installiert.' -ForegroundColor Green; exit 0 }
    if ($manifest.baseHashes -notcontains $currentHash) { throw 'Die installierte Version weicht vom erwarteten Stand ab. Es wurde nichts geaendert. Bitte den aktuellen Programmstand pruefen lassen.' }
    $backup = "$ZielDatei.bak-standard-tools-$(Get-Date -Format yyyyMMdd-HHmmss-fff)"
    Copy-Item -LiteralPath $ZielDatei -Destination $backup
    $temp = "$ZielDatei.standard-tools.tmp"
    Copy-Item -LiteralPath $payload -Destination $temp -Force
    if ((Get-FileHash -LiteralPath $temp -Algorithm SHA256).Hash -ne $manifest.resultHash) { throw 'Pruefung der kopierten Datei fehlgeschlagen. Original bleibt erhalten.' }
    Move-Item -LiteralPath $temp -Destination $ZielDatei -Force
    Write-Host 'Standardwerkzeuge und Schnittwertrechner erfolgreich aktualisiert. CNC PathForge Studio jetzt neu starten.' -ForegroundColor Green
    Write-Host "Sicherung: $backup"
    exit 0
} catch {
    Write-Host "Update nicht installiert: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}
