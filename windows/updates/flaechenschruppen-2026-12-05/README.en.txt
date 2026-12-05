CNC PathForge Studio - conventional surface roughing

Close app, extract ZIP completely and run Update-starten.cmd. Then Milling > Surface roughing. Under Heights pick the target face on the model or enter target Z measured from stock bottom. Raised features are recognized automatically. Recalculate the toolpath. Generated cuts are straight parallel passes, without trochoidal circles.

Trochoidal milling is retained separately under Milling > Trochoidal milling (prepared). Old adaptive operations without an explicit method use conventional roughing when recalculated. User tool/stepdown values are retained.

Beispiel-Aufbauten.stl: base face Z3, two raised features. Conventional ae is row stepover; linking moves can cut full width. Choose appropriate cutting values. No constant-engagement guarantee.

Open rectangular stock with all four sides accessible. Conservative model projection protects features at all depths. Holes within features and areas underneath overhangs are not cleared; residual material can remain near contours/narrow regions. No separate finishing strategy or machine approval.

Automated checks passed; user confirmed conventional roughing and boundary circuits on 5 December 2026. Small interface update without new native dependencies, not full installer.

NEW: Passes > Follow boundary contour (enabled by default). After the parallel cuts at every depth layer, a closed circuit follows each raised feature. Cutter radius and radial allowance are retained. Unreachable circuits report an error; the option can deliberately be disabled. Recalculate existing operations. Basic strategy and new boundary pass confirmed by the user.
