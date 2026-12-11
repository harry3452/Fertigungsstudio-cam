# Protect pocket chamfers and pan the view – 11 December 2026

[Deutsch](pocket-chamfer-pan-2026-12-11.md)

User confirms edge display and identifies a pocket bug: the larger opening above a chamfer was extruded through the entire depth, overcutting the narrower wall below. Also requested: panning with left and right mouse buttons held together, including simulation. User confirms both chamfer protection and two-button panning work on the installed version. Automated checks remain separate evidence; this is not machine approval.

Model pockets now inspect triangulated sections at relevant heights and intermediate levels down to nominal target depth, including planned floor allowance. Outer wall boundaries form a conservative common inner envelope. Cutting paths, entries, links and inherited floor/wall finishing stay inside it. Automatic STEP floor recognition can follow the smaller contour below the chamfer. Saved envelopes are independently checked against the loaded model before NC output. Legacy model pockets without this proof are rejected before posting.

**Recalculate model pockets and their linked finishing paths.** The chamfer region is protected; additional stock may deliberately remain along sloping faces. This 2.5D pocket strategy does not automatically finish arbitrary chamfers, freeform walls or undercuts. Convex outer pocket sections are required; ambiguous, too-deep or excessive-complexity regions are rejected. Existing explicit island selection remains in use. No complete 3D collision certification or machine approval.

Navigation: hold left + right and drag. Both press orders work in the model/toolpath view and material simulation. Right alone orbits; middle button and Shift+right remain available for panning. Changed pan values refresh the view during dragging.

Validation: 59 numerical suites. Synthetic chamfer/straight walls, immutable inputs, below-floor depth and changed-model rejection, actual pocket paths inside the narrower wall, legacy unverified model path rejected before posting. Real STEP fixture: top contour Y103.5, underlying wall Y104.5 at X177.5…212.5; the 1-mm chamfer strip survives material removal while floor Z15 is cleared. Helix, cancellation, M3/M4, save/reopen with model proof, floor/wall finishing checked. Both button press orders checked in both views without accidental orbit. Existing island/setup/finishing checks passed.

Private update: close app, extract, run Update-starten.cmd and recalculate affected paths. Includes accumulated changes and retains personal NC export. Not for public distribution. No GitHub upload; public release remains 0.3.9. Shared Linux UI; new native Linux acceptance pending. Slow path calculation remains deferred to final system optimization.
