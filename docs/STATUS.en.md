# Current status

[Deutsch](STATUS.md) · [English](STATUS.en.md)

**As of 4 December 2026 · Windows preview 0.3.3**

## Included

- German/English, application preferences and compact field help.
- STEP/STL import, stock and work origin on the main model with settings kept open.
- Tool/holder management with libraries and material-specific values.
- Experimental facing, contours, pockets and drilling, with path preview and simulation.
- Automatic/custom facing removal depth, contour Z below stock top, complete path display and sidebar error cards.

## Confirmed simulation update

The user confirmed the material simulation on 4 December 2026: contour-smoothed stock, separate cutter/holder visibility, orbit, cursor-anchored zoom, pan and retained playback view. The isolated simulation-only source passed WebGL and Canvas browser checks. Geometry/removal values remain unchanged; this is approximate 2.5D visualization, not collision approval. New pocket/island and DXF work stays on a separate development branch, with user tests pending.

## Known limitations

- Development preview without machine approval; no verified general NC output or reliable collision checking.
- STEP face/geometry selection needs further practical testing. SpacePilot connects but does not yet move the camera in the user's test.
- Indexed 3+2/5-axis machining, turning, laser cutting and SolidCraft integration are goals, not complete features.
- The installer includes pinned legacy CAM/STEP executables. Full source rebuilding remains [open](https://github.com/harry3452/Fertigungsstudio-cam/issues/24).

## Agreed next step

Stock to leave in applicable roughing strategies, separately radial and axial. Create a separate finishing operation that reuses geometry and target heights but has its own tool and cutting settings. Not implemented yet; [tasks](../TASKS.en.md).

## Verification

The user positively reviewed visible improvements. Automated checks cover Z references, real CAM contour calculation, STEP picking, long paths and error cards. ZIP/install/start/STEP/uninstall were checked separately; no clean Windows VM test.

[Release checksums and evidence](../windows/installer/releases/0.3.3-preview.20261204.json) · [Detailed development records](archive/README.en.md)
