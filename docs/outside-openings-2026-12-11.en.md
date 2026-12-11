# Outside shape across open pockets – 11 December 2026

[Deutsch](outside-openings-2026-12-11.md)

User reports an outside STEP contour entering an open side pocket; cutter-radius compensation produces a self-intersecting path. Reproduced on original F65-W2: D2/D4 calculate, D6/D8 return InvalidBounds. Feeds and the contour ramp are not the cause.

**Use:** Under Geometry, select the original outside model contour. Click **Outer shape · bridge openings**. Inspect the chain on the model: green model edges and dashed orange straight bridges. Choose **Apply contour**, then calculate normally. Cancel retains the original reference. Machine pockets separately.

Only openings between aligned straight supporting edges of the selected outside contour are bridged. Other edges and radii are retained. This does not substitute a convex hull, bridge arbitrary concave outside forms or silently modify the contour. A straight recess may be intentional: inspect every bridge before applying. Unrecognized openings can still be assembled using individual edges and explicit gap bridges. Inside contours are unchanged. Self-crossing, stale or mismatched references are rejected.

Applying uses existing model-backed edge chains, v15 project format and unchanged Rust path calculation; holding tabs, contour ramps, finishing, project restore and posting consume the confirmed reference. The STEP model is unchanged.

Validation: CW/CCW, cyclic starts, multiple openings, immutable source data, wrong plane/reference and preservation of a genuine L shape. Isolated Edge on the real STEP with D8, depth20, stepdown5: one 38-mm bridge fromY19 toY57 atX240, nine retained model edges, orange preview, cancel without committing, Rust calculation with contour ramp, cutter remains outside the pocket, Mach4 preview validation, v15 save/reopen with model chain and cached path. DE/EN and right-mouse navigation before/after selection checked. Syntax/exact module embedding and public export lock verified. User acceptance pending; native Linux acceptance pending.

Cumulative private update **CNC-PathForge-Aussenform-Update.zip**, UI build 2026.12.11-outer-openings.1. Close app, extract, run Update-starten.cmd. No GitHub push/release, automatic installation or machine approval.

Final checks: all 62 numerical suites passed. Windows updater backup/idempotence/unknown-base/tamper checks passed; POSIX updater passed under Git Bash (native Linux execution pending).

User subsequently confirms this outside-shape selection works. [Einzelkanten / Individual edges](manual-openings-2026-12-11.en.md).
