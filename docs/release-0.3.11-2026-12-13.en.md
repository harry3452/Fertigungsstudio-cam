# CNC PathForge Studio 0.3.11 · 13.12.2026

[Deutsch](release-0.3.11-2026-12-13.md) · [English](release-0.3.11-2026-12-13.en.md)

## English

This preview is for software testing only. Do not run machine tests. NC export remains locked in public packages.

- Round stock for facing, roughing and finishing. Choose a milling or turning view independently of stock shape.
- Select STEP edges and outer fillets, set start and end heights and inspect contact paths on rounded edges.
- Expanded drilling, milling, turning and laser strategies. Hover over tools to preview them. Simulation shows cutting profiles and material removal.
- Import a part from DXF and save its STEP geometry in the CAM project.

Back up projects separately before updating. Recalculate existing paths. Tool graphics and simulation are approximate. Full collision detection is unavailable.

## Downloads and verification

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.11-preview.20261213) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.11-linux-preview.20261213)

Both packages use the same interface. All 76 shared test suites passed. Automated Windows tests covered a clean install, an upgrade from 0.3.10 and uninstall with a retained test project. The Linux build passed native desktop tests. Both 0.3.10 updaters selected the correct package and checksum. The user confirmed the Windows development build in their own workflow. Public packages block NC export. No machine use.

[Windows JSON](../windows/installer/releases/0.3.11-preview.20261213.json) · [Linux JSON](../linux/releases/0.3.11-preview.20261213.json) · [Linux CI](https://github.com/harry3452/Fertigungsstudio-cam/actions/runs/49125882488)
