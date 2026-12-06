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

Additional Mach4 strategies prepared: pockets, surface roughing, linked finishing, trochoidal milling and drilling. Reported unsupported-source message addressed; user testing pending. [Details](windows-mach4-strategies-2026-12-05.en.md).

Finishing update prepared: configurable full-depth radial wall passes,optional extra spring pass and clearance-plane connections. Existing finishing paths must be recalculated; user test pending. [Details](windows-finishing-passes-2026-12-05.en.md).

Finishing pass function confirmed by user; XY-zero/outside-anchor detour correction prepared. Recalculate finishing,user test pending. [Details](windows-finishing-direct-2026-12-05.en.md).

Direct finishing links confirmed by user. NC final XY0 return prepared: Z clearance first,once after the last operation. User test pending. [Details](windows-mach4-final-xy0-2026-12-05.en.md).

294 editable standard tools (117 drills, 135 milling cutters, 42 turning tools), schematic drawings and a bidirectional cutting-data calculator prepared. Existing libraries preserved. Check starting values; user testing pending. [Details](windows-standard-tools-2026-12-05.en.md).

User reports tool lists present. Counted subcategories, type filters and matching new-tool defaults prepared; DE/EN, existing data unchanged. Category user testing pending. [Details](windows-tool-categories-2026-12-05.en.md).

Tool illustrations revised after user feedback: technical principle views, dimensions and type-specific inserts. Automated and visual checks passed; user rates the drawings as improved and requests completion of the current revision. Further visual refinements are reserved for later; no new task or issue created. [Details](windows-tool-drawings-2026-12-05.en.md).

Prepared locally only:26 additional drilling/milling/3D/turning strategies with left-side editors and calculated previews. No GitHub publication or new NC approval. Joint user testing pending. [Details](windows-local-strategies-2026-12-05.en.md).

Local strategy preview now includes37 operation pictograms in menus,tree and editor title. Display/interaction checks passed;still no GitHub upload.

06 December 2026, local only: configurable trochoidal orbits, exact move-budget diagnostics and dedicated drilling tile. 28 numerical suites and browser checks passed; user test pending. No GitHub upload. [Details](windows-wirbelfraesen-bohren-2026-12-06.en.md).

06 December 2026, local: Tile order: File, Settings, Setup, Drilling, Milling, 3D milling, Turning, Laser, Sim, Import drawing, Postprocessor. Tool library remains available under File. Import drawing opens the existing DXF importer. Browser checks passed; user test pending.

06 December 2026, local: Tile appearance corrected: visible drawing icon, suitable tile widths and wrapping labels. German/English, normal/compact checked in browser and screenshot. Browser checks passed; user test pending.

06 December 2026: user accepted the corrected ribbon appearance. Drawing icon, fitting labels and requested tile order are now user-confirmed. This confirms the presentation, not every new machining strategy. Application and test package unchanged; GitHub publication remains withheld.
