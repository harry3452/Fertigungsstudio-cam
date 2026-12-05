# Technical tool drawings

[Deutsch](windows-tool-drawings-2026-12-05.md) · [English](windows-tool-drawings-2026-12-05.en.md)

2026-12-05 · dev/mach4-post-20261205 · current revision completed at the user’s request.

The simple symbols criticized by the user have been replaced with technical principle drawings:white paper,grey tool bodies,yellow inserts,fine outlines,center lines and dimension arrows. Turning tools show side/top views and shank sections; drills/mills show side/end views. List thumbnails use the main view without dimension labels.

Overall/cutting lengths,shank/diameter values and radius/angle callouts follow existing input fields. Editing length,shank dimensions or insert designation updates the drawing immediately. C/D/V inserts use distinct rhombi;T inserts are triangular. A TNMG insert therefore no longer appears as an arbitrary quadrilateral. Basic shape reference:[Denitool designation key](https://www.denitool.com/en/insert-designation.html).

These are explicitly principle drawings,not to scale. Holder heads,insert seats,clamps,flutes and sections are not verified manufacturer CAD. Dimension labels come from entered data; missing dimensions display a dash. Tool/holder records,catalog,cutting data,categories and CAM/collision geometry are not extended or migrated. DE/EN drawing labels included.

Validation:24 JavaScript suites passed;all294 templates and thumbnails checked for invalid numeric output. Browser verifies TNMG triangle,readable drawing height,live dimensions/insert changes and English labels. Rendered external/internal turning,parting/threading,drill,end-mill and ball-mill drawings visually inspected.68 inline scripts and canonical modules/DE-EN embeds checked.

Cumulative ZIP:CNC-PathForge-Werkzeugzeichnungen-Testupdate.zip in Update-Downloads. [Updater](../windows/updates/tool-drawings-2026-12-05/Update-Werkzeugzeichnungen.ps1). Fourteen known source versions and original backups tested in isolation;unknown versions rejected unchanged. Nothing installed automatically. main/full installer0.3.4 unchanged. User rates the new presentation as better and requests completion of this revision. Further visual refinements are reserved for later; no new task or issue created.
