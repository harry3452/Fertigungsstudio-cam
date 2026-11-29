$ErrorActionPreference = 'Stop'
try {
  $target = Join-Path $env:LOCALAPPDATA 'Programs\Fertigungsstudio CAM\Quellcode\fertigungsstudio-oberflaeche.html'
  if (-not (Test-Path -LiteralPath $target)) { throw "Installation nicht gefunden: $target" }
  $enc = New-Object System.Text.UTF8Encoding($true)
  $src = [System.IO.File]::ReadAllText($target, [System.Text.Encoding]::UTF8)
  $marker = 'CPF_SIM_EDGE_QUALITY_20261129'
  if ($src.Contains($marker)) { Write-Host 'Dieses Simulations-Update ist bereits installiert.'; exit 0 }
  $rules = @(
    @('<option value="80">Schnell</option><option value="140">Normal</option><option value="180" selected>Hoch</option>', '<option value="100">Schnell</option><option value="220">Normal</option><option value="320" selected>Hoch</option>'),
    @('if(!Number.isInteger(resolution)||resolution<30||resolution>180)', 'if(!Number.isInteger(resolution)||resolution<30||resolution>360)'),
    @('const maximumSamples=3000000;', 'const maximumSamples=12000000;'),
    @('const n=Math.max(1,Math.ceil(length/(Math.min(dx,dy)*.45)));', 'const n=Math.max(1,Math.ceil(length/(Math.min(dx,dy)*.35)));')
  )
  foreach($rule in $rules) {
    $needle=[string]$rule[0]
    $pos=$src.IndexOf($needle,[System.StringComparison]::Ordinal)
    if ($pos -lt 0 -or $src.IndexOf($needle,$pos+1,[System.StringComparison]::Ordinal) -ge 0) { throw "Quellcodeversion nicht kompatibel; erwarteter Abschnitt nicht eindeutig gefunden: $needle" }
  }
  foreach($rule in $rules) { $src=$src.Replace([string]$rule[0], [string]$rule[1]) }
  $src = $src.Replace('const maximumSamples=12000000;', "/* $marker */`nconst maximumSamples=12000000;")
  if (-not $src.Contains($marker)) { throw 'Update-Marker konnte nicht eingesetzt werden.' }
  $backup="$target.bak-sim-$(Get-Date -Format yyyyMMdd-HHmmss)"
  Copy-Item -LiteralPath $target -Destination $backup -ErrorAction Stop
  $temp = "$target.new"
  [System.IO.File]::WriteAllText($temp,$src,$enc)
  Move-Item -LiteralPath $temp -Destination $target -Force
  Write-Host "OK: Simulation mit feineren Kanten aktualisiert.`nSicherung: $backup"
  Write-Host 'Hinweis: Dies ist eine feinere 2,5D-Rastersimulation, keine volumetrische Praezisionssimulation.'
  exit 0
} catch {
  Write-Host "FEHLER: $($_.Exception.Message)" -ForegroundColor Red
  exit 1
}