# Machine limits

[Deutsch](windows-machine-limits-2026-12-06.md)

Optional maximum spindle speed, cutting feed and plunge feed in Settings > Manage machines. Blank fields impose no limit. Existing project snapshots are preserved: reselect the edited machine in Setup and save to apply its latest limits. Both configured feed values are checked, including output rounding. Excesses block NC generation; no automatic reduction. Changing the machine invalidates an existing NC preview.

Projects with limits use v8; earlier applications must not open these projects. No limits: v7; no machine: v6. Toolpath caches retained. This is not a travel, acceleration or collision check. Unsupported machine architectures still have no Mach4 NC output.

Validation: 31 numerical JS suites; real CAM/simulation/Mach4 browser workflow, limit block, stale export, v8 save/path decode, English editor and decimal comma. Isolated update and backup verified. Positive user feedback on 2026-12-06; public installer remains 0.3.6.
