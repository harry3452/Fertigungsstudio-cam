# Loopback-only UI bridge for the Windows test build.
# Serves the CURRENT HTML from Quellcode rather than the older embedded EXE page.
# Only known /api endpoints are forwarded to the existing local Rust executable.
param(
    [Parameter(Mandatory=$true)][int]$Port,
    [Parameter(Mandatory=$true)][int]$TargetPort,
    [Parameter(Mandatory=$true)][string]$ReadyFile
)
$ErrorActionPreference = 'Stop'
$utf8 = [System.Text.UTF8Encoding]::new($false)
$ascii = [System.Text.Encoding]::ASCII
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$htmlFile = Join-Path $root 'Quellcode\fertigungsstudio-oberflaeche.html'
$listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
$stepRoute = '/api/step-convert'
$drawingRoute = '/api/drawing-convert'
$allowed = @('/api/facing','/api/contour','/api/poly-contour','/api/pocket','/api/drilling','/api/cancel')
function Write-Reply($stream, [int]$code, [string]$reason, [string]$contentType, [byte[]]$payload) {
    $head = "HTTP/1.1 $code $reason`r`nContent-Type: $contentType`r`nContent-Length: $($payload.Length)`r`nCache-Control: no-store`r`nX-Content-Type-Options: nosniff`r`nConnection: close`r`n`r`n"
    $h = $ascii.GetBytes($head)
    $stream.Write($h,0,$h.Length)
    if ($payload.Length) { $stream.Write($payload,0,$payload.Length) }
    $stream.Flush()
}
function Read-Http($stream) {
    $buf = New-Object byte[] 2048
    $all = New-Object System.IO.MemoryStream
    $headerEnd = -1
    while ($all.Length -lt 16000 -and $headerEnd -lt 0) {
        $n = $stream.Read($buf,0,$buf.Length)
        if ($n -le 0) { throw 'Request interrupted' }
        $all.Write($buf,0,$n)
        $raw = $all.ToArray()
        for ($i=0; $i -le $raw.Length-4; $i++) {
            if ($raw[$i] -eq 13 -and $raw[$i+1] -eq 10 -and $raw[$i+2] -eq 13 -and $raw[$i+3] -eq 10) { $headerEnd=$i+4; break }
        }
    }
    if ($headerEnd -lt 0) { throw 'Request header too large' }
    $bytes = $all.ToArray()
    $header = $ascii.GetString($bytes,0,$headerEnd)
    $request = ($header -split "`r`n")[0]
    if ($request -notmatch '^(GET|POST) (/|/api/[a-z-]+) HTTP/1\.[01]$') { throw 'Invalid request path' }
    $method=$Matches[1]; $route=$Matches[2]
    $match = [regex]::Match($header,'(?im)^Content-Length:\s*(\d+)\s*$')
    $length = if ($match.Success) { [int]$match.Groups[1].Value } else { 0 }
    if ($length -lt 0 -or $length -gt $(if ($route -eq $drawingRoute) { 11000000 } elseif ($route -eq $stepRoute) { 8000000 } elseif ($route -eq '/api/poly-contour') { 65536 } else { 1024 })) { throw ('RequestBodyTooLarge:{0}:{1}' -f $route,$length) }
    while ($bytes.Length -lt $headerEnd+$length) {
        $n=$stream.Read($buf,0,$buf.Length)
        if($n -le 0){throw 'Incomplete body'}
        $all.Write($buf,0,$n);$bytes=$all.ToArray()
    }
    if($method -eq 'POST') {
        $originMatch=[regex]::Match($header,'(?im)^Origin:\s*(\S+)\s*$')
        $ctypeMatch=[regex]::Match($header,'(?im)^Content-Type:\s*(\S+)\s*$')
        if(-not $originMatch.Success -or $originMatch.Groups[1].Value -ne "http://127.0.0.1:$Port" -or
           -not $ctypeMatch.Success -or $ctypeMatch.Groups[1].Value -ne $(if($route -eq $stepRoute){'application/x-fertigungsstudio-step'}else{'application/x-fertigungsstudio'})) {
            throw 'Invalid origin or content type'
        }
    }
    $body=New-Object byte[] $length
    if($length){[array]::Copy($bytes,$headerEnd,$body,0,$length)}
    return @{ Method=$method; Route=$route; Body=$body }
}
try {
    if (-not (Test-Path -LiteralPath $htmlFile -PathType Leaf)) { throw 'Current HTML missing' }
    $listener.Start()
    [System.IO.File]::WriteAllText($ReadyFile,'ready')
    while ($true) {
        $client = $listener.AcceptTcpClient()
        try {
            $client.ReceiveTimeout=10000; $client.SendTimeout=10000
            $stream=$client.GetStream()
            $r=Read-Http $stream
            if ($r.Method -eq 'GET' -and $r.Route -eq '/') {
                # Runtime link is injected only for this loopback-served page.
                # Opening the standalone HTML without Rust leaves demo mode active.
                $pageText=[System.IO.File]::ReadAllText($htmlFile,$utf8)
                $activation='<script>(function(){const w=globalThis.FertigungsstudioCamWorkbench;if(!w)return;w.connect(function(kind){const s=globalThis.FertigungsstudioStudio;if(!s)return;const op=s.project().operations.find(o=>o.kind===kind);const b=op&&Array.from(document.querySelectorAll("[data-op-id]")).find(x=>Number(x.dataset.opId)===op.id);if(b)b.click();else s.status("Bearbeitung ist noch nicht verfügbar.");});})();</script>'
                $pageText=$pageText.Replace('</html>',$activation+'</html>')
                $page=$utf8.GetBytes($pageText)
                Write-Reply $stream 200 'OK' 'text/html; charset=utf-8' $page
            } elseif($r.Method -eq 'POST' -and $r.Route -eq $drawingRoute) {
                $runner=Join-Path $root 'tools\drawing\python.exe'
                $helper=Join-Path $root 'tools\drawing\drawing_cli.py'
                if(!(Test-Path -LiteralPath $runner -PathType Leaf) -or !(Test-Path -LiteralPath $helper -PathType Leaf)) {
                    Write-Reply $stream 503 'Service Unavailable' 'text/plain; charset=utf-8' ($utf8.GetBytes('DXF-3D-Komponente fehlt. Das vollstaendige Zeichnungs-Testupdate installieren. / DXF 3D component missing. Install the complete drawing test update.'))
                    continue
                }
                $dir=Join-Path ([IO.Path]::GetTempPath()) ('cpf-drawing-'+[guid]::NewGuid().ToString('N'))
                [void][IO.Directory]::CreateDirectory($dir)
                try {
                    $inputPath=Join-Path $dir 'request.json';$outputPath=Join-Path $dir 'response.json'
                    [IO.File]::WriteAllBytes($inputPath,$r.Body)
                    $info=New-Object Diagnostics.ProcessStartInfo
                    $info.FileName=$runner;$info.Arguments='-B "'+$helper+'" "'+$inputPath+'" "'+$outputPath+'"'
                    $info.WorkingDirectory=Split-Path -Parent $runner
                    $info.UseShellExecute=$false;$info.CreateNoWindow=$true
                    $info.RedirectStandardOutput=$true;$info.RedirectStandardError=$true
                    $info.StandardErrorEncoding=$utf8
                    $proc=[Diagnostics.Process]::Start($info)
                    try {
                        $stdout=$proc.StandardOutput.ReadToEndAsync();$stderr=$proc.StandardError.ReadToEndAsync()
                        if(!$proc.WaitForExit(45000)){try{$proc.Kill()}catch{};throw 'Zeichnung: Zeitlimit 45 Sekunden / Drawing timeout 45 seconds.'}
                        if($proc.ExitCode -ne 0){$message=$stderr.Result;if($message.Length -gt 500){$message=$message.Substring(0,500)};throw $message}
                        if(!(Test-Path -LiteralPath $outputPath -PathType Leaf)){throw 'CAD response missing.'}
                        $length=(Get-Item -LiteralPath $outputPath).Length
                        if($length -le 0 -or $length -gt 11000000){throw 'CAD response exceeds limits.'}
                        $payload=[IO.File]::ReadAllBytes($outputPath)
                        Write-Reply $stream 200 'OK' 'application/json; charset=utf-8' $payload
                    } finally {$proc.Dispose()}
                } catch {
                    Write-Reply $stream 422 'Unprocessable Entity' 'text/plain; charset=utf-8' ($utf8.GetBytes([string]$_.Exception.Message))
                } finally {try{[IO.Directory]::Delete($dir,$true)}catch{}}
            } elseif($r.Method -eq 'POST' -and $r.Route -eq $stepRoute) {
                # Only the EXE bundled into the built Windows installer is accepted.
                # Never execute Windows Store Python aliases or implicitly download dependencies.
                $bundledExe=Join-Path $root 'tools\step\fst-step-import.exe'
                $bundleMarker=Join-Path $root 'BundledRuntime.marker'
                if(-not (Test-Path -LiteralPath $bundledExe -PathType Leaf)) {
                    if(Test-Path -LiteralPath $bundleMarker -PathType Leaf) {
                        $errorMessage='Die integrierte STEP-Komponente fehlt. Bitte Fertigungsstudio CAM neu installieren oder die Installation reparieren.'
                    } else {
                        $errorMessage='STEP ist in diesem Test-/Baupaket nicht enthalten. Es fehlt tools\step\fst-step-import.exe. Erst das fertig gebaute Windows-Setup enthaelt Python und Open CASCADE. STL/DXF funktionieren weiterhin.'
                    }
                    Write-Reply $stream 503 'Service Unavailable' 'text/plain; charset=utf-8' ($utf8.GetBytes($errorMessage))
                    continue
                }
                $runner=$bundledExe
                $dir=Join-Path ([System.IO.Path]::GetTempPath()) ('fst-step-'+[guid]::NewGuid().ToString('N'))
                [void][System.IO.Directory]::CreateDirectory($dir)
                try {
                    $inputPath=Join-Path $dir 'input.step';$outputPath=Join-Path $dir 'preview.stl';$topoPath=Join-Path $dir 'topology.json'
                    [System.IO.File]::WriteAllBytes($inputPath,$r.Body)
                    $processInfo=New-Object System.Diagnostics.ProcessStartInfo
                    $processInfo.FileName=$runner
                    $commonArgs='"'+$inputPath+'" "'+$outputPath+'" "'+$topoPath+'"'
                    $processInfo.Arguments=$commonArgs
                    $processInfo.UseShellExecute=$false;$processInfo.CreateNoWindow=$true
                    $processInfo.RedirectStandardError=$true;$processInfo.RedirectStandardOutput=$true
                    $processInfo.WorkingDirectory=$root
                    $proc=[System.Diagnostics.Process]::Start($processInfo)
                    try {
                        if(-not $proc.WaitForExit(45000)) {
                            try{$proc.Kill()}catch{}
                            Write-Reply $stream 422 'Unprocessable Entity' 'text/plain; charset=utf-8' ($utf8.GetBytes('STEP-Import hat das Zeitlimit von 45 Sekunden überschritten.'))
                            continue
                        }
                        if($proc.ExitCode -ne 0) {
                            $message=$proc.StandardError.ReadToEnd()
                            if($message.Length -gt 400){$message=$message.Substring(0,400)}
                            Write-Reply $stream 422 'Unprocessable Entity' 'text/plain; charset=utf-8' ($utf8.GetBytes('STEP-Import: '+$message))
                            continue
                        }
                    } finally {$proc.Dispose()}
                    if(-not(Test-Path -LiteralPath $outputPath -PathType Leaf)) {throw 'STL-Vorschau fehlt.'}
                    $length=[int64]([System.IO.FileInfo]::new($outputPath)).Length
                    if($length -lt 134 -or $length -gt 8000000){throw 'STL-Vorschau außerhalb der Größenbegrenzung.'}
                    $stlBytes=[System.IO.File]::ReadAllBytes($outputPath)
                    if(-not(Test-Path -LiteralPath $topoPath -PathType Leaf)){throw 'STEP-CAD-Topologie fehlt.'}
                    $topoRaw=[System.IO.File]::ReadAllBytes($topoPath)
                    if($topoRaw.Length -lt 100 -or $topoRaw.Length -gt 4000000){throw 'STEP-CAD-Topologie außerhalb der Größenbegrenzung.'}
                    $topoText=$utf8.GetString($topoRaw)
                    $payload=$utf8.GetBytes(('{"format":"stl","byteLength":'+$length+',"base64":"'+[Convert]::ToBase64String($stlBytes)+'","topology":'+$topoText+'}'))
                    Write-Reply $stream 200 'OK' 'application/json; charset=utf-8' $payload
                } finally {
                    try { [System.IO.Directory]::Delete($dir,$true) }catch{}
                }
            } elseif($r.Method -eq 'POST' -and ($allowed -contains $r.Route)) {
                $request=[System.Net.HttpWebRequest]::Create("http://127.0.0.1:$TargetPort$($r.Route)")
                $request.Method='POST';$request.ContentType='application/x-fertigungsstudio';$request.Proxy=$null
                $request.KeepAlive=$false;$request.ServicePoint.Expect100Continue=$false
                $request.Headers.Add('Origin',"http://127.0.0.1:$TargetPort")
                $request.ContentLength=$r.Body.Length;$request.Timeout=15000
                $out=$request.GetRequestStream()
                try{if($r.Body.Length){$out.Write($r.Body,0,$r.Body.Length)}}finally{$out.Close()}
                try{$response=$request.GetResponse()}catch [System.Net.WebException] {
                    if ($_.Exception.Response) { $response=$_.Exception.Response } else { throw }
                }
                try {
                    $memory=New-Object System.IO.MemoryStream
                    $respStream=$response.GetResponseStream()
                    $respStream.CopyTo($memory)
                    $data=$memory.ToArray()
                    $status=[int]$response.StatusCode
                    $reason= if($status -eq 200){'OK'}elseif($status -eq 409){'Conflict'}elseif($status -eq 422){'Unprocessable Entity'}else{'Error'}
                    $type=if($status -eq 200 -and $r.Route -ne '/api/cancel'){'application/json; charset=utf-8'}else{'text/plain; charset=utf-8'}
                    Write-Reply $stream $status $reason $type $data
                } finally {$response.Close()}
            }else{
                Write-Reply $stream 404 'Not Found' 'text/plain; charset=utf-8' ($utf8.GetBytes('Not Found'))
            }
        }catch {
            # This previously returned the unhelpful string 'Bridge error' for every
            # failure, including too-large polygon input and an unavailable Rust server.
            # Keep diagnostics local, never expose a PowerShell stack trace to the page.
            $detail = [string]$_.Exception.Message
            $status = 500
            $reason = 'Internal Server Error'
            if ($detail -match '^RequestBodyTooLarge:/api/[^:]+:(\d+)$') {
                $status = 413
                $reason = 'Payload Too Large'
                $explanation = 'Anfrage zu gross. Fuer Polygonkonturen sind maximal 64 KiB erlaubt. Konturtoleranz pruefen.'
            } elseif ($detail -eq 'Invalid origin or content type') {
                $status = 403
                $reason = 'Forbidden'
                $explanation = 'Ungueltige Anfragequelle oder Content-Type.'
            } elseif ($detail -match '^Invalid request path$') {
                $status = 400
                $reason = 'Bad Request'
                $explanation = 'Ungueltiger Anfragepfad.'
            } elseif ($_.Exception -is [System.Net.WebException]) {
                $status = 502
                $reason = 'Bad Gateway'
                $explanation = 'Rust-Vorschaudienst nicht erreichbar oder Zeitlimit ueberschritten. Bitte Startfenster pruefen.'
            } else {
                $explanation = 'Interner Fehler der UI-Bruecke. Details im Protokoll Fertigungsstudio-CAM-Bridge.log im TEMP-Ordner.'
            }
            try {
                $logPath=Join-Path ([System.IO.Path]::GetTempPath()) 'Fertigungsstudio-CAM-Bridge.log'
                [System.IO.File]::AppendAllText($logPath,([DateTime]::UtcNow.ToString('o') + ' ' + $detail + "`r`n"),$utf8)
            } catch {}
            try {Write-Reply ($client.GetStream()) $status $reason 'text/plain; charset=utf-8' ($utf8.GetBytes($explanation))} catch {}
        }finally { $client.Close() }
    }
} finally { $listener.Stop();Remove-Item -LiteralPath $ReadyFile -ErrorAction SilentlyContinue }
