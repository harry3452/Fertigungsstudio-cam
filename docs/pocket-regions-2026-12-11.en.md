# Pockets: broad areas before gaps – 11 December 2026

[Deutsch](pocket-regions-2026-12-11.md)

User confirms the expanding-path direction but reports excessive empty travel: clear broad areas first, then gaps. User provisionally accepts the new ordering as usable for now, with further refinement still possible. Path calculation remains noticeably slow; system-wide performance optimization is explicitly deferred to the final project phase.

Fronts are split into broad areas and narrower residual regions using available cutter space. Dependency planning retains only the earlier cuts actually required. Reachable broad areas take priority; a narrow access pass is advanced only if an unfinished broad area requires it. Remaining gaps follow, with all boundary passes last. Within each phase, cutting length and distance from the current position are weighted together. This is not a global sort that bypasses material checks.

Existing cut, flank, geometry and entry checks remain active. Each reordered subpath is independently replayed against previous cuts before posting. Helix, ramp, vertical plunge and optional keep-tool-down remain available. Audit version v2 requires recalculation of old pocket paths before NC output.

Same rectangular single-island fixture, D8, ae3, one depth layer: retracts **31 → 3**. Combined rapid distance plus checked linking distance **3118.7 → 2506.2 mm** (about 20% less). Linking distance alone increases, so the regression tests the combined distance to prevent merely exchanging retracts for longer detours. These are fixture measurements, not a general runtime guarantee. Floor coverage and material replay remain independently checked.

57 numerical suites including ordering/travel regression; all three entries with/without islands, tamper rejection and existing floor samples. Real three-island STEP, worker cancellation, M3/M4 checks, saved projects and material removal checked in browser. Shared setup/finishing checks also performed. User provisionally accepts this intermediate state; this does not establish machine approval.

Private update: close app, extract, run Update-starten.cmd and RECALCULATE pocket paths. Includes accumulated local changes. No automatic installation or GitHub upload. Public preview remains 0.3.9. Shared Linux UI; new native Linux acceptance pending. Geometry/grid/collision limits from the [previous build](pocket-fronts-2026-12-11.en.md) still apply; no machine approval.

Later user feedback: pocket machining is now explicitly confirmed as good. Slow calculation remains open, deferred to final system optimization.
