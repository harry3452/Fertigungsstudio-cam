# DXF to solid

[Deutsch](README.md)

Optional local Windows component: one closed DXF view plus an entered thickness becomes a STEP B-Rep solid. No AI, photo/PDF recognition or semantic dimension interpretation. Inner contours are through cut-outs; no blind holes or pockets.

Geometry originates from the supplied test 0.1. Its GUI was separated and a bounded JSON interface added. Sources: drawing_geometry.py, drawing_cli.py. UI: ../modules/drawing-workbench.js. The loopback bridge only launches tools/drawing/python.exe with a fixed helper and temporary input/output files, with a 45-second limit; no system Python and no downloads during use.

Preview leaves the existing project unchanged. Apply imports the generated STEP through the existing STEP component; original STEP, topology and project saving use the existing workflow. This version stores the STEP result, not an editable DXF extrusion history.

## Build and checks

Build-Runtime.ps1 -OutputDirectory <new folder> downloads the pinned Python build and installs requirements-lock.txt. This is an online developer build, not an end-user installation step. Retain dependency licenses and the exact OCCT source reference in distributions. Do not commit native runtime files to source Git.

Geometry checks: python test_drawing.py; protocol checks: python test_protocol.py. Embedded Python needs the module directory in sys.path, or both test modules next to the helpers.

Installer builds optionally accept -DrawingRuntimeDir <built runtime folder>. The local test updater includes a finished portable runtime, verifies and stages files before replacing HTML/bridge, and backs up previous files. It does not modify user libraries or projects.

Windows checks passed: 8 geometry tests, 3 protocol tests and browser with real bridge/CAD/STEP; preview, normal mouse navigation, cancellation without project changes, applying an 80×50×5 mm solid including CAD topology, and origin protection. Installed-user validation remains pending.
