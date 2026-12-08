# Preview machine-output lock

[Deutsch](preview-lock-2026-12-08.md)

Machine testing is prohibited in this development build. A permanent DE/EN banner and postprocessor notices explain the restriction. Both export handlers always reject; both public post APIs return only numbered, non-executable review text with exportBlocked=true, machineUseAllowed=false and .preview.txt filenames. No acknowledgment, project field or preference unlocks output. Calculations, simulation and project storage remain available. This is an application export restriction, not protection against deliberate source modification or manual transcription.

45 numerical suites passed, including explicit policy/replay rejection. Isolated browser checks cover both export guards, DE/EN notices, collisions/simulation, actual Rust facing/contour calculations, independent endpoint replay and reopening cached paths. Screenshot inspected. Test-only review decoding is under tests/helpers and is never embedded in the app. Native WebView and new Linux payload acceptance are still pending.

Test package: windows/updates/preview-lock-2026-12-08. SHA256 89f9ac2c58d03cdcaa232181923ffc111ec79eb02df9d93996ed68f9cfb2b12a. Update scripts verify base/payload and back up the original. User installation untouched; user acceptance pending. Not pushed or published as a full release. Previously distributed 0.3.8 and old NC files remain unchanged and must not be used for machine tests.

Final evidence: milling-regions-browser-1796746580881; preview-lock-update-check-1796746553454. Windows and POSIX/Git Bash update tests passed: verified backup, idempotence, user-file preservation, unknown-base and tampered-payload rejection.
