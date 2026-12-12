# Senken am Modell

[English](countersink-2026-12-12.en.md)

Unter Bohren → Senken obere Senkungskante wählen. Erkannte Kegelsenkungen zeigen Außendurchmesser, Winkel und Vorbohrung. Werkzeugreiter nennt Mindestdurchmesser und Winkel. Gleiche Senkungen übernehmen berücksichtigt Durchmesser, Eintrittshöhe, Winkel und Vorbohrung; Markierungen bleiben bis zur Übernahme. Senkdurchmesser bleibt editierbar, Spitzenzielhöhe folgt Werkzeugwinkel. Kleinere Werkzeuge oder abweichende Winkel werden abgewiesen. Rückzug und Lochwechsel auf Sicherheitshöhe.

STEP-Kegelflächen werden aus Kreisrändern erkannt. Bei älterem Topologieformat mit Flächentyp other werden auch als Spline gespeicherte Kreise angepasst und gegen Flächendreiecke geprüft. Ohne eindeutige Erkennung wird kein Modellwinkel behauptet; Werkzeugwinkel und manuelle Zielgröße prüfen. Zylindersenkungen sind damit nicht als Kegelsenkung bearbeitbar. Gespeicherte Senkungen werden vor Berechnung neu gegen das Modell geprüft. Bestehende alte Senkparameter bleiben kompatibel.

Prüfung: echte Bohrtest-STEP importiert; zwei Kegelsenkungen Ø12/90° mit Vorbohrung Ø6 erkannt, zwei Zylindersenkungen ausgeschlossen. Editor mit realer STEP-Topologie und Modellvorschau, Auswahlcallback, Mehrfachauswahl und tatsächlicher Worker-Berechnung bestanden; kein automatisierter Bildschirm-Mausklick behauptet. Numerische Senk-/Strategie-/Geometrie-/Sprachtests bestanden.

Bohren und Senken unterstützen die Materialvorschau. Ausgewählte Senkungen bleiben beim Auswählen weiterer Ringe markiert. Das 2,5D-Raster berücksichtigt den Winkel des aktiven Werkzeugs, sofern vorhanden. Bei Gewinden zeigt es nur die Hüllform. Vorbohrungen aus früheren Schritten sind in der gesamten Setup-Simulation enthalten. Erster Senktest erfolgreich. Neue Vorschau und Markierungen im Browser geprüft, Benutzertest offen. Kein NC-Export für Senken.

Unter Bohren den kleinen Kreis am unteren Rand einer STEP-Kegelsenkung als Eintritt der Vorbohrung anklicken. Bei Modellbezug beginnt die Tiefe dort. Gleiche Bohrungsgrößen berücksichtigt die Eintrittshöhe. Aus Kurven angenäherte Ringe werden als angenähert angezeigt.
