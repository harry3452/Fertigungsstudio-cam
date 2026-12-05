# Tasks

[Deutsch](TASKS.md) · [English](TASKS.en.md)

As of 5 December 2026. Coordinate larger changes in the relevant issue first.

## Next

**Stock allowances and separate finishing operations** – agreed, not implemented:

- Radial and axial stock to leave in applicable roughing strategies.
- Create a separate finishing operation from a roughing operation.
- Reuse geometry and target heights; independent tool, feed and stepover.
- Facing: surface allowance only. Do not apply indiscriminately to drilling.

**Unify selection controls** – recorded for the next work session: remove the large selection/help banner over the model viewport. Keep selection status, brief guidance and Cancel exclusively in the open left settings sidebar, including Z-edge and contour/face picking. Both model and sidebar remain visible. Not implemented yet.

## Missing strategy: adaptive roughing

Basic conventional strategy confirmed by the user. Requested final boundary circuits around features implemented and automatically checked; user validation pending. Radial/floor allowances are retained; separate finishing remains an independent open task.

Clarification Dec 5: user wants conventional surface roughing, with trochoidal milling separate. Parallel default strategy with automatic feature recognition is prepared; previous trochoidal planner retained as separate choice, user validation pending. Conventional passes do not guarantee constant engagement. [Current report](docs/windows-flaechenschruppen-2026-12-05.en.md).

User test Dec 5: paths visible with increased depth stepdown; selection excludes raised feature/pockets. Open: small stepdowns hit the move budget; improve preflight size estimate and specific error/recommendation. No general toolpath approval.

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
