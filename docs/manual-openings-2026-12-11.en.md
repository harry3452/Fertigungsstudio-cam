# Pocket openings in individual edge chains – 11 December 2026

[Deutsch](manual-openings-2026-12-11.md)

User confirms the outside-shape selection works and requests the same behavior for individual edges.

**Geometry → Contour from individual edges:** assemble and, if necessary, close the outside chain. Choose **Bridge pocket openings**. Inspect the orange bridges on the model, then **Apply contour**. **Undo last selection** restores the pre-bridge edges. Cancel does not apply the draft. The new button is disabled for incomplete chains and inside contours.

The same limits apply as for the accepted outside-shape selection: aligned straight supporting outside edges only; genuine concave shapes remain intact. No convex hull or invisible correction. An intentional straight recess may also be closed, so inspect the preview. The original CAD model is retained. Existing explicit gap bridges are validated; invalid or stale chains are not bridged automatically. Existing reference/project/post checks remain active.

Verified: existing contour and extended chain tests, immutable drafts, changed model and forged reference rejection, DE/EN symbols/diagnostic version, syntax/exact embedding and public export lock. Isolated Edge: thirteen actual STEP edges individually clicked with mouse input, closed chain → one38mm bridge, orange display, exact Undo, regeneration, D8 Rust path with contour ramp, Mach4 preview validation, v15 save/reopen with model chain and cached path. Existing outside-shape selection rechecked. New user acceptance pending; native Linux acceptance pending.

Cumulative private update **CNC-PathForge-Einzelkanten-Update.zip**, UI build 2026.12.11-manual-openings.1. Close app, extract and run Update-starten.cmd. No automatic installation, push or release.

Final checks: manual chains across separate CAD edge sources passed. Windows updater backup/idempotence/unknown-base/tamper rejection passed; POSIX updater passed under Git Bash (native Linux execution pending).
