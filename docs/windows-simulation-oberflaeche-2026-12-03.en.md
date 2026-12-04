# Material simulation: contour surface and tool assembly

[Deutsch](windows-simulation-oberflaeche-2026-12-03.md)

Material removal: contour-smoothed surface instead of visible raster rectangles. Cutter and holder have independent visibility switches and follow playback. Uses stored tool and holder dimensions, or simplified fallback shapes. Imported STEP holder geometry is not rendered here yet. Numerical removal values and toolpaths are unchanged. Display remains an approximate 2.5D heightfield; no collision checking. Includes the pocket/island update, which has not been user-tested yet. Both changes are prepared for user testing. Close the app, extract ZIP completely and run Update-starten.cmd. Not a complete installer.

The renderer reconstructs contours between height samples with marching triangles and smooth wall normals; horizontal Z levels remain unchanged. Flat interiors are merged and the GPU stock mesh is cached while the playback position remains unchanged. This improves the visible cell boundaries without claiming exact solid simulation. CPU numerical stock and metrics are untouched. Boundaries remain approximate at the selected resolution; details smaller than a cell can be lost. Tool assembly is rendered as smooth cylinders with library cutting length, overall length, shank diameter and assigned holder diameter/length. These shapes are visual aids, not exact flute/STEP or collision geometry. Combined toolpath tool identifiers and fractional move interpolation are supported.

Checks: material-surface.test.cjs (round boundary, island, valid normals, unchanged height data, fractional positions, tool changes and holder dimensions); material-surface.browser.cjs (actual removal, WebGL drawing, separate visibility, unchanged metrics/path, playback, English controls, no uncaught errors). Screenshot inspected. Existing pocket, path-rendering and language checks pass. Installed-simulation confirmed by the user on 4 December 2026.

HTML SHA256 79263aece62b3ce221f97866c6d66388de5423bb4a37f98e1b5b02b9390cfb0f. Update: Update-Downloads/CNC-PathForge-Simulation-Update.zip.

Release scope: only the confirmed simulation is promoted to main/0.3.3. Earlier cumulative local ZIPs also contained experimental pocket changes; those are not approved by this confirmation.
