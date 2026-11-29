# STL contour selection: historical prototype

This version imports ASCII/binary STL up to 8 MB and 20,000 triangles, extracting closed boundary chains on the highest horizontal face. Import initializes stock from the mesh bounds. Setup supports stock dimensions/model offsets, 3D preview and six margins, fit-to-bounds and XY-centre/top-flush placement. Invalid placement disables Apply.

Choose inside/outside contour, start 3D picking, orbit/zoom and click a highlighted closed top boundary. The dialog returns for cutter/direction/M3-M4/depth/feed/clearance, then calculate and inspect the polygon path. Manual rectangles remain available.

Only highest-horizontal boundaries work here, not arbitrary lower/sloped edges or STEP/IGES. STL has polygon segments, not exact arcs. Model top must align with stock top for this version's depth logic. Narrow/acute/self-intersecting offsets may fail; inside vertical entry needs free space. Project JSON stores placement and model identification, not mesh bytes: reload the same STL and reselect after restart. No verified collision, volumetric simulation or NC output. Later STEP/B-Rep work is documented separately.

[Deutsch: dated original](stl-model-contour-selection.md) · [English documentation index](README.en.md)
