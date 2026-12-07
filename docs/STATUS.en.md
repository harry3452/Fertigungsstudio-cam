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

Seven 3D methods with polygon regions/exclusions, XY/Z allowances and supported angle/one-way passes. Added checked ramp/helix for level/rest roughing and theoretical cusp-height spacing for ball/torus finishing. Tool-picker calculation freeze fixed. 38 numerical suites and six browser workflows passed; human/new native Linux acceptance pending. Entry/quality projects use v10, other 3D projects v9. Public full packages remain 0.3.7; 3D NC stays blocked. [Scope and checks](milling-entry-quality-2026-12-06.en.md).

## Development: cylindrical stock

Setup now offers a Z cylinder with diameter/length, fit and actual-vertex containment. Circular wireframe/top view and masked removal; CAM still uses enclosing rectangular bounds. v11 cylinder projects preserve calculated paths. 39 numerical suites and four browser workflows passed; human/new native Linux acceptance pending. Public full packages remain 0.3.7. [Scope and checks](cylinder-stock-2026-12-06.en.md).

7 December: the user reports the changes are present and requests completion. The development branch is being synchronized to GitHub; comprehensive functional acceptance and a new native Linux test remain pending.
