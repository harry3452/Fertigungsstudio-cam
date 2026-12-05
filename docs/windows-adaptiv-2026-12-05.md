# Adaptives Flaechenschruppen: erste Testversion

[English](windows-adaptiv-2026-12-05.en.md)

Fraesen → Adaptiv schruppen erzeugt eine eigene Bearbeitung mit Werkzeug/Geometrie/Hoehen/Bahnen/Eintauchen. Beide Vorschuebe liegen unter Werkzeug; Vorschub/Zustellung/Eingriff werden aus Materialwerten vorgeschlagen und bleiben aenderbar. Jeden Aufbau als Insel und eine waagerechte Zielflaeche am Hauptmodell waehlen; die linke Leiste bleibt offen. Seitliches Aufmass schuetzt Inseln, Bodenaufmass bleibt ueber Ziel-Z stehen.

Umfang: offene rechteckige Rohteilflaeche, alle vier Seiten zugaenglich; Z-Einstieg ausserhalb. Inseln sind feste 2D-Sperrbereiche ueber alle Tiefenlagen. Noch keine geschlossenen adaptiven Taschen, variablen 3D-Flaechen, automatische Aufbau-Erkennung, Restmaterial-Uebernahme vorheriger Bearbeitungen oder Schlichtbearbeitung. Der Trochoidenraum ist breiter als der Fraeser: D8 braucht etwa 14 mm plus seitliche Aufmasse. Engstellen bleiben als geschaetzte Restflaeche ausgewiesen. Zykluszeiten sind nicht optimiert.

Algorithmus: eigene trochoidale 24-Segment-Umlaeufe wachsen aus geraeumten Kreisscheiben. Mittelpunkt-Fortschritt wird aus radialem Ueberstand und einem konservativen kreisfoermigen Kontaktwinkel-Aequivalent begrenzt. Analytische Polygonpruefungen schuetzen Inseln/Aufmass. Ein konservatives Zellmodell ueberspringt freie Bereiche und fuehrt zu weiteren Restmaterialzielen; keine umbenannte Rasterbahn. Je Tiefenlage wird volles XY-Rohmaterial angesetzt. Kein exaktes 3D-Restmaterial oder physikalischer Kraft-/Kollisionsnachweis.

Berechnung in abbrechbarem Worker; Eingaben waehrenddessen gesperrt, Reiter bleiben lesbar. Neue Bauteil-/Rohteillage macht alte Auswahlen ungueltig. Projekt-Ruecklese behaelt Parameter/Inselgeometrie; nach mehrdeutigem Modell-Neuladen kann erneute Auswahl noetig sein. Grenzen: 95000 Bewegungen, 200000 Mittelpunktsknoten, 400000 Rohteilzellen. Zu grosse Faelle brechen mit Hinweis ab, statt eine abgeschnittene Bahn auszugeben.

Pruefungen bestanden: adaptive-clearing.test.cjs tastet Inselabstaende und Materialkontakt unabhaengig ab, prueft Tiefen/Aufmass/Engstellen und weist falsche Geometrie/Konturverletzungen ab. Ein eigener Rohteil-Sampler mit 0.15 mm Raster misst 0.782 mm Kontakt-Aequivalent bei angeforderten 0.8 mm; die absichtlich falsche Vollnut ergibt 1.739 mm und wird abgewiesen (Abtasttoleranz 0.30 mm). adaptive-workbench.browser.cjs nutzt echte Insel-/Zielflaechenklicks, abbrechbare echte Worker-Rechnung, reaktionsfaehige UI, Eingabesperre, Projektserialisierung, Wiederoeffnen, englische Hilfen mit Grafik und Abweisung veralteter Geometrie. Darstellung geprueft, keine unbehandelten Fehler. Benutzertest offen.

Test-ZIP: Update-Downloads/CNC-PathForge-Adaptiv-Update.zip. Generiertes Beispiel-STL enthalten, keine neue native Abhaengigkeit. Quellcode bleibt im Entwicklungszweig, keine neue main-Freigabe.
