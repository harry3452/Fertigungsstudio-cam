# Complete project saves – 11 December 2026

[Deutsch](project-save-2026-12-11.md)

## Changes

Saving verifies the entire project through a read-back before offering the file. All operations, settings and embedded model data remain intact. The status shows operation and current-toolpath counts. Uncalculated or outdated paths are visibly listed by operation name while all settings are still saved. Invalid current paths, including finishing paths, abort visibly instead of silently producing an incomplete cache. Concurrent saves are prevented. Windows-host and browser write failures appear in the notice card; cancellation/failure leaves changes unsaved.

Restore now reads tool data for additional drilling/2D/3D methods from their strategy parameters and verifies the specific strategy identifier. Turning previews remain embedded in their operations. DXF laser projects retain layers, contours and original source data. No additional NC capability is unlocked. Also fixed during testing: the finishing worker for open-stock roughing now loads its required material-link verifier.

## Validation and limitation

Automated: all 26 additional strategy types, with 19 calculated drilling/2D/3D paths and seven turning previews, save and fully restore on a fresh page, including source-dependent 3D rest machining. Facing/contour/pocket sources and their finishing paths, real STEP original/preview/topology, model-bound roughing+finishing, changed sources, damaged optional caches, write failures/cancellation and unapplied settings checked. DXF data and turning-preview codec tests passed. User acceptance of this update and native Linux acceptance remain pending.

The supplied fast komplett.fscam contains only facing/outside contour and one contour path. Its missing operations cannot be reconstructed from that file; truncation of the operation array during serialization was not reproduced. This update fixes demonstrated restore/worker defects and exposes incomplete path caches and save failures. Operations already absent from the file cannot be recovered from it. Keep an unsaved complete session open until it has been backed up.

Private cumulative test update: CNC-PathForge-Projektspeichern-Update.zip. Includes previous private changes; UI build 2026.12.11-project-save.1. Install manually, save under a new name, reopen and compare operation/path counts. User installation untouched. No push or release.
