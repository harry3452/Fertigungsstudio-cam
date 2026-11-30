# Model picking: keep setup closed - fix 30 November 2026

[Deutsch](windows-modellauswahl-fix-2026-11-30.md)

The user reported the previous update still left setup open. Read-only installed-file hash inspection confirmed the expected c8524eaa... build was present; the prior update is not user-confirmed as working.

Found failure path: beginAxis validated candidates before entering expanded mode. An empty list threw, and the setup handler immediately reopened the dialog. That early rejection is removed. Empty-candidate picking now stays expanded with a message until selection or explicit cancel. Without the actual user part this is a verified failure path, not proof of the sole cause of their report.

Candidate extraction now uses the full model and adds STEP wires made exclusively of straight segments. This does not classify mixed/curved wires as straight. The small stock preview is not the picking target.

windows/tests/picking-start.browser.cjs covers the previous Z/contour/face workflow plus deliberately empty candidates. Actual Z-button activation keeps setup closed and workspace wider than 90% of the window; explicit cancel restores setup. No uncaught JS errors; 37 scripts pass syntax. Actual user geometry remains unconfirmed.

Update directory: windows/updates/modellauswahl-fix-2026-11-30; accepts prior picking, Z or speed-scale versions. Result SHA256 385f6f82317811b2acfbbf7427885f9df1faf3359b2780c4c8dd7d29d4054707. Not installed automatically.


Further user report, 30 November 2026: edges remain unrecognized and the part could no longer be moved after closing. The FIX is not user-confirmed. Actual right-button drag passes on the synthetic box during selection and after cancel/close; this does not reproduce the reported defect. Requested the specific STEP/STL path and mouse button; responses pending. No additional purported fix package is issued without reproduction. Test: windows/tests/picking-navigation.browser.cjs.
