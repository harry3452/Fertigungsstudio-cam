# Holding tabs – private test update, 9 December 2026

[Deutsch](holding-tabs-2026-12-09.md)

Close the application, extract the complete ZIP and run Update-starten.cmd. The updater verifies the installed version and checksum and backs up the old UI. No reinstall; projects and libraries remain intact.

2D contour → Holding tabs: enable, set width, height and count. Automatic width follows cutter diameter; manual override is available. Use uniform distribution or manual perimeter percentages. Recalculate. Linked finishing and spring passes preserve tabs and original width with a smaller cutter.

Testprojekt/holding-tabs.fscam contains a synthetic model and calculated contour/finishing paths. Active tabs require project format v12; public version 0.3.9 cannot open these yet.

Private developer version with NC export; do not redistribute publicly. No machine approval. Other pocket/roughing operations do not inherit these tabs automatically. User acceptance pending. Linux script checked under Git Bash; native Linux acceptance of this update pending.

Validation: 48 numerical suites; real model contour, full bridge width across cutter kerf, smaller finishing tool, spring pass, independent NC replay, tampered path rejection, v12 cached-path roundtrip and DE/EN side help. Public export lock unchanged. General contour ramp/helix, true adaptive machining and full collision/machine proof remain open.

Custom positions: activate Pick position on model, hover a highlighted edge and click. Yellow tabs appear directly on the model. Add multiple positions, then Finish picking or Escape. Clear positions removes all custom positions. Perimeter percentages remain editable.

User confirmed basic operation of the previous tabs update. Graphical placement is new and awaits user acceptance. Browser tests passed actual mouse hover and click on a projected model edge, with a visible tab.
