# Simulation: freigelegte Kanten – 11.12.2026

[English](material-edges-2026-12-11.en.md)

Benutzer bestätigt Taschenfräsen als gut und möchte in der Materialsimulation die oberflächlich sichtbaren sowie während der Bearbeitung freigelegten Kanten sehen. Beispiel: Planen legt eine tiefere Fläche mit Taschenkanten frei. Neue Kantenanzeige automatisiert geprüft; Benutzerabnahme offen. Lange Bahnberechnung bleibt bekannt; systemweite Optimierung wie vereinbart erst zum Projektende.

Unter **Materialabtrag → Kanten** werden echte Abtragskonturen und freigelegte Originalkanten angezeigt. STEP nutzt die bereits ausgerichteten/verschobenen CAD-Kanten; STL/DXF verfügbare Konturen und scharfe Merkmale. Keine Dreiecksdiagonalen oder vollständiges Gitternetz. Originalkanten unter verbleibendem Material bleiben verborgen. Auf erreichter Höhe werden sie sichtbar; weiter unten liegende Kanten erst nach weiterem Abtrag. Vollständig weggefräste Kanten erscheinen nicht schwebend darüber. Zurückspulen stellt die Verdeckung wieder her.

WebGL prüft die Linien gegen den Tiefenpuffer von Restmaterial, Werkzeug und Halter. Canvas-Fallback nutzt die Restmaterialhöhe und vereinfachte Werkzeug-/Halterkörper zur Verdeckung. Sichtprüfung arbeitet mit der vorhandenen 2,5D-Auflösung und kleinen Nachbarschaften; sie ist keine neue Kollisions- oder exakte CAD-Schnittprüfung. STEP-Randlinien auf einer freigelegten Planfläche sind Geometriereferenzen, kein Beweis, dass eine Tasche bereits ausgeräumt wurde. Im reinen Bahndatensatz ohne geladenes Bauteil fehlen die ursprünglichen CAD-Kanten; Abtragskonturen bleiben verfügbar. Neue Drehkanten sind nicht Bestandteil dieser Änderung.

Darstellungsdaten werden bei Fortschritt/Qualitätswechsel aktualisiert und für Kamerabewegungen zwischengespeichert. Numerischer Abtrag, Volumen, Projekt und Werkzeugbahnen bleiben unverändert. Bestehende berechnete Bahnen können weiter verwendet werden.

Prüfung: 58 numerische Suiten; anfänglich verdeckte, durch Planen freigelegte und tiefere Kanten, Teilverdeckung langer Kanten, entfernte Kanten, Rückspulen, Tiefen-/Werkzeugverdeckung, unveränderte Daten und keine Flächentriangulation als Linien. Browser: echte Framebufferprüfung (7 dunkle Kantenpixel statt 0 ohne Anzeige), oberer Rand nach Planen sichtbar/unterer zunächst verborgen, später unterer sichtbar, Schalter ohne Abtragsänderung, DE/EN. Echtes Drei-Inseln-STEP mit transformierten Kanten, Kamera sowie WebGL-/Canvas-Fallback geprüft. Benutzerabnahme und neue native Linux-Abnahme offen.

Privates Update: Programm schließen, entpacken, Update-starten.cmd ausführen, danach Materialabtrag öffnen. Kanten sind standardmäßig eingeschaltet. Für diese Anzeigeänderung ist keine neue Bahnberechnung nötig. Alle bisherigen lokalen Änderungen enthalten; persönlicher NC-Export erhalten. Nicht öffentlich weitergeben. Kein GitHub-Upload, öffentlicher Stand unverändert 0.3.9.

Spätere Benutzerrückmeldung bestätigt die Kantenanzeige als funktionierend.
