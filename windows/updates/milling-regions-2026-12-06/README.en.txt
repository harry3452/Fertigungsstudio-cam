CNC PathForge Studio - 3D milling test update

Requires complete 0.3.7 or the latest locally tested Windows state. Update other older installations with the current full package first.

Close the app and fully extract this ZIP.
Windows: run Update-starten.cmd.
Linux: sh Update-Linux.sh for the installed Linux preview; for a portable folder use sh Update-Linux.sh "/path/to/CNC-PathForge-Studio".

Both verify source/result hashes, back up and replace the same HTML only. Libraries/projects remain separate. The development process did not modify the user installation.

Seven existing 3D methods now support real concave boundaries, up to 32 excluded areas, tool-center/whole-cutter limits and separate XY/Z allowances. Parallel/cross/rough/rest support arbitrary pass angles and one-way/zigzag passes. The calculation-time tool-picker freeze is fixed.

Recalculate paths. New 3D projects use format v9 and need this or a newer build on BOTH platforms. Older projects remain readable. NC remains blocked for these 3D previews; no new collision/machining certification.

Windows browser/numerical checks passed; human acceptance pending. The new Linux patch payload has not yet been tested natively. Published complete installers remain 0.3.7.

Also included: 3D level/rest roughing with checked ramp or helix, entry angle and helix radius. Entry always starts at stock top; separate runs receive new entries. No silent vertical-plunge fallback. Helix search is local and bounded.

Parallel/cross/radial/spiral: optional stepover from theoretical cusp height for ball/torus tools. A reference for a horizontal section, not certified roughness on slopes.

Projects WITH ramp/helix or automatic cusp-height spacing use v10; older readers reject them. Both operating systems need this update. Other 3D projects remain v9. Recalculate toolpaths.
