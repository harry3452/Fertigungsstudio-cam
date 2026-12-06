# Machine library and remembered default

[Deutsch](windows-machine-library-2026-12-06.md)

6 December 2026: confirmed by the user as visually improved and working. **Settings → Manage machines** contains ten illustrated architectures: gantry, vertical/horizontal milling, rotary-axis mill, five-axis table/table, head/table, head/head, lathe, mill-turn and laser cutter. Original CAD-style rendered illustrations without manufacturer branding, embedded as small transparent WebP assets. Create, edit, copy and delete profiles with custom names and notes.

**Setup** contains only **Select machine** and the current name. Choose Use machine, then save Setup to apply. Cancel changes neither project nor last default and retains other setup draft entries.

The last applied library machine is stored locally and preselected on startup/new projects. Project files retain an independent machine snapshot. Editing/deleting the library does not overwrite saved projects; deleting the last default removes it for future new projects.

Architecture/basic data are not machine kinematics. Existing three-axis milling NC remains available for the three translational milling architectures; rotary-axis, five-axis, turning and laser profiles have no matching implemented NC output and are blocked by the Mach4 post. No new travel or collision checking.

Projects with machines save as v7 so older apps cannot silently ignore the association. This or a newer update is required to reopen them. Older projects remain readable; projects without machines retain v6. Calculated paths are saved together with the machine association.

Validation:30 numerical JS suites passed. Browser checks cover creation/edit/copy/delete, cancellation, remembered default across restart, project-specific snapshot and DE/EN. Actual Rust facing calculation with selected machine, simulation, Mach4 NC and v7 path-cache save/decode passed. 81 inline scripts,53 embedded modules and locale parity checked. Small update from public0.3.6 tested in isolation with original backup. No automatic installation by the assistant; initial user test of the revised image/machine update passed. Public full installer0.3.6 unchanged.

[Update sources](../windows/updates/machine-library-2026-12-06/). Local pickup: Update-Downloads/CNC-PathForge-Maschinen-Testupdate.zip.

Image revision following user feedback: ten detailed views with rails, screws, motors and workholding. AI-generated illustrations, not dimensionally accurate machine models. Total583530bytes at640×480 pixels each; selection cards and larger detail preview. All ten sources decoded in the browser, with selection/management/remembered default rechecked. Cumulative test update: Update-Downloads/CNC-PathForge-Maschinenbilder-Testupdate.zip; [sources](../windows/updates/machine-renders-2026-12-06/). On6December2026 the user approved the improved pictures and reported the update working. This does not approve additional kinematics or NC capability.
