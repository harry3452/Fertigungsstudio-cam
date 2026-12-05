# Allowances and correct finishing source · 2026-12-05

[Deutsch](windows-aufmass-schlichtquellen-2026-12-05.md)

**Prepared for user testing.** The previous finishing selector supported only surface/trochoidal roughing and fell back to another source when a different strategy was selected. It now inherits the selected supported operation; missing/stale sources produce an error instead of being substituted. Source strategy and source name are visible.

| Source | Roughing allowance | Separate finishing |
|---|---|---|
| Facing | Floor allowance under Heights | Surface with independent tool and passes |
| Outside/inside contours | Floor under Heights, radial under Passes | Respective boundary to target plus remaining allowance |
| Pockets | Floor under Heights, radial under Passes | Floor and/or walls, including selected islands |
| Surface/trochoidal roughing | Existing radial/floor allowances | Existing separate floor/wall passes retained |

Floor allowance raises the actual toolpath bottom. Radial allowance increases cutter-centre clearance to the boundary and protects pocket walls/islands; the displayed and simulated tool diameter stays physical. Nominal boundaries and target heights remain stored.

Usage: calculate source, select it in the tree, **Milling → Finish from roughing**. Finishing tool, feeds, stepdown, stepover and remaining allowances are independent. After a source changes, recalculate it then **Refresh source**. Existing older finishing entries may need explicit reassignment/refresh; a previously incorrect association cannot be inferred from the file. Changed/deleted sources or invalid ordering invalidate cached paths.

Checks: standard-finishing-live.cjs uses the real local CAM core for outside/inside contours and facing, and checks pockets with/without islands, target/remaining allowances, physical tool data, boundary clearance and cancellation. standard-finishing.browser.cjs checks saved allowance fields, actual XY/Z stock, selected source/type, independent cutter, unchanged roughing source, cancellation, stale sources and English. Existing finishing.browser.cjs passed with both surface/trochoidal sources; finishing, parallel roughing and island-pocket core checks also passed. No automatic changes to the user's installed app.

Limits: existing 2.5D geometry/convexity restrictions remain. Pocket/inside-contour entry assumes a cleared or predrilled entry. No exact residual-stock, 3D/holder-collision or NC/machine-safety approval. Existing concentric pocket roughing adds 0.012 mm safety clearance; new pocket finishing wall passes use 0.001 mm geometric verification tolerance. Other processes and unimplemented 3D strategies are not added.

Update sources: windows/updates/aufmass-schlichtquellen-2026-12-05. Local ZIP: Update-Downloads/CNC-PathForge-Aufmass-Schlichtquellen-Update.zip. Requires the confirmed project-replacement version; only HTML is checked, backed up and replaced. Host and libraries stay intact. User validation of this follow-up update pending.

The extracted final ZIP was applied in isolation to the confirmed project-replacement version: payload and original-backup hashes match. Browser checks confirm Heights placement for all three new standard sources; locale keys and embedded catalogs match.
