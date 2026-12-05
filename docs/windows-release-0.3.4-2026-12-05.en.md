# Windows preview 0.3.4

[Deutsch](windows-release-0.3.4-2026-12-05.md) · [English](windows-release-0.3.4-2026-12-05.en.md)

At the user's explicit request the complete current development work is included in main and the full Windows download. [Scope and pending user tests](../windows/installer/release-notes.md) · [Checksums and verification](../windows/installer/releases/0.3.4-preview.20261205.json).

The full ZIP contains Setup, bilingual instructions and Start-Setup.cmd; CAM/STEP and portable DXF dependencies are included. Extracted Setup exactly matches the build. Isolated installation verified all 14914 payload files. The native desktop loaded English UI and project v6/toolpath/setup/drawing modules, calculated CAM facing, converted real STEP and DXF to STEP, rejected foreign origins and stopped owned services. Uninstall retained an added test project and separate profile. Original application hashes stayed unchanged while its window remained open. Isolated Setup's mutex is separate from the real application.

16 JavaScript suites, 53 Rust tests, formatting/Clippy, 9 prototype suites, HTTP integration and 11 DXF tests passed. Drawing dependencies match the pinned lock. HTML is unchanged from the project-close update: 980f82802eda5f75903377ecd67180c00b2090ad6fba252f9196b4fb0618a586. Source revision: 0180e78f504d1c5e144014a4ffab1a85b7013ef9. No new complete source rebuild of the legacy binary runtime, clean-VM test, forced prerequisite installation, machine or collision approval. Previously pending user tests remain pending.
