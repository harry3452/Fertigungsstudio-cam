# Local diagnostics

Settings → Diagnose / Open diagnostics. Errors, UTC timestamps, current form values and operation overview are retained locally (last 150 entries) in this browser profile. Export JSON for investigation; no automatic transmission. Clearing browser data removes the log. JavaScript errors, rejected promises, console errors and UI strategy errors are captured; native crashes and errors never exposed to JavaScript are not covered. No automatic disk log or remote access. No CAD bodies, meshes or complete toolpaths stored. Close app, extract ZIP and run Update-starten.cmd. Includes accumulated private changes; no public upload. Native Linux acceptance pending.

## Build identification

UI build: 2026.12.11-diagnostics.2. New events identify the UI release and exact UI build separately from the installed native runtime version. Export metadata contains these fields even if no errors exist. Old events are retained unchanged. A small HTML update does not upgrade the native launcher. User exported a real log successfully; it contains a ResizeObserver notification twice, not a recorded machining failure. This change does not fix that layout notification. Targeted tests and embedding/syntax checks passed; new user acceptance pending.
