# Prüfstand vom 15.12.2026 · private Testgruppe

Diese Version wurde in Software geprüft. Eine Freigabe für eine reale Maschine liegt nicht vor. Der private NC-Export bleibt unabhängig vom Kollisionsbericht.

## Umfang

Beim dreiachsigen Fräsen und Bohren prüft PathForge die gesamte lineare Bewegung der zylindrischen Werkzeugabschnitte gegen die eingegebenen Spannmittelboxen. Die erste Berührung je Abschnittsart und Box wird als Bahnposition gemeldet. Die angenäherten Hüllkörper können bei gekrümmten Schneiden früher anschlagen als das reale Profil. Der Prüfschritt beeinflusst weiterhin Modell und Restmaterial. Unvollständige Prüfungen und fehlende Geometrie im Bericht beachten.

1.000 schräge Testbewegungen gegen eine Box wurden mit einer unabhängigen Distanzberechnung verglichen. 272 Kontakte und 728 freie Bewegungen stimmten überein. Zusätzliche Fälle prüfen Berührung, Abstand, Z-Bewegung, Schaft, Halter und Rechenlimit.

144 Ausgaben eines Testfalls prüfen Nullpunkte G54 bis G59, vier Drehungen, Einzel- und Setup-Ausgabe für Mach4, Mach3 und LinuxCNC. Das sind Softwaretests an einem Beispiel. Sie decken keine konkrete Maschine ab.

## Vergleich am Rechner

Für jede Aufspannung das beiliegende Testprotokoll ausfüllen. Modell, Rohteil, Achsen und Nullpunkt im Projekt mit der Zeichnung vergleichen. Werkzeugdaten und Spannmittel vollständig erfassen. Nach Änderungen neu berechnen. Kollisionen prüfen und den Bericht sichern. Fehlende Bereiche, Abbrüche oder Treffer vor einer weiteren Bewertung klären.

Die CAM-Prüfung umfasst keine vollständige Auswertung der fertigen NC-Datei. Diese separat in einer unabhängigen, passend konfigurierten Steuerungssimulation mit dem geplanten Ablauf vergleichen. Besonders auf Anfahrt, Rückfahrt, Werkzeugwechsel, Nullpunkte, Einheiten, Achsrichtungen und Korrekturen achten. Abweichungen mit Projekt, Profil, Programmversion und betroffener Zeile festhalten. Vor einer Maschinenentscheidung ist eine fachkundige Prüfung an der konkreten Konfiguration erforderlich.

## Laufzeit

Bei acht lokalen Beispielen aus strategy-benchmark.cjs blieben die SHA-256-Werte der Ergebnisse gegenüber af33218 gleich. Median aus drei Läufen nach einem Aufwärmlauf, jeweils in ms.

| Beispiel | Vorher | Jetzt |
|---|---:|---:|
| Tasche | 826 | 497 |
| Tasche mit Insel | 678 | 393 |
| 3D parallel | 124 | 58 |
| 3D kreuzweise | 189 | 75 |
| 3D radial | 251 | 265 |
| 3D spiral | 123 | 115 |
| 3D Schruppen | 72 | 43 |
| Adaptiv | 30 | 31 |

Laufzeiten schwanken je nach Projekt und Rechner. Es wurde keine Beschleunigung der Materialdarstellung gemessen.

## Materialsimulation

Fräsbewegungen verwenden ein festes Abtastraster je Bewegung. Die letzte sichtbare Abtragstelle kann während der Bewegung um bis zu 0,35 Rasterzellen hinter der Werkzeugposition liegen. Die Tiefe senkrechter Bewegungen wird direkt aktualisiert. Volumen und tiefste Stelle werden bei Änderungen fortgeschrieben. Ein Vergleich bei 200 Positionswechseln im 360er Raster ergab für die Modellrechnung einen Median von 1.061 ms vorher und 302 ms jetzt, ohne Bildschirmdarstellung. Der Test material-seek vergleicht Quader und Rundmaterial nach Teilbewegungen und Rücksprüngen mit dem direkten Endzustand.
