# 3D-Frässtrategien: Bereiche, Aufmaß und Bahnführung

Historischer Entwicklungsstand; inzwischen in [Windows/Linux 0.3.8 veröffentlicht](release-0.3.8-2026-12-07.md). Aktuelle native Prüfungen und offene Praxistests stehen im Releasebericht.

[English](milling-regions-2026-12-06.en.md)

Der spätere Ausbau ergänzt [geprüfte Einstiege, Rautiefenabstand und v10](milling-entry-quality-2026-12-06.md); das Testupdate ist kumulativ.

Entwicklungsstand vom 06.12.2026 auf feat/milling-regions-20261206. Erster Ausbau der vorhandenen sieben 3D-Verfahren: Parallel, Kreuz, Radial, Spiral, Ebenenschruppen, Wasserlinie und Restmaterial. Noch kein neuer öffentlicher Vollinstaller; Windows/Linux 0.3.7 bleiben veröffentlicht.

## Neu

- Gewählte Polygonkontur begrenzt den Bearbeitungsbereich tatsächlich, auch konkav; nicht mehr nur ihr Rechteck. Die auswählbaren CAD-Kurven bleiben die vorhandenen angenäherten Polylinien.
- Bis 32 direkt am Modell wählbare Aussparungen, einzeln entfernbar. Sie bleiben über alle Höhen ausgespart. Aufbauten werden unabhängig davon aus dem gesamten Modell geschützt.
- Begrenzungsbezug ganzer Fräser oder Werkzeugmitte. Ganzer Fräser hält Radius plus XY-Aufmaß von den Polygonkanten fern; Werkzeugmitte erlaubt Schneidenüberstand. Sicherheitshöhen verbinden getrennte Bereiche.
- Getrenntes Aufmaß in XY und Z. XY erweitert die geschützte obere Modellhülle seitlich; kein konstantes Normalenaufmaß einer Freiformfläche.
- Parallel/Kreuz/Ebenenschruppen/Rest: beliebiger XY-Bahnwinkel und Einweg/Zickzack. Keine pauschale Gleichlaufzusage für eine ganze Freiformfläche.
- Gleiche linke Einstellungen und Hauptmodellauswahl; seitliche Hilfen, DE/EN. Nicht verwendete Höhen-/Bahnfelder werden ausgeblendet.

Zusätzlich eine vorhandene Blockade behoben: Die Werkzeugwahl schrieb denselben disabled-Zustand wiederholt in einen beobachteten Button. Beim Sperren der Eingaben für einen Worker entstand eine Microtask-Schleife. Der Zustand wird jetzt nur bei tatsächlicher Änderung geschrieben; alte und neue Strategien lassen sich berechnen/abbrechen.

## Projekte und Auslieferung

Neue 3D-Projekte verwenden Format v9. Ältere Programme sollen sie ablehnen, statt neue Konturen/Aussparungen still zu ignorieren. Normale Projekte bleiben v6/v7/v8; der neue Stand liest weiterhin ältere Formate. Abgeleitete Bahnen werden nach der Engine-Änderung neu berechnet. Für neue 3D-Projekte benötigen Windows UND Linux denselben neuen Stand.

Testupdate: Update-Downloads/CNC-PathForge-Fraesstrategien-3D-Testupdate.zip im lokalen Arbeitsordner. Windows: schließen, vollständig entpacken, Update-starten.cmd. Linux: schließen, sh Update-Linux.sh; bei portablem Paket den Programmordner als Argument angeben. Beide prüfen Ausgangs-/Zielhash, sichern die bisherige HTML und ersetzen nur die gemeinsame Oberfläche. Persönliche Dateien/Bibliotheken werden nicht kopiert. Die laufende Benutzerinstallation wurde nicht verändert.

## Prüfung und Grenzen

36 numerische JS-Suiten bestanden, darunter unabhängige dichte Werkzeughüllen-/Regionstests aller sieben Verfahren mit konkavem Rand, Insel und XY/Z-Aufmaß; Winkel/Einweg, seitlich benachbarte Aufbauten und v9-Rundlauf. Vier echte isolierte Browserabläufe: alle 26 alten Strategiedialoge und deren Worker, neuer 3D-Regionenablauf, Bibliothekswahl sowie Werkzeugwahl bis Mach4-Ausgabe. Ältere NC-Testwerkzeuge um die seit 0.3.7 erforderliche Auskragung ergänzt; Produktschutz unverändert. Neue Bereichsänderungen verwerfen veraltete Bahnen.

Testupdate an künstlichen Installationen geprüft: Windows-Installation, Sicherung, Wiederholung, Benutzerdateierhalt, unbekannter Ausgangsstand und manipuliertes Paket. POSIX-Dateiablauf unter Git Bash mit denselben Fällen geprüft; noch kein nativer Linux-Test des neuen Payloads. Der zuvor veröffentlichte Linux-0.3.7-Test ist keine Abnahme dieser Änderungen.

Benutzertest offen. NC für die sieben 3D-Vorschauen bleibt gesperrt. Weiterhin konservative Raster-/Oberhüllenberechnung, keine Hinterschnitte, vollständige Halter-/Spannmittelprüfung oder neue Maschinenfreigabe. 3D-Rampen-/Helix-Einstieg, exakte Freiform-/Restmaterialmodelle und vollständige Produktionsfreigaben bleiben weitere Arbeit. Die übrigen 2,5D-/Bohr-/Drehvorschauen wurden regressionsgeprüft, nicht pauschal fertiggestellt.
