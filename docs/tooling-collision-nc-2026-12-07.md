# Werkzeuggeometrie, Kollisionsprüfung und NC-Testposts

[English](tooling-collision-nc-2026-12-07.en.md)

Lokaler Teststand vom 07.12.2026. **Noch nicht im veröffentlichten 0.3.8-Installer. Benutzerprüfung und native Linux-Prüfung dieses neuen Pakets offen.**

## Enthalten

1. **Gemeinsame Werkzeuggeometrie:** Schneidenform, Eck-/Kugelradius, Bohrerspitze, Kegel, tatsächliche Schaft-/Haltersegmente und Auskragung werden numerisch verwendet. Die Simulation verwendet diese Daten, sofern vollständig. Drehplatten, Kopf und Schaft verwenden die eingegebenen Maße. Fehlende Prüfmaße werden nicht automatisch erfunden; eine schematische Anzeige ist kein Geometrienachweis.
2. **Kollisionen prüfen:** Schaltfläche in der Simulationsleiste, Ergebnis links. Fräsen prüft nominale Schneide bei Eilgang sowie Schaft/Halter gegen Modell-Dreiecke und ein konservatives Restrohteil-Höhenraster. Optionale Spannmittel werden als eingegebene Quader geprüft. Drehen prüft nominalen Kopf/Schaft gegen rotationssymmetrisches Restrohteil. Befunde springen zur betroffenen Bewegung. Worker, Abbruch, begrenzte Prüfbudgets und Verwerfen geänderter Eingaben verhindern falsche Erfolgsmeldungen.
3. **Fräs-NC:** Gesamte Setups erlauben ausdrücklich ausgewählte **manuelle Werkzeugwechsel mit M0**. Gemeinsame Rückzugshöhe, gestoppte Spindel/Kühlung vor Wechsel, Drehzahl je Bearbeitung und explizite H-Zuordnungen werden geprüft. Widersprüchliche Werkzeuggeometrie/H-Nummern werden abgelehnt. Ein unabhängiger modaler Interpreter spielt den ausgegebenen NC-Code nach.
4. **Dreh-NC:** Eigener Mach4-X/Z-Testpost für Planen, Längsschruppen, Profilschlichten, Innendrehen, Einstechen und Abstechen. Ein Werkzeug je Ausgabe. Durchmesser-X, Z0 Stirnseite, fester RPM-Wert und Vorschub pro Minute. Bei Nasenradius größer null sind G41/G42, D-Tabelle, Schneidlage und deren Bestätigung erforderlich. Mach4 berechnet die Korrektur; die Simulation bleibt nominal. Kurze Ein-/Ausfahrten und zu kurze Kompensationssegmente werden abgelehnt. Änderungen sperren bisherigen Export. Post-Einstellungen bleiben im Projekt, Maschinenbestätigungen bleiben nicht dauerhaft aktiv.

## Testen

Kleines Update-ZIP vollständig entpacken, Programm schließen und **Update-starten.cmd** ausführen. Linux: `sh Update-Linux.sh /pfad/zur/vollständigen/Installation`. Prüfsumme, bekannte Ausgangsdatei und Sicherung werden geprüft; Bibliotheks-/Projektdateien werden nicht ersetzt.

- Vollständige Werkzeugmaße im Werkzeugeditor eintragen; Schaft-/Haltersegmente verändern und Darstellung prüfen.
- Bahn berechnen → **Kollisionen prüfen**. Auch Abbruch, Warnungen und Befundsprung testen.
- Fräs-Post → **Gesamtes Setup** → **Manuell mit M0**. RPM und gegebenenfalls H je Werkzeug prüfen.
- Berechnete Drehbearbeitung markieren → **Postprozessor**. Mach4-Modus und Korrekturtabelle vor Erzeugen der Prüfvorschau ausdrücklich prüfen.

## Grenzen und Nachweise

Keine Maschinenfreigabe. Keine allgemeine exakte Kollisionsgarantie: nominale Geometrie, begrenzte Schritte, konservative Umhüllungen und Raster können Nähe als Treffer melden. Die Modell-Innenprüfung setzt ein geschlossenes brauchbares Mesh voraus. Importierte Halter-CAD-Flächen, beliebige Spannmittelnetze, Dreh-Modell-/Spannmittelprüfung und Maschinenkinematik sind nicht gekoppelt. Bei fehlendem Modell/Halter/Spannmittel wird der fehlende Prüfumfang genannt. „Kein Treffer“ gilt nur für den genannten Umfang; es ist keine Freigabe.

Gewinde-NC, automatische M6-Wechsel, komplette Mehrwerkzeug-Drehprogramme, 5-Achs- und Laser-NC bleiben offen. Die G41/G42-Steuerungsbewegung ist nicht geometrisch in der nominalen Simulation nachgebildet. Werkzeuge und Maschinenparameter müssen tatsächlich geprüft werden; der NC-Interpreter ersetzt das nicht.

44 numerische/Regression-Suiten, 96 Skripte und 69 eingebettete gemeinsame Module geprüft. Browser: Rechengeometrie, Worker-Treffer/Abbruch, Frässetup mit zwei Werkzeugen und H-Nummern, Drehpost mit Quellen-/Exportinvalidierung und Projekt-Rundlauf; bestehende Dreh-/Fräs-/3D-Abläufe bestanden. Reale Maschinenprüfung fehlt. Die unabhängige Benutzerinstallation wurde nicht verändert.

Mach4-Vertrag: [Mach4 Lathe G-Code and M-Code Reference](https://support.machmotion.com/books/software/page/mach4-lathe-g-code-and-m-code-reference), insbesondere G18, G98 und G41/G42 mit Tabellennummer und linearen Einfahrten. Die Bestätigung des Durchmessermodus erfolgt ausdrücklich im Post; kein ungesicherter Umschaltcode wird geraten.
