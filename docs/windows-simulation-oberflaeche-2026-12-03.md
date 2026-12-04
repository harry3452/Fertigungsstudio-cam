# Materialsimulation: Konturoberflaeche und Werkzeug

[English](windows-simulation-oberflaeche-2026-12-03.en.md)

Materialabtrag: konturgeglaettete Oberflaeche statt sichtbarer Rasterrechtecke. Fraeser und Halter getrennt ein-/ausblendbar; Position folgt der Wiedergabe. Gespeicherte Werkzeug- und Haltermasse werden verwendet, sonst eine vereinfachte Ersatzform. STEP-Haltergeometrie wird hier noch nicht gezeichnet. Numerische Abtragswerte und Werkzeugbahnen bleiben unveraendert. Darstellung bleibt eine angenaeherte 2,5D-Hoehenkarte; keine Kollisionspruefung. Enthaelt auch das noch nicht vom Benutzer getestete Taschen-/Inselupdate. Beide Aenderungen sind fuer den Benutzertest vorbereitet. Programm schliessen, ZIP ganz entpacken und Update-starten.cmd ausfuehren. Kein vollstaendiger Installer.

Die Anzeige rekonstruiert Konturen zwischen Hoehenproben mit Marching-Triangles und geglaetteten Wandnormalen. Waagerechte Z-Stufen bleiben erhalten. Flache Innenbereiche werden zusammengefasst, das GPU-Rohteilnetz bei unveraenderter Wiedergabeposition zwischengespeichert. Dies verbessert die Zellgrenzen, ist aber keine exakte Volumensimulation. Numerisches Restmaterial und Messwerte bleiben unveraendert. Konturen bleiben bei der gewaehlten Aufloesung angenaehert; Details kleiner als eine Zelle koennen verloren gehen. Werkzeug/Halter werden als geglaettete Zylinder aus Bibliotheksmassen dargestellt: Schneiden-/Gesamtlaenge, Schaftdurchmesser und zugewiesener Halterdurchmesser/-laenge. Keine exakte Schneiden- oder STEP-Kollisionsgeometrie. Werkzeugwechsel in Gesamtbahnen und Zwischenpositionen innerhalb einer Bewegung werden beruecksichtigt.

Pruefungen: material-surface.test.cjs (round boundary, island, valid normals, unchanged height data, fractional positions, tool changes and holder dimensions); material-surface.browser.cjs (actual removal, WebGL drawing, separate visibility, unchanged metrics/path, playback, English controls, no uncaught errors). Screenshot inspected. Existing pocket, path-rendering and language checks pass. Simulation in der installierten Benutzeranwendung am 04.12.2026 bestaetigt.

HTML SHA256 79263aece62b3ce221f97866c6d66388de5423bb4a37f98e1b5b02b9390cfb0f. Update: Update-Downloads/CNC-PathForge-Simulation-Update.zip.

Releaseumfang: Nur die bestaetigte Simulation wird nach main/0.3.3 uebernommen. Fruehere gemeinsame lokale ZIPs enthielten auch experimentelle Taschenaenderungen; diese sind von der Bestaetigung nicht umfasst.
