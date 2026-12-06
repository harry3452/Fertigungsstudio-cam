# Planar laser DXF drawing import

[Deutsch](windows-laser-dxf-2026-12-06.md) · [English](windows-laser-dxf-2026-12-06.en.md)

Prepared for user testing, not included in public full installer 0.3.5. Small update: CNC-PathForge-Laser-DXF-Testupdate.zip. Development source and installed user application remain separate until testing.

## Usage

Laser → Open DXF → choose file → Load drawing. The existing drawing dialog also offers Open DXF for laser. Import remains a flat drawing in the main view; no solid or laser toolpath is generated. Settings stay on the left. Orbit/zoom and Top/Fit use existing navigation.

Layers can be hidden or assigned cutting, engraving, marking or reference roles. Unrecognised layer names start as reference. These roles are not executed machining operations. Saving a project retains original DXF, approximated contours and layer settings. New project/another model removes the previous laser view; save protection remains effective.

## Scope and limitations

Lines, circles, arcs, 2D bulged polylines, ellipses, splines and bounded block expansion. A single horizontal plane is required; common Z offset is mapped to Z0 with a warning. DXF units convert to mm; unitless drawings require explicit mm confirmation. Curves are polygonally approximated with configurable tolerance; unambiguous endpoints on the same layer join within0.0001mm. Branches remain open.

Text, dimensions and hatches are omitted with a visible warning. Convert lettering to contours in CAD first. Other unsupported geometry, nonplanar drawings and exceeded limits reject the entire import, retaining the current project. Limits:8MB DXF,10000 entities,30000 points,512 layers,bounded block depth. No G-code, kerf compensation or laser-power control.

## Validation and update

29 JS suites and19 Python tests passed. Browser with actual helper: planar import, left sidebar, layer roles/visibility, project round-trip, English and model replacement. Actual supplied test drawing:34 closed and3 open contours. Existing 3D-DXF import remains checked. Multi-file updater checks and backs up HTML/CLI/new geometry module before replacement. Original backup, rerun, unknown version, tampered payload and actual rollback after a sharing violation checked in isolation. No automatic application update. Hashes: ../windows/updates/laser-dxf-2026-12-06/manifest.json.

## Later: PDF and images

Requested but not implemented yet: extract existing vector contours from vector PDFs; trace raster PDFs, photos and scans with explicitly confirmed scale. The new mm-based planar contour structure is independent of future input providers. PDF/image import must not present guessed dimensions as finished machine geometry. No new GitHub task created.

Technical references: [ezdxf Path](https://ezdxf.readthedocs.io/en/stable/path.html), [Block decomposition](https://ezdxf.readthedocs.io/en/stable/disassemble.html).

## User confirmation and tool tile

User confirmed laser DXF import works on6December2026. Tool library then restored as final tile after Postprocessor, reusing existing icon/dialog and retaining File-menu access. New cumulative CNC-PathForge-Werkzeugkachel-Testupdate.zip also includes the confirmed DXF import/helpers. Tile order/click and updating from the confirmed DXF snapshot with original backups checked. No new full-installer publication.

Final tool-library tile also confirmed working by the user on6December2026. No application change in this status update.
