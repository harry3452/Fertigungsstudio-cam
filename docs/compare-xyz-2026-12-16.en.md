# Independent XYZ comparison

Run `node windows/tests/compare-xyz.test.cjs` in the project directory. The reader in `windows/post-tools/compare-xyz.cjs` imports no postprocessor functions. It checks default single-operation Mach4, Mach3 and LinuxCNC output with a manual tool reference. The fixture supplies the origin, orientation, tool, feed and spindle settings. Motion coordinates are compared in the selected work frame to half a unit of the last decimal place plus numerical tolerance.

Tests cover 72 combinations, 648 deliberate alterations and one browser-generated Mach4 sample. Custom profiles, multi-operation programs, machine state, starting position and controller behavior are outside the scope. No machine qualification.
