# Current status

[Deutsch](STATUS.md) · [English](STATUS.en.md)

**6 December 2026 · Complete Windows preview 0.3.5.** Published publicly and promoted to main with user approval. Download checked: HTTP200, 724605766Bytes; sizes/hashes of all four release assets verified. New strategies remain experimental and excluded from NC output.

## Included and confirmed

- German/English, application settings, tool/holder libraries, 294 standard tools with categories and technical schematic drawings.
- STEP/STL, stock/origin on the main model, existing facing/contour/pocket/drilling strategies, parallel roughing and separate finishing.
- Simulation/navigation and normal roughing paths with boundary cleanup were confirmed in earlier user tests; see dated reports for the scope.
- **User-confirmed on 6 December:** requested tile order and corrected appearance, including drawing icon and fitting labels. Tool library under File; Import drawing opens DXF.

## New for testing

- 26 additional calculated drilling/milling/3D/turning previews with left settings panel, model selection and project persistence. All 26 are explicitly excluded from NC output. [Scope](windows-local-strategies-2026-12-05.en.md).
- 37 strategy pictures in menus, tree and editor title. Dedicated drilling tile containing hole-making/threading methods.
- Trochoidal milling: orbit radius, rotation, chord tolerance, automatic boss recognition and exact move-budget diagnostics. No fixed 40-layer cap. [Details](windows-wirbelfraesen-bohren-2026-12-06.en.md).
- Existing Mach4 test post for previously supported 3-axis methods and same-tool setups; no machine approval. [Post scope](windows-mach4-strategies-2026-12-05.en.md).

28 numerical JS suites and browser checks for real workers, model selection, project round-trip, menus and German/English passed. Ribbon appearance also user-confirmed; new strategy results still require further user testing.

## Limits and updates

Trochoidal clearing needs open rectangular stock with all four sides free; narrow areas may retain material. 3D uses an upper raster envelope; turning has a separate XZ preview. No general holder/fixture collision checking, 3+2/5-axis output or completed laser machining. SpacePilot still does not control the user's camera. STEP selection and a reproducible complete source rebuild remain open.

Latest cumulative test update: [sources and instructions](../windows/updates/ribbon-label-fit-2026-12-06/). Local development folder: Update-Downloads/CNC-PathForge-Kacheldarstellung-Testupdate.zip. Close the application, extract and run Update-starten.cmd. Known source and target hashes are checked; original file is backed up. Not a complete installer or library-data backup. NC is limited to 100000 moves, trochoidal preview to 490000.

[Reports and previous test records](archive/README.en.md).

Full installer 0.3.5 installed and checked in isolation: exact current UI, English, CAM calculation, actual STEP/DXF import, foreign-origin rejection and owned-service shutdown. Every payload file checked; test uninstall preserves added files and the test profile. Existing user installation hashes unchanged. [Release report](windows-release-0.3.5-2026-12-06.en.md).

New local user-test update: planar laser DXF import with layers and project persistence. PDF/images planned for later, not yet supported. [Details](windows-laser-dxf-2026-12-06.en.md).

6 December 2026: user confirms laser DXF import works. Tool library restored as final ribbon tile after Postprocessor; File-menu access retained. Tile position and library opening browser-checked and subsequently confirmed working by the user. Development branch/test update; public full installer0.3.5 unchanged.

Graphical tool picker confirmed working in an initial user test on 6 December 2026; included in the development branch. [Scope and validation](windows-tool-library-picker-2026-12-06.en.md).

Tool selection through actual facing calculation, simulation and Mach4 NC checked automatically. Separate H-number help hover check remains open. [Evidence](windows-tool-library-picker-2026-12-06.en.md#end-to-end-functional-check).
