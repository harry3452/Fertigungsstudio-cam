# CNC PathForge Studio 0.3.13

NC-Export ist in der Standardversion enthalten. Eine Freischaltung oder ein Testpaket ist nicht erforderlich. Postentwürfe und automatische Werkzeugwechsel bleiben auf die Textvorschau beschränkt.

**Entwicklungsversion. Die Software ist noch nicht fertig. Tests erfolgen auf eigene Gefahr. Die Simulation ist keine Maschinenfreigabe.**

- Der 3-Achs-Post übernimmt Drehzahlen je Bearbeitung und verwendet ohne Vorgabe Rechtslauf M3 und Werkzeugspitze auf Nullpunkt G49. Die Wechselart gilt für das gesamte Setup. Eigene Drehbankprofile bleiben getrennt.
- Der Post unterstützt zusätzlich Fasenfräsen und 3D-Wasserlinie. Bei Änderungen am Werkzeug aktualisiert sich die Bahnberechnung.
- Die Werkzeugauswahl zeigt Projektwerkzeuge und Vorschauen. STEP-Werkzeuge lassen sich importieren und bearbeiten. Bei älteren Projekten die aus der Bibliothek ergänzte Auskragung und Halterzuordnung prüfen.
- Der Nullpunkt ist auch außerhalb des Rohteils wählbar. Ausgewählte Frässtrategien erlauben Durchbrüche. Spannmittel und Abstand zur Unterlage prüfen.
- Die Simulation berücksichtigt weitere Werkzeugabschnitte bei der Spannmittelprüfung. Die Prüfung deckt keine vollständige Maschine ab.
