# Contour Z and in-place model selection

[Deutsch](windows-kontur-z-direkt-2026-12-02.md)

Model contours may lie below stock top. The actual picked contour level is start Z; target Z is start Z minus depth. Retracts remain above full stock top. Select edges/faces on the main model with left settings open; no separate fullscreen picking. Pocket/drilling pickers also retain the normal view; their existing geometry validations remain. Includes all earlier changes from today, including facing. Close app, extract ZIP completely and run Update-starten.cmd. Real CAM toolpath and STEP face picking tested; user validation pending. Not a complete installer.

Root cause: an old prepare() guard still required the model top to equal stock top, although the contour workflow already carried the selected start Z and remapped cutting depths. Replaced that guard with explicit stock-local start/target bounds. Preserve the real full-stock dimensions in backend requests and keep high retracts unchanged. Saved model selections now retain Z. Also corrected a calculation-status variable scope and the Escape handler.

Tests: contour-z.test.cjs validates lower contour and invalid Z bounds. contour-z-live.cjs + contour-z-inplace.browser.cjs uses actual pinned preview_server.exe via an isolated loopback bridge and real screen-picked synthetic model edge: stock top14, start9, depth2 => feed minimum7; clearance/start/rapid maximum19 and G54 feed minimum-7. Form remains visible during contour and target-face picking; Escape retains depth. contour-target-face.browser.cjs verifies real STEP face click, saved face reuse/project serialization, invalid target rejection and cancel. Facing-depth and catalog tests pass. No installed-app files changed. No claim that every pre-existing pocket/drilling geometric limitation is fixed.

HTML SHA256 cd3efb3a1c87e98d6d7b33c68b4942638d028b5e49839ef17a5e68d14f182707.
