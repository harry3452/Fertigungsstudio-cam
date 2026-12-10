# Top and bottom stock allowances – 10 December 2026

[Deutsch](stock-z-allowance-2026-12-10.md)

Setup → Stock provides separate Top stock allowance Z+ and Bottom stock allowance Z− fields. With an imported model: stock height = part height + bottom + top; part Z = bottom. Both allowances are independent and may be zero.

Dimension edits preserve part Z. X/Y or cylinder-diameter edits still center in XY only. Editing stock height directly changes the remaining top allowance; it no longer silently makes the part top-flush. The explicit Center in XY · top flush button still intentionally resets top allowance to zero.

Facing → Heights → Automatic from stock and part uses only the top allowance as removal depth. Custom value remains available; existing manual operations stay manual until Automatic is selected. Bottom allowance is stock below the model and is not removed from above; reposition/reorient for the underside. No automatic second-setup planner.

Isolated browser validation: part height 8, top 6, bottom 2 → stock height 16; actual Rust facing ends at Z10. Inputs, apply/reopen, zero/negative values, DE/EN, cylinder and direct setup workflows checked. Numerical facing/cylinder tests and exact module embedding/syntax checked. User acceptance pending.

Private update: close app, extract, run Update-starten.cmd. No automatic installation or upload. Includes all previous local fixes. Native Linux acceptance pending. Personal NC export retained; not for public distribution.
