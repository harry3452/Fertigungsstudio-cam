# Tool cutting data in strategies

Developer checks passed; the user provisionally confirmed initial operation on 29 November 2026. Further combinations and edge cases remain open.

Embedded tool-strategy-data.js transfers material profiles into facing, contour, pocket and drilling. Geometry comes from the selected tool. Vc/fz/flute count produce n = 1000 Vc / (pi D), F = n fz z; drills use the editor's same fz convention. ap/ae populate available strategy fields. Missing profiles are reported; plunge feed is not invented.

Tool exposes editable Vc/fz/spindle/coolant and Apply tool values. Vc/fz edits recalculate spindle/cutting feed; manual feed/step edits remain native strategy values. operation.toolSettings is saved only after successful operation save, without altering the library or driving a machine. Existing parameters survive reopen. Tool change/explicit reapply reload profiles; material changes use saved ID. Unsaved values survive internal form rebuild; File > Save persists the project.

Tests cover formulas/profiles/invalid data and all four dialogs, transfer, manual edits, save/reopen/reapply, tool/material change, missing profiles and unchanged library. All 33 scripts and updater copy tests passed with no uncaught errors. Tests: windows/tests/tool-strategy-data.test.cjs and .browser.cjs (isolated port 9341). Initial user feedback is not exhaustive validation.

[Deutsch: dated original](windows-werkzeugdaten-strategien-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `bf860b8626fe8393db9b2784a83d23673d14964792867325bd2a6f123913a357`
- `5092889c1600f79f3c63e03c5cf270bf4bbab1cd99013d8bd18e8ad04738c3c1`
