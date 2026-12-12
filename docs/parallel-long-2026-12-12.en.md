# Parallel to long edge and contour parallel – 12 December 2026

[Deutsch](parallel-long-2026-12-12.md)

Pocket milling offers Contour parallel, Parallel to long edge and Trochoidal milling under Passes/milling parameters. Contour parallel names the previous normal clearing-front method; saved normal settings remain compatible. The new parallel method detects the long direction using the contour’s oriented minimum bounding rectangle, including rotated contours. Main straight passes run lengthwise; stepovers run across the short direction. Square or round regions receive a deterministic direction. Manual angle/edge picking is not included in this update.

Cutter clearance, allowance, islands, separated cutting intervals, safe retracts and material engagement between passes are checked. The first long entry stripe, like the existing initial pocket entry, is excluded from the between-pass engagement bound. Helix, ramp and vertical entry remain available. Straight rows use a conservative 80 percent of the configured stepover. Residual regions and boundaries use the proven contour-front planner; a verified boundary-only cleanup is used where island-free raster clearing is sufficient. Islands may cause additional empty travel; later optimization remains open. Keep tool down is respected.

Surface roughing also offers Parallel to long edge: the longer X/Y stock side is chosen automatically, with geometry, islands and allowance verified in the transformed planning frame and transformed back correctly. Methods persist and reopen. Postprocessor geometry verification accepts the new parallel method and the earlier trochoidal pocket method; existing export restrictions remain active.

Validation: all 67 shared numerical suites passed. Additional final checks of direct boundary cleanup and safe transfers passed. Pockets at 0°, 90°, 30°, islands, all three entries, material engagement, rotated geometry and tall Y stock checked. Actual browser workers confirm pocket method, Y-oriented surface roughing, reopening, DE/EN, final contours and post geometry checks; existing trochoidal workers also checked. User and native Linux acceptance remain pending.

Private cumulative CNC-PathForge-Parallelbahnen-Update.zip includes all previous local updates. Build 2026.12.12-parallel-long.1. Verify updaters on isolated Windows/POSIX fixtures. No installation or publication.
