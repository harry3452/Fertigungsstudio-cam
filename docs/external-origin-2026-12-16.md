# Freier Nullpunkt am Schraubstock · Einzelupdate vom 16.12.2026

Voraussetzung ist das bereits gestartete Testgruppenpaket Durchbruch. In einen eigenen Ordner entpacken und künftig die neue PathForge-Testgruppe.cmd starten. Der bisherige Stand bleibt separat erhalten.

Setup → Nullpunkt → Frei wählbar. X, Y und Z in mm ab der linken vorderen unteren Rohteilecke eingeben. Ein Beispiel für einen Punkt links, vor und unter dem Rohteil ist X −12, Y −5, Z −3. Die Rohteilecke hat dann bei ungedrehten Achsen die Werkstückkoordinaten X 12, Y 5, Z 3. Die Eingabe verschiebt den Koordinatenursprung. Sie erfasst keine Spannmittelgeometrie und richtet keinen Maschinenoffset ein. Nur Softwareprüfung.

# External work origin

Requires the previous Durchbruch test build. Extract separately and start the new PathForge-Testgruppe.cmd. Enter signed coordinates relative to the stock's lower front left corner. This changes the work origin only. It does not model a vise or set a machine offset. Software testing only.
