@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Update-DXF-3D.ps1"
if errorlevel 1 (
 echo Update fehlgeschlagen / Update failed.
)
pause
