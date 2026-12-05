# Separate Schlichtbearbeitung

[English](windows-schlichten-2026-12-05.en.md)

Stand 05.12.2026: vom Benutzer auf seiner Installation als funktionierend bestaetigt. Die Bestaetigung umfasst den beschriebenen Schlicht-Anwendungsfall; automatische Nachweise und bekannte Grenzen bleiben separat.

1. Flaechenschruppen oder Wirbelfraesen mit gewuenschtem seitlichem/Bodenaufmass berechnen.
2. Quelle markieren, Fraesen → Schlichten aus Schruppen. Eigener Eintrag im Baum, fuenf Reiter links.
3. Eigenes Werkzeug, Vorschub und Zustellung einstellen; Boden/Waende waehlen und berechnen. Restaufmass standardmaessig null. Die Schruppquelle bleibt unveraendert.

Geometrie, nominale Zielhoehe und vorhandene Aufmasse werden als verknuepfter Quellstand gespeichert. Bodenbahnen tragen nur vom geschruppten Boden zur Schlichtzielhoehe ab. Wandgaenge folgen geschlossenen Konturen mit eigenen Tiefenlagen. Nur Boden erhaelt das seitliche Quellaufmass; nur Waende erhaelt das Bodenaufmass. Restaufmasse duerfen vorhandenes Material nicht ueberschreiten, Ziel-Z darf nicht unter der Quellgeometrie liegen. Ein Quellaufmass von null erlaubt einen Wiederholgang.

Quelle geaendert: zuerst diese neu berechnen, dann Quelle neu uebernehmen. Eigene Werkzeug-/Schnittwerte bleiben dabei erhalten. Geaenderte/geloeschte Quellen und falsche Reihenfolge sperren alte Schlichtbahnen, auch in der Setup-Simulation. Nach erneutem Laden einer Projektdatei die Quelle zuerst berechnen; Bahncaches werden nicht als gueltiger Bearbeitungsnachweis mitgeladen. Modell-/Setup-Aenderungen erfordern eine aktualisierte Quellgeometrie.

Erste unterstuetzte Quellen sind Flaechenschruppen und Wirbelfraesen. Plan-, Kontur- und Taschenadapter bleiben offen. Konservative Modellprojektion und vorhandene Werkzeugabstandsgrenzen gelten weiter. Kein exaktes Restmaterialmodell: Quelle muss tatsaechlich ausgefuehrt sein; vor allem bei kleineren Werkzeugen verbliebene Engstellen pruefen. Keine allgemeine 3D-, Halter-/Spannmittelkollisions- oder NC-/Maschinenfreigabe. Maximal 95000 Schlichtbewegungen; keine Kuerzung. Berechnung in abbrechbarem Worker.

Automatische Nachweise: Boden/Waende gemeinsam und getrennt, Restaufmasse, kleinere Werkzeuge, Wiederholgang ohne Aufmass, Rundungsgrenzen der Tiefenlagen, ungueltige Werte und Konturverletzungen. Echter Browser mit beiden Quelltypen prueft unabhaengiges Werkzeug/Vorschub, Quellkopie ohne Veraenderung, Projekt-Roundtrip, Abbruch, Quellwechsel/-loeschung, Reihenfolge und DE/EN-Feldhilfen; Setup-Simulation behaelt eigene Werkzeuge und Vorschuebe. Lokales Originalmodell: D8 schruppt mit seitlich 0.3/Boden 0.2 mm (20740 Bewegungen); separates D6-Schlichten erzeugt 2339 Bewegungen, Boden-Z25, Restaufmasse null. Private Modelle bleiben lokal. Benutzerbestaetigung am 05.12.2026 separat erfasst.

Paket: Update-Downloads/CNC-PathForge-Schlichten-Update.zip. Entpacken, Update-starten.cmd ausfuehren. Keine neue native Abhaengigkeit, kein Vollinstaller, keine automatische Installation und keine main-/Release-Aenderung.
