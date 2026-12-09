# Keep tool down – private test update

[Deutsch](keep-tool-down-2026-12-09.md)

Close the application, extract the ZIP and run Update-starten.cmd. The updater verifies known previous versions and creates a backup. The user installation is not changed automatically here.

A Keep tool down switch is available under Passes:
- Pocket: same-depth feed links, including routes around islands. Full cutter diameter including radial allowance is checked against pocket walls and islands. Redundant ramp entries at the same depth are removed.
- Facing: activate existing zigzag turning arcs.
- Contour: activate the existing contour ramp; set its angle under Entry.

Clearance retracts remain for depth changes, narrow passages or routes that cannot be found. Search work and move count are bounded. These are feed links with 2D geometry checks, not proof of previously cleared material or holder/fixture clearance. Other strategies retain their existing linking logic.

Projects with the new pocket linking enabled use format v14, which older applications cannot open. Existing projects remain readable. The sample project contains a two-island model and calculated paths.

Personal developer version with NC export, not for public distribution. Not uploaded to GitHub; continue accumulating changes locally as requested. User acceptance pending; no machine approval. Linux script checked under Git Bash; native Linux acceptance of this update pending.

Validation: 50 numerical suites, independent cutter-clearance sampling, island detour and blocked narrow passage, entry metadata after linking, actual model/browser selection of two islands, measurably fewer Z retracts, switch off/on, Mach4 replay, v14 model/cached-path roundtrip and facing/contour switches passed.
