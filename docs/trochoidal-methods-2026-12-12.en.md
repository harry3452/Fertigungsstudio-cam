# Trochoidal milling as a toolpath method – 12 December 2026

[Deutsch](trochoidal-methods-2026-12-12.md)

The standalone Trochoidal milling menu item is removed. Under Passes/milling parameters, Surface roughing, Pocket milling and Slot milling offer Normal milling or Trochoidal milling. Tool, geometry, heights and saved settings are retained when changing methods. Additional orbit settings are shown for the selected method. Existing adaptive.method=trochoidal operations remain readable and open Surface roughing with the trochoidal method selected; the internal legacy route remains compatible.

Pockets and closed slot boundaries use the existing orbit planner with a verified closed outer boundary and protected islands. Reachability, cutter clearance, orbit radius, chord tolerance, rotation, engagement bound, safe retracts and depth layers are checked. The initial entry is separate from the engagement bound between clearing passes. Helix, ramp or vertical entry can be selected. For slots this method requires a closed slot boundary, not an open centerline sketch. Normal retains the previous centerline path. Narrow and disconnected regions may retain material; plan finishing/rest machining separately. No automatic complete boundary finishing pass.

Validation: all 65 shared numerical suites passed; script syntax and exact module embedding checked. Additional tests cover pockets with/without islands, all three entries, slot helix, original-stock clearance, narrow-area rejection and changed orbit radius. Isolated browser checks passed for removed menu item, actual pocket/slot workers, reopening settings, project format, draft cancellation, existing surface-orbit worker/model recognition, and finishing from a trochoidal source. DE/EN maintained. Native Linux and user acceptance of this change remain pending.

Private cumulative CNC-PathForge-Wirbelmethode-Update.zip includes colored tabs, draft cancellation and earlier local changes. UI build 2026.12.12-trochoidal-methods.1. Verify updaters on isolated Windows/POSIX fixtures. No installation or publication. Public 0.3.10 is unchanged.
