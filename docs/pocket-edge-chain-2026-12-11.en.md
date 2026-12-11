# Pockets from individual edges – 11 December 2026

[Deutsch](pocket-edge-chain-2026-12-11.md)

Individual model-edge selection is now available directly in **pocket milling**, including explicitly bridged open sides.

**Geometry → Pocket from individual edges:** pick boundary edges on the part in order. Enable **Bridge gaps with straight lines** to skip a gap. **Close contour** connects the start and end, for example across the open pocket side. Inspect orange bridges, Undo if needed, then **Apply pocket boundary**. Select islands and the floor in the pocket editor and calculate normally. The outside-shape action is not applied to pockets.

The model reference and confirmed bridges persist in v15 projects. Edges and the model are rechecked on restoration and before NC preview. For freely defined open pockets, the whole convex removal prism between start and target height is checked against the nominal model. Intersecting model surfaces, below-floor depth, unselected islands or a region inside solid material are rejected. Overlapping consistently oriented solids cannot cancel each other into a falsely empty region. This is not a machine/holder/fixture collision check.

**Limits:** convex outer pocket boundaries and convex islands remain required. Unrecognized narrowing walls/chamfers in a freely bridged region are rejected safely; select a tighter boundary instead. Existing automatic chamfer envelopes for closed model pockets remain active. Virtual bridges retain normal cutter clearance at the boundary; this is not a dedicated open roughing strategy with overtravel beyond stock edges.

Validation: 63 numerical suites, syntax/exact embedding and public export lock passed. Actual STEP in isolated Edge: three wall edges selected with mouse input, first gap requires permission, two orange bridges, adoption as pocket, below-floor depth rejected without partial cached path, valid D8/helix path, Mach4 preview validation, v15 save/reopen with CAD reference and path, DE/EN. Existing chamfered pocket including material removal and inherited finishing, plus outside contour rechecked. Synthetic model tests cover walls/floors/solid material, islands, changed models and overlapping solids. User acceptance pending; native Linux acceptance pending.

Cumulative private **CNC-PathForge-Taschen-Einzelkanten-Update.zip**, UI build 2026.12.11-pocket-chain.1. Close app, extract and run Update-starten.cmd. No automatic installation, GitHub push or release.

Final picking check: normal whole-pocket prompts are hidden while selecting individual edges and restored on exit. Windows updater backup/idempotence/unknown-base/tamper rejection and POSIX updater under Git Bash passed; native Linux execution remains pending.
