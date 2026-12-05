# Current status

[Deutsch](STATUS.md) · [English](STATUS.en.md)

**As of 5 December 2026 · Windows development preview 0.3.4**

## Included

- German/English, application preferences and compact field help.
- STEP/STL import, stock and work origin on the main model with settings kept open.
- Tool/holder management with libraries and material-specific values.
- Experimental facing, contours, pockets and drilling, with path preview and simulation.
- Automatic/custom facing removal depth, contour Z below stock top, complete path display and sidebar error cards.

## Known limitations

- Development preview without machine approval; no verified general NC output or reliable collision checking.
- STEP face/geometry selection needs further practical testing. SpacePilot connects but does not yet move the camera in the user's test.
- Indexed 3+2/5-axis machining, turning, laser cutting and SolidCraft integration are goals, not complete features.
- The installer includes pinned legacy CAM/STEP executables. Full source rebuilding remains [open](https://github.com/harry3452/Fertigungsstudio-cam/issues/24).

## Confirmed on 4 December 2026

The user confirmed the simulation: contour-smoothed stock, separate cutter/holder visibility, orbit, zoom and pan with retained playback view. The isolated simulation-only source passed WebGL/Canvas checks and is promoted to main/0.3.3. New pocket/island and DXF additions remain pending user validation on the development branch.

## Confirmed on 5 December 2026

The user confirms conventional surface roughing and the final boundary circuits around raised features: likes the result and reports it works. Automatic selection and parallel roughing with closed boundary circuits at each depth layer are confirmed for the described test. Trochoidal milling remains separately prepared. [Scope, limits and checks](windows-flaechenschruppen-2026-12-05.en.md). No general NC/machine approval.

Separate finishing also confirmed by the user on 5 December 2026 (reported working). Linked source, independent tool/cutting values and floor/wall finishing are confirmed for the described practical test. [Usage, limits and checks](windows-schlichten-2026-12-05.en.md). No blanket approval of other models, source types or NC/machine safety.

## Prepared for testing

Prepared correction for dialog dismissal while selecting/replacing field values. Mouse selection preserves settings and unsaved values; deliberate closing remains available. [Cause/checks](windows-eingabemarkierung-2026-12-05.en.md). User validation pending.

Pocket/island sidebar refinement and island-aware path generation are available as a small test update, not yet in release 0.3.2. [Scope and checks](windows-taschen-inseln-2026-12-03.en.md). User validation pending.

DXF-to-solid integration is prepared as a complete local test update with portable CAD runtime, left sidebar and isolated draft preview. [Scope and checks](windows-dxf-3d-2026-12-04.en.md); installed-user validation pending.

A first 2.5D adaptive/trochoidal open-stock prototype is prepared with raised features detected automatically from target height and the complete model, radial/floor allowances and cancellable worker calculation. [Scope and checks](windows-adaptiv-2026-12-05.en.md). Closed adaptive pockets/3D remain unavailable; user validation pending.

## Still open

Allowance/finishing extensions for facing, contours and pockets are prepared; user validation pending. Exact residual-stock/CAD modelling remains open. The first separate finishing operation for surface/trochoidal roughing is confirmed in the described user test; [tasks](../TASKS.en.md).

## Verification

The user positively reviewed visible improvements. Automated checks cover Z references, real CAM contour calculation, STEP picking, long paths and error cards. ZIP/install/start/STEP/uninstall were checked separately; no clean Windows VM test.

[Release checksums and evidence](../windows/installer/releases/0.3.4-preview.20261205.json) · [Detailed development records](archive/README.en.md)

Adaptive: user reports move-limit failure; duplicate trochoids on return routes corrected and verified with a reproduced regression. Long adaptive previews use bounded 490000/500000-move limits; user confirms displayed paths after increasing stepdown. Small stepdowns can still exceed the budget; clearer preflight/error reporting remains open. No general toolpath or simulation approval.

Project replacement and unsaved-change protection including native window close reported working by the user on 2026-12-05. [Scope/tests](windows-projektwechsel-2026-12-05.en.md).

Allowances and correct selected finishing source added for facing, outside/inside contours and pockets including islands; [scope/checks](windows-aufmass-schlichtquellen-2026-12-05.en.md). User validation of this follow-up update pending.

Standard views added to model window and material removal: Top/Bottom/Left/Right and compact Front/Back arrows. [Scope/checks](windows-ansichtsbuttons-2026-12-05.en.md); user validation pending.

Complete setup simulation confirmed working by the user on 2026-12-05. Previously reported start failures corrected; new finishing sources, wall-only pockets and mixed clearances also checked automatically. [Fix and separate evidence](windows-setup-simulation-2026-12-05.en.md).

Calculated toolpaths are now included in v6 projects and restored after model/settings checks. Old projects require one calculation and save. [Fix and tests](windows-projekt-bahnen-2026-12-05.en.md); automated checks passed, user validation pending.

File → Close project now clears the current workspace while keeping the application/libraries open, with Save/Discard/Cancel protection. [Details/tests](windows-projekt-schliessen-2026-12-05.en.md); user validation pending.

At the user’s explicit request, version 0.3.4 promotes the complete current development work into main and the full Windows download, including the portable DXF component. Separately listed pending user tests remain pending. [Release scope](../windows/installer/release-notes.md).

New development prototype: Mach4 3-axis single-operation NC preview/export for current facing/contour paths,explicit tool-length reference and source/stale guards. [Scope/tests](windows-mach4-post-2026-12-05.en.md). User/machine validation pending; not in the0.3.4 installer.

Same-tool Mach4 setup output prepared; includes every operation in tree order with common-clearance transfers. User testing pending. Previous single-operation code reviewed positively by user; machine execution unverified. [Scope and evidence](windows-mach4-setup-2026-12-05.en.md).
