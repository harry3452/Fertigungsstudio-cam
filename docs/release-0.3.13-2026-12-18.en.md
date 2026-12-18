# CNC PathForge Studio 0.3.13

NC export is included in the standard edition. No activation or separate test package is needed. Draft post profiles and automatic tool changes remain preview only.

**The software is unfinished. Test at your own risk. Simulation does not authorize machine use.**

- The three-axis post reads spindle speeds per operation. Defaults are M3 and manual zero G49. One tool change mode applies across the setup. Lathe profiles remain separate.
- Chamfer milling and 3D waterline are now supported by the post. Tool edits trigger recalculation.
- The tool picker shows project tools and previews. Import and edit STEP tools. Check restored holder and stickout values when loading older projects.
- Work origins may lie outside the stock. Selected milling strategies support through cuts. Check fixtures and clearance below the part.
- Fixture checks cover more tool sections. They do not model the entire machine.

## Downloads and checks

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.13-preview.20261218) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.13-linux-preview.20261218)

The Windows installation and upgrade from 0.3.12 passed in isolated folders. The updater rejected a wrong checksum and kept the test project during the upgrade. All 10,741 installed files matched the manifest. The Linux package passed automated Qt, CAM, STEP and DXF checks using the same UI as Windows. No physical machine was tested.

- Windows ZIP SHA-256 `e6898e0e93a67b3b8f745b300e23962938a6209d54d32670258a46e071dcc9eb`
- Linux tar.gz SHA-256 `55b7bb1d0bba525be4d05d289e5be0e3bea4898bb0da1255c7a56dfc8894ce74`
