# Material-checked toolpath links – 10 December 2026

[Deutsch](material-links-2026-12-10.md)

User reports unexpected full-slot cuts between pocket passes, particularly around islands. Clarified scope: links between passes, not the initial pocket entry. Screenshot shows a transition beside islands entering remaining stock.

Previous checks proved wall/island clearance only, not cleared material. The old geometry-only strip shortcut is disabled. Keep tool down now plans against cuts actually executed earlier at the same or sufficient depth. Exact line/capsule intersection unions around those cutter-centre paths bound the radial extension of a link by the configured stepover (capped at half the actual cutting diameter). Future or shallower-only cuts do not count. Radial stock allowance does not incorrectly enlarge the assumed cutter sweep.

Verified routes can follow previously cut regions around islands. If no suitable route exists, the safety retract remains; no unchecked shortcut through standing material. Conventional open-stock roughing links are also checked and replaced by retract/reposition/plunge where required. Additional retracts are therefore possible. Initial entry and ordinary cutting passes remain separate operations. This is not a general constant-engagement controller for all cutting moves or a complete 3D remaining-stock/holder model.

Independent material replay before posting. Legacy unchecked links are rejected: RECALCULATE affected pocket/roughing paths after updating. Existing project parameters remain readable. No automatic recalculation or machine approval.

Validation: 54 numerical suites and exact embedding/syntax; analytic interval unions, prior sufficient-depth cuts only, fresh-material rejection, safe retracts, outside air, configuration/path tampering and dense independent samples of every linking group. Real three-island STEP: calculation, full perimeter passes, post check, saved model/paths and material removal. Two-island workflow retains fewer retracts, save/reopen and DE/EN. Open-stock roughing worker including recognition/cancellation/allowances checked. User acceptance pending.

Private ZIP: close app, extract, run Update-starten.cmd. No automatic installation or GitHub upload. Includes all accumulated previous local changes. Personal NC export retained; not for public distribution. Shared Linux UI; new native Linux acceptance pending.
