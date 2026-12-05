CNC PathForge Studio - project replacement and unsaved-change protection

Save the project, close the app, extract ZIP completely and run Update-starten.cmd. Includes the input-selection fix.

A new model replaces the previous project and its operations. Save / Discard / Cancel protects New, Open, model import and Exit, including the native window close button. Failed imports and cancellation retain the current project. Apply pending editor inputs before saving the project.

Also updates the Windows host, detecting both existing layouts. Payloads and existing versions are checked; original HTML/host files are backed up. Libraries and DesktopProfile are preserved. No automatic installation, not a full installer.

Automated checks: project replacement, save cancellation/failure, DE/EN and native window close Cancel/Discard. Automation could not reliably operate the native Save dialog here. Please manually test Save and Cancel in that dialog. User validation PENDING.
