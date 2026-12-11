# STEP-Taschenboden zuordnen – 11.12.2026

[English](pocket-floor-match-2026-12-11.en.md)

Gemeldeter Fehler: „Diese untere STEP-Kante gehört nicht zur ausgewählten Tasche.“ Die tatsächliche Bodenkontur F10-W1 reicht an der Eckfreistellung über die mit geraden Brücken begrenzte Taschenregion hinaus. Die bisherige vollständige Enthaltenheitsprüfung war dafür zu streng. Zusätzlich wurde STEP als englisches „step“ gewertet und fälschlich das Feld Tiefenzustellung markiert.

Manuell gewählte Taschenketten können jetzt einen solchen Boden über ihre gemeinsamen echten Wandkanten zuordnen. Voraussetzung sind eine ähnliche Flächengröße, die Referenzstelle innerhalb der Bodenkontur, mindestens80% Längenabdeckung der tatsächlichen gewählten Modellkanten sowie ein echter horizontaler CAD-Boden an dieser Stelle und auf derselben Höhe. Der Fräsraum bis zu dieser Höhe wird weiterhin am Modell geprüft. Virtuelle Brücken gelten nicht als gemeinsame Wand. Andere Taschen, kleine Bohrungsringe und der gesamte Bauteilumriss werden nicht pauschal akzeptiert. Normale geschlossene Taschen behalten ihre bisherige Zuordnung.

Untere STEP-Kante anklicken und automatische STEP-Bodenerkennung verwenden dieselbe zusätzliche Kettenprüfung. Bei falscher Bodenauswahl bleibt der Höhenreiter geöffnet und der Auswahlbutton wird markiert; das numerische Tiefenzustellungsfeld bleibt unmarkiert. STEP-Import-/CAD-Meldungen erhalten keine pauschale Zuordnung zum englischen Wort step mehr.

Nach Installation **Bodenkante erneut wählen und Bahn neu berechnen**. Alle bisherigen privaten Änderungen, einschließlich Modellhöhenkorrektur, bleiben enthalten. UI-Build2026.12.11-pocket-floor.1. Programm schließen, ZIP entpacken und Update-starten.cmd ausführen. Kein automatisches Installieren/Push/Release.

Prüfung: Geometriezuordnung und Fehlermarkierung numerisch. Echtes STEP im isolierten Edge: Nachbartasche abgewiesen und Auswahlbutton statt Tiefenzustellung markiert; korrekte BodenkanteF10-W1 akzeptiert und als CAD-FlächeF10/Z16 gespeichert; automatische Erkennung, Ø8/Helix, Mach4, v15 Save/Restore mit Quelle/Bahn und DE/EN bestanden. Bestehende Feldfehlernavigation sowie gefaste Tasche mit Materialabtrag und geerbtem Schlichten erneut geprüft. Bodenauswahl vom Benutzer bestätigt; native Linux-Abnahme offen.

Numerische Abschlussprüfung: alle64 Suiten bestanden.

Windows-Updater mit Sicherung/Idempotenz/Ausgangsstand-/Manipulationsprüfung und POSIX-Updater unter Git Bash bestanden; native Linux-Ausführung offen.

Benutzer bestätigt die korrigierte Bodenauswahl. Außerdem in der Vorschau bestätigt: zuerst Tasche, danach Außenkontur einschließlich offener Taschenform bis Taschenbodenhöhe, abschließend reine Außenkontur über volle Tiefe. So werden die verbleibenden äußeren Ecken entfernt. Keine weitere Geometrieänderung gewünscht; Bestätigung der Vorschau, keine reale Maschinenvalidierung.
