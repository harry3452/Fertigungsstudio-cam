# CNC PathForge Studio 0.3.13

NC export is included in the standard edition. No activation or separate test package is needed. Draft post profiles and automatic tool changes remain preview only.

**Development build. The software is unfinished. Test at your own risk. Simulation does not authorize machine use.**

- The three-axis post reads spindle speeds per operation. Defaults are M3 and manual zero G49. One tool change mode applies across the setup. Lathe profiles remain separate.
- Chamfer milling and 3D waterline are now supported by the post. Tool edits trigger recalculation.
- The tool picker shows project tools and previews. Import and edit STEP tools. Check restored holder and stickout values when loading older projects.
- Work origins may lie outside the stock. Selected milling strategies support through cuts. Check fixtures and clearance below the part.
- Fixture checks cover more tool sections. They do not model the entire machine.
