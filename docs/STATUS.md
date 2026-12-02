# Aktueller Stand

[Deutsch](STATUS.md) · [English](STATUS.en.md)

**Stand: 02.12.2026 · Windows-Vorschau 0.3.2**

## Enthalten

- Deutsch/Englisch, Programmeinstellungen und kompakte Feldhilfen.
- STEP-/STL-Import, Rohteil und Nullpunkt am großen Modell bei offener Einstellleiste.
- Werkzeug-/Halterverwaltung mit Bibliotheken und Materialwerten.
- Experimentelles Planen, Konturen, Taschen und Bohren sowie Bahnvorschau und Simulation.
- Automatische oder eigene Plan-Abtragstiefe, Kontur-Z unter der Rohteiloberseite, vollständige Bahnanzeige und seitliche Fehlerkarten.

## Bekannte Grenzen

- Entwicklungsvorschau ohne Maschinenfreigabe; keine geprüfte allgemeine NC-Ausgabe oder verlässliche Kollisionsprüfung.
- STEP-Flächen-/Geometrieauswahl benötigt weitere Praxistests. SpacePilot verbindet sich, steuert die Kamera beim Anwender aber noch nicht.
- 3+2/5-Achs-Bearbeitung, Drehen, Laserschneiden und SolidCraft-Integration sind Ziele, keine fertigen Funktionen.
- Der Installer enthält gepinnte ältere CAM-/STEP-Binärdateien. Ein vollständiger Quell-Neuaufbau bleibt [offen](https://github.com/harry3452/Fertigungsstudio-cam/issues/24).

## Als Nächstes vereinbart

Aufmaß in passenden Schruppstrategien, seitlich und am Boden getrennt. Daraus eine eigene Schlichtbearbeitung mit übernommenen Geometrien und Zielhöhen sowie eigenen Werkzeug-/Schnittwerten erstellen. Noch nicht implementiert; [Aufgaben](../TASKS.md).

## Prüfstand

Die sichtbaren Verbesserungen wurden positiv vom Anwender bewertet. Automatisierte Tests prüfen unter anderem Z-Bezüge, echte CAM-Konturberechnung, STEP-Auswahl, lange Bahnen und Fehlerkarten. ZIP/Installation/Start/STEP/Deinstallation wurden getrennt geprüft; kein Test auf einer sauberen Windows-VM.

[Release-Prüfsummen und Nachweis](../windows/installer/releases/0.3.2-preview.20261202.json) · [Detaillierte Entwicklungsberichte](archive/README.md)
