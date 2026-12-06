param([Parameter(Mandatory=$true)][string]$OutputDirectory)
$ErrorActionPreference='Stop';$ProgressPreference='SilentlyContinue'
$out=[IO.Path]::GetFullPath($OutputDirectory)
if(Test-Path -LiteralPath $out){throw 'Use a new empty output directory.'}
[void][IO.Directory]::CreateDirectory($out)
$pythonZip=Join-Path $out 'python-download.zip'
Invoke-WebRequest 'https://www.python.org/ftp/python/3.13.11/python-3.13.11-embed-amd64.zip' -OutFile $pythonZip -UseBasicParsing
if((Get-FileHash $pythonZip).Hash -ne '1EC066FB61BA5E8C73E29E048CD07C26850F74585E3A116005135B31B8004890'){throw 'Python archive hash mismatch.'}
Expand-Archive -LiteralPath $pythonZip -DestinationPath $out
$pipWheel=Join-Path $out 'pip.whl'
Invoke-WebRequest 'https://files.pythonhosted.org/packages/07/25/ee8c38ae72d66b844ce8eb9711ba905dba21ca1a8a0c960057c41cd23337/pip-26.3-py3-none-any.whl' -OutFile $pipWheel -UseBasicParsing
if((Get-FileHash $pipWheel).Hash -ne 'F3B60B20FFAADD4415ED7957212A38AC63FA4C5FA375BD0F4A797777940FAD13'){throw 'pip wheel hash mismatch.'}
"python313.zip`n.`npip.whl`nLib/site-packages`nimport site" | Set-Content (Join-Path $out 'python313._pth') -Encoding ASCII
& (Join-Path $out 'python.exe') -m pip install --no-cache-dir --disable-pip-version-check --no-warn-script-location --report (Join-Path $out 'pip-install-report.json') -r (Join-Path $PSScriptRoot 'requirements-lock.txt')
if($LASTEXITCODE -ne 0){throw 'Dependency installation failed.'}
Copy-Item -LiteralPath (Join-Path $PSScriptRoot 'laser_geometry.py'),(Join-Path $PSScriptRoot 'drawing_geometry.py'),(Join-Path $PSScriptRoot 'drawing_cli.py'),(Join-Path $PSScriptRoot 'requirements-lock.txt') -Destination $out
Write-Output 'Runtime built. Preserve package licenses and add Open CASCADE/VTK notices before redistribution; see README.en.md. Build tools/download archives need not be shipped.'
