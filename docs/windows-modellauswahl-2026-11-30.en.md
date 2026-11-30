# Expanded model picking and clearer edges - 30 November 2026

[Deutsch](windows-modellauswahl-2026-11-30.md)

The user reported hard-to-see edges and a small incomplete stock preview after the initial Z update. That update is not unconditionally confirmed. Follow-up developer tests pass; user validation remains pending.

Z-edge, contour and face picks share a large model workspace with settings/sidebar/tree hidden. Selection/cancellation restores layout and dialog; existing strategy callbacks reopen their relevant tabs. A still-open modal dialog releases the model for picking and returns with its original input nodes, without duplicate parameter storage. Z candidates are cyan with dark outlines and turn yellow on hover. Contours have stronger outlines. Unrelated horizontal loops are not shown as Z candidates.

Static setup preview previously omitted triangles and showed holes; it now draws every triangle. Dense models may take longer to build this static preview. Main interactive rendering retains its solid renderer; CAM calculation is unchanged. Source windows/modules/picking-view.js is embedded, with central picker/preview changes.

windows/tests/picking-view.browser.cjs checks real screen selection of a tilted edge, hidden setup, Escape, orientation/reversal, original bytes, project-file import and generic contour/face picking from an open modal with input preservation on cancellation. No uncaught JS errors; 37 executable scripts passed syntax. Actual user part and exhaustive strategy combinations remain unconfirmed.

Package windows/updates/modellauswahl-2026-11-30 accepts the first Z update or confirmed speed-scale version and includes Z orientation. Result SHA256 c8524eaaf4a8b0610d3de826d7728461b1d2598096aadb865828c9feeaf2bbab. Installed application is not changed automatically.


User test failed: setup remains open. [Follow-up fix](windows-modellauswahl-fix-2026-11-30.en.md).
