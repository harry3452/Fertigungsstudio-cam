# Boundary passes after trochoidal milling – 12 December 2026

[Deutsch](trochoidal-contour-2026-12-12.md)

After orbit clearing, reachable outer and island contours are followed at every cutting depth. Additional small offsets remove orbit remnants before the final accurate loop when necessary. Cutter radius and the configured radial allowance are retained; this does not add a zero-allowance finishing operation. Links and residual cuts are checked against previously cut paths and the permitted radial engagement. Unsafe links retract. Inaccessible remnants are skipped and visibly reported; full-width cuts are not used to force completion. The geometric offset still supports convex outer/island boundaries; unsupported shapes are rejected.

Applies to trochoidal pockets, closed trochoidal slot boundaries and raised features in trochoidal surface clearing. Existing parameters are retained. Old saved trochoidal paths and dependent finishing paths require recalculation; unrelated path types are not globally invalidated.

Validation: all 66 shared numerical suites passed. Additional checks cover exact straight contours at two depth levels, 0.5 mm allowance, staged residual cuts, material proof, islands, safe retracts and original-stock clearance height. Isolated browser checks confirm contour cleanup in actual pocket, slot and surface workers, helix entry, cache/reopening and project parameters. Final project-signature checks passed. User and native Linux acceptance remain pending.

Private cumulative CNC-PathForge-Wirbelkontur-Update.zip includes all previous local updates. Build 2026.12.12-trochoidal-contour.1. Verify updaters on isolated Windows/POSIX fixtures. No installation or publication.
