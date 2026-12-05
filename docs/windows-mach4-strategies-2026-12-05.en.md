# Mach4: additional strategies

[Deutsch](windows-mach4-strategies-2026-12-05.md) · [English](windows-mach4-strategies-2026-12-05.en.md)

The reported rejection was caused by the facing/contour restriction. Post now recognizes the selected facing, inside/outside contour, pocket, surface roughing, linked finishing, trochoidal or drilling operation. Single/setup selection remains visible. Uses current individual cached paths; display and aggregate setup paths are not export sources.

Explicitly choose RPM and length reference. When a strategy has no saved spindle direction, the post shows an M3/M4 selector with contextual help. Stored strategy directions remain authoritative. Feeds, cutting length and tool are checked; drilling requires a drill and emits the existing individual moves, not canned cycles.

Known experimental planners are checked against strategy identity, geometry marker, allowances, finishing source and sections. Surface/trochoidal roughing and open-stock finishing rerun their geometry verifiers; pockets check the outer boundary and islands. Preview flags remain intact; unknown or mismatched preview paths remain blocked. Finishing sources are checked for staleness and order. This does not certify fixtures, collisions or machine safety.

Setup still requires one shared tool; mixed tools block the entire output. Common transition clearance and source/order guards remain. Limits:100000 moves, no tool changes, canned drilling cycles, turning, laser or5 axes.

Automated:19 JS suites using actual generated paths and independent comparison of every emitted endpoint; rejection tests for changed geometry/finishing source and arbitrary preview flags. Real-CAM browser checks facing/contours/pockets and their finishing, model-based surface roughing plus linked finishing as a setup, complete download, drill kernel and explicit spindle direction/English. Eight update baselines with original backups tested in isolation. New extension awaits user testing; no actual controller execution confirmed.

[Update sources](../windows/updates/mach4-strategies-2026-12-05/) · Development branch dev/mach4-post-20261205. Not in the full0.3.4 installer.
