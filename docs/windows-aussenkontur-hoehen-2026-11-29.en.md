# Grouped contour height controls

The original change placed start/target Z, removal depth, stepdown, clearance, pick height, saved plane and apply plane in Heights. Contour selection remains in Geometry. Existing DOM nodes/IDs/handlers are moved without duplicate storage. An observer waits for asynchronous base-tab creation and prevents duplicates, specifically for contour dialogs.

Browser checks covered all seven controls, retained handlers and saved/reopened depth 2, stepdown 0.5 and clearance 8. All 34 scripts passed syntax and the updater passed backup/repeat tests on a copy. The subsequent combined compact-tabs/field-help version was confirmed by the user. That later layout moves stepdown to Paths; consult its report. STEP face picking and the SpacePilot defect remained separate.

[Deutsch: dated original](windows-aussenkontur-hoehen-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `f2981f2ba3caeda95597d4d0a9ed6c54a5a882caaf1398f5d44c3a4a19ddaed5`
- `d8043db7e0e037a8d651f8b365742a3c1a87a9c9c90b52a677e0fbe809e4936e`
