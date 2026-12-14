# Coordinate check, 14 December 2026

Local development build. The previous 3D view mirrored the horizontal projection. Navigation, axes, WebGL and software rendering now share a right-handed orientation. Turning tool geometry and its collision representation were aligned. Work offsets and NC coordinate calculations are unchanged.

Run `node windows/tests/axes-audit.test.cjs`. Checks cover setup rotations, reversed Z, turning views and 144 mathematical outputs for Mach3, Mach4 and LinuxCNC across G54–G59. At zero rotation, point (15, 6, 3) relative to (2, 3, 5) must yield (13, 3, −2) mm. Reversed Z blocks milling export.

Recheck saved projects against a known origin and asymmetric feature, then recompute paths. Offline tests only. No controller, collision safety or machine validation. Public NC export stays disabled.
