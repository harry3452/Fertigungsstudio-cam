# Public preview 0.3.9

[Deutsch](release-0.3.9-2026-12-08.md)

Windows and Linux release preparation. Permanent DE/EN no-machine-test warning and milling/turning NC export lock. Calculation, shared simulation, libraries and projects remain usable. Public post APIs return only numbered, non-executable review text. No runtime setting unlocks output. Private developer packages are separate, remain local and are excluded from public release assets and the current public source tree. No machine certification.

Build gates require the exact canonical locked UI for both platforms. Both Windows installer metadata and Linux build info identify public-preview, machineUseAllowed=false and ncExportBlocked=true. Native smoke tests require the policy guard and banner. Previously distributed builds remain unchanged and need updating.

Preparation checks: public/private variant and release gate tests passed. Full Windows build/native install/upgrade, native Linux build/publication and final download verification are pending. Human hardware/machine acceptance is not claimed.
