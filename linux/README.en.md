PUBLIC PREVIEW: No machine tests. Milling/turning NC export is locked. Calculation and simulation remain available.

# Linux preview

[Deutsch](README.md)

Linux port of Windows preview **0.3.10**. UI, design, strategies, libraries,
simulation, project format and Mach4 output use the same source files.
No separately maintained Linux UI.

First target: **Ubuntu 24.04 or newer, x86_64, glibc at least 2.39**.
Other distributions, ARM, actual graphics drivers and 3D mice require separate
tests. Windows installation and updates are unchanged.

## Start

[Download Linux preview 0.3.10](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-linux-preview.20261211). Extract the complete tar.gz and launch
CNCPathForgeStudio. Optionally run ./Installieren-Install.sh once and then use
the application-menu entry. Choose Settings → Language.

Python, Qt WebEngine, CAM and STEP/DXF are bundled. No Wine or startup Python
package downloads. System graphics/audio libraries are required (BUILD-INFO).
Run as a normal user; the launcher does not disable Chromium sandboxing.

Per-user installation needs no administrator privileges:
~/.local/share/cnc-pathforge-studio/versions, atomic current link, separate
profile. XDG_DATA_HOME is respected. Projects remain at their chosen locations.
Libraries are not automatically synchronized across operating systems;
transfer project/library files explicitly.

## Updates and development

The Updates tile selects Linux packages only, using a separate Linux-preview
channel. Size/SHA256 are checked. Installation follows save/discard consent;
the old version and profile are retained.

Linux build: install requirements-build.txt,
cargo build --locked --offline --release --example preview_server, then
python linux/build.py --output /absolute/new/output-directory.
GitHub Actions: manually run Linux desktop preview.
Shared changes in windows/CNC-PathForge-Studio.html and modules/ build for both
platforms; do not edit a separate copy of the UI.

## Verification

Native Linux build and complete frozen CAM/STEP/DXF/save-discard tests passed, including immutable payload verification. Seven protocol/update tests and 35 shared JS suites passed. Human acceptance is pending. [Verification report](../docs/linux-release-0.3.10-2026-12-06.en.md) · [Test plan](TESTING.en.md). Same development-preview CAM limits as Windows apply; no machining approval or general collision certification.
