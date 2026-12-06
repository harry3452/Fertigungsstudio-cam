# Linux preview 0.3.7

[Deutsch](linux-release-0.3.7-2026-12-06.md)

[Linux test package](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.7-linux-preview.20261206) for Ubuntu 24.04 or newer, x86_64 / glibc at least 2.39. Extract completely and launch CNCPathForgeStudio; optionally run Installieren-Install.sh for per-user installation/application-menu entry without administrator privileges.

Exact same HTML UI as Windows 0.3.7 (SHA256 4cea28da808137f517952060a49ef0aca81ccd173d2ab0b7d9d379f4b9702e85), shared strategies, simulation, project format and Mach4 output. Python/Qt, native Rust CAM and STEP/DXF runtimes included. No Wine or startup dependency downloads. System graphics/audio libraries and a supported Chromium sandbox environment are required.

Automated on a real Linux build runner: 53 Rust tests, seven protocol/update tests, source native launch and the complete frozen package with CAM, STEP topology, DXF solid with a hole and laser DXF. Save/discard of a synthetic test project, origin restrictions, service shutdown and immutable payload hashes after imports passed. All 35 shared JS suites passed before publication. Local comparison: six CAM cases exactly match the published Windows runtime; STEP geometry/topology/IDs/mesh values match, with explanatory metadata-note wording differing.

Build: cb5f73bc481cba154b1165a0201ee49e1e3fb8c4; [native verification run](https://github.com/harry3452/Fertigungsstudio-cam/actions/runs/47670442933). Public package sizes/hashes and metadata verified. Windows updater stays on the Windows channel. Actual public Linux update selection returned the correct Linux package and SHA256. Linux activates verified versions atomically with a separate profile and retains the previous version.

Human Linux acceptance pending: real graphics drivers, Wayland/X11, file dialogs, 3D mice and an actual later-version update. Headless CI disables sandboxing only for its isolated test process; the shipped launcher does not. No general Linux/ARM/distribution approval. Same CAM limits as Windows: development preview, no machining approval/general collision certification; 26 experimental strategies excluded from NC.

[Guide](../linux/README.en.md) · [Test plan](../linux/TESTING.en.md). Back up personal projects separately.
