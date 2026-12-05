# Select field values without losing the settings dialog

[Deutsch](windows-eingabemarkierung-2026-12-05.md)

User report: dragging over existing values to select them closes the settings window, requiring it to be reopened. Reproduced before correction with real mouse input: dragging from a numeric field into dialog padding produces a click targeting studioDialog; its unconditional click handler closed the window.

Correction tracks pointer origin and movement. A text-selection drag cannot trigger an unrelated close/navigation click. Modeless sidebars do not close when their own blank padding is clicked. Modal backdrop dismissal requires deliberate press and release outside the dialog; interior padding is not backdrop. X/Close and Escape remain available. Applies to settings sharing the Studio dialog; no CAM calculation or saved-library changes.

input-selection.browser.cjs checks real mouse selection/replacement in a surface-roughing numeric field and setup stock dimension, preserving other unsaved values/current operation; dragging modal project-name selection outside its dialog, deliberate backdrop dismissal, Escape and X. Reproducible pre-fix failure, corrected checks passed with no uncaught browser errors. Field help stays enabled. User validation of the correction pending.

Update: Update-Downloads/CNC-PathForge-Eingabefelder-Update.zip. Save project, close app, extract ZIP and run Update-starten.cmd. Small interface update, not full installer; no automatic installation or main/release change.
