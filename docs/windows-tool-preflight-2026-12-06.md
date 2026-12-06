# Werkzeug- und Haltermaßprüfung

[English](windows-tool-preflight-2026-12-06.en.md)

Vor NC: positive Schneiden-/Schaftdurchmesser, Schneiden-/Gesamtlänge und ausdrücklich eingetragene Auskragung (Spitze bis Halterunterkante). Keine Schätzung für vorhandene Werkzeuge: Maß im Werkzeugeditor eintragen, dann neu berechnen. Auskragung mindestens Schneidenlänge und kleiner als Gesamtlänge, damit Einspannlänge bleibt. Maximale Vorschubtiefe konservativ ab Rohteiloberseite muss in die Schneidenlänge passen und unter der Auskragung bleiben. Bereits freigeräumtes Material wird dabei nicht berücksichtigt; dadurch können solche Bearbeitungen gesperrt werden.

Zugeordnete Halter benötigen gültigen Durchmesser/Länge; ohne Zuordnung wird die Halterprüfung ausdrücklich als offen angezeigt. Keine Form-/STEP-Kollisionsprüfung. Simulation positioniert den Halter bei eingetragener Auskragung entsprechend; bei unbekanntem Maß bleibt schematischer Rückfall. Werkzeug-/Halteränderungen machen laufende und gespeicherte Bahnsignaturen ungültig. Alte Bahncaches erfordern Neuberechnung (Engine-Revision); Projekt-/Bibliotheksdaten bleiben erhalten.

32 numerische JS-Suiten bestanden. Browser: echte CAM/Simulation/NC, gespeicherte Bahnen, Ungültigkeit nach Halter-/Auskragungsänderung, Editorfeld/Speichern. Inline-Skripte/Module/DE-EN-Kataloge und isoliertes Updaterbackup geprüft. Benutzerabnahme offen. Öffentlicher Installer bleibt 0.3.6.
