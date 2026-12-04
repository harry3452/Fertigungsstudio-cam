# Taschen und Inseln: einheitliche Einstellleiste

[English](windows-taschen-inseln-2026-12-03.en.md)

Taschenfraesen mit Inseln: Reiter Werkzeug/Geometrie/Hoehen/Bahnen/Eintauchen, beide Vorschuebe beim Werkzeug und kompakte seitliche Feldhilfen. Taschengrenze und Inselkanten am Modell anklicken; Inseln werden aufgelistet und lassen sich einzeln entfernen. Auswahlstatus und Abbrechen jetzt links, kein Balken mehr ueber dem Modell. Inselberechnung nutzt den vorhandenen Insel-Polygonplaner mit Abstandsvalidierung. Derzeit nur senkrechtes Eintauchen; Rampe/Helix noch nicht freigegeben. Keine 3D-Kollisions- oder Materialfreigabe. Programm schliessen, ZIP ganz entpacken und Update-starten.cmd ausfuehren. Alle vorherigen Updates enthalten. Automatisch geprueft, Benutzertest offen. Kein vollstaendiger Installer.

Inseln waren bereits auswaehlbar; der Ablauf erzeugte jedoch zunaechst eine rechteckige Rust-Bahn und versuchte erst danach Optimierung/Pruefung mit Inseln. Der Inselzweig nutzt jetzt direkt den vorhandenen insel-faehigen Rasterplaner. Inseln sind ausdrueckliche 2D-Sperrbereiche ueber die gesamte Frästiefe, kein automatisch erkanntes 3D-Restmaterial. Geometrie- und Werkzeugabstandspruefungen bleiben verpflichtend. Gespeicherte Auswahlen behalten CAD-IDs und Z. Ungepruefte Rampe/Helix sind deaktiviert und werden vor Berechnung abgewiesen. Aufmass und separate Schlichtbearbeitung sind nicht Teil dieser Aenderung.

Tests: pocket-islands.test.cjs verifies two islands, outside/duplicate rejection and tool-clearance checks. pocket-islands.browser.cjs uses a generated stepped STL, real screen-selected inner boundary at Z11 and two island edges; individually removes/re-adds an island, saves/reopens, calculates a path to Z5 with safe retract Z21, verifies all island clearances and English sidebar help. Selection instructions/Cancel stay in the left dialog. Catalog/inline-script/path-rendering tests pass; screenshots inspected. No private model included; actual installed-user validation pending.

HTML SHA256 5723128c978a75193c9a2c9019a0c0911d76064e238d0ee25de925e34ebb6953. Update: Update-Downloads/CNC-PathForge-Taschen-Inseln-Update.zip.
