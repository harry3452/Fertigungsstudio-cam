# Körperhafte Werkzeugvorschau und Profilsegmente

[English](windows-tool-body-editor-2026-12-06.en.md)

Ersetzt die abgelehnte Strichgrafik-Überarbeitung durch senkrechte schattierte Gesamtansicht und typabhängige Reiter. Gemeinsames portables SVG-Modul tool-body-preview.js ohne Windows-Abhängigkeit. Werkzeugproportionen, Bohrerspitze/Kugel/Kegel/Eckenradius, vereinfachte Schneiden und saubere Drehplatte. Keine Schraubendetails. Radius und Einstellwinkel beeinflussen die schematische Platte; keine herstellergetreue Halter-/Plattenpassung zugesichert.

Optionale Arrays shaftSegments und holderSegments je Werkzeug: height, lowerDiameter, upperDiameter, von unten nach oben, maximal32 Einträge. Schaftkontur beginnt oberhalb der Schneidenlänge und muss in Gesamtlänge passen. Eigene Halterkontur überschreibt nur dieses Werkzeug, nicht die zentrale Bibliothek. Profiländerungen machen Bahnen über vorhandene Werkzeugsignaturen ungültig. Projekt-/Bibliotheksspeicherung erhält Felder.

Halter-API liefert Durchmesser-/Längenhülle für bisherige Simulation/Prüfung. Detailprofile derzeit nur im Editor; Simulation weiterhin vereinfacht, keine Segment-/STEP-Kollisionen. Alte Projekte weiter lesbar; ältere Programme stellen neue Profile nicht dar.

34 numerische JS-Suiten bestanden. Browser: echte CAM/Simulation/NC plus Reiter, Sofortform, Speichersperre, Segmentvorschau/Speichern/Projektpersistenz; sieben Drehplattenformen und englische Reiter. Screenshots visuell geprüft. Inline/Module/Kataloge und isolierter Updater geprüft. Benutzerabnahme offen. Öffentlicher Installer0.3.6 unverändert.
