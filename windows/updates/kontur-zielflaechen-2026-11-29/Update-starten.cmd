@echo off
chcp 65001 >nul
echo CNC PathForge Studio bitte vor dem Update schliessen.
pause
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0Update-Kontur-Zielflaechen.ps1"
echo.
pause
