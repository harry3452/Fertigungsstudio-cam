# Adaptive open-stock roughing: first test version

[Deutsch](windows-adaptiv-2026-12-05.md)

Milling → Adaptive roughing creates a separate operation with Tool/Geometry/Heights/Passes/Entry tabs. Both feeds are under Tool; profile feed, stepdown and engagement values are proposed and editable. Pick every raised feature as an island and a horizontal target face on the main model, while the sidebar stays open. Radial allowance protects islands; floor allowance remains above target Z.

Scope: open rectangular stock, all four sides accessible; outside Z entry. Islands are fixed 2D protected regions over every depth layer. No closed adaptive pockets, variable-height/3D surfaces, automatic feature recognition, preceding-operation stock transfer or finishing operation yet. Trochoidal orbit space exceeds cutter diameter: D8 needs about 14 mm plus radial allowances. Narrow patches remain reported as estimated residual area. Cycle times are not optimized.

Algorithm: independent 24-segment trochoidal loops grow from cleared disks, with centre advance bounded by radial penetration and a conservative circular contact-angle equivalent. Analytic polygon checks protect islands/allowances. A conservative cell stock model skips cleared regions and routes additional cleanup targets; this is not the previous raster path renamed. XY stock is reset for each depth layer. No exact 3D stock or physical force/collision approval is claimed.

Calculation runs in a cancellable worker; inputs are locked while computing, tabs remain readable. Changing part/stock placement invalidates old picks. Project round-trip retains operation parameters and island geometry; ambiguous model reloads may require reselection. Limits: 95000 moves, 200000 centre nodes, 400000 stock cells. Larger cases fail with a visible message rather than returning a truncated path.

Checks passed: adaptive-clearing.test.cjs independently samples island clearance and stock contact, verifies depth/allowances and reported narrow passages, and rejects invalid geometry/gouges. A separate 0.15 mm stock sampler measures 0.782 mm contact-equivalent engagement for requested 0.8 mm; its deliberately wrong full-slot control measures 1.739 mm and is rejected (sampling tolerance 0.30 mm). adaptive-workbench.browser.cjs uses actual island/target-face clicks, cancellable real worker calculation, responsive UI, locked fields, project serialization, reopening, English illustrated help and stale-geometry rejection. Screenshot inspected; no uncaught errors. User validation pending.

Test ZIP: Update-Downloads/CNC-PathForge-Adaptiv-Update.zip. Includes a generated example STL, no new native dependency. Source remains on the development branch; no main release change.
