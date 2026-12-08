# Development preview – no machine tests

[Deutsch](README.md)

This build is for software testing, calculation and simulation only. **Do not run real machine tests.** Milling and turning NC export is locked. No setting or acknowledgment enables machine output. The numbered review text is not an executable machine program.

Extract the complete ZIP, close PathForge and run **Update-starten.cmd**. The updater verifies the existing build and backs up the old UI. Personal projects/libraries are preserved. Installation is not automatic. An existing complete installation is required.

Linux: `sh Update-Linux.sh /path/to/complete/installation`. Same UI; native Linux acceptance of this payload remains pending.

Check the permanent warning, locked milling/turning export and working calculation/simulation. Existing full 0.3.8 packages and previously downloaded versions are not retroactively locked; recipients must update too.
