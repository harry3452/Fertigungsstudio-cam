param([int]$Port=47633,[switch]$ProbeOnly)
$ErrorActionPreference='Stop'
Add-Type -AssemblyName System.Windows.Forms
$device=$null;$sensor=$null;$listener=$null
function Release-Com($value){if($null -ne $value -and [Runtime.InteropServices.Marshal]::IsComObject($value)){[void][Runtime.InteropServices.Marshal]::FinalReleaseComObject($value)}}
function Read-State {
 $translation=$null;$rotation=$null
 try {
  [Windows.Forms.Application]::DoEvents()
  $translation=$sensor.Translation;$rotation=$sensor.Rotation
  $a=[double]$rotation.Angle
  $axes=@([double]$translation.X,[double]$translation.Y,[double]$translation.Z,([double]$rotation.X*$a),([double]$rotation.Y*$a),([double]$rotation.Z*$a))
  for($i=0;$i -lt 6;$i++){if([double]::IsNaN($axes[$i]) -or [double]::IsInfinity($axes[$i])){$axes[$i]=0};$axes[$i]=[Math]::Max(-100000,[Math]::Min(100000,$axes[$i]))}
  return @{protocol='cpf-3dmouse-v1';connected=[bool]$device.IsConnected;deviceType=[int]$device.Type;axes=$axes;error=''}
 }catch{return @{protocol='cpf-3dmouse-v1';connected=$false;axes=@(0,0,0,0,0,0);error='3DxWare meldet keine nutzbaren Sensordaten.'}}
 finally {Release-Com $translation;Release-Com $rotation}
}
try {
 $device=New-Object -ComObject 'TDxInput.Device'
 $sensor=$device.Sensor
 $device.Connect()
 if($ProbeOnly){Read-State | ConvertTo-Json -Compress;exit 0}
 $listener=[Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,$Port);$listener.Start()
 Write-Host 'CNC PathForge Studio - 3Dconnexion Verbindung' -ForegroundColor Cyan
 Write-Host "Lokaler Anschluss: 127.0.0.1:$Port"
 Write-Host 'Dieses Fenster waehrend der Benutzung offen lassen. Beenden mit Strg+C.'
 Write-Host 'Im Programm: Einstellungen > 3D-Maus > Aktivieren und Speichern.'
 $allowed=@('http://127.0.0.1:47632','http://127.0.0.1:48632')
 while($true){
  [Windows.Forms.Application]::DoEvents()
  if(!$listener.Pending()){Start-Sleep -Milliseconds 5;continue}
  $client=$listener.AcceptTcpClient();$stream=$null
  try {
   $stream=$client.GetStream();$stream.ReadTimeout=400;$stream.WriteTimeout=400
   $request=New-Object IO.MemoryStream;$buffer=New-Object byte[] 1024;$header=''
   while($request.Length -lt 8192){$read=$stream.Read($buffer,0,$buffer.Length);if($read -le 0){break};$request.Write($buffer,0,$read);$header=[Text.Encoding]::ASCII.GetString($request.ToArray());if($header.Contains("`r`n`r`n")){break}}
   $originMatch=[regex]::Match($header,'(?im)^Origin:\s*([^\r\n]+)');$origin=$originMatch.Groups[1].Value.Trim()
   $allowedOrigin=$allowed -contains $origin
   $status='200 OK';$payload='';$extra=''
   if(!$allowedOrigin){$status='403 Forbidden';$payload='Origin not allowed.'}
   elseif($header -notmatch '^(GET /state|OPTIONS /state) HTTP/1\.[01]\r\n'){$status='404 Not Found';$payload='Not found.'}
   else {
    $extra="Access-Control-Allow-Origin: $origin`r`nVary: Origin`r`nAccess-Control-Allow-Methods: GET, OPTIONS`r`nAccess-Control-Allow-Private-Network: true`r`n"
    if($header.StartsWith('GET ')){$payload=Read-State | ConvertTo-Json -Compress}
   }
   $bytes=[Text.Encoding]::UTF8.GetBytes($payload)
   $response="HTTP/1.1 $status`r`nContent-Type: application/json; charset=utf-8`r`nContent-Length: $($bytes.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n$extra`r`n"
   $head=[Text.Encoding]::ASCII.GetBytes($response);$stream.Write($head,0,$head.Length);if($bytes.Length){$stream.Write($bytes,0,$bytes.Length)};$stream.Flush()
  }catch {Write-Verbose $_.Exception.Message}
  finally {if($stream){$stream.Dispose()};$client.Close()}
 }
}catch {Write-Host ('3D-Maus-Verbindung nicht gestartet: '+$_.Exception.Message) -ForegroundColor Red;exit 1}
finally {if($listener){$listener.Stop()};if($device){try{$device.Disconnect()}catch{}};Release-Com $sensor;Release-Com $device}