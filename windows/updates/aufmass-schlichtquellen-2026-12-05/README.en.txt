CNC PathForge Studio - stock allowance and correct finishing source

Requires the confirmed 2026-12-05 project-replacement update. Save project, close app, extract ZIP completely and run Update-starten.cmd. The original HTML is verified and backed up.

Facing: floor allowance under Heights. Outside/inside contours and pockets: floor allowance under Heights, radial allowance under Passes. Both affect actual toolpaths; the displayed cutter keeps its physical diameter.
Calculate roughing source, select it in the tree, then Milling > Finish from roughing. Supports facing, contours, pockets and surface/trochoidal roughing. The selected source is inherited and its strategy is displayed; no silent substitute source. Independent tool, feeds, stepdown, stepover and remaining allowances. After changing a source, recalculate it then explicitly Refresh source.

Facing finishes the surface; contours follow their boundary; pockets can finish floor and walls including selected islands. Pocket/inside-contour entry assumes an already cleared or predrilled entry. No exact residual-stock, 3D collision or NC approval. Existing complex/nonconvex pocket limitations remain.

Automated core/browser checks passed. User validation pending. No automatic installation; libraries and desktop host unchanged.
