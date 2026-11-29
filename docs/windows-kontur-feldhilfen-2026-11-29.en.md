# Compact contour tabs and graphical field help

Confirmed by the user; separate STEP target-face problems remain open. Tabs are Tool, Geometry, Heights, Paths and Entry. Cutting feed/spindle direction are under Tool; stepdown/milling direction/simplification under Paths; target heights/saved planes under Heights. Existing DOM/handlers retain one parameter store.

Embedded field-help.js provides short labels, hover/focus explanations and info buttons. Click pins a card; Escape, X or outside click closes it. Original scoped SVG sketches illustrate depths, clearance, steps, contour, rotation/feed, simplification, tools and plunging. Long static notes leave the permanent layout but remain accessible in help. Live errors/calculation status remain visible.

Settings toggles fieldHelp under cpf-program-settings-v1, default on; off hides icons/cards while retaining compact labels. Save applies/persists. Browser tests cover field mapping, SVG, pin/switch/Escape/focus, disabling, persistence, parameter save and 125% positioning. All 35 scripts, screenshot and updater tests against both accepted bases passed; no uncaught errors. This does not confirm reliable planes or SpacePilot.

[Deutsch: dated original](windows-kontur-feldhilfen-2026-11-29.md) · [English documentation index](README.en.md)

## Historical version identifiers

These belong to the dated report, not necessarily the current source. Base/result labels and exact archive names are retained in the linked original.

- `e0c2f0c5ac67f3b149d3c586d9e58363bb04b84bb6af02b06bb90e4103721b1b`
