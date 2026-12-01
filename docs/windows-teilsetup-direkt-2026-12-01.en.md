# Setup directly on the main model

[Deutsch](windows-teilsetup-direkt-2026-12-01.md)

Status: user confirmed on 1 December 2026; specifically preferred direct setup and free selection. Automated developer checks passed separately. Supersedes the unconfirmed miniature-preview version. Setup, stock and origin remain on the left; separate Canvas/SVG previews are removed. The main viewport displays stock/placement drafts and axes. Z-edge selection and reversal work there. Pick work origin on model enables marked stock points at the selected Z level or actual visible model surface points. Numeric XYZ entry remains available. This does not add toolpath-coordinate transformation.

Stock/origin drafts are display-only until Apply; closing discards these unsaved values. Existing Z-model alignment still changes the project immediately. Escape cancels active picking while keeping setup open. Right drag still orbits. While setup is open, the main model takes display priority over loaded paths. No user files or libraries are changed.

Evidence: setup-direct.browser.cjs checks real screen edges, reversal, project round-trip, unchanged model bytes, cancellation/Escape, absence of miniatures, stock draft without project mutation, actual main-viewport origin click and save, English controls and no JS exceptions. step-axis.browser.cjs verifies the private local Test inv.stp with actual visible STEP click and right-drag/redraw before/after selection. Orientation and catalog tests pass. No private model is bundled.

Updater accepts c42a299b... (DE/EN/installer) and b76ff367... (previous left setup). Result 634490ec46b167ed4b7ba55d06b1ee51c608782a96dd80c8c833e58cb1d34e84; 40 inline scripts parse. Local ZIP: Update-Downloads/CNC-PathForge-Setup-direkt-Update.zip. Existing installation unchanged. GitHub/installer synchronization follows user validation. This does not close general Z, target-face or SpacePilot tasks.

Final isolated updater checks from both supported base versions passed, including backups and matching result hashes. Final visual inspection confirms no setup miniatures.
