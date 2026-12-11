# Simulation: exposed edges – 11 December 2026

[Deutsch](material-edges-2026-12-11.md)

User confirms pocket machining is good and requests visible surface edges plus edges exposed during machining in the material simulation. Example: facing uncovers a lower plane with pocket rims. New edge display automatically verified; user acceptance pending. Slow path calculation remains known; system-wide optimization stays deferred to the final project phase.

Under **Material removal → Edges**, display actual removal contours and exposed original edges. STEP uses the already oriented/positioned CAD edges; STL/DXF use available contours and sharp features. No triangle diagonals or full mesh wireframe. Original edges beneath remaining stock stay hidden. Edges become visible at the reached level; lower edges require further removal. Fully removed original edges do not float above the new surface. Rewinding restores occlusion.

WebGL depth-tests lines against remaining material, cutter and holder. Canvas fallback uses the remaining-height field and simplified cutter/holder bodies for occlusion. Visibility uses the existing 2.5D resolution and small neighbourhoods; it adds no collision certification or exact CAD section analysis. STEP outlines on an exposed facing plane are geometry references, not proof that the pocket was already cleared. Toolpath-only data without a loaded part lacks original CAD edges; removal contours remain available. New turning outlines are outside this change.

Display data updates with progress/quality and is cached for camera motion. Numerical removal, volume, project and toolpaths remain unchanged. Existing calculated paths can be reused.

Validation: 58 numerical suites; stock-hidden, facing-exposed and lower edges, partial occlusion of long edges, removed edges, rewind, depth/tool occlusion, unchanged data and no triangulation wireframe. Browser: actual framebuffer check (7 dark edge pixels versus 0 when disabled), upper rim revealed by facing/lower rim initially hidden, subsequent lower-rim reveal, toggle preserves removal and DE/EN. Real three-island STEP with transformed edges, camera and WebGL/Canvas fallback checked. User acceptance and new native Linux acceptance pending.

Private update: close app, extract, run Update-starten.cmd, then open Material removal. Edges are enabled by default. This display change needs no toolpath recalculation. Includes accumulated local changes and retains personal NC export. Not for public distribution. No GitHub upload; public release remains 0.3.9.

Later user feedback confirms the edge display works.
