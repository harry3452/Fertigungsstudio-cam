CNC PathForge Studio - simulate the complete setup

Save project, close app, extract ZIP completely and run Update-starten.cmd. The original HTML is verified and backed up.

Fixes: setup simulation accepts all supported finishing sources. Wall-only pocket finishing paths are cached correctly. Different clearance heights are normalized to the highest air plane without changing cutting depths. Per-operation tools, feeds, order and WCS are retained. Errors are shown as German/English notice cards.

After restart calculate all operations (source before finishing; explicitly Refresh source if requested), then select complete setup > Sim. Missing/stale paths and invalid ordering are still blocked.

Includes previous view buttons and allowance/finishing extensions. Accepts the 2026-12-05 project-replacement, allowance and view-button versions. HTML only, no new native components. Automated mixed-setup checks include wall-only pockets and surface/trochoidal roughing with finishing. User validation pending. No automatic installation, NC or collision approval.
