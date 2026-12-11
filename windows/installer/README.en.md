# Build the Windows installer

[Deutsch](README.md) · English

The installer packages the current bundled Windows HTML, a source-built WinForms/WebView2 desktop host, the existing CAM executable and the complete frozen Python/OCP STEP helper. It is an installer for the current desktop preview, not the older Rust/browser artifact.

## Inputs

- Windows x64, .NET Framework 4.6.2+ and the framework C# compiler, Windows PowerShell, Git, Inno Setup 7.1.1.
- Microsoft.Web.WebView2 NuGet package 1.0.4370.26, extracted under ToolDir/webview2, including lib/net462 and runtimes/win-x64/native.
- Original Microsoft-signed offline WebView2 x64 Runtime installer under ToolDir/MicrosoftEdgeWebView2RuntimeInstallerX64.exe.
- Compiler under ToolDir/inno/ISCC.exe. Only original, signed tool downloads were used; their URLs/hashes are in build-inputs.json.
- RuntimeDir contains preview_server.exe and tools/step. runtime-lock.json records 877 required files. The builder rejects missing/modified pinned files. The complete matching runtime can be recovered from the isolated installer extraction of this release; it is not checked into Git as large binaries.
- ToolDir/third-party-sources/VTK-Copyright.txt and PyInstaller-COPYING.txt. STEP/NumPy/WebView2 licenses are retained. The OCCT source archive is published next to the setup.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File windows/installer/Build-Installer.ps1 `
  -RuntimeDir C:\build\runtime -ToolDir C:\build\tools -BuildRoot C:\build\fresh-output
```

BuildRoot must be new. No existing installation is used as the output directory. StageOnly builds/validates the payload without creating Setup. The output contains BUILD-INFO.json and per-file PAYLOAD-MANIFEST.json. Packaging from pinned inputs and the desktop host build are documented; a full clean-source rebuild of the legacy CAM and frozen STEP binaries remains separate issue #24. This is not a claim of bit-identical compiler output.

## Isolated verification

Run Setup with /VERYSILENT /SUPPRESSMSGBOXES /NORESTART /NOICONS /TASKS= /ISOLATEDTEST=1 /DIR="C:\build\isolated-install". This uses a distinct test AppId, skips shortcuts and Add/Remove Programs registration and never installs a missing WebView2 Runtime. It still creates a local uninstaller. Use only a verified fresh test directory. Normal installs reuse the previous desktop installer AppId and default path, keeping the existing DesktopProfile.

Run node windows/installer/test-desktop.cjs INSTALL_DIR FRESH_TEST_STATE_DIR. An invisible test host uses a random UI port and separate profile. It verifies English-capable UI, unchanged project values, CAM facing, actual STEP conversion, foreign-origin rejection and process/port shutdown. Set CPF_STEP_SOURCE to a local STEP fixture; otherwise the local development washer fixture is used. No fixture is bundled.

Uninstall only that isolated installation, then verify user-added files and the separate profile remain. The actual existing program must remain unchanged. The missing-WebView2 install path is included and signature-checked but was not tested by removing the machine's shared Runtime.

The produced application/installer is unsigned. Microsoft prerequisites retain their own signatures. Release as a prerelease with documented existing CAM limitations; do not describe it as a stable machining release.

For the complete 0.3.4 feature set also pass -DrawingRuntimeDir pointing to the built portable DXF runtime. The builder checks both Python helpers against the current project sources and retains requirements and third-party notices. BUILD-INFO.json records the bundled drawing component.

Isolated test mode also uses an empty setup instance mutex. The real user application can remain open; normal installations retain their existing instance check.

When available, Node.js accelerates manifest generation with four concurrent file streams. Without Node, the PowerShell fallback remains; file scope and SHA256 checks are unchanged.

## Preview updates from 0.3.10

Updates.cs validates public preview releases, fixed setup name, size and SHA-256 digest. The native host downloads and verifies the installer; Install-Update.ps1 waits for the saved/exited host and updates its existing folder. [Distribution details and limitations](../../docs/windows-distribution-2026-12-06.en.md). Every release must consistently bump Updates.Current, distribution.js, Build-Installer.ps1, PathForge.iss, Pack-Distribution.ps1 and publish-release.cjs; re-embed HTML module/locales. Publish the standalone setup EXE alongside the full ZIP. Do not publish a release before all asset uploads finish.
