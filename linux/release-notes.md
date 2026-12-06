# CNC PathForge Studio 0.3.7 – Linux-Vorschau / Linux preview

## Deutsch

Erstes vollständiges Linux-Testpaket auf dem Funktions- und Oberflächenstand der
Windows-Vorschau 0.3.7. HTML, Design, Strategien und Projektformat werden aus
denselben Quellen gebaut. CAM, Qt/Python und STEP-/DXF-Laufzeiten sind enthalten.

Ziel: Ubuntu 24.04 oder neuer, x86_64, glibc mindestens 2.39. Archiv vollständig
entpacken und CNCPathForgeStudio starten. Optional ./Installieren-Install.sh für
Installation ohne Administratorrechte und Startmenüeintrag. Kein Wine nötig.
Systembibliotheken für Grafik/Audio und unterstützte Chromium-Sandboxumgebung
werden benötigt; andere Distributionen/ARM sind noch nicht freigegeben.

Automatisch auf Linux geprüft: native Oberfläche, gleicher HTML-Prüfcode wie
Windows, CAM, STEP mit Topologie, DXF-Volumen mit Loch und Laser-DXF,
Herkunftsschutz, Speicherrückfrage mit Verwerfen eines synthetischen Testprojekts, Dienstende und
unveränderte Paketdateien. Menschlicher Test auf einem echten Linux-Arbeitsplatz
steht ausdrücklich aus (Grafiktreiber, Wayland/X11, Dateidialoge, 3D-Maus,
Speichern/Verwerfen und spätere Updateinstallation). Entwicklungsvorschau,
keine Maschinenfreigabe/allgemeine Kollisionsprüfung; 26 experimentelle
Strategien bleiben ohne NC. Windows-Pakete werden nicht verändert.

Gemeinsame Anleitung/Prüfplan: linux/README.md und linux/TESTING.md im Repository.
Bitte Fehler/Ideen über die vorhandenen Programm-Buttons mit Linux-Version und
nachvollziehbaren Schritten melden. Persönliche Projekte separat sichern.

## English

First complete Linux test package matching the feature/UI baseline of Windows
preview 0.3.7. HTML, design, strategies and project format build from the same
sources. CAM, Qt/Python and STEP/DXF runtimes are bundled.

Target: Ubuntu 24.04 or newer, x86_64, glibc at least 2.39. Extract the entire
archive and launch CNCPathForgeStudio. Optionally run ./Installieren-Install.sh
for per-user installation and an application-menu entry. No Wine required.
System graphics/audio libraries and a supported Chromium sandbox environment
are required. Other distributions/ARM are not yet approved.

Automated Linux checks: native UI, identical HTML digest to Windows, CAM,
STEP topology, solid DXF with a hole and laser DXF, origin restrictions,
save/discard close protection, service shutdown and immutable payload. Human acceptance
on a real Linux workstation remains explicitly pending (graphics drivers,
Wayland/X11, file dialogs, 3D mouse, save/discard and later update installation).
Development preview, no machining approval/general collision certification;
26 experimental strategies remain excluded from NC. Windows packages unchanged.

Guide/test plan: linux/README.en.md and linux/TESTING.en.md in the repository.
Please use the in-app bug/idea buttons and include Linux version and reproducible
steps. Back up personal projects separately.
