# Model-based countersinking

[Deutsch](countersink-2026-12-12.md)

Under Drilling → Countersinking select the upper recess edge. Detected conical recesses show outer diameter, angle and pilot bore. Tool tab states minimum diameter and angle. Matching selection checks diameter, entry height, angle and bore; highlights persist until Apply. Target diameter remains editable, tip depth follows tool angle. Undersized tools and mismatched angles are rejected. Retract and transfer at clearance.

STEP cone faces are recognized from circular borders. For older topology marked other, spline-exported circles are fitted and checked against face triangles. Uncertain geometry is not assigned a model angle; check tool angle and manual target. Counterbores are not treated as conical recesses. Saved selections are rechecked against the current model before calculation. Older saved countersink parameters remain compatible.

Validation: actual drilling STEP imported; two Ø12/90° countersinks with Ø6 pilot recognized, two counterbores excluded. Editor with actual STEP topology/preview, selection callback, multi-selection and real worker calculation passed; no automated screen mouse-pick is claimed. Numerical countersink/strategy/geometry/language tests passed.

Drilling and countersinking support material preview. Selected countersinks stay highlighted while picking further rings. The 2.5D grid uses the active tool angle where available. Threads show the swept envelope only. Run the full setup to include earlier pilot holes. The first countersinking test worked. The updated preview and highlights passed browser tests and await user confirmation. No countersink NC export.

In Drilling, pick the small lower rim of a STEP countersink as the pilot hole entry. Model-relative depth starts there. Matching holes must share the entry height. Fitted circles are marked as approximate.
