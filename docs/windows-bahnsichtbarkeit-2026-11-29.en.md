# Toolpath visibility correction

Confirmed by the user on 29 November 2026. The preceding preview/tree update worked generally, but the rightmost visibility control failed. activeVisible ignored operation flags in single/setup playback; top view did not filter them.

The preview now records displayed operation IDs and respects their flags. Setup moves filter by sim_operation. Top view filters both motion types and operations, recounts visible segments and hides the start marker with hidden paths. Eye, All/No paths and motion filters redraw without changing model/path geometry.

windows/tests/pathvisibility.browser.cjs checks actual absence of green drawing, re-show without recalculation, 2D, independent setup operations and global visibility. All 33 scripts passed syntax; updater backup/repeat passed on a copy; no uncaught JS errors. The user's confirmation was not a separate exhaustive checklist of every setup/top-view case.

[Deutsch: dated original](windows-bahnsichtbarkeit-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `dae19752efa35925c0658050a43b2db6694797a47e779154b5ed2e1ea83382d9`
- `6fdf88c6dc55ca660ad57f6b0682d6f3a81f9a9121f610f7ab5f6088e6874545`
