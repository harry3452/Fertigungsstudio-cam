# Application preferences

Implemented, automatically tested and confirmed by the user on 29 November 2026. Settings after Post opens light/dark/system theme, accent, scale 90/100/110/125%, normal/compact tiles and tree width. Save applies and persists cpf-program-settings-v1 in localStorage. Cancel does nothing; defaults take effect only on Save. Theme shortcuts stay synchronized.

windows/modules/program-settings.js is embedded in the bundled HTML. Preferences do not alter machining data. System theme follows browser-reported OS theme; CSS zoom scales controls/tree/dialogs rather than geometry. Later field-help work adds a persistent help toggle.

The isolated Edge test covers all options, unchanged machining data, cancel/defaults/reload/system/shortcuts. All 32 scripts passed syntax, updater backup/repeat passed on a copy and no uncaught errors occurred. User confirmation did not include an exhaustive per-option log. windows/tests/program-settings.browser.cjs requires Node WebSocket and isolated Chromium/Edge port 9340; never run it with a personal profile. It changes test settings and closes its browser.

[Deutsch: dated original](windows-einstellungen-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `6f7ef15bf4c5016235d0f434d4c267092735723d485c6c0ed712b50098613163`
- `bf860b8626fe8393db9b2784a83d23673d14964792867325bd2a6f123913a357`
