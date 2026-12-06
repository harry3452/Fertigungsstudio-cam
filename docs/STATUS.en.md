# Current status

[Deutsch](STATUS.md)

**Windows preview 0.3.7 — published Windows preview.** [Release report](windows-release-0.3.7-2026-12-06.en.md). Linux 0.3.7 with the same UI is published as an automatically verified preview; human acceptance remains pending. [Linux report](linux-release-0.3.7-2026-12-06.en.md).

- Complete Windows installer with CAM, STEP/DXF, startup/manual update checks and bug/idea buttons.
- Illustrated machine library and optional RPM/feed limits. Projects with limits use v8.
- Tabbed shaded tool editor with editable profiles. Milling/drilling feedback positive. Turning depiction remains unsatisfactory and deferred.
- Pocket ramp/helix entry and repeated-layer short-flute checks received a positive first user impression. Full case acceptance remains open. Recalculate older saved toolpaths.
- 35 numerical suites and actual browser CAM/NC workflows passed. Native packaging/install/upgrade verification is recorded separately in the release report.

## Limits

Development preview, not machine-approved. No general holder/fixture/stock collision certification. 26 experimental strategies remain excluded from NC; no complete 5-axis or laser NC. Generic contour ramp/helix is not implemented. Profile details currently render in the tool editor; simulation uses simplified envelopes. SpacePilot and model-dependent STEP picking remain open. No clean Windows VM test.

Application and installer are unsigned. A tester's Avast analysis of 0.3.6 remains pending; no confirmed finding known. [Tasks](../TASKS.en.md) · [Archive](archive/README.en.md).

## Development: 3D milling test update

Seven 3D methods now have actual polygon boundaries/excluded areas, XY/Z stock allowance and angled/one-way passes where applicable. Calculation-time picker freeze fixed. 36 numerical suites and four browser flows passed; human/new native Linux acceptance pending. New 3D projects use v9; public full packages remain 0.3.7. [Scope and tests](milling-regions-2026-12-06.en.md).
