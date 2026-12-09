# Werkzeug unten halten – privates Testupdate

[English](keep-tool-down-2026-12-09.en.md)

Programm schließen, ZIP entpacken und Update-starten.cmd ausführen. Bekannte Vorgängerversionen werden geprüft und gesichert. Die Benutzerinstallation wird hier nicht automatisch geändert.

Unter Bahnen gibt es den Schalter Werkzeug unten halten:
- Tasche: Verbindungen auf gleicher Tiefe im Vorschub, auch um Inseln herum. Der gesamte Fräser einschließlich seitlichem Aufmaß wird gegen Taschenwand und Inseln geprüft. Überflüssige erneute Rampen-Eintritte auf derselben Tiefe entfallen.
- Planfräsen: vorhandene Zickzack-Wendebögen aktivieren.
- Kontur: vorhandene Konturrampe aktivieren; Winkel unter Eintauchen einstellen.

Bei Tiefenwechseln, zu engen Durchgängen oder nicht gefundenem Umweg bleibt der Sicherheitsrückzug. Suche und Bewegungszahl sind begrenzt. Es handelt sich um Vorschub-Verbindungen mit 2D-Geometrieprüfung, keinen Nachweis bereits freigeschnittenen Materials oder eine Halter-/Spannmittelprüfung. Andere Strategien behalten ihre bisherige Verbindungslogik.

Projekte mit aktiver neuer Taschenverbindung verwenden Format v14; ältere Versionen können sie nicht öffnen. Bestehende Projekte bleiben lesbar. Das Beispielprojekt enthält ein Modell mit zwei Inseln und berechneten Bahnen.

Persönliche Entwicklerversion mit NC-Export, nicht zur öffentlichen Weitergabe. Noch nicht auf GitHub hochgeladen; weitere Änderungen wie gewünscht lokal sammeln. Benutzerabnahme offen, keine Maschinenfreigabe. Linux-Skript unter Git Bash geprüft; native Linux-Abnahme dieses Updates offen.

Nachweise: 50 numerische Testsuiten, unabhängige Fräserabstands-Stichproben, Inselumweg und gesperrte Engstelle, Rampen-Metadaten nach Verknüpfung, echter Modell-Browserlauf mit zwei ausgewählten Inseln, messbar weniger Z-Rückzüge, Schalter aus/ein, Mach4-Prüfung, v14 mit Modell und gespeicherter Bahn wieder geöffnet sowie Plan-/Kontur-Schalter bestanden.
