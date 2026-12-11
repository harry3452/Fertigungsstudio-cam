# Pockets: expanding clearing fronts – 11 December 2026

[Deutsch](pocket-fronts-2026-12-11.md)

**New test build; user acceptance pending.** The previous rounded-turn build was rejected because full-slot cuts remained. It is not an accepted solution.

Pocket paths now expand from a free entry location. A geometric distance field guides fronts around selected islands; the same strategy applies without islands. For M3, cleared material stays on the left of the cutting direction. Outer and island boundary passes follow.

Each complete front is checked against frozen earlier fronts. A newly generated piece cannot justify other cuts of the same front. Both cutter flanks are additionally sampled against earlier cuts. Unsafe/unreachable regions produce an error instead of unchecked paths. Configured radial stepover is an upper bound; actual front spacing is more conservative.

Helix, angled ramp and vertical plunge remain selectable. The helix uses the detected free entry location and is checked with the cutter against walls/islands. Selected entry starts each depth layer; other descents only revisit previously cut locations. Keep tool down uses checked short links, otherwise retracts. Excessive detours are avoided. Calculation runs in a cancellable worker. **Recalculate existing pocket paths**.

Validation: 56 numerical suites; all three entries with/without islands, altered cuts/parameters/audit tags, 7886 independent floor samples and bounded work. Real three-island STEP: selection, helix, worker cancellation, material removal, perimeter passes and Mach4 verification; incompatible M4 rejected. Mixed setup/finishing and short flutes with matching shanks checked in browser.

Limits: 2.5D geometry, bounded distance grid and additional flank samples; not exact constant engagement, full chip-load/3D collision verification or the Inventor algorithm. Initial entry remains separate. Unsupported boundary/island offsets and impassable regions are rejected. Curves use short straight moves, no new native G2/G3 output. No machine approval. Shared Linux UI; new native Linux acceptance pending.

Private ZIP: close app, extract, run Update-starten.cmd, recalculate pockets. Includes accumulated local changes and retains personal NC export. Not for public distribution. No GitHub upload; public release remains 0.3.9.

Direction reference: [HEIDENHAIN programming guide, DR+ with M3 for climb milling](https://content.heidenhain.de/doku/tnc_guide/pdf_files/TNC400/280462-xx/lotse/294_582-21.pdf).
