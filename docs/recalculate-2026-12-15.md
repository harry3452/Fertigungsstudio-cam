# Werkzeugbahnen neu berechnen

Im rechten Bearbeitungsbaum startet ↻ die Berechnung einer Bearbeitung und ihrer abhängigen Bahnen. „Alle neu berechnen“ arbeitet die gespeicherten Bearbeitungen in Baumreihenfolge ab. Die gesonderte Laser-Auftragsliste ist davon ausgenommen.

- „Übernehmen & berechnen“ berechnet die geänderte Strategie und stößt bei geänderten Parametern auch die verknüpften Schlicht- und Restmaterialbahnen an.
- Nach dem Speichern eines Werkzeugs oder Halters startet die Neuberechnung der zugehörigen Bearbeitungen, sobald die Bibliothek und ein eventuell offener Editor geschlossen sind.
- Ein geändertes Setup löst nach der Übernahme die Neuberechnung aller Bearbeitungen aus. Ein reiner Ansichtswechsel löst keine Berechnung aus.

Bei einem Fehler stoppt die Folge. Das gespeicherte Werkzeug muss weiterhin zur Strategie passen. Geometrie und geänderte Bezüge im Editor prüfen, bei Bedarf neu wählen und anschließend erneut berechnen. Bereits erfolgreich aktualisierte Bahnen bleiben erhalten. Die Berechnung verwendet die vorhandenen Strategieprüfungen und ersetzt keine Kollisions- oder Maschinenprüfung.
