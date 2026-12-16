# Unabhängiger XYZ-Vergleich

Mit Node im Projektordner `node windows/tests/compare-xyz.test.cjs` ausführen. Der Leser in `windows/post-tools/compare-xyz.cjs` verwendet keine Funktionen des Postprozessors. Er prüft Standardausgaben für einzelne Fräsoperationen in Mach4, Mach3 und LinuxCNC mit manuellem Bezug. Die erwarteten Werte für Ursprung, Richtung, Werkzeug, Vorschub und Drehzahl kommen aus den Testdaten. Die Steuerungsbewegungen werden mit den CAM-Punkten im gewählten Bezug verglichen. Die zulässige Rundungsabweichung beträgt eine halbe Einheit der letzten Nachkommastelle zuzüglich numerischer Toleranz.

72 Kombinationen und 648 absichtliche Änderungen sowie eine Mach4-Ausgabe aus dem Browser wurden geprüft. Sonderprofile, Mehrfachoperationen, Maschinenzustand, Startposition und Steuerungsverhalten sind nicht abgedeckt. Keine Maschinenfreigabe.
