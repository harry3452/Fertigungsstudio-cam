# Taschen: wachsende Räumbahnen – 11.12.2026

[English](pocket-fronts-2026-12-11.en.md)

**Neuer Teststand, Benutzerabnahme offen.** Die vorherige Bogenwenden-Version wurde wegen weiterhin auftretender Vollnutschnitte verworfen. Sie ist keine bestätigte Lösung.

Im Tascheneditor wachsen die Bahnen jetzt von einer freien Eintrittsstelle aus. Ein geometrisches Distanzfeld führt die Fronten um die ausgewählten Inseln; das gilt auch für Taschen ohne Inseln. Für M3 liegt der geräumte Bereich links der Schnittrichtung. Anschließend werden Außen- und Inselränder abgefahren.

Jede vollständige Front wird gegen eingefrorene vorherige Fronten geprüft. Ein gerade erzeugtes Teilstück darf die übrigen Schnitte derselben Front nicht rechtfertigen. Zusätzlich werden beide Werkzeugflanken gegen früheren Abtrag geprüft. Unsichere/unerreichbare Bereiche führen zu einer Fehlermeldung statt ungeprüfter Bahnen. Die eingestellte seitliche Zustellung ist eine Obergrenze; die tatsächlichen Frontabstände sind konservativer.

Helix, Winkelrampe und senkrechter Einstieg bleiben wählbar. Die Helix verwendet die gefundene freie Eintrittsstelle und wird samt Werkzeug gegen Wände/Inseln geprüft. Gewählter Einstieg jeweils zu Beginn einer Tiefenlage; weitere abgesenkte Anfahrten nur an zuvor geräumten Stellen. Werkzeug unten halten nutzt geprüfte kurze Verbindungen, sonst Rückzug. Unverhältnismäßige Umwege bleiben aus. Berechnung läuft in einem abbrechbaren Worker. Bestehende Taschenbahnen **neu berechnen**.

Prüfung: 56 numerische Suiten; alle drei Einstiege mit/ohne Inseln, Schnitt-/Parameter-/Tagmanipulation, 7886 unabhängige Bodenstichproben, Arbeitsbegrenzung. Echter Drei-Inseln-STEP: Auswahl, Helix, Hintergrundabbruch, Materialabtrag, Randgänge und Mach4-Prüfung; unpassendes M4 wird abgewiesen. Gemischtes Setup/Schlichten und kurze Schneiden mit passendem Schaft im Browser geprüft.

Grenzen: 2,5D-Geometrie, begrenztes Distanzraster und zusätzliche Flankenstichproben; keine exakte konstante Eingriffsregelung, vollständige Spanlast-/3D-Kollisionsprüfung oder Inventor-Algorithmusgleichheit. Der erste Einstieg bleibt ein eigener Vorgang. Nicht unterstützte Rand-/Inselversätze und unpassierbare Bereiche werden abgewiesen. Kurven werden als kurze Geraden ausgegeben, keine neue G2/G3-Ausgabe. Keine Maschinenfreigabe. Gemeinsame Linux-UI; neue native Linux-Abnahme offen.

Privates ZIP: Programm schließen, entpacken, Update-starten.cmd ausführen, Taschen neu berechnen. Alle bisherigen lokalen Änderungen enthalten; persönlicher NC-Export erhalten. Nicht öffentlich weitergeben. Kein GitHub-Upload, öffentlicher Stand bleibt 0.3.9.

Richtungsreferenz: [HEIDENHAIN Programmieranleitung, DR+ bei M3 für Gleichlauf](https://content.heidenhain.de/doku/tnc_guide/pdf_files/TNC400/280462-xx/lotse/294_582-21.pdf).
