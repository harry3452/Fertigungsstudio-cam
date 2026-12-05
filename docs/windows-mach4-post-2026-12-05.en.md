# Mach4 3-axis test post

[Deutsch](windows-mach4-post-2026-12-05.md) · [English](windows-mach4-post-2026-12-05.en.md)

## Scope and operation

First NC output for **one current facing or contour operation with one preloaded tool**. Select the operation in the tree,open Post in the shared left sidebar,set RPM,coolant and tool length reference,then Generate NC preview and Export NC file. Direction comes from the strategy. RPM is proposed from its saved tool values; post parameters stay independently editable. KSS can propose standard flood output; machine-specific MMS must be assigned explicitly.

Choose tool-tip zero with G49 at the selected work origin,or a verified Mach4 G43 H table entry. H is independent of tool number. M0 is an initial inspection stop. No T/M6 macro or assumed G28/G53 home/park move. Units mm,absolute coordinates,G54-G59,G0/G1,exact-stop G61. CAM already offsets cutter centers; G40 avoids applying radius compensation again. Z positioning precedes XY. Downward feeds use the smaller source plunge/cutting rate. Initial modal resets clear inherited scale/rotation/local shifts; RPM/coolant are explicit. Three to six decimal places,ASCII comments,CRLF.

Command reference: [official Mach4 Mill Programming Guide](https://www.machsupport.com/wp-content/uploads/2014/05/Mill%20GCode%20Programming.pdf). Actual machine macros,offsets,output wiring,start conditions,travel/RPM limits and fixtures require machine-specific review. Code export does not connect to Mach4 or a machine.

## Data and checks

Validated individual cache paths are used rather than the displayed aggregate. Source/tool/feed/stock/frame consistency is checked; upward Z required. Preview-only,finishing/adaptive,stale or aggregate paths are blocked. Parameter edits clear preview/export; download rechecks source identity and parameters. Generated code is held separately from the readonly textarea. Project v6 stores validated post parameters under nc(version1,profile,byOperation) for each tool/material; generated NC is regenerated,not saved as an authoritative cached program. No path-engine change.

17 JS suites passed. The post test independently replays coordinates for48 facing/contour/work-frame combinations,tool-length modes,coolant,direction,delay,feed selection,rounding and injection guards. Browser with actual CAM verified facing and M4 contour at90°,left sidebar,required fields,complete download,project save/reopen without CAM recalculation,stale/preview-only rejection,English and illustrated side help. No uncaught errors. Actual WebView2-host download passed separately with a synthetic validated path: complete NC/CRLF file saved and isolated smoke host exited. Controller execution and user-machine configuration remain untested; no machine/collision approval.

[Small update sources](../windows/updates/mach4-post-2026-12-05/) accept0.3.4 and prior compatible HTML updates; backup and input/output hashes checked. User installation untouched. This prototype is on dev/mach4-post-20261205; the main0.3.4 installer does not yet include it.

Next: complete setup with configured tool-change/length-offset behavior,actual machine reference program review,pocket/finishing and other planner audits,then arcs/cycles. No blanket removal of preview-only flags.

Native download test: windows/tests/mach4-post.native.cjs,Windows host launched with --port0,--smoke-report and a fresh --data-dir,CDP via WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS. CPF_NATIVE_POST_DIR must point to its own host directory and host.pid; optional CPF_NATIVE_POST_PORT(default9397). Never target the user installation.

Follow-up: [same-tool setup output](windows-mach4-setup-2026-12-05.en.md) is prepared on the development branch. The user reviewed the single-operation code positively; actual controller execution remains unverified.
