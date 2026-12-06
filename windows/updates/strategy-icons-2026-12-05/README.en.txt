CNC PathForge Studio - local strategy preview,2026-12-05

Prepared locally only. Not uploaded to GitHub,no new release. Install deliberately for testing:close app,extract entire ZIP,run Update-starten.cmd,reopen. Validates16 known source versions and backs up the original file. Not installed automatically.

26 ADDITIONAL PREVIEW METHODS
Drilling:spot,deep-hole,chip-breaking,ream,countersink,bore,tap.
Milling:helical bore,thread milling,slot,chamfer,engrave.
3D:parallel,cross,radial,spiral,level roughing,waterline,rest.
Turning:face,longitudinal rough,profile finish,internal,groove,part,thread.

Same ribbon/left-panel workflow:Tool/Geometry/Heights/Passes/Entry;pick directly on model. Add more tool templates provides11 editable generic role tools with internal library backup;existing data preserved. Rest machining requires a preceding,currently calculated source and a smaller cutter. Check tapered cutter largest diameter,tip and half-angle. Turning uses separate cylindrical stock and an X-diameter/negative-Z preview with replay/speed/zoom/right-drag/Fit. New project kinds and paths are saved and require this new app version.

All new methods are experimental path previews;their NC output is blocked. No machine test,3+2/5-axis output or holder/fixture collision check. Thread synchronization/flank geometry and radius compensation are not implemented as machine functions. No stock-removal integration for new shapes/turning;use path preview. Existing Mach4 workflows remain available for established strategies.

27 JS suites and browser checks passed. See UEBERSICHT.md/OVERVIEW.en.md for scope and limits. Joint user review follows.

NEW:37 operation pictures before all milling/3D/turning/laser strategies,in the tree and editor title. Pictograms depict workpiece,tool and path. Menu actions,labels and calculations preserved. Icons/DE-EN/menu clicks browser-checked. Includes all26 local new strategies from the previous package. Local only,no GitHub upload or automatic installation.
