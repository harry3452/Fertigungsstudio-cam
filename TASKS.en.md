# Tasks

[Deutsch](TASKS.md) · [English](TASKS.en.md)

As of 11 December 2026. Coordinate larger changes in the relevant issue first.

## Next

**Complete project save/reopen** – repeat the full user project after the persistence update, compare operation/path counts. Automated checks passed; user acceptance pending. [Details](docs/project-save-2026-12-11.en.md).

**Toolbar hover menus** – user confirmed working on 11 December 2026. [Details](docs/menu-hover-2026-12-11.en.md).

**Selecting field values** – reported dialog dismissal reproduced and corrected; real mouse checks passed, user validation pending. [Evidence](docs/windows-eingabemarkierung-2026-12-05.en.md).

**Separate finishing** – first version for surface/trochoidal roughing confirmed working by the user on 5 December 2026. Independent linked tree entry, copied geometry/target/source allowances, independent tool/cutting values. Separate floor/walls; changed/deleted sources and invalid ordering are rejected. [Scope and checks](docs/windows-schlichten-2026-12-05.en.md).

Facing/contour/pocket finishing adapters are implemented and covered by automated checks; the user confirmed most finishing in the combined project. Exact residual-stock model and general 3D approval remain open.

**Unify selection controls** – recorded for the next work session: remove the large selection/help banner over the model viewport. Keep selection status, brief guidance and Cancel exclusively in the open left settings sidebar, including Z-edge and contour/face picking. Both model and sidebar remain visible. Not implemented yet.

## Missing strategy: adaptive roughing

Basic conventional strategy AND final boundary circuits around features confirmed successful by the user on 5 December 2026. Radial/floor allowances are retained; separate finishing for these sources confirmed in the described user test on 5 December 2026.

Clarification Dec 5: conventional surface roughing with automatic feature recognition and boundary circuits is confirmed; trochoidal milling is separately prepared. Conventional passes do not guarantee constant engagement. [Current report](docs/windows-flaechenschruppen-2026-12-05.en.md).

User test Dec 5: paths visible with increased depth stepdown; selection excludes raised feature/pockets. 6 December: exact move counting and error diagnostics with a minimum depth increment implemented; 50-layer and suggested-increment retry checks passed. Practical user testing of small increments remains pending. No general toolpath approval.

Automatic raised-feature recognition (Dec 5): target height/face is sufficient; conservative full-model projection replaces manual island picking. Automated geometry/browser checks passed; user validation pending. Limits: [report](docs/windows-adaptiv-2026-12-05.en.md).

First experimental open-stock prototype prepared on 5 December 2026; user validation pending. Closed adaptive pockets and 3D remain open. [Scope and checks](docs/windows-adaptiv-2026-12-05.en.md).

- First: 2.5D adaptive clearing around raised features/islands on a base plate, with constant-height vertical walls. Keep protected regions and tool-radius clearance; detect passages too narrow for the cutter.
- Plan passes for a specified maximum radial engagement with rounded linking moves; existing raster/contour paths alone are not adaptive clearing. Add radial/axial allowances for separate finishing.
- Use the existing Tool/Geometry/Heights/Passes/Entry tab layout and sidebar help, with geometry picked on the main model. Unverified entry modes remain unavailable.
- Later: 3D adaptive roughing for varying feature heights, slopes and curved surfaces, using a separate stock/geometry approach. No general 3D collision approval is implied.

Acceptance: generated fixtures with multiple islands, internal corners and narrow passages; verify cutter clearance, depth limits and maximum engagement independently. User testing on actual models remains required.

## Open work

| Topic | Status |
| --- | --- |
| [STEP target faces #22](https://github.com/harry3452/Fertigungsstudio-cam/issues/22) | More model-specific testing and selection fixes |
| [SpacePilot #21](https://github.com/harry3452/Fertigungsstudio-cam/issues/21) | Connects without camera movement; deferred |
| [Source rebuild #24](https://github.com/harry3452/Fertigungsstudio-cam/issues/24) | Installer and desktop host available; complete CAM/STEP source rebuilding remains open |
| [Translations #3](https://github.com/harry3452/Fertigungsstudio-cam/issues/3) | DE/EN available; remaining diagnostics and language details open |

[Contribute](CONTRIBUTING.md) · [Current status](docs/STATUS.en.md) · [Historical plan](docs/archive/TASKS-before-cleanup-2026-12-02.en.md)

- [x] Project replacement/unsaved-change protection reported working by the user on 2026-12-05; automated and manual evidence remain separated in the [detail report](docs/windows-projektwechsel-2026-12-05.en.md).

- [ ] Validate allowances and new finishing sources on personal facing/contour/pocket projects. Implementation and automated core/browser checks complete; [scope](docs/windows-aufmass-schlichtquellen-2026-12-05.en.md).

- [x] Complete setup simulation confirmed working by the user on 2026-12-05. New finishing sources, wall-only pockets and different clearances checked separately in automated tests. [Evidence](docs/windows-setup-simulation-2026-12-05.en.md).

**Project toolpath persistence** — reported missing paths fixed; v6 storage/reopen and stale/corrupt guards tested automatically, user validation pending. [Evidence](docs/windows-projekt-bahnen-2026-12-05.en.md).

**Close current project** — File command with save guard, complete workspace cleanup and retained libraries checked automatically; user validation pending. [Details](docs/windows-projekt-schliessen-2026-12-05.en.md).

**Mach4 NC output** — first facing/contour single-tool post implemented and checked automatically,user validation pending. Next: actual machine reference program,complete setup/tool changes,length offsets,remaining strategy audits and arcs/cycles. [Scope](docs/windows-mach4-post-2026-12-05.en.md).

Same-tool Mach4 setup output prepared; includes every operation in tree order with common-clearance transfers. User testing pending. Previous single-operation code reviewed positively by user; machine execution unverified. [Scope and evidence](docs/windows-mach4-setup-2026-12-05.en.md).

Additional Mach4 strategies prepared: pockets, surface roughing, linked finishing, trochoidal milling and drilling. Reported unsupported-source message addressed; user testing pending. [Details](docs/windows-mach4-strategies-2026-12-05.en.md).

Finishing update prepared: configurable full-depth radial wall passes,optional extra spring pass and clearance-plane connections. Existing finishing paths must be recalculated; user test pending. [Details](docs/windows-finishing-passes-2026-12-05.en.md).

Finishing pass function confirmed by user; XY-zero/outside-anchor detour correction prepared. Recalculate finishing,user test pending. [Details](docs/windows-finishing-direct-2026-12-05.en.md).

Direct finishing links confirmed by user. NC final XY0 return prepared: Z clearance first,once after the last operation. User test pending. [Details](docs/windows-mach4-final-xy0-2026-12-05.en.md).

294 editable standard tools (117 drills, 135 milling cutters, 42 turning tools), schematic drawings and a bidirectional cutting-data calculator prepared. Existing libraries preserved. Check starting values; user testing pending. [Details](docs/windows-standard-tools-2026-12-05.en.md).

User reports tool lists present. Counted subcategories, type filters and matching new-tool defaults prepared; DE/EN, existing data unchanged. Category user testing pending. [Details](docs/windows-tool-categories-2026-12-05.en.md).

**3D milling development** — checked ramp/helix for level/rest roughing and theoretical cusp-height spacing for four finishing methods prepared. 38 numerical suites and six browser workflows passed; native Linux 0.3.8 package checks passed; practical acceptance pending. 3D NC and general collision verification remain open. [Details](docs/milling-entry-quality-2026-12-06.en.md).

**Cylindrical stock** — Z cylinder setup/display/volume mask/v11 save implemented and automatically checked; native Linux 0.3.8 package checks passed; practical acceptance pending. CAM still uses rectangular bounds; arbitrary cylinder axes and stock-shaped path optimization remain open. [Details](docs/cylinder-stock-2026-12-06.en.md).
