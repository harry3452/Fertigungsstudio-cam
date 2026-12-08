# CNC PathForge Studio

[Deutsch](README.md) · [English](README.en.md)

**Keine Maschinentests:** Der aktuelle Entwicklungsquellcode sperrt den NC-Export für Fräsen und Drehen. Berechnung, Simulation und nummerierte Textvorschau bleiben verfügbar. Keine Freigabe über Einstellungen. Bereits veröffentlichte 0.3.8-Downloads enthalten diese Sperre noch nicht. [Details](docs/preview-lock-2026-12-08.md).

Persönliche Entwicklerpakete behalten den NC-Export für Software-/Postprozessortests und sind von der gesperrten Weitergabeversion getrennt. [Build-Varianten](docs/ui-build-variants-2026-12-08.md).

CAM-Entwicklungsvorschau für Windows und Linux mit deutscher und englischer Oberfläche.

## Herunterladen und starten

**[Vollständiges Windows-Paket 0.3.8](https://github.com/harry3452/Fertigungsstudio-cam/releases/download/v0.3.8-preview.20261207/CNC-PathForge-Studio-0.3.8-Windows-x64-Full.zip)** · Windows 10/11, 64 Bit · CAM, STEP und DXF enthalten.

1. ZIP vollständig entpacken und laufendes PathForge schließen.
2. **Start-Setup.cmd** ausführen.
3. Installierte Anwendung im Windows-Startmenü öffnen. Sprache unter **Einstellungen → Sprache**.

Keine Vorversion, separate Python-Installation oder Einzelupdates erforderlich. Die HTML aus dem GitHub-Quellcode-ZIP nicht direkt im Browser öffnen. Eigene Projekte separat sichern.

**[Linux-Vorschau 0.3.8](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.8-linux-preview.20261207)** · Ubuntu 24.04+, x86_64 · gleiche Oberfläche/CAM-Quellen · [Anleitung](linux/README.md). Menschliche Linux-Abnahme offen.

## Stand und Grenzen

Werkzeugbibliotheken, Modell-/Rohteilsetup, bisherige Fräs-/Bohrverfahren und Mach4-Testpost; zusätzlich 26 experimentelle Bohr-/Fräs-/3D-/Drehvorschauen, einstellbares Wirbelfräsen und Strategiebilder. Die Kacheldarstellung ist vom Benutzer bestätigt.

**Entwicklungsvorschau, keine Maschinenfreigabe.** Alle 26 neuen Strategien sind von NC-Ausgabe ausgeschlossen und benötigen weitere Benutzertests. Kein allgemeiner Halter-/Spannmittelkollisionsnachweis oder fertiges 3+2/5-Achs-/Laser-CAM. [Aktueller Stand](docs/STATUS.md) · [Releasehinweise](windows/installer/release-notes.md).

Updates werden ab dieser Version im Programm angezeigt und per Klick installiert. **Fehler melden** und **Idee / Verbesserung** öffnen GitHub-Formulare. Grafische Werkzeugwahl und Laser-DXF sind enthalten.

Neu in 0.3.8: Zylinderrohteil, runde Anzeige/Materialabtrag, echte 3D-Bereiche/Aussparungen, XY-/Z-Aufmaß, geprüfte Schrupp-Einstiege und theoretischer Schlichtabstand. [Prüfumfang und offene Praxistests](docs/STATUS.md).

## Mitmachen

[Aufgaben](TASKS.md) · [Beitragsregeln](CONTRIBUTING.md) · [Fehler und Ideen](https://github.com/harry3452/Fertigungsstudio-cam/issues) · [Projekt unterstützen](https://github.com/sponsors/harry3452)

[Dokumentation](docs/README.md) · [Entwicklungsberichte](docs/archive/README.md) · [Apache-2.0](LICENSE)
