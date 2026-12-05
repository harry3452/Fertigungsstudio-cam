CNC PathForge Studio - Mach4 3-axis test post

Close app, extract ZIP completely, run Update-starten.cmd. The original HTML is verified and backed up. HTML only, no new launcher. Accepts Windows0.3.4 and known updates starting with project replacement on2026-12-05. Previous improvements included.

First scope: select one current calculated facing/contour operation in the tree and open Post. Set RPM,coolant and length reference: tool tip zeroed at the chosen work origin with G49,or a verified Mach4 G43H table entry. Generate NC preview,then Export NC file. Inspect the preview first.

One preloaded tool,M0 inspection stop; no T/M6 tool changes or automatic reference/parking moves. G0/G1,mm,G90,G54-G59,G61,source feeds. Z before XY,3-6decimal places,ASCII/CRLF. Spindle direction comes from the strategy and requires recalculation when changed there.

Post settings are saved per operation/tool/material in the project without changing calculated geometry. Regenerate NC after changes. Stale and preview-only paths remain blocked. Whole setup,tool changes,pockets/finishing,trochoidal,drilling cycles,arcs and multi-axis are separate next steps. No machine/collision approval or controller connection. Automated checks passed; installed-user/Mach4-configuration validation pending.
