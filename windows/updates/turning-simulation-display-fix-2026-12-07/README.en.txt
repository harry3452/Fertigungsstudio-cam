FIX: The separate original-model renderer is hidden during turning simulation and restored in editing view. Model data are retained. Checked with an imported model in browsers with/without WebGL. User testing of the fix remains pending.

# Turning simulation: shared simulation workflow

Deutsch: LIESMICH.txt

Local test update dated 2026-12-07; not yet in the public 0.3.8 installer.

Turning uses the same controls as milling: 3D workpiece, material removal, XZ paths, play/pause/stop, single steps, timeline and speed. Right-drag orbits and the wheel zooms; standard views and tool/holder toggles are shared. Single operations and turning-only setups are supported. Parameters and original diameter-X/Z paths remain stored in the project.

Removal uses a bounded axial radius grid with a smooth revolved display. Rapids remove no material. Facing, longitudinal roughing, profile finishing, internal turning, grooving and parting are connected. Rewinding restores stock. Insert and holder shapes are simplified, not collision geometry. Threads show paths only, without thread-flank removal. Milling and turning, or different turning stock definitions, cannot be combined into one simulated setup. Turning NC remains blocked.

Automated checks: 40 numerical/regression suites, 90 embedded scripts and 63 shared modules; browser workflow for all seven turning methods, whole turning setup, rewind, views, DE/EN, CPU rendering without WebGL, and existing milling/3D workflows. Native Linux acceptance of this new test payload and user testing remain open. The user's installed app was unchanged.

Testing: fully extract the small update ZIP. Close the Windows app and run Update-starten.cmd. On Linux run Update-Linux.sh with the complete installation directory. Checksums, known input versions and backups are checked. Then calculate a turning path and test Sim/Material removal.
