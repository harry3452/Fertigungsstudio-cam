# Tool geometry, collision checks and NC test posts

[Deutsch](tooling-collision-nc-2026-12-07.md)

Local test build dated 2026-12-07. **Not yet in the published 0.3.8 installer. User acceptance and native Linux validation of this new payload remain pending.**

## Included

1. **Shared tool geometry:** cutter form, corner/ball radius, drill point, taper, actual shank/holder segments and stickout are used numerically. Simulation uses these data when complete. Turning inserts, heads and shanks use entered dimensions. Missing check dimensions are not invented; a schematic display is not geometry validation.
2. **Check collisions:** button in the simulation controls, results on the left. Milling checks the nominal cutter during rapids and shank/holder against part triangles and a conservative remaining-stock heightfield. Optional fixtures are entered boxes. Turning checks nominal head/shank against axisymmetric remaining stock. Findings seek to the relevant move. A worker, cancellation, bounded budgets and discarding changed inputs prevent stale success reports.
3. **Milling NC:** whole setups allow explicitly selected **manual tool changes with M0**. Shared retract height, stopped spindle/coolant before changes, operation RPM and explicit H assignments are checked. Conflicting geometry/H assignments are rejected. An independent modal interpreter replays the emitted NC.
4. **Turning NC:** separate Mach4-X/Z test post for facing, longitudinal roughing, profile finishing, internal turning, grooving and parting. One tool per output. Diameter X, Z0 at front, fixed RPM and feed per minute. A positive nose radius requires G41/G42, a D table number, tool-tip direction and explicit table confirmation. Mach4 computes compensation; simulation remains nominal. Short leads/exits and short compensation segments are rejected. Changes invalidate prior exports. Post settings survive project saving; machine confirmations do not remain enabled.

## Testing

Fully extract the small update ZIP, close the application and run **Update-starten.cmd**. Linux: `sh Update-Linux.sh /path/to/complete/installation`. Checksums, known source versions and backups are checked; library/project files are not replaced.

- Complete tool dimensions in the tool editor; alter shank/holder segments and inspect the display.
- Calculate a path → **Check collisions**. Test cancellation, warnings and jumping to findings.
- Milling post → **Whole setup** → **Manual with M0**. Check operation RPM and H assignments.
- Select a calculated turning operation → **Postprocessor**. Explicitly verify Mach4 mode and compensation table before generating the test preview.

## Limits and evidence

No machine approval. No general exact collision guarantee: nominal shapes, bounded steps, conservative envelopes and grids can flag proximity. The model-inside test assumes a usable closed mesh. Imported holder CAD surfaces, arbitrary fixture meshes, turning model/fixture checks and machine kinematics are not connected. Missing model/holder/fixture scope is reported. “No hit” applies only to the stated scope; it is not clearance to run.

Thread NC, automatic M6 changes, complete multi-tool turning programs, 5-axis and laser NC remain open. The controller's G41/G42 compensated movement is not geometrically replayed in the nominal simulation. Actual tools and machine parameters must be verified; the modal NC interpreter does not replace that.

44 numerical/regression suites, 96 scripts and 69 embedded shared modules checked. Browser workflows passed: assembly geometry, worker hits/cancellation, two-tool milling setup with H assignments, turning post source/export invalidation and project roundtrip, plus existing turning/milling/3D workflows. No actual machine acceptance. The independent user installation was unchanged.

Mach4 contract: [Mach4 Lathe G-Code and M-Code Reference](https://support.machmotion.com/books/software/page/mach4-lathe-g-code-and-m-code-reference), particularly G18, G98 and G41/G42 with table numbers and linear leads. Diameter mode requires explicit confirmation in the post; no unverified switching command is guessed.
