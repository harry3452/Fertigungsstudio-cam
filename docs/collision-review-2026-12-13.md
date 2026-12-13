# Kollisionsprüfung in der Simulation

[English](collision-review-2026-12-13.en.md)

Trage zuerst Auskraglänge, Schaft und Halter in der Werkzeugliste ein. Berechne die Bahn und öffne **Kollisionen prüfen**. Prüfe jede Aufspannung separat. Trage jedes Spannmittel als umschließende Box mit Minimum und Maximum in Millimetern ein. Berücksichtige bei rotierenden Spannmitteln die gesamte überstrichene Hülle. Beim Fräsen gilt XYZ im Rohteil. Beim Drehen gelten axial Z, vorzeichenbehafteter Radius X/2 und quer Y. Die optionalen Grenzen gelten für die Werkzeugspitze im gleichen Bezug. Maschinengrenzen vorher umrechnen. Die Werte gelten für die aktuelle Projektsitzung. Nach Setupänderungen erneut prüfen.

Ein Klick auf einen Treffer springt zum ermittelten Prüfpunkt. Den JSON-Bericht vor Änderungen speichern. Fehlende Geometrie und Rechenlimits schränken den Umfang ein. Ein Bericht ohne Treffer ist keine Freigabe für den Maschinenbetrieb.

- Fräsen und Bohren verwenden nominelle Werkzeugprofile, ein Höhenraster für das Restmaterial, vorhandene Modelldreiecke und angegebene Boxen. Auch die Schneide im Vorschub wird mit dem Sollmodell verglichen. Berührung, Netzqualität, Sicherheitszugaben und Auflösung können das Ergebnis beeinflussen.
- Beim Drehen werden Wendeplatte, Kopf und Schaft als Hüllboxen gegen rotationssymmetrisches Restmaterial und angegebene Spannmittel geprüft. Die Wendeplatte wird im Eilgang gegen das Material geprüft. Es gibt keinen Sollmodellvergleich für Drehteile.
- Geprüft wird die CAM-Bahn. Steuerungsspezifische An- und Rückfahrten, Maschinenkinematik, Korrekturen, tatsächliche Werkzeugwechsel, Laser und fehlende Hindernisse sind ausgenommen. Der private NC-Export ist nicht mit der Prüfung verriegelt. Die öffentliche Vorschau bleibt gesperrt.

Automatisiert geprüft wurden unter anderem die XYZ-Profile Mach4, Mach3 und LinuxCNC. Die Prüfung erfolgte mit simulierten Bewegungen. Es gab keinen Maschinenversuch.
