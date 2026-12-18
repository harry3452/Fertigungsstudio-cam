# CNC PathForge Studio 0.3.13

NC-Export ist in der Standardversion enthalten. Eine Freischaltung oder ein Testpaket ist nicht erforderlich. Postentwürfe und automatische Werkzeugwechsel bleiben auf die Textvorschau beschränkt.

**Entwicklungsversion. Die Software ist noch nicht fertig. Tests erfolgen auf eigene Gefahr. Die Simulation ist keine Maschinenfreigabe.**

- Der 3-Achs-Post übernimmt Drehzahlen je Bearbeitung und verwendet ohne Vorgabe Rechtslauf M3 und Werkzeugspitze auf Nullpunkt G49. Die Wechselart gilt für das gesamte Setup. Eigene Drehbankprofile bleiben getrennt.
- Der Post unterstützt zusätzlich Fasenfräsen und 3D-Wasserlinie. Bei Änderungen am Werkzeug aktualisiert sich die Bahnberechnung.
- Die Werkzeugauswahl zeigt Projektwerkzeuge und Vorschauen. STEP-Werkzeuge lassen sich importieren und bearbeiten. Bei älteren Projekten die aus der Bibliothek ergänzte Auskragung und Halterzuordnung prüfen.
- Der Nullpunkt ist auch außerhalb des Rohteils wählbar. Ausgewählte Frässtrategien erlauben Durchbrüche. Spannmittel und Abstand zur Unterlage prüfen.
- Die Simulation berücksichtigt weitere Werkzeugabschnitte bei der Spannmittelprüfung. Die Prüfung deckt keine vollständige Maschine ab.

# CNC PathForge Studio 0.3.13

NC export is included in the standard edition. No activation or separate test package is needed. Draft post profiles and automatic tool changes remain preview only.

**Development build. The software is unfinished. Test at your own risk. Simulation does not authorize machine use.**

- The three-axis post reads spindle speeds per operation. Defaults are M3 and manual zero G49. One tool change mode applies across the setup. Lathe profiles remain separate.
- Chamfer milling and 3D waterline are now supported by the post. Tool edits trigger recalculation.
- The tool picker shows project tools and previews. Import and edit STEP tools. Check restored holder and stickout values when loading older projects.
- Work origins may lie outside the stock. Selected milling strategies support through cuts. Check fixtures and clearance below the part.
- Fixture checks cover more tool sections. They do not model the entire machine.
