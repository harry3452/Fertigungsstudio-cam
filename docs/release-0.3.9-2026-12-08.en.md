# Public preview 0.3.9

[Deutsch](release-0.3.9-2026-12-08.md)

undefined Permanent DE/EN no-machine-test warning and milling/turning NC export lock. Calculation, shared simulation, libraries and projects remain usable. Public post APIs return only numbered, non-executable review text. No runtime setting unlocks output. Private developer packages are separate, remain local and are excluded from public release assets and the current public source tree. No machine certification.

Build gates require the exact canonical locked UI for both platforms. Both Windows installer metadata and Linux build info identify public-preview, machineUseAllowed=false and ncExportBlocked=true. Native smoke tests require the policy guard and banner. Previously distributed builds remain unchanged and need updating.

Automated checks passed: 47 numerical JS suites, 10 C# updater checks, public/private release gate and isolated browser workflows. Native Windows staged and freshly installed UI, public export lock, CAM/STEP/DXF and close protection passed. A complete isolated 0.3.8 upgraded through the real updater to 0.3.9, preserved added project/profile markers and rejected an incorrect checksum. All installed payload files match the manifest; uninstall preserves an added file and the actual user installation is unchanged. Native Linux build 48121278569 and publication 48122669125 passed, including the public lock, frozen Qt/CAM/STEP/DXF and immutable payload. Windows and Linux publication completed. Human hardware/machine acceptance is not claimed.

Published and publicly verified: [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-preview.20261208) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-linux-preview.20261208).

Source commit: 209c5f994d28c324f8fe2dad4275a0fefa1f457c; UI SHA256 74306f6540aef227cac06c04dca476721b49182bfad6063bfde2f00c32f40538.

Public assets: expected hashes/sizes, downloaded small metadata/checksum files and package HEAD200 verified. Older 0.3.8 update clients select the platform-correct 0.3.9 package. Human testing remains separate.
