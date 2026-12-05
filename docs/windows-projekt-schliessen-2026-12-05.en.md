# Close the current project

[Deutsch](windows-projekt-schliessen-2026-12-05.md) · [English](windows-projekt-schliessen-2026-12-05.en.md)

**File → Close project** closes the current project while keeping the application open. The existing **Save / Discard / Cancel** guard protects unsaved settings and calculated paths. Cancelled/failed saving preserves the project. Unapplied-field protection stays active. After confirmation, the imported model, STEP data, operations, path caches, active simulation and project dialogs/help are cleared; the clean empty workspace remains ready for another project. Shared tool/material libraries are retained.

Project close and New project share the verified reset path. The existing application-exit command is unchanged. [Update sources](../windows/updates/projekt-schliessen-2026-12-05/); includes previous [project/toolpath persistence](windows-projekt-bahnen-2026-12-05.en.md). Close app, extract ZIP, run Update-starten.cmd. Original verification and backup; no automatic installation or native-component change.

Automated project-close.browser.cjs passed with a generated STL and a valid seeded preview path: cancel preserves model/operations/cache; cancelled/failed save prevents close; successful save writes model and path before clearing; shared libraries retained; active setup simulation clears; application stays open and clean. Explicit discard and English menu/status also passed; clean close has no unnecessary prompt. Existing project-replacement, write-error and unapplied-field checks passed. User validation pending. Main/full installer unchanged.
