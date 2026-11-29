# Experimental SpacePilot connection

Known failure, deferred by the owner: connected, but cap movement does not move the camera. Simulated tests do not establish working hardware navigation. See #21.

Reported SpacePilot firmware 3.12, 3DxWare 10.4.3, 3DxWinCore 17.4.3.12962. SpacePilot-Bridge.ps1 uses installed TDxInput.Device COM only; no SDK libraries, driver installation or registry changes. The user separately starts 3D-Maus-starten.cmd with Windows PowerShell -STA. It maintains the message pump, reads translation/AngleAxis and serves six components on 127.0.0.1:47633/state. GET/OPTIONS accept known UI origins on ports 47632/48632 and reject others; shutdown disconnects. No autostart.

Embedded spacemouse.js adds disabled-by-default settings for speed, dead zone, six reversals and horizon lock. Time-based movement stops on lost focus, open dialog or disconnected input; roll is locked by default. Shared projection covers model/3D paths. Material-removal view, buttons/LCD, direct file URLs and other driver/device/OS combinations are unsupported or untested.

Tests covered parsing, neutral/invalid data, simulated six-axis motion, focus/dialog/disconnect, settings and unchanged project. An observer loop was fixed before packaging. All 34 scripts passed syntax; no uncaught errors. Real COM/HTTP probe returned connected=true, deviceType=29 and neutral axes, OPTIONS 200, foreign Origin 403. This proves connection, not motion. The subsequent real-device user test failed; cause unknown. Last confirmed core without experiment: e8efcbe.

[Deutsch: dated original](windows-spacepilot-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `6fdf88c6dc55ca660ad57f6b0682d6f3a81f9a9121f610f7ab5f6088e6874545`
