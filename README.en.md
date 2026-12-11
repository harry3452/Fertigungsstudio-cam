# CNC PathForge Studio

[Deutsch](README.md) · [English](README.en.md)

CAM development preview for Windows and Linux with German/English UI.

![Current development UI with milling choices and a STEP model](docs/images/cnc-pathforge-studio-2026-12-11.jpg)

*Development snapshot, 11 December 2026. Image shows the private developer UI; public downloads keep NC export locked. [Current source status](docs/STATUS.en.md). New source changes are not yet included in the 0.3.9 download packages.*

**No machine tests.** Public 0.3.9 permanently locks NC export; calculation, simulation and numbered review text remain available. No setting unlocks it.

## Download and start

**[Complete Windows 0.3.9 package](https://github.com/harry3452/Fertigungsstudio-cam/releases/download/v0.3.9-preview.20261208/CNC-PathForge-Studio-0.3.9-Windows-x64-Full.zip)** · Windows 10/11 x64

[Linux 0.3.9](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-linux-preview.20261208) · Ubuntu 24.04 x86_64/glibc 2.39

Extract the full package. Windows: close PathForge and run **Start-Setup.cmd**; launch from the Start menu. Linux: launch **CNCPathForgeStudio**, optionally run **Installieren-Install.sh**. No earlier version or separate Python/Rust installation required. STEP uses the installed launcher, not a directly opened HTML. Language: **Settings → Language**.

Existing public installations: **Updates → Check**. Previously downloaded older builds are not retroactively locked; update them and do not use them for machine tests. Personal developer packages remain separate and are not public downloads.

Unsigned preview. Back up personal projects. New native Windows/Linux packages, installation/update and export lock passed automated checks; human machine/hardware acceptance remains open. [Release evidence](docs/release-0.3.9-2026-12-08.en.md).

## Contribute

Software testing, bug reports, ideas, documentation, translations, Rust/geometry/UI development and support are welcome. Coding is optional.

[Status](docs/STATUS.en.md) · [Tasks](TASKS.en.md) · [Contributing](CONTRIBUTING.md) · [Sponsor](https://github.com/sponsors/harry3452)
