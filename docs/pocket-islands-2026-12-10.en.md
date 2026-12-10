# Pockets with islands – local test update 10 December 2026

[Deutsch](pocket-islands-2026-12-10.md)

User-reported failure: incomplete/fragmented pocket paths and residual strips around three islands. User feedback on 10 December: “ok, this is better” – improvement confirmed, not full strategy or machine acceptance. No upload.

Fixed: exact horizontal intersections with the full cutter envelope replace pointwise raster sampling. All free spans on a row are retained and run in the same direction; the next row reverses. The previous right-end transition could discard valid spans.

After clearing, the pocket wall and every convex island boundary receive a complete pass at each cutting layer. Rounded outward offsets are independently checked against all walls and islands with the full cutter radius. The selected entry method also applies to boundary passes. Keep tool down remains an explicit option under Passes; a safety retract remains if no verified route fits or depth changes. Radial stock allowance is retained.

Validation: 52 numerical suites, including three differently rounded islands, all four free corridors, 8303 independently checked reachable floor points, complete island perimeter coverage, reversed winding, entry ramps and island detours. Real PathForge_25D_V2.step browser test: physical mouse selection of three island edges, calculation, Mach4 validation and saved model/path project. Existing two-island workflow also checked, including save/reopen and DE/EN.

Limits: no general offset engine for arbitrary concave islands or intersecting/narrow offsets; unsupported island boundary passes fail explicitly rather than silently returning incomplete paths. Material simulation remains an approximate grid display; this change does not smooth arbitrary model geometry. No machine/collision approval. Shared Windows/Linux UI; new native Linux acceptance pending.

Private ZIP: close the application, extract and run Update-starten.cmd. Known previous versions are verified and backed up. User installation is not changed here; personal NC export remains available. Not for public distribution.

Material removal also verified: all four floor corridors reach target Z; all three island centers retain material. Screenshot and saved project: lokale-daten/milling-regions-browser-1796876605965.
