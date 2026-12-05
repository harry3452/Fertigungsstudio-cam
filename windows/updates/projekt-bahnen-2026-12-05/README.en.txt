CNC PathForge Studio - save toolpaths in projects

Save the project, close the app, extract ZIP completely and run Update-starten.cmd. The original HTML is verified and backed up. HTML-only update; requires the existing project-replacement launcher. Accepts the 2026-12-05 project-replacement, allowance, view-button and setup-simulation versions. Includes previous improvements.

Current calculated individual paths are compressed into FSCAM files. Matching paths and the saved single/setup preview reopen without recalculation. Model, parameters, tools, stock and source links are checked. Stale/corrupt paths are discarded with a notice. Newly calculated paths also trigger the unsaved-changes guard.

Old v1-v5 projects remain readable but contain no paths: calculate once and save again after updating. New v6 files require this or a newer app version. Keep old project files when downgrading.

Test: calculate, save, close, reopen and run single/setup simulation. Automated checks passed; user validation pending. Not a full installer or NC/collision approval.
