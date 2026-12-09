# Contour ramp and tab simulation – private test update

[Deutsch](contour-ramp-2026-12-09.md)

Close the application, extract the complete ZIP and run Update-starten.cmd. The updater verifies known previous versions and creates a backup. The user installation is not changed automatically here.

Contour → Entry → Contour ramp: set the maximum angle. Stepdown under Passes also limits descent per complete lap. The ramp follows the Rust-calculated compensated cutter-center contour. There are no intermediate clearance retracts, and a complete final lap stays at target depth. Holding tabs retain local lifts. Plunge entry remains selectable.

With active tabs, Sim now opens top-view material removal rather than the unchanged original model. Play to the end to see open cuts and actual yellow retained-material tabs. Actual floor allowance remains visible. Orbit and zoom remain available.

Contour-ramp projects use format v13, which older applications cannot open. Existing projects remain readable. The sample project includes its model and saved paths. Linked finishing retains its existing full-depth logic; contour ramps initially apply to the contour roughing operation.

Personal developer version with NC export, not for public distribution. No collision or machine proof. Check the starting area and cutter plunge capability. User acceptance and native Linux acceptance of this update remain pending.

Validation: 49 numerical suites; angle/stepdown limits, final lap, tabs, tamper detection and v13 roundtrip. Actual browser model, bottom-edge click, automatic material view, contour ramp, independent Mach4 replay, separate finishing/spring pass, DE/EN help and both restored paths passed. User confirmed floor allowance and custom tab placement; previously missing simulation visibility awaits a new user test.

User acceptance, 9 December 2026: current behaviour confirmed as desired. Explicit instruction: do not upload yet; accumulate further changes for the next combined update. No new GitHub publication.
