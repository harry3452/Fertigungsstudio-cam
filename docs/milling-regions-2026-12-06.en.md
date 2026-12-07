# 3D milling: regions, allowances and pass direction

Historical development snapshot; now included in [published Windows/Linux 0.3.8](release-0.3.8-2026-12-07.en.md). See the current release report for native checks and remaining human tests.

[Deutsch](milling-regions-2026-12-06.md)

Later development adds [checked entries, quality spacing and v10](milling-entry-quality-2026-12-06.en.md); use the cumulative test update.

Development snapshot of 6 December 2026 on feat/milling-regions-20261206. First extension of seven existing 3D methods: parallel, cross, radial, spiral, level roughing, waterline and rest material. No new public full installer; Windows/Linux 0.3.7 remain published.

## Changes

- The selected polygon really bounds machining, including concave shapes, rather than only defining its rectangle. Selectable CAD curves still use the existing approximated polylines.
- Up to 32 areas selected directly on the model, individually removable and excluded at every height. Raised geometry is independently protected from the complete model.
- Boundary reference: whole cutter or tool center. Whole cutter keeps radius plus XY allowance away from polygon edges; tool center permits cutter overhang. Disconnected areas connect at clearance height.
- Separate XY and Z allowance. XY expands the protected upper model envelope laterally; this is not constant surface-normal stock on a freeform surface.
- Parallel/cross/rough/rest: arbitrary XY pass angle and one-way/zigzag motion. This does not certify climb cutting across an arbitrary freeform surface.
- Same left editor/main-model picking, contextual side help and DE/EN. Unused height/pass controls are hidden.

Also fixed an existing freeze: the tool picker repeatedly assigned the same disabled state to an observed button. Locking worker inputs created a microtask loop. State is now written only when changed; old/new strategies calculate and cancel again.

## Projects and delivery

New 3D projects use v9 so older programs reject them instead of silently ignoring region/exclusion semantics. Ordinary projects remain v6/v7/v8; older versions are still readable by the new app. Recalculate derived paths after the engine change. Windows AND Linux need the same new version for new 3D projects.

Local test update: Update-Downloads/CNC-PathForge-Fraesstrategien-3D-Testupdate.zip. Windows: close, fully extract, run Update-starten.cmd. Linux: close, sh Update-Linux.sh; pass a portable application directory as an argument when needed. Both verify base/result hashes, back up the old HTML and replace only the common UI. Personal files/libraries are not copied. The user's running installation was not modified.

## Verification and limits

36 numerical JS suites passed, including independent dense replay of cutter envelopes and polygon regions for all seven methods with concave boundaries, an island and XY/Z allowances; angles/one-way order, adjacent raised geometry and v9 roundtrip. Four isolated real-browser workflows: all 26 existing strategy dialogs/workers, the new 3D region flow, library selection and tool selection through Mach4 output. Old NC test tools received the stickout dimension required since 0.3.7; production guards are unchanged. Region edits invalidate cached paths.

Test patch checked on artificial installations: Windows install/backup/idempotence/user-file retention plus wrong-base and tampered-package rejection. Equivalent POSIX file tests passed under Git Bash; no native Linux test of the new payload yet. Published Linux-0.3.7 verification does not approve these changes.

Human acceptance pending. NC remains blocked for these seven 3D previews. Conservative grid/upper-envelope computation, no undercuts, general holder/fixture collision check or new machining approval. 3D ramp/helix entry, exact freeform/rest-stock models and production approval remain further work. Other 2.5D/drilling/turning previews were regression-tested, not declared complete.
