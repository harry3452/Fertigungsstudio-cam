# Windows preview 0.3.7

[Deutsch](windows-release-0.3.7-2026-12-06.md)

## English

Complete Windows preview 0.3.7 with CAM and STEP/DXF runtimes. Extract the full ZIP and run Start-Setup.cmd, then launch from the Start menu. No earlier version needed. Existing 0.3.6 installations can detect and install this version through Updates.

Changes since 0.3.6: illustrated machine library with optional RPM/feed limits; live tabbed tool editor with shank/holder profiles; dimensional NC preflight; pocket ramp/helix entry and conservative repeated-layer short-flute checks.

Milling/drilling preview received positive user feedback. Entry/reach checks received a positive first test; full acceptance remains pending. Turning-tool depiction remains unsatisfactory and deferred. No general collision checking or complete 5-axis/laser NC. 26 experimental strategies remain excluded from NC. Recalculate old saved toolpaths; machine-limit projects require v8 support. Linux is a future platform target, not available yet.

Unsigned development preview, not machine-approved. A tester's Avast CyberCapture analysis of a 0.3.6 installer remains pending, without a confirmed malware finding known. Keep protection enabled. Back up personal projects separately; installation/update checks do not verify real machining.

## Verification

Automated verification: 35 numerical JS suites, browser CAM/NC workflows and 10 C# updater policy checks. The final installer passed an isolated fresh installation with native WebView UI, CAM calculation, STEP and DXF imports, origin protection and save/discard close guard; owned services stopped cleanly. An actual upgrade of a complete 0.3.6 test installation to 0.3.7 passed, including wrong-digest rejection and retention of an extra project file and separate profile marker. All 10,741 installed files match the manifest; hashes still matched after import tests and no Python bytecode caches were created. The user installation was left untouched. No clean Windows VM test or real machining approval.

Published on 6 December 2026: [Windows preview 0.3.7](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.7-preview.20261206). All five public assets match the local sizes and SHA256 digests. The public full-ZIP URL returned HTTP 200; downloaded checksums match. The original 0.3.6 updater recognizes the new public installer with the expected size and digest. Source tag: `b4081635b91f922235ebeda978c081c4d1b04402`.
