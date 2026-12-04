CNC PathForge Studio - DXF to 3D test update
=========================================
Includes a ready portable CAD component; no separate Python installation required. Includes the preceding pocket, simulation and camera changes.

1. Close CNC PathForge Studio.
2. Extract ZIP completely (do not run inside the ZIP).
3. Run Update-starten.cmd. Files are verified and previous files backed up.
4. Start PathForge: File > Create from DXF.
5. Open Beispiel/Testplatte.dxf, select layer 0, enter thickness 12 mm.
6. Check and preview. Expected: 80 x 50 x 12 mm, two diameter-10 mm cut-outs.
7. Confirm dimensions and cut-outs, then Use as part.

Preview leaves the current project untouched; Cancel discards the draft. Apply replaces the loaded part; save existing projects first. The resulting STEP uses normal project storage, without an editable DXF extrusion history yet.

Constant-thickness parts with through cut-outs only. No pockets/blind holes, photos, PDFs or dimension interpretation. No AI or external service. Native CAD libraries make this package larger than an interface-only update. No general machining approval.

Automated Windows geometry, protocol and browser checks passed; installed-user validation pending. Backups: installation folder/Update-Sicherungen/DXF-3D-*. Report errors before manually overwriting anything.
