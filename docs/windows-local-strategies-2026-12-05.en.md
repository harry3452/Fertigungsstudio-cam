# Local strategies for joint review

**Update 6 December 2026:** Included in the user-requested development-branch synchronization. Earlier “local only” statements describe the original snapshot. Current test/publication status: [Status](STATUS.en.md).

[Deutsch](windows-local-strategies-2026-12-05.md) · [English](windows-local-strategies-2026-12-05.en.md)

**2026-12-05 · local only · not published on GitHub.** Git base:c0ad85a. No commits,issues,pull requests or releases for this work. Installed application untouched.

## Calculated previews

| Area | New methods |
| --- | --- |
| Drilling (7) | Spot,deep-hole,chip-breaking,reaming,countersinking,boring,tapping |
| Additional milling (5) | Helical bores,thread milling,slots,chamfers,engraving |
| 3D (7) | Parallel,cross,radial,spiral,level roughing,waterlines,rest roughing |
| Turning (7) | Facing,longitudinal roughing,profile finishing,internal turning,grooving,parting,threading |

Existing facing/contour/pocket/drilling/roughing/finishing workflows remain. The26 additional methods have separate numerical routines and project parameters. [Machine-readable scope](../windows/strategy-lab/capabilities.json).

## Usage

Same workflow:ribbon → strategy → left panel with Tool,Geometry,Heights,Passes,Entry. Cutting/plunge feeds belong to Tool; Z references and stepdown to Heights. Pick contours,holes and horizontal Z faces directly on the large model; the editor stays open. Model references are checked before calculating.

**Add more tool templates** adds missing reamers,countersinks,center drills,boring and engraving tools (11 editable generic starting templates). Existing tools are preserved; repeated additions do not duplicate them. An internal library backup precedes adding them. Starting data still need tool/material checks.

3D supports flat,ball,corner-radius and appropriate face/tapered cutters. For tapered cutters,D is the largest cutting diameter; preview tip diameter and half-angle are separately editable. The area is the bounding rectangle of a selected contour or the entire model.

**Rest roughing** requires a preceding,currently calculated milling source and a smaller cutter. An upper stock bound is estimated conservatively from the actual source path. Changes to source,model,stock or tool invalidate the dependent path. Waterlines follow conservative free-cell boundaries at constant Z levels.

**Turning** has a separate XZ preview:X is diameter;Z runs from front0 to the negative length end. External/internal profiles are editable; an outer envelope can be sampled from the model along X/Y/Z. Cylindrical stock diameter/length belong to the turning operation. Replay,scrubbing,speed,zoom,right-drag pan and Fit are available. This view does not simulate lathe material removal.

Parameters,new operation kinds,3D paths and calculated XZ previews are saved in projects. Projects containing new strategies require this local application version; older versions do not understand the added operation kinds.

## Review limits

- All26 new methods are **experimental path previews**. Their NC output is explicitly blocked; existing Mach4 output for established workflows remains separate.
- Tapping/thread turning mark synchronization and spindle-reversal requirements but do not implement machine cycles. Thread milling displays a nominal helix; actual thread flanks and full-profile cutter design are not verified.
- Slot/chamfer/engraving paths use centerlines with a ramp and final pass. No general cutter-radius or insert-nose compensation.
- 3D uses an upper triangle heightfield,not complete B-Rep/undercut machining. Resolution,stepover and allowance affect results;complexity budgets are enforced.
- New tool shapes and turning are not connected to the existing material-removal simulation. Toolpath preview remains available. No3+2/5-axis post,no holder/fixture collision check and no machine approval.

## Automated evidence

27 JavaScript suites passed. New paths were independently replayed against slopes/raised features and tool envelopes,plus turning infeed/rapid rules. Browser covers all26 editors,separate tree/parameter records,real drilling/turning/3D/rest workers,source staleness,cancellation,DE/EN,zoom/Fit and project roundtrip. Actual face picking with the left panel open is checked. Existing Mach4 setup and tool catalog/save-above300 workflows still pass.72 inline scripts and module/DE-EN embeds checked.

Technical context:[Sandvik profile milling](https://www.sandvik.coromant.com/en-us/knowledge/milling/pages/profile-milling.aspx) and [thread turning](https://www.sandvik.coromant.com/en-us/knowledge/threading/thread-turning/thread-turning-application-tips). This preview does not replace tool/machine-specific process design.

Local test package:CNC-PathForge-Lokale-Strategien-Vorschau.zip in Update-Downloads. Not installed automatically. Joint user review follows.

## Strategy pictures

All37 milling,3D,turning and laser menu entries have individual operation pictograms. Workpiece,tool and toolpath distinguish the methods. Matching pictures appear in the operation tree and editor title; labels and menu actions are preserved. Display-only change,no new toolpath/NC capability. Laser entries that remain planned also have pictures. Coverage,menu actions,internal/external contours,editor assignment and English captions checked.
