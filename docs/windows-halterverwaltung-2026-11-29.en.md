# Holder management and STEP import

Tools and Holders views use libraries on the left and contents on the right. Holders support create/edit/delete and shared assignment. Existing names/file references migrate, but references alone are not geometry.

STEP/STP up to 8 MB imports through /api/step-convert and installed Open CASCADE. Save stores original bytes and triangulated preview in IndexedDB; metadata uses localStorage. Its rotatable preview leaves the workpiece unchanged. Editable dimensions derive from the axis-aligned bounds. Holder geometry is not a collision model.

STEP export returns original bytes. JSON library export includes metadata, not STEP bytes; transfer originals separately. Remove current-project tool assignments before deleting a holder, and empty/move a library before deleting it. Unopened project files are not rewritten by renaming/deletion.

All 31 scripts passed syntax. Tests covered migration, editing, shared assignment/delete protection, real STEP conversion, dimensions, stored bytes/preview, unchanged workpiece and reload persistence. Updater backup/repeat passed on a copy; no uncaught errors. The user confirmed holder/STEP functionality on 29 November (6c4096f), without exhaustive per-case evidence or collision/NC approval. No new complete installer was built.

[Deutsch: dated original](windows-halterverwaltung-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `6f7ef15bf4c5016235d0f434d4c267092735723d485c6c0ed712b50098613163`
