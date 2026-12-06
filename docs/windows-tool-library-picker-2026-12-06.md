# Grafische Werkzeugauswahl

[English](windows-tool-library-picker-2026-12-06.en.md)

06.12.2026: vom Benutzer im ersten Test als funktionierend bestätigt. Werkzeugliste öffnen → Werkzeug markieren → Werkzeug benutzen. Bibliotheken und Kategorien links, passende Werkzeuge mit Bildern und Suche in der Mitte, technische Vorschau rechts.

Gemeinsame Auswahl für vorhandene Werkzeugfelder in Plan-, Kontur-, Taschen-, Bohr-, Schrupp-, Schlicht-, 3D- und Drehstrategien. Setup erhält kein zusätzliches Werkzeugfeld, wo bisher keines vorhanden ist. Native Typfilter und Ereignisse bleiben maßgeblich; Bibliotheksverwaltung bleibt erhalten. Abbrechen bewahrt Entwurf und Auswahl. Gleiches Werkzeug erneut benutzen bewahrt manuelle Schnittwerte.

Prüfung: Browserabläufe einschließlich aller 26 experimentellen Verfahren, Englisch, Abbrechen/Escape, unveränderte Bibliotheken und 3D-Formularneuaufbau bestanden. Alle 29 numerischen JS-Suiten bestanden. Isolierter Updatetest vom bestätigten Werkzeugkachelstand mit Sicherung bestanden. 76 Inline-Skripte, 48 Module und DE/EN-Einbettung geprüft. Erster Benutzertest bestätigt die Funktion; dies ist keine Einzelabnahme aller Strategien. Öffentlicher Installer unverändert.

[Updatequellen](../windows/updates/tool-library-picker-2026-12-06/). ZIP lokal unter Update-Downloads/CNC-PathForge-Werkzeugauswahl-Testupdate.zip.

## Durchg?ngiger Funktionstest

06.12.2026: Grafische Auswahl ? echte Rust-Planberechnung ? Simulationsfortschritt ? Mach4-NC automatisiert bestanden. Pr?ffr?ser T101, ?6 mm, vier Schneiden, Materialprofil Vc90/fz0,03: Vorschub572,958 mm/min, Drehzahl im Post gerundet4775/min; manueller Eintauchvorschub87 mm/min. Werkzeugnummer, Durchmesser, Profilwerte und manuelle Werte bleiben erhalten.

Zus?tzliche NC-Pr?fungen bestanden: Download entspricht Vorschau, H-Bezug, K?hlung, ge?nderte Parameter/Strategien sperren alten Code, Vorschau-only bleibt gesperrt, Projekt-Wieder?ffnen erh?lt Bahn und Postdaten, gedrehte Kontur mit M4. Separater automatischer Hover-Test des H-Nummer-Hinweises lief in einen Timeout; die urspr?ngliche komplette Post-Browsersuite damit nicht vollst?ndig gr?n. Verbleibende NC-Pr?fungen getrennt ohne diesen Hinweis-Test bestanden. Keine Maschinenpr?fung, keine Anwendungskorrektur n?tig; Benutzerinstallation unver?ndert. Reproduzierbarer Gesamttest: windows/tests/tool-picker-workflow.browser.cjs mit separatem Live-CAM-Dienst, CDP-Browser und Ergebnisordner gem?? Dateikopf.
