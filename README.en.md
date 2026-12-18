# CNC PathForge Studio

Local development build [0.3.13](docs/release-0.3.13-2026-12-18.en.md)

**0.3.12 fixes a mirrored 3D view.** Check saved projects against a known work offset and recalculate paths. [Details](docs/release-0.3.12-2026-12-14.en.md)

Drilling and countersinking support material preview. Selected countersinks stay highlighted while picking further rings. [Details](docs/countersink-2026-12-12.en.md)

In 0.3.12, hover over a tool to preview it. The 3D and stock views show the cutter profile. If stickout is missing, the preview shows the full tool length. [Details](docs/STATUS.en.md)

Version 0.3.12 uses the circular stock boundary when roughing a flange from a cylinder. Recalculate existing paths after updating.

When importing a DXF, you can use the generated part directly and save the STEP geometry with the CAM project. The setup view can be set independently of the stock shape.

[Deutsch](README.md) · [English](README.en.md)

CAM development preview for Windows and Linux with German/English UI.

![Current development UI with milling choices and a STEP model](docs/images/cnc-pathforge-studio-2026-12-11.jpg)

*Development snapshot, 11 December 2026. Image shows the private developer UI; public downloads keep NC export locked. [Current source status](docs/STATUS.en.md). The public 0.3.12 packages include this development snapshot.*

**No machine tests.** Public 0.3.12 permanently locks NC export; calculation, simulation and numbered review text remain available. No setting unlocks it.

## Download and start

**[Complete Windows 0.3.12 package](https://github.com/harry3452/Fertigungsstudio-cam/releases/download/v0.3.12-preview.20261214/CNC-PathForge-Studio-0.3.12-Windows-x64-Full.zip)** · Windows 10/11 x64

[Linux 0.3.12](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.12-linux-preview.20261214) · Ubuntu 24.04 x86_64/glibc 2.39

Extract the full package. Windows: close PathForge and run **Start-Setup.cmd**; launch from the Start menu. Linux: launch **CNCPathForgeStudio**, optionally run **Installieren-Install.sh**. No earlier version or separate Python/Rust installation required. STEP uses the installed launcher, not a directly opened HTML. Language: **Settings → Language**.

Existing public installations: **Updates → Check**. Previously downloaded older builds are not retroactively locked; update them and do not use them for machine tests. Personal developer packages remain separate and are not public downloads.

Unsigned preview. Back up personal projects. New native Windows/Linux packages, installation/update and export lock passed automated checks; human machine/hardware acceptance remains open. [Release evidence](docs/release-0.3.12-2026-12-14.en.md).

On 12 December 2026 the user confirmed that start and end edge selection works for grooving and parting in the [local Windows preview](docs/STATUS.en.md). The user also confirmed that switching between editing and simulation preserves the view. The public download remains unchanged.

## Contribute

Software testing, bug reports, ideas, documentation, translations, Rust/geometry/UI development and support are welcome. Coding is optional.

[Status](docs/STATUS.en.md) · [Tasks](TASKS.en.md) · [Contributing](CONTRIBUTING.md) · [Sponsor](https://github.com/sponsors/harry3452)
