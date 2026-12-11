# Taschen aus Einzelkanten – 11.12.2026

[English](pocket-edge-chain-2026-12-11.en.md)

Die Einzelkanten-Auswahl ist jetzt auch direkt im **Taschenfräsen** verfügbar, einschließlich ausdrücklich überbrückter offener Seiten.

**Geometrie → Tasche aus Einzelkanten:** Begrenzungskanten am Teil nacheinander anklicken. Zum Überspringen einer Lücke **Lücken gerade verbinden** einschalten. **Kontur schließen** verbindet Anfang und Ende, beispielsweise an der offenen Taschenseite. Orange Brücken prüfen, bei Bedarf Rückgängig; dann **Taschenkontur übernehmen**. Inseln und Boden anschließend wie gewohnt im Tascheneditor wählen und berechnen. Es wird keine Außenform-Aktion auf die Tasche angewendet.

Modellreferenz und bestätigte Brücken bleiben im Projektformat v15 erhalten. Beim Wiederöffnen und vor der NC-Prüfvorschau werden Kanten und Modell erneut geprüft. Bei frei definierten offenen Taschen wird der gesamte konvexe Fräsraum zwischen Start- und Zielhöhe gegen das nominale Modell geprüft. Modellflächen im Bereich, ein zu tiefer Boden, nicht ausgewählte Inseln oder ein im Vollmaterial liegender Bereich werden abgewiesen. Überlappende gleichorientierte Körper können sich bei dieser Prüfung nicht gegenseitig als vermeintlicher Leerraum aufheben. Das ersetzt keine Maschinen-/Halter-/Spannmittelprüfung.

**Grenzen:** weiterhin konvexe äußere Taschenbegrenzung und konvexe Inseln. Nicht automatisch erkannte Wandverengungen/Fasen einer frei überbrückten Region werden sicher abgewiesen; dann die Begrenzung enger wählen. Die bisherige automatische Fasenhülle geschlossener Modelltaschen bleibt aktiv. Virtuelle Brücken begrenzen die Taschenbahn weiterhin mit normalem Werkzeugabstand; dies ist keine besondere offene Schruppstrategie mit Überfahrt über die Rohteilkante.

Prüfung: 63 numerische Suiten sowie Syntax/exakte Moduleinbettung und öffentliche Exportsperre bestanden. Echtes STEP im isolierten Edge: drei Wandkanten per Maus gewählt, Erlaubnis für erste Lücke verlangt, zwei orange Brücken, Übernahme als Tasche, unter tatsächlichen Boden abgewiesen ohne Teilbahncache, richtige Tiefe mit Ø8 und Helix berechnet, Mach4-Prüfvorschau, v15 Speichern/Wiederöffnen samt CAD-Referenz und Bahn, DE/EN. Bestehende gefaste Tasche einschließlich Materialabtrag und geerbtem Schlichten sowie Außenkontur erneut geprüft. Synthetische Modellprüfung deckt Wand/Boden/Vollmaterial, Inseln, geändertes Modell und überlappende Körper ab. Benutzerabnahme offen, native Linux-Abnahme offen.

Kumulatives privates **CNC-PathForge-Taschen-Einzelkanten-Update.zip**, UI-Build 2026.12.11-pocket-chain.1. Programm schließen, entpacken und Update-starten.cmd ausführen. Kein automatisches Installieren, GitHub-Push oder Release.

Abschlussprüfung: Hinweise der normalen Taschenauswahl sind während der Einzelkantenwahl ausgeblendet und werden danach wiederhergestellt. Windows-Updater mit Sicherung/Idempotenz/Ausgangsstand-/Manipulationsprüfung sowie POSIX-Updater unter Git Bash bestanden; native Linux-Ausführung offen.
