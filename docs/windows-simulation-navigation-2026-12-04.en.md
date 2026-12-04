# Material simulation navigation

[Deutsch](windows-simulation-navigation-2026-12-04.md)

Navigate material simulation: right drag = orbit; wheel = zoom at pointer; middle drag or Shift+right drag = pan. Fit or left double-click resets framing. Isometric/top presets remain available. Camera persists during playback, reverse seeking and visibility changes. Same navigation in WebGL and Canvas fallback. Includes yesterday's pocket/island and surface updates. Close app, extract ZIP completely and run Update-starten.cmd. Automated checks passed; simulation confirmed by the user on 4 December 2026. Not a complete installer.

Display-only camera shared by WebGL and software projection; cursor-anchored zoom, pointer capture/cancel and wheel scroll suppression. Geometry, removal values and toolpath coordinates are not transformed. Cached stock mesh is retained during camera-only navigation.

Checks: material-camera.test.cjs verifies orbit, exact pan, cursor anchoring, resize persistence, fit and top projection. material-camera.browser.cjs uses actual right/middle mouse drag and wheel events, checks camera retention during playback, fit/top controls, unchanged toolpath and DE/EN controls. Passed with WebGL and forced Canvas fallback; no uncaught browser errors. Installed-simulation confirmed by the user on 4 December 2026.

HTML SHA256 e7688ac2eb2f94ebb53ae8447a30f71fac4a8f0238705d2685a65eac68f66023. Update: Update-Downloads/CNC-PathForge-Simulation-Navigation-Update.zip.

Release scope: only the confirmed simulation is promoted to main/0.3.3. Earlier cumulative local ZIPs also contained experimental pocket changes; those are not approved by this confirmation.
