# Taschenfase schützen und Ansicht verschieben – 11.12.2026

[English](pocket-chamfer-pan-2026-12-11.en.md)

Benutzer bestätigt die Kantenanzeige und erkennt dadurch einen Taschenfehler: Die größere Öffnung oberhalb einer Fase wurde über die gesamte Tiefe extrudiert, wodurch die engere Wand darunter überfräst wurde. Außerdem gewünscht: Verschieben mit linker und rechter Maustaste zusammen, auch in der Simulation. Neuer Teststand automatisiert geprüft; Benutzerabnahme offen.

Modelltaschen prüfen nun triangulierte Querschnitte an relevanten Höhen und dazwischen bis zur nominalen Zieltiefe, einschließlich geplantem Bodenaufmaß. Aus den äußeren Wandkonturen wird eine konservative gemeinsame Innenhülle gebildet. Fräsbahnen, Einstiege, Verbindungen und geerbte Boden-/Wandschlichtbahnen bleiben innerhalb dieser Hülle. Der STEP-Boden kann auch über die kleinere Kontur unter der Fase automatisch erkannt werden. Gespeicherte Schutzhüllen werden vor NC gegen das geladene Modell erneut geprüft. Alte Modelltaschen ohne Nachweis werden vor Ausgabe abgewiesen.

**Modelltaschen und zugehörige Schlichtbahnen neu berechnen.** Der Fasenbereich wird geschützt; an schrägen Flächen darf bewusst Restmaterial stehen bleiben. Diese 2,5D-Taschenstrategie fertigt keine beliebige Fase, Freiformwand oder Hinterschneidung automatisch. Konvexe äußere Taschenquerschnitte vorausgesetzt; nicht eindeutig zuordenbare/zu tiefe/zu komplexe Bereiche werden abgewiesen. Vorhandene explizite Inselwahl bleibt bestehen. Kein vollständiger 3D-Kollisionsnachweis oder Maschinenfreigabe.

Ansicht: links + rechts gedrückt halten und ziehen. Funktioniert bei beiden Druckreihenfolgen in Modell-/Bahnenansicht und Materialsimulation. Rechts allein dreht; mittlere Taste und Umschalt+rechts bleiben zum Verschieben verfügbar. Neu geänderte Panwerte lösen auch während des Ziehens eine Aktualisierung aus.

Prüfung: 59 numerische Suiten. Synthetische Fase/gerade Wand, unveränderte Eingaben, Tiefe unter Modellboden und geändertes Modell abgewiesen, tatsächliche Taschenbahn innerhalb enger Wand, alte ungeprüfte Modellbahn vor Post abgewiesen. Echtes STEP-Testteil: obere Kontur Y103,5, Wand darunter Y104,5 bei X177,5…212,5; 1-mm-Fasenstreifen bleibt im Materialabtrag erhalten, Boden Z15 wird geräumt. Helix, Hintergrundabbruch, M3/M4, Speichern/Wiederöffnen samt Modellnachweis sowie Boden-/Wandschlichten geprüft. Mausereignisse beider Druckreihenfolgen in beiden Ansichten geprüft, ohne unbeabsichtigtes Drehen. Bestehende Insel-/Setup-/Schlichtprüfung bestanden.

Privates Update: Programm schließen, entpacken, Update-starten.cmd ausführen und betroffene Bahnen neu berechnen. Alle bisherigen lokalen Änderungen enthalten; persönlicher NC-Export erhalten. Nicht öffentlich weitergeben. Kein GitHub-Upload, öffentlicher Stand unverändert 0.3.9. Gemeinsame Linux-UI; neue native Linux-Abnahme offen. Lange Bahnberechnung bleibt bis zur abschließenden Systemoptimierung offen.
