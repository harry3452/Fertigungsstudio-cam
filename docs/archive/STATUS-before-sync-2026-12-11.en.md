# Current status

Toolbar choices now open on hover with a closing grace period; direct commands remain click-only. Isolated browser checks passed; user acceptance pending. [Details](../menu-hover-2026-12-11.en.md).

Project saving verifies complete contents, names missing current paths and shows write failures. Additional drilling/2D/3D paths now restore; all26 strategy types checked. User acceptance pending. [Details](../project-save-2026-12-11.en.md).

STEP floor matching corrected for clipped pocket chains; CAD/model checks remain active. Wrong selections highlight the floor picker, not depth increment. Automated STEP checks passed; user confirms floor selection and pocket → partial contour → full outside-contour preview workflow. [Details](../pocket-floor-match-2026-12-11.en.md).


Local updates remain unpublished. Edge display confirmed by user. New test build protects pocket chamfers using the narrower model wall envelope, inherited by finishing; recalculate model pockets and finishing. Left+right drag pans model and simulation. Automated checks passed; user confirms chamfer protection and two-button panning work. Slow calculation remains deferred to final system optimization. [Details](../pocket-chamfer-pan-2026-12-11.en.md).

[Deutsch](../STATUS.md)

**Public Windows and Linux preview 0.3.9 published on 8 December 2026.** Both packages contain the same locked UI bytes. [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-preview.20261208) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-linux-preview.20261208).

**No machine tests. All public NC export is locked**, including milling and turning. Numbered text review, calculation, simulation and projects remain usable. No preference or confirmation unlocks export. Previously downloaded older builds require updating. Personal developer builds are separate.

## Included

- Complete installers/runtimes and separate Windows/Linux update channels; bug/idea forms.
- DE/EN UI, tool/material/holder libraries, live tool editor, machine profiles, cylindrical/block stock, STEP/DXF import and cached projects.
- Milling/drilling/experimental 3D/turning/laser previews, shared turning simulation and axisymmetric removal.
- Nominal assembly geometry, bounded worker collision checks, multi-tool post review and restored saved post settings.

## Automated checks

47 numerical JS suites, 10 C# updater checks, public/private build gates and browser workflows passed. Native Windows staged/fresh UI and export lock, CAM/STEP/DXF, real 0.3.8→0.3.9 update, checksum rejection, retained project/profile markers, full installed manifest and uninstall retention passed. User installation unchanged. Native Linux Qt/CAM/STEP/DXF, lock, seven protocol/update tests, frozen payload and public artifact digests verified. [Details](../release-0.3.9-2026-12-08.en.md).

## Limits

Software preview, no machine certification. Collision checks are bounded/conservative and do not prove machine, arbitrary fixture or complete holder clearance. Cylinder milling uses rectangular bounds; turning removal is axisymmetric. No complete 5-axis/laser/thread NC, exact freeform/rest material model or general contour ramp/helix. Turning-tool graphics, SpacePilot navigation and model-dependent STEP picking remain open. No clean Windows-VM or broad human Linux hardware acceptance. Unsigned binaries; historic Windows CAM/STEP source rebuild remains tracked.

[Tasks](../../TASKS.en.md) · [Archive](../archive/README.en.md) · [Build variants](../ui-build-variants-2026-12-08.en.md)

User test 11 December 2026: facing, outside contour, pockets with/without islands and most finishing operations run in the combined project according to the user. Code display remains open. However, the supplied fast komplett.fscam contains only two operations (facing/outside contour) and one saved contour toolpath; it does not yet demonstrate the complete tested project. Finer simulation display is deferred to later optimisation as requested. No upload.
