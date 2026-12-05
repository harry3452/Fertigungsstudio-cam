# Direkte Schlichtverbindungen

[Deutsch](windows-finishing-direct-2026-12-05.md) · [English](windows-finishing-direct-2026-12-05.en.md)

Benutzer bestätigt funktionierendes Schlichten, meldet aber Rückfahrt zu XY0 zwischen Gängen. Ursache war der geerbte Außenanker jedes radialen Gangs. Schnittzüge werden jetzt direkt auf Sicherheitshöhe verbunden; kein Außenanker-Umweg zwischen Gängen,Konturen oder Bodenbahnen. Die Bearbeitung startet über ihrer ersten Schnittkontur und endet zurückgezogen an ihrer letzten Kontur. Schnittpunkte,radiale Aufmaßverteilung,volle Wandtiefe und optionaler Federschnitt bleiben erhalten. Simulation und NC verwenden dieselbe Bahn.

**Schlichtbearbeitung nach dem Update neu berechnen.** Bisherige Verbindungs-Caches sind für Vorschau und Export gesperrt.

21 JS-Suiten und Browserprüfung mit echtem CAM bestanden. Regression prüft mehrere radiale Gänge/Federschnitt ohne XY0-/negative Außenanker,unveränderte Konturschnittpunkte,senkrechte Eintritte und sichere Eilgänge. Zehn Update-Baselines mit Originalbackup isoliert geprüft. Benutzertest dieser Korrektur offen; keine Kollisions-/Maschinenfreigabe.

[Update-Quellen](../windows/updates/finishing-direct-2026-12-05/). Entwicklungszweig dev/mach4-post-20261205,nicht im vollständigen Installer0.3.4.
