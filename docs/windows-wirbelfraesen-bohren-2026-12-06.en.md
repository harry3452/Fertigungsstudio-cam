# Trochoidal milling and dedicated drilling tile

**Update 6 December 2026:** Included in the user-requested development-branch synchronization. Earlier “local only” statements describe the original snapshot. Current test/publication status: [Status](STATUS.en.md).

[Deutsch](windows-wirbelfraesen-bohren-2026-12-06.md) · [English](windows-wirbelfraesen-bohren-2026-12-06.en.md)

Prepared locally only, not published to GitHub. User testing remains pending.

- Dedicated **Drilling** tile: drilling, spot drilling, deep drilling, chip breaking, reaming, countersinking, boring, tapping, helical bore milling and thread milling. Experimental methods remain toolpath previews without NC output.
- **Trochoidal milling** without the “prepared” suffix: actual circular paths, orbit radius, rotation and chord tolerance under Passes. Tool values, heights, allowances, automatic boss recognition and outside entry are preserved. German/English controls and help.
- Removed the fixed 40-layer cap. The actual segment budget is checked before expanding all depth layers. Over-budget messages provide layers, moves and a suitable minimum depth increment. Paths are neither truncated nor silently coarsened.
- Changed orbit parameters block stale NC export. Changing operation selection during calculation cancels cleanly.

## Validation and limitations

28 numerical JS suites passed, including independent engagement/island checking, both orbit directions, chord tolerance, 50 layers and retrying the proposed minimum increment. Browser: actual model face selection, two recognised bosses, worker calculation, cancellation, parameter persistence, English controls and help. All 37 strategy pictures and the dedicated drilling tile checked.

Trochoidal clearing is limited to open rectangular stock with all four sides free. Narrow areas may retain material; use the existing separate finishing strategy. No general closed-pocket support, holder/fixture checking or machine approval. The existing Mach4 post still limits NC output to 100000 moves, while the preview supports at most 490000. Orbit direction is independent of spindle direction.

Cumulative test package: CNC-PathForge-Wirbelfraesen-Bohren-Testupdate.zip. Includes the preceding 26 local strategies and pictures. Extract and run Update-starten.cmd after closing the application. The original file is backed up; unknown source versions are rejected. Not a complete installer or a library-data backup.
