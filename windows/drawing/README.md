# DXF zu Volumenkörper

[English](README.en.md)

Optionales lokales Windows-Modul: eine geschlossene DXF-Ansicht plus eingegebene Dicke wird zum STEP-BRep-Körper. Keine KI, keine Foto-/PDF-Erkennung, keine semantische Bemaßungsauswertung. Innenkonturen sind Durchbrüche; keine Sacklöcher oder Taschen.

Die Geometrie stammt aus dem bereitgestellten Test 0.1. GUI abgetrennt, begrenzte JSON-Schnittstelle ergänzt. Quellcode: drawing_geometry.py, drawing_cli.py. Oberfläche: ../modules/drawing-workbench.js. Die lokale Brücke startet ausschließlich tools/drawing/python.exe mit festem Helper und temporären Ein-/Ausgabedateien, maximal 45 Sekunden; kein System-Python und keine Downloads beim Benutzen.

Vorschau verändert das vorhandene Projekt nicht. Übernehmen lädt den erzeugten STEP über die vorhandene STEP-Komponente; Original-STEP, Topologie und Speichern verwenden den vorhandenen Projektablauf. Diese Version speichert das Ergebnis als STEP, noch keine nachträglich editierbare DXF-Extrusionshistorie.

## Bauen und prüfen

Build-Runtime.ps1 -OutputDirectory <neuer Ordner> lädt den gepinnten Python-Build und installiert requirements-lock.txt. Das ist ein Entwickler-Build mit Internetzugriff, kein Installationsschritt für Anwender. Abhängigkeiten/Lizenzen und exakten OCCT-Quellverweis im Paket mitliefern. Native Laufzeit nicht ins Quellcode-Git einchecken.

Geometrietests: python test_drawing.py; Protokolltests: python test_protocol.py. Das eingebettete Python benötigt den Modulordner in sys.path oder beide Testmodule neben den Helpern.

Installer optional mit -DrawingRuntimeDir <gebauter Laufzeitordner> ergänzen. Der lokale Test-Updater enthält die fertige portable Laufzeit und ersetzt HTML/Brücke erst nach Prüfung und Zwischenspeicherung; Vorgängerdateien werden gesichert. Er verändert keine Bibliotheken oder Benutzerprojekte.

Windows-Prüfung: 8 Geometrietests, 3 Protokolltests und Browser mit echter Brücke/CAD/STEP erfolgreich; Vorschau, normale Mausnavigation, Abbrechen ohne Projektänderung, Übernehmen 80×50×5 mm samt CAD-Topologie und Origin-Schutz. Test in der installierten Benutzeranwendung noch offen.
