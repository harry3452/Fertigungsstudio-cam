# Wirbelfräsen und eigene Bohrkachel

**Aktualisierung 06.12.2026:** Auf Benutzerauftrag zur Synchronisierung auf dem Entwicklungszweig vorgesehen. Die frühere Angabe „nur lokal“ beschreibt den ursprünglichen Stand. Aktuelle Test-/Veröffentlichungszuordnung: [Status](STATUS.md).

[Deutsch](windows-wirbelfraesen-bohren-2026-12-06.md) · [English](windows-wirbelfraesen-bohren-2026-12-06.en.md)

Nur lokal vorbereitet, nicht auf GitHub veröffentlicht. Benutzertest offen.

- Eigene Kachel **Bohren**: Bohren, Zentrieren, Tiefloch, Spanbrechen, Reiben, Senken, Ausspindeln, Gewindebohren, Helix-Bohrfräsen und Gewindefräsen. Die experimentellen Verfahren bleiben reine Bahnvorschauen ohne NC-Ausgabe.
- **Wirbelfräsen** ohne „vorbereitet“-Zusatz: tatsächliche Kreisbahnen, Wirbelradius, Umlaufrichtung und Sehnentoleranz unter Bahnen. Werkzeugwerte, Höhen, Aufmaße, automatische Aufbautenerkennung und Außenanfahrt bleiben erhalten. Hilfen und Oberfläche Deutsch/Englisch.
- Die starre 40-Lagen-Grenze entfällt. Das tatsächliche Segmentbudget wird vor dem Aufbau aller Tiefenlagen geprüft. Bei Überschreitung nennt die Fehlermeldung Lagen, Bewegungen und eine passende Mindestzustellung. Keine abgeschnittenen Bahnen oder stillschweigend vergröberten Werte.
- Veraltete Wirbelparameter blockieren die NC-Übernahme; Berechnung bei geänderter Vorgangsauswahl wird sauber abgebrochen.

## Prüfung und Grenzen

28 numerische JS-Suiten bestanden, einschließlich unabhängiger Eingriffs-/Inselprüfung, beiden Umlaufrichtungen, Sehnentoleranz, 50 Tiefenlagen und Wiederholung mit vorgeschlagener Mindestzustellung. Browser: echte Modellflächenwahl, zwei erkannte Aufbauten, Worker, Abbruch, Parameterpersistenz, englische Felder und Hilfen. Alle 37 Strategiebilder und die neue Bohrkachel geprüft.

Wirbelfräsen bleibt auf offene rechteckige Rohteilflächen mit vier freien Seiten begrenzt. Enge Bereiche können Restmaterial behalten; vorhandene separate Schlichtstrategie verwenden. Keine allgemeine geschlossene Taschenstrategie, Halter-/Spannmittelprüfung oder Maschinenfreigabe. Der bestehende Mach4-Post begrenzt die NC-Ausgabe weiterhin auf 100000 Bewegungen, während die Vorschau höchstens 490000 unterstützt. Orbit-Umlaufrichtung ist unabhängig von der Spindelrichtung.

Kumulatives Testpaket: CNC-PathForge-Wirbelfraesen-Bohren-Testupdate.zip. Enthält auch die bisherigen 26 lokalen Strategien und ihre Bilder. Update-starten.cmd nach Entpacken ausführen; Programm vorher schließen. Originaldatei wird gesichert, unbekannte Ausgangsfassungen werden abgewiesen. Kein vollständiger Installer und kein Bibliotheksbackup.
