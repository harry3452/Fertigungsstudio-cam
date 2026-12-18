# CNC PathForge Studio

Lokaler Entwicklungsstand [0.3.13](docs/release-0.3.13-2026-12-18.md)

**0.3.12 korrigiert die gespiegelte 3D-Ansicht.** Gespeicherte Projekte an einem bekannten Werkstücknullpunkt prüfen und Bahnen neu berechnen. [Details](docs/release-0.3.12-2026-12-14.md)

Bohren und Senken unterstützen die Materialvorschau. Ausgewählte Senkungen bleiben beim Auswählen weiterer Ringe markiert. [Details](docs/countersink-2026-12-12.md)

In 0.3.12 zeigt die Werkzeugauswahl beim Überfahren eine Vorschau. Die 3D-Ansicht und der Materialabtrag zeigen das Schneidenprofil. Fehlt die Auskraglänge, erscheint das Werkzeug in voller Länge. [Details](docs/STATUS.md)

Beim Flächenschruppen eines Flansches aus Rundmaterial berücksichtigt 0.3.12 den runden Rohteilrand. Berechne vorhandene Bahnen nach dem Update neu.

Beim DXF-Import kannst du das Bauteil direkt übernehmen und die STEP-Geometrie später im CAM-Projekt speichern. Die Setup-Ansicht lässt sich unabhängig von der Rohteilform wählen.

[Deutsch](README.md) · [English](README.en.md)

CAM-Entwicklungsvorschau für Windows und Linux mit deutscher/englischer Oberfläche.

![Aktuelle Oberfläche mit Fräsauswahl und STEP-Modell](docs/images/cnc-pathforge-studio-2026-12-11.jpg)

*Entwicklungsstand vom 11.12.2026. Bild zeigt die private Entwickleroberfläche; öffentliche Downloads behalten die NC-Exportsperre. [Aktueller Quellstand](docs/STATUS.md). Die öffentlichen Pakete 0.3.12 enthalten diesen Entwicklungsstand.*

**Keine Maschinentests.** Die öffentliche Vorschau 0.3.12 sperrt den NC-Export dauerhaft; Berechnung, Simulation und nummerierter Prüftext bleiben verfügbar. Keine Freischaltung über Einstellungen.

## Herunterladen und starten

**[Vollständiges Windows-Paket 0.3.12](https://github.com/harry3452/Fertigungsstudio-cam/releases/download/v0.3.12-preview.20261214/CNC-PathForge-Studio-0.3.12-Windows-x64-Full.zip)** · Windows 10/11 x64

[Linux 0.3.12](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.12-linux-preview.20261214) · Ubuntu 24.04 x86_64/glibc 2.39

Vollständig entpacken. Windows: PathForge schließen und **Start-Setup.cmd** ausführen; anschließend aus dem Startmenü starten. Linux: **CNCPathForgeStudio** starten, optional **Installieren-Install.sh** ausführen. Keine Vorversion oder separate Python-/Rust-Installation erforderlich. STEP über den installierten Starter nutzen, nicht über direkt geöffnete HTML. Sprache: **Einstellungen → Sprache**.

Vorhandene öffentliche Installationen: **Updates → Prüfen**. Früher heruntergeladene alte Versionen werden nicht rückwirkend gesperrt; bitte aktualisieren und keine Maschinentests durchführen. Persönliche Entwicklerpakete bleiben getrennt und sind keine öffentlichen Downloads.

Unsignierte Vorschau. Eigene Projekte separat sichern. Neue native Windows-/Linux-Pakete, Installation/Update und Exportsperre automatisiert geprüft; menschliche Maschinen-/Hardwareabnahme bleibt offen. [Release-Nachweise](docs/release-0.3.12-2026-12-14.md).

Am 12.12.2026 hat der Benutzer die Auswahl von Start- und Endkante beim Einstechen und Abstechen in der [lokalen Windows-Vorschau](docs/STATUS.md) bestätigt. Auch der Erhalt der Ansicht beim Wechsel zwischen Bearbeitung und Simulation wurde bestätigt. Der öffentliche Download bleibt unverändert.

## Mitmachen

Softwaretests, Fehlermeldungen, Ideen, Dokumentation, Übersetzungen, Rust-/Geometrie-/UI-Entwicklung und Unterstützung sind willkommen. Programmieren ist keine Voraussetzung.

[Status](docs/STATUS.md) · [Aufgaben](TASKS.md) · [Contributing](CONTRIBUTING.md) · [Sponsor](https://github.com/sponsors/harry3452)
