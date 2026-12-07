# 3D milling: entry and stepover

Historical development snapshot; now included in [published Windows/Linux 0.3.8](release-0.3.8-2026-12-07.en.md). See the current release report for native checks and remaining human tests.

[Deutsch](milling-entry-quality-2026-12-06.md)

Development snapshot dated 6 December 2026, awaiting user acceptance. Extends [regions and allowances](milling-regions-2026-12-06.en.md). Public Windows/Linux full packages remain 0.3.7.

## Changes and testing

- **3D level and rest roughing:** Choose vertical plunge, ramp or helix in the left Entry tab. Angle 0.1–15 degrees; helix also has a path radius. Plunge feed remains in Tool.
- Ramp uses a continuous straight path segment. Helix searches for a nearby clear circle including the cutter and link. Both are checked against the upper model envelope, allowances and excluded regions. If no entry fits, the shared error notice appears; no silent vertical-plunge replacement.
- Entry conservatively starts at stock top, even with a lower start value. Separate runs receive new entries, potentially adding air cuts. Cutting length must cover this reach. Helix search is local and bounded, not a global proof that no space exists anywhere.
- **Parallel/cross/radial/spiral finishing:** Optionally derive stepover from theoretical cusp height in Passes. The ball radius or torus corner radius determines the value; the display updates immediately. Switching back retains manual spacing. Unsupported tools are rejected.
- Cusp height is a geometric reference for a horizontal section. Slope, grid resolution and model approximation may change the actual surface; no certified roughness on arbitrary freeform surfaces.

For testing, open a calculable 3D roughing operation, choose Ramp in Entry and recalculate. Then try Helix with a small radius. For automatic spacing, select a ball cutter in 3D finishing. Check parameters, path display and reopening a saved project.

## Package and file format

The cumulative CNC-PathForge-Fraesstrategien-3D-Testupdate.zip also includes all preceding region/allowance changes. Close Windows app, extract and run Update-starten.cmd. Close Linux app and run sh Update-Linux.sh; optionally supply the portable app path. Base/result hashes, backup and repeated application are checked; library/project files are preserved. No automatic application to the user installation.

Projects with ramp/helix or automatic cusp-height spacing use **v10**, so older readers cannot silently ignore these parameters. Other 3D projects remain v9; ordinary projects retain v6/v7/v8. Both operating systems need the appropriate new version. Recalculate existing paths.

## Verification and limits

38 numerical JS suites passed. New independent tests check actual chord angles, plunge feed, stock-top reference, cutter envelope, exclusions, rest source, malformed parameters and blocked entries; stepover is checked using independent circle sagitta and all four finishing methods. 60 canonical modules and 87 embedded scripts checked.

Six isolated browser workflows passed: new entry/quality settings with actual workers, v10 file roundtrip, existing region picking, all 26 experimental dialogs, tool library and tool selection through Mach4. Patch verified using artificial Windows installations and POSIX file operations under Git Bash; **no native Linux test of the new payload**. Human acceptance remains pending.

3D remains toolpath preview with NC output blocked. No general holder/fixture clearance proof, undercut machining, complete adaptive engagement control or machine certification. Other strategies were regression-tested, not universally completed.
