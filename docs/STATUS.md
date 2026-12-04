# Aktueller Stand

[Deutsch](STATUS.md) · [English](STATUS.en.md)

**Stand: 04.12.2026 · Windows-Vorschau 0.3.3**

## Enthalten

- Deutsch/Englisch, Programmeinstellungen und kompakte Feldhilfen.
- STEP-/STL-Import, Rohteil und Nullpunkt am großen Modell bei offener Einstellleiste.
- Werkzeug-/Halterverwaltung mit Bibliotheken und Materialwerten.
- Experimentelles Planen, Konturen, Taschen und Bohren sowie Bahnvorschau und Simulation.
- Automatische oder eigene Plan-Abtragstiefe, Kontur-Z unter der Rohteiloberseite, vollständige Bahnanzeige und seitliche Fehlerkarten.

## Bestaetigte Simulation

Der Anwender hat die Materialsimulation am 04.12.2026 bestaetigt: geglaettetes Restmaterial, getrennt schaltbarer Fraeser/Halter, Drehen, Zoom am Mauszeiger, Verschieben und erhaltener Blick waehrend der Wiedergabe. Der eigene Simulationsstand wurde nochmals mit WebGL und Canvas geprueft. Geometrie/Abtragswerte unveraendert; angenaeherte 2,5D-Darstellung, keine Kollisionsfreigabe. Neue Taschen-/Insel- und DXF-Arbeiten bleiben separat auf einem Entwicklungszweig und im Benutzertest offen.

## Bekannte Grenzen

- Entwicklungsvorschau ohne Maschinenfreigabe; keine geprüfte allgemeine NC-Ausgabe oder verlässliche Kollisionsprüfung.
- STEP-Flächen-/Geometrieauswahl benötigt weitere Praxistests. SpacePilot verbindet sich, steuert die Kamera beim Anwender aber noch nicht.
- 3+2/5-Achs-Bearbeitung, Drehen, Laserschneiden und SolidCraft-Integration sind Ziele, keine fertigen Funktionen.
- Der Installer enthält gepinnte ältere CAM-/STEP-Binärdateien. Ein vollständiger Quell-Neuaufbau bleibt [offen](https://github.com/harry3452/Fertigungsstudio-cam/issues/24).

## Als Nächstes vereinbart

Aufmaß in passenden Schruppstrategien, seitlich und am Boden getrennt. Daraus eine eigene Schlichtbearbeitung mit übernommenen Geometrien und Zielhöhen sowie eigenen Werkzeug-/Schnittwerten erstellen. Noch nicht implementiert; [Aufgaben](../TASKS.md).

## Prüfstand

Die sichtbaren Verbesserungen wurden positiv vom Anwender bewertet. Automatisierte Tests prüfen unter anderem Z-Bezüge, echte CAM-Konturberechnung, STEP-Auswahl, lange Bahnen und Fehlerkarten. ZIP/Installation/Start/STEP/Deinstallation wurden getrennt geprüft; kein Test auf einer sauberen Windows-VM.

[Release-Prüfsummen und Nachweis](../windows/installer/releases/0.3.3-preview.20261204.json) · [Detaillierte Entwicklungsberichte](archive/README.md)
