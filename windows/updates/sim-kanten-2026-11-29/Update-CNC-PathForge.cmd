@echo off
setlocal
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Update-Simulation.ps1"
set "exitcode=%ERRORLEVEL%"
echo.
if not "%exitcode%"=="0" (echo UPDATE FEHLGESCHLAGEN. Die bisherige Installation bleibt unveraendert.) else (echo Update abgeschlossen. CNC PathForge Studio neu starten.)
pause
exit /b %exitcode%
