CNC PathForge Studio - separate finishing operation

Close app, extract ZIP completely and run Update-starten.cmd.

1. Calculate surface or trochoidal roughing with radial/floor allowance first.
2. Select the source, then Milling > Finish from roughing. Geometry, target height and existing allowance are copied.
3. Choose independent tool, feed and stepdown. Floor and walls can be enabled separately. Remaining allowances default to zero. Calculate finishing path.

Separate tree entry and five left-sidebar tabs; roughing source unchanged. Floor-only retains source radial allowance, walls-only retains floor allowance. After source changes, recalculate it then Refresh source; independent finishing values are retained. Finishing must follow its source. After project reload, calculate the source first.

Beispiel-Aufbauten.stl: base face Z3, two raised features. For testing, leave e.g.0.2 mm radial/floor allowance in roughing, calculate and create finishing from it.

First sources: surface/trochoidal roughing. Facing/contour/pocket adapters remain open. Conservative model projection without exact residual-stock modelling; roughing must actually have run and remaining areas require checking. No general NC/collision/machine approval.

Automated core/browser/local-model checks passed; user confirmed the finishing operation working on 5 December 2026. Small interface update without new native dependencies, not full installer.
