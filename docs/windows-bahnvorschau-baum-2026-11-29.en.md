# Toolpath preview and operation tree

The user confirmed the basic workflow; the separately discovered visibility bug was subsequently fixed and confirmed. Row selection loads the calculated path paused; a pencil opens editing. Up/down arrows are removed in favour of drag-and-drop; simulate/duplicate/delete/visibility remain. Missing/stale paths neither open editing nor retain unrelated previous paths. New operations still open editors.

Cache checks ignore presentation-only ID/name/visibility, retaining strategy, stock, origin, tools and model placement. Real parameter changes still require recalculation. Preview now reuses the complete depth-buffered solid when stock bounds match, compensates for large clearance heights and supports software depth buffering. Incompatible imported coordinates retain the mapped fallback. Thinner path lines do not change CAM geometry.

windows/tests/pathpreview-tree.browser.cjs covers selection/edit separation, cached paths, paused playback, naming/visibility, drag/drop and stale rejection. A 26,240-triangle fixture renders completely with camera changes/large clearance. Four tool-strategy dialog tests, 33 syntax checks, screenshot and updater copy tests passed without uncaught errors. The complex user STEP model was not independently reimported during this developer test.

[Deutsch: dated original](windows-bahnvorschau-baum-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `5092889c1600f79f3c63e03c5cf270bf4bbab1cd99013d8bd18e8ad04738c3c1`
- `dae19752efa35925c0658050a43b2db6694797a47e779154b5ed2e1ea83382d9`
