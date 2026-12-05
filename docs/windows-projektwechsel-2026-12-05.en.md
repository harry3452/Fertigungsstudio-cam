# Project replacement and unsaved-change protection · 2026-12-05

**User feedback 2026-12-05:** The update was reported working. The earlier Save dialog automation limitation remains documented as test evidence; individual native Save dialog cases were not described separately.

[Deutsch](windows-projektwechsel-2026-12-05.md)

A new model replaces the previous project, operations, selection, orientation and path caches. Tool/material libraries remain available. Project files are validated before commit; invalid files and cancelled selection retain the current project.

New, Open project, model import and Exit now ask **Save, Discard or Cancel** when changed. The native window close button uses the same protection. Saving through the updated Windows host waits for the file dialog and successful write completion; cancellation/failure blocks replacement and exit. Existing files are replaced through a temporary file. Unapplied editor inputs survive cancellation; apply/save parameters before saving the project. A normal browser additionally uses beforeunload; the download fallback requires explicit confirmation that the file was saved.

Update sources: windows/updates/projektwechsel-2026-12-05; local pickup Update-Downloads/CNC-PathForge-Projektwechsel-Update.zip. Includes the input-selection fix. Updates HTML and Windows host, detecting both Desktop/Fertigungsstudio.Desktop.exe and root CNCPathForgeStudio.exe layouts. Existing DesktopProfile and libraries are retained. The updater verifies source/payload hashes, backs up overwritten files and rolls back replacements on failure. Not a full installer; no automatic changes to the user's installed app.

## Validation and pending checks

Passed: project-lifecycle.browser.cjs covering New/model/project replacement, Cancel, invalid import, failed/cancelled saves, successful write responses, unapplied inputs and DE/EN. File writes are controlled simulations in that test. project-lifecycle.native.cjs uses the compiled Windows host and real WM_CLOSE: Cancel preserves the project, Discard exits the window and owned services. 56 inline scripts parse.

Automating the native Windows Save dialog was not reliable in this environment. This is not a confirmed successful native save test. Please **manually test Save and Cancel in the Windows file dialog**, and replacement with your own files. User feedback now positive; see above. Main release and CAM calculations unchanged.

The extracted ZIP updater passed for both installation layouts; payload and original-backup hashes match. Native startup from the legacy Desktop subfolder passed with an isolated profile. Generated host/SDK binaries are local/in the ZIP; Git contains sources, Build-Desktop.ps1 and BUILD.txt for rebuilding.

Input-selection regression passed on the final source: real mouse selection/replacement in strategy, setup and project-name fields retains the dialogs and other inputs.
