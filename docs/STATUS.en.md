# Current status

[Deutsch](STATUS.md)

**No machine tests:** The current development source locks all milling/turning NC export. Calculation, simulation and numbered review text remain available. No setting unlocks it. Existing published 0.3.8 downloads do not contain this lock yet. [Details](preview-lock-2026-12-08.en.md).

Personal developer builds keep NC export for software/postprocessor testing; they are separate from the locked public build. [Build variants](ui-build-variants-2026-12-08.en.md).

**Windows and Linux preview 0.3.8 published on 7 December 2026.** Both packages contain identical shared UI bytes. [Release and checks](release-0.3.8-2026-12-07.en.md).

- Complete Windows installer/full ZIP and native Linux package, each with a separate update channel and bug/idea forms.
- Tool/material/holder libraries, graphical tool selection, machine profiles and dimensional preflight; DE/EN settings.
- Z-cylinder or box stock, actual-vertex containment, circular display/removal and v11 cylinder projects. Milling still uses rectangular bounds; extra air cuts are possible.
- Seven experimental 3D methods with polygon regions/exclusions, XY/Z allowances, supported angle/one-way passes, checked roughing ramp/helix and theoretical ball/torus finishing spacing.

## Verification

39 numerical JS suites, 10 C# updater checks, Windows native staged/fresh installation, STEP/DXF/CAM, close guard, real 0.3.7→0.3.8 upgrade and uninstall with a retained added file passed. All 10,741 installed files matched their manifest. Native Linux build, seven protocol/update tests, frozen Qt/CAM/STEP/DXF and shared JS checks passed. Original Windows/Linux 0.3.7 updaters select the new public files with correct hashes; download endpoints and checksums verified. The independent user installation was unchanged.

The user reports the new controls are present. Comprehensive human testing of the new strategies and real Linux workstation/graphics/hardware acceptance remain pending. Earlier positive tool-preview/pocket-entry feedback does not certify every case.

## Limits

Published 0.3.8: development preview, no machine certification. All 26 experimental strategies remain excluded from NC. No general holder/fixture/stock collision proof, complete 5-axis or laser NC, exact freeform/rest-stock model, or generic contour ramp/helix. Turning-tool depiction, SpacePilot navigation and model-dependent STEP picking remain open. No clean Windows VM test. Windows legacy CAM/STEP runtime provenance remains tracked separately. App/setup unsigned; earlier Avast analysis has no reported final result. [Tasks](../TASKS.en.md) · [Archive](archive/README.en.md).

## Local test update: turning simulation

Shared simulation controls and axisymmetric removal prepared and automatically checked; user testing and native Linux validation of this new payload remain open. Not yet in the 0.3.8 download. [Scope and limits](turning-simulation-2026-12-07.en.md).

## New local test build: tooling, checks and NC

Shared computational geometry, bounded cancellable collision checks, manual multi-tool milling setups and a separate Mach4 lathe test post for six methods added. 44 numerical suites and browser workflows passed. User testing/native Linux validation pending; not in the public 0.3.8 installer. No machine approval, thread NC or automatic M6 sequence. [Usage and limits](tooling-collision-nc-2026-12-07.en.md).

## Two-tool test case, 2026-12-08

Actual Rust facing and outside-contour paths with two tools verified. Fixed restoration of post change mode/RPM/H. Test project with cached paths and identical NC after file roundtrip prepared; user acceptance pending. [Instructions and result](two-tool-acceptance-2026-12-08.en.md).
