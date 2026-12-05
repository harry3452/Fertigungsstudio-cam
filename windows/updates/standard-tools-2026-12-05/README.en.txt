CNC PathForge Studio - Standard tools / test update 2026-12-05

Close the application. Extract the entire ZIP, run Update-starten.cmd, restart. Validates 12 known source versions and backs up the old application file. Nothing is installed automatically.

294 editable templates: 117 drills (HSS/HSSE-Co/carbide, each 1-20 mm at 0.5-mm intervals), 135 milling cutters, 42 turning tools. Schematic thumbnails and editor drawings. Existing libraries and tools are preserved; matching library names reused. Only missing templates are added on first start, after a one-time internal library backup. This does not replace your own library export. In an older project, use Tool library > Add standard tools. Deleted templates return only when this button is used.

Edit tool: Vc, n, fz/f and table feed F linked bidirectionally. Milling F=n*z*fz; drilling/turning F=n*f. Optional RPM cap. Check workpiece diameter for turning calculations. Operation overrides remain editable.

Nominal generic geometries and editable cutting-data starting values, not manufacturer approval. No guessed profile for unknown materials. Check insert/holder combinations against your actual tool. Turning catalog entries do not implement turning CAM. Drawings are schematic; toolpath/collision geometry support is unchanged. Public JSON/CSV contain templates only, no private data.

Includes previous test updates. Automated checks passed; user test pending. main/full installer 0.3.4 unchanged.
