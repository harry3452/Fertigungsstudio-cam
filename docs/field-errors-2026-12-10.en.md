# Validation errors lead to their input field – 10 December 2026

[Deutsch](field-errors-2026-12-10.md)

Mapped input errors automatically open the relevant tab, scroll to the field, focus it and mark it red. Text values are selected for correction. The side error notice stays visible. Editing a field or closing the dialog removes old markers while preserving existing ARIA associations.

Stepdown → Heights/Passes as appropriate for the editor; missing plunge feed → Tool. Tool errors focus the visible tool-library button instead of its hidden select. An out-of-bounds setup origin highlights the actual invalid coordinate. Cross-field errors such as floor allowance against machining depth highlight the related fields. Explicit field IDs are attached for generic missing parameters and setup numbers.

Only mapped available fields are targeted. Technical or geometry errors without a corresponding field remain visible as a notice; no guessed substitute field is focused. The mapping is extensible.

Validation: actual browser validation for stepdown, plunge feed, out-of-bounds origin X and blank RPM; visible tool-library button, DE/EN, correct tabs, focus, highlighting/cleanup and no incorrect fallback when the field is unavailable. Existing shared editor/setup flows including actual calculations, cancellation and offline application passed. All 53 numerical suites and exact module embedding/syntax checks passed. User acceptance pending.

Private ZIP: close app, extract, run Update-starten.cmd. No automatic installation or GitHub upload. Includes all accumulated previous local changes. Personal NC export retained; not for public distribution. Shared Linux UI; new native Linux acceptance pending.
