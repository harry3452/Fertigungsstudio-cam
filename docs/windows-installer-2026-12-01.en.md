# Complete Windows installer - 1 December 2026

**End of session, 2 December 2026: complete ZIP 0.3.2.** Includes all current UI changes. The setup extracted from ZIP was separately installed and checked: 936 payload files, start/English/CAM/STEP/origin protection/shutdown/uninstall passed; user-added file retained. [Download](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.2-preview.20261202), [verification and hashes](../windows/installer/releases/0.3.2-preview.20261202.json). Extract the entire ZIP and run setup; do not open HTML directly in a browser. Earlier version references below are historical.

**New confirmed version: 0.3.1.** User confirmed direct model setup and free work-origin picking. Complete installer separately installed again; all 936 payload files verified, native start/English/CAM/STEP/origin protection/shutdown/uninstall passed. [Release](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.1-preview.20261201), [checksums](../windows/installer/releases/0.3.1-preview.20261201.json). Following 0.3.0 references are historical.

[Deutsch](windows-installer-2026-12-01.md)

The current desktop is packaged as a complete Windows 10/11 x64 development preview. Setup includes the confirmed German/English UI (HTML SHA256 c42a299bef9c888aa455d1e488c40f2b6f691a735375827431eb351e2a9bc2cd), a desktop WebView2 host compiled from published source, the existing CAM service and complete frozen STEP/Python/OCP runtime. The Microsoft-signed offline WebView2 installer runs only when the Runtime is absent. End users need no separate Rust/Python development environment.

Per-user setup supports English/German, Start-menu entry, optional desktop shortcut and uninstaller. Default paths retain LocalAppData/Programs/Fertigungsstudio CAM and LocalAppData/Fertigungsstudio CAM/DesktopProfile. Normal upgrades reuse the previous desktop Inno AppId. Private projects, libraries and profiles are not bundled or intentionally deleted on uninstall.

[Build sources/instructions](../windows/installer/README.en.md), build-inputs.json and runtime-lock.json (877 files) record the inputs. This is documented packaging and a source-built host, not a full clean-source rebuild of legacy CAM/STEP executables; #24 remains. App/Setup is unsigned. OCCT sources and checksums are attached beside the EXE.

Verification: native host loaded the staged current UI, English and unchanged project data; real CAM facing and STEP conversion through the bridge passed. Foreign Origin was rejected and owned services/port shut down. The real Setup EXE was then installed in a verified fresh test folder using isolated identity/no shortcuts/registration/no shared-runtime installation. The same desktop/HTTP tests passed from that installation, which was uninstalled. User-added project data and the separate profile survived; existing live HTML hash remained identical.

Not a clean-Windows-VM certification. Missing-WebView2 deployment is included and Microsoft signature verified, but the shared Runtime was not removed to force that path. Previous Z/picking practical tests remain provisional; no new CAM/machine approval is implied.

[Download Windows preview v0.3.0-preview.20261201](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.0-preview.20261201).

Final artifact verified: 936 installed payload files match SHA256 manifest; install/start/CAM/STEP/uninstall tests passed again on the final EXE. [Release checksums and test record](../windows/installer/releases/0.3.0-preview.20261201.json).
