# Maschinengrenzen

[English](windows-machine-limits-2026-12-06.en.md)

Optionale maximale Drehzahl, Schnitt- und Eintauchvorschub unter Einstellungen > Maschinen verwalten. Leere Felder begrenzen nicht. Bestehende Projektkopien bleiben erhalten: bearbeitete Maschine im Setup erneut auswählen und speichern, um neue Grenzen zu übernehmen. Beide eingestellten Vorschübe werden einschließlich Ausgaberundung geprüft. Überschreitungen sperren NC; keine automatische Reduzierung. Eine geänderte Maschine macht vorhandene NC-Vorschauen ungültig.

Projekte mit Grenzen verwenden v8 und benötigen diesen oder neueren Programmstand. Ohne Grenzen bleibt v7, ohne Maschine v6. Bahncaches bleiben erhalten. Keine Verfahrweg-, Beschleunigungs- oder Kollisionsprüfung. Nicht unterstützte Maschinenbauarten bleiben für Mach4 gesperrt.

Prüfung: 31 numerische JS-Suiten; echter CAM-/Simulations-/Mach4-Browserablauf, Grenzsperre, veralteter Export, v8-Speicherung/Bahndekodierung, englischer Editor und Dezimalkomma. Isoliertes Update und Backup geprüft. Positive Benutzerrückmeldung am 06.12.2026; öffentlicher Installer bleibt 0.3.6.
