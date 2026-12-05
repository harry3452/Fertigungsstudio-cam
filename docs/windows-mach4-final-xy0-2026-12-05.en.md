# Mach4 final return to work XY0

[Deutsch](windows-mach4-final-xy0-2026-12-05.md) · [English](windows-mach4-final-xy0-2026-12-05.en.md)

User confirmed direct finishing connections and requested an XY0 return at the end. Single-operation output now stops coolant/spindle,retracts Z explicitly to source clearance,moves G0 X0 Y0 in the selected work coordinate system,and ends with M30. Complete setup uses its highest clearance and performs the return only once after the final operation. Intermediate finishing and setup transfers are unchanged. Output bounds include XY0.

Regenerate NC preview after updating. Final return belongs to the NC completion sequence; pure calculated-path simulation does not include that post-only move. No assumed machine home,G53/G28 or M6 introduced.

21 JS suites and real-CAM setup browser checks passed. Independent endpoint replay covers rotated/transposed work frames and explicit final Z/XY order; setup checks exactly one final XY0 return. Complete downloaded NC,project reopen and stale-source guards passed. Eleven updater baselines with original backups tested in isolation. User/controller test pending; no collision/machine approval.

[Update sources](../windows/updates/mach4-final-xy0-2026-12-05/). Development branch dev/mach4-post-20261205; not in the full0.3.4 installer.
