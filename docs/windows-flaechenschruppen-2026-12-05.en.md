# Conventional surface roughing and prepared trochoidal milling

[Deutsch](windows-flaechenschruppen-2026-12-05.md)

User clarification: conventional roughing around raised features, with trochoidal milling kept separately. Milling → Surface roughing generates straight parallel clearing passes, without trochoids. Milling → Trochoidal milling (prepared) retains the previous experimental trochoidal planner as a separate choice. Both use automatic model projection after target-face/height selection, the left sidebar and Tool/Geometry/Heights/Passes/Entry tabs.

Existing operations previously called Adaptiv schruppen without an explicit method switch to conventional surface roughing when edited/recalculated. Geometry and cutting values are retained; recalculate the path. Explicit trochoidal operations are stored with method=trochoidal and remain separate. Conventional method: method=parallel, geometry_source=parallel-open-stock. Existing pocket strategies are unchanged.

Conventional passes: horizontal straight cuts in alternating directions, stepover 3 to 80 percent of cutter diameter. Islands are analytically expanded by cutter radius plus radial allowance; circular caps/segment clearances exclude occupied intervals. Connections use direct clearance checks or an analytically checked free-space grid around features. Z entry occurs outside stock for each layer, returning to the outside position before retract. No vertical plunges into existing material. Links can cut full width: NO constant-engagement guarantee, and this is not an adaptive/trochoidal strategy. Choose suitable cutting values.

Scope: open rectangular stock, all four sides accessible. Conservative full-model projection remains protected at all depth layers; internal holes within raised features and areas underneath overhangs are not cleared. Residual material can remain near contours/narrow regions; separate finishing remains open. No 3D freeform, fixture/holder collision or machine approval. Limits: 95000 conventional moves/200 depth layers/2000 rows, no truncation. Trochoidal limits/history: [report](windows-adaptiv-2026-12-05.en.md).

Checks: 18 layers at 0.5-mm stepdown around two islands yield 5886 moves, no trochoids, straight cuts, analytic island/allowance clearance and safe outside positions. Existing local 200 x 100 x 35-mm test model, target Z25, D8/35-mm flute length, ae1.6/ap0.5 yields 16420 moves/20 layers. Parameters are developer fixtures; private models stay local. Real browser checks target-face-only picking, automatic features, conventional worker-generated paths, cancellation, settings/project round-trip, DE/EN help and stale references. Existing trochoidal geometry/engagement and recognition checks passed. User validation of the conventional strategy PENDING.

Test update: Update-Downloads/CNC-PathForge-Flaechenschruppen-Update.zip; extract and run Update-starten.cmd. No new native dependency, not a full installer, no automatic installation or main promotion.
