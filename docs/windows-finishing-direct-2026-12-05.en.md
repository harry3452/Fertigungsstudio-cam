# Direct finishing connections

[Deutsch](windows-finishing-direct-2026-12-05.md) · [English](windows-finishing-direct-2026-12-05.en.md)

User confirmed finishing worked but reported a return to XY0 between passes. The cause was the outside-stock anchor inherited by each radial pass. Cutting runs are now connected directly at clearance; no outside-anchor return between passes,contours or floor runs. The operation starts above its first cutting contour and ends retracted at its last contour. Cutting endpoints,radial allowance division,full-depth wall passes and optional spring pass remain. Simulation and NC use the same path.

**Recalculate finishing after updating.** Previous connection-policy caches are blocked for preview and export.

21 JS suites plus real-CAM browser checks passed. Regression explicitly checks multiple radial passes and spring pass without XY-zero/negative outside anchors,preserved contour cuts,vertical entries and safe rapids. Ten updater baselines and original backups tested in isolation. User validation of this correction remains pending; no collision or machine approval.

[Update sources](../windows/updates/finishing-direct-2026-12-05/). Development branch dev/mach4-post-20261205; not in the full0.3.4 installer.
