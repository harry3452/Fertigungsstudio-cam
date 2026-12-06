# CNC PathForge Studio

[Deutsch](README.md) · [English](README.en.md)

Ein CAM-Projekt mit deutscher und englischer Oberfläche für Windows.

## Herunterladen und starten

**[Vollständige Windows-ZIP 0.3.4 herunterladen](https://github.com/harry3452/Fertigungsstudio-cam/releases/download/v0.3.4-preview.20261205/CNC-PathForge-Studio-0.3.4-Windows-x64-Full.zip)** · Windows 10/11, 64 Bit · etwa 725 MB · CAM, STEP und DXF enthalten

1. ZIP vollständig entpacken.
2. Laufendes Programm schließen und **Start-Setup.cmd** ausführen.
3. Installierte Anwendung im Windows-Startmenü öffnen.

CAM und STEP-Komponente sind enthalten. Keine Einzelupdates nötig. Die HTML-Datei aus dem Quellcode-ZIP nicht direkt im Browser starten. Sprache: **Einstellungen → Sprache**.

## Aktueller Stand

Rohteil und Nullpunkt direkt am Modell einstellen, Werkzeuge verwalten, Planen/Konturen/Taschen/Bohren erproben und berechnete Bahnen anzeigen.

**Entwicklungsvorschau:** Bekannte Grenzen bestehen; keine Freigabe für reale CNC-Bearbeitung. Installer 0.3.4 enthält den früheren Release-Stand; neuere Erweiterungen liegen auf dem Entwicklungszweig. [Stand und Grenzen](docs/STATUS.md).

Auf dev/mach4-post-20261205 ist ein erster [Mach4-Testpost für Fräsen, Bohren und Setups mit einem Werkzeug](docs/windows-mach4-strategies-2026-12-05.md) vorbereitet. Zusätzlich sind [kategorisierte Standardwerkzeuge](docs/windows-tool-categories-2026-12-05.md) mit [technischen Zeichnungen](docs/windows-tool-drawings-2026-12-05.md) und Schnittwertrechner zum Test vorbereitet. Noch nicht im obigen Installer 0.3.4; Anwender- und Maschinenprüfung offen.

Schlichten mit voller Wandtiefe und Federschnitt; NC-Endfahrt nach Z-Rückzug zu Werkstück-XY0. [Teststand](docs/windows-mach4-final-xy0-2026-12-05.md).

Neu auf dem Entwicklungszweig: [26 zusätzliche Strategievorschauen](docs/windows-local-strategies-2026-12-05.md), einstellbares Wirbelfräsen und die bestätigte Kacheldarstellung. Neue Strategien bleiben ohne NC-Ausgabe; Benutzertests offen. Das [kumulative Testupdate](windows/updates/ribbon-label-fit-2026-12-06/) ergänzt eine vorhandene Installation.

## Mitmachen

[Aufgaben](TASKS.md) · [Beiträge](CONTRIBUTING.md) · [Fehler und Ideen](https://github.com/harry3452/Fertigungsstudio-cam/issues) · [Projekt unterstützen](https://github.com/sponsors/harry3452)

[Dokumentation](docs/README.md) · [Entwicklungsberichte und Archiv](docs/archive/README.md) · [Apache-2.0-Lizenz](LICENSE)

Simulationsdarstellung und Navigation am 04.12.2026 vom Anwender bestaetigt. Neue Taschen-/Insel- und DXF-Erweiterungen bleiben auf dem Entwicklungszweig.
