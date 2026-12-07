# Cylindrical stock in Setup

Historical development snapshot; now included in [published Windows/Linux 0.3.8](release-0.3.8-2026-12-07.en.md). See the current release report for native checks and remaining human tests.

[Deutsch](cylinder-stock-2026-12-06.md)

Development snapshot dated 6 December 2026, awaiting human testing. Setup → Stock and material → Stock shape offers Box or Cylinder. Cylinder uses an XY diameter and length along Z. The main viewport is used directly, with no extra preview.

Fit derives the diameter from actual model vertices rather than enclosing rectangle corners. Centering, part offsets and Z orientation remain available. Undersized diameters and invalid values block Apply. Z orientation retains a cylinder along Z and enlarges it if needed. Selecting a stock shape alone does not save it until Apply.

Stock wireframe and toolpath top view are circular. Rasterized removal starts with a circular section and does not count empty rectangle corners as material. Volume and circular edges remain grid approximations. Stock can also be displayed and edited without a model.

**Calculation limit:** Existing milling strategies still use the enclosing rectangular bounds. Additional air cuts are possible; stock shape does not replace the selected part contour. No new collision or machine certification.

Cylinder projects, including saved paths, use v11 so older readers reject them instead of interpreting them as boxes. Older projects remain readable; switching back to Box removes cylinder parameters. Stock changes invalidate old paths. Both operating systems need the same new version.

Test package: CNC-PathForge-Zylinder-Rohteil-Testupdate.zip in the local Update-Downloads folder. Cumulative with previous 3D changes. Close app, extract and run Update-starten.cmd; Linux sh Update-Linux.sh, optionally with the portable app path. Checksum/backup before replacement; no automatic installation or user libraries included.

39 numerical suites passed, including the actual Windows material model and independent radial/volume checks. Four browser workflows passed: cylinder setup/CAM/removal/save/v11/back-to-box, material display, 3D entries and tool selection through Mach4. Display inspected using an isolated screenshot. 62 canonical modules and 89 inline scripts checked. Patch tested on artificial Windows installations and POSIX file operations under Git Bash. Human acceptance and native Linux testing of the new payload remain pending. Public full installers remain 0.3.7.
