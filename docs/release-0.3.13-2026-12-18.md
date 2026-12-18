# CNC PathForge Studio 0.3.13

NC-Export ist in der Standardversion enthalten. Eine Freischaltung oder ein Testpaket ist nicht erforderlich. Postentwürfe und automatische Werkzeugwechsel bleiben auf die Textvorschau beschränkt.

**Die Software ist noch nicht fertig. Tests erfolgen auf eigene Gefahr. Die Simulation ist keine Maschinenfreigabe.**

- Der 3-Achs-Post übernimmt Drehzahlen je Bearbeitung und verwendet ohne Vorgabe Rechtslauf M3 und Werkzeugspitze auf Nullpunkt G49. Die Wechselart gilt für das gesamte Setup. Eigene Drehbankprofile bleiben getrennt.
- Der Post unterstützt zusätzlich Fasenfräsen und 3D-Wasserlinie. Bei Änderungen am Werkzeug aktualisiert sich die Bahnberechnung.
- Die Werkzeugauswahl zeigt Projektwerkzeuge und Vorschauen. STEP-Werkzeuge lassen sich importieren und bearbeiten. Bei älteren Projekten die aus der Bibliothek ergänzte Auskragung und Halterzuordnung prüfen.
- Der Nullpunkt ist auch außerhalb des Rohteils wählbar. Ausgewählte Frässtrategien erlauben Durchbrüche. Spannmittel und Abstand zur Unterlage prüfen.
- Die Simulation berücksichtigt weitere Werkzeugabschnitte bei der Spannmittelprüfung. Die Prüfung deckt keine vollständige Maschine ab.

## Downloads und Prüfungen

[Windows](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.13-preview.20261218) · [Linux](https://github.com/harry3452/Fertigungsstudio-cam/releases/tag/v0.3.13-linux-preview.20261218)

Windows-Neuinstallation und Update von 0.3.12 in getrennten Testordnern bestanden. Der Updater wies eine falsche Prüfsumme ab und behielt beim Update das Testprojekt. Alle 10.741 installierten Dateien stimmten mit dem Manifest überein. Das Linux-Paket bestand die automatischen Qt-, CAM-, STEP- und DXF-Tests mit derselben Oberfläche wie Windows. Es gab keinen Test an einer realen Maschine.

- Windows ZIP SHA-256 `e6898e0e93a67b3b8f745b300e23962938a6209d54d32670258a46e071dcc9eb`
- Linux tar.gz SHA-256 `55b7bb1d0bba525be4d05d289e5be0e3bea4898bb0da1255c7a56dfc8894ce74`
