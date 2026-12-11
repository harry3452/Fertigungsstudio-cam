OEFFENTLICHE VORSCHAU: Keine Maschinentests. Fraes-/Dreh-NC-Export gesperrt. Berechnung und Simulation bleiben nutzbar.

# Linux-Vorschau

[English](README.en.md)

Linux-Port der Windows-Vorschau **0.3.10**. Oberfläche, Design, Strategien,
Bibliotheken, Simulation, Projektformat und Mach4-Ausgabe verwenden dieselben
Quelldateien. Keine separat gepflegte Linux-Oberfläche.

Erstes Ziel: **Ubuntu 24.04 oder neuer, x86_64, glibc mindestens 2.39**.
Andere Distributionen, ARM, echte Grafiktreiber und 3D-Maus separat testen.
Windows-Installation und Windows-Updates bleiben unverändert.

## Starten

[Linux-Vorschau 0.3.10 herunterladen](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.10-linux-preview.20261211). Vollständiges tar.gz entpacken und
CNCPathForgeStudio starten. Optional einmal ./Installieren-Install.sh ausführen;
danach über das Startmenü öffnen. Sprache unter Einstellungen → Sprache.

Python, Qt WebEngine, CAM und STEP/DXF sind enthalten, kein Wine oder Nachladen
von Python-Paketen beim Start. System-Grafik-/Audiobibliotheken müssen vorhanden
sein (BUILD-INFO). Als normaler Benutzer starten; der Starter schaltet die
Chromium-Sandbox nicht ab.

Installation ohne Administratorrechte unter
~/.local/share/cnc-pathforge-studio/versions, atomarer current-Link, getrenntes
profile. XDG_DATA_HOME wird berücksichtigt. Persönliche Projekte bleiben am
gewählten Speicherort. Bibliotheken nicht automatisch betriebssystemübergreifend
synchronisiert; Projekt-/Bibliotheksdateien gezielt übertragen.

## Updates und Entwicklung

Die Updates-Kachel wählt ausschließlich Linux-Pakete aus einem eigenen
Linux-Vorschaukanal. Größe/SHA256 werden geprüft. Installation nach
Speichern/Verwerfen; alte Version und Profil bleiben erhalten.

Linux-Build: requirements-build.txt installieren,
cargo build --locked --offline --release --example preview_server, dann
python linux/build.py --output /absoluter/neuer/ausgabeordner.
GitHub Actions: Linux desktop preview manuell starten.
Gemeinsame Änderungen an windows/CNC-PathForge-Studio.html und modules/ werden
für beide Plattformen gebaut; keine zweite Kopie der Oberfläche bearbeiten.

## Teststand

Nativer Linux-Build und vollständige Pakettests mit CAM/STEP/DXF/Speichern-Verwerfen bestanden, einschließlich unveränderter Paket-Prüfsummen. Sieben Protokoll-/Updateprüfungen und 35 gemeinsame JS-Suiten bestanden. Menschliche Abnahme offen. [Prüfbericht](../docs/linux-release-0.3.10-2026-12-06.md) · [Testplan](TESTING.md). Gleiche CAM-Grenzen wie die Windows-Entwicklungsvorschau; keine Maschinenfreigabe oder allgemeine Kollisionsprüfung.
