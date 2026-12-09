# Kontur aus Einzelkanten – privates Testupdate

[English](contour-chain-2026-12-09.en.md)

Programm schließen, ZIP entpacken und Update-starten.cmd ausführen. Bekannte Vorgängerversionen werden geprüft und gesichert. Die Benutzerinstallation wird hier nicht automatisch geändert.

Konturfräsen → Geometrie → Kontur aus Einzelkanten:
1. Waagerechte Kantenebene wählen und Modellkanten nacheinander anklicken. Auch STEP-Rundungen werden als zusammenhängende Kante angeboten.
2. Für eine fehlende Außenkante Lücken gerade verbinden aktivieren und die nächste Kante anklicken. Die bestätigte gerade Hilfsverbindung erscheint orange gestrichelt, gewählte Kanten grün. Es werden keine Tascheninnenkanten automatisch ergänzt.
3. Bei Bedarf letzte Auswahl zurücknehmen oder Richtung umkehren. Kontur schließen ergänzt ausdrücklich die letzte gerade Verbindung; danach Kontur übernehmen und Werkzeugbahn berechnen.

Die Kanten bestimmen die XY-Kontur; die bisherige Start-Z-Höhe bleibt erhalten, bei neuer Bearbeitung die Rohteiloberseite. Kanten einer Kette müssen auf derselben Ebene liegen. Selbstkreuzungen und unbestätigte Lücken werden abgewiesen. Nur geschlossene 2D-Ketten werden berechnet; das ist keine Strategie zum Fräsen beliebiger offener 3D-Kurven. STEP-Kurven bleiben für die Berechnung polygonal angenähert.

Geprüft mit PathForge_25D_V2.step: neun Außenkanten/-bögen und eine bestätigte 38-mm-Verbindung über die offene Randtasche. Die berechnete Außenbahn umfährt die Tasche außen, statt ihren Innenkanten zu folgen. Das Beispielprojekt enthält Modell, Kette und berechnete Konturrampe. Neue Kettenprojekte verwenden Format v15; ältere Programme können sie nicht öffnen. Bestehende Projekte bleiben lesbar.

Persönliche Entwicklerversion mit NC-Export, nicht öffentlich weitergeben. Weiterhin kein GitHub-Upload. Benutzerabnahme offen, keine Maschinen-/Kollisionsfreigabe. Linux-Skript unter Git Bash geprüft; native Linux-Abnahme dieses Updates offen.

Nachweise: 51 numerische Testsuiten; echte Modellkante per Maus gewählt, ausdrückliche Lückenfreigabe, Rückwärtsrichtung, rechte Maustaste während/nach Auswahl, exakte 38-mm-Verbindung, Rust-Außenbahn ohne Tascheninnenkante, modellbezogene Mach4-Prüfung, v15 mit Modell/Kette/cached path wieder geöffnet, DE/EN-Bedienung. Referenzen werden erneut gegen echte Modellkanten geprüft; geänderte Modelle erfordern erneute Auswahl.
