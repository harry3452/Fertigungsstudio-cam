# CNC PathForge Studio

[Deutsch](README.md) · [English](README.en.md)

A CAM project for Windows with German and English interface languages.

## Download and start

**[Download the complete Windows ZIP 0.3.4](https://github.com/harry3452/Fertigungsstudio-cam/releases/download/v0.3.4-preview.20261205/CNC-PathForge-Studio-0.3.4-Windows-x64-Full.zip)** · Windows 10/11, 64 bit · about 725 MB · CAM, STEP and DXF included

1. Extract the entire ZIP.
2. Close an already running application and run **Start-Setup.cmd**.
3. Open the installed application from the Windows Start menu.

CAM and STEP components are included. No separate patches required. Do not open the HTML from the source-code ZIP directly in a browser. Language: **Settings → Language** (gear icon; Einstellungen → Sprache).

## Current status

Set up stock and work origin directly on the model, manage tools, try facing/contours/pockets/drilling, and inspect calculated paths.

**Development preview:** Known limitations remain; not approved for real CNC machining. Version 0.3.4 includes the current development work; user-confirmed features and pending tests are listed separately in the status. [Status and limitations](docs/STATUS.en.md).

The dev/mach4-post-20261205 branch provides an initial [Mach4 test post for milling, drilling and same-tool setups](docs/windows-mach4-strategies-2026-12-05.en.md). Also prepared for testing: [categorized standard tools](docs/windows-tool-categories-2026-12-05.en.md) with [technical drawings](docs/windows-tool-drawings-2026-12-05.en.md) and a cutting-data calculator. Not included in the 0.3.4 installer above; user and machine validation remain pending.

Finishing offers full-depth radial passes and a spring pass; NC returns to work XY0 after the final clearance retract. [Test update](docs/windows-mach4-final-xy0-2026-12-05.en.md).

## Get involved

[Tasks](TASKS.en.md) · [Contributing](CONTRIBUTING.md) · [Bugs and ideas](https://github.com/harry3452/Fertigungsstudio-cam/issues) · [Support the project](https://github.com/sponsors/harry3452)

[Documentation](docs/README.en.md) · [Development records and archive](docs/archive/README.en.md) · [Apache-2.0 license](LICENSE)

Simulation presentation and navigation confirmed by the user on 4 December 2026. Experimental pocket/island and DXF additions remain on the development branch.
