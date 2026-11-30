# Teilsetup: Z-Richtung durch Modellkante - 30.11.2026

[English](windows-teilsetup-z-kante-2026-11-30.en.md)

Status: Entwicklertests bestanden; Benutzertest in der installierten Version offen. Noch nicht als fertige Funktion auf GitHub freigegeben.

Unter Setup > Rohteil und Material stehen Z · Kante wählen und Z umkehren. Eine gerade 3D-Modellkante anklicken; sie wird zur positiven Z-Richtung. Die Auswahl übernimmt die Ausrichtung direkt und öffnet das Teilsetup wieder. Z umkehren wechselt die Richtung. Esc/Abbrechen kehrt ohne Drehung zurück und erhält die eingegebenen Rohteilwerte. DXF-2D wird nicht gedreht.

Bauteil wird starr gedreht und sein Begrenzungsrahmen neu berechnet. Rohteil passt sich an diese neuen Maße an; bestehende Randabstände pro Achse bleiben erhalten. Der Nullpunkt wird auf X=0/Y=0/Rohteiloberseite zurückgesetzt, das gewählte WKS bleibt. Z-Auswahl übernimmt dabei auch die aktuellen Rohteil-/Materialeingaben. Das ist keine bloße Kameradrehung. Konturen nachher neu auswählen und alle Bahnen neu berechnen.

partOrientation speichert eine geprüfte rechtshändige 3x3-Drehmatrix im Projekt. Original-STL/STEP und STEP-Vorschau bleiben unverändert. Wiederöffnen prüft die gedrehten Maße und stellt die Ausrichtung aus Originaldaten her. STEP-Flächennormalen, Z-Ebenen, Kantenringe und Kreiszentren werden mitgedreht; alte gemeinsame Geometrie wird gelöscht und Bahn-/Geometriesignaturen berücksichtigen die Drehung auch bei gleichen Rohteilmaßen.

Quelle: windows/modules/part-orientation.js, vollständig eingebettet in die Windows-HTML; Picker/Setup/Projektprüfung ebenfalls angepasst. Auswahl nutzt geometrische scharfe Kanten, keine koplanaren Dreiecksdiagonalen; bekannte STEP-Kreis-Sehnen werden ausgeschlossen. Sehr kurze/enge Kanten und grobe STL-Meshes benötigen weitere Praxistests. Keine Bearbeitungssicherheit oder Lösung des separat offenen STEP-Zielflächenfehlers behaupten.

Prüfung: part-orientation.test.cjs prüft starre/entgegengesetzte/beliebige Richtungen, ungültige Matrizen, Grenzen, Originaldaten und STEP-Normalen/Ebenen. part-orientation.browser.cjs klickt eine echte Bildschirmkante eines schrägen Quaders, prüft Z-Richtung, Rohteilmaße, Abbrechen, Umkehrung, unveränderte Originalbytes, Speichern und tatsächliches Projektdatei-Öffnen. Keine unbehandelten JS-Fehler; 36 Skripte syntaktisch gültig. Echtes Anwenderteil und zugehörige Strategien noch nicht bestätigt.

Update: windows/updates/teilsetup-z-kante-2026-11-30. Ausgangs-SHA256 32726536f3038fb6cb574cd6dafb52cb70094bec88d4069ee69cb0db96813010; Ergebnis-SHA256 a5394482cd705efad9d020ed6f661a862e58f39bd87805e34544f0690ed0791c. ZIP in Update-Downloads. Installierte Anwendung nicht automatisch geändert.

Anwenderkritik: Kanten schlecht erkennbar, Vorschau/Auswahl zu klein. Keine uneingeschränkte Bestätigung. [Folgeupdate](windows-modellauswahl-2026-11-30.md).
