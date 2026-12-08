# CNC PathForge Studio

[Deutsch](README.md) · [English](README.en.md)

**No machine tests:** The current development source locks all milling/turning NC export. Calculation, simulation and numbered review text remain available. No setting unlocks it. Existing published 0.3.8 downloads do not contain this lock yet. [Details](docs/preview-lock-2026-12-08.en.md).

Personal developer builds keep NC export for software/postprocessor testing; they are separate from the locked public build. [Build variants](docs/ui-build-variants-2026-12-08.en.md).

CAM development preview for Windows and Linux with German and English UI.

## Download and start

**[Complete Windows package 0.3.8](https://github.com/harry3452/Fertigungsstudio-cam/releases/download/v0.3.8-preview.20261207/CNC-PathForge-Studio-0.3.8-Windows-x64-Full.zip)** · Windows 10/11, 64 bit · CAM, STEP and DXF included.

1. Extract the complete ZIP and close running PathForge.
2. Run **Start-Setup.cmd**.
3. Open the installed app from the Windows Start menu. Choose **Settings → Language**.

No earlier version, separate Python installation or individual updates required. Do not open the HTML from the GitHub source-code ZIP directly in a browser. Back up personal projects.

**[Linux preview 0.3.8](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.8-linux-preview.20261207)** · Ubuntu 24.04+, x86_64 · same UI/CAM source · [Guide](linux/README.en.md). Human Linux acceptance pending.

## Status and limitations

Tool libraries, model/stock setup, existing milling/drilling methods and Mach4 test post; plus 26 experimental drilling/milling/3D/turning previews, configurable trochoidal milling and strategy pictures. Ribbon appearance is user-confirmed.

**Development preview, not machine-approved.** All 26 new strategies are excluded from NC output and need further user tests. No general holder/fixture collision checking or complete 3+2/5-axis/laser CAM. [Current status](docs/STATUS.en.md) · [Release notes](windows/installer/release-notes.md).

From this version, updates are indicated in the app and installed per click. **Report a bug** and **Idea / improvement** open GitHub forms. Graphical tool selection and planar laser DXF are included.

New in 0.3.8: Z-cylinder setup stock, circular display/removal, actual 3D regions/exclusions, XY/Z allowances, checked roughing entries and theoretical finishing spacing. [Verified scope and remaining tests](docs/STATUS.en.md).

## Get involved

[Tasks](TASKS.en.md) · [Contributing](CONTRIBUTING.md) · [Bugs and ideas](https://github.com/harry3452/Fertigungsstudio-cam/issues) · [Support the project](https://github.com/sponsors/harry3452)

[Documentation](docs/README.en.md) · [Development records](docs/archive/README.en.md) · [Apache-2.0](LICENSE)
