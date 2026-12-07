# Drehsimulation: gemeinsamer Simulationsablauf

[English](turning-simulation-2026-12-07.en.md)

Lokales Testupdate vom 07.12.2026; noch nicht im oeffentlichen 0.3.8-Installer.

Drehen verwendet dieselben Bedienelemente wie Fraesen: 3D-Werkstueck, Materialabtrag, XZ-Bahnen, Start/Pause/Stopp, Einzelschritte, Zeitregler und Tempo. Rechtsziehen dreht, Mausrad zoomt; die Ansichtstasten und Werkzeug-/Halterschalter sind gemeinsam. Einzelbearbeitung und reines Drehsetup werden unterstuetzt. Parameter und originale X-Durchmesser/Z-Bahnen bleiben im Projekt gespeichert.

Der Materialabtrag berechnet einen begrenzten axialen Radiusraster mit glatter Rotationsdarstellung. Eilgaenge tragen nichts ab. Planen, Laengsschruppen, Profilschlichten, Innendrehen, Einstechen und Abstechen sind gekoppelt. Rueckspulen stellt das Rohteil wieder her. Werkzeug und Halter sind vereinfachte Formen, keine Kollisionsgeometrie. Gewinde zeigt nur die Bahn, keinen Gewindeflankenabtrag. Fraesen und Drehen sowie abweichende Drehrohlinge werden nicht zu einem Setup zusammengefasst. Kein NC fuer Drehstrategien.

Automatisiert geprueft: 40 numerische/Regression-Suiten, 90 eingebettete Skripte und 63 gemeinsame Module; Browserablauf fuer alle sieben Drehverfahren, gemeinsames Setup, Rueckspulen, Ansichten, DE/EN, Softwaredarstellung ohne WebGL sowie bisherige Fraes-/3D-Arbeitsablaeufe. Native Linux-Abnahme dieses neuen Testpakets und Benutzertest offen. Die installierte Benutzeranwendung blieb unveraendert.

Test: kleines Update-ZIP vollstaendig entpacken; Windows-Anwendung schliessen und Update-starten.cmd ausfuehren. Auf Linux Update-Linux.sh mit dem vollstaendigen Installationsverzeichnis aufrufen. Pruefsummen, bekannte Ausgangsstaende und Sicherung werden geprueft. Danach Drehbahn berechnen und Sim/Materialabtrag testen.

## Korrektur: Originalteil im Hintergrund

Der Benutzer bestaetigt die Grundfunktion, meldet aber das weiterhin sichtbare Originalteil. Die separate Modell-Zeichenflaeche wird nun waehrend der Drehsimulation ausgeblendet und beim Wechsel zur Bearbeitungsansicht wieder angezeigt. Modellgeometrie bleibt erhalten. Regression mit importiertem STL und beiden Grafikpfaden bestanden; Benutzertest dieser Korrektur offen. Neues Paket: turning-simulation-display-fix-2026-12-07.
