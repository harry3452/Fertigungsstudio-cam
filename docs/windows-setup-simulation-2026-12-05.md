# Gesamtes Setup simulieren · 05.12.2026

[English](windows-setup-simulation-2026-12-05.en.md)

Benutzer meldet: Gesamtes Setup startet nicht. Reproduziert: Plan-Schlichtquelle wird fälschlich als fehlend gemeldet; gemischte Sicherheitshöhen verursachen eine ungültige Eilganghöhe. Zusätzlich wurden reine Taschen-Wandschlichtgänge wegen ihrer Kontur-Bahnkennung nicht dem Taschen-Baumeintrag zugeordnet.

Korrigiert im gemeinsamen Modul operation-simulation.js: gleiche Quellenprüfung wie im Schlichtdialog, Zuordnung über Schlicht-Quellkennung, gemeinsame höchste Sicherheitsebene für Luftfahrten. Schnittkoordinaten unterhalb der ursprünglichen Sicherheitsebene bleiben erhalten. Werkzeug-/Vorschubdaten je Bewegung, Reihenfolge und neu transformierte WCS-Koordinaten bleiben erhalten. Die Bahnvalidierung wird nicht abgeschwächt. Fehlende/veraltete Berechnungen und Schlichten vor Quelle werden weiter abgewiesen; Fehlerkarte DE/EN statt nur Statuszeile.

Automatisiert bestanden: standard-finishing.browser.cjs mit echtem CAM-Dienst – sechs gemischte Bearbeitungen, Planen/Konturen/Taschen samt Schlichten, verschiedene Sicherheitshöhen, echtes Setup-Sim-Bedienelement, reine Taschen-Wände, eigener Fräser/Vorschub, WCS, sichere Eilgänge und erhaltene Endtiefen. Negative Fälle: unberechnet, veraltete Quelle, falsche Reihenfolge; englische Fehlerkarte. finishing.browser.cjs für parallele UND trochoidale Quellen einschließlich Setup und Hilfen bestanden. Der Hilfetest schließt jetzt zuerst die absichtlich angezeigte Fehlerkarte.

Updatequellen: windows/updates/setup-simulation-2026-12-05; lokale ZIP: Update-Downloads/CNC-PathForge-Setup-Simulation-Update.zip. Enthält vorige Ansichts-/Aufmaßänderungen. Nach Neustart alle Bahnen berechnen, ggf. Schlichtquelle neu übernehmen, dann Setup > Sim. Benutzerinstallation nicht automatisch verändert; Benutzertest der Setup-Korrektur am 05.12.2026 als funktionierend bestätigt. Keine Erweiterung bestehender Geometrie-, Mengen-, Kollisions- oder NC-Grenzen.

Entpackte finale ZIP gegen Projektwechsel-, Aufmaß- und Ansichtsstand geprüft: Payload und Originalbackup-Hashes exakt. Sprachschlüssel/Einbettung sowie Fehlerübersetzung und Dokumentationslinks stimmen. 58 Skripte parsebar.

## Benutzerrückmeldung

Am 05.12.2026 bestätigt der Benutzer ausdrücklich: Die gesamte Setup-Simulation funktioniert. Bestätigt ist die Korrektur im verwendeten Projekt; die einzelnen Testfälle oben bleiben gesonderte automatisierte Nachweise. Andere neue Funktionen sind durch diese Rückmeldung nicht zusätzlich bestätigt.
