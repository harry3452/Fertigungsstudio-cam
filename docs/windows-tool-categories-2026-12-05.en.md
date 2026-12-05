# Categories within tool libraries

[Deutsch](windows-tool-categories-2026-12-05.md) · [English](windows-tool-categories-2026-12-05.en.md)

2026-12-05 · dev/mach4-post-20261205 · category user testing pending.

Each library expands on the left into automatically counted categories. Matching tools and drawings appear on the right. Click the library name again to show all its tools.

- Milling: end, roughing, ball, corner-radius, face, tapered, chamfer and threading tools.
- Drilling: HSS, HSSE-Co, solid carbide and other drills with no known substrate family.
- Turning: external/internal tools, parting, thread turning and boring bars.
- Unknown tool types remain accessible under Other tools.

Categories are derived views based on tool type and catalog family. Stored libraries, tool numbers, cutting data and holder assignments are not rewritten. Editing the type updates category membership. Edit/Delete target the selected tool; New tool inherits the selected category. Returning from the editor keeps the filter. Empty categories are hidden.

The user reports the standard lists present. This does not broadly confirm the cutting-data calculator or real machining. Automated validation of the new categories: 23 JavaScript suites; browser checks filtering, counts, editing internal turning tools, returning to the filter, matching new-tool type, 39 HSS sizes, all-tools view and DE/EN. The existing catalog browser test still passes, including user-data preservation, feed calculations and saving over 300 tools. 68 inline scripts and current module/locale embeds checked.

Cumulative test update CNC-PathForge-Werkzeugkategorien-Testupdate.zip in Update-Downloads. [Sources](../windows/updates/tool-categories-2026-12-05/Update-Werkzeugkategorien.ps1). Original backups, thirteen known source versions and rejection of unknown files checked in isolation. Nothing installed automatically; main/full installer 0.3.4 unchanged. [Standard catalog and starting values](windows-standard-tools-2026-12-05.en.md).
