# Match STEP pocket floors – 11 December 2026

[Deutsch](pocket-floor-match-2026-12-11.md)

Reported error: the lower STEP edge allegedly did not belong to the selected pocket. Actual floor wireF10-W1 extends beyond the straight-bridged pocket region at the corner relief. Requiring every floor-wire point inside the machining boundary was too strict. Separately, STEP was interpreted as English step, incorrectly highlighting the depth-increment field.

Manually selected pocket chains can now match such floors through shared actual wall edges. Requirements include a comparable area, the reference point inside the floor wire, at least80% length coverage of selected actual model edges, a true horizontal CAD floor at the reference point at the same height, and a model-checked removal region down to that height. Virtual bridges do not count as shared walls. Other pockets, small bore rings and the entire part outline are not accepted indiscriminately. Ordinary closed pockets retain their existing matching behavior.

Manual lower-edge selection and automatic STEP floor detection use the same additional chain proof. An incorrect floor selection returns to Heights and marks the selection button; the numeric depth-increment field stays unmarked. STEP import/CAD messages are no longer inferred to be numeric step errors.

After updating, **select the floor edge again and recalculate the path**. Includes prior private changes, including the model-height correction. UI build2026.12.11-pocket-floor.1. Close app, extract ZIP and run Update-starten.cmd. No automatic installation, push or release.

Validation: numerical geometry matching and error-field mapping. Actual STEP in isolated Edge: neighboring pocket rejected and selection button highlighted instead of depth increment; correct floor wireF10-W1 accepted and stored as CAD faceF10/Z16; automatic detection, D8/helix, Mach4, v15 save/restore with model/path and DE/EN passed. Existing field-error navigation and chamfered pocket with material removal/inherited finishing rechecked. Floor selection confirmed by user; native Linux acceptance pending.

Final numerical verification: all64 suites passed.

Windows updater backup/idempotence/unknown-base/tamper rejection and POSIX updater under Git Bash passed; native Linux execution pending.

User acceptance: the corrected floor selection works. User also confirms the preview workflow: pocket first, then the outside contour including the pocket opening down to pocket-floor height, then the pure outside contour through full depth. This removes the remaining outside corners. No further geometry change requested; this is user preview acceptance, not real-machine validation.
