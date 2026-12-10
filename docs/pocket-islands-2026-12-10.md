# Taschen mit Inseln – lokales Testupdate 10.12.2026

[English](pocket-islands-2026-12-10.en.md)

Fehlerbild vom Benutzer: fehlende/zerstückelte Taschenbahnen und Reststreifen an drei Inseln. Benutzerrückmeldung am 10.12.: „ok so ist besser“ – Verbesserung bestätigt, keine vollständige Strategie-/Maschinenabnahme. Kein Upload.

Korrigiert: genaue horizontale Schnitte mit der vollständigen Fräserhülle statt punktweise Rasterabtastung. Alle freien Abschnitte einer Zeile bleiben erhalten und laufen in gleicher Richtung; die nächste Zeile wechselt die Richtung. Der bisherige Übergang am rechten Ende konnte gültige Abschnitte verwerfen.

Nach der Flächenräumung werden Taschenwand und alle konvexen Inselränder pro Tiefenlage vollständig nachgefahren. Abgerundete Außenversätze werden unabhängig gegen alle Wände und Inseln mit vollem Fräserradius geprüft. Die gewählte Eintauchart gilt auch für die Randumläufe. Werkzeug unten halten ist weiterhin ein eigener Schalter unter Bahnen; ohne freien geprüften Weg und beim Tiefenwechsel bleibt der Sicherheitsrückzug. Seitliches Aufmaß bleibt berücksichtigt.

Prüfung: 52 numerische Suiten, darunter drei unterschiedlich gerundete Inseln, alle vier freien Korridore, 8303 unabhängig geprüfte erreichbare Bodenpunkte, vollständige Inselrandabdeckung, umgekehrte Konturrichtung, Eintauchrampen und Inselumfahrungen. Browserprüfung mit realem PathForge_25D_V2.step: drei Inselkanten per Maus gewählt, Berechnung, Mach4-Prüfung, Projekt mit Modell und Bahnen gespeichert. Zusätzlich bisheriger Zwei-Inseln-Ablauf mit Speichern/Wiederöffnen und DE/EN geprüft.

Grenzen: keine allgemeine Offset-Engine für beliebig konkave Inseln/eng kollidierende Versatzkonturen; solche Inselumläufe werden abgewiesen, keine stillschweigende unvollständige Ausgabe. Materialsimulation bleibt eine angenäherte Rasterdarstellung; die Änderung glättet nicht beliebige Modellgeometrie. Keine Maschinen-/Kollisionsfreigabe. Gemeinsame Windows-/Linux-UI, neue native Linux-Abnahme offen.

Privates ZIP: Programm schließen, entpacken und Update-starten.cmd ausführen. Bekannte Vorgänger werden geprüft und gesichert. Benutzerinstallation hier nicht verändert; persönlicher NC-Export bleibt erhalten. Nicht öffentlich weitergeben.

Materialabtrag zusätzlich geprüft: alle vier Bodenkorridore erreichen Ziel-Z, alle drei Inselzentren behalten Material. Sichtprüfung: Reststreifen im Testteil nicht mehr vorhanden. Screenshot und gespeichertes Projekt: lokale-daten/milling-regions-browser-1796876605965.
