# Contour from individual edges – private test update

[Deutsch](contour-chain-2026-12-09.md)

Close the application, extract the ZIP and run Update-starten.cmd. The updater verifies known previous versions and creates a backup. The user installation is not changed automatically here.

Contour milling → Geometry → Contour from individual edges:
1. Choose a horizontal edge plane and click model edges in order. STEP arcs are offered as connected edges.
2. For a missing outside edge, enable Bridge gaps with straight lines and click the next edge. Confirmed straight construction bridges appear dashed orange; selected edges are green. Pocket inside edges are not added automatically.
3. Undo the last selection or reverse direction as needed. Close contour explicitly adds the final straight connection; then Apply contour and calculate the toolpath.

Edges define the XY contour; the previous start-Z height is retained, or stock top for a new operation. Edges in one chain must share a plane. Self-intersections and unconfirmed gaps are rejected. Only closed 2D chains are machined; this is not arbitrary open 3D-curve machining. STEP curves remain polygonally approximated for calculation.

Verified with PathForge_25D_V2.step: nine outside edges/arcs and one confirmed 38 mm bridge across the open edge pocket. The calculated outside toolpath passes outside the pocket instead of following its inside edges. The sample project includes the model, chain and calculated contour ramp. Chain projects use format v15; older applications cannot open them. Existing projects remain readable.

Personal developer version with NC export, not for public distribution. Still no GitHub upload. User acceptance pending; no machine/collision approval. Linux script checked under Git Bash; native Linux acceptance of this update pending.

Validation: 51 numerical suites; physical model-edge clicks, explicit gap approval, reverse direction, right-drag during/after picking, exact 38 mm bridge, Rust outside path excluding pocket inside edges, model-backed Mach4 verification, v15 model/chain/cached-path roundtrip and DE/EN controls. References are rechecked against actual model edges; changed models require reselection.
