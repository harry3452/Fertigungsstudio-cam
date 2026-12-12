# Senken am Modell

[English](countersink-2026-12-12.en.md)

Unter Bohren → Senken obere Senkungskante wählen. Erkannte Kegelsenkungen zeigen Außendurchmesser, Winkel und Vorbohrung. Werkzeugreiter nennt Mindestdurchmesser und Winkel. Gleiche Senkungen übernehmen berücksichtigt Durchmesser, Eintrittshöhe, Winkel und Vorbohrung; Markierungen bleiben bis zur Übernahme. Senkdurchmesser bleibt editierbar, Spitzenzielhöhe folgt Werkzeugwinkel. Kleinere Werkzeuge oder abweichende Winkel werden abgewiesen. Rückzug und Lochwechsel auf Sicherheitshöhe.

STEP-Kegelflächen werden aus Kreisrändern erkannt. Bei älterem Topologieformat mit Flächentyp other werden auch als Spline gespeicherte Kreise angepasst und gegen Flächendreiecke geprüft. Ohne eindeutige Erkennung wird kein Modellwinkel behauptet; Werkzeugwinkel und manuelle Zielgröße prüfen. Zylindersenkungen sind damit nicht als Kegelsenkung bearbeitbar. Gespeicherte Senkungen werden vor Berechnung neu gegen das Modell geprüft. Bestehende alte Senkparameter bleiben kompatibel.

Prüfung: echte Bohrtest-STEP importiert; zwei Kegelsenkungen Ø12/90° mit Vorbohrung Ø6 erkannt, zwei Zylindersenkungen ausgeschlossen. Editor mit realer STEP-Topologie und Modellvorschau, Auswahlcallback, Mehrfachauswahl und tatsächlicher Worker-Berechnung bestanden; kein automatisierter Bildschirm-Mausklick behauptet. Numerische Senk-/Strategie-/Geometrie-/Sprachtests bestanden. Senken bleibt lokale Bahnvorschau ohne NC-Freigabe; Materialabtrag für diese lokale Strategie nicht gekoppelt. Benutzerabnahme offen, keine Veröffentlichung.
