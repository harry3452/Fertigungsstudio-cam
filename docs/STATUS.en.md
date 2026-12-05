# Current status

[Deutsch](STATUS.md) · [English](STATUS.en.md)

**As of 4 December 2026 · published simulation preview 0.3.3**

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

## Prepared for testing

User confirms basic conventional roughing. New prepared extension: closed boundary circuits around raised features after each depth layer (Passes → Follow boundary contour, enabled by default), preserving allowance. Boundary-pass user validation pending.

New: **Conventional surface roughing** with straight parallel passes around automatically detected features. **Trochoidal milling (prepared)** is retained separately. This replaces the previously misleading adaptive default choice. [Scope/checks](windows-flaechenschruppen-2026-12-05.en.md); user validation pending.

Pocket/island sidebar refinement and island-aware path generation are available as a small test update, not yet in release 0.3.2. [Scope and checks](windows-taschen-inseln-2026-12-03.en.md). User validation pending.

DXF-to-solid integration is prepared as a complete local test update with portable CAD runtime, left sidebar and isolated draft preview. [Scope and checks](windows-dxf-3d-2026-12-04.en.md); installed-user validation pending.

A first 2.5D adaptive/trochoidal open-stock prototype is prepared with raised features detected automatically from target height and the complete model, radial/floor allowances and cancellable worker calculation. [Scope and checks](windows-adaptiv-2026-12-05.en.md). Closed adaptive pockets/3D remain unavailable; user validation pending.

## Agreed next step

Stock to leave in applicable roughing strategies, separately radial and axial. Create a separate finishing operation that reuses geometry and target heights but has its own tool and cutting settings. Not implemented yet; [tasks](../TASKS.en.md).

## Verification

The user positively reviewed visible improvements. Automated checks cover Z references, real CAM contour calculation, STEP picking, long paths and error cards. ZIP/install/start/STEP/uninstall were checked separately; no clean Windows VM test.

[Release checksums and evidence](../windows/installer/releases/0.3.3-preview.20261204.json) · [Detailed development records](archive/README.en.md)

Adaptive: user reports move-limit failure; duplicate trochoids on return routes corrected and verified with a reproduced regression. Long adaptive previews use bounded 490000/500000-move limits; user confirms displayed paths after increasing stepdown. Small stepdowns can still exceed the budget; clearer preflight/error reporting remains open. No general toolpath or simulation approval.
