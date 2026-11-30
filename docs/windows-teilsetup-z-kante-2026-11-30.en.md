# Part setup: select a model edge as Z - 30 November 2026

[Deutsch](windows-teilsetup-z-kante-2026-11-30.md)

Status: developer tests passed; actual installed-application user validation pending. Not yet published as a confirmed feature.

Setup > Stock and material now offers Z · Select edge and Reverse Z (German UI labels). Click a straight 3D edge to make it positive Z. Picking applies orientation immediately and reopens setup; Reverse Z changes direction. Escape/Cancel returns without rotation and preserves typed stock values. DXF 2D is excluded.

This rigidly rotates the model rather than the camera. Stock refits to the new bounds while preserving each axis's existing margins. Origin resets to X=0/Y=0/stock top; the selected work coordinate system remains. Selecting Z also applies current stock/material inputs. Reselect contours and recalculate paths afterwards.

A validated right-handed 3x3 partOrientation matrix persists in the project. Original STL/STEP and preview bytes are unchanged. Project import verifies rotated bounds and rebuilds orientation from original data. STEP face normals, horizontal levels, wires and circle centres transform consistently. Shared picks are cleared and geometry/path fingerprints include rotation even if bounds stay unchanged.

Source: windows/modules/part-orientation.js embedded in desktop HTML, plus setup/picker/project validation hooks. Sharp geometric edges exclude coplanar triangle diagonals and known STEP circle chords. Tiny/crowded edges and coarse STL require further practical tests. This does not fix the separate unreliable STEP target-face issue or establish machining safety.

Tests: windows/tests/part-orientation.test.cjs covers proper/opposite/arbitrary rotations, invalid matrices, bounds, unchanged source and STEP normals/levels. part-orientation.browser.cjs actually clicks a tilted box edge, checks Z direction, stock fit, cancel, reversal, original bytes and real project-file import. No uncaught JS errors; 36 scripts passed syntax. Actual user geometry and resulting machining strategies remain unconfirmed.

Update directory: windows/updates/teilsetup-z-kante-2026-11-30. Base SHA256 32726536f3038fb6cb574cd6dafb52cb70094bec88d4069ee69cb0db96813010; result a5394482cd705efad9d020ed6f661a862e58f39bd87805e34544f0690ed0791c. The updater is tested on a copy, not installed automatically.

User follow-up: edges difficult to identify; preview/workspace too small. Not unconditionally confirmed. See [follow-up](windows-modellauswahl-2026-11-30.en.md).
