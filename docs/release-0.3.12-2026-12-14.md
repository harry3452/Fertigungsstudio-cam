# Achsenprüfung vom 14. Dezember 2026

Lokaler Entwicklungsstand. Die bisherige 3D-Ansicht spiegelte die horizontale Projektion. Navigation, Achsen, WebGL und Softwaredarstellung verwenden jetzt dieselbe rechtshändige Ausrichtung. Drehwerkzeug und Kollisionsgeometrie wurden aufeinander abgestimmt. Die Berechnung der Werkstücknullpunkte und NC-Koordinaten bleibt unverändert.

`node windows/tests/axes-audit.test.cjs` prüft Setup-Drehungen, umgekehrtes Z, Drehansichten und 144 rechnerische Ausgaben für Mach3, Mach4 und LinuxCNC mit G54–G59. Bei 0° muss der Punkt (15, 6, 3) relativ zu (2, 3, 5) die Werte (13, 3, −2) mm ergeben. Bei umgekehrtem Z bleibt der Fräsexport gesperrt.

Gespeicherte Projekte an einem bekannten Nullpunkt und einem asymmetrischen Merkmal kontrollieren und Bahnen neu berechnen. Ausschließlich Offline-Tests. Keine Prüfung an Steuerungen oder Maschinen und kein Nachweis der Kollisionsfreiheit. Öffentlicher NC-Export bleibt gesperrt.
