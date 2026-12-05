# Save toolpaths in projects

[Deutsch](windows-projekt-bahnen-2026-12-05.md) · [English](windows-projekt-bahnen-2026-12-05.en.md)

## Behavior

The reported bug is confirmed: v5 saved the model and settings without calculated paths. v6 now includes compressed current individual paths. Opening verifies model, operation, tools, stock, WCS and finishing source; matching paths and the selected single/setup preview become available immediately. Setup aggregates are assembled from individual paths and WCS coordinates are derived again. Newly calculated paths trigger the unsaved-changes guard even when parameters are unchanged.

Non-matching/corrupt caches are discarded with a notice; the model and settings remain usable. Missing, stale or incorrectly ordered sources stay blocked. Runtime model stamps are rebound only after geometry/parameter verification.

## Update and test

[Update sources](../windows/updates/projekt-bahnen-2026-12-05/): small HTML ZIP, original verification and backup; no new launcher. Includes the preceding setup fix. User installation untouched; user validation pending.

1. Install update, open an old project and calculate required paths once.
2. Save project, close and reopen.
3. Check paths and single/setup simulation without recalculation.

Old v1-v5 files remain readable but have no recoverable paths. New v6 files require this or a newer app; retain old project files for downgrades.

## Automated evidence and limits

- Actual file open after full page reload: six mixed facing/contour/pocket/finishing paths, wall-only pockets, correct tools/feeds/WCS and saved setup view without CAM recalculation.
- Generated STL with raised features: conventional/trochoidal roughing plus finishing, changed runtime model number, verified source and preview restored. A private STEP model with original bytes, preview, topology and a real facing path also passed; private test data not published.
- Parameter changes discard source and linked finishing; corrupt path block leaves the project readable. v1-v5 compatibility, compressed/raw encoding, model mismatch, checksums and size limits passed.
- Save guard: new paths, cancellation, write failure, project replacement and close checked automatically. DE/EN notices and ZIP updater checked.

Tests under windows/tests/: project-toolpaths.test.cjs, project-toolpaths.browser.cjs, project-toolpaths-model.browser.cjs, project-toolpaths-step.browser.cjs and project-lifecycle.browser.cjs. Browser tests need a separate Edge CDP port; standard/STEP tests also need a local CAM test service. STEP test requires local CPF_STEP_SOURCE/PREVIEW/TOPOLOGY files.

Limits: 200 operations, 1,000,000 total saved moves, 128 MB decompressed paths, 24 MB binary cache before Base64 encoding and 50 MB total project. Exceeding these aborts saving instead of silently omitting matching paths. A different calculation version can require recalculation. Material-removal simulation is derived again; no stored removal animation. No additional NC/machine or collision approval.
