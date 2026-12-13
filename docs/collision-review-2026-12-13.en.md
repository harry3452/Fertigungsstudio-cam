# Collision review in simulation

[Deutsch](collision-review-2026-12-13.md)

Open **Check collisions** after calculating the path. Enter the actual tool stickout, shank and holder geometry in the tool library first. Check each setup separately. Add each fixture as an enclosing box using minimum and maximum coordinates in millimetres. Include the entire swept volume of rotating fixtures. For milling use stock XYZ. For turning use axial Z, signed radial X/2 and transverse Y. Optional limits use the same frame and refer to the tip. They are not machine coordinates. Box and limit values apply to the current project session. Check them again after setup changes.

Select a finding to jump to the sampled position. Save the JSON report before changing settings. Missing geometry and budget limits reduce coverage. A report without hits is not approval for machining.

- Milling and drilling use nominal tool profiles, a remaining-stock height grid, available model triangles and the supplied boxes. Feed cuts are compared with the model. Tangency, mesh quality, conservative margins and resolution can affect results.
- Turning uses bounding boxes for the insert, head and shank against axisymmetric remaining stock and user boxes. The insert checks stock on rapids. There is no turning target-model comparison.
- The check covers the CAM path. It excludes controller-specific approach and return moves, machine kinematics, offsets, actual tool changes, laser processing and missing obstacles. It does not interlock NC export. The public preview remains export-locked.

Automated tests include the three XYZ post profiles Mach4, Mach3 and LinuxCNC. Verification used simulated moves only. No physical machines were tested.
