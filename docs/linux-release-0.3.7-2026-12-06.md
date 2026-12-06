# Linux-Vorschau 0.3.7

[English](linux-release-0.3.7-2026-12-06.en.md)

[Linux-Testpaket](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.7-linux-preview.20261206) für Ubuntu 24.04 oder neuer, x86_64 / glibc mindestens 2.39. Archiv vollständig entpacken und CNCPathForgeStudio starten; optional Installieren-Install.sh für Startmenü/per-user-Installation ohne Administratorrechte.

Dieselbe HTML-Oberfläche wie Windows 0.3.7 (SHA256 4cea28da808137f517952060a49ef0aca81ccd173d2ab0b7d9d379f4b9702e85), gemeinsam gepflegte Strategien, Simulation, Projektformat und Mach4-Ausgabe. Python/Qt, nativer Rust-CAM-Dienst und STEP-/DXF-Laufzeiten enthalten. Kein Wine und keine Abhängigkeitsdownloads beim Start. System-Grafik-/Audiobibliotheken und eine unterstützte Chromium-Sandboxumgebung sind erforderlich.

Automatisiert auf echtem Linux-Buildrechner geprüft: 53 Rust-Tests, sieben Protokoll-/Updateprüfungen, nativer Start vor Paketierung sowie vollständiges eingefrorenes Paket mit CAM, STEP-Topologie, DXF-Volumen mit Loch und Laser-DXF. Speicherrückfrage/Verwerfen eines synthetischen Testprojekts, Herkunftsschutz, Dienstende und alle Paket-Prüfsummen nach Importen bestanden. 35 gemeinsame JS-Suiten vor Veröffentlichung bestanden. Lokaler Vergleich: sechs CAM-Fälle exakt identisch mit veröffentlichtem Windows-Kern; STEP-Geometrie/Topologie/IDs/Meshwerte identisch, nur erklärender Metadatenhinweis anders formuliert.

Build: cb5f73bc481cba154b1165a0201ee49e1e3fb8c4; [nativer Prüflauf](https://github.com/harry3452/Fertigungsstudio-cam/actions/runs/47670442933). Öffentliche Paketgröße/Hashes und Metadaten geprüft. Der Windows-Updater bleibt im Windows-Kanal. Die echte öffentliche Linux-Updateauswahl erkennt das passende Linux-Paket mit korrektem SHA256. Linux installiert neue Versionen atomar mit separatem Profil und behält die vorherige Version.

Menschliche Linux-Abnahme offen: Grafiktreiber, Wayland/X11, Dateidialoge, 3D-Maus und tatsächliches Folgeversionsupdate. CI testet headless und setzt nur dort Sandbox-Deaktivierung; der ausgelieferte Starter setzt sie nicht. Keine allgemeine Linux-/ARM-/Distributionsfreigabe. Gleiche CAM-Grenzen wie Windows: Entwicklungsvorschau, keine Maschinenfreigabe oder allgemeine Kollisionsprüfung; 26 experimentelle Strategien bleiben ohne NC.

[Anleitung](../linux/README.md) · [Prüfplan](../linux/TESTING.md). Persönliche Projekte separat sichern.
