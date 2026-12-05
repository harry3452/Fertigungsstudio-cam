CNC PathForge Studio - Mach4 strategy test update

Close the app, extract ZIP completely and run Update-starten.cmd. The original HTML is verified and backed up. Includes all previous Mach4 changes and single/setup selection. Accepts eight known baselines including 0.3.4, initial post and setup post. No new launcher or library data.

Facing, inside/outside contours, pockets with/without islands, surface roughing, linked finishing, trochoidal milling and drilling are recognized as calculated individual paths. Select in the tree, open Post, choose RPM and length reference. If no direction is stored, explicitly select M3/M4 in the post. Stored strategy directions are not overwritten. Generate and export NC.

Whole setup: every operation in tree order, including hidden ones, still with one shared tool. Other tools are never silently skipped. Roughing/finishing sources and geometry are checked; recalculate missing or stale paths. Known experimental planners retain their flags and receive targeted source/geometry validation; arbitrary previews remain blocked.

Drilling emits existing G0/G1 moves, no G81/G83 cycles. No M6/tool changes, collision certification or machine approval. User and Mach4 configuration validation remain pending.
