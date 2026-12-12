# PathForge · Postprozessoren entwickeln

[English](README.md)

1. Aus dem Ordner `profiles` eine JSON-Datei kopieren und den Namen ändern. Die Kennung `id` bestimmt die Basissteuerung.
2. Mit installiertem Node.js im Ordner dieser Anleitung `node check.cjs` aufrufen. Ein einzelnes Profil mit `node check.cjs --preview profiles/linuxcnc.json` prüfen. Keine zusätzlichen Pakete oder Internetverbindung erforderlich.
3. In PathForge **Einstellungen → Postprozessoren → Importieren → Profil prüfen → Übernehmen** wählen. Der Test läuft unabhängig vom Projekt mit 6000 U/min, 400 mm/min Schnittvorschub und 100 mm/min Eintauchvorschub. Kleinere Grenzwerte blockieren dieses Beispiel.

## Regeln in Version 2

- `digits` bestimmt die Stellenzahl der Bewegungsbefehle. `step` bestimmt bei aktiven Satznummern die Schrittweite 1, 5, 10, 20 oder 100.
- `repeatFeed`, `spindleFirst` und `wrap` steuern Vorschubwiederholung, Reihenfolge beim Spindelstart und Prozentzeichen.
- `rules.end` legt M2 oder M30 fest. Estlcam verwendet eof. Estlcam und TNC sperren einzelne Einstellungen. Start und Ende außerhalb von `rules` sind ASCII-Kommentare.
- `maxRpm` und `maxFeed` sind ganze Zahlen von 0 bis 1000000. Bei 0 gilt keine zusätzliche Profilgrenze. Abweichende Regeln bleiben auf Textvorschau beschränkt. Version 1 lädt die bisherigen Vorgaben.
- Geprüft werden Daten und lineare XYZ-Bewegungen einer Beispielbearbeitung sowie eines Setups. Keine Maschinenfreigabe. Keine Maschinentests.

Für eine neue Steuerungssprache ist eine Erweiterung im Quellcode nötig. Die englische Anleitung beschreibt die Module. Kreisbögen, feste Bohrzyklen, Maschinenmakros, Drehen und Laser gehören nicht zu dieser XYZ-Schnittstelle.
