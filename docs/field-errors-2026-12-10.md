# Fehler führen zum Eingabefeld – 10.12.2026

[English](field-errors-2026-12-10.en.md)

Zugeordnete Eingabefehler öffnen automatisch den passenden Reiter, scrollen zum Feld, setzen Fokus und eine rote Markierung. Textwerte werden zur Korrektur ausgewählt. Die seitliche Fehlermeldung bleibt sichtbar. Beim Bearbeiten des Feldes und beim Schließen verschwinden alte Markierungen; vorhandene ARIA-Zuordnungen werden erhalten.

Tiefenzustellung → Höhen/Bahnen entsprechend dem Editor; fehlender Eintauchvorschub → Werkzeug. Werkzeugfehler fokussieren den sichtbaren Werkzeuglisten-Button statt des ausgeblendeten Selects. Im Setup wird bei außerhalb liegendem Nullpunkt die tatsächlich ungültige Koordinate markiert. Verknüpfte Fehler wie Bodenaufmaß gegen Bearbeitungstiefe markieren die zusammengehörigen Felder. Explizite Feldkennungen sind für allgemeine leere Parameter und Setup-Zahlen angebunden.

Eindeutig zugeordnete Felder werden angesteuert. Technische oder Geometriefehler ohne verfügbares passendes Feld bleiben als Hinweis sichtbar; kein Sprung zu einem geratenen Ersatzfeld. Feldzuordnung ist erweiterbar.

Prüfung: echte Validierungen im Browser für Tiefenzustellung, Eintauchvorschub, ungültigen Nullpunkt-X und leere Drehzahl; sichtbarer Werkzeuglisten-Button, DE/EN, richtige Reiter, Fokus, Markierung/Rücknahme, keine falsche Zuordnung bei fehlendem Feld. Bestehende gemeinsame Editor- und Setup-Abläufe einschließlich tatsächlicher Berechnung/Abbruch/Offlineabschluss bestanden. 53 numerische Suiten sowie Moduleinbettungen und Syntaxprüfungen bestanden. Benutzerabnahme offen.

Privates ZIP: Programm schließen, entpacken, Update-starten.cmd. Keine automatische Installation, kein GitHub-Upload. Alle bisherigen lokalen Änderungen enthalten. Persönlicher NC-Export erhalten; nicht öffentlich weitergeben. Linux teilt dieselbe UI; neue native Linux-Abnahme offen.
