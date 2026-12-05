# Finishing passes, spring pass and connections

[Deutsch](windows-finishing-passes-2026-12-05.md) · [English](windows-finishing-passes-2026-12-05.en.md)

**Finishing → Passes:** wall finishing pass count1–100. Source radial allowance minus remaining allowance is divided equally across the count. Every pass uses full machining depth; cutting length is checked. Optional spring pass repeats the final finished contour once without further infeed and is additional to the count. Default1 pass,spring pass off. Floor stepdown/stepover apply only to floor paths. Settings persist in the project,DE/EN help included; wall options are disabled for floor-only work.

Long open-stock finishing links were inherited from the parallel roughing planner. The actual finishing path now replaces these with clearance retract,XY transfer and vertical re-entry. Connected contour cutting endpoints remain intact; return to the outside point occurs at clearance. NC and simulation share the same path. Old finishing caches using previous wall/connection policies are blocked and must be recalculated. Rounded outside anchors and an exact final remaining allowance prevent numerical false positives with multiple radial passes.

Automated:21 JS suites covering full wall depth,equal radial division,an identical extra spring pass,independent floor layers,elevated connections and rejection of old paths. Real-CAM browser checks standard finishing sources and model-based surface roughing,3 full-depth wall passes plus spring pass,unchanged source parameters,shared simulation/NC,complete download,persisted and English fields. Nine update baselines with original backups tested in isolation. User/machine validation remains pending.

[Update sources](../windows/updates/finishing-passes-2026-12-05/). Development branch dev/mach4-post-20261205,not in the full0.3.4 installer. No collision approval; full axial cutting depth requires suitable tool/machine parameters.
