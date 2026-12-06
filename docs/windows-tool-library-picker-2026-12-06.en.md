# Graphical tool selection

[Deutsch](windows-tool-library-picker-2026-12-06.md)

6 December 2026: confirmed working by the user in an initial test. Open tool library → select tool → Use tool. Libraries and categories on the left, compatible tools with pictures and search in the middle, technical preview on the right.

Shared selection for existing tool fields in facing, contour, pocket, drilling, roughing, finishing, 3D and turning strategies. No additional Setup tool field is invented where none existed. Native compatibility filters and events remain authoritative; library management is preserved. Cancel retains draft entries and selection. Reusing the current tool preserves manual cutting values.

Validation: browser flows including all 26 experimental methods, English, Cancel/Escape, unchanged libraries and 3D form rebuild passed. All 29 numerical JS suites passed. Isolated update from the confirmed tool-tile version and original backups passed. 76 inline scripts, 48 modules and embedded DE/EN checked. Initial user test confirms functionality; this does not individually approve every strategy. Public installer unchanged.

[Update sources](../windows/updates/tool-library-picker-2026-12-06/). Local ZIP: Update-Downloads/CNC-PathForge-Werkzeugauswahl-Testupdate.zip.

## End-to-end functional check

6 December 2026: graphical selection ? actual Rust facing calculation ? simulation advancement ? Mach4 NC passed automatically. Test tool T101, diameter6 mm, four flutes, material profile Vc90/fz0.03: feed572.958 mm/min, post RPM rounded4775; manual plunge87 mm/min. Tool number, diameter, profile values and manual overrides are retained.

Additional NC checks passed: download matches preview, H reference, coolant, edited parameters/strategies invalidate old code, preview-only paths remain blocked, project reopening preserves paths and post data, rotated M4 contour. A separate automated hover check for H-number help timed out; the original full post browser suite is therefore not entirely green. Remaining NC checks passed separately with that help check excluded. No machine validation or application correction; user installation unchanged. Reproducible workflow test: windows/tests/tool-picker-workflow.browser.cjs with isolated live CAM service, CDP browser and output folder as specified in its header.
