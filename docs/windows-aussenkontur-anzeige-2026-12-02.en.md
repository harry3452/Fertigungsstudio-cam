# Outside contour: complete display and error cards

**Positive user feedback on 2 December 2026:** looks good. Confirms the visible improvement, not a blanket machine/geometry approval. Automated evidence is listed separately.

[Deutsch](windows-aussenkontur-anzeige-2026-12-02.md)

Operation failures appear in a compact card beside the left sidebar; Escape or X dismisses it. Repeating a failed action shows the error again. Toolpath display now draws every move rather than only the first 5000, including final layers/endpoint. Projection is cached and drawing batched. Contour/pocket plunge feed and drilling feed are grouped under Tool. Removed empty contour Approach tab; actual pocket ramp/helix parameters retained. Includes all earlier changes from today. Close app, extract ZIP completely and run Update-starten.cmd. Automated checks passed; user validation pending. Not a complete installer.

Root cause: the existing 3D path renderer explicitly limited drawing to the first 5000 moves. CAM data itself was not truncated by that display limit. The new renderer retains all moves within the existing 100000-move validator limit, caches camera projection and batches same-style segments using Path2D. Existing path visibility/category switches remain respected. Cached data is released when leaving toolpath mode. This fixes a definite rendering truncation; the user positively reviewed the visible improvement; further practical validation remains possible.

Error cards use the actual facing/contour/pocket/drilling failure messages; ordinary caution texts do not replace the error. Original diagnostics remain in the DOM but duplicate inline errors are hidden. Errors remain visible independently of the field-help preference. Island/roughing expansion was explicitly deferred and is not included.

Tests: path-rendering.test.cjs covers 12000 complete segments, final index, cache reuse, category visibility and unchanged geometry. strategy-feedback.browser.cjs covers side error card, repeated failure, Escape, English/error priority, plunge/feed in Tool for contour/pocket/drilling, retained real pocket entry parameters; 12007 visible moves to last endpoint in <=5 batches without JS errors. Isolated real Rust contour regression confirms stock14/start9/depth2 => feed7/retract19/G54-7. Existing Z bounds and DE/EN catalog tests pass. No broad performance benchmark or new machine verification claimed.

HTML SHA256 e3b59ccd8378f3b78cd4b3cacf7bf4bf61f363c074552b5792dfdfa3d4ade1b7.
