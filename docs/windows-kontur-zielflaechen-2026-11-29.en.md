# Target faces and saved planes

Open/deferred issue #22, intermediate commit c5aba26: a simple developer STEP fixture passes, but the user reports unreliable behavior on their part. Do not call this fixed.

The old STEP height button selected contour edges. Choose target face now calls beginFace for STEP too, while Target height from edge remains separate. Visible horizontal B-Rep faces use CAD face/triangle ownership; exact face Z determines depth relative to the starting contour. Valid faces enter shared geometry; edge picking does not invent a plane.

Success/cancel returns to Heights. targetFaceId and project-bound geometry support reuse/persistence. Manual depth edits clear incompatible association without deleting the plane. CAD IDs deduplicate repeated picks. Existing stock/geometry validity rules apply. Targets must be horizontal, below start and inside stock; vertical/sloped faces do not define one target Z.

contour-target-face.browser.cjs converts washer.step with Open CASCADE and clicks a real lower horizontal face. It checks depth/plane/tab/reference, reuse, full STEP project pack/unpack, manual detachment, invalid target, edge alternative and Escape. All 35 scripts and updater copy/backup/repeat passed with no uncaught errors. These developer results do not reproduce the user's failure; real-part regression evidence is still needed. SpacePilot is also deferred.

[Deutsch: dated original](windows-kontur-zielflaechen-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `e0c2f0c5ac67f3b149d3c586d9e58363bb04b84bb6af02b06bb90e4103721b1b`
- `18d15de950f5240830373b1814177abf48219f5d0ebf609356c1d789486e5a5f`
