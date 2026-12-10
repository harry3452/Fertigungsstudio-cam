# Current status

Local setup update: shared draft across tabs, Next through setup/stock/origin and one final Apply setup. Cancel restores original setup/orientation. Automated checks passed; user confirmed usability as “much better”. No upload. [Details](setup-workflow-2026-12-10.en.md).

Local stock-Z update: independent top/bottom allowances; dimension edits retain part Z. Automatic facing uses the upper allowance only. Automated checks passed; user test pending. No upload. [Details](stock-z-allowance-2026-12-10.en.md).

Local test update 10 December: pocket raster retains all free spans around islands; complete checked wall/island perimeter passes and selected entries. Real three-island STEP and material removal verified automatically; user confirms the improvement; full strategy acceptance pending. All accumulated changes remain local, no upload. [Details](pocket-islands-2026-12-10.en.md).

[Deutsch](STATUS.md)

**Public Windows and Linux preview 0.3.9 published on 8 December 2026.** Both packages contain the same locked UI bytes. [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-preview.20261208) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-linux-preview.20261208).

**No machine tests. All public NC export is locked**, including milling and turning. Numbered text review, calculation, simulation and projects remain usable. No preference or confirmation unlocks export. Previously downloaded older builds require updating. Personal developer builds are separate.

## Included

- Complete installers/runtimes and separate Windows/Linux update channels; bug/idea forms.
- DE/EN UI, tool/material/holder libraries, live tool editor, machine profiles, cylindrical/block stock, STEP/DXF import and cached projects.
- Milling/drilling/experimental 3D/turning/laser previews, shared turning simulation and axisymmetric removal.
- Nominal assembly geometry, bounded worker collision checks, multi-tool post review and restored saved post settings.

## Automated checks

47 numerical JS suites, 10 C# updater checks, public/private build gates and browser workflows passed. Native Windows staged/fresh UI and export lock, CAM/STEP/DXF, real 0.3.8→0.3.9 update, checksum rejection, retained project/profile markers, full installed manifest and uninstall retention passed. User installation unchanged. Native Linux Qt/CAM/STEP/DXF, lock, seven protocol/update tests, frozen payload and public artifact digests verified. [Details](release-0.3.9-2026-12-08.en.md).

## Limits

Software preview, no machine certification. Collision checks are bounded/conservative and do not prove machine, arbitrary fixture or complete holder clearance. Cylinder milling uses rectangular bounds; turning removal is axisymmetric. No complete 5-axis/laser/thread NC, exact freeform/rest material model or general contour ramp/helix. Turning-tool graphics, SpacePilot navigation and model-dependent STEP picking remain open. No clean Windows-VM or broad human Linux hardware acceptance. Unsigned binaries; historic Windows CAM/STEP source rebuild remains tracked.

[Tasks](../TASKS.en.md) · [Archive](archive/README.en.md) · [Build variants](ui-build-variants-2026-12-08.en.md)
