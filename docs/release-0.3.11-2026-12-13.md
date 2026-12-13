# CNC PathForge Studio 0.3.11 · 13.12.2026

[Deutsch](release-0.3.11-2026-12-13.md) · [English](release-0.3.11-2026-12-13.en.md)

## Deutsch

Diese Vorschau ist ausschließlich für Softwaretests vorgesehen. Keine Maschinentests. Der NC-Export bleibt in den öffentlichen Paketen gesperrt.

- Rundmaterial beim Planfräsen, Flächenschruppen und Schlichten. Im Setup lässt sich die Ansicht für Fräsen oder Drehen unabhängig vom Rohteil wählen.
- STEP-Kanten und Außenrundungen auswählen, Start- und Zielhöhe festlegen und den Sollkontakt beim Abzeilen prüfen.
- Erweiterte Bohr-, Fräs-, Dreh- und Laserstrategien. Die Werkzeugauswahl zeigt beim Überfahren eine Vorschau. Die Simulation zeigt Schneidenprofile und den Materialabtrag.
- DXF-Bauteile direkt übernehmen und die STEP-Geometrie im CAM-Projekt speichern.

Projekte vor dem Update separat sichern. Vorhandene Bahnen neu berechnen. Werkzeugdarstellung und Simulation sind Näherungen. Eine vollständige Kollisionsprüfung fehlt.

## Downloads und Prüfungen

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.11-preview.20261213) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.11-linux-preview.20261213)

Beide Pakete verwenden dieselbe Oberfläche. Alle 76 gemeinsamen Testreihen bestanden. Die automatisierten Windows-Tests umfassten Neuinstallation, Update von 0.3.10 und Deinstallation mit Erhalt eines Testprojekts. Linux bestand die nativen Desktoptests. Beide Updater aus 0.3.10 erkannten das passende Paket samt Prüfsumme. Der Anwender bestätigte den Windows-Entwicklungsstand im eigenen Arbeitsablauf. Öffentliche Pakete sperren den NC-Export. Keine Maschinentests.

[Windows JSON](../windows/installer/releases/0.3.11-preview.20261213.json) · [Linux JSON](../linux/releases/0.3.11-preview.20261213.json) · [Linux CI](https://github.com/harry3452/Fertigungsstudio-cam/actions/runs/49125882488)
