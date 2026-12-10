# Shared final action in strategy editors – 10 December 2026

[Deutsch](editor-workflow-2026-12-10.md)

The user-confirmed setup pattern now also applies to facing/contour/pocket milling, drilling, parallel/trochoidal roughing, finishing and local drilling/milling/3D/turning editors: Next/Back navigates tabs while retaining inputs. A single Apply & calculate action completes the workflow. Duplicate Save parameters/Calculate/Close actions are hidden. Original programmatic actions remain available for existing integrations.

Cancel/X restores unconfirmed operation changes, including geometry selections. Successfully verified calculations remain available. Internal reopening after geometry selection retains the edit session. Project-file saving requires applying or cancelling the editor first. Supported classic editors provide Apply without calculation when offline.

Application settings and master-data editors already offering one final save retain that action. Tool-value loading, library CRUD, import and post-validation actions remain separate actions. No new laser strategy or CAM capability is added here. AGENTS.md records the same design rule for future editors.

Validation: 26 local strategy editors, actual drilling/turning/3D/rest-material calculations, STEP island pocket/material removal and contour-chain roundtrip. Visible new controls tested with real Rust facing and turning workers, retained inputs on Back, cancellation during calculation, original parameters/preview/path cache, DE/EN and offline application. All 52 numerical suites and exact module embedding/syntax checks passed. On 10 December the user confirmed the shared workflow with “OK, I like it”. This confirms usability, not full strategy or machine acceptance.

Private ZIP: close app, extract, run Update-starten.cmd. No automatic installation or upload. Includes all accumulated previous local changes. Personal NC export retained; not for public distribution. Shared Windows/Linux UI; new native Linux acceptance pending.
