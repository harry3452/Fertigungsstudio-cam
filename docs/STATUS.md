# Aktueller Stand

[English](STATUS.en.md) · Quellstand: **11.12.2026**

Die öffentlichen Windows-/Linux-Downloadpakete bleiben bei **0.3.9 vom 08.12.2026**. Der aktuelle Quellcode enthält zusätzliche Änderungen; dafür wurde noch kein neues öffentliches Installationspaket veröffentlicht. Öffentlicher NC-Export bleibt gesperrt. [Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-preview.20261208) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.9-linux-preview.20261208).

## Bestätigter Entwicklungsstand

- Kachelmenüs öffnen beim Überfahren; Benutzer bestätigt Funktion am 11.12.2026. Direkte Aktionen bleiben per Klick. [Details](menu-hover-2026-12-11.md).
- Planen, Außenkontur, Taschen mit/ohne Inseln und überwiegendes Schlichten im beschriebenen Gesamtprojekt vom Benutzer als laufend bestätigt. Die Codeanzeige war dabei noch offen.
- Taschenbahnen räumen große Bereiche vor Zwischenräumen; geprüfte Verbindungen, Helix/Rampe/senkrechter Einstieg und Werkzeug-unten-Einstellung vorhanden. [Taschenbahnen](pocket-fronts-2026-12-11.md).
- Modellkantenketten, Brücken über offene Taschen, Modellhöhen statt Rohteilhöhen, STEP-Bodenzuordnung und Fasenschutz korrigiert. Bodenauswahl sowie Tasche→Teilkontur→volle Außenkontur und Verschieben mit beiden Maustasten vom Benutzer bestätigt. [Geometrie](pocket-floor-match-2026-12-11.md) · [Fasen/Navigation](pocket-chamfer-pan-2026-12-11.md).
- Gemeinsamer Abschluss für Setup/Strategien, kleine Symbolreiter, seitliche Hilfen, Fehlernavigation und lokale Diagnose.

## Speichern und Prüfungen

Speichern meldet Bearbeitungs-/Bahnanzahl und fehlende aktuelle Bahnen, prüft den vollständigen Inhalt und zeigt Fehler sichtbar. Bohr-/2D-/3D-Strategiebahnen und Drehvorschauen werden wiederhergestellt. Automatisierte Rückläufe mit 26 zusätzlichen Strategiearten, Fräsquellen+Schlichten, STEP-Daten, Schreibfehlern/Abbruch bestanden. **Benutzerabnahme des vollständigen Speichern/Wiederöffnens bleibt offen**; die gelieferte Datei enthielt nur zwei Bearbeitungen. [Details](project-save-2026-12-11.md).

64 numerische JavaScript-Suiten sowie Syntax und exakte Moduleinbettungen geprüft. Relevante Browser-/Updaternachweise stehen in den verlinkten Berichten. Windows-/POSIX-GitBash-Testupdates isoliert geprüft; native Linux-Abnahme der neuen Änderungen offen. Historische Installerprüfungen beziehen sich auf 0.3.9. [Release-Nachweise](release-0.3.9-2026-12-08.md).

## Offen

Keine Maschinenfreigabe. Kollisionsprüfung bleibt begrenzt; kein vollständiges 5-Achs-/Laser-/Gewinde-NC oder exaktes allgemeines Restmaterialmodell. Feinere Simulationskonturen und kürzere Bahnberechnung sind zurückgestellt. SpacePilot-Navigation, Drehwerkzeuggrafik, weitere Modell-/Geometrieprüfungen sowie vollständiger CAM-/STEP-Quell-Neuaufbau bleiben offen.

[Aktuelles Bild](images/cnc-pathforge-studio-2026-12-11.jpg) · [Aufgaben](../TASKS.md) · [Detailberichte](archive/README.md)
