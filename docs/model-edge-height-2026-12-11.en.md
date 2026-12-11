# Model edges define machining heights – 11 December 2026

[Deutsch](model-edge-height-2026-12-11.md)

Bug: applying an edge chain used a saved start height or stock top instead of the actual selected edge plane. A20mm model with1mm top stock allowance therefore produced21mm depth to the model bottom. Direct model-edge selection already used the correct reference; chain adoption, including outside-opening bridges and the pocket editor, was affected.

Chain references now always use their actual model Z plane. Model topZ20 and bottomZ0 produce20mm machining depth; stock topZ21 still controls clearance. With5mm clearance, safe Z remains26 in stock coordinates. **G54 is unchanged:** with zero on stock top, model start isZ−1 and model bottom isZ−21. The machined height difference remains20mm. Absolute NC target coordinates are distinct from machining depth.

**After updating, reapply affected edge chains, select the target edge again and recalculate paths.** Legacy references resolve at their actual model plane. Previously calculated sources with incorrect start heights are rejected before NC output and before new finishing planning; existing NC paths are not silently rewritten and G54 is not shifted.

Verified: actual STEP with21mm stock/20mm model, upper chainZ20 and physical click on lower model edgeZ0 →20mm depth. Calculated contour ramp startsZ20, endsZ0 and retracts toZ26. Mach4 retains targetZ−21 with G54 on stock top. A legacy21mm source is rejected. Save/reopen with model chain and path, and pocket chains below1mm stock allowance passed. Targeted chain/height/exact-embedding checks passed; user acceptance pending, native Linux acceptance pending.

Private cumulative **CNC-PathForge-Modellhoehen-Update.zip**, UI build2026.12.11-model-height.1. Close app, extract and run Update-starten.cmd. No automatic installation, push or release.

Final validation: all63 numerical suites passed. Windows updater backup/idempotence/unknown-base/tamper rejection and POSIX updater under Git Bash passed; native Linux execution pending.
