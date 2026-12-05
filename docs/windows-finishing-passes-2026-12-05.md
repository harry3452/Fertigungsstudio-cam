# Schlichtgänge, Federschnitt und Verbindungen

[Deutsch](windows-finishing-passes-2026-12-05.md) · [English](windows-finishing-passes-2026-12-05.en.md)

**Schlichten → Bahnen:** Anzahl Wandschlichtgänge1–100. Seitliches Quellaufmaß minus Restaufmaß gleichmäßig auf diese Anzahl verteilen. Jeder Gang läuft über die volle Bearbeitungstiefe; Schneidenlänge wird geprüft. Optionaler Federschnitt wiederholt die letzte fertige Kontur einmal ohne zusätzliche Zustellung und zählt zusätzlich. Standard1 Gang, Federschnitt aus. Boden-Zustellung/ae gelten nur für Bodenbahnen. Werte im Projekt gespeichert, DE/EN-Hilfen; in reinen Bodenbearbeitungen sind Wandoptionen deaktiviert.

Lange Verbindungen beim Schlichten von Flächenaufbauten wurden vom parallelen Schruppplaner übernommen. Sie werden jetzt in der echten Schlichtbahn durch Rückzug zur Sicherheitshöhe, XY-Fahrt und senkrechten Wiedereintritt ersetzt. Zusammenhängende Konturschnittpunkte bleiben erhalten; Rückfahrt zum Außenpunkt auf Sicherheitshöhe. NC und Simulation verwenden dieselben Wege. Alte Schlicht-Caches mit bisheriger Wand-/Verbindungsregel werden gesperrt und müssen neu berechnet werden. Rundung der Außenanker und exakt gesetztes finales Restaufmaß vermeiden numerische Fehlalarme bei mehreren radialen Gängen.

Automatisiert:21 JS-Suiten einschließlich voller Wandtiefe, gleichmäßiger Aufmaßverteilung, identischem zusätzlichem Federschnitt, getrennten Bodenlagen, angehobenen Übergängen und Sperre alter Bahnen. Browser mit echtem CAM: Standard-Schlichtquellen und Modell-Flächenschruppen,3 volle Wandgänge plus Federschnitt, unveränderte Quellparameter, gemeinsame Simulation/NC, vollständiger Download, persistierte und englische Felder. Neun Update-Baselines mit Originalbackup isoliert geprüft. Anwender-/Maschinenprüfung bleibt offen.

[Update-Quellen](../windows/updates/finishing-passes-2026-12-05/). Entwicklungszweig dev/mach4-post-20261205, nicht im vollständigen Installer0.3.4. Keine Kollisionsfreigabe; volle axiale Schnitttiefe erfordert passende Werkzeug-/Maschinenparameter.
