# Linux test plan

[Deutsch](TESTING.md)

Automated: byte-identical HTML, native UI in German/English, CAM, STEP topology,
DXF solid with hole/laser, origin restrictions, save/discard close protection, service
shutdown and immutable payload. Update checks: channel selection, wrong hashes,
archive traversal/links, preservation of profile and old version.
Headless CI disables Chromium sandboxing only for the isolated test process;
the shipped application does not set that option.

Check manually on real Linux:

- File-manager/application-menu start; report OS, GPU and Wayland/X11.
- Compare German/English labels, design and machine images with Windows.
- STEP/STL/DXF, origin/Z orientation and setup; libraries after restarting.
- Paths/simulation, cutter/holder, zoom/orbit and multiple strategies.
- Save/reopen project and paths; cancel/save/discard when closing.
- Compare Mach4 output for the same project with Windows; no unverified machining.
- Bug/idea buttons, NC downloads and update notification.
- Use a later version for an actual update and confirm profile retention.

Report reproducible issues using existing GitHub forms, with version and steps.
