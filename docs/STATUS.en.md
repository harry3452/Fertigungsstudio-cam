# Current status

## 18.12.2026 · [0.3.13](release-0.3.13-2026-12-18.en.md)

NC export is available to everyone for supported milling and turning operations. Check every program before use. Tests at your own risk.

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.13-preview.20261218) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.13-linux-preview.20261218)

## 14.12.2026 · 0.3.12

**0.3.12 fixes a mirrored 3D view.** Check saved projects against a known work offset and recalculate paths.

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.12-preview.20261214) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.12-linux-preview.20261214) · [Details](release-0.3.12-2026-12-14.en.md)

Both packages share the same public UI with NC export locked. All 78 shared test suites passed. Windows tests covered installation, upgrade from 0.3.11 and uninstall. Linux passed native package tests. Both 0.3.11 updaters selected the correct package and checksum. Offline verification only. No machine tests.

## 13.12.2026 · Public preview 0.3.11

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.11-preview.20261213) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.11-linux-preview.20261213) · [Details](release-0.3.11-2026-12-13.en.md) · [Deutsch](STATUS.md)

Both packages use the same interface. All 76 shared test suites passed. Automated Windows tests covered a clean install, an upgrade from 0.3.10 and uninstall with a retained test project. The Linux build passed native desktop tests. Both 0.3.10 updaters selected the correct package and checksum. The user confirmed the Windows development build in their own workflow. Public packages block NC export. No machine use.

Earlier entries describe the status at the time of each change.

## 13.12.2026 · Windows user feedback

The user confirmed that the current Windows development build works in their workflow. This covers the features used together. Native Linux testing and machine approval remain separate.

## 13.12.2026 · Cylinder paths · [Deutsch](STATUS.md)

Use cylindrical Z stock for open and trochoidal roughing, facing, finishing, stock perimeter and 3D surface paths. Tool overtravel and approach moves may extend beyond stock. Model contours and hole positions remain explicit. Recalculate saved paths. Preview only. The user confirmed the round-stock milling example in the installed build.

## 13.12.2026 · DXF import · [Deutsch](STATUS.md)

DXF preview inputs no longer trigger a save prompt for an unchanged project. Unsaved project edits still trigger a warning. Cancelling preserves the preview. Confirmed in the overall Windows test.

## 13.12.2026 · Setup view · [Deutsch](STATUS.md)

Choose the setup view per project. Milling shows Z+ up and turning shows the positive spindle axis to the right. Automatic preserves existing behavior. Camera only. Confirmed in the overall Windows test.

## 13.12.2026 · Tool shapes · [Deutsch](STATUS.md)

3D and stock views show cutter profiles and shafts even without stickout data, using full tool length for display. Illustrative thread grooves. Validation and paths unchanged. User confirmed the display in the installed version.

## 13.12.2026 · Tool preview · [Deutsch](STATUS.md)

Hover and strategy tool previews. Metallic finish and illustrative flutes in simulation. Toolpaths unchanged. User confirmed the display in the installed version.

## 13.12.2026 · Ball mill · [Deutsch](STATUS.md)

Ball mill · Hemispherical tip with uniform angular sampling and radial normals in 3D and stock preview. Retain saved cutter shape even if shaft data is missing. No change to path calculation. User confirmed the display in the installed version.

## 13.12.2026 · Fillet contact · [Deutsch](STATUS.md)

Exterior fillet · Switch between surface contact and tool tip beside Cut. Green contact lines show the nominal surface without normal clearance. Tool, coordinates, approach and stock removal follow the calculated tip path. Tested with R 0.5 and a 4 mm ball mill. Confirmed in the overall Windows test.

## 13.12.2026 · Fillet preview · [Deutsch](STATUS.md)

3D waterline · Fillet preview follows the model viewport position and dimensions. Upper rim, lower rim and face picks and viewport scaling at 100, 125 and 150 percent checked in browser. Path calculation unchanged. Confirmed in the overall Windows test.

## 13.12.2026 · Fillet selection · [Deutsch](STATUS.md)

3D Waterline · Trace outside fillet. Pick the upper rim, lower rim or curved face on Geometry. Reselect saved rims. STEP detection for pre-roughed constant-radius exterior quarter rounds made of circular arcs. Thin lines show nominal contact. Ball mill paths include 0.006 mm clearance normal to the approximate profile. Tested on 40 mounting plate faces between Z 6 and 5.5 with R 0.5 mm. Preview only, no fixture or holder check. Confirmed in the overall Windows test.

## 13.12.2026 · Fillet passes · [Deutsch](STATUS.md)

3D waterline · Select Trace outside fillet in Geometry and pick the closed upper exterior rim at the flat face. For pre-roughed constant-radius 90° outside fillets and ball mills. Check the radius under Heights and set both allowances to zero. Mounting plate R 0.5 mm, 0.08 mm arc spacing, eleven loops. Includes 0.009 mm normal offset to the approximate profile. Preview only, no holder or fixture check. Confirmed in the overall Windows test.

## 13.12.2026 · Open stock rim · [Deutsch](STATUS.md)

Open stock roughing · Automatically detected islands may touch stock edges. Closed pockets retain wall checks. Mounting plate checked numerically from Z 3 to Z 0 in 1 mm steps with a 6 mm cutter. Recalculate existing paths. Simulation only, no fixture check. Confirmed in the overall Windows test.

## 13.12.2026 · Arc selection · [Deutsch](STATUS.md)

Individual edges · Pick the plane on the model or select Z in the list. Select a circular arc, leave straight bridging unchecked and choose Close along arc. Inspect the orange preview before applying. Co-circular arcs with matching direction can be joined. Short segments approximate circular geometry. Check stock size and placement. Confirmed in the overall Windows test, simulation only.

## 13.12.2026 · Flange contour · [Deutsch](STATUS.md)

Surface roughing · Dense star-shaped flange contours use a 240-point enclosing profile from the model projection. Recalculate saved paths. Numerical tests on the mounting plate from Z 6 to Z 3 at 1 mm steps with 3, 4, 6 and 8 mm tools. Narrow areas may retain stock. No fixture check. Simulation only, confirmed in the overall Windows test.

## 13.12.2026 · Setup view · [Deutsch](STATUS.md)

Applying setup aligns the camera once. Milling shows the configured side up. Turning shows positive spindle travel to the right. Without a machine profile the operation determines the view. With neither, cylindrical stock implies turning. DXF and laser start in top view. Cancel does not trigger alignment. Browser checks passed for four rotations, reversed Z and three spindle axes. Confirmed in the overall Windows test.

## 13.12.2026 · Roughing heights · [Deutsch](STATUS.md)

Surface roughing · Heights. Enter start and end Z from the bottom of the stock or pick model faces and edges. Stock top resets the start. The first stepdown is measured from the start. The last pass is at end Z plus floor allowance. A lower start assumes prior clearing. Clearance remains relative to stock top. Applies to automatic, long-edge parallel and trochoidal roughing. Browser check from Z 10 to Z 5 with 3 mm stepdown and 0.2 mm floor allowance. Confirmed in the overall Windows test.

## 13.12.2026 · Chamfer edges · [Deutsch](STATUS.md)

STEP edge selection. Horizontal rims of chamfers and side faces can also be selected individually on their Z level. The contour picker reconstructs unambiguous closed loops of up to 512 points when the material side can be identified. Hover a contour, cycle multiple hits with Tab or Shift+Tab, check Z and click. For individual edges select the matching Z level. Browser test with 0.1 mm chamfer passed. Confirmed in the overall Windows test.

## 13.12.2026 · Full stock face · [Deutsch](STATUS.md)

Surface roughing · Automatic by target height. The full stock face including corners is machined to target height with allowances. Passes around a round boss progress inward from outside. Recalculate saved paths. Numerical check on the mounting plate with a 6 mm tool, 40 × 40 × 9 mm stock and Z 6 mm target. All 122,636 grid points at radii of 11.02 mm and above reached, both entries outside. No holder or fixture check. Confirmed in the overall Windows test, simulation only.

## 13.12.2026 · Target face roughing · [Deutsch](STATUS.md)

Surface roughing · Automatic by target height. Select a target face and recalculate. Projection protects features above the plane. With one recognized round boss and a surrounding face, the inward spiral follows the outer envelope to the boss. It can extend beyond the selected face and across holes. Stock corners outside the face may remain. Otherwise parallel passes use verified links. Engagement is not actively regulated. Planning stops if no outside route is available. STEP test with a 6 mm cutter on 40 × 40 × 9 mm stock, target Z 6 mm, two layers, two outside entries. Confirmed in the overall Windows test. No machine approval.

## 13.12.2026 · DXF flange · [Deutsch](STATUS.md)

Import drawing experimentally recognizes circular flange plates from three DXF views in mm. It requires two side-by-side end views with a bolt circle and periodic notches, plus a side view below the top view. Detection uses circles, arcs and straight segments on a common geometry layer. Dimension text is not read. Check the scale, through holes, symmetry-inferred blends, 45° chamfer and steps before applying or saving STEP. Select ambiguous scales manually. The preview starts on the underside. Classic extrusion remains available. 21 Python tests and a STEP comparison on the Ø 38 × 9 mm sample passed. Browser tested with replayed CAD responses. Confirmed in the overall Windows test.

## 13.12.2026 · Turning camera · [Deutsch](STATUS.md)

Turning previews reserve room for the insert and holder. Isometric restores this framing in 3D and stock removal. The chosen view persists between operations on the same axis.

## 13.12.2026 · Chuck views · [Deutsch](STATUS.md)

For turning, Front and Back show the free end and the chuck end. Both views follow the spindle axis during editing and simulation.

## 13.12.2026 · Expandable sections · [Deutsch](STATUS.md)

Expandable sections have a border and a chevron on the right. Click anywhere on the row to toggle it. Default states are unchanged.

## 13.12.2026 · Turning view · [Deutsch](STATUS.md)

Turning simulation: The default isometric view of the stepped shaft shows the insert and toolpath on the lower front side. 3D and stock removal share the orientation. Navigation and path coordinates are unchanged.

## 13.12.2026 · Planning and simulation · [Deutsch](STATUS.md)

Pockets and 3D milling skip redundant geometry calculations. Identical paths in nine comparison cases. If lateral engagement cannot be verified, the path remains blocked and the message includes the XY position. WebGL adds wall reflections and distinguishes turned surfaces from stock by radius and face position. [Measurements](strategy-benchmark.en.md)

## 12.12.2026 · Shared view · [Deutsch](STATUS.md)

The user confirmed the view changes on Windows build `731c4fe`. Separate browser tests checked the screen positions of reference points. Native Linux testing is pending.

Editing, 3D workpiece and material removal share rotation, zoom and pan. The 2D path view uses its own projection. Returning from it preserves the 3D pose. Isometric and Fit remain available manually.

## 12.12.2026 · Turning edge selection · [Deutsch](STATUS.md)

The user confirmed the fix in Windows build `0f265a1`. The selection ring was displaced in `881985a`. Separate browser tests verified the 3 mm and 5 mm grooves on part 15. Native Linux testing is pending.

Grooving and parting · The overlay now matches the viewport. Hidden edges are skipped. When STEP rings are available, missing an edge no longer assigns an arbitrary axial position.

## 12.12.2026 · Turning positions · [Deutsch](STATUS.md)

Grooving and parting · Select start and end on the model under Geometry. Their axial distance sets the width. A single pick retains the specified width. For grooving, select the floor diameter to set radial depth. Esc cancels picking.

## 12.12.2026 · Simulation edges · [Deutsch](STATUS.md)

Edges shows turned stock boundaries and exposed model edges. In laser simulation, visible DXF layers remain available as references in material view. The toggle affects display only. At completion the material display uses smoother contours without artificial brushing. Computed stock is unchanged.

The user confirmed that the turning workflow tested so far works on the installed Windows build (52577e6). The installed UI matches the cumulative Drehprofil-Aufmass update. Individual cases and native Linux have not all been verified. This is a local preview without machine approval.

## 12.12.2026 · Axial stock · [Deutsch](STATUS.md)

Shorter envelope profiles keep their position within longer stock. The preview shows front and rear allowances. Import the model profile again and recalculate. Tested with a 60 mm profile in 61 mm stock.

## 12.12.2026 · Orbit direction · [Deutsch](STATUS.md)

Free orbit follows horizontal mouse movement. Both directions tested in a browser before setup and in the turning editor.

## 12.12.2026 · Turning stock · [Deutsch](STATUS.md)

Turning setup simulation tolerates rounding differences up to 0.00001 mm. Model profiles retain stock dimensions. For mismatched dimensions, copy stock from the first turning operation under Geometry, check and recalculate. Browser tests with three and seven operations passed.

## 12.12.2026 · Free orbit after import · [Deutsch](STATUS.md)

Right-drag to orbit imported 3D models around screen axes even before setup. Drag with both buttons to pan. Browser checks passed before setup and in the turning editor.

## 12.12.2026 · Turning steps · [Deutsch](STATUS.md)

All seven turning operations show the step under Passes. Facing steps along Z. Profile finishing divides radial finishing stock by maximum step or pass count. Editing the step enables automatic pass count. Existing projects keep manual mode. Path comparisons and combined material simulation passed.

## 12.12.2026 · Setup orbit · [Deutsch](STATUS.md)

Right-drag to orbit around screen axes in setup, turning operations and with round stock. Both tilt directions and pan checked in a browser.

## 12.12.2026 · Turning navigation · [Deutsch](STATUS.md)

Drag to pan turning paths in XZ, zoom at the cursor and double-click to fit. Browser checks passed for XZ, 3D and material removal.

## 12.12.2026 · Turning tools · [Deutsch](STATUS.md)

55 turning templates share insert outlines across the library, editor and turning preview. New DCMT070204 right-hand template. Missing head dimensions are schematic and are never inferred for collision checks. Turning paths remain unchanged. Browser spot checks and module tests passed.

## 2026-12-12 · Local 3D milling preview

- Parallel and cross finishing support short links checked against the upper surface and selected region. Cross angle defaults to 90°. Radial and spiral finishing offer a stock XY center, start angle, rotation and inward direction.
- Level roughing and rest roughing can alternate the order between depth levels. For rest roughing first calculate a source with a larger tool. Waterline contours support reversed direction and merge straight segments.
- The library adds six ball and six bull nose tools. The material view uses ball, corner radius and taper geometry per operation, including mixed playback. Test a raised feature with an island, then compare individual and setup views.
- Raster and upper envelope are approximations. No undercuts, holder collision verification or 3D NC. Recalculate existing paths to apply new settings.


## 2026-12-12 · Laser preview

Open a DXF under Laser. Set layer visibility and roles. Choose contour cutting, engraving or marking. Pick individual lines in the drawing or add a layer. Only Apply creates the operation. Edit and reorder it in the tree. Sim plays the full sequence.

- Cutting follows closed centerlines, smaller areas first. No kerf compensation.
- Engraving supports lines or alternating hatch lines with angle and spacing. Nested loops leave islands by the even-odd rule. Marking also accepts open paths.
- Fine, standard and wide beam profiles are optical presets. The 2D surface, power shading and timeline are schematic. No thermal calculation, penetration check or machine output. Saved projects regenerate the preview from their DXF paths and settings.


## 2026-12-12 · Turning preview

- Start with a Z cylinder. For a combined setup keep the same stock diameter, stock length and initial bore for every operation. Profile X is a diameter. Z runs from zero towards negative values. Test with Ø40 × 60 mm and a shared Ø12 mm bore.
- Facing offers an axial final pass. External roughing and boring can trace the profile with allowance. New finishing operations inherit the last matching rough profile and can divide radial stock across multiple passes, followed by a spring pass.
- Grooving and parting support chip relief and six new insert widths. For a previously turned shoulder enter its diameter in Geometry. Zero uses the original stock. Check the preceding operations have actually cleared the shoulder.
- Six thread templates, adjustable start Z, hand, pitch and spring pass. The material view approximates one external V helix. The raster, insert envelope and thread volume are approximate. No collision clearance or synchronized thread NC. Test in simulation only.


## 2026-12-12 · Local preview for eight operations

- Reaming and boring use the selected finish diameter and a separate return feed. Pick equal holes on one level, then a lower circular edge for the common target. Tapping derives synchronized feed from spindle speed and pitch.
- Helical boring clears the center and floor in radial passes. Normal slot milling takes a closed convex boundary and follows its longest straight edge. Use pocket milling for recesses. Thread milling supports internal and external paths.
- Chamfer width drives depth. Chamfering and engraving follow a closed edge or an open XY segment. Fine V cuts use a half-cell display allowance. The material view is approximate, particularly on narrow grooves and threads. It does not resolve thread flanks or check collisions.
- The catalog adds 13 reamers, 13 boring tools and 8 engraving cutters. Example for simulation only: Ø8 feature, Ø8 reamer or boring tool, Ø3 end mill for helical boring, M8 × 1.25 for thread tests. Start with a new operation or recalculate saved paths. Verify in the simulator only. No NC release.


Local preview · [Post profile editor and offline tests](../windows/post-tools/README.md) with editable output rules and independent XYZ replay.

Local preview · Settings → Post processors manages 15 milling and drilling profiles. [Formats and limits](post-profiles.en.md)

Local preview · Milling and drilling use swept cutter edges, continuous ramp and tip surfaces and extra samples at rectangular stock edges. Turning joins linear tapers. Normal and High refine paused previews. This remains a sampled display, not a dimensional or collision check.

Local preview · The material mesh now uses tool radii to refine sampled boundaries and bore lighting. Small details remain limited by the removal grid. Toolpaths and numerical stock heights are unchanged.

Local preview · Material removal distinguishes stock, milling, drilling and deeper cuts by surface shading. Rewind restores earlier finishes. Unchanged stock reuses the mesh during rapid moves. Colors illustrate machining history, not dimensional accuracy.

Thread milling is under Milling, next to Slot milling. Tapping stays under Drilling.

Drilling → Drilling cycle includes spot drilling, deep drilling with full retract and chip breaking with short retract. For spot drilling, check the selected NC spot drill and enter tip depth under Heights. Preview only. Existing standalone operations remain supported.

Drilling now previews flat-bottom blind holes with a matching flat end mill. Verify center-cutting capability and enter plunge feed. No breakthrough or NC export. For smaller tools use helical bore milling.

Projects accept legacy and current drilling data. Saving and reopening a STEP drilling project preserves the selected rims, chip breaking and calculated toolpath.

Closing an untouched session skips the save prompt. Automatic tool catalog initialization is part of the initial project state.

Drilling and countersinking support material preview. Selected countersinks stay highlighted while picking further rings. [Details](countersink-2026-12-12.en.md)

Local countersinking: model diameter/angle/bore, matching selection and automatic tip depth. Checked with actual STEP fixture; user acceptance pending. [Details](countersink-2026-12-12.en.md).

Local drilling revised: model height reference, compact tabs and cutting data. User acceptance pending; unpublished. [Details](drilling-2026-12-12.en.md).

Local development: pockets offer contour-parallel or long-edge straight passes; surface roughing can follow the long stock side. Numeric and actual worker checks passed, user acceptance pending. Not published. [Details](parallel-long-2026-12-12.en.md).

Local development: staged residual cleanup and final contour passes after trochoidal clearing, retaining radial allowance. 66 numerical suites and actual worker checks passed; user test pending. Not published. [Details](trochoidal-contour-2026-12-12.en.md).

Local development: trochoidal milling is now a method within surface roughing, pockets and slots; the standalone menu entry is removed. Automated checks passed; user acceptance pending. Not published. [Details](trochoidal-methods-2026-12-12.en.md).

Local development: colored strategy and setup tabs match the strategy menu pictures. Browser checks passed; user test pending, not published. [Details](color-tabs-2026-12-12.en.md).

Local fix: new strategies remain drafts until applied; cancel/close removes them. Automated checks passed; user acceptance pending, not published. [Details](strategy-draft-2026-12-12.en.md).

Local development 12 December: apply from every tab and collapsed cutting/secondary settings. Automated checks passed; user test pending. This change is not in public 0.3.10. [Details](editor-folds-2026-12-12.en.md).

[Deutsch](STATUS.md) · Source snapshot: **11 December 2026**

Public **Windows and Linux 0.3.10 previews, released 11 December 2026**, include the current development snapshot. Public NC export stays locked. [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-preview.20261211) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-linux-preview.20261211). Native builds, fresh Windows installation, actual0.3.9→0.3.10 upgrade and original platform-specific update-client detection verified. [Release evidence](release-0.3.10-2026-12-11.en.md).

## Confirmed development status

- Toolbar dropdowns open on hover; user confirmed working on 11 December 2026. Direct commands remain click-only. [Details](menu-hover-2026-12-11.en.md).
- Facing, outside contours, pockets with/without islands and most finishing operations run in the combined project according to the user. Code display was still unresolved in that test.
- Pocket paths clear large regions before narrow gaps; checked links, helix/ramp/vertical entry and keep-tool-down option available. [Pocket paths](pocket-fronts-2026-12-11.en.md).
- Model edge chains, bridges across open pockets, model-based heights, STEP floor matching and chamfer protection corrected. User confirmed floor selection, pocket→partial contour→full outside-contour workflow and two-button panning. [Geometry](pocket-floor-match-2026-12-11.en.md) · [Chamfers/navigation](pocket-chamfer-pan-2026-12-11.en.md).
- Unified setup/strategy completion, compact icon tabs, side help, error-field navigation and local diagnostics.

## Persistence and validation

Saving reports operation/path counts and missing current paths, verifies complete contents and exposes failures. Additional drilling/2D/3D toolpaths and turning previews restore. Automated round trips for 26 additional strategy types, milling sources+finishing, STEP data and write failure/cancellation passed. **User acceptance of complete save/reopen remains pending**; the supplied file contained only two operations. [Details](project-save-2026-12-11.en.md).

64 numerical JavaScript suites plus syntax and exact module embeds checked. Ten C# updater checks, native Linux tests and isolated Windows installation/upgrade checks passed. Human Linux hardware acceptance remains pending. [Release evidence](release-0.3.10-2026-12-11.en.md).

## Open

No machine approval. Collision checking remains limited; no complete 5-axis/laser/thread NC or exact general residual-stock model. Finer simulation contours and faster path generation are deferred. SpacePilot navigation, turning-tool illustrations, further model/geometry checks and full CAM/STEP source rebuild remain open.

[Current image](images/cnc-pathforge-studio-2026-12-11.jpg) · [Tasks](../TASKS.en.md) · [Detailed reports](archive/README.en.md)
