# Public and private UI builds

[Deutsch](ui-build-variants-2026-12-08.md)

Public canonical source remains export-locked. The personal developer build retains milling/turning .nc export and a bilingual private-build label. Both variants use the same calculation, geometry, simulation and project code; no separate UI fork is maintained. A build-time transformation restores the validated export handlers and public post APIs only in the explicitly selected developer artifact. There is no runtime preference or acknowledgment to unlock a public build. Transformations fail if their expected source changes.

Build with node windows/build-ui-variant.cjs --public|--developer --output FILE. Overwriting the canonical UI is refused. Public mode returns the exact canonical bytes; ordinary Windows/Linux packaging continues to use that canonical file. Never use private-developer update sources for public releases. The developer package is not machine-certified.

Private package: windows/updates/private-developer-2026-12-08; UI SHA256 e5f5c80ac12b9516685268f2287215cb8ff0afa81936c0b44f2b2a7243cdae41. External testers use preview-lock-2026-12-08 instead. Updates check their inputs and back up the old UI. The user's installed application was not changed. Private testers must use developer packages; the public update channel installs locked public builds.

Automated variant tests cover byte identity, source mismatch rejection, both raw post mathematical suites and all inline script syntax. Isolated browser workflow passed actual .nc downloads for milling and turning, invalidation, project settings, simulation and DE/EN private labels. Evidence: milling-regions-browser-1796750521085. This does not constitute a machine or native Linux acceptance. User testing and publication remain pending.

Updater verification passed on synthetic installations: backup, repeat application, preserved user file, wrong base and payload-tamper rejection; Windows/PowerShell and POSIX/Git Bash. Report private-developer-update-check-1796750471222. No native Linux or native WebView acceptance claimed.
