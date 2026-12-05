# Mach4: weitere Strategien

[Deutsch](windows-mach4-strategies-2026-12-05.md) · [English](windows-mach4-strategies-2026-12-05.en.md)

Der zuvor gezeigte Fehler entstand durch die Beschränkung auf Planen/Konturen. Nun erkennt Post die gewählte Plan-, Innen-/Außenkontur-, Taschen-, Flächenschrupp-, Schlicht-, Wirbel- oder Bohrbearbeitung. Die Einzel-/Setup-Auswahl bleibt sichtbar. Aktuelle Einzelbahnen aus dem Cache verwenden; Anzeige und Setup-Gesamtbahn sind keine Exportquelle.

Drehzahl und Längenbezug ausdrücklich wählen. Fehlt eine gespeicherte Strategierichtung, erscheint die M3/M4-Auswahl im Post mit seitlicher Hilfe. Gespeicherte Richtungen bleiben maßgeblich. Vorschübe, Schneidenlänge und Werkzeug prüfen; Bohren verlangt einen Bohrer und gibt die bestehenden Einzelbewegungen aus, keine Zyklen.

Bekannte experimentelle Planer werden anhand ihrer Strategie, Geometriekennung, Aufmaße, Schlichtquelle und Sektionen geprüft. Flächen-/Wirbelschruppen und offenes Schlichten führen ihre Geometrieprüfer erneut aus; Taschen prüfen Außenrand/Inseln. Vorschaukennzeichen bleiben erhalten; unbekannte oder unpassende Vorschaubahnen bleiben gesperrt. Schlichtquellen werden auf Veraltung und Reihenfolge geprüft. Das ist keine Spannmittel-, Kollisions- oder Maschinenfreigabe.

Setup weiterhin nur mit einem Werkzeug; gemischte Werkzeuge sperren die Gesamtausgabe. Gemeinsame Übergangshöhe und Quell-/Reihenfolgeschutz bleiben. Grenzen: höchstens100000 Bewegungen, keine Werkzeugwechsel, keine Bohrzyklen, kein Drehen/Laser/5 Achsen.

Automatisiert:19 JS-Suiten mit tatsächlich erzeugten Bahnen und unabhängigem Vergleich jedes ausgegebenen Endpunkts; Negativtests für veränderte Geometrie/Schlichtquelle und beliebige Vorschaukennzeichen. Browser mit echtem CAM prüft Planen/Konturen/Taschen und zugehöriges Schlichten, Modell-Flächenschruppen plus verknüpftes Schlichten als Setup, vollständigen Download, Bohrkern und explizite Spindelrichtung/Englisch. Acht Update-Baselines mit Originalbackup isoliert geprüft. Neue Erweiterung im Benutzertest offen; keine tatsächliche Steuerungsausführung bestätigt.

[Update-Quellen](../windows/updates/mach4-strategies-2026-12-05/) · Entwicklungszweig dev/mach4-post-20261205. Nicht im vollständigen Installer0.3.4.
