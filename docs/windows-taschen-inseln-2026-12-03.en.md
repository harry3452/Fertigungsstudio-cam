# Pockets and islands: consistent settings sidebar

[Deutsch](windows-taschen-inseln-2026-12-03.md)

Pocket milling with islands: Tool/Geometry/Heights/Passes/Entry tabs, both feeds under Tool and compact sidebar help. Pick pocket boundary and island edges on the main model; selected islands are listed and individually removable. Selection status and Cancel now remain on the left, with no banner over the model. Island paths use the existing island-aware polygon planner with clearance verification. Vertical entry only for now; ramp/helix not enabled yet. No 3D collision or material-clearance approval. Close app, extract ZIP completely and run Update-starten.cmd. Includes all previous updates. Automated checks passed; user validation pending. Not a complete installer.

Existing islands were already selectable, but the operation used a rectangular Rust path before trying to optimize/verify against islands. The island branch now directly calls the existing island-aware raster planner. Islands are explicit 2D protected regions over the full machining depth, not inferred 3D remaining stock. Their geometric and clearance checks remain mandatory. Saved selections retain CAD IDs and Z. Existing unverified ramp/helix choices are disabled and rejected before planning rather than failing late. Allowances and separate finishing operations are not part of this change.

Tests: pocket-islands.test.cjs verifies two islands, outside/duplicate rejection and tool-clearance checks. pocket-islands.browser.cjs uses a generated stepped STL, real screen-selected inner boundary at Z11 and two island edges; individually removes/re-adds an island, saves/reopens, calculates a path to Z5 with safe retract Z21, verifies all island clearances and English sidebar help. Selection instructions/Cancel stay in the left dialog. Catalog/inline-script/path-rendering tests pass; screenshots inspected. No private model included; actual installed-user validation pending.

HTML SHA256 5723128c978a75193c9a2c9019a0c0911d76064e238d0ee25de925e34ebb6953. Update: Update-Downloads/CNC-PathForge-Taschen-Inseln-Update.zip.
