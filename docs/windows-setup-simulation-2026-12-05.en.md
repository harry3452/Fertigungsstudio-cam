# Simulate complete setup · 2026-12-05

[Deutsch](windows-setup-simulation-2026-12-05.md)

User reports complete setup fails to start. Reproduced: facing-finishing source incorrectly reported missing; mixed clearance heights produce invalid rapid height. Wall-only pocket finishing also failed to associate with its pocket tree entry because its generated path identifies as a contour.

Fixed in shared operation-simulation.js: same source validation as finishing editor, cache association through finishing-source identity, common highest clearance plane for air travel. Cutting coordinates below each original safety plane remain intact. Per-move tool/feed data, tree order and newly transformed WCS coordinates are retained. Path validation is not weakened. Missing/stale calculations and finishing before source remain rejected; German/English error cards replace status-only failures.

Automated checks passed: standard-finishing.browser.cjs with real CAM service – six mixed operations, facing/contours/pockets with finishing, different clearances, actual setup-Sim control, wall-only pockets, independent tools/feeds, WCS, safe rapids and preserved final depths. Negative cases: uncalculated path, stale source, invalid order; English error card. finishing.browser.cjs passed with both parallel and trochoidal sources, including setup and field help. The help test now dismisses the deliberately shown error card first.

Update sources: windows/updates/setup-simulation-2026-12-05; local ZIP: Update-Downloads/CNC-PathForge-Setup-Simulation-Update.zip. Includes prior view/allowance changes. After restart calculate every path, explicitly refresh finishing source if requested, then Setup > Sim. User installation not modified automatically; user confirmed the setup correction works on 2026-12-05. Existing geometry, move-count, collision and NC limits are unchanged.

The extracted final ZIP passed from project-replacement, allowance and view-button versions: payload and original-backup hashes match. Locale keys/embeds, error translation and documentation links checked. 58 scripts parse.

## User feedback

On 2026-12-05 the user explicitly confirms that complete setup simulation works. The correction is confirmed in the project used; individual cases above remain separate automated evidence. This report does not additionally confirm other new features.
